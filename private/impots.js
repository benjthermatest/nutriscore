const FR_CHECKS = [
  ["fr-identite", "État civil, adresse et personnes à charge vérifiés"],
  ["fr-revenus", "Revenus préremplis contrôlés"],
  ["fr-frais", "Choix fait entre abattement de 10 % et frais réels"],
  ["fr-dons", "Dons et reçus vérifiés"],
  ["fr-garde", "Frais de garde d’enfants vérifiés"],
  ["fr-domicile", "Emploi à domicile vérifié"],
  ["fr-scolarite", "Frais de scolarité vérifiés"],
  ["fr-syndicat", "Cotisations syndicales vérifiées"],
  ["fr-pieces", "Justificatifs conservés"],
];

const BE_CHECKS = [
  ["be-fiches", "Fiches et données préremplies contrôlées"],
  ["be-quotite", "Quotité exemptée et personnes à charge vérifiées"],
  ["be-frais", "Forfait ou frais réels comparés"],
  ["be-region", "Région compétente confirmée"],
  ["be-pension", "Épargne-pension vérifiée"],
  ["be-titres", "Titres-services vérifiés selon la région"],
  ["be-garde", "Garde d’enfants vérifiée"],
  ["be-dons", "Dons vérifiés"],
  ["be-juridique", "Protection juridique vérifiée"],
];

function setupTabs() {
  const tabs = document.querySelectorAll(".tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((item) => item.setAttribute("aria-selected", String(item === tab)));
      document.getElementById("panel-fr").hidden = tab.dataset.tab !== "fr";
      document.getElementById("panel-be").hidden = tab.dataset.tab !== "be";
    });
  });
}

async function loadChecks() {
  const data = await window.ClairBudget.api("/api/dashboard/checks");
  const state = new Map(data.checks.map((item) => [`${item.country}:${item.item_key}`, item.checked]));
  renderChecks("checks-fr", "FR", FR_CHECKS, state);
  renderChecks("checks-be", "BE", BE_CHECKS, state);
}

function renderChecks(targetId, country, items, state) {
  const list = document.getElementById(targetId);
  list.innerHTML = "";
  for (const [key, label] of items) {
    const li = document.createElement("li");
    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = Boolean(state.get(`${country}:${key}`));
    input.id = key;
    input.addEventListener("change", async () => {
      await window.ClairBudget.api("/api/dashboard/checks", {
        method: "PUT",
        body: JSON.stringify({ country, itemKey: key, checked: input.checked }),
      });
    });
    const text = document.createElement("label");
    text.htmlFor = key;
    text.textContent = label;
    li.append(input, text);
    list.appendChild(li);
  }
}

document.getElementById("compare-fr")?.addEventListener("click", () => {
  const salaire = Number(document.getElementById("salaire").value.replace(",", "."));
  const frais = Number(document.getElementById("frais").value.replace(",", "."));
  const result = document.getElementById("compare-fr-result");
  result.hidden = false;
  if (!Number.isFinite(salaire) || !Number.isFinite(frais) || salaire <= 0 || frais < 0) {
    result.textContent = "Indiquez un salaire et des frais valides.";
    return;
  }
  const forfait = Math.min(14555, Math.max(509, salaire * 0.1));
  const capped = salaire < 509 ? salaire * 0.1 : forfait;
  if (frais > capped) {
    result.textContent = `Les frais réels saisis dépassent l’abattement estimé d’environ ${Math.round(capped)}. Vérifiez que chaque frais est professionnel et justifié, puis confirmez le calcul sur le simulateur officiel.`;
  } else {
    result.textContent = `L’abattement estimé, environ ${Math.round(capped)}, couvre déjà les frais saisis. Le régime automatique est alors souvent le plus simple.`;
  }
});

setupTabs();
loadChecks().catch(() => {
  document.getElementById("checks-fr").innerHTML = "<li>Connectez-vous avec l’accès complet pour enregistrer la check-list.</li>";
});
