const activityFactor = {
  sedentaire: 1.2,
  leger: 1.375,
  modere: 1.55,
  actif: 1.725,
  tres_actif: 1.9,
};

function mifflin(profile) {
  const base = 10 * Number(profile.weight_kg) + 6.25 * Number(profile.height_cm) - 5 * Number(profile.age);
  return profile.sex === "homme" ? base + 5 : base - 161;
}

function proteinRange(profile) {
  const sessions = Number(profile.sessions_per_week) || 0;
  const training = sessions >= 2 || ["perte", "seche", "masse", "forme"].includes(profile.goal);
  if (training) return { min: 1.4, max: 2.0 };
  if (Number(profile.age) >= 65) return { min: 1.0, max: 1.2 };
  return { min: 0.83, max: 1.0 };
}

function targetCalories(tdee, goal) {
  if (goal === "masse") return Math.round(tdee * 1.1);
  if (goal === "seche" || goal === "perte") return Math.round(tdee * 0.85);
  if (goal === "reprise") return Math.round(tdee);
  return Math.round(tdee);
}

function meals(profile) {
  const diet = profile.diet;
  const protein =
    diet === "vegetalien"
      ? "tofu, lentilles, pois chiches, boisson de soja enrichie"
      : diet === "vegetarien"
        ? "œufs, yaourt, lentilles, tofu"
        : diet === "sans_lactose"
          ? "œufs, poisson, volaille, légumineuses"
          : "œufs, yaourt, poisson, volaille ou légumineuses";
  return [
    { moment: "Matin", idea: `Flocons d’avoine, fruit, et ${protein}.` },
    { moment: "Midi", idea: `Légumes, féculent, et ${protein}.` },
    { moment: "Collation si faim", idea: diet === "sans_lactose" ? "Fruit et une petite poignée de noix." : "Fruit et yaourt, ou équivalent sans lactose." },
    { moment: "Soir", idea: `Légumes, féculent selon la faim, et ${protein}.` },
  ];
}

function training(profile) {
  const sessions = Number(profile.sessions_per_week) || 2;
  const easy = profile.goal === "reprise" || profile.equipment === "aucun";
  const moves =
    profile.equipment === "salle"
      ? ["Squat ou presse", "Tirage", "Développé", "Gainage"]
      : profile.equipment === "accessoires"
        ? ["Squat avec sac ou haltères", "Tirage élastique", "Pompes", "Pont fessier"]
        : ["Se lever d’une chaise", "Pompes contre le mur", "Pont fessier", "Marche"];
  return {
    sessions,
    note: easy
      ? "Commencez par des séances courtes, 15 à 30 minutes, et augmentez la durée avant l’intensité."
      : "Gardez au moins un jour plus calme entre deux séances dures au début.",
    moves,
    links: [
      { href: "/petits-exercices.html", label: "Petits exercices" },
      { href: "/programmes.html", label: "Programmes" },
      { href: "/bibliotheque.html", label: "Bibliothèque" },
    ],
  };
}

function guides(profile) {
  const links = [{ href: "/aliments.html", label: "Guide des aliments" }];
  if (profile.goal === "masse") links.push({ href: "/prise-de-masse.html", label: "Prise de masse" });
  if (profile.goal === "seche" || profile.goal === "perte") links.push({ href: "/seche.html", label: "Sèche" });
  if (profile.goal === "reprise") links.push({ href: "/profil-obesite.html", label: "Reprise douce" });
  if (profile.diet === "vegetarien" || profile.diet === "vegetalien") links.push({ href: "/profil-vegetarien.html", label: "Alimentation végétale" });
  if (Number(profile.age) >= 65) links.push({ href: "/profil-seniors.html", label: "Seniors" });
  links.push({ href: "/ou-manger.html", label: "Où manger" });
  return links;
}

export function buildDashboard(profile) {
  if (!profile?.weight_kg || !profile?.height_cm || !profile?.age || !profile?.sex) return null;
  const bmr = mifflin(profile);
  const factor = activityFactor[profile.activity] ?? 1.375;
  const tdee = bmr * factor;
  let target = targetCalories(tdee, profile.goal);
  const warnings = [];
  if (target < bmr) {
    target = Math.round(bmr);
    warnings.push("L’apport proposé a été ramené à l’estimation du métabolisme de repos.");
  }
  const bmi = Number(profile.weight_kg) / (Number(profile.height_cm) / 100) ** 2;
  if (bmi >= 30 || profile.goal === "reprise") {
    warnings.push("En cas d’obésité ou de reprise après une longue pause, commencez par un avis médical. Les régimes très restrictifs sont déconseillés.");
  }
  if (bmi < 18.5) warnings.push("Un IMC inférieur à 18,5 justifie un avis médical avant de modifier fortement l’alimentation.");
  if (Number(profile.age) >= 65) warnings.push("Après 65 ans, adaptez l’effort et les protéines avec un professionnel si une maladie est présente.");
  const goalWeight = Number(profile.goal_weight_kg);
  if (goalWeight && Math.abs(goalWeight - Number(profile.weight_kg)) / Number(profile.weight_kg) > 0.15) {
    warnings.push("L’écart avec l’objectif de poids est important. Avancez par étapes, sans régime extrême, et demandez un avis médical.");
  }
  if (profile.goal === "seche" && bmi < 21) {
    warnings.push("Une sèche chez une personne déjà mince demande de la prudence, pour préserver le muscle et la santé.");
  }
  const protein = proteinRange(profile);
  const proteinG = Math.round(((protein.min + protein.max) / 2) * Number(profile.weight_kg));
  const fatG = Math.round((target * 0.35) / 9);
  const carbG = Math.max(0, Math.round((target - proteinG * 4 - fatG * 9) / 4));
  return {
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    target,
    proteinMin: Math.round(protein.min * Number(profile.weight_kg)),
    proteinMax: Math.round(protein.max * Number(profile.weight_kg)),
    proteinG,
    fatG,
    carbG,
    bmi: Math.round(bmi * 10) / 10,
    meals: meals(profile),
    training: training(profile),
    guides: guides(profile),
    warnings,
  };
}
