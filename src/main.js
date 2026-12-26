import "./account.js";
import "./access.js";
import "./feedback.js";
import { bindFitnessTests } from "./tests.js";

const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");
if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
}

const searchInput = document.querySelector("#site-search");
const searchResults = document.querySelector("#search-results");
let searchIndex = [];

async function loadIndex() {
  if (searchIndex.length) return searchIndex;
  const response = await fetch("/search-index.json");
  searchIndex = await response.json();
  return searchIndex;
}

function normalize(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

if (searchInput && searchResults) {
  const initialQuery = new URLSearchParams(window.location.search).get("q");
  if (initialQuery) searchInput.value = initialQuery;
  searchInput.addEventListener("input", async () => {
    const query = normalize(searchInput.value.trim());
    if (query.length < 2) {
      searchResults.classList.remove("open");
      searchResults.innerHTML = "";
      return;
    }
    const index = await loadIndex();
    const hits = index
      .map((item) => {
        const title = normalize(item.title);
        const headings = normalize(item.headings || "");
        const text = normalize(item.text);
        let score = 0;
        if (title.includes(query)) score += 8;
        if (headings.includes(query)) score += 4;
        if (text.includes(query)) score += 1;
        return { item, score };
      })
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((entry) => entry.item);
    searchResults.innerHTML = hits.length
      ? hits
          .map(
            (item) =>
              `<a href="${item.url}"><strong>${item.title}</strong><small>${item.section}</small></a>`
          )
          .join("")
      : `<a href="/faq.html"><strong>Aucun résultat</strong><small>Voir la FAQ</small></a>`;
    searchResults.classList.add("open");
  });
  if (initialQuery) searchInput.dispatchEvent(new Event("input"));
  document.addEventListener("click", (event) => {
    if (!searchResults.contains(event.target) && event.target !== searchInput) {
      searchResults.classList.remove("open");
    }
  });
}

function mifflin({ sex, weight, height, age }) {
  const base = 10 * weight + 6.25 * height - 5 * age;
  return sex === "homme" ? base + 5 : base - 161;
}

function activityFactor(level) {
  return {
    sedentaire: 1.2,
    leger: 1.375,
    modere: 1.55,
    actif: 1.725,
    tres_actif: 1.9,
  }[level];
}

function proteinTarget({ weight, age, goal, trains }) {
  if (goal === "seche" && trains) return { min: 1.6, max: 2.2, note: "En déficit, l’ISSN indique que 1,4 à 2,0 g/kg/j suffisent à la plupart des personnes qui s’entraînent, et que des apports plus élevés, de 2,3 à 3,1 g/kg/j, peuvent aider à préserver la masse maigre chez des sujets entraînés en résistance. La fourchette proposée ici reste prudente." };
  if (trains || goal === "masse") return { min: 1.4, max: 2.0, note: "Fourchette ISSN pour construire ou maintenir la masse musculaire chez la plupart des personnes qui s’entraînent." };
  if (age >= 65) return { min: 1.0, max: 1.2, note: "L’Anses retient 1 g/kg/j après 65 ans. Le HCSP évoque 1,2 à 1,5 g/kg/j pour la prévention de la sarcopénie, à discuter avec un médecin en cas de maladie rénale." };
  return { min: 0.83, max: 1.2, note: "Référence Anses pour l’adulte en bonne santé : 0,83 g/kg/j. La borne haute laisse une marge si l’activité augmente." };
}

function bindTools() {
const calcForm = document.querySelector("#calc-form");
if (calcForm && !calcForm.dataset.bound) {
  calcForm.dataset.bound = "1";
  calcForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(calcForm);
    const sex = String(data.get("sex"));
    const age = Number(data.get("age"));
    const weight = Number(data.get("weight"));
    const height = Number(data.get("height"));
    const level = String(data.get("level"));
    const goal = String(data.get("goal"));
    const trains = data.get("trains") === "oui";
    const result = document.querySelector("#calc-result");

    if (![age, weight, height].every((n) => Number.isFinite(n) && n > 0) || age < 18 || age > 90 || weight < 35 || weight > 250 || height < 130 || height > 220) {
      result.innerHTML = "<p>Vérifiez les valeurs : ce calculateur est prévu pour des adultes, avec un âge, un poids et une taille plausibles.</p>";
      return;
    }

    const bmr = mifflin({ sex, weight, height, age });
    const factor = activityFactor(level);
    const tdee = bmr * factor;
    let target = tdee;
    let goalLabel = "Maintien";
    if (goal === "masse") {
      target = tdee * 1.1;
      goalLabel = "Prise de masse progressive, environ +10 %";
    }
    if (goal === "seche") {
      target = tdee * 0.85;
      goalLabel = "Sèche modérée, environ −15 %";
    }

    const warnings = [];
    if (target < bmr) {
      target = bmr;
      warnings.push("Le déficit calculé passait sous l’estimation du métabolisme de repos. Le résultat a été ramené à cette estimation. Un déficit plus important doit être discuté avec un professionnel de santé.");
    }
    const bmi = weight / (height / 100) ** 2;
    if (bmi >= 30 || bmi < 18.5) {
      warnings.push("Votre IMC estimé se situe hors de la zone 18,5–24,9. Consultez un médecin avant de modifier fortement votre alimentation ou votre entraînement.");
    }

    const protein = proteinTarget({ weight, age, goal, trains });
    const proteinG = Math.round(((protein.min + protein.max) / 2) * weight);
    const fatG = Math.round((target * 0.3) / 9);
    const carbG = Math.max(0, Math.round((target - proteinG * 4 - fatG * 9) / 4));
    const proteinPct = Math.round((proteinG * 4 * 100) / target);
    const fatPct = Math.round((fatG * 9 * 100) / target);
    const carbPct = Math.max(0, 100 - proteinPct - fatPct);

    result.innerHTML = `
      <h3>Résultat estimé</h3>
      <p><strong>Métabolisme de repos (Mifflin-St Jeor) :</strong> ${Math.round(bmr)} kcal/j</p>
      <p><strong>Dépense estimée :</strong> ${Math.round(tdee)} kcal/j, avec un facteur d’activité pratique de ${factor}. Ce facteur est une estimation courante, pas une mesure.</p>
      <p><strong>Objectif :</strong> ${goalLabel}. Apport proposé : <strong>${Math.round(target)} kcal/j</strong>.</p>
      <p><strong>Protéines :</strong> ${Math.round(protein.min * weight)} à ${Math.round(protein.max * weight)} g/j. ${protein.note}</p>
      <p><strong>Répartition indicative :</strong> protéines ${proteinG} g, lipides ${fatG} g (environ 30 % de l’énergie), glucides ${carbG} g pour le reste. Ce partage à 30 % de lipides est un outil de programmation sportive. Pour l’adulte en population générale, l’Anses situe les lipides entre 35 et 40 % de l’énergie.</p>
      <div class="bars" aria-hidden="true">
        <div>Protéines ${proteinPct} %</div><div class="bar"><span style="width:${proteinPct}%;background:#0f6e6b"></span></div>
        <div>Glucides ${carbPct} %</div><div class="bar"><span style="width:${carbPct}%;background:#e07a5f"></span></div>
        <div>Lipides ${fatPct} %</div><div class="bar"><span style="width:${fatPct}%;background:#6b7f4a"></span></div>
      </div>
      <p>IMC estimé : ${bmi.toFixed(1)}. L’IMC ne distingue pas muscle et graisse, et ne remplace pas un avis médical.</p>
      ${warnings.map((text) => `<p class="callout">${text}</p>`).join("")}
      <p class="sources">Sources du calcul : Mifflin et al., 1990 ; Anses ; ISSN. Ce résultat est informatif.</p>
    `;
  });
}

const profileButtons = document.querySelectorAll("[data-profile]");
const profileResult = document.querySelector("#profile-result");
if (!profileResult) return;
const profiles = {
  obesite: {
    title: "Vous partez d’une situation d’obésité",
    text: "Commencez par un avis médical, une activité progressive comme la marche, et une alimentation durable. Les régimes très restrictifs sont déconseillés.",
    href: "/profil-obesite.html",
  },
  masse: {
    title: "Vous voulez prendre de la masse",
    text: "Un léger surplus, des protéines suffisantes et une musculation progressive sont la base. Si vous êtes en sous-poids, un médecin doit d’abord écarter une cause médicale.",
    href: "/profil-prise-de-masse.html",
  },
  seche: {
    title: "Vous voulez perdre du gras",
    text: "Un déficit modéré, le maintien de la musculation et assez de protéines aident à préserver le muscle. Une perte rapide n’est pas l’objectif.",
    href: "/seche.html",
  },
  debutant: {
    title: "Vous débutez",
    text: "Deux ou trois séances simples par semaine, une technique propre et une alimentation régulière suffisent pour commencer.",
    href: "/profil-debutant.html",
  },
  senior: {
    title: "Vous avez 65 ans ou plus",
    text: "Le renforcement, l’équilibre et des protéines adaptées comptent autant que l’endurance. Adaptez l’effort à vos capacités.",
    href: "/profil-seniors.html",
  },
  femme: {
    title: "Vous êtes une femme",
    text: "Les principes de base sont les mêmes, avec une attention particulière au fer, à l’énergie disponible, à la grossesse et au cycle si besoin.",
    href: "/profil-femmes.html",
  },
  endurance: {
    title: "Vous pratiquez l’endurance",
    text: "Les glucides suivent la charge d’entraînement, l’hydratation suit la durée et la chaleur, et le renforcement protège la pratique.",
    href: "/profil-endurance.html",
  },
  vegetal: {
    title: "Vous êtes végétarien ou végétalien",
    text: "Les protéines peuvent être couvertes avec des aliments variés. La vitamine B12 doit être complémentée en cas d’alimentation végétalienne.",
    href: "/profil-vegetarien.html",
  },
};

profileButtons.forEach((button) => {
  if (button.dataset.bound) return;
  button.dataset.bound = "1";
  button.addEventListener("click", () => {
    profileButtons.forEach((item) => item.setAttribute("aria-pressed", "false"));
    button.setAttribute("aria-pressed", "true");
    const profile = profiles[button.dataset.profile];
    profileResult.innerHTML = `
      <h3>${profile.title}</h3>
      <p>${profile.text}</p>
      <p><a class="btn btn-primary" href="${profile.href}">Ouvrir le guide adapté</a></p>
    `;
  });
});
}

function bindPostureTest() {
  const form = document.querySelector("#posture-form");
  const result = document.querySelector("#posture-result");
  if (!form || !result || form.dataset.bound) return;
  form.dataset.bound = "1";
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const keys = ["sit", "neck", "bend", "tight", "walk"];
    const scores = keys.map((key) => Number(data.get(key)));
    if (scores.some((value) => !Number.isInteger(value))) {
      result.hidden = false;
      result.innerHTML = "<p>Répondez aux cinq questions pour obtenir un profil.</p>";
      return;
    }
    const total = scores.reduce((sum, value) => sum + value, 0);
    let title = "Entretien régulier";
    let text = "Vos réponses décrivent une mobilité plutôt libre et des pauses déjà présentes. Gardez la marche, les changements de position et quelques mouvements doux.";
    if (total >= 6) {
      title = "Reprise en douceur";
      text = "Plusieurs réponses indiquent de la raideur, de longues périodes assises ou peu de mouvement. Commencez par de courtes pauses, la marche et des gestes lents. En cas de douleur forte ou persistante, consultez un médecin.";
    } else if (total >= 3) {
      title = "Mobilité à entretenir";
      text = "Certaines zones ou habitudes méritent plus d’attention : la nuque, le fait de se pencher, ou le temps assis. Des pauses régulières et une mobilité douce sont un bon point de départ.";
    }
    if (scores[0] === 2) text += " Le temps assis d’affilée est long : levez-vous plus souvent, même une minute.";
    result.hidden = false;
    result.innerHTML = `<h3>${title}</h3><p>${text}</p><p>Ce profil décrit des habitudes. Il ne remplace pas un avis médical.</p><p><a href="/dos-guide.html">Voir le guide complet, inclus dans l’accès à vie</a></p>`;
  });
}

function minutesOf(value) {
  const [hours, minutes] = String(value).split(":").map(Number);
  return hours * 60 + minutes;
}

function clockOf(total) {
  const normalized = ((total % 1440) + 1440) % 1440;
  const hours = String(Math.floor(normalized / 60)).padStart(2, "0");
  const minutes = String(normalized % 60).padStart(2, "0");
  return `${hours}:${minutes}`;
}

function bindSleepCalc() {
  const form = document.querySelector("#sleep-form");
  const result = document.querySelector("#sleep-result");
  if (!form || !result || form.dataset.bound) return;
  form.dataset.bound = "1";
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const mode = data.get("mode") === "bed" ? "bed" : "wake";
    const clock = String(data.get("clock") || "");
    const fall = Number(data.get("fall"));
    if (!/^\d{2}:\d{2}$/.test(clock) || !Number.isFinite(fall) || fall < 0 || fall > 60) {
      result.hidden = false;
      result.innerHTML = "<p>Indiquez une heure et un temps d’endormissement entre 0 et 60 minutes.</p>";
      return;
    }
    const cycles = [6, 5, 4];
    const rows = cycles.map((count) => {
      const span = fall + count * 90;
      const target = mode === "wake" ? minutesOf(clock) - span : minutesOf(clock) + span;
      const label = mode === "wake" ? "Coucher conseillé" : "Réveil estimé";
      return `<li>${label} vers ${clockOf(target)} pour environ ${count} cycles, soit ${(count * 90) / 60} h de sommeil estimé.</li>`;
    });
    result.hidden = false;
    result.innerHTML = `<h3>Horaires indicatifs</h3><ul>${rows.join("")}</ul><p>Ces cycles de 90 minutes sont une estimation. Ils ne mesurent pas votre sommeil réel. Un adulte vise en général 7 heures ou plus.</p>`;
  });
}

function bindAdForm() {
  const form = document.querySelector("#ad-form");
  const status = document.querySelector("#ad-status");
  if (!form || !status || form.dataset.bound) return;
  form.dataset.bound = "1";
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "Envoi en cours…";
    const data = new FormData(form);
    try {
      const response = await fetch("/api/publicite", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          format: data.get("format"),
          budget: data.get("budget"),
          message: data.get("message"),
        }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        status.textContent = payload.error || "La demande n’a pas pu être enregistrée.";
        return;
      }
      form.reset();
      status.textContent = payload.message || "Votre demande a bien été enregistrée. Elle sera étudiée avant toute validation.";
    } catch {
      status.textContent = "La demande n’a pas pu être envoyée. Réessayez.";
    }
  });
}

bindTools();
bindAdForm();
bindPostureTest();
bindSleepCalc();
bindFitnessTests();
document.addEventListener("nutrisport:content", () => {
  bindTools();
  bindFitnessTests();
});
