const LEVELS = ["À construire", "Débutant", "Intermédiaire", "Confirmé", "Avancé"];
const STORE_KEY = "nutrisport-bilan";

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function levelFromScore(score) {
  if (score <= 1) return LEVELS[0];
  if (score === 2) return LEVELS[1];
  if (score === 3) return LEVELS[2];
  if (score === 4) return LEVELS[3];
  return LEVELS[4];
}

function chairLevel(seconds) {
  if (seconds < 15) return 1;
  if (seconds < 30) return 2;
  if (seconds < 60) return 3;
  if (seconds < 90) return 4;
  return 5;
}

function plankLevel(seconds) {
  if (seconds < 15) return 1;
  if (seconds < 30) return 2;
  if (seconds < 60) return 3;
  if (seconds < 90) return 4;
  return 5;
}

function chairText(level) {
  return {
    1: "Les jambes fatiguent vite. Commencez par des levers de chaise et des squats courts, avec un appui si besoin.",
    2: "Les cuisses tiennent un peu. Visez d’abord 30 secondes propres, dos contre le mur.",
    3: "La base est là. Ajoutez des squats et gardez le dos collé au mur.",
    4: "Bonne endurance des jambes. Vous pouvez viser 90 secondes, sans bloquer la respiration.",
    5: "Entretenez avec des squats plus lents ou une descente un peu plus basse, sans douleur au genou.",
  }[level];
}

function plankText(level) {
  return {
    1: "Le tronc lâche vite. Tenez une planche sur les genoux, ou une planche plus courte, plusieurs fois dans la journée.",
    2: "Cherchez d’abord l’alignement, pas la durée. Respirez.",
    3: "Le gainage tient. Ajoutez une planche latérale courte de chaque côté.",
    4: "Bon maintien. Gardez la qualité : bassin ni trop haut, ni trop bas.",
    5: "La durée suffit. Travaillez plutôt la planche latérale et le contrôle.",
  }[level];
}

function pushScore(variant, reps, sex) {
  const n = Number(reps);
  if (variant === "mur") {
    if (n < 8) return 1;
    if (n < 15) return 2;
    if (n < 25) return 3;
    return 4;
  }
  if (variant === "genoux") {
    if (n < 5) return 1;
    if (n < 12) return 2;
    if (n < 20) return 3;
    if (n < 30) return 4;
    return 5;
  }
  if (sex === "femme") {
    if (n < 3) return 1;
    if (n < 8) return 2;
    if (n < 15) return 3;
    if (n < 25) return 4;
    return 5;
  }
  if (n < 5) return 1;
  if (n < 12) return 2;
  if (n < 20) return 3;
  if (n < 35) return 4;
  return 5;
}

function squatScore(reps, sex) {
  const n = Number(reps);
  const shift = sex === "femme" ? 2 : 0;
  if (n < 15 - shift) return 1;
  if (n < 25 - shift) return 2;
  if (n < 35 - shift) return 3;
  if (n < 45 - shift) return 4;
  return 5;
}

function walkScore(meters, profile) {
  const n = Number(meters);
  const easy = profile === "doux";
  if (easy) {
    if (n < 250) return 1;
    if (n < 350) return 2;
    if (n < 450) return 3;
    if (n < 550) return 4;
    return 5;
  }
  if (n < 300) return 1;
  if (n < 400) return 2;
  if (n < 500) return 3;
  if (n < 600) return 4;
  return 5;
}

function ruffierDickson(p0, p1, p2) {
  return ((p1 - 70) + 2 * (p2 - p0)) / 10;
}

function ruffierIndex(p0, p1, p2) {
  return (p0 + p1 + p2 - 200) / 10;
}

function dicksonLevel(index) {
  if (index < 0) return { score: 5, label: "Excellente adaptation" };
  if (index < 2) return { score: 5, label: "Très bonne adaptation" };
  if (index < 4) return { score: 4, label: "Bonne adaptation" };
  if (index < 6) return { score: 3, label: "Adaptation moyenne" };
  if (index < 8) return { score: 2, label: "Adaptation faible" };
  if (index < 10) return { score: 1, label: "Adaptation très faible" };
  return { score: 1, label: "Mauvaise adaptation — avis médical utile" };
}

function ruffierLevel(index) {
  if (index < 0) return "Très bonne adaptation";
  if (index < 5) return "Bonne adaptation";
  if (index < 10) return "Adaptation moyenne";
  if (index < 15) return "Adaptation insuffisante";
  return "Mauvaise adaptation — bilan complémentaire utile";
}

function cooperScore(meters, minutes, sex) {
  const twelve = minutes === 6 ? meters * 2 : meters;
  const woman = sex === "femme";
  if (woman) {
    if (twelve < 1400) return 1;
    if (twelve < 1700) return 2;
    if (twelve < 2000) return 3;
    if (twelve < 2400) return 4;
    return 5;
  }
  if (twelve < 1600) return 1;
  if (twelve < 2000) return 2;
  if (twelve < 2400) return 3;
  if (twelve < 2800) return 4;
  return 5;
}

function mobilityScore(value) {
  const n = Number(value);
  if (n <= 2) return 1;
  if (n <= 4) return 2;
  if (n <= 6) return 3;
  if (n <= 8) return 4;
  return 5;
}

function readHistory() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function writeHistory(rows) {
  localStorage.setItem(STORE_KEY, JSON.stringify(rows.slice(0, 24)));
}

function daysBetween(a, b) {
  return Math.round((new Date(b) - new Date(a)) / 86400000);
}

function programLinks(force, cardio, mobility) {
  const links = [];
  if (force <= 2) links.push(["/profil-debutant.html", "Profil débutant"], ["/petits-exercices.html", "Petits exercices"], ["/programmes.html", "Programme débutant"]);
  else if (force === 3) links.push(["/programmes.html", "Programmes"], ["/musculation.html", "Musculation"], ["/bibliotheque.html", "Bibliothèque"]);
  else links.push(["/programmes.html", "Programme intermédiaire ou avancé"], ["/prise-de-masse.html", "Prise de masse"]);
  if (cardio <= 2) links.push(["/profil-obesite.html", "Reprise en douceur"], ["/cardio.html", "Cardio et marche"], ["/profil-seniors.html", "Profil seniors"]);
  else links.push(["/cardio.html", "Cardio"], ["/profil-endurance.html", "Profil endurance"]);
  if (mobility <= 2) links.push(["/mobilite.html", "Mobilité"], ["/mal-de-dos.html", "Dos et posture"]);
  links.push(["/outils.html", "Calculateur calories"], ["/recuperation.html", "Récupération"]);
  const seen = new Set();
  return links.filter(([href]) => (seen.has(href) ? false : seen.add(href)));
}

function bindMiniTest() {
  const form = document.querySelector("#mini-test-form");
  const result = document.querySelector("#mini-test-result");
  if (!form || !result || form.dataset.bound) return;
  form.dataset.bound = "1";
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const chair = Number(data.get("chair"));
    const plank = Number(data.get("plank"));
    if (![chair, plank].every((n) => Number.isFinite(n) && n >= 0 && n <= 300)) {
      result.hidden = false;
      result.innerHTML = "<p>Indiquez un temps entre 0 et 300 secondes pour chaque test.</p>";
      return;
    }
    const chairScore = chairLevel(chair);
    const plankScore = plankLevel(plank);
    const overall = Math.round((chairScore + plankScore) / 2);
    result.hidden = false;
    result.innerHTML = `
      <h3>Votre mini-bilan</h3>
      <p><strong>Chaise contre le mur :</strong> ${chair} s — ${escapeHtml(LEVELS[chairScore - 1])}. ${chairText(chairScore)}</p>
      <p><strong>Gainage planche :</strong> ${plank} s — ${escapeHtml(LEVELS[plankScore - 1])}. ${plankText(plankScore)}</p>
      <p><strong>Niveau global de ce mini-test :</strong> ${escapeHtml(levelFromScore(overall))}.</p>
      <p>Ce mini-test ne mesure pas le cœur ni la mobilité. Arrêtez en cas de douleur vive. Les tests complets, avec barèmes homme/femme, cardio et bilan, sont dans l’accès complet. <a href="/acces.html">Voir l’offre</a>.</p>
      <p><a href="/test-force.html">Voir les tests de force</a> · <a href="/test-bilan-complet.html">Voir le bilan complet</a></p>
    `;
  });
}

function bindRuffier() {
  const form = document.querySelector("#ruffier-form");
  const result = document.querySelector("#ruffier-result");
  if (!form || !result || form.dataset.bound) return;
  form.dataset.bound = "1";
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const p0 = Number(data.get("p0"));
    const p1 = Number(data.get("p1"));
    const p2 = Number(data.get("p2"));
    if (![p0, p1, p2].every((n) => Number.isFinite(n) && n >= 35 && n <= 220)) {
      result.hidden = false;
      result.innerHTML = "<p>Indiquez trois pouls plausibles, entre 35 et 220 battements par minute.</p>";
      return;
    }
    const ird = ruffierDickson(p0, p1, p2);
    const ir = ruffierIndex(p0, p1, p2);
    const dickson = dicksonLevel(ird);
    result.hidden = false;
    result.innerHTML = `
      <h3>Résultat du test</h3>
      <p><strong>Indice de Ruffier-Dickson :</strong> ${ird.toFixed(1)} — ${escapeHtml(dickson.label)}.</p>
      <p>Formule utilisée : [(P1 − 70) + 2 × (P2 − P0)] ÷ 10, avec P0 = ${p0}, P1 = ${p1}, P2 = ${p2}.</p>
      <p><strong>Indice de Ruffier, pour comparaison :</strong> ${ir.toFixed(1)} — ${escapeHtml(ruffierLevel(ir))}.</p>
      <p>Gardez toujours la même formule pour suivre vos progrès. Un indice favorable ne dit pas que le cœur va bien. En cas d’essoufflement inhabituel, de douleur thoracique ou de malaise, arrêtez et demandez un avis médical. En urgence, appelez le 15 ou le 112.</p>
    `;
  });
}

function cardioScoreFromForm(data, sex, profile) {
  const type = String(data.get("cardio_type"));
  if (type === "marche") return { type, value: Number(data.get("walk")), score: walkScore(Number(data.get("walk")), profile), label: `${Number(data.get("walk"))} m en 6 minutes` };
  if (type === "ruffier") {
    const p0 = Number(data.get("p0"));
    const p1 = Number(data.get("p1"));
    const p2 = Number(data.get("p2"));
    const ird = ruffierDickson(p0, p1, p2);
    const dickson = dicksonLevel(ird);
    return { type, value: ird, score: dickson.score, label: `Ruffier-Dickson ${ird.toFixed(1)} (${dickson.label})` };
  }
  const minutes = type === "cooper" ? 12 : 6;
  const meters = Number(data.get("run"));
  return { type, value: meters, score: cooperScore(meters, minutes, sex), label: `${meters} m en ${minutes} minutes` };
}

function renderHistory(target, rows) {
  if (!target) return;
  if (!rows.length) {
    target.innerHTML = "<p>Aucun bilan enregistré pour l’instant. Refaire le bilan tous les 30 jours suffit pour voir une tendance.</p>";
    return;
  }
  target.innerHTML = `<ul class="log-list">${rows.map((row) => `<li>${escapeHtml(row.logged_on)} : force ${escapeHtml(row.force_level)}, cardio ${escapeHtml(row.cardio_level)}, mobilité ${escapeHtml(row.mobility_level)} — ${escapeHtml(row.overall)}</li>`).join("")}</ul>`;
}

async function loadRemoteHistory() {
  try {
    const response = await fetch("/api/me", { credentials: "same-origin" });
    if (!response.ok) return null;
    const data = await response.json();
    return data.has_paid ? data.fitness || [] : null;
  } catch {
    return null;
  }
}

async function saveRemote(payload) {
  const response = await fetch("/api/fitness-tests", {
    method: "POST",
    credentials: "same-origin",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.error || "Le bilan n’a pas pu être enregistré dans l’espace personnel.");
  }
}

function bindBilan() {
  const form = document.querySelector("#bilan-form");
  const result = document.querySelector("#bilan-result");
  const history = document.querySelector("#bilan-history");
  const reminder = document.querySelector("#bilan-reminder");
  if (!form || !result || form.dataset.bound) return;
  form.dataset.bound = "1";

  const local = readHistory();
  renderHistory(history, local);
  loadRemoteHistory().then((remote) => {
    if (remote) renderHistory(history, remote.length ? remote : local);
  });
  if (local[0] && reminder) {
    const wait = 30 - daysBetween(local[0].logged_on, new Date().toISOString().slice(0, 10));
    reminder.hidden = false;
    reminder.textContent = wait > 0
      ? `Dernier bilan le ${local[0].logged_on}. Un nouveau bilan dans ${wait} jour(s) sera plus lisible. Vous pouvez tout de même recalculer aujourd’hui.`
      : `Dernier bilan le ${local[0].logged_on}. Vous pouvez refaire le bilan : 30 jours se sont écoulés.`;
  }

  const typeSelect = form.querySelector("[name=cardio_type]");
  const syncCardio = () => {
    const type = typeSelect.value;
    form.querySelectorAll("[data-cardio]").forEach((node) => {
      node.hidden = node.getAttribute("data-cardio") !== type && !(type !== "marche" && type !== "ruffier" && node.getAttribute("data-cardio") === "course");
    });
  };
  typeSelect.addEventListener("change", syncCardio);
  syncCardio();

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const sex = String(data.get("sex"));
    const profile = String(data.get("profile"));
    const variant = String(data.get("push_variant"));
    const reps = Number(data.get("push_reps"));
    const plank = Number(data.get("plank"));
    const chair = Number(data.get("chair"));
    const squats = Number(data.get("squats"));
    const mobility = Number(data.get("mobility"));
    const cardio = cardioScoreFromForm(data, sex, profile);
    const numbers = [reps, plank, chair, squats, mobility, cardio.value];
    if (cardio.type === "ruffier") numbers.push(Number(data.get("p0")), Number(data.get("p1")), Number(data.get("p2")));
    if (numbers.some((n) => !Number.isFinite(n)) || reps < 0 || reps > 120 || plank < 0 || plank > 300 || chair < 0 || chair > 300 || squats < 0 || squats > 80 || mobility < 0 || mobility > 10) {
      result.hidden = false;
      result.innerHTML = "<p>Vérifiez les valeurs : répétitions, temps, distance et mobilité doivent rester dans des limites plausibles.</p>";
      return;
    }
    if (cardio.type === "marche" && (cardio.value < 50 || cardio.value > 900)) {
      result.hidden = false;
      result.innerHTML = "<p>La distance de marche en 6 minutes doit se situer entre 50 et 900 mètres.</p>";
      return;
    }
    if ((cardio.type === "demi-cooper" || cardio.type === "cooper") && (cardio.value < 200 || cardio.value > 4000)) {
      result.hidden = false;
      result.innerHTML = "<p>La distance de course doit rester plausible pour 6 ou 12 minutes.</p>";
      return;
    }

    const forceParts = [pushScore(variant, reps, sex), plankLevel(plank), chairLevel(chair), squatScore(squats, sex)];
    const force = Math.round(forceParts.reduce((sum, value) => sum + value, 0) / forceParts.length);
    const cardioScore = cardio.score;
    const mob = mobilityScore(mobility);
    const overallScore = Math.round((force + cardioScore + mob) / 3);
    const domains = [
      ["Force", force],
      ["Cardio", cardioScore],
      ["Mobilité", mob],
    ].sort((a, b) => a[1] - b[1]);
    const weak = domains[0];
    const strong = domains[2];
    const links = programLinks(force, cardioScore, mob);
    const today = new Date().toISOString().slice(0, 10);
    const row = {
      logged_on: today,
      push_variant: variant,
      push_reps: Math.round(reps),
      plank_sec: Math.round(plank),
      chair_sec: Math.round(chair),
      cardio_type: cardio.type,
      cardio_value: cardio.type === "ruffier" ? Math.round(cardio.value * 10) / 10 : Math.round(cardio.value),
      mobility: Math.round(mobility),
      force_level: LEVELS[force - 1],
      cardio_level: LEVELS[cardioScore - 1],
      mobility_level: LEVELS[mob - 1],
      overall: LEVELS[overallScore - 1],
    };

    result.hidden = false;
    result.innerHTML = `
      <h3>Votre profil</h3>
      <div class="stat-grid">
        <div class="stat"><span>Force</span><strong>${escapeHtml(row.force_level)}</strong></div>
        <div class="stat"><span>Cardio</span><strong>${escapeHtml(row.cardio_level)}</strong></div>
        <div class="stat"><span>Mobilité</span><strong>${escapeHtml(row.mobility_level)}</strong></div>
      </div>
      <p><strong>Niveau d’ensemble :</strong> ${escapeHtml(row.overall)}.</p>
      <p><strong>Point fort :</strong> ${escapeHtml(strong[0])} (${escapeHtml(LEVELS[strong[1] - 1])}).</p>
      <p><strong>Axe prioritaire :</strong> ${escapeHtml(weak[0])} (${escapeHtml(LEVELS[weak[1] - 1])}). Travaillez d’abord ce domaine, deux à trois fois par semaine, sans chercher l’échec.</p>
      <p>Cardio retenu : ${escapeHtml(cardio.label)}. Pompes : ${escapeHtml(variant)}, ${reps} répétitions. Planche : ${plank} s. Chaise : ${chair} s. Squats en 1 minute : ${squats}.</p>
      <p>${links.map(([href, label]) => `<a href="${href}">${escapeHtml(label)}</a>`).join(" · ")}</p>
      <p class="sources">Ces niveaux sont des repères d’auto-évaluation. Ils ne remplacent pas un avis médical.</p>
      <p id="bilan-save-status" role="status"></p>
    `;

    const historyRows = [row, ...readHistory().filter((item) => item.logged_on !== today)];
    writeHistory(historyRows);
    renderHistory(history, historyRows);
    const status = document.querySelector("#bilan-save-status");
    try {
      await saveRemote(row);
      const remote = await loadRemoteHistory();
      if (remote) renderHistory(history, remote);
      if (status) status.textContent = "Bilan enregistré dans votre espace personnel.";
    } catch {
      if (status) status.textContent = "Bilan gardé sur cet appareil. Connectez-vous avec l’accès complet pour le retrouver dans l’espace personnel.";
    }
  });
}

export function bindFitnessTests() {
  bindMiniTest();
  bindRuffier();
  bindBilan();
}
