const form = document.getElementById("calc-form");
const result = document.getElementById("result");

function num(id) {
  const raw = document.getElementById(id).value.replace(",", ".").trim();
  if (!raw) return 0;
  const value = Number(raw);
  return Number.isFinite(value) ? value : NaN;
}

function money(value) {
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(value);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const income = num("income");
  const fixed = num("fixed");
  const variable = num("variable");
  const saved = num("saved");
  if ([income, fixed, variable, saved].some((value) => Number.isNaN(value) || value < 0) || income <= 0) {
    result.hidden = false;
    document.getElementById("alerts").innerHTML = "<p class='flash error'>Indiquez des montants positifs, avec un revenu supérieur à zéro.</p>";
    return;
  }

  const reste = income - fixed;
  const afterLife = reste - variable;
  const rate = income > 0 ? (saved / income) * 100 : 0;
  const needTarget = income * 0.5;
  const wantTarget = income * 0.3;
  const saveTarget = income * 0.2;

  document.getElementById("reste").textContent = money(reste);
  document.getElementById("taux").textContent = `${rate.toFixed(1).replace(".", ",")} %`;
  document.getElementById("bar-need").style.width = `${Math.min(100, (fixed / needTarget) * 100 || 0)}%`;
  document.getElementById("bar-want").style.width = `${Math.min(100, (variable / wantTarget) * 100 || 0)}%`;
  document.getElementById("bar-save").style.width = `${Math.min(100, (saved / saveTarget) * 100 || 0)}%`;

  const alerts = [];
  if (fixed > needTarget) {
    alerts.push("Vos charges fixes dépassent la moitié du revenu. Cherchez d’abord une charge à renégocier : logement, énergie, assurance ou crédit.");
  }
  if (reste < 0) {
    alerts.push("Les charges fixes dépassent les revenus. Le mois est déjà en tension : listez les prélèvements des prochains jours avant toute autre dépense.");
  } else if (afterLife < 0) {
    alerts.push("Après les dépenses variables prévues, il ne reste plus de marge. Réduisez un poste variable cette semaine.");
  }
  if (rate < 5 && reste > 0) {
    alerts.push("Le taux d’épargne est encore faible. Un petit virement automatique le jour du revenu vaut mieux qu’une bonne résolution en fin de mois.");
  }
  if (saved >= saveTarget && fixed <= needTarget) {
    alerts.push("La répartition est proche du repère 50/30/20. Gardez ce rythme et constituez d’abord une épargne de sécurité disponible.");
  }
  alerts.push("Pistes utiles : relire les abonnements, comparer une assurance, et vérifier les frais bancaires du trimestre.");

  document.getElementById("alerts").innerHTML = alerts.map((text) => `<p class="note">${text}</p>`).join("");
  result.hidden = false;
});
