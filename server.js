import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { sql } from "./lib/db.js";
import {
  clearSession,
  clientIp,
  cookieSecure,
  createSession,
  currentUser,
  hashPassword,
  normalizeEmail,
  publicUser,
  rateLimit,
  sameOriginWrite,
  validEmail,
  validPassword,
  verifyPassword,
} from "./lib/auth.js";
import { answerQuestion, listTopics } from "./lib/assistant.js";
import { parseFeedbackInput, publicFeedback } from "./lib/feedback.js";
import {
  appBaseUrl,
  constructWebhookEvent,
  createCheckoutSession,
  demoCheckoutAllowed,
  isPaidLifetimeSession,
  retrieveCheckoutSession,
  sessionUserId,
  stripeConfigured,
} from "./lib/payments.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "public");
const privateDir = path.join(__dirname, "private");
const PORT = Number(process.env.PORT || 3000);

const COUNTRIES = new Set(["FR", "BE"]);
const SITUATIONS = new Set(["seul", "couple", "famille", "etudiant", "salarie", "independant"]);
const GOALS = new Set(["budget", "decouvert", "factures", "impots", "epargne"]);
const PERIODS = new Set(["mensuel", "annuel"]);

const PAID_PAGES = {
  "/guides-complets.html": "guides-complets.html",
  "/impots-complets.html": "impots-complets.html",
  "/modeles-lettres.html": "modeles-lettres.html",
  "/epargne-complets.html": "epargne-complets.html",
  "/prets-complets.html": "prets-complets.html",
  "/logement-complets.html": "logement-complets.html",
};

const app = express();
app.disable("x-powered-by");
app.set("trust proxy", 1);

app.post("/api/stripe/webhook", express.raw({ type: "application/json" }), async (req, res) => {
  try {
    const event = constructWebhookEvent(req.body, req.headers["stripe-signature"]);
    if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
      const session = event.data.object;
      const userId = sessionUserId(session);
      if (userId && isPaidLifetimeSession(session, userId)) {
        await grantAccess(userId, session.id);
      }
    }
    res.json({ received: true });
  } catch (error) {
    if (error.code === "NO_WEBHOOK_SECRET") {
      res.status(503).json({ error: "Webhook non configuré." });
      return;
    }
    res.status(400).json({ error: "Signature webhook invalide." });
  }
});

app.use(express.json({ limit: "32kb" }));

app.use((req, res, next) => {
  if (req.method === "GET" || req.method === "HEAD" || req.method === "OPTIONS") return next();
  if (req.path === "/api/stripe/webhook") return next();
  if (!sameOriginWrite(req)) {
    res.status(403).json({ error: "Requête refusée." });
    return;
  }
  next();
});

function cleanText(value, max) {
  return String(value ?? "").trim().slice(0, max);
}

function eurosToCents(value) {
  const n = Number(String(value ?? "").replace(",", "."));
  if (!Number.isFinite(n) || n < 0 || n > 1_000_000) return null;
  return Math.round(n * 100);
}

async function grantAccess(userId, providerRef) {
  await sql("update users set lifetime_access = true where id = $1", [userId]);
  if (!providerRef) return;
  const existing = await sql(
    "select id from checkout_events where user_id = $1 and provider_ref = $2 limit 1",
    [userId, providerRef],
  );
  if (existing.length) return;
  try {
    await sql(
      "insert into checkout_events (id, user_id, provider_ref, status) values ($1, $2, $3, $4)",
      [crypto.randomUUID(), userId, providerRef, "paid"],
    );
  } catch (error) {
    if (error.code !== "23505") throw error;
  }
}

async function requireUser(req, res) {
  const user = await currentUser(req);
  if (!user) {
    res.status(401).json({ error: "Connectez-vous pour continuer." });
    return null;
  }
  return user;
}

async function requireMember(req, res) {
  const user = await requireUser(req, res);
  if (!user) return null;
  if (!user.lifetimeAccess) {
    res.status(403).json({ error: "Cette partie est réservée à l’accès complet." });
    return null;
  }
  return user;
}

function lockPage(title) {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} — ClairBudget</title>
  <meta name="description" content="Cette partie du guide ClairBudget se débloque avec l’accès complet.">
  <meta name="robots" content="noindex">
  <meta property="og:title" content="ClairBudget">
  <meta property="og:image" content="/og.jpg">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="stylesheet" href="/css/styles.css">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
</head>
<body>
  <div id="site-header"></div>
  <main class="wrap narrow">
    <p class="eyebrow">Accès complet</p>
    <h1>${title}</h1>
    <div class="card lock-card">
      <p>Ce contenu fait partie du guide complet. Créez un compte gratuit, puis ouvrez l’offre pour le débloquer.</p>
      <div class="actions">
        <a class="btn" href="/acces.html">Voir l'offre</a>
        <a class="btn btn-ghost" href="/espace.html">Mon espace</a>
      </div>
    </div>
  </main>
  <div id="site-footer"></div>
  <script src="/js/site.js"></script>
</body>
</html>`;
}

app.get("/api/health", async (_req, res) => {
  await sql("select 1 as ok");
  res.json({ ok: true });
});

app.get("/api/me", async (req, res) => {
  const user = await currentUser(req);
  res.setHeader("Cache-Control", "private, no-store");
  res.json({
    user: publicUser(user),
    paymentsReady: stripeConfigured(),
    demoCheckout: demoCheckoutAllowed(req),
  });
});

app.post("/api/auth/register", async (req, res) => {
  if (!rateLimit(`reg:${clientIp(req)}`, 8, 15 * 60 * 1000)) {
    res.status(429).json({ error: "Trop de tentatives. Réessayez dans quelques minutes." });
    return;
  }
  const email = normalizeEmail(req.body?.email);
  const password = req.body?.password;
  if (!validEmail(email) || !validPassword(password)) {
    res.status(400).json({ error: "Indiquez un e-mail valide et un mot de passe d’au moins 8 caractères." });
    return;
  }
  const existing = await sql("select id from users where email = $1", [email]);
  if (existing[0]) {
    res.status(409).json({ error: "Un compte existe déjà avec cet e-mail." });
    return;
  }
  const id = crypto.randomUUID();
  await sql("insert into users (id, email, password_hash) values ($1, $2, $3)", [
    id,
    email,
    hashPassword(password),
  ]);
  await createSession(res, id, cookieSecure(req));
  res.status(201).json({
    user: publicUser({ id, email, country: null, situation: null, goal: null, lifetimeAccess: false }),
  });
});

app.post("/api/auth/login", async (req, res) => {
  if (!rateLimit(`login:${clientIp(req)}`, 10, 15 * 60 * 1000)) {
    res.status(429).json({ error: "Trop de tentatives. Réessayez dans quelques minutes." });
    return;
  }
  const email = normalizeEmail(req.body?.email);
  const password = String(req.body?.password ?? "");
  const rows = await sql("select id, password_hash from users where email = $1", [email]);
  const row = rows[0];
  if (!row || !verifyPassword(password, row.password_hash)) {
    res.status(401).json({ error: "E-mail ou mot de passe incorrect." });
    return;
  }
  await createSession(res, row.id, cookieSecure(req));
  const users = await sql(
    "select id, email, country, situation, goal, lifetime_access from users where id = $1",
    [row.id],
  );
  const user = users[0];
  res.json({
    user: publicUser({
      id: user.id,
      email: user.email,
      country: user.country,
      situation: user.situation,
      goal: user.goal,
      lifetimeAccess: Boolean(user.lifetime_access),
    }),
  });
});

app.post("/api/auth/logout", async (req, res) => {
  await clearSession(req, res, cookieSecure(req));
  res.json({ ok: true });
});

app.put("/api/profile", async (req, res) => {
  const user = await requireUser(req, res);
  if (!user) return;
  const country = cleanText(req.body?.country, 2).toUpperCase();
  const situation = cleanText(req.body?.situation, 20);
  const goal = cleanText(req.body?.goal, 20);
  if (!COUNTRIES.has(country) || !SITUATIONS.has(situation) || !GOALS.has(goal)) {
    res.status(400).json({ error: "Choisissez un pays, une situation et un objectif." });
    return;
  }
  await sql("update users set country = $1, situation = $2, goal = $3 where id = $4", [
    country,
    situation,
    goal,
    user.id,
  ]);
  res.json({ user: publicUser({ ...user, country, situation, goal }) });
});

app.get("/api/assistant/topics", async (req, res) => {
  const user = await requireUser(req, res);
  if (!user) return;
  res.json({ topics: listTopics() });
});

app.post("/api/assistant", async (req, res) => {
  const user = await requireUser(req, res);
  if (!user) return;
  if (!rateLimit(`asst:${user.id}`, 40, 15 * 60 * 1000)) {
    res.status(429).json({ error: "L’assistant a besoin d’une pause. Réessayez dans un moment." });
    return;
  }
  const answer = answerQuestion({
    question: req.body?.question,
    topic: cleanText(req.body?.topic, 30),
    country: user.country,
    situation: user.situation,
    goal: user.goal,
    lifetimeAccess: user.lifetimeAccess,
  });
  res.json({ answer });
});

app.post("/api/checkout", async (req, res) => {
  const user = await requireUser(req, res);
  if (!user) return;
  if (user.lifetimeAccess) {
    res.json({ already: true, url: "/espace.html" });
    return;
  }
  if (demoCheckoutAllowed(req)) {
    await grantAccess(user.id, "demo-local");
    res.json({ demo: true, url: "/espace.html?acces=ok" });
    return;
  }
  if (!stripeConfigured()) {
    res.status(503).json({
      error: "Le paiement n’est pas encore activé. Revenez un peu plus tard.",
    });
    return;
  }
  const baseUrl = appBaseUrl(req);
  try {
    const session = await createCheckoutSession({ user, baseUrl });
    if (!session?.url) {
      res.status(502).json({ error: "La page de paiement n’a pas pu être ouverte." });
      return;
    }
    res.json({ url: session.url });
  } catch (error) {
    const safe = String(error?.type || "stripe_error").replace(/[^a-z0-9_]/gi, "").slice(0, 40);
    console.error("Création de session Stripe impossible.", safe || "stripe_error");
    res.status(502).json({
      error: "Le paiement n’a pas pu être démarré. Réessayez dans un instant.",
    });
  }
});

app.post("/api/checkout/confirm", async (req, res) => {
  const user = await requireUser(req, res);
  if (!user) return;
  const sessionId = cleanText(req.body?.sessionId, 200);
  if (!sessionId || !stripeConfigured()) {
    res.status(400).json({ error: "Paiement introuvable." });
    return;
  }
  let session;
  try {
    session = await retrieveCheckoutSession(sessionId);
  } catch {
    res.status(400).json({ error: "Paiement introuvable." });
    return;
  }
  if (sessionUserId(session) !== user.id) {
    res.status(403).json({ error: "Ce paiement ne correspond pas à votre compte." });
    return;
  }
  if (!isPaidLifetimeSession(session, user.id)) {
    res.status(409).json({ error: "Le paiement n’est pas encore confirmé." });
    return;
  }
  await grantAccess(user.id, session.id);
  res.json({ user: publicUser({ ...user, lifetimeAccess: true }) });
});

app.post("/api/feedback", async (req, res) => {
  if (!rateLimit(`feedback:${clientIp(req)}`, 12, 15 * 60 * 1000)) {
    res.status(429).json({ error: "Merci, nous avons bien reçu plusieurs messages. Réessayez dans un moment." });
    return;
  }
  const parsed = parseFeedbackInput(req.body);
  if (parsed.error) {
    res.status(400).json({ error: parsed.error });
    return;
  }
  const id = crypto.randomUUID();
  await sql(
    `insert into feedback_entries (id, page_path, pseudo, liked, disliked, improvement_ideas, disliked_or_idea, value_for_money)
     values ($1, $2, $3, $4, $5, $6, $7, $8)`,
    [
      id,
      parsed.pagePath,
      parsed.pseudo,
      parsed.liked,
      parsed.disliked,
      parsed.improvementIdeas,
      parsed.legacySummary,
      parsed.valueForMoney,
    ],
  );
  res.status(201).json({ ok: true, id });
});

app.get("/api/feedback", async (_req, res) => {
  const rows = await sql(
    `select id, created_at, page_path, pseudo, liked, disliked, improvement_ideas, disliked_or_idea, value_for_money
     from feedback_entries
     order by created_at desc
     limit 100`,
  );
  res.setHeader("Cache-Control", "no-store");
  res.json({ entries: rows.map(publicFeedback) });
});

app.get("/api/dashboard", async (req, res) => {
  const user = await requireMember(req, res);
  if (!user) return;
  const month = cleanText(req.query.month, 7) || new Date().toISOString().slice(0, 7);
  const [lines, subs, goals, checks] = await Promise.all([
    sql(
      "select id, month, category, label, amount_cents from budget_lines where user_id = $1 and month = $2 order by created_at",
      [user.id, month],
    ),
    sql(
      "select id, name, amount_cents, period from subscriptions where user_id = $1 order by created_at",
      [user.id],
    ),
    sql(
      "select id, name, category, target_cents, current_cents from savings_goals where user_id = $1 order by created_at",
      [user.id],
    ),
    sql("select country, item_key, checked from tax_checks where user_id = $1", [user.id]),
  ]);
  res.setHeader("Cache-Control", "private, no-store");
  res.json({ month, lines, subscriptions: subs, goals, checks });
});

app.post("/api/dashboard/budget", async (req, res) => {
  const user = await requireMember(req, res);
  if (!user) return;
  const month = cleanText(req.body?.month, 7);
  const category = cleanText(req.body?.category, 40);
  const label = cleanText(req.body?.label, 80);
  const amount = eurosToCents(req.body?.amount);
  if (!/^\d{4}-\d{2}$/.test(month) || !category || !label || amount === null) {
    res.status(400).json({ error: "Ligne de budget incomplète." });
    return;
  }
  const id = crypto.randomUUID();
  await sql(
    "insert into budget_lines (id, user_id, month, category, label, amount_cents) values ($1, $2, $3, $4, $5, $6)",
    [id, user.id, month, category, label, amount],
  );
  res.status(201).json({ id });
});

app.delete("/api/dashboard/budget/:id", async (req, res) => {
  const user = await requireMember(req, res);
  if (!user) return;
  await sql("delete from budget_lines where id = $1 and user_id = $2", [req.params.id, user.id]);
  res.json({ ok: true });
});

app.post("/api/dashboard/subscriptions", async (req, res) => {
  const user = await requireMember(req, res);
  if (!user) return;
  const name = cleanText(req.body?.name, 80);
  const period = cleanText(req.body?.period, 20);
  const amount = eurosToCents(req.body?.amount);
  if (!name || !PERIODS.has(period) || amount === null) {
    res.status(400).json({ error: "Abonnement incomplet." });
    return;
  }
  const id = crypto.randomUUID();
  await sql(
    "insert into subscriptions (id, user_id, name, amount_cents, period) values ($1, $2, $3, $4, $5)",
    [id, user.id, name, amount, period],
  );
  res.status(201).json({ id });
});

app.delete("/api/dashboard/subscriptions/:id", async (req, res) => {
  const user = await requireMember(req, res);
  if (!user) return;
  await sql("delete from subscriptions where id = $1 and user_id = $2", [req.params.id, user.id]);
  res.json({ ok: true });
});

app.post("/api/dashboard/goals", async (req, res) => {
  const user = await requireMember(req, res);
  if (!user) return;
  const name = cleanText(req.body?.name, 80);
  const category = cleanText(req.body?.category, 30) || "autre";
  const allowedCategories = new Set(["securite", "retraite", "sante", "deces", "autre"]);
  const target = eurosToCents(req.body?.target);
  const current = eurosToCents(req.body?.current ?? 0);
  if (!name || !allowedCategories.has(category) || target === null || target <= 0 || current === null) {
    res.status(400).json({ error: "Objectif incomplet." });
    return;
  }
  const id = crypto.randomUUID();
  await sql(
    "insert into savings_goals (id, user_id, name, category, target_cents, current_cents) values ($1, $2, $3, $4, $5, $6)",
    [id, user.id, name, category, target, current],
  );
  res.status(201).json({ id });
});

app.put("/api/dashboard/goals/:id", async (req, res) => {
  const user = await requireMember(req, res);
  if (!user) return;
  const current = eurosToCents(req.body?.current);
  if (current === null) {
    res.status(400).json({ error: "Montant invalide." });
    return;
  }
  await sql("update savings_goals set current_cents = $1 where id = $2 and user_id = $3", [
    current,
    req.params.id,
    user.id,
  ]);
  res.json({ ok: true });
});

app.delete("/api/dashboard/goals/:id", async (req, res) => {
  const user = await requireMember(req, res);
  if (!user) return;
  await sql("delete from savings_goals where id = $1 and user_id = $2", [req.params.id, user.id]);
  res.json({ ok: true });
});

app.put("/api/dashboard/checks", async (req, res) => {
  const user = await requireMember(req, res);
  if (!user) return;
  const country = cleanText(req.body?.country, 2).toUpperCase();
  const itemKey = cleanText(req.body?.itemKey, 60);
  const checked = Boolean(req.body?.checked);
  if (!COUNTRIES.has(country) || !itemKey) {
    res.status(400).json({ error: "Élément de check-list invalide." });
    return;
  }
  await sql(
    `insert into tax_checks (user_id, country, item_key, checked, updated_at)
     values ($1, $2, $3, $4, now())
     on conflict (user_id, country, item_key)
     do update set checked = excluded.checked, updated_at = now()`,
    [user.id, country, itemKey, checked],
  );
  res.json({ ok: true });
});

app.get("/api/dashboard/checks", async (req, res) => {
  const user = await requireMember(req, res);
  if (!user) return;
  const checks = await sql("select country, item_key, checked from tax_checks where user_id = $1", [user.id]);
  res.setHeader("Cache-Control", "private, no-store");
  res.json({ checks });
});

const PAID_SCRIPTS = {
  "/membre/impots.js": "impots.js",
  "/membre/lettres.js": "lettres.js",
  "/membre/logement.js": "logement.js",
};

for (const [route, file] of Object.entries(PAID_SCRIPTS)) {
  app.get(route, async (req, res) => {
    const user = await currentUser(req);
    res.setHeader("Cache-Control", "private, no-store");
    if (!user?.lifetimeAccess) {
      res.status(403).type("text").send("Accès réservé.");
      return;
    }
    const script = await fs.readFile(path.join(privateDir, file), "utf8");
    res.type("js").send(script);
  });
}

for (const [route, file] of Object.entries(PAID_PAGES)) {
  app.get(route, async (req, res) => {
    const user = await currentUser(req);
    res.setHeader("Cache-Control", "private, no-store");
    if (!user?.lifetimeAccess) {
      const titles = {
        "/guides-complets.html": "Guides complets budget et économies",
        "/impots-complets.html": "Guide impôts France et Belgique",
        "/modeles-lettres.html": "Modèles de lettres",
        "/epargne-complets.html": "Guides épargne retraite, santé et prévoyance",
        "/prets-complets.html": "Guide complet des prêts bancaires",
        "/logement-complets.html": "Guide complet logement",
      };
      res.status(200).type("html").send(lockPage(titles[route]));
      return;
    }
    const html = await fs.readFile(path.join(privateDir, file), "utf8");
    res.type("html").send(html);
  });
}

app.use(express.static(publicDir, { extensions: ["html"], index: "index.html" }));

app.use((req, res) => {
  res.status(404).type("html").send(`<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><title>Page introuvable — ClairBudget</title>
<link rel="stylesheet" href="/css/styles.css"></head>
<body><div id="site-header"></div><main class="wrap narrow"><h1>Page introuvable</h1>
<p><a href="/">Retour à l’accueil</a></p></main><div id="site-footer"></div>
<script src="/js/site.js"></script></body></html>`);
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ error: "Une erreur est survenue." });
});

await sql("select 1 as ok");

app.listen(PORT, "0.0.0.0", () => {
  console.log(`ClairBudget écoute sur le port ${PORT}`);
});
