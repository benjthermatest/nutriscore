const locationForm = document.getElementById("sim-location");
const buyForm = document.getElementById("sim-achat");
const result = document.getElementById("sim-result");
const output = document.getElementById("sim-output");
const country = document.getElementById("buy-country");

function num(id) {
  const raw = document.getElementById(id).value.replace(",", ".").trim();
  if (!raw) return 0;
  const value = Number(raw);
  return Number.isFinite(value) ? value : NaN;
}

function money(value) {
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);
}

function showError(message) {
  result.hidden = false;
  output.replaceChildren();
  const flash = document.createElement("p");
  flash.className = "flash error";
  flash.textContent = message;
  output.append(flash);
}

function addLine(label, value) {
  const line = document.createElement("p");
  const strong = document.createElement("strong");
  strong.textContent = `${label} : `;
  line.append(strong, document.createTextNode(value));
  output.append(line);
}

function setMode(mode) {
  document.querySelectorAll("[data-mode]").forEach((tab) => {
    tab.setAttribute("aria-selected", String(tab.dataset.mode === mode));
  });
  locationForm.hidden = mode !== "location";
  buyForm.hidden = mode !== "achat";
  result.hidden = true;
}

document.querySelectorAll("[data-mode]").forEach((tab) => {
  tab.addEventListener("click", () => setMode(tab.dataset.mode));
});

function syncCountryFields() {
  const value = country.value;
  document.getElementById("buy-fr-options").hidden = value !== "FR";
  document.getElementById("buy-be-options").hidden = value === "FR";
  document.getElementById("buy-city-wrap").hidden = value !== "VLG";
}

country.addEventListener("change", syncCountryFields);
syncCountryFields();

locationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const income = num("loc-income");
  const charges = num("loc-charges");
  const other = num("loc-other");
  const reste = num("loc-reste");
  if ([income, charges, other, reste].some((value) => Number.isNaN(value) || value < 0) || income <= 0) {
    showError("Indiquez des montants positifs, avec un revenu supérieur à zéro.");
    return;
  }
  const third = income / 3;
  const afterLife = income - charges - other - reste;
  const rent = Math.max(0, Math.min(third, afterLife));
  result.hidden = false;
  output.replaceChildren();
  addLine("Plafond du tiers des revenus nets", money(third));
  addLine("Plafond après charges, autres charges fixes et reste à vivre", money(Math.max(0, afterLife)));
  addLine("Loyer hors charges conseillé", money(rent));
  addLine("Coût logement conseillé, loyer et charges", money(rent + charges));
  const note = document.createElement("p");
  note.className = "muted";
  note.textContent = rent <= 0
    ? "Avec ces montants, le reste à vivre ou les charges ne laissent pas de place à un loyer. Revoyez le reste à vivre minimum ou les charges avant de chercher."
    : "Le loyer conseillé est le plus bas des deux plafonds. Un loyer plus élevé peut rester possible, mais il réduit la marge du mois.";
  output.append(note);
});

function annuityPrincipal(payment, annualRate, years) {
  const months = Math.round(years * 12);
  if (payment <= 0 || months <= 0) return 0;
  const monthly = annualRate / 100 / 12;
  if (monthly === 0) return payment * months;
  return payment * (1 - (1 + monthly) ** -months) / monthly;
}

function belgiumDuty(region, price, unique, city) {
  if (region === "WAL") return price * (unique ? 0.03 : 0.125);
  if (region === "VLG") {
    if (!unique) return price * 0.12;
    const reductionCap = city ? 240000 : 220000;
    return Math.max(0, price * 0.02 - (price <= reductionCap ? 1867 : 0));
  }
  if (!unique || price > 600000) return price * 0.125;
  return Math.max(0, price - 200000) * 0.125;
}

function franceFeeRate(neuf, primo) {
  if (neuf) return 0.025;
  return primo ? 0.07 : 0.075;
}

function annexFees(price, loan, place, options) {
  if (place === "FR") {
    const notary = price * franceFeeRate(options.neuf, options.primo);
    const bank = 1000 + loan * 0.01;
    return { duty: 0, notary, bank, total: notary + bank };
  }
  const duty = belgiumDuty(place, price, options.unique, options.city);
  const notary = 1500 + price * 0.008;
  const bank = 1200 + loan * 0.01;
  return { duty, notary, bank, total: duty + notary + bank };
}

function maxPrice(budget, place, options) {
  let low = 0;
  let high = Math.max(0, budget);
  for (let i = 0; i < 40; i += 1) {
    const mid = (low + high) / 2;
    const loan = Math.max(0, mid + annexFees(mid, Math.max(0, mid - options.apport), place, options).total - options.apport);
    const total = mid + annexFees(mid, loan, place, options).total;
    if (total <= budget) low = mid;
    else high = mid;
  }
  return low;
}

buyForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const income = num("buy-income");
  const apport = num("buy-apport");
  const other = num("buy-other");
  const rate = num("buy-rate");
  const years = num("buy-years");
  if ([income, apport, other, rate, years].some((value) => Number.isNaN(value) || value < 0) || income <= 0 || years <= 0) {
    showError("Indiquez des montants positifs, avec un revenu et une durée supérieurs à zéro.");
    return;
  }
  const place = country.value;
  const ratio = place === "FR" ? 0.35 : 0.33;
  const payment = Math.max(0, income * ratio - other);
  const loan = annuityPrincipal(payment, rate, years);
  const budget = loan + apport;
  const options = {
    apport,
    neuf: document.getElementById("buy-neuf").value === "neuf",
    primo: document.getElementById("buy-primo").checked,
    unique: document.getElementById("buy-unique").checked,
    city: document.getElementById("buy-city").checked,
  };
  const price = maxPrice(budget, place, options);
  const estimatedLoan = Math.max(0, price + annexFees(price, Math.max(0, price - apport), place, options).total - apport);
  const fees = annexFees(price, estimatedLoan, place, options);
  result.hidden = false;
  output.replaceChildren();
  addLine("Mensualité de logement retenue pour l’estimation", money(payment));
  addLine("Montant de crédit estimé", money(loan));
  addLine("Budget total estimé, apport compris", money(budget));
  addLine("Prix du bien estimé", money(price));
  if (place === "FR") addLine("Frais de notaire estimés", money(fees.notary));
  else addLine("Droits d’enregistrement estimés", money(fees.duty));
  if (place !== "FR") addLine("Frais de notaire estimés", money(fees.notary));
  addLine("Frais de dossier et de garantie ou d’hypothèque estimés", money(fees.bank));
  addLine("Total des frais annexes estimés", money(fees.total));
  addLine("Prix du bien + frais annexes", money(price + fees.total));
  const note = document.createElement("p");
  note.className = "muted";
  note.textContent = place === "FR"
    ? "En France, l’estimation retient environ 7,5 % de frais de notaire dans l’ancien, 7 % pour un primo-accédant, et 2,5 % dans le neuf. Le taux réel dépend du département et du bien."
    : "En Belgique, l’estimation sépare les droits d’enregistrement, les frais de notaire et les frais de crédit. Le taux réduit ou l’abattement ne s’applique que si les conditions de la région sont remplies.";
  output.append(note);
});
