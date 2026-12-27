const VISIT_GROUPS = [
  ["Entrée et séjour", [
    ["humidite", "Humidité, moisissures ou peinture fraîche suspecte regardées"],
    ["eau", "Pression d’eau testée"],
    ["elec", "Tableau électrique ouvert et prises testées"],
    ["chassis", "Châssis et double vitrage regardés"],
    ["orientation", "Orientation et lumière notées"],
  ]],
  ["Cuisine, salle de bain, chambres", [
    ["cuisine", "Cuisine : joints, ventilation, traces d’humidité"],
    ["sdb", "Salle de bain : joints, ventilation, pression d’eau"],
    ["chambres", "Chambres : murs, fenêtres, bruit"],
    ["chauffage", "Chauffage et eau chaude identifiés"],
  ]],
  ["Compteurs et extérieur", [
    ["compteur", "Compteur individuel ou collectif noté"],
    ["toiture", "Toiture et gouttières regardées si visibles"],
    ["voisinage", "Voisinage et bruit écoutés"],
    ["parking", "Stationnement et accès regardés"],
  ]],
];

const LETTERS = {
  offre: ({ nom, adresse, destinataire, bien, ville, date, detail }) => `${nom}
${adresse}

${destinataire}

${ville}, le ${date}

Objet : offre d’achat pour le bien situé ${bien}

Madame, Monsieur,

Je vous présente une offre d’achat pour le bien situé ${bien}.
${detail || "Le prix proposé, le financement et les conditions sont précisés ci-dessous."}

Cette offre est faite sous la condition suspensive d’obtention d’un crédit immobilier ou hypothécaire correspondant au financement nécessaire. À défaut d’obtention de ce crédit dans le délai qui sera indiqué au compromis, l’offre pourra être considérée comme caduque, selon les conditions écrites.

Je vous remercie de me confirmer par écrit la suite donnée à cette offre.

Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.

${nom}`,

  caution: ({ nom, adresse, destinataire, bien, ville, date, detail }) => `${nom}
${adresse}

${destinataire}

${ville}, le ${date}

Objet : demande de restitution de la caution ou de la garantie locative — ${bien}

Madame, Monsieur,

Le bail portant sur le logement situé ${bien} a pris fin. L’état des lieux de sortie a été réalisé, ou je vous demande de convenir d’une date s’il ne l’a pas encore été.
${detail || "Je vous remercie de me restituer la caution ou la garantie locative, déduction faite des seules sommes justifiées."}

Merci de m’adresser le décompte détaillé et les justificatifs des éventuelles retenues, puis de libérer le solde dans le délai applicable.

Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.

${nom}`,

  preavis: ({ nom, adresse, destinataire, bien, ville, date, detail }) => `${nom}
${adresse}

${destinataire}

${ville}, le ${date}

Objet : préavis de départ — ${bien}

Madame, Monsieur,

Je vous informe de mon départ du logement situé ${bien}.
${detail || "La date de fin de bail souhaitée tient compte du préavis prévu par le contrat et par les règles applicables."}

Je vous remercie de m’indiquer la date et les modalités de l’état des lieux de sortie, ainsi que les modalités de restitution de la caution ou de la garantie locative.

Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.

${nom}`,

  charges: ({ nom, adresse, destinataire, bien, ville, date, detail }) => `${nom}
${adresse}

${destinataire}

${ville}, le ${date}

Objet : demande de justificatifs de charges — ${bien}

Madame, Monsieur,

Je vous demande de bien vouloir me transmettre les justificatifs des charges relatives au logement situé ${bien}.
${detail || "Merci de préciser la période concernée, le montant appelé et le mode de calcul."}

Je souhaite distinguer les charges forfaitaires des provisions sur charges, et recevoir le décompte correspondant.

Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.

${nom}`,
};

const STORAGE_KEY = "clairbudget-logement-visite";

function loadChecks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveChecks(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function renderVisit() {
  const root = document.getElementById("visit-root");
  const state = loadChecks();
  root.replaceChildren();
  let total = 0;
  let done = 0;
  for (const [title, items] of VISIT_GROUPS) {
    const heading = document.createElement("h3");
    heading.textContent = title;
    root.append(heading);
    const list = document.createElement("ul");
    list.className = "visit-list";
    for (const [key, label] of items) {
      total += 1;
      const item = document.createElement("li");
      const wrap = document.createElement("label");
      const box = document.createElement("input");
      box.type = "checkbox";
      box.checked = Boolean(state[key]);
      if (box.checked) done += 1;
      box.addEventListener("change", () => {
        const next = loadChecks();
        next[key] = box.checked;
        saveChecks(next);
        updateProgress();
      });
      wrap.append(box, document.createTextNode(label));
      item.append(wrap);
      list.append(item);
    }
    root.append(list);
  }
  updateProgress(done, total);
}

function updateProgress(done, total) {
  const boxes = [...document.querySelectorAll("#visit-root input[type=checkbox]")];
  const checked = done ?? boxes.filter((box) => box.checked).length;
  const count = total ?? boxes.length;
  document.getElementById("visit-progress").textContent = `${checked} point${checked > 1 ? "s" : ""} regardé${checked > 1 ? "s" : ""} sur ${count}`;
  document.getElementById("visit-bar").style.width = `${count ? (checked / count) * 100 : 0}%`;
}

function letterValues() {
  return {
    nom: document.getElementById("lettre-nom").value.trim() || "[Votre nom]",
    adresse: document.getElementById("lettre-adresse").value.trim() || "[Votre adresse]",
    destinataire: document.getElementById("lettre-destinataire").value.trim() || "[Destinataire]",
    bien: document.getElementById("lettre-bien").value.trim() || "[Adresse du bien]",
    ville: document.getElementById("lettre-ville").value.trim() || "[Ville]",
    date: document.getElementById("lettre-date").value || "[Date]",
    detail: document.getElementById("lettre-detail").value.trim(),
  };
}

function renderLetter() {
  const model = document.getElementById("lettre-modele").value;
  document.getElementById("lettre-texte").textContent = LETTERS[model](letterValues());
}

renderVisit();
document.getElementById("visit-reset").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  renderVisit();
});

["lettre-modele", "lettre-nom", "lettre-adresse", "lettre-destinataire", "lettre-bien", "lettre-ville", "lettre-date", "lettre-detail"].forEach((id) => {
  document.getElementById(id).addEventListener("input", renderLetter);
  document.getElementById(id).addEventListener("change", renderLetter);
});
renderLetter();

document.getElementById("lettre-copy").addEventListener("click", async () => {
  const status = document.getElementById("lettre-status");
  try {
    await navigator.clipboard.writeText(document.getElementById("lettre-texte").textContent);
    status.hidden = false;
    status.textContent = "Lettre copiée.";
  } catch {
    status.hidden = false;
    status.textContent = "La copie automatique a échoué. Sélectionnez le texte pour le copier.";
  }
});
