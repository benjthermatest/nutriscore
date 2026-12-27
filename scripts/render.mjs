import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { pages } from "../src/content/index.js";
import { HOME_FAQ, NOINDEX, OG_IMAGE, SITE_URL, escapeAttr, pageUrl, seoFor } from "../src/seo.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const nav = [
  ["/", "Accueil", "free"],
  ["/nutrition.html", "Nutrition", "free"],
  ["/exercices.html", "Exercices", "free"],
  ["/tests-sportifs.html", "Tests", "free"],
  ["/mal-de-dos.html", "Dos", "free"],
  ["/sommeil.html", "Sommeil", "free"],
  ["/yoga.html", "Yoga", "free"],
  ["/trois-reperes.html", "3 repères", "free"],
  ["/bibliotheque.html", "Bibliothèque", "paid"],
  ["/programmes.html", "Programmes", "paid"],
  ["/outils.html", "Outils", "paid"],
  ["/faq.html", "FAQ", "paid"],
  ["/acces.html", "Voir l’offre", "offer"],
];

function paywall(page) {
  const detail = page.slug === "espace"
    ? "Le profil sauvegardé, le tableau de bord calories et macros, les idées de repas, les exercices adaptés et le suivi du poids et des séances s’ouvrent avec l’accès à vie."
    : "Le texte complet, les tableaux et les schémas de cette page s’ouvrent avec l’accès à vie.";
  return `
    <p class="kicker">Accès complet</p>
    <h1>${page.title}</h1>
    <p class="lead">${page.description}</p>
    <div class="paywall">
      <p class="badge badge-paid">Inclus dans l’accès complet</p>
      <p class="fresh">Mis à jour régulièrement</p>
      <h2>Aperçu de cette page</h2>
      <p>${page.description}</p>
      <p>${detail}</p>
      <p class="offer-line">Accès à vie • Aucun abonnement</p>
      <div class="actions">
        <a class="btn btn-primary" href="/acces.html">Voir l’offre</a>
        <a class="btn btn-secondary" href="/compte.html">Créer un compte ou se connecter</a>
      </div>
      <p class="pay-message" role="status"></p>
    </div>`;
}

function jsonLd(page) {
  const seo = seoFor(page);
  const url = pageUrl(page.slug);
  const graph = [];
  if (page.slug === "index") {
    graph.push({
      "@type": "WebSite",
      name: "NutriSport — Guide de santé générale, nutrition et sport",
      url: `${SITE_URL}/`,
      inLanguage: "fr-FR",
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    });
    graph.push({
      "@type": "FAQPage",
      mainEntity: HOME_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    });
  }
  if (page.slug === "acces") {
    graph.push({
      "@type": "Product",
      name: "NutriSport — accès complet",
      description: "Guides détaillés et espace coach personnel. 20 € qu'une seule fois — accès à vie.",
      brand: { "@type": "Brand", name: "NutriSport" },
      offers: {
        "@type": "Offer",
        price: "20",
        priceCurrency: "EUR",
        availability: "https://schema.org/InStock",
        url: pageUrl("acces"),
        description: "20 € qu'une seule fois — accès à vie",
      },
    });
  }
  graph.push({
    "@type": "WebPage",
    name: seo.title,
    description: seo.description,
    url,
    inLanguage: "fr-FR",
    isPartOf: { "@type": "WebSite", name: "NutriSport", url: `${SITE_URL}/` },
  });
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
}

function layout(page, body) {
  const seo = seoFor(page);
  const url = pageUrl(page.slug);
  const robots = NOINDEX.has(page.slug) ? "noindex, nofollow" : "index, follow";
  const links = nav
    .map(([href, label]) => `<li><a href="${href}">${label}</a></li>`)
    .join("");
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeAttr(seo.title)}</title>
  <meta name="description" content="${escapeAttr(seo.description)}">
  <meta name="robots" content="${robots}">
  <link rel="canonical" href="${url}">
  <meta property="og:title" content="${escapeAttr(seo.title)}">
  <meta property="og:description" content="${escapeAttr(seo.description)}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="fr_FR">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${OG_IMAGE}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeAttr(seo.title)}">
  <meta name="twitter:description" content="${escapeAttr(seo.description)}">
  <meta name="twitter:image" content="${OG_IMAGE}">
  <script type="application/ld+json">${jsonLd(page)}</script>
  <link rel="icon" href="/favicon.svg">
  <link rel="stylesheet" href="/src/styles.css">
  <script type="module" src="/src/main.js"></script>
</head>
<body>
  <a class="skip" href="#contenu">Aller au contenu</a>
  <div class="banner">Contenu informatif, pas un avis médical. Consultez un médecin avant de commencer, surtout en cas d’obésité, de maladie, de grossesse ou de trouble alimentaire. <a href="/avertissement.html">Lire l’avertissement</a></div>
  <header class="site-header">
    <div class="header-inner">
      <a class="brand" href="/"><img src="/favicon.svg" alt=""><span>NutriSport<small>Guide de santé générale, nutrition et sport</small></span></a>
      <p class="account-bar"><a data-account-link href="/compte.html">Connexion</a></p>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
      <nav class="site-nav" id="menu" aria-label="Navigation principale">
        <ul>${links}</ul>
        <div class="search-box">
          <label class="skip" for="site-search">Rechercher</label>
          <input id="site-search" type="search" placeholder="Rechercher" autocomplete="off">
          <div class="search-results" id="search-results" role="listbox"></div>
        </div>
      </nav>
    </div>
  </header>
  <main id="contenu">
    <div class="wrap" ${page.access === "paid" && page.slug !== "espace" && page.slug !== "espace-personnel" ? `data-paid-slug="${page.slug}"` : ""}>
      ${body}
    </div>
  </main>
  <footer class="site-footer">
    <div class="footer-inner">
      <div>
        <strong>NutriSport</strong>
        <p>Guide français de nutrition et de sport. Une partie est gratuite. L’accès complet ouvre tous les guides et l’espace coach, sans abonnement.</p>
      </div>
      <div>
        <p><a href="/apercu-exercices.html">Aperçu des exercices</a></p>
        <p><a href="/tests-sportifs.html">Tests sportifs</a></p>
        <p><a href="/sources.html">Sources</a></p>
        <p><a href="/avertissement.html">Avertissement</a></p>
      </div>
      <div>
        <p><a href="/acces.html">Voir l’offre</a></p>
        <p><a href="/espace.html">Espace coach personnel</a></p>
        <p><a href="/compte.html">Compte</a></p>
        <p><a class="footer-quiet" href="/publicite">Publicité & Partenariats</a></p>
        <p><a class="footer-quiet" href="/boite-a-idees.html">Boîte à idées & avis</a></p>
        <p><a class="footer-quiet" href="https://mon-budget-clair.onrender.com" target="_blank" rel="noopener noreferrer">ClairBudget</a></p>
      </div>
    </div>
    <nav class="footer-themes" aria-label="Thèmes populaires">
      <a href="/bibliotheque.html">Abdos et gainage</a>
      <a href="/prise-de-masse.html">Prise de masse</a>
      <a href="/seche.html">Sèche et perte de poids</a>
      <a href="/profil-obesite.html">Obésité et reprise en douceur</a>
      <a href="/petits-exercices.html">Exercices maison sans matériel</a>
      <a href="/tests-sportifs.html">Tests sportifs à la maison</a>
      <a href="/outils.html">Protéines et calories</a>
      <a href="/aliments.html">Rééquilibrage alimentaire</a>
      <a href="/mal-de-dos.html">Mal de dos et posture</a>
      <a href="/sommeil.html">Sommeil et récupération</a>
      <a href="/yoga.html">Yoga débutant à la maison</a>
      <a href="/nutrition-generale.html">Nutrition générale</a>
    </nav>
  </footer>
  <button class="feedback-fab" type="button" data-feedback-open>💡 Boîte à idées & avis</button>
  <div class="feedback-modal" id="feedback-modal" hidden>
    <div class="feedback-dialog" role="dialog" aria-modal="true" aria-labelledby="feedback-modal-title">
      <div class="feedback-dialog-head">
        <h2 id="feedback-modal-title">Boîte à idées & avis</h2>
        <button class="feedback-close" type="button" data-feedback-close aria-label="Fermer">×</button>
      </div>
      <p>Un mot sur ce qui vous a plu, ce qui vous a moins plu, ou une idée pour améliorer le site.</p>
      <form id="feedback-modal-form" class="form-grid feedback-form">
        <label>Ce que vous avez aimé
          <textarea name="liked" rows="2" maxlength="500" placeholder="Facultatif"></textarea>
        </label>
        <label>Ce que vous n’avez pas aimé
          <textarea name="disliked" rows="2" maxlength="2000" placeholder="Facultatif"></textarea>
        </label>
        <label>Vos idées pour améliorer le site
          <textarea name="improvement_ideas" rows="3" maxlength="2000" placeholder="Nouvelles rubriques, sujets manquants, conseils ou fonctionnalités que vous aimeriez voir..."></textarea>
        </label>
        <label>Avez-vous eu l’impression d’en avoir pour votre argent ?
          <select name="value_for_money">
            <option value="">Facultatif</option>
            <option value="oui_totalement">Oui, totalement</option>
            <option value="plutot_oui">Plutôt oui</option>
            <option value="moyennement">Moyennement</option>
            <option value="visiteur_gratuit">Visiteur gratuit / pas encore acheté</option>
          </select>
        </label>
        <label>Prénom ou pseudo
          <input name="pseudo" type="text" maxlength="40" autocomplete="nickname" placeholder="Facultatif">
        </label>
        <button class="btn btn-primary" type="submit">Envoyer</button>
      </form>
      <p id="feedback-modal-status" class="ad-status" role="status"></p>
      <p class="feedback-more"><a href="/boite-a-idees.html">Voir la boîte à idées et les messages reçus</a></p>
    </div>
  </div>
</body>
</html>`;
}

function plainText(html) {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

const index = [];
const paid = {};
for (const page of pages) {
  const file = page.slug === "index" ? "index.html" : `${page.slug}.html`;
  const paidPage = page.access === "paid";
  if (paidPage && page.slug !== "espace" && page.slug !== "espace-personnel") paid[page.slug] = page.body;
  const personalSpace = page.slug === "espace" || page.slug === "espace-personnel";
  const body = personalSpace
    ? page.body
    : paidPage ? paywall(page) : page.body;
  writeFileSync(join(root, file), layout(page, body));
  if (page.slug === "paiement-succes") {
    mkdirSync(join(root, "paiement"), { recursive: true });
    writeFileSync(join(root, "paiement", "succes.html"), layout(page, body));
  }
  if (page.slug === "paiement-annule") {
    mkdirSync(join(root, "paiement"), { recursive: true });
    writeFileSync(join(root, "paiement", "annule.html"), layout(page, body));
  }
  index.push({
    title: page.title,
    section: paidPage ? "Accès complet" : page.section,
    url: page.slug === "index" ? "/" : page.slug === "publicite" ? "/publicite" : `/${file}`,
    headings: paidPage ? page.title : [...page.body.matchAll(/<h[1-3][^>]*>(.*?)<\/h[1-3]>/g)].map((match) => plainText(match[1])).join(" "),
    text: paidPage ? page.description : plainText(page.body),
  });
}

mkdirSync(join(root, "public"), { recursive: true });
mkdirSync(join(root, "server"), { recursive: true });
writeFileSync(join(root, "public", "search-index.json"), JSON.stringify(index, null, 2));
writeFileSync(join(root, "server", "paid-content.js"), `export const paidContent = ${JSON.stringify(paid)};\n`);

const publicPages = pages.filter((page) => !NOINDEX.has(page.slug));
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${publicPages.map((page) => `  <url><loc>${pageUrl(page.slug)}</loc></url>`).join("\n")}
</urlset>
`;
writeFileSync(join(root, "public", "sitemap.xml"), sitemap);
writeFileSync(join(root, "public", "robots.txt"), `User-agent: *
Allow: /
Disallow: /api/
Disallow: /espace.html
Disallow: /espace-personnel.html
Disallow: /paiement/
Disallow: /paiement-succes.html
Disallow: /paiement-annule.html
Sitemap: ${SITE_URL}/sitemap.xml
`);
console.log(`rendered ${pages.length} pages`);
