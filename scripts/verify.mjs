const base = process.env.APP_BASE_URL || "http://127.0.0.1:3000";

const pages = [
  "/",
  "/budget-gratuit.html",
  "/calculateur.html",
  "/astuces-economies.html",
  "/impots-apercu.html",
  "/epargne-apercu.html",
  "/prets.html",
  "/logement",
  "/acces.html",
  "/espace.html",
  "/guides-complets.html",
  "/impots-complets.html",
  "/modeles-lettres.html",
  "/epargne-complets.html",
  "/prets-complets.html",
  "/logement-complets.html",
  "/boite-a-idees",
  "/sitemap.xml",
  "/robots.txt",
];

function fail(message) {
  console.error(message);
  process.exitCode = 1;
}

const bodies = {};
for (const page of pages) {
  const response = await fetch(base + page);
  const text = await response.text();
  bodies[page] = text;
  if (response.status !== 200) fail(`${page} -> ${response.status}`);
  else console.log(`OK ${page}`);
}

for (const [page, text] of Object.entries(bodies)) {
  if (page !== "/acces.html" && page !== "/" && text.includes("25 €")) {
    fail(`Prix visible hors des pages autorisées : ${page}`);
  }
  if (text.includes("20 €")) {
    fail(`Ancien prix encore visible : ${page}`);
  }
}

if (!bodies["/acces.html"].includes("25 € qu'une seule fois — accès à vie")) {
  fail("La formulation du prix est absente de /acces.html");
}
if (!bodies["/"].includes("25 € qu'une seule fois (accès à vie)")) {
  fail("La phrase d’accroche avec le prix est absente de l’accueil.");
}
if (bodies["/"].toLowerCase().includes("prix")) {
  fail("La page d’accueil mentionne le mot prix.");
}
if (!bodies["/"].includes("Voir l'offre")) fail("Bouton Voir l'offre absent de l’accueil");
if (!bodies["/"].includes("Faire mon budget gratuit")) {
  fail("Le bouton d’accueil n’affiche plus Faire mon budget gratuit.");
}
if (!bodies["/"].includes("https://coaching-sportif-perso.onrender.com") || !bodies["/"].includes("NutriSport")) {
  fail("Le lien NutriSport est absent de l’accueil.");
}
if (!bodies["/boite-a-idees"].includes("Boîte à idées")) {
  fail("La page boîte à idées est incomplète.");
}
if (!bodies["/guides-complets.html"].includes("Voir l'offre")) {
  fail("La page guides n’est pas verrouillée pour un visiteur.");
}
if (bodies["/guides-complets.html"].includes("Plan 30 jours")) {
  fail("Le guide complet est visible sans accès.");
}
if (!bodies["/epargne-complets.html"].includes("Voir l'offre") || bodies["/epargne-complets.html"].includes("Donner de son vivant")) {
  fail("Le guide épargne n’est pas verrouillé pour un visiteur.");
}
if (!bodies["/epargne-apercu.html"].includes("Transmettre n’est pas gratuit")) {
  fail("L’aperçu épargne ne présente pas les droits de succession.");
}
if (!bodies["/prets.html"].includes("Les 3 critères que la banque regarde en premier")) {
  fail("L’aperçu prêts ne présente pas les critères bancaires.");
}
if (!bodies["/prets-complets.html"].includes("Voir l'offre") || bodies["/prets-complets.html"].includes("Plan de préparation sur 3 mois")) {
  fail("Le guide prêts n’est pas verrouillé pour un visiteur.");
}
if (!bodies["/logement"].includes("Les 5 vérifications immédiates lors d’une visite") || !bodies["/logement"].includes("Simulateur gratuit")) {
  fail("L’aperçu logement est incomplet.");
}
if (!bodies["/logement-complets.html"].includes("Voir l'offre") || bodies["/logement-complets.html"].includes("Checklist interactive de visite")) {
  fail("Le guide logement n’est pas verrouillé pour un visiteur.");
}
if (!bodies["/"].includes("Voir l’aperçu logement") || !bodies["/sitemap.xml"].includes("/logement")) {
  fail("La rubrique logement n’est pas visible depuis l’accueil ou le sitemap.");
}

const health = await fetch(base + "/api/health");
const healthBody = await health.json();
if (health.status !== 200 || healthBody.ok !== true) fail(`GET /api/health a échoué : ${health.status}`);
else console.log("OK /api/health");

const editorialPages = [
  "/budget-gratuit.html",
  "/calculateur.html",
  "/astuces-economies.html",
  "/impots-apercu.html",
  "/epargne-apercu.html",
  "/prets.html",
  "/logement",
];
for (const page of editorialPages) {
  if (!bodies[page].includes("Pièges à éviter") || !bodies[page].includes("Points à vérifier / valider avant d'agir")) {
    fail(`Encadrés éditoriaux absents : ${page}`);
  }
}

const { readFile } = await import("node:fs/promises");
const paidEditorial = [
  "private/guides-complets.html",
  "private/impots-complets.html",
  "private/modeles-lettres.html",
  "private/epargne-complets.html",
  "private/prets-complets.html",
  "private/logement-complets.html",
];
for (const file of paidEditorial) {
  const text = await readFile(new URL(`../${file}`, import.meta.url), "utf8");
  if (!text.includes("Pièges à éviter") || !text.includes("Points à vérifier / valider avant d'agir")) {
    fail(`Encadrés éditoriaux absents : ${file}`);
  }
}

const email = `verif-${Date.now()}@example.com`;
const password = "motdepasse-test";
const headers = {
  "Content-Type": "application/json",
  "Sec-Fetch-Site": "same-origin",
  Origin: base,
};

const register = await fetch(base + "/api/auth/register", {
  method: "POST",
  headers,
  body: JSON.stringify({ email, password }),
});
const cookie = register.headers.get("set-cookie")?.split(";")[0];
if (register.status !== 201 || !cookie) fail("Création de compte impossible");
else console.log("OK inscription");

const authHeaders = { ...headers, Cookie: cookie };

const profile = await fetch(base + "/api/profile", {
  method: "PUT",
  headers: authHeaders,
  body: JSON.stringify({ country: "FR", situation: "salarie", goal: "factures" }),
});
if (profile.status !== 200) fail("Profil non enregistré");
else console.log("OK profil");

const assistant = await fetch(base + "/api/assistant", {
  method: "POST",
  headers: authHeaders,
  body: JSON.stringify({ topic: "factures", question: "réduire mes factures" }),
});
const assistantBody = await assistant.json();
if (assistant.status !== 200 || !assistantBody.answer?.steps?.length) fail("Assistant en échec");
else console.log("OK assistant");

const succession = await fetch(base + "/api/assistant", {
  method: "POST",
  headers: authHeaders,
  body: JSON.stringify({ topic: "succession", question: "droits de succession et donation" }),
});
const successionBody = await succession.json();
if (succession.status !== 200 || !successionBody.answer?.steps?.some((step) => /notaire/i.test(step))) {
  fail("Assistant succession en échec");
} else console.log("OK assistant succession");

const loans = await fetch(base + "/api/assistant", {
  method: "POST",
  headers: authHeaders,
  body: JSON.stringify({ topic: "prets", question: "comment préparer un prêt immobilier" }),
});
const loansBody = await loans.json();
if (loans.status !== 200 || !loansBody.answer?.steps?.some((step) => /TAEG/i.test(step))) {
  fail("Assistant prêts en échec");
} else console.log("OK assistant prêts");

const { appBaseUrl, demoCheckoutAllowed, isPaidLifetimeSession, stripeConfigured } = await import("../lib/payments.js");
const previousStripeKey = process.env.STRIPE_SECRET_KEY;
process.env.STRIPE_SECRET_KEY = "  \n";
if (stripeConfigured()) fail("Une clé Stripe vide après trim a été acceptée.");
if (previousStripeKey === undefined) delete process.env.STRIPE_SECRET_KEY;
else process.env.STRIPE_SECRET_KEY = previousStripeKey;
const previousBase = process.env.APP_BASE_URL;
delete process.env.APP_BASE_URL;
if (appBaseUrl({ headers: { host: "internal-provider" } }) !== "https://clairbudget.onrender.com") {
  fail("L’URL publique de repli est incorrecte.");
}
if (appBaseUrl({ headers: { host: "clairbudget.apps.grok.bot", "x-forwarded-proto": "https" } }) !== "https://clairbudget.onrender.com") {
  fail("L’URL publique déduite des en-têtes est incorrecte.");
}
if (appBaseUrl({ headers: { host: "127.0.0.1:3000" } }) !== "http://127.0.0.1:3000") {
  fail("L’URL locale est incorrecte.");
}
if (previousBase === undefined) delete process.env.APP_BASE_URL;
else process.env.APP_BASE_URL = previousBase;

const paidSession = {
  payment_status: "paid",
  currency: "eur",
  amount_total: 2500,
  metadata: { userId: "user-1" },
  client_reference_id: "user-1",
};
if (!isPaidLifetimeSession(paidSession, "user-1")) fail("Une session payée valide a été refusée.");
if (isPaidLifetimeSession({ ...paidSession, amount_total: 2000 }, "user-1")) fail("Un montant incorrect a été accepté.");
if (isPaidLifetimeSession({ ...paidSession, payment_status: "unpaid" }, "user-1")) fail("Un paiement non réglé a été accepté.");
if (isPaidLifetimeSession(paidSession, "user-2")) fail("Une session d’un autre compte a été acceptée.");

const previousDemo = process.env.CLAIRBUDGET_DEMO_CHECKOUT;
delete process.env.CLAIRBUDGET_DEMO_CHECKOUT;
if (demoCheckoutAllowed({ headers: { host: "127.0.0.1:3000" } })) {
  fail("Le déblocage local reste actif sans réglage explicite.");
}
if (previousDemo === undefined) delete process.env.CLAIRBUDGET_DEMO_CHECKOUT;
else process.env.CLAIRBUDGET_DEMO_CHECKOUT = previousDemo;

const locked = await fetch(base + "/api/dashboard", { headers: { Cookie: cookie } });
if (locked.status !== 403) fail(`Dashboard non verrouillé : ${locked.status}`);
else console.log("OK dashboard verrouillé");

const paidApi = await fetch(base + "/api/dashboard/checks", { headers: { Cookie: cookie } });
if (paidApi.status !== 403) fail(`Check-list non verrouillée : ${paidApi.status}`);
else console.log("OK check-list verrouillée");

const checkout = await fetch(base + "/api/checkout", {
  method: "POST",
  headers: authHeaders,
  body: "{}",
});
const checkoutBody = await checkout.json();
if ("stripeType" in checkoutBody) fail("Le checkout expose un détail technique Stripe.");
const afterCheckout = await fetch(base + "/api/dashboard", { headers: { Cookie: cookie } });
if (checkout.status === 503 && afterCheckout.status === 403) {
  console.log("OK paiement indisponible sans ouvrir l’accès");
} else if (checkout.status === 200 && checkoutBody.demo && afterCheckout.status === 200) {
  console.log("OK déblocage local explicite");
} else {
  fail(`Checkout a modifié l’accès de façon inattendue : ${checkout.status}`);
}

const rejected = await fetch(base + "/api/feedback", {
  method: "POST",
  headers,
  body: JSON.stringify({ liked: "  ", disliked: "", improvement_ideas: "", page_path: "/" }),
});
if (rejected.status !== 400) fail(`Un avis vide a été accepté : ${rejected.status}`);
else console.log("OK avis vide refusé");

const stamp = Date.now();
const xssDisliked = `<script>alert(1)</script> trop long ${stamp}`;
const xssIdea = `<img src=x onerror=alert(1)> idée claire ${stamp}`;
const feedbackPost = await fetch(base + "/api/feedback", {
  method: "POST",
  headers,
  body: JSON.stringify({
    liked: "Les guides sont clairs",
    disliked: xssDisliked,
    improvement_ideas: xssIdea,
    value_for_money: "Visiteur gratuit / pas encore acheté",
    pseudo: "Camille",
    page_path: "/boite-a-idees",
  }),
});
if (feedbackPost.status !== 201) fail(`POST /api/feedback a échoué : ${feedbackPost.status}`);
else console.log("OK avis enregistré");

const likedOnly = await fetch(base + "/api/feedback", {
  method: "POST",
  headers,
  body: JSON.stringify({ liked: `Seulement un avis positif ${stamp}`, page_path: "/" }),
});
if (likedOnly.status !== 201) fail(`Un avis avec seulement le champ aimé a été refusé : ${likedOnly.status}`);
else console.log("OK avis avec un seul champ");

const ideasOnlyText = `Nouvelle rubrique ${stamp}`;
const ideasOnly = await fetch(base + "/api/feedback", {
  method: "POST",
  headers,
  body: JSON.stringify({ improvement_ideas: ideasOnlyText, page_path: "/boite-a-idees" }),
});
if (ideasOnly.status !== 201) fail(`Un avis avec seulement une idée a été refusé : ${ideasOnly.status}`);
else console.log("OK avis avec seulement une idée");

const feedbackGet = await fetch(base + "/api/feedback");
const feedbackBody = await feedbackGet.json();
const saved = feedbackBody.entries?.find((entry) => entry.improvement_ideas === xssIdea);
const likedSaved = feedbackBody.entries?.find((entry) => entry.liked === `Seulement un avis positif ${stamp}`);
const ideasSaved = feedbackBody.entries?.find((entry) => entry.improvement_ideas === ideasOnlyText);
if (
  feedbackGet.status !== 200 ||
  !saved ||
  saved.pseudo !== "Camille" ||
  saved.disliked !== xssDisliked ||
  saved.liked !== "Les guides sont clairs" ||
  !likedSaved ||
  likedSaved.disliked ||
  likedSaved.improvement_ideas ||
  !ideasSaved ||
  ideasSaved.liked ||
  ideasSaved.disliked
) {
  fail("GET /api/feedback ne renvoie pas les trois champs de l’avis récent.");
} else console.log("OK avis listés");

const siteJs = await fetch(base + "/js/site.js").then((response) => response.text());
if (
  !siteJs.includes("Ce que vous n’avez pas aimé") ||
  !siteJs.includes("Vos idées pour améliorer le site") ||
  !siteJs.includes("Nouvelles rubriques, sujets manquants, outils ou améliorations que vous aimeriez voir...") ||
  siteJs.includes("disliked_or_idea")
) {
  fail("Le formulaire ne sépare pas clairement les champs d’avis.");
} else console.log("OK formulaire à trois champs");

const serverSource = await readFile(new URL("../server.js", import.meta.url), "utf8");
if (serverSource.includes("stripeType")) fail("Le serveur renvoie encore stripeType.");
const paymentsSource = await readFile(new URL("../lib/payments.js", import.meta.url), "utf8");
if (!paymentsSource.includes("managed_payments: { enabled: false }")) {
  fail("Le checkout n’indique pas managed_payments désactivé.");
}
if (!paymentsSource.includes("CHECKOUT_AMOUNT_CENTS = 2500")) {
  fail("Le montant du checkout n’est plus 2500 centimes.");
}

if (process.exitCode) {
  console.error("Vérification en échec");
  process.exit(1);
}
console.log("Vérification terminée");
