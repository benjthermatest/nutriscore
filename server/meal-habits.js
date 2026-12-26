const GOALS = {
  perte: "Perte de poids / sèche",
  masse: "Prise de masse",
  maintien: "Maintien / mieux manger",
  obesite: "Accompagnement surpoids / obésité",
};

const TAGS = [
  { id: "pain", label: "Pain/tartines" },
  { id: "pates", label: "Pâtes/riz" },
  { id: "pdt", label: "Pommes de terre" },
  { id: "volaille", label: "Poulet/dinde" },
  { id: "oeufs", label: "Œufs" },
  { id: "poisson", label: "Poisson" },
  { id: "viande", label: "Viande rouge" },
  { id: "laitage", label: "Fromage/yaourt" },
  { id: "legumes", label: "Légumes" },
  { id: "fruits", label: "Fruits" },
  { id: "viennoiserie", label: "Viennoiseries/biscuits" },
  { id: "sodas", label: "Sodas/jus" },
  { id: "fastfood", label: "Fast-food/frites" },
  { id: "prepares", label: "Plats préparés" },
  { id: "vegetarien", label: "Végétarien" },
];

const TAG_IDS = new Set(TAGS.map((tag) => tag.id));

const FOODS = [
  { id: "pain", words: ["pain", "tartine", "tartines", "baguette", "biscotte", "biscottes"] },
  { id: "pates", words: ["pate", "pates", "spaghetti", "coquillette", "coquillettes", "riz", "semoule", "nouille", "nouilles"] },
  { id: "pdt", words: ["pomme de terre", "pommes de terre", "patate", "patates", "puree"] },
  { id: "volaille", words: ["poulet", "dinde", "volaille"] },
  { id: "oeufs", words: ["oeuf", "oeufs", "omelette"] },
  { id: "poisson", words: ["poisson", "saumon", "thon", "cabillaud", "colin", "sardine", "sardines", "maquereau", "crevette", "crevettes"] },
  { id: "viande", words: ["steak", "boeuf", "porc", "agneau", "viande rouge", "merguez", "chipolata"] },
  { id: "jambon", words: ["jambon", "bacon", "lardon", "lardons"] },
  { id: "laitage", words: ["fromage", "yaourt", "yogourt", "lait", "skyr", "fromage blanc", "petit suisse"] },
  { id: "beurre", words: ["beurre", "margarine"] },
  { id: "legumes", words: ["legume", "legumes", "salade", "tomate", "tomates", "carotte", "carottes", "courgette", "courgettes", "haricot", "haricots", "brocoli", "epinard", "epinards", "soupe", "potage"] },
  { id: "fruits", words: ["fruit", "fruits", "pomme", "banane", "orange", "poire", "kiwi", "fraise", "fraises", "clementine"] },
  { id: "viennoiserie", words: ["viennoiserie", "viennoiseries", "croissant", "pain au chocolat", "chocolatine", "brioche", "biscuit", "biscuits", "gateau", "gateaux", "cookie", "cookies"] },
  { id: "chocolat", words: ["chocolat"] },
  { id: "sodas", words: ["soda", "sodas", "coca", "jus", "sirop", "limonade", "ice tea", "the glace"] },
  { id: "fastfood", words: ["fast food", "fast-food", "fastfood", "burger", "kebab", "tacos", "frite", "frites", "pizza", "nugget", "nuggets"] },
  { id: "prepares", words: ["plat prepare", "plats prepares", "surgele", "surgeles", "conserve", "ravioli", "cassoulet"] },
  { id: "sandwich", words: ["sandwich", "panini", "wrap"] },
  { id: "cafe", words: ["cafe", "the", "infusion"] },
  { id: "vegetarien", words: ["vegetarien", "vegetarienne", "vegetalien", "tofu", "lentille", "lentilles", "pois chiche", "pois chiches"] },
  { id: "sucre", words: ["confiture", "nutella", "miel", "sucre", "cereales"] },
];

const EXCLUSION_ALIASES = {
  lactose: ["lactose", "lait", "yaourt", "fromage", "beurre", "creme", "skyr"],
  lait: ["lait", "lactose", "yaourt", "fromage"],
  gluten: ["gluten", "pain", "pate", "pates", "biscuit", "viennoiserie"],
  poisson: ["poisson", "saumon", "thon", "cabillaud", "colin", "sardine", "maquereau"],
  viande: ["viande", "boeuf", "steak", "porc", "agneau", "poulet", "dinde", "jambon"],
  "viande rouge": ["viande rouge", "boeuf", "steak", "agneau"],
  oeuf: ["oeuf", "oeufs", "omelette"],
  oeufs: ["oeuf", "oeufs", "omelette"],
  brocoli: ["brocoli"],
  porc: ["porc", "jambon", "lardon", "bacon"],
};

export const MEAL_HABIT_GOALS = GOALS;
export const MEAL_HABIT_TAGS = TAGS;

export function profileGoalToMealGoal(goal) {
  if (goal === "perte" || goal === "seche") return "perte";
  if (goal === "masse") return "masse";
  if (goal === "reprise") return "obesite";
  if (goal === "maintien" || goal === "forme") return "maintien";
  return "maintien";
}

export function cleanMealGoal(value) {
  return Object.hasOwn(GOALS, value) ? value : "";
}

export function cleanTags(value) {
  const list = Array.isArray(value) ? value : String(value || "").split(",");
  return [...new Set(list.map((item) => String(item).trim()).filter((item) => TAG_IDS.has(item)))];
}

function fold(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/['’]/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function hasWord(text, word) {
  const hay = ` ${fold(text)} `;
  const needle = ` ${fold(word)} `;
  return needle.trim() !== "" && hay.includes(needle);
}

function detectFoods(text, tags) {
  const found = new Set(tags);
  for (const food of FOODS) {
    if (food.words.some((word) => hasWord(text, word))) found.add(food.id);
  }
  if (found.has("chocolat")) found.add("viennoiserie");
  return found;
}

function parseExclusions(raw) {
  return String(raw || "")
    .split(/[,;/]| et /i)
    .map((item) => fold(item))
    .filter((item) => item.length >= 2)
    .slice(0, 20);
}

function exclusionNeedles(exclusions) {
  const needles = new Set();
  for (const item of exclusions) {
    needles.add(item);
    const aliases = EXCLUSION_ALIASES[item];
    if (aliases) aliases.forEach((alias) => needles.add(fold(alias)));
    if (item.endsWith("s") && item.length > 3) needles.add(item.slice(0, -1));
  }
  return [...needles];
}

function isExcluded(text, needles) {
  return needles.some((needle) => hasWord(text, needle) || fold(text).includes(needle));
}

function firstAllowed(candidates, needles, fallback) {
  return candidates.find((item) => !isExcluded(item, needles)) || fallback;
}

function clip(value, max) {
  return String(value || "").trim().slice(0, max);
}

function capitalize(value) {
  const text = String(value || "");
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : "";
}

function usualLine(label, text) {
  return text ? `${label} : ${text}` : "";
}

function proteinChoice(foods, needles, vegetarian) {
  const options = vegetarian
    ? ["des œufs", "des lentilles", "des pois chiches", "du tofu", "un yaourt", "du fromage blanc"]
    : ["du poulet ou de la dinde", "des œufs", "du poisson", "du jambon blanc", "des lentilles", "un yaourt grec ou du fromage blanc", "du tofu"];
  if (foods.has("volaille") && !vegetarian) options.unshift("du poulet ou de la dinde");
  if (foods.has("oeufs")) options.unshift("des œufs");
  if (foods.has("poisson") && !vegetarian) options.unshift("du poisson");
  if (foods.has("laitage")) options.unshift("un yaourt ou du fromage blanc");
  if (foods.has("vegetarien") || vegetarian) options.unshift("des lentilles ou des œufs");
  return firstAllowed([...new Set(options)], needles, firstAllowed(["des lentilles", "des pois chiches", "du tofu"], needles, "une source de protéines que vous tolérez"));
}

function starchChoice(foods, needles) {
  const options = [];
  if (foods.has("pates")) options.push("pâtes ou riz");
  if (foods.has("pdt")) options.push("pommes de terre");
  if (foods.has("pain")) options.push("pain");
  options.push("riz", "pommes de terre", "pâtes", "pain complet", "semoule");
  return firstAllowed([...new Set(options)], needles, "un féculent simple que vous aimez");
}

function vegChoice(needles) {
  return firstAllowed(
    ["légumes de saison", "salade et tomates", "courgettes ou haricots verts", "soupe de légumes", "carottes râpées"],
    needles,
    "des légumes que vous aimez, crus ou cuits",
  );
}

function fruitChoice(needles) {
  return firstAllowed(["un fruit", "une pomme", "une banane", "une orange", "un kiwi"], needles, "un fruit que vous aimez");
}

function dairyOrAlt(needles) {
  return firstAllowed(["un yaourt", "un fromage blanc", "un skyr"], needles, firstAllowed(["une boisson de soja", "une poignée d’oléagineux"], needles, "une collation simple"));
}

function keepPoints(foods, habits, foundAnyMeal) {
  const keep = [];
  if (foundAnyMeal) {
    keep.push("Vous partez de vos vrais repas, pas d’un menu générique. C’est déjà une bonne base pour tenir dans la durée.");
  }
  if (foods.has("legumes")) keep.push("Des légumes, une salade ou une soupe apparaissent déjà dans ce que vous mangez : on les garde, et on leur fait juste un peu plus de place.");
  if (foods.has("fruits")) keep.push("Un fruit, ou un jus de fruit, apparaît déjà dans vos habitudes. On peut s’en servir comme point d’appui, en préférant souvent le fruit entier.");
  if (foods.has("volaille") || foods.has("oeufs") || foods.has("poisson") || foods.has("laitage") || foods.has("vegetarien")) {
    keep.push("Vous avez déjà des sources de protéines familières. On s’appuie dessus plutôt que de tout changer, en respectant ce que vous ne voulez pas manger.");
  }
  if (foods.has("pates") || foods.has("pain") || foods.has("pdt")) {
    keep.push("Le pain, les pâtes, le riz ou les pommes de terre restent possibles. L’idée est de les garder avec un meilleur équilibre, pas de les supprimer.");
  }
  if (foods.has("cafe") || /rien/i.test(habits.snacks)) {
    keep.push("Un petit-déjeuner simple, ou peu de grignotage, peut déjà être un point d’appui. On construit autour de ce rythme.");
  }
  if (!keep.length) {
    keep.push("Même des repas très simples peuvent servir de point de départ. On avance par petits ajustements, sans tout bouleverser.");
  }
  return keep.slice(0, 5);
}

function adjustments(goal, foods, habits, needles, protein) {
  const items = [];
  const sodaSwap = firstAllowed(["de l’eau", "de l’eau pétillante", "une version zéro"], needles, "une boisson sans sucre");
  const side = `${fruitChoice(needles)} ou ${protein}`;
  const sideAvec = side.startsWith("un ") ? `d’${side}` : side.startsWith("une ") ? `d’${side}` : `de ${side}`;
  if (foods.has("sodas") || hasWord(`${habits.breakfast} ${habits.snacks} ${habits.lunch} ${habits.dinner}`, "jus")) {
    items.push(`Vous avez cité des sodas ou des jus. Gardez le plaisir de boire quelque chose de frais, et remplacez une partie par ${sodaSwap}. Un jus peut rester de temps en temps, dans un petit verre, plutôt qu’à chaque repas.`);
  }
  if (foods.has("viennoiserie") || foods.has("chocolat") || foods.has("sucre")) {
    if (goal === "masse") {
      items.push("Les viennoiseries ou biscuits peuvent rester un plaisir. Pour la prise de masse, ajoutez surtout une protéine à côté, plutôt que d’en faire le repas principal.");
    } else if (goal === "obesite") {
      items.push(`Pas besoin d’interdire les biscuits ou viennoiseries. Commencez par en garder pour un moment choisi, et ajoutez ${side} à côté pour que le goûter tienne mieux.`);
    } else {
      items.push(`Si vous avez cité viennoiseries, biscuits ou chocolat, gardez-en une portion plus petite, et accompagnez-les ${sideAvec}. Le but est de moins grignoter ensuite, pas de tout supprimer.`);
    }
  }
  if (foods.has("fastfood") || foods.has("prepares") || foods.has("sandwich")) {
    if (goal === "masse") {
      items.push("Fast-food, frites ou plats préparés : vous pouvez en garder de temps en temps. Ajoutez une crudité ou un fruit, et complétez avec une vraie source de protéines le même jour.");
    } else if (goal === "perte") {
      items.push("Fast-food, frites, pizza ou plats préparés : visez plutôt une fois de temps en temps, avec une assiette de légumes à côté, et une boisson sans sucre. Le reste de la semaine, reprenez vos repas habituels en version un peu plus simple.");
    } else {
      items.push("Les plats rapides peuvent rester dans la semaine. Ajoutez simplement des légumes, et évitez d’en faire le repas par défaut tous les soirs.");
    }
  }
  if (foods.has("pates") || foods.has("pain") || foods.has("pdt")) {
    if (goal === "masse") {
      items.push("Pâtes, riz, pain ou pommes de terre sont utiles pour la prise de masse. Gardez une belle portion, et posez à côté une protéine et des légumes pour que le repas soit complet.");
    } else if (goal === "perte" || goal === "obesite") {
      items.push("Pâtes, riz, pain ou pommes de terre : gardez-les, avec une portion un peu plus mesurée, et remplissez le reste de l’assiette avec une protéine et des légumes. Vous mangez encore ce que vous aimez, avec moins de place pour le surplus.");
    } else {
      items.push("Pour le maintien, l’assiette simple suffit : une part de féculent, une part de protéines, et des légumes. Vos pâtes, votre riz ou votre pain restent au menu.");
    }
  }
  if (!foods.has("legumes")) {
    items.push(`Les légumes n’apparaissent presque pas dans ce que vous avez décrit. Ajoutez-en une portion facile, par exemple ${vegChoice(needles)}, sans changer tout le reste du repas.`);
  }
  if (!foods.has("volaille") && !foods.has("oeufs") && !foods.has("poisson") && !foods.has("laitage") && !foods.has("vegetarien") && !foods.has("viande")) {
    items.push("On voit peu de protéines dans vos repas habituels. Ajoutez-en une source simple à midi et le soir, choisie parmi ce que vous aimez déjà.");
  }
  if (goal === "masse") {
    items.push("En prise de masse, évitez de sauter un repas. Si vous avez faim entre les repas, une collation solide aide plus qu’un grignotage sucré isolé.");
  }
  if (goal === "obesite") {
    items.push("Pour un accompagnement en douceur, on ne coupe pas brutalement. On change d’abord les boissons, les portions de féculents et les grignotages, tout en gardant vos plats familiers.");
  }
  if (goal === "perte") {
    items.push("En perte de poids ou en sèche, le levier le plus tenable est souvent : mêmes aliments, portions un peu plus calmes, plus de protéines et de légumes, moins de boissons sucrées.");
  }
  if (goal === "maintien") {
    items.push("Pour mieux manger sans viser un régime strict, gardez vos horaires et vos plats préférés, et rendez seulement l’assiette un peu plus complète.");
  }
  return items.slice(0, 6);
}

function breakfastPlan(goal, habits, foods, needles, protein) {
  const usual = habits.breakfast;
  if (usual && !isExcluded(usual, needles)) {
    if (foods.has("viennoiserie") && (goal === "perte" || goal === "obesite")) {
      return `Gardez le plaisir du matin, en version plus calme : ${firstAllowed(["1 viennoiserie plus petite"], needles, "un plaisir simple")}, ${protein}, et ${fruitChoice(needles)}. Café ou thé comme d’habitude, sans sucre ajouté si possible.`;
    }
    if (foods.has("pain") || hasWord(usual, "tartine")) {
      const bread = firstAllowed(["1 à 2 tartines de pain", "2 biscottes"], needles, "une portion de féculent du matin");
      const spread = firstAllowed(["un peu de beurre ou de confiture", "du fromage frais"], needles, "une garniture simple");
      if (goal === "masse") {
        return `Votre petit-déjeuner habituel, un peu plus complet : ${bread} avec ${spread}, plus ${protein}, et ${fruitChoice(needles)}.`;
      }
      return `On reste proche de « ${usual} » : ${bread} avec ${spread}, plus ${protein} pour tenir jusqu’au déjeuner, et ${fruitChoice(needles)} si vous aimez.`;
    }
    if (goal === "masse") {
      return `Partez de votre petit-déjeuner « ${usual} », et ajoutez ${protein} plus ${starchChoice(foods, needles)} si la matinée est longue.`;
    }
    return `Partez de ce que vous prenez déjà (« ${usual} »). Ajoutez ${protein} si ce n’est pas déjà le cas, et gardez une boisson sans sucre.`;
  }
  if (usual) {
    return `Votre petit-déjeuner habituel contient un aliment que vous évitez. Version adaptée : ${protein}, ${fruitChoice(needles)}, et ${firstAllowed(["une tartine"], needles, "un féculent simple")} si vous avez faim le matin.`;
  }
  if (goal === "masse") {
    return `${firstAllowed(["Flocons d’avoine ou pain"], needles, "Un féculent du matin")}, ${protein}, ${fruitChoice(needles)}, et une boisson.`;
  }
  return `${capitalize(protein)}, ${fruitChoice(needles)}, et ${firstAllowed(["une tartine"], needles, "un féculent simple")} si vous avez faim le matin.`;
}

function lunchPlan(goal, habits, foods, needles, protein, starch) {
  const usual = habits.lunch;
  const veg = vegChoice(needles);
  const portion =
    goal === "masse"
      ? "une portion généreuse"
      : goal === "perte" || goal === "obesite"
        ? "une portion mesurée, environ un poing à un poing et demi"
        : "une portion normale";
  if (usual && !isExcluded(usual, needles)) {
    return `À partir de « ${usual} » : ${portion} de ${starch}, ${protein}, et ${veg}. Si c’est un sandwich, ajoutez un fruit ou une crudité.`;
  }
  if (usual) {
    return `Votre déjeuner habituel contient un aliment que vous évitez. Version adaptée : ${starch}, ${protein}, et ${veg}.`;
  }
  return `${starch}, ${protein}, et ${veg}.`;
}

function snackPlan(goal, habits, foods, needles) {
  const usual = habits.snacks;
  const fruit = fruitChoice(needles);
  const dairy = dairyOrAlt(needles);
  if (/^(rien|aucun|non|pas de)/i.test(usual.trim())) {
    return goal === "masse"
      ? `Vous grignotez peu. En prise de masse, ajoutez une collation simple : ${fruit} et ${dairy}, ou un morceau de pain avec ${proteinChoice(foods, needles, foods.has("vegetarien"))}.`
      : `Vous avez indiqué peu ou pas de grignotage. Gardez ce rythme. Si une faim arrive, ${fruit} ou ${dairy} suffit.`;
  }
  if (foods.has("viennoiserie") || foods.has("chocolat") || foods.has("sodas")) {
    if (goal === "masse") {
      return `Votre collation habituelle peut rester, avec en plus ${dairy} ou ${fruit} pour que ce soit plus rassasiant.`;
    }
    return `À la place d’une partie des biscuits, du chocolat ou du soda : ${fruit} et ${dairy}. Vous pouvez garder un petit plaisir sucré, en portion plus petite.`;
  }
  if (usual) {
    return `Votre collation « ${usual} » peut rester, en portion simple. Si elle est très sucrée, accompagnez-la ${fruit.startsWith("un ") || fruit.startsWith("une ") ? `d’${fruit}` : `de ${fruit}`} ou ${dairy.startsWith("un ") || dairy.startsWith("une ") ? `d’${dairy}` : `de ${dairy}`}.`;
  }
  return goal === "masse" ? `${fruit} et ${dairy}, ou un sandwich simple.` : `Si besoin : ${fruit} ou ${dairy}.`;
}

function dinnerPlan(goal, habits, foods, needles, protein, starch) {
  const usual = habits.dinner;
  const veg = vegChoice(needles);
  if (usual && !isExcluded(usual, needles)) {
    if (foods.has("fastfood") && (goal === "perte" || goal === "obesite")) {
      return `Si le soir ressemble à « ${usual} », gardez ce plat de temps en temps, avec ${veg} à côté et une boisson sans sucre. Les autres soirs : ${protein}, ${veg}, et ${starch} selon la faim.`;
    }
    if (goal === "masse") {
      return `Votre dîner « ${usual} » reste la base. Ajoutez ${protein} si le plat en manque, et une portion de ${starch} pour récupérer.`;
    }
    return `On s’inspire de « ${usual} » : ${protein}, ${veg}, et ${starch} selon la faim. Un plat plaisir reste possible, sans en faire tous les soirs.`;
  }
  if (usual) {
    return `Votre dîner habituel contient un aliment évité. Version adaptée : ${protein}, ${veg}, et ${starch} selon la faim.`;
  }
  return `${protein}, ${veg}, et ${starch} selon la faim.`;
}

function practicalTips(goal, needles, protein) {
  const drink = firstAllowed(["eau", "eau pétillante", "thé ou infusion non sucrée"], needles, "une boisson sans sucre");
  const tips = [
    `Hydratation : gardez ${drink} à portée de main dans la journée, surtout si vous aviez l’habitude des sodas ou des jus.`,
    `Ancrez chaque repas autour d’une protéine simple que vous aimez, par exemple ${protein}, selon vos goûts et vos exclusions.`,
    "Évitez les restrictions extrêmes. Un plan trop strict tient rarement plus de quelques jours. Mieux vaut des ajustements que vous pouvez répéter.",
  ];
  if (goal === "obesite") {
    tips.push("En cas de surpoids ou d’obésité, avancez doucement, et demandez un avis médical avant un changement important d’alimentation ou d’activité.");
  }
  if (goal === "masse") {
    tips.push("Pour la prise de masse, la régularité compte plus qu’un repas parfait : trois vrais repas, plus une collation si vous avez du mal à monter les quantités.");
  }
  if (goal === "perte") {
    tips.push("Pour la perte de poids, pesez-vous au plus une fois par semaine, et jugez surtout l’énergie, la faim et la facilité à tenir le plan.");
  }
  return tips;
}

export function generateMealPlan(input) {
  const goal = cleanMealGoal(input.goal) || "maintien";
  const habits = {
    breakfast: clip(input.breakfast, 280),
    lunch: clip(input.lunch, 280),
    snacks: clip(input.snacks, 280),
    dinner: clip(input.dinner, 280),
  };
  const tags = cleanTags(input.tags);
  const exclusionsRaw = clip(input.exclusions, 240);
  const exclusions = parseExclusions(exclusionsRaw);
  const needles = exclusionNeedles(exclusions);
  const blob = `${habits.breakfast} ${habits.lunch} ${habits.snacks} ${habits.dinner} ${tags.join(" ")}`;
  const foods = detectFoods(blob, tags);
  const vegetarian = foods.has("vegetarien") || tags.includes("vegetarien");
  const protein = proteinChoice(foods, needles, vegetarian);
  const starch = starchChoice(foods, needles);
  const foundAnyMeal = Boolean(habits.breakfast || habits.lunch || habits.snacks || habits.dinner || tags.length);

  const day = {
    breakfast: breakfastPlan(goal, habits, foods, needles, protein),
    lunch: lunchPlan(goal, habits, foods, needles, protein, starch),
    snack: snackPlan(goal, habits, foods, needles),
    dinner: dinnerPlan(goal, habits, foods, needles, protein, starch),
  };

  for (const key of Object.keys(day)) {
    if (isExcluded(day[key], needles)) {
      day[key] = `Repas adapté à vos exclusions : ${protein}, ${vegChoice(needles)}, et ${starch} selon votre objectif.`;
    }
    day[key] = capitalize(day[key]);
  }

  return {
    goal,
    goal_label: GOALS[goal],
    keep: keepPoints(foods, habits, foundAnyMeal),
    adjustments: adjustments(goal, foods, habits, needles, protein),
    day,
    tips: practicalTips(goal, needles, protein),
    usual: [
      usualLine("Petit-déjeuner", habits.breakfast),
      usualLine("Déjeuner", habits.lunch),
      usualLine("Collations", habits.snacks),
      usualLine("Dîner", habits.dinner),
    ].filter(Boolean),
    exclusions: exclusionsRaw,
    disclaimer:
      "Ces idées sont un accompagnement général de bien-être et de nutrition. Elles ne remplacent pas un médecin ou un diététicien, surtout en cas de maladie, de grossesse, de trouble alimentaire, d’obésité ou de traitement en cours.",
  };
}

export function habitsFromBody(body) {
  const breakfast = clip(body.breakfast, 280);
  const lunch = clip(body.lunch, 280);
  const snacks = clip(body.snacks, 280);
  const dinner = clip(body.dinner, 280);
  const tags = cleanTags(body.tags);
  const exclusions = clip(body.exclusions, 240);
  const goal = cleanMealGoal(body.goal);
  if (!goal) return null;
  if (!breakfast && !lunch && !snacks && !dinner && !tags.length) return null;
  return { goal, breakfast, lunch, snacks, dinner, tags, exclusions };
}
