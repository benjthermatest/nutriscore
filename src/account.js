import { bindYogaAssist, yogaAssistView, yogaProfileForm } from "./yoga-coach.js";
import { bindMealHabits, mealHabitsView } from "./meal-habits.js";

const espaceRoot = document.querySelector("#espace-root");

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

async function api(path, options = {}) {
  const response = await fetch(path, {
    credentials: "same-origin",
    headers: { "content-type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "La demande a échoué.");
  return data;
}

function bindAuth(formId, messageId, path) {
  const form = document.querySelector(formId);
  const message = document.querySelector(messageId);
  if (!form || !message) return;
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    message.textContent = "Envoi…";
    try {
      await api(path, {
        method: "POST",
        body: JSON.stringify({ email: data.get("email"), password: data.get("password") }),
      });
      window.location.href = "/espace.html";
    } catch (error) {
      message.textContent = error.message;
    }
  });
}

bindAuth("#register-form", "#register-message", "/api/register");
bindAuth("#login-form", "#login-message", "/api/login");

function options(list, selected) {
  return list
    .map(([value, label]) => `<option value="${value}" ${value === selected ? "selected" : ""}>${label}</option>`)
    .join("");
}

function profileForm(profile = {}) {
  return `
    <form id="profile-form" class="tool form-grid">
      <h2>Mon profil</h2>
      <label>Prénom ou pseudo
        <input name="display_name" maxlength="40" value="${escapeHtml(profile.display_name || "")}">
      </label>
      <label>Âge
        <input name="age" type="number" min="18" max="90" value="${escapeHtml(profile.age || 35)}" required>
      </label>
      <label>Sexe
        <select name="sex">${options([["femme", "Femme"], ["homme", "Homme"]], profile.sex || "femme")}</select>
      </label>
      <label>Taille (cm)
        <input name="height_cm" type="number" min="130" max="220" value="${escapeHtml(profile.height_cm || 170)}" required>
      </label>
      <label>Poids actuel (kg)
        <input name="weight_kg" type="number" min="35" max="250" step="0.1" value="${escapeHtml(profile.weight_kg || 70)}" required>
      </label>
      <label>Objectif de poids (kg)
        <input name="goal_weight_kg" type="number" min="35" max="250" step="0.1" value="${escapeHtml(profile.goal_weight_kg || "")}">
      </label>
      <label>Objectif principal
        <select name="goal">${options([
          ["perte", "Perte de gras"],
          ["seche", "Sèche"],
          ["maintien", "Maintien"],
          ["masse", "Prise de masse"],
          ["reprise", "Reprise douce / obésité"],
          ["forme", "Remise en forme"],
        ], profile.goal || "forme")}</select>
      </label>
      <label>Niveau d’activité
        <select name="activity">${options([
          ["sedentaire", "Sédentaire"],
          ["leger", "Légèrement actif"],
          ["modere", "Modérément actif"],
          ["actif", "Actif"],
          ["tres_actif", "Très actif"],
        ], profile.activity || "leger")}</select>
      </label>
      <label>Préférences alimentaires
        <select name="diet">${options([
          ["classique", "Classique"],
          ["vegetarien", "Végétarien"],
          ["vegetalien", "Végétalien"],
          ["sans_lactose", "Sans lactose"],
        ], profile.diet || "classique")}</select>
      </label>
      <label>Lieu et matériel
        <select name="equipment">${options([
          ["aucun", "Sans matériel"],
          ["accessoires", "Petits accessoires"],
          ["salle", "Salle"],
        ], profile.equipment || "aucun")}</select>
      </label>
      <label>Séances souhaitées par semaine
        <input name="sessions_per_week" type="number" min="0" max="7" value="${escapeHtml(profile.sessions_per_week ?? 3)}" required>
      </label>
      <button class="btn btn-primary" type="submit">Enregistrer le profil</button>
      <p id="profile-message" role="status"></p>
    </form>`;
}

function dashboardView(dashboard, name) {
  if (!dashboard) return `<section class="tool"><p>Enregistrez votre profil pour générer le tableau de bord.</p></section>`;
  return `
    <section class="tool dash">
      <h2>Tableau de bord${name ? ` de ${escapeHtml(name)}` : ""}</h2>
      <div class="notice">Rappel bienveillant : ces chiffres sont des estimations. Consultez un médecin avant de commencer, surtout en cas d’obésité, de maladie, de grossesse, de trouble alimentaire ou d’objectif de poids important.</div>
      ${dashboard.warnings.map((text) => `<p class="notice">${escapeHtml(text)}</p>`).join("")}
      <div class="stat-grid">
        <div class="stat"><span>Métabolisme de repos</span><strong>${dashboard.bmr} kcal</strong></div>
        <div class="stat"><span>Dépense estimée</span><strong>${dashboard.tdee} kcal</strong></div>
        <div class="stat"><span>Apport proposé</span><strong>${dashboard.target} kcal</strong></div>
      </div>
      <p>Protéines : ${dashboard.proteinMin} à ${dashboard.proteinMax} g par jour. Répartition indicative : protéines ${dashboard.proteinG} g, lipides ${dashboard.fatG} g (environ 35 % de l’énergie), glucides ${dashboard.carbG} g. IMC estimé : ${dashboard.bmi}.</p>
      <p class="sources">Estimations : équation de Mifflin-St Jeor, facteurs d’activité pratiques, protéines selon l’Anses ou l’ISSN selon l’objectif, lipides dans la fourchette Anses de 35 à 40 %. Ce n’est pas une prescription.</p>
      <h3>Repas et idées d’aliments</h3>
      <ul>${dashboard.meals.map((meal) => `<li><strong>${escapeHtml(meal.moment)}.</strong> ${escapeHtml(meal.idea)}</li>`).join("")}</ul>
      <h3>Entraînement recommandé</h3>
      <p>${dashboard.training.sessions} séance(s) par semaine. ${escapeHtml(dashboard.training.note)}</p>
      <ul>${dashboard.training.moves.map((move) => `<li>${escapeHtml(move)}</li>`).join("")}</ul>
      <p>Avant chaque mouvement, lisez les erreurs à éviter et le risque de blessure sur la fiche. Une douleur vive au genou, à l’épaule, au dos ou au cou n’est pas une simple fatigue musculaire : arrêtez l’exercice.</p>
      <p>${dashboard.training.links.map((link) => `<a href="${link.href}">${escapeHtml(link.label)}</a>`).join(" · ")}</p>
      <h3>Guides utiles</h3>
      <p>${dashboard.guides.map((link) => `<a href="${link.href}">${escapeHtml(link.label)}</a>`).join(" · ")}</p>
    </section>`;
}

function trackingView(weights, sessions, mobility, sleep, fitness) {
  const today = new Date().toISOString().slice(0, 10);
  const zones = { lombaires: "Lombaires", nuque: "Nuque", "haut-du-dos": "Haut du dos", general: "Ensemble du dos" };
  const sleepHours = sleep.map((row) => Number(row.hours)).filter((value) => Number.isFinite(value));
  const average = sleepHours.length ? (sleepHours.reduce((sum, value) => sum + value, 0) / sleepHours.length).toFixed(1) : "";
  return `
    <section class="tool">
      <h2>Suivi personnel</h2>
      <form id="weight-form" class="form-grid">
        <label>Date
          <input name="logged_on" type="date" value="${today}" required>
        </label>
        <label>Poids (kg)
          <input name="weight_kg" type="number" min="35" max="250" step="0.1" required>
        </label>
        <button class="btn btn-secondary" type="submit">Ajouter le poids</button>
      </form>
      <ul class="log-list">${weights.map((row) => `<li>${escapeHtml(String(row.logged_on).slice(0, 10))} : ${escapeHtml(row.weight_kg)} kg</li>`).join("") || "<li>Aucun poids enregistré.</li>"}</ul>
      <form id="session-form" class="form-grid">
        <label>Date
          <input name="logged_on" type="date" value="${today}" required>
        </label>
        <label>Séance
          <input name="title" maxlength="80" required>
        </label>
        <label>Durée (minutes)
          <input name="minutes" type="number" min="1" max="300">
        </label>
        <label>Note
          <input name="note" maxlength="200">
        </label>
        <button class="btn btn-secondary" type="submit">Ajouter la séance</button>
      </form>
      <ul class="log-list">${sessions.map((row) => `<li>${escapeHtml(String(row.logged_on).slice(0, 10))} : ${escapeHtml(row.title)}${row.minutes ? `, ${escapeHtml(row.minutes)} min` : ""}</li>`).join("") || "<li>Aucune séance enregistrée.</li>"}</ul>
      <h3>Douleur et mobilité</h3>
      <form id="mobility-form" class="form-grid">
        <label>Date
          <input name="logged_on" type="date" value="${today}" required>
        </label>
        <label>Zone
          <select name="zone">
            <option value="lombaires">Lombaires</option>
            <option value="nuque">Nuque</option>
            <option value="haut-du-dos">Haut du dos</option>
            <option value="general">Ensemble du dos</option>
          </select>
        </label>
        <label>Douleur, de 0 à 10
          <input name="pain" type="number" min="0" max="10" required>
        </label>
        <label>Mobilité, de 0 à 10
          <input name="mobility" type="number" min="0" max="10" required>
        </label>
        <label>Note
          <input name="note" maxlength="200">
        </label>
        <button class="btn btn-secondary" type="submit">Ajouter le suivi dos</button>
      </form>
      <ul class="log-list">${mobility.map((row) => `<li>${escapeHtml(String(row.logged_on).slice(0, 10))} : ${escapeHtml(zones[row.zone] || row.zone)}, douleur ${escapeHtml(row.pain)}/10, mobilité ${escapeHtml(row.mobility)}/10</li>`).join("") || "<li>Aucun suivi de dos enregistré.</li>"}</ul>
      <h3>Journal de sommeil</h3>
      <form id="sleep-log-form" class="form-grid">
        <label>Date
          <input name="logged_on" type="date" value="${today}" required>
        </label>
        <label>Coucher
          <input name="bedtime" type="time" required>
        </label>
        <label>Lever
          <input name="wake_time" type="time" required>
        </label>
        <label>Qualité, de 1 à 5
          <input name="quality" type="number" min="1" max="5" required>
        </label>
        <label>Note
          <input name="note" maxlength="200">
        </label>
        <button class="btn btn-secondary" type="submit">Ajouter la nuit</button>
      </form>
      <ul class="log-list">${sleep.map((row) => `<li>${escapeHtml(String(row.logged_on).slice(0, 10))} : ${escapeHtml(row.bedtime)} → ${escapeHtml(row.wake_time)}, ${escapeHtml(row.hours)} h, qualité ${escapeHtml(row.quality)}/5</li>`).join("") || "<li>Aucune nuit enregistrée.</li>"}</ul>
      ${average ? `<p>Moyenne des nuits notées : ${escapeHtml(average)} h.</p>` : ""}
      <h3>Bilans sportifs</h3>
      <p>Les bilans se calculent sur la page <a href="/test-bilan-complet.html">bilan sportif complet</a>. Un nouvel essai tous les 30 jours suffit pour voir une tendance.</p>
      <ul class="log-list">${(fitness || []).map((row) => `<li>${escapeHtml(String(row.logged_on).slice(0, 10))} : force ${escapeHtml(row.force_level)}, cardio ${escapeHtml(row.cardio_level)}, mobilité ${escapeHtml(row.mobility_level)} — ${escapeHtml(row.overall)}</li>`).join("") || "<li>Aucun bilan sportif enregistré.</li>"}</ul>
      <p id="track-message" role="status"></p>
    </section>`;
}

function yogaPayload(form) {
  const data = new FormData(form);
  const sensitive = data.getAll("sensitive").filter((value) => value && value !== "aucune");
  return {
    yoga_goal: data.get("yoga_goal"),
    yoga_level: data.get("yoga_level"),
    yoga_body: data.get("yoga_body"),
    minutes: Number(data.get("minutes")),
    sensitive: sensitive.length ? sensitive.join(",") : "aucune",
  };
}

async function renderEspace() {
  const root = document.querySelector("#espace-root");
  if (!root || root.hidden) return;
  try {
    const data = await api("/api/me");
    root.hidden = false;
    const paid = Boolean(data.has_paid);
    let mealHabits = { saved: false, suggested_goal: "", habits: null, plan: null };
    if (paid) {
      mealHabits = await api("/api/meal-habits").catch(() => mealHabits);
    }
    root.innerHTML = `
      <p>Connecté avec ${escapeHtml(data.email)}. <button class="btn btn-secondary" id="logout-btn" type="button">Se déconnecter</button></p>
      ${yogaProfileForm(data.yoga_profile || {})}
      ${yogaAssistView(data.yoga_profile, paid, data.yoga_logs || [])}
      ${paid ? `
        ${profileForm(data.profile || {})}
        ${dashboardView(data.dashboard, data.profile?.display_name)}
        ${mealHabitsView(mealHabits, data.profile || {})}
        ${trackingView(data.weights || [], data.sessions || [], data.mobility || [], data.sleep || [], data.fitness || [])}
      ` : `
        <section class="tool">
          <h2>Coaching nutrition et sport</h2>
          <p>Le profil sauvegardé, le tableau de bord calories et macros, les idées de repas, les exercices adaptés et le suivi du poids et des séances s’ouvrent avec l’accès à vie.</p>
          <p class="offer-line">Accès à vie • Aucun abonnement</p>
          <a class="btn btn-primary" href="/acces.html">Voir l’offre</a>
        </section>
      `}
    `;
    document.querySelector("#logout-btn").addEventListener("click", async () => {
      await api("/api/logout", { method: "POST", body: "{}" });
      window.location.href = "/compte.html";
    });
    bindYogaAssist(data.yoga_profile, paid);
    if (sessionStorage.getItem("yoga-profile-saved") === "1") {
      const saved = document.querySelector("#yoga-profile-message");
      if (saved) saved.textContent = "Orientation enregistrée. La suggestion du jour tient compte de ces choix.";
      sessionStorage.removeItem("yoga-profile-saved");
    }
    document.querySelector("#yoga-profile-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      const message = document.querySelector("#yoga-profile-message");
      try {
        await api("/api/yoga-profile", { method: "PUT", body: JSON.stringify(yogaPayload(event.currentTarget)) });
        sessionStorage.setItem("yoga-profile-saved", "1");
        await renderEspace();
      } catch (error) {
        message.textContent = error.message;
      }
    });
    const yogaLog = document.querySelector("#yoga-log-form");
    if (yogaLog) {
      yogaLog.addEventListener("submit", async (event) => {
        event.preventDefault();
        const form = Object.fromEntries(new FormData(event.currentTarget).entries());
        form.minutes = form.minutes === "" ? null : Number(form.minutes);
        form.feeling = form.feeling === "" ? null : Number(form.feeling);
        try {
          await api("/api/yoga-logs", { method: "POST", body: JSON.stringify(form) });
          await renderEspace();
        } catch (error) {
          document.querySelector("#yoga-log-message").textContent = error.message;
        }
      });
    }
    if (!paid) return;
    bindMealHabits(api);
    document.querySelector("#profile-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      const message = document.querySelector("#profile-message");
      try {
        await api("/api/profile", { method: "PUT", body: JSON.stringify(Object.fromEntries(form.entries())) });
        await renderEspace();
      } catch (error) {
        message.textContent = error.message;
      }
    });
    document.querySelector("#weight-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      try {
        await api("/api/weights", { method: "POST", body: JSON.stringify(Object.fromEntries(form.entries())) });
        await renderEspace();
      } catch (error) {
        document.querySelector("#track-message").textContent = error.message;
      }
    });
    document.querySelector("#session-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      try {
        await api("/api/sessions", { method: "POST", body: JSON.stringify(Object.fromEntries(form.entries())) });
        await renderEspace();
      } catch (error) {
        document.querySelector("#track-message").textContent = error.message;
      }
    });
    document.querySelector("#mobility-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      const form = Object.fromEntries(new FormData(event.currentTarget).entries());
      form.pain = Number(form.pain);
      form.mobility = Number(form.mobility);
      try {
        await api("/api/mobility", { method: "POST", body: JSON.stringify(form) });
        await renderEspace();
      } catch (error) {
        document.querySelector("#track-message").textContent = error.message;
      }
    });
    document.querySelector("#sleep-log-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      const form = Object.fromEntries(new FormData(event.currentTarget).entries());
      form.quality = Number(form.quality);
      try {
        await api("/api/sleep", { method: "POST", body: JSON.stringify(form) });
        await renderEspace();
      } catch (error) {
        document.querySelector("#track-message").textContent = error.message;
      }
    });
  } catch {
    root.hidden = false;
    root.innerHTML = `<p>Connectez-vous pour ouvrir votre espace. <a href="/compte.html">Inscription ou connexion</a></p>`;
  }
}

renderEspace();
document.addEventListener("nutrisport:content", () => {
  renderEspace();
});

const accountLink = document.querySelector("[data-account-link]");
if (accountLink) {
  fetch("/api/me", { credentials: "same-origin" })
    .then((response) => {
      accountLink.textContent = response.ok ? "Mon espace" : "Connexion";
      accountLink.href = response.ok ? "/espace.html" : "/compte.html";
    })
    .catch(() => {});
}
