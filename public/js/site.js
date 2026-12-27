const NAV = [
  ["/", "Accueil"],
  ["/budget-gratuit.html", "Budget"],
  ["/calculateur.html", "Calculateur"],
  ["/astuces-economies.html", "Astuces"],
  ["/impots-apercu.html", "Impôts"],
  ["/epargne-apercu.html", "Épargne"],
  ["/prets.html", "Prêts"],
  ["/logement", "Logement"],
  ["/espace.html", "Espace"],
];

const VALUE_OPTIONS = [
  "Oui, totalement",
  "Plutôt oui",
  "Moyennement",
  "Visiteur gratuit / pas encore acheté",
];

function currentPath() {
  const path = location.pathname;
  if (path === "/index.html") return "/";
  if (path === "/logement.html") return "/logement";
  return path;
}

function renderChrome() {
  const header = document.getElementById("site-header");
  const footer = document.getElementById("site-footer");
  const path = currentPath();
  if (header) {
    header.outerHTML = `
      <header class="site-header">
        <div class="wrap header-inner">
          <a class="brand" href="/">
            <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
              <rect width="36" height="36" rx="10" fill="#16324F"/>
              <path d="M8 23c4-8 7-11 10-11s6 3 10 11" fill="none" stroke="#F4C7A8" stroke-width="2.4"/>
              <circle cx="18" cy="14" r="3" fill="#2A7B5F"/>
            </svg>
            <span>ClairBudget<small>France & Belgique</small></span>
          </a>
          <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="main-nav">Menu</button>
          <nav class="nav" id="main-nav">
            ${NAV.map(([href, label]) => `<a href="${href}"${path === href ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
            <a class="btn" href="/acces.html">Voir l'offre</a>
          </nav>
        </div>
      </header>`;
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.getElementById("main-nav");
    toggle?.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }
  if (footer) {
    footer.outerHTML = `
      <footer class="site-footer">
        <div class="wrap footer-grid">
          <strong>ClairBudget</strong>
          <p>Guide pratique et pédagogique — ne remplace pas un conseil financier, fiscal, juridique ou en assurance personnalisé.</p>
          <p class="footer-links">
            <a href="/logement">Logement</a>
            <a href="https://coaching-sportif-perso.onrender.com" target="_blank" rel="noopener noreferrer">NutriSport</a>
            <a href="/boite-a-idees">Boîte à idées & avis</a>
          </p>
          <p class="footer-quiet">Partenaires & annonceurs</p>
          <p class="footer-quiet">Remboursement possible</p>
        </div>
      </footer>`;
  }
}

function feedbackFormMarkup(idPrefix) {
  return `
    <form class="feedback-form" data-feedback-form>
      <label for="${idPrefix}-liked">Ce que vous avez aimé <span class="help">(facultatif)</span></label>
      <textarea id="${idPrefix}-liked" name="liked" maxlength="400" rows="3" placeholder="Un guide, une astuce, la clarté…"></textarea>
      <label for="${idPrefix}-disliked">Ce que vous n’avez pas aimé <span class="help">(facultatif)</span></label>
      <textarea id="${idPrefix}-disliked" name="disliked" maxlength="800" rows="3" placeholder="Ce qui gêne, manque de clarté, ou vous a déçu."></textarea>
      <label for="${idPrefix}-ideas">Vos idées pour améliorer le site <span class="help">(facultatif)</span></label>
      <textarea id="${idPrefix}-ideas" name="improvement_ideas" maxlength="1200" rows="3" placeholder="Nouvelles rubriques, sujets manquants, outils ou améliorations que vous aimeriez voir..."></textarea>
      <p class="help">Remplissez au moins l’un de ces trois champs.</p>
      <label for="${idPrefix}-value">Avez-vous eu l’impression d’en avoir pour votre argent ? <span class="help">(facultatif)</span></label>
      <select id="${idPrefix}-value" name="value_for_money">
        <option value="">Je préfère ne pas répondre</option>
        ${VALUE_OPTIONS.map((option) => `<option value="${option}">${option}</option>`).join("")}
      </select>
      <label for="${idPrefix}-pseudo">Prénom ou pseudo <span class="help">(facultatif)</span></label>
      <input id="${idPrefix}-pseudo" name="pseudo" maxlength="40" autocomplete="nickname">
      <p class="flash" data-feedback-flash hidden></p>
      <div class="actions">
        <button class="btn btn-sage" type="submit">Envoyer</button>
        <a class="btn btn-ghost" href="/boite-a-idees">Voir la boîte à idées</a>
      </div>
    </form>`;
}

function mountFeedbackWidget() {
  if (document.getElementById("feedback-open")) return;
  const button = document.createElement("button");
  button.id = "feedback-open";
  button.className = "feedback-fab";
  button.type = "button";
  button.textContent = "💡 Boîte à idées & avis";
  document.body.append(button);

  const overlay = document.createElement("div");
  overlay.id = "feedback-modal";
  overlay.className = "feedback-modal";
  overlay.hidden = true;
  overlay.innerHTML = `
    <div class="feedback-dialog" role="dialog" aria-modal="true" aria-labelledby="feedback-title">
      <div class="feedback-dialog-head">
        <h2 id="feedback-title">Boîte à idées & avis</h2>
        <button class="feedback-close" type="button" aria-label="Fermer">Fermer</button>
      </div>
      <p class="muted">Un avis court suffit. Nous lisons chaque message pour améliorer ClairBudget.</p>
      ${feedbackFormMarkup("modal")}
    </div>`;
  document.body.append(overlay);

  const close = () => {
    overlay.hidden = true;
    button.focus();
  };
  button.addEventListener("click", () => {
    overlay.hidden = false;
    overlay.querySelector("textarea")?.focus();
  });
  overlay.querySelector(".feedback-close")?.addEventListener("click", close);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !overlay.hidden) close();
  });
  bindFeedbackForm(overlay.querySelector("[data-feedback-form]"));
}

function bindFeedbackForm(form) {
  if (!form || form.dataset.bound === "1") return;
  form.dataset.bound = "1";
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const flash = form.querySelector("[data-feedback-flash]");
    const submit = form.querySelector('button[type="submit"]');
    const data = new FormData(form);
    const liked = String(data.get("liked") || "").trim();
    const disliked = String(data.get("disliked") || "").trim();
    const ideas = String(data.get("improvement_ideas") || "").trim();
    if (!liked && !disliked && !ideas) {
      showFlash(flash, "Indiquez au moins ce que vous avez aimé, ce qui n’allait pas, ou une idée.", true);
      return;
    }
    submit.disabled = true;
    try {
      await api("/api/feedback", {
        method: "POST",
        body: JSON.stringify({
          liked,
          disliked,
          improvement_ideas: ideas,
          value_for_money: data.get("value_for_money"),
          pseudo: data.get("pseudo"),
          page_path: currentPath(),
        }),
      });
      form.reset();
      showFlash(flash, "Merci, votre message est bien arrivé.");
      form.dispatchEvent(new CustomEvent("feedback:sent", { bubbles: true }));
    } catch (error) {
      showFlash(flash, error.message, true);
    } finally {
      submit.disabled = false;
    }
  });
}

async function api(path, options = {}) {
  const response = await fetch(path, {
    credentials: "same-origin",
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || "Une erreur est survenue.");
    error.status = response.status;
    throw error;
  }
  return data;
}

function showFlash(target, message, isError = false) {
  if (!target) return;
  target.hidden = false;
  target.className = isError ? "flash error" : "flash";
  target.textContent = message;
}

renderChrome();
mountFeedbackWidget();
window.ClairBudget = { api, showFlash, bindFeedbackForm, feedbackFormMarkup };
