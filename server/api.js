import { randomBytes, randomUUID, scrypt as scryptCb, timingSafeEqual, createHash } from "node:crypto";
import { promisify } from "node:util";
import { sql } from "./db.js";
import { generateMealPlan, habitsFromBody, profileGoalToMealGoal } from "./meal-habits.js";
import { buildDashboard } from "./plan.js";
import { paidContent } from "./paid-content.js";
import { createCheckout, retrieveSession, sessionPaidFor, stripeKey, verifyWebhook, webhookSecret } from "./stripe.js";

const scrypt = promisify(scryptCb);
const attempts = new Map();

function json(status, body, headers = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...headers,
    },
  });
}

function cookieValue(request, name) {
  const header = request.headers.get("cookie") || "";
  const part = header.split(";").map((item) => item.trim()).find((item) => item.startsWith(`${name}=`));
  return part ? decodeURIComponent(part.slice(name.length + 1)) : "";
}

function sessionCookie(token, request, maxAge) {
  const secure = new URL(request.url).protocol === "https:" || Boolean(process.env.CURSOR_APP_ID);
  return `nutrisport_session=${token}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${maxAge}${secure ? "; Secure" : ""}`;
}

function sameSiteOk(request) {
  const site = request.headers.get("sec-fetch-site");
  if (site) return site === "same-origin" || site === "none";
  const origin = request.headers.get("origin");
  return Boolean(origin) && origin !== "null";
}

function limited(key) {
  const now = Date.now();
  const row = attempts.get(key) || { count: 0, start: now };
  if (now - row.start > 15 * 60_000) {
    row.count = 0;
    row.start = now;
  }
  row.count += 1;
  attempts.set(key, row);
  return row.count > 20;
}

async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const hash = await scrypt(password, salt, 64);
  return `scrypt$${salt}$${hash.toString("hex")}`;
}

async function verifyPassword(password, stored) {
  const [scheme, salt, hex] = String(stored).split("$");
  if (scheme !== "scrypt" || !salt || !hex) return false;
  const hash = await scrypt(password, salt, 64);
  const expected = Buffer.from(hex, "hex");
  return expected.length === hash.length && timingSafeEqual(expected, hash);
}

function tokenHash(token) {
  return createHash("sha256").update(token).digest("hex");
}

async function currentUser(request) {
  const token = cookieValue(request, "nutrisport_session");
  if (!token) return null;
  const rows = await sql(
    `select users.id, users.email, users.has_paid
     from sessions join users on users.id = sessions.user_id
     where sessions.token_hash = $1 and sessions.expires_at > now()`,
    [tokenHash(token)],
  );
  return rows[0] || null;
}

async function createSession(userId) {
  const token = randomBytes(32).toString("hex");
  const expires = new Date(Date.now() + 14 * 24 * 60 * 60_000).toISOString();
  await sql("insert into sessions (token_hash, user_id, expires_at) values ($1, $2, $3)", [tokenHash(token), userId, expires]);
  return token;
}

function cleanEmail(value) {
  const email = String(value || "").trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : "";
}

function profileFrom(body) {
  const sex = body.sex === "homme" ? "homme" : body.sex === "femme" ? "femme" : "";
  const goal = ["perte", "seche", "maintien", "masse", "reprise", "forme"].includes(body.goal) ? body.goal : "";
  const activity = ["sedentaire", "leger", "modere", "actif", "tres_actif"].includes(body.activity) ? body.activity : "";
  const diet = ["classique", "vegetarien", "vegetalien", "sans_lactose"].includes(body.diet) ? body.diet : "";
  const equipment = ["aucun", "accessoires", "salle"].includes(body.equipment) ? body.equipment : "";
  const age = Number(body.age);
  const height = Number(body.height_cm);
  const weight = Number(body.weight_kg);
  const goalWeight = body.goal_weight_kg === "" || body.goal_weight_kg == null ? null : Number(body.goal_weight_kg);
  const sessions = Number(body.sessions_per_week);
  const name = String(body.display_name || "").trim().slice(0, 40);
  if (!sex || !goal || !activity || !diet || !equipment) return null;
  if (![age, height, weight, sessions].every(Number.isFinite)) return null;
  if (age < 18 || age > 90 || height < 130 || height > 220 || weight < 35 || weight > 250) return null;
  if (sessions < 0 || sessions > 7) return null;
  if (goalWeight != null && (!Number.isFinite(goalWeight) || goalWeight < 35 || goalWeight > 250)) return null;
  return {
    display_name: name,
    age,
    sex,
    height_cm: height,
    weight_kg: weight,
    goal_weight_kg: goalWeight,
    goal,
    activity,
    diet,
    equipment,
    sessions_per_week: sessions,
  };
}

function day(value) {
  return String(value).slice(0, 10);
}

async function markPaid(userId, sessionId) {
  await sql(
    `update users
     set has_paid = true,
         paid_at = coalesce(paid_at, now()),
         stripe_session_id = coalesce(stripe_session_id, $2)
     where id = $1`,
    [userId, sessionId],
  );
}

async function readJson(request) {
  const text = await request.text();
  if (text.length > 20_000) {
    const error = new Error("too large");
    error.status = 413;
    throw error;
  }
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    const error = new Error("invalid json");
    error.status = 400;
    throw error;
  }
}

function clientKey(request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}

export async function handleApi(request) {
  const url = new URL(request.url);

  if (url.pathname === "/api/stripe/webhook" && request.method === "POST") {
    const payload = await request.text();
    if (payload.length > 256_000) return json(413, { error: "Requête trop grande." });
    const secret = webhookSecret();
    if (secret && !verifyWebhook(payload, request.headers.get("stripe-signature"), secret)) {
      return json(400, { error: "Signature Stripe invalide." });
    }
    if (!stripeKey()) return json(503, { error: "Paiement non configuré." });
    let event;
    try {
      event = JSON.parse(payload);
    } catch {
      return json(400, { error: "Événement invalide." });
    }
    const sessionId = event?.data?.object?.id;
    if (typeof sessionId === "string" && sessionId.startsWith("cs_")) {
      const session = await retrieveSession(sessionId);
      const userId = session?.client_reference_id || session?.metadata?.user_id;
      if (userId && sessionPaidFor(session, userId)) await markPaid(userId, session.id);
    }
    return json(200, { received: true });
  }

  if (request.method !== "GET" && !sameSiteOk(request)) {
    return json(403, { error: "Requête refusée." });
  }

  if (url.pathname === "/api/register" && request.method === "POST") {
    if (limited(`reg:${clientKey(request)}`)) return json(429, { error: "Trop de tentatives. Réessayez plus tard." });
    const body = await readJson(request);
    const email = cleanEmail(body.email);
    const password = String(body.password || "");
    if (!email || password.length < 10 || password.length > 200) {
      return json(400, { error: "E-mail ou mot de passe invalide. Le mot de passe doit contenir au moins 10 caractères." });
    }
    const existing = await sql("select id from users where email = $1", [email]);
    if (existing.length) return json(409, { error: "Un compte existe déjà avec cet e-mail." });
    const id = randomUUID();
    try {
      await sql("insert into users (id, email, password_hash) values ($1, $2, $3)", [id, email, await hashPassword(password)]);
    } catch (error) {
      if (String(error.code) === "23505") return json(409, { error: "Un compte existe déjà avec cet e-mail." });
      throw error;
    }
    const token = await createSession(id);
    return json(201, { ok: true }, { "set-cookie": sessionCookie(token, request, 14 * 24 * 3600) });
  }

  if (url.pathname === "/api/login" && request.method === "POST") {
    if (limited(`login:${clientKey(request)}`)) return json(429, { error: "Trop de tentatives. Réessayez plus tard." });
    const body = await readJson(request);
    const email = cleanEmail(body.email);
    const password = String(body.password || "");
    const rows = email ? await sql("select id, password_hash from users where email = $1", [email]) : [];
    const ok = rows[0] ? await verifyPassword(password, rows[0].password_hash) : false;
    if (!ok) return json(401, { error: "E-mail ou mot de passe incorrect." });
    const token = await createSession(rows[0].id);
    return json(200, { ok: true }, { "set-cookie": sessionCookie(token, request, 14 * 24 * 3600) });
  }

  if (url.pathname === "/api/logout" && request.method === "POST") {
    const token = cookieValue(request, "nutrisport_session");
    if (token) await sql("delete from sessions where token_hash = $1", [tokenHash(token)]);
    return json(200, { ok: true }, { "set-cookie": sessionCookie("", request, 0) });
  }

  const user = await currentUser(request);
  if (url.pathname === "/api/me" && request.method === "GET") {
    if (!user) return json(401, { error: "Non connecté." });
    const profiles = await sql("select * from profiles where user_id = $1", [user.id]);
    const weights = (await sql("select logged_on::text as logged_on, weight_kg from weight_logs where user_id = $1 order by logged_on desc limit 30", [user.id]))
      .map((row) => ({ ...row, logged_on: day(row.logged_on) }));
    const sessions = (await sql("select logged_on::text as logged_on, title, minutes, note from session_logs where user_id = $1 order by logged_on desc limit 30", [user.id]))
      .map((row) => ({ ...row, logged_on: day(row.logged_on) }));
    const profile = profiles[0] || null;
    const paid = Boolean(user.has_paid);
    const mobility = paid
      ? (await sql("select logged_on::text as logged_on, pain, mobility, zone, note from mobility_logs where user_id = $1 order by logged_on desc limit 30", [user.id]))
        .map((row) => ({ ...row, logged_on: day(row.logged_on) }))
      : [];
    const sleep = paid
      ? (await sql("select logged_on::text as logged_on, bedtime, wake_time, hours, quality, note from sleep_logs where user_id = $1 order by logged_on desc limit 30", [user.id]))
        .map((row) => ({ ...row, logged_on: day(row.logged_on) }))
      : [];
    const fitness = paid
      ? (await sql("select logged_on::text as logged_on, force_level, cardio_level, mobility_level, overall, push_variant, push_reps, plank_sec, chair_sec, cardio_type, cardio_value, mobility from fitness_tests where user_id = $1 order by logged_on desc limit 24", [user.id]))
        .map((row) => ({ ...row, logged_on: day(row.logged_on) }))
      : [];
    const yogaProfiles = await sql("select yoga_goal, yoga_level, yoga_body, sensitive, minutes from yoga_profiles where user_id = $1", [user.id]);
    const yogaLogs = paid
      ? (await sql("select logged_on::text as logged_on, title, minutes, feeling, note from yoga_logs where user_id = $1 order by logged_on desc limit 30", [user.id]))
        .map((row) => ({ ...row, logged_on: day(row.logged_on) }))
      : [];
    return json(200, {
      email: user.email,
      has_paid: paid,
      stripe_ready: Boolean(stripeKey()),
      profile: paid ? profile : null,
      dashboard: paid && profile ? buildDashboard(profile) : null,
      weights: paid ? weights : [],
      sessions: paid ? sessions : [],
      mobility,
      sleep,
      fitness,
      yoga_profile: yogaProfiles[0] || null,
      yoga_logs: yogaLogs,
    });
  }

  if (url.pathname === "/api/yoga-profile" && request.method === "PUT") {
    if (!user) return json(401, { error: "Non connecté." });
    const body = await readJson(request);
    const yogaGoal = ["debuter", "dos", "sommeil", "souplesse", "stress"].includes(body.yoga_goal) ? body.yoga_goal : "";
    const yogaLevel = ["grand_debutant", "debutant", "intermediaire", "reprise"].includes(body.yoga_level) ? body.yoga_level : "";
    const yogaBody = ["standard", "raide", "surpoids", "senior"].includes(body.yoga_body) ? body.yoga_body : "";
    const minutes = Number(body.minutes);
    const allowedZones = new Set(["aucune", "dos", "nuque", "epaules", "genoux", "stress", "sommeil"]);
    const sensitive = String(body.sensitive || "aucune")
      .split(",")
      .map((item) => item.trim())
      .filter((item) => allowedZones.has(item));
    if (!yogaGoal || !yogaLevel || !yogaBody || ![10, 15, 20, 30, 45].includes(minutes) || !sensitive.length) {
      return json(400, { error: "Orientation yoga incomplète." });
    }
    await sql(
      `insert into yoga_profiles (user_id, yoga_goal, yoga_level, yoga_body, sensitive, minutes, updated_at)
       values ($1, $2, $3, $4, $5, $6, now())
       on conflict (user_id) do update set
         yoga_goal = excluded.yoga_goal,
         yoga_level = excluded.yoga_level,
         yoga_body = excluded.yoga_body,
         sensitive = excluded.sensitive,
         minutes = excluded.minutes,
         updated_at = now()`,
      [user.id, yogaGoal, yogaLevel, yogaBody, sensitive.join(","), minutes],
    );
    return json(200, { ok: true });
  }

  if (url.pathname === "/api/yoga-logs" && request.method === "POST") {
    if (!user) return json(401, { error: "Non connecté." });
    if (!user.has_paid) return json(402, { error: "Le suivi des séances yoga fait partie de l’accès complet." });
    const body = await readJson(request);
    const title = String(body.title || "").trim().slice(0, 80);
    const loggedOn = String(body.logged_on || "").slice(0, 10);
    const minutes = body.minutes === "" || body.minutes == null ? null : Number(body.minutes);
    const feeling = body.feeling === "" || body.feeling == null ? null : Number(body.feeling);
    const note = String(body.note || "").trim().slice(0, 200);
    if (!title || !/^\d{4}-\d{2}-\d{2}$/.test(loggedOn) || (minutes != null && (!Number.isFinite(minutes) || minutes < 1 || minutes > 180)) || (feeling != null && (!Number.isInteger(feeling) || feeling < 1 || feeling > 5))) {
      return json(400, { error: "Séance yoga invalide." });
    }
    await sql(
      "insert into yoga_logs (id, user_id, logged_on, title, minutes, feeling, note) values ($1, $2, $3, $4, $5, $6, $7)",
      [randomUUID(), user.id, loggedOn, title, minutes, feeling, note],
    );
    return json(200, { ok: true });
  }

  if (url.pathname === "/api/content" && request.method === "GET") {
    if (!user) return json(401, { error: "Non connecté." });
    if (!user.has_paid) return json(402, { error: "Accès complet requis." });
    const slug = url.searchParams.get("slug") || "";
    const html = paidContent[slug];
    if (!html) return json(404, { error: "Page introuvable." });
    return json(200, { html });
  }

  if (url.pathname === "/api/publicite" && request.method === "POST") {
    if (limited(`ad:${clientKey(request)}`)) return json(429, { error: "Trop de demandes. Réessayez plus tard." });
    const body = await readJson(request);
    const name = String(body.name || "").trim().slice(0, 120);
    const email = cleanEmail(body.email);
    const format = String(body.format || "").trim().slice(0, 200);
    const budget = String(body.budget || "").trim().slice(0, 80);
    const message = String(body.message || "").trim().slice(0, 4000);
    if (name.length < 2 || !email || format.length < 2 || budget.length < 1 || message.length < 10) {
      return json(400, { error: "Vérifiez le nom, l’e-mail, le format, le budget et le message." });
    }
    await sql(
      "insert into ad_inquiries (id, name, email, format, budget, message) values ($1, $2, $3, $4, $5, $6)",
      [randomUUID(), name, email, format, budget, message],
    );
    return json(201, {
      ok: true,
      message: "Votre demande a bien été enregistrée. Elle sera étudiée avant toute validation.",
    });
  }

  if (url.pathname === "/api/feedback" && request.method === "GET") {
    const rows = await sql(
      `select id, created_at, page_path, pseudo, liked, disliked, disliked_or_idea, improvement_ideas, value_for_money
       from site_feedback
       order by created_at desc
       limit 100`,
    );
    return json(200, {
      items: rows.map((row) => {
        const disliked = String(row.disliked || row.disliked_or_idea || "");
        return {
          id: row.id,
          created_at: row.created_at instanceof Date ? row.created_at.toISOString() : String(row.created_at),
          page_path: row.page_path || "",
          pseudo: row.pseudo || "",
          liked: row.liked || "",
          disliked,
          disliked_or_idea: disliked,
          improvement_ideas: row.improvement_ideas || "",
          value_for_money: row.value_for_money || "",
        };
      }),
    });
  }

  if (url.pathname === "/api/feedback" && request.method === "POST") {
    if (limited(`fb:${clientKey(request)}`)) return json(429, { error: "Trop de messages. Réessayez plus tard." });
    const body = await readJson(request);
    const liked = String(body.liked || "").trim().slice(0, 500);
    const disliked = String(body.disliked || body.disliked_or_idea || "").trim().slice(0, 2000);
    const improvementIdeas = String(body.improvement_ideas || "").trim().slice(0, 2000);
    const pseudo = String(body.pseudo || "").trim().slice(0, 40);
    const valueForMoney = ["oui_totalement", "plutot_oui", "moyennement", "visiteur_gratuit"].includes(body.value_for_money)
      ? body.value_for_money
      : "";
    let pagePath = String(body.page_path || "").trim().slice(0, 200);
    if (!pagePath.startsWith("/") || pagePath.startsWith("//") || /[\s\\]/.test(pagePath)) pagePath = "/";
    if (liked.length < 2 && disliked.length < 2 && improvementIdeas.length < 2) {
      return json(400, { error: "Écrivez au moins un avis ou une idée, en quelques mots." });
    }
    await sql(
      `insert into site_feedback (id, page_path, pseudo, liked, disliked, disliked_or_idea, improvement_ideas, value_for_money, user_id)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
      [
        randomUUID(),
        pagePath,
        pseudo || null,
        liked || null,
        disliked || null,
        disliked || null,
        improvementIdeas || null,
        valueForMoney || null,
        user?.id || null,
      ],
    );
    return json(201, {
      ok: true,
      message: "Merci, votre message a bien été enregistré.",
    });
  }

  if (url.pathname === "/api/checkout" && request.method === "POST") {
    if (!user) return json(401, { error: "Connectez-vous pour payer." });
    if (user.has_paid) return json(200, { url: "/espace.html" });
    if (!stripeKey()) {
      return json(503, { error: "Le paiement n’est pas encore activé. Le propriétaire du site doit ajouter sa clé Stripe." });
    }
    const session = await createCheckout(user.id, request);
    return json(200, { url: session.url });
  }

  if (url.pathname === "/api/checkout/confirm" && request.method === "GET") {
    if (!user) return json(401, { error: "Connectez-vous pour confirmer le paiement." });
    if (!stripeKey()) return json(503, { error: "Le paiement n’est pas encore activé." });
    const sessionId = url.searchParams.get("session_id") || "";
    if (!sessionId.startsWith("cs_")) return json(400, { error: "Session de paiement invalide." });
    const session = await retrieveSession(sessionId);
    if (!sessionPaidFor(session, user.id)) return json(402, { error: "Le paiement n’est pas confirmé pour ce compte." });
    await markPaid(user.id, session.id);
    return json(200, { ok: true, has_paid: true });
  }

  if (!user) return json(401, { error: "Non connecté." });
  if (!user.has_paid) return json(402, { error: "L’espace coach personnel fait partie de l’accès complet." });

  if (url.pathname === "/api/meal-habits" && request.method === "GET") {
    const profiles = await sql("select goal from profiles where user_id = $1", [user.id]);
    const suggestedGoal = profileGoalToMealGoal(profiles[0]?.goal);
    const rows = await sql(
      `select goal, breakfast, lunch, snacks, dinner, tags, exclusions, plan_json, updated_at
       from meal_habit_plans where user_id = $1`,
      [user.id],
    );
    if (!rows[0]) {
      return json(200, { saved: false, suggested_goal: suggestedGoal, habits: null, plan: null });
    }
    let tags = [];
    try {
      tags = JSON.parse(rows[0].tags || "[]");
    } catch {
      tags = [];
    }
    let plan = null;
    try {
      plan = JSON.parse(rows[0].plan_json);
    } catch {
      plan = null;
    }
    return json(200, {
      saved: true,
      suggested_goal: suggestedGoal,
      habits: {
        goal: rows[0].goal,
        breakfast: rows[0].breakfast || "",
        lunch: rows[0].lunch || "",
        snacks: rows[0].snacks || "",
        dinner: rows[0].dinner || "",
        tags,
        exclusions: rows[0].exclusions || "",
      },
      plan,
      updated_at: rows[0].updated_at instanceof Date ? rows[0].updated_at.toISOString() : String(rows[0].updated_at || ""),
    });
  }

  if (url.pathname === "/api/meal-habits" && request.method === "POST") {
    const habits = habitsFromBody(await readJson(request));
    if (!habits) {
      return json(400, { error: "Indiquez un objectif et au moins un repas habituel ou un aliment coché." });
    }
    const plan = generateMealPlan(habits);
    await sql(
      `insert into meal_habit_plans (user_id, goal, breakfast, lunch, snacks, dinner, tags, exclusions, plan_json, updated_at)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, now())
       on conflict (user_id) do update set
         goal = excluded.goal,
         breakfast = excluded.breakfast,
         lunch = excluded.lunch,
         snacks = excluded.snacks,
         dinner = excluded.dinner,
         tags = excluded.tags,
         exclusions = excluded.exclusions,
         plan_json = excluded.plan_json,
         updated_at = now()`,
      [
        user.id,
        habits.goal,
        habits.breakfast,
        habits.lunch,
        habits.snacks,
        habits.dinner,
        JSON.stringify(habits.tags),
        habits.exclusions,
        JSON.stringify(plan),
      ],
    );
    return json(200, { ok: true, saved: true, habits, plan });
  }

  if (url.pathname === "/api/profile" && request.method === "PUT") {
    const profile = profileFrom(await readJson(request));
    if (!profile) return json(400, { error: "Profil incomplet ou hors des limites prévues pour un adulte." });
    await sql(
      `insert into profiles (
        user_id, display_name, age, sex, height_cm, weight_kg, goal_weight_kg, goal, activity, diet, equipment, sessions_per_week, updated_at
      ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12, now())
      on conflict (user_id) do update set
        display_name = excluded.display_name,
        age = excluded.age,
        sex = excluded.sex,
        height_cm = excluded.height_cm,
        weight_kg = excluded.weight_kg,
        goal_weight_kg = excluded.goal_weight_kg,
        goal = excluded.goal,
        activity = excluded.activity,
        diet = excluded.diet,
        equipment = excluded.equipment,
        sessions_per_week = excluded.sessions_per_week,
        updated_at = now()`,
      [
        user.id,
        profile.display_name,
        profile.age,
        profile.sex,
        profile.height_cm,
        profile.weight_kg,
        profile.goal_weight_kg,
        profile.goal,
        profile.activity,
        profile.diet,
        profile.equipment,
        profile.sessions_per_week,
      ],
    );
    return json(200, { ok: true, dashboard: buildDashboard(profile) });
  }

  if (url.pathname === "/api/weights" && request.method === "POST") {
    const body = await readJson(request);
    const weight = Number(body.weight_kg);
    const loggedOn = String(body.logged_on || "").slice(0, 10);
    if (!Number.isFinite(weight) || weight < 35 || weight > 250 || !/^\d{4}-\d{2}-\d{2}$/.test(loggedOn)) {
      return json(400, { error: "Poids ou date invalide." });
    }
    await sql(
      `insert into weight_logs (id, user_id, logged_on, weight_kg) values ($1, $2, $3, $4)
       on conflict (user_id, logged_on) do update set weight_kg = excluded.weight_kg`,
      [randomUUID(), user.id, loggedOn, weight],
    );
    return json(200, { ok: true });
  }

  if (url.pathname === "/api/sessions" && request.method === "POST") {
    const body = await readJson(request);
    const title = String(body.title || "").trim().slice(0, 80);
    const loggedOn = String(body.logged_on || "").slice(0, 10);
    const minutes = body.minutes === "" || body.minutes == null ? null : Number(body.minutes);
    const note = String(body.note || "").trim().slice(0, 200);
    if (!title || !/^\d{4}-\d{2}-\d{2}$/.test(loggedOn) || (minutes != null && (!Number.isFinite(minutes) || minutes < 1 || minutes > 300))) {
      return json(400, { error: "Séance invalide." });
    }
    await sql("insert into session_logs (id, user_id, logged_on, title, minutes, note) values ($1, $2, $3, $4, $5, $6)", [
      randomUUID(),
      user.id,
      loggedOn,
      title,
      minutes,
      note,
    ]);
    return json(200, { ok: true });
  }

  if (url.pathname === "/api/mobility" && request.method === "POST") {
    const body = await readJson(request);
    const loggedOn = String(body.logged_on || "").slice(0, 10);
    const pain = Number(body.pain);
    const mobility = Number(body.mobility);
    const zone = ["lombaires", "nuque", "haut-du-dos", "general"].includes(body.zone) ? body.zone : "";
    const note = String(body.note || "").trim().slice(0, 200);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(loggedOn) || !Number.isInteger(pain) || pain < 0 || pain > 10 || !Number.isInteger(mobility) || mobility < 0 || mobility > 10 || !zone) {
      return json(400, { error: "Suivi dos invalide." });
    }
    await sql(
      "insert into mobility_logs (id, user_id, logged_on, pain, mobility, zone, note) values ($1, $2, $3, $4, $5, $6, $7)",
      [randomUUID(), user.id, loggedOn, pain, mobility, zone, note],
    );
    return json(200, { ok: true });
  }

  if (url.pathname === "/api/sleep" && request.method === "POST") {
    const body = await readJson(request);
    const loggedOn = String(body.logged_on || "").slice(0, 10);
    const bedtime = String(body.bedtime || "");
    const wake = String(body.wake_time || "");
    const quality = Number(body.quality);
    const note = String(body.note || "").trim().slice(0, 200);
    const clock = /^([01]\d|2[0-3]):[0-5]\d$/;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(loggedOn) || !clock.test(bedtime) || !clock.test(wake) || !Number.isInteger(quality) || quality < 1 || quality > 5) {
      return json(400, { error: "Journal de sommeil invalide." });
    }
    const [bedH, bedM] = bedtime.split(":").map(Number);
    const [wakeH, wakeM] = wake.split(":").map(Number);
    let minutes = wakeH * 60 + wakeM - (bedH * 60 + bedM);
    if (minutes <= 0) minutes += 24 * 60;
    const hours = Math.round((minutes / 60) * 10) / 10;
    await sql(
      `insert into sleep_logs (id, user_id, logged_on, bedtime, wake_time, hours, quality, note)
       values ($1, $2, $3, $4, $5, $6, $7, $8)
       on conflict (user_id, logged_on) do update set
         bedtime = excluded.bedtime,
         wake_time = excluded.wake_time,
         hours = excluded.hours,
         quality = excluded.quality,
         note = excluded.note`,
      [randomUUID(), user.id, loggedOn, bedtime, wake, hours, quality, note],
    );
    return json(200, { ok: true, hours });
  }

  if (url.pathname === "/api/fitness-tests" && request.method === "POST") {
    const body = await readJson(request);
    const loggedOn = String(body.logged_on || "").slice(0, 10);
    const pushVariant = ["mur", "genoux", "classiques"].includes(body.push_variant) ? body.push_variant : "";
    const pushReps = Number(body.push_reps);
    const plankSec = Number(body.plank_sec);
    const chairSec = Number(body.chair_sec);
    const cardioType = ["marche", "ruffier", "demi-cooper", "cooper"].includes(body.cardio_type) ? body.cardio_type : "";
    const cardioValue = Number(body.cardio_value);
    const mobility = Number(body.mobility);
    const levels = ["À construire", "Débutant", "Intermédiaire", "Confirmé", "Avancé"];
    const forceLevel = levels.includes(body.force_level) ? body.force_level : "";
    const cardioLevel = levels.includes(body.cardio_level) ? body.cardio_level : "";
    const mobilityLevel = levels.includes(body.mobility_level) ? body.mobility_level : "";
    const overall = levels.includes(body.overall) ? body.overall : "";
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(loggedOn)
      || !pushVariant
      || !Number.isInteger(pushReps) || pushReps < 0 || pushReps > 120
      || !Number.isInteger(plankSec) || plankSec < 0 || plankSec > 300
      || !Number.isInteger(chairSec) || chairSec < 0 || chairSec > 300
      || !cardioType
      || !Number.isFinite(cardioValue)
      || !Number.isInteger(mobility) || mobility < 0 || mobility > 10
      || !forceLevel || !cardioLevel || !mobilityLevel || !overall
    ) {
      return json(400, { error: "Bilan sportif invalide." });
    }
    await sql(
      `insert into fitness_tests (
         id, user_id, logged_on, push_variant, push_reps, plank_sec, chair_sec,
         cardio_type, cardio_value, mobility, force_level, cardio_level, mobility_level, overall
       ) values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
       on conflict (user_id, logged_on) do update set
         push_variant = excluded.push_variant,
         push_reps = excluded.push_reps,
         plank_sec = excluded.plank_sec,
         chair_sec = excluded.chair_sec,
         cardio_type = excluded.cardio_type,
         cardio_value = excluded.cardio_value,
         mobility = excluded.mobility,
         force_level = excluded.force_level,
         cardio_level = excluded.cardio_level,
         mobility_level = excluded.mobility_level,
         overall = excluded.overall`,
      [randomUUID(), user.id, loggedOn, pushVariant, pushReps, plankSec, chairSec, cardioType, cardioValue, mobility, forceLevel, cardioLevel, mobilityLevel, overall],
    );
    return json(200, { ok: true });
  }

  return json(404, { error: "Introuvable." });
}

export async function route(request) {
  try {
    return await handleApi(request);
  } catch (error) {
    const status = error.status || 500;
    return json(status, { error: status === 500 ? "Erreur serveur." : "Requête invalide." });
  }
}
