const formHost = document.getElementById("feedback-page-form");
const list = document.getElementById("feedback-list");
const empty = document.getElementById("feedback-empty");

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short" }).format(date);
}

function addField(parent, className, label, text) {
  if (!text) return;
  const node = document.createElement("p");
  node.className = className;
  const title = document.createElement("strong");
  title.textContent = label;
  node.append(title, document.createTextNode(` ${text}`));
  parent.append(node);
}

function renderEntries(entries) {
  list.replaceChildren();
  if (!entries.length) {
    empty.hidden = false;
    empty.textContent = "Aucun avis pour le moment. Le premier message peut être le vôtre.";
    return;
  }
  empty.hidden = true;
  for (const entry of entries) {
    const card = document.createElement("article");
    card.className = "feedback-entry";
    const meta = document.createElement("p");
    meta.className = "feedback-meta";
    const who = entry.pseudo || "Visiteur";
    meta.textContent = `${who} · ${formatDate(entry.created_at)}`;
    card.append(meta);
    addField(card, "feedback-liked", "Ce que vous avez aimé :", entry.liked);
    addField(card, "feedback-disliked", "Ce que vous n’avez pas aimé :", entry.disliked);
    addField(card, "feedback-idea", "Vos idées pour améliorer le site :", entry.improvement_ideas);
    addField(card, "feedback-idea", "Avis précédent :", entry.disliked_or_idea);
    addField(card, "feedback-value", "Rapport qualité-prix :", entry.value_for_money);
    list.append(card);
  }
}

async function loadEntries() {
  try {
    const data = await window.ClairBudget.api("/api/feedback");
    renderEntries(Array.isArray(data.entries) ? data.entries : []);
  } catch (error) {
    empty.hidden = false;
    empty.textContent = error.message;
  }
}

if (formHost) {
  formHost.innerHTML = window.ClairBudget.feedbackFormMarkup("page");
  const form = formHost.querySelector("[data-feedback-form]");
  const pageLink = form?.querySelector('a[href="/boite-a-idees"]');
  if (pageLink) pageLink.hidden = true;
  window.ClairBudget.bindFeedbackForm(form);
  form?.addEventListener("feedback:sent", () => {
    loadEntries();
  });
}

loadEntries();
