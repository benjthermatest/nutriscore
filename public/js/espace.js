const flash = document.getElementById("espace-flash");
const authPanel = document.getElementById("auth-panel");
const memberPanel = document.getElementById("member-panel");

function money(cents) {
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(cents / 100);
}

function show(message, isError = false) {
  window.ClairBudget.showFlash(flash, message, isError);
}

async function load() {
  const me = await window.ClairBudget.api("/api/me");
  if (!me.user) {
    authPanel.hidden = false;
    memberPanel.hidden = true;
    return;
  }
  authPanel.hidden = true;
  memberPanel.hidden = false;
  document.getElementById("hello").textContent = `Connecté avec ${me.user.email}.`;
  document.getElementById("country").value = me.user.country || "";
  document.getElementById("situation").value = me.user.situation || "";
  document.getElementById("goal").value = me.user.goal || "";
  await loadTopics();
  if (me.user.lifetimeAccess) {
    document.getElementById("locked-dash").hidden = true;
    document.getElementById("dashboard").hidden = false;
    await loadDashboard();
  } else {
    document.getElementById("locked-dash").hidden = false;
    document.getElementById("dashboard").hidden = true;
  }
  const params = new URLSearchParams(location.search);
  if (params.get("suite") === "offre") {
    show("Compte prêt. Vous pouvez maintenant ouvrir l’offre.");
  }
  if (params.get("acces") === "ok") {
    show("Votre accès complet est actif. Les guides et le tableau de bord sont débloqués.");
  }
}

async function loadTopics() {
  const data = await window.ClairBudget.api("/api/assistant/topics");
  const box = document.getElementById("topic-buttons");
  box.innerHTML = "";
  for (const topic of data.topics) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-ghost";
    button.textContent = topic.title;
    button.addEventListener("click", () => ask(topic.id, topic.title));
    box.appendChild(button);
  }
}

async function ask(topic, question) {
  try {
    const data = await window.ClairBudget.api("/api/assistant", {
      method: "POST",
      body: JSON.stringify({ topic, question: question || document.getElementById("question").value }),
    });
    const answer = data.answer;
    const box = document.getElementById("assistant-answer");
    box.hidden = false;
    box.innerHTML = "";
    const title = document.createElement("h3");
    title.textContent = answer.title;
    const intro = document.createElement("p");
    intro.textContent = answer.intro;
    const list = document.createElement("ol");
    list.className = "steps";
    for (const step of answer.steps || []) {
      const item = document.createElement("li");
      item.textContent = step;
      list.appendChild(item);
    }
    box.append(title, intro, list);
    const actions = document.createElement("div");
    actions.className = "actions";
    for (const link of answer.links || []) {
      const a = document.createElement("a");
      a.className = "btn btn-ghost";
      a.href = link.href;
      a.textContent = link.label;
      actions.appendChild(a);
    }
    box.appendChild(actions);
    if (answer.note) {
      const note = document.createElement("p");
      note.className = "help";
      note.textContent = answer.note;
      box.appendChild(note);
    }
  } catch (error) {
    show(error.message, true);
  }
}

async function loadDashboard() {
  const monthInput = document.getElementById("budget-month");
  if (!monthInput.value) monthInput.value = new Date().toISOString().slice(0, 7);
  const data = await window.ClairBudget.api(`/api/dashboard?month=${encodeURIComponent(monthInput.value)}`);
  const budgetTable = document.getElementById("budget-table");
  budgetTable.innerHTML = "<tr><th>Catégorie</th><th>Libellé</th><th>Montant</th><th></th></tr>";
  let total = 0;
  for (const line of data.lines) {
    total += line.amount_cents;
    const row = document.createElement("tr");
    row.innerHTML = `<td></td><td></td><td></td><td><button type="button" class="btn btn-ghost">Retirer</button></td>`;
    row.children[0].textContent = line.category;
    row.children[1].textContent = line.label;
    row.children[2].textContent = money(line.amount_cents);
    row.children[0].dataset.label = "Catégorie";
    row.children[1].dataset.label = "Libellé";
    row.children[2].dataset.label = "Montant";
    row.querySelector("button").addEventListener("click", async () => {
      await window.ClairBudget.api(`/api/dashboard/budget/${line.id}`, { method: "DELETE" });
      await loadDashboard();
    });
    budgetTable.appendChild(row);
  }
  document.getElementById("budget-total").textContent = money(total);

  const subTable = document.getElementById("sub-table");
  subTable.innerHTML = "<tr><th>Nom</th><th>Montant</th><th>Période</th><th></th></tr>";
  let annual = 0;
  for (const sub of data.subscriptions) {
    annual += sub.period === "annuel" ? sub.amount_cents : sub.amount_cents * 12;
    const row = document.createElement("tr");
    row.innerHTML = `<td></td><td></td><td></td><td><button type="button" class="btn btn-ghost">Retirer</button></td>`;
    row.children[0].textContent = sub.name;
    row.children[1].textContent = money(sub.amount_cents);
    row.children[2].textContent = sub.period;
    row.children[0].dataset.label = "Nom";
    row.children[1].dataset.label = "Montant";
    row.children[2].dataset.label = "Période";
    row.querySelector("button").addEventListener("click", async () => {
      await window.ClairBudget.api(`/api/dashboard/subscriptions/${sub.id}`, { method: "DELETE" });
      await loadDashboard();
    });
    subTable.appendChild(row);
  }
  document.getElementById("subs-annual").textContent = money(annual);

  const goalList = document.getElementById("goal-list");
  goalList.innerHTML = "";
  for (const goal of data.goals) {
    const pct = goal.target_cents > 0 ? Math.min(100, Math.round((goal.current_cents / goal.target_cents) * 100)) : 0;
    const card = document.createElement("div");
    card.style.marginTop = "12px";
    const title = document.createElement("p");
    const labels = { securite: "Sécurité", retraite: "Retraite", sante: "Santé", deces: "Décès / prévoyance", autre: "Autre" };
    title.textContent = `${labels[goal.category] || "Épargne"} · ${goal.name} — ${money(goal.current_cents)} / ${money(goal.target_cents)}`;
    const bar = document.createElement("div");
    bar.className = "progress";
    const fill = document.createElement("span");
    fill.style.width = `${pct}%`;
    bar.appendChild(fill);
    const update = document.createElement("input");
    update.inputMode = "decimal";
    update.value = String(goal.current_cents / 100);
    update.setAttribute("aria-label", `Montant actuel pour ${goal.name}`);
    const save = document.createElement("button");
    save.type = "button";
    save.className = "btn btn-ghost";
    save.textContent = "Mettre à jour";
    save.addEventListener("click", async () => {
      await window.ClairBudget.api(`/api/dashboard/goals/${goal.id}`, {
        method: "PUT",
        body: JSON.stringify({ current: update.value }),
      });
      await loadDashboard();
    });
    card.append(title, bar, update, save);
    goalList.appendChild(card);
  }

  const checks = document.getElementById("saved-checks");
  checks.innerHTML = "";
  const done = data.checks.filter((item) => item.checked);
  if (!done.length) {
    checks.innerHTML = "<li>Aucune case cochée pour le moment.</li>";
  } else {
    for (const item of done) {
      const li = document.createElement("li");
      li.textContent = `${item.country} — ${item.item_key}`;
      checks.appendChild(li);
    }
  }
}

document.getElementById("register-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    await window.ClairBudget.api("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({
        email: document.getElementById("reg-email").value,
        password: document.getElementById("reg-password").value,
      }),
    });
    show("Compte créé. Complétez votre profil pour activer l’assistant.");
    await load();
  } catch (error) {
    show(error.message, true);
  }
});

document.getElementById("login-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    await window.ClairBudget.api("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email: document.getElementById("login-email").value,
        password: document.getElementById("login-password").value,
      }),
    });
    show("Connexion réussie.");
    await load();
  } catch (error) {
    show(error.message, true);
  }
});

document.getElementById("profile-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    await window.ClairBudget.api("/api/profile", {
      method: "PUT",
      body: JSON.stringify({
        country: document.getElementById("country").value,
        situation: document.getElementById("situation").value,
        goal: document.getElementById("goal").value,
      }),
    });
    show("Profil enregistré.");
  } catch (error) {
    show(error.message, true);
  }
});

document.getElementById("logout-btn").addEventListener("click", async () => {
  await window.ClairBudget.api("/api/auth/logout", { method: "POST", body: "{}" });
  location.reload();
});

document.getElementById("ask-btn").addEventListener("click", () => ask("", document.getElementById("question").value));

document.getElementById("budget-month").addEventListener("change", () => loadDashboard().catch((error) => show(error.message, true)));

document.getElementById("budget-add").addEventListener("click", async () => {
  try {
    await window.ClairBudget.api("/api/dashboard/budget", {
      method: "POST",
      body: JSON.stringify({
        month: document.getElementById("budget-month").value,
        category: document.getElementById("budget-category").value,
        label: document.getElementById("budget-label").value,
        amount: document.getElementById("budget-amount").value,
      }),
    });
    await loadDashboard();
  } catch (error) {
    show(error.message, true);
  }
});

document.getElementById("sub-add").addEventListener("click", async () => {
  try {
    await window.ClairBudget.api("/api/dashboard/subscriptions", {
      method: "POST",
      body: JSON.stringify({
        name: document.getElementById("sub-name").value,
        amount: document.getElementById("sub-amount").value,
        period: document.getElementById("sub-period").value,
      }),
    });
    await loadDashboard();
  } catch (error) {
    show(error.message, true);
  }
});

document.getElementById("goal-presets")?.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  document.getElementById("goal-category").value = button.dataset.category;
  document.getElementById("goal-name").value = button.dataset.name;
  document.getElementById("goal-target").focus();
});

document.getElementById("goal-add").addEventListener("click", async () => {
  try {
    await window.ClairBudget.api("/api/dashboard/goals", {
      method: "POST",
      body: JSON.stringify({
        name: document.getElementById("goal-name").value,
        category: document.getElementById("goal-category").value,
        target: document.getElementById("goal-target").value,
        current: document.getElementById("goal-current").value,
      }),
    });
    await loadDashboard();
  } catch (error) {
    show(error.message, true);
  }
});

load().catch((error) => show(error.message, true));
