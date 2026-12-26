const GOALS = [
  ["perte", "Perte de poids / sèche"],
  ["masse", "Prise de masse"],
  ["maintien", "Maintien / mieux manger"],
  ["obesite", "Accompagnement surpoids / obésité"],
];

const TAGS = [
  ["pain", "Pain/tartines"],
  ["pates", "Pâtes/riz"],
  ["pdt", "Pommes de terre"],
  ["volaille", "Poulet/dinde"],
  ["oeufs", "Œufs"],
  ["poisson", "Poisson"],
  ["viande", "Viande rouge"],
  ["laitage", "Fromage/yaourt"],
  ["legumes", "Légumes"],
  ["fruits", "Fruits"],
  ["viennoiserie", "Viennoiseries/biscuits"],
  ["sodas", "Sodas/jus"],
  ["fastfood", "Fast-food/frites"],
  ["prepares", "Plats préparés"],
  ["vegetarien", "Végétarien"],
];

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function profileGoalToMealGoal(goal) {
  if (goal === "perte" || goal === "seche") return "perte";
  if (goal === "masse") return "masse";
  if (goal === "reprise") return "obesite";
  return "maintien";
}

function selectedGoal(saved, profile) {
  return saved?.habits?.goal || saved?.suggested_goal || profileGoalToMealGoal(profile?.goal);
}

export function mealHabitsView(saved = {}, profile = {}) {
  const habits = saved.habits || {};
  const goal = selectedGoal(saved, profile);
  const tags = new Set(habits.tags || []);
  return `
    <section class="tool meal-habits" id="regime-habitudes">
      <p class="kicker">Selon vos habitudes</p>
      <h2>Mon régime sur mesure selon ce que je mange déjà</h2>
      <p>Dites-nous simplement ce que vous mangez d’habitude. On vous propose ensuite des ajustements concrets, construits autour de vos goûts, sans vous demander de tout changer d’un coup.</p>
      <div class="notice">Rappel : ces idées sont un accompagnement général de bien-être et de nutrition. Elles ne remplacent pas un médecin ou un diététicien en cas de maladie, de grossesse, de trouble alimentaire ou d’objectif de santé particulier.</div>
      <form id="meal-habits-form" class="form-grid">
        <label>Objectif
          <select name="goal">${GOALS.map(([value, label]) => `<option value="${value}" ${value === goal ? "selected" : ""}>${label}</option>`).join("")}</select>
        </label>
        <p class="sources meal-span">L’objectif est prérempli à partir de votre profil, et vous pouvez le modifier.</p>
        <label class="meal-span">Petit-déjeuner habituel
          <textarea name="breakfast" rows="2" maxlength="280" placeholder="Ex. café, tartines beurre-confiture, jus d’orange">${escapeHtml(habits.breakfast || "")}</textarea>
        </label>
        <label class="meal-span">Déjeuner habituel
          <textarea name="lunch" rows="2" maxlength="280" placeholder="Ex. pâtes bolognaise, sandwich jambon-fromage, frites...">${escapeHtml(habits.lunch || "")}</textarea>
        </label>
        <label class="meal-span">Collations / grignotages habituels
          <textarea name="snacks" rows="2" maxlength="280" placeholder="Ex. biscuits, chocolat, soda, rien...">${escapeHtml(habits.snacks || "")}</textarea>
        </label>
        <label class="meal-span">Dîner habituel
          <textarea name="dinner" rows="2" maxlength="280" placeholder="Ex. poulet riz, pizza, soupe, omelette...">${escapeHtml(habits.dinner || "")}</textarea>
        </label>
        <fieldset class="meal-span food-tags">
          <legend>Aliments fréquents, si vous préférez cliquer plutôt qu’écrire</legend>
          <div class="food-tag-list">
            ${TAGS.map(([id, label]) => `
              <button class="food-tag" type="button" data-food-tag="${id}" aria-pressed="${tags.has(id) ? "true" : "false"}">${label}</button>
            `).join("")}
          </div>
        </fieldset>
        <label class="meal-span">Aliments que je n’aime pas ou que j’évite
          <input name="exclusions" maxlength="240" value="${escapeHtml(habits.exclusions || "")}" placeholder="Ex. poisson, brocoli, lactose">
        </label>
        <button class="btn btn-primary" type="submit">Proposer mon régime sur mesure</button>
        <p id="meal-habits-message" role="status"></p>
      </form>
      <div id="meal-habits-result">${saved.plan ? mealPlanHtml(saved.plan) : ""}</div>
    </section>`;
}

export function mealPlanHtml(plan) {
  if (!plan) return "";
  return `
    <div class="meal-plan">
      <h3>Votre proposition, objectif : ${escapeHtml(plan.goal_label || "")}</h3>
      <h4>Ce qu’on garde de vos habitudes</h4>
      <ul>${(plan.keep || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      <h4>Les ajustements simples à faire</h4>
      <ul>${(plan.adjustments || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      <h4>Votre journée type adaptée à vos goûts</h4>
      <ul class="meal-day">
        <li><strong>Petit-déjeuner.</strong> ${escapeHtml(plan.day?.breakfast || "")}</li>
        <li><strong>Déjeuner.</strong> ${escapeHtml(plan.day?.lunch || "")}</li>
        <li><strong>Collation si besoin.</strong> ${escapeHtml(plan.day?.snack || "")}</li>
        <li><strong>Dîner.</strong> ${escapeHtml(plan.day?.dinner || "")}</li>
      </ul>
      <h4>Conseils pratiques pour tenir sur la durée</h4>
      <ul>${(plan.tips || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      <p class="sources">${escapeHtml(plan.disclaimer || "")}</p>
    </div>`;
}

export function bindMealHabits(api) {
  const form = document.querySelector("#meal-habits-form");
  if (!form || form.dataset.bound) return;
  form.dataset.bound = "1";
  form.querySelectorAll("[data-food-tag]").forEach((button) => {
    button.addEventListener("click", () => {
      const pressed = button.getAttribute("aria-pressed") === "true";
      button.setAttribute("aria-pressed", pressed ? "false" : "true");
    });
  });
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const message = document.querySelector("#meal-habits-message");
    const result = document.querySelector("#meal-habits-result");
    const data = new FormData(form);
    const tags = [...form.querySelectorAll("[data-food-tag][aria-pressed='true']")].map((button) => button.dataset.foodTag);
    message.textContent = "Préparation de votre proposition…";
    try {
      const payload = await api("/api/meal-habits", {
        method: "POST",
        body: JSON.stringify({
          goal: data.get("goal"),
          breakfast: data.get("breakfast"),
          lunch: data.get("lunch"),
          snacks: data.get("snacks"),
          dinner: data.get("dinner"),
          exclusions: data.get("exclusions"),
          tags,
        }),
      });
      message.textContent = "Votre régime sur mesure est enregistré. Vous le retrouverez en revenant dans votre espace.";
      result.innerHTML = mealPlanHtml(payload.plan);
      result.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (error) {
      message.textContent = error.message;
    }
  });
}
