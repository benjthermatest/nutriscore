const GOALS = {
  debuter: "Débuter en douceur",
  dos: "Dos et posture",
  sommeil: "Sommeil et soir",
  souplesse: "Souplesse et mobilité",
  stress: "Anti-stress et récupération",
};

const LEVELS = {
  grand_debutant: "Grand débutant",
  debutant: "Débutant",
  intermediaire: "Intermédiaire",
  reprise: "Reprise après une pause",
};

const BODIES = {
  standard: "Sans adaptation particulière",
  raide: "Corps plutôt raide",
  surpoids: "Surpoids, besoin d’amplitude confortable",
  senior: "Senior, équilibre à protéger",
};

const ZONES = {
  aucune: "Aucune zone sensible",
  dos: "Dos",
  nuque: "Nuque",
  epaules: "Épaules",
  genoux: "Genoux",
  stress: "Stress",
  sommeil: "Sommeil",
};

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function options(map, selected) {
  return Object.entries(map)
    .map(([value, label]) => `<option value="${value}" ${value === selected ? "selected" : ""}>${label}</option>`)
    .join("");
}

function zonesOf(profile) {
  return String(profile?.sensitive || "aucune")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function yogaProfileForm(profile = {}) {
  const selected = new Set(zonesOf(profile));
  const checks = Object.entries(ZONES)
    .map(([value, label]) => `
      <label class="check">
        <input type="checkbox" name="sensitive" value="${value}" ${selected.has(value) ? "checked" : ""}>
        ${label}
      </label>`)
    .join("");
  return `
    <form id="yoga-profile-form" class="tool form-grid">
      <h2>Mon orientation yoga et bien-être</h2>
      <p>Ces choix servent à proposer une séance adaptée. Ils restent sur votre compte. Ce n’est pas un questionnaire médical.</p>
      <label>Objectif yoga
        <select name="yoga_goal">${options(GOALS, profile.yoga_goal || "debuter")}</select>
      </label>
      <label>Niveau
        <select name="yoga_level">${options(LEVELS, profile.yoga_level || "grand_debutant")}</select>
      </label>
      <label>Situation du corps
        <select name="yoga_body">${options(BODIES, profile.yoga_body || "standard")}</select>
      </label>
      <label>Temps disponible par séance
        <select name="minutes">${options({ 10: "10 minutes", 15: "15 minutes", 20: "20 minutes", 30: "30 minutes", 45: "45 minutes" }, String(profile.minutes || 15))}</select>
      </label>
      <fieldset class="checks">
        <legend>Raideurs ou zones sensibles</legend>
        ${checks}
      </fieldset>
      <button class="btn btn-primary" type="submit">Enregistrer mon orientation</button>
      <p id="yoga-profile-message" role="status"></p>
    </form>`;
}

export function suggestYoga(profile, paid) {
  if (!profile?.yoga_goal) {
    return {
      title: "Commencez par l’orientation",
      text: "Indiquez votre objectif, votre niveau, vos zones sensibles et le temps disponible. Le site proposera ensuite une séance du jour.",
      href: "/yoga.html",
      label: "Ouvrir les bases gratuites",
    };
  }
  const minutes = Number(profile.minutes) || 15;
  const zones = zonesOf(profile);
  const gentle = profile.yoga_level === "grand_debutant" || profile.yoga_level === "reprise" || profile.yoga_body !== "standard" || zones.includes("genoux") || zones.includes("dos");
  if (!paid) {
    const cap = Math.min(minutes, 20);
    let text = `Aujourd’hui, visez ${cap} minutes : respiration abdominale, chat-vache, posture de l’enfant, puis Savasana.`;
    if (profile.yoga_goal === "dos" || zones.includes("dos")) {
      text = `Aujourd’hui, ${cap} minutes pour le dos : respiration, chat-vache lent, enfant ou version chaise, puis relaxation genoux pliés.`;
    }
    if (profile.yoga_goal === "souplesse") {
      text = `Aujourd’hui, ${cap} minutes de mobilité douce : chat-vache, enfant, puis un étirement assis très léger de l’arrière des cuisses, sans chercher l’amplitude.`;
    }
    if (profile.yoga_goal === "stress" || zones.includes("stress")) {
      text = `Aujourd’hui, ${cap} minutes anti-stress : cohérence cardiaque 5-5, chat-vache lent, puis Savasana.`;
    }
    if (profile.yoga_goal === "sommeil" || zones.includes("sommeil")) {
      text = `Ce soir, ${Math.min(minutes, 15)} minutes suffisent : expire un peu plus longue, posture de l’enfant ou buste sur les cuisses, puis relaxation.`;
    }
    if (zones.includes("genoux")) text += " Placez une couverture sous les genoux, ou faites les versions chaise.";
    if (zones.includes("nuque")) text += " Gardez le regard doux, sans jeter la tête en arrière.";
    if (profile.yoga_body === "senior") text += " Gardez une chaise ou un mur à portée de main.";
    if (profile.yoga_body === "surpoids") text += " Écartez les genoux en enfant si le ventre est à l’étroit.";
    if (profile.yoga_level === "reprise") text += " En reprise, restez sous votre ancien niveau.";
    return {
      title: "Séance suggérée, bases gratuites",
      text,
      href: "/yoga.html",
      label: "Ouvrir la séance gratuite",
    };
  }
  const paidMap = {
    debuter: { href: "/yoga-seances.html#dos", title: "Séance dos et posture, version débutant", text: "20 minutes guidées, ou 15 minutes si vous gardez les variantes chaise." },
    dos: { href: "/yoga-seances.html#dos", title: "Yoga spécial dos et posture", text: "Échauffement, chat-vache, sphinx doux, torsion et relaxation." },
    sommeil: { href: "/yoga-seances.html#soir", title: "Yoga du soir pour mieux dormir", text: "10 à 15 minutes, lumière basse, sans posture intense." },
    souplesse: { href: "/yoga-seances.html#souplesse", title: "Yoga souplesse et mobilité", text: "Hanches, arrière des cuisses, colonne et épaules, amplitudes progressives." },
    stress: { href: "/yoga-seances.html#stress", title: "Yoga anti-stress et récupération", text: "Respiration guidée, enchaînement fluide, retour au calme." },
  };
  const pick = paidMap[profile.yoga_goal] || paidMap.debuter;
  let text = pick.text;
  if (minutes <= 10) text += " Avec 10 minutes, gardez l’arrivée, deux postures et Savasana.";
  if (gentle) text += " Prenez les variantes : genoux pliés, coussins, appuis.";
  if (profile.yoga_level === "intermediaire" && minutes >= 20) text += " Vous pouvez allonger un maintien de quelques respirations si le lendemain reste confortable.";
  return { title: pick.title, text, href: pick.href, label: "Ouvrir la séance guidée" };
}

export function yogaAssistView(profile, paid, logs = []) {
  const suggestion = suggestYoga(profile, paid);
  const today = new Date().toISOString().slice(0, 10);
  return `
    <section class="tool" id="yoga-assist">
      <h2>Assistance yoga, sport et bien-être</h2>
      <p>Choisissez une question. Les réponses s’appuient sur votre orientation et restent générales. En cas de douleur aiguë, arrêtez et demandez un avis médical.</p>
      <div class="profile-grid" id="yoga-questions">
        <button type="button" data-yoga-q="debuter" aria-pressed="false">Comment débuter ?</button>
        <button type="button" data-yoga-q="aujourdhui" aria-pressed="false">Quelle séance faire aujourd’hui ?</button>
        <button type="button" data-yoga-q="gene" aria-pressed="false">Adapter une posture en cas de gêne</button>
        <button type="button" data-yoga-q="combiner" aria-pressed="false">Combiner yoga, sport et nutrition</button>
      </div>
      <div class="result" id="yoga-answer" aria-live="polite">
        <h3>${escapeHtml(suggestion.title)}</h3>
        <p>${escapeHtml(suggestion.text)}</p>
        <p><a class="btn btn-primary" href="${suggestion.href}">${escapeHtml(suggestion.label)}</a></p>
      </div>
      ${paid ? `
        <h3>Suivi des séances yoga</h3>
        <form id="yoga-log-form" class="form-grid">
          <label>Date
            <input name="logged_on" type="date" value="${today}" required>
          </label>
          <label>Séance
            <input name="title" maxlength="80" required>
          </label>
          <label>Durée (minutes)
            <input name="minutes" type="number" min="1" max="180">
          </label>
          <label>Sensation, de 1 à 5
            <input name="feeling" type="number" min="1" max="5">
          </label>
          <label>Note
            <input name="note" maxlength="200">
          </label>
          <button class="btn btn-secondary" type="submit">Ajouter la séance yoga</button>
        </form>
        <ul class="log-list">${logs.map((row) => `<li>${escapeHtml(String(row.logged_on).slice(0, 10))} : ${escapeHtml(row.title)}${row.minutes ? `, ${escapeHtml(row.minutes)} min` : ""}${row.feeling ? `, sensation ${escapeHtml(row.feeling)}/5` : ""}</li>`).join("") || "<li>Aucune séance yoga enregistrée.</li>"}</ul>
        <p id="yoga-log-message" role="status"></p>
      ` : `
        <div class="offer">
          <p class="offer-line">Accès à vie • Aucun abonnement</p>
          <p>Un compte gratuit ouvre cette orientation et les bases yoga. Les séances guidées, la bibliothèque complète, les programmes et le suivi des séances yoga font partie de l’accès complet.</p>
          <a class="btn btn-primary" href="/acces.html">Voir l’offre</a>
        </div>
      `}
    </section>`;
}

export function yogaAnswer(question, profile, paid) {
  const suggestion = suggestYoga(profile, paid);
  const zones = zonesOf(profile);
  if (question === "debuter") {
    return {
      title: "Pour débuter",
      html: `<p>Ouvrez la <a href="/yoga.html">page yoga gratuite</a>. Faites 8 à 12 minutes : respiration, chat-vache, enfant, relaxation. Pas besoin d’être souple. Chaque posture y explique les erreurs à éviter et le risque de blessure. Si vous avez un compte, enregistrez votre orientation ci-dessus pour que la suggestion du jour suive votre niveau.</p>`,
    };
  }
  if (question === "aujourdhui") {
    return {
      title: suggestion.title,
      html: `<p>${escapeHtml(suggestion.text)}</p><p><a href="${suggestion.href}">${escapeHtml(suggestion.label)}</a></p>`,
    };
  }
  if (question === "gene") {
    let extra = "Réduisez l’amplitude, pliez les genoux, ajoutez un coussin, ou passez à la version chaise.";
    if (zones.includes("genoux")) extra += " Pour les genoux, évitez de vous asseoir talons-fesses si cela pince : coussin, ou enfant très ouvert.";
    if (zones.includes("nuque")) extra += " Pour la nuque, gardez le regard doux et évitez de jeter la tête en arrière dans la vache.";
    if (zones.includes("dos")) extra += " Pour le dos, préférez les petits mouvements du chat-vache et la bascule du bassin. Évitez de forcer une flexion ou une cambrure.";
    if (zones.includes("epaules")) extra += " Pour les épaules, gardez les bras plus bas, ou les mains sur une chaise dans le chien adapté.";
    return {
      title: "En cas de gêne",
      html: `<p>${extra} Une tension légère peut se discuter. Une douleur vive, un fourmillement ou une irradiation demandent d’arrêter. En cas de douleur aiguë ou de blessure, demandez un avis médical.</p>`,
    };
  }
  return {
    title: "Yoga, sport et nutrition",
    html: `<p>Le yoga peut servir de récupération ou de mobilité, à côté de la marche et du renforcement. Il ne remplace pas les repères d’activité de la semaine. Côté assiette, gardez des repas réguliers et une hydratation simple. Les bases sont sur les pages <a href="/exercices.html">exercices</a>, <a href="/nutrition.html">nutrition</a> et <a href="/yoga.html">yoga</a>. ${paid ? "Votre tableau de bord plus bas reste le fil pour les calories, les repas et les séances de sport." : "Le tableau de bord calories, repas et suivi sportif s’ouvre avec l’accès complet."}</p>`,
  };
}

export function bindYogaAssist(profile, paid) {
  const buttons = document.querySelectorAll("[data-yoga-q]");
  const answer = document.querySelector("#yoga-answer");
  if (!buttons.length || !answer) return;
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.setAttribute("aria-pressed", "false"));
      button.setAttribute("aria-pressed", "true");
      const result = yogaAnswer(button.dataset.yogaQ, profile, paid);
      answer.innerHTML = `<h3>${result.title}</h3>${result.html}`;
    });
  });
}
