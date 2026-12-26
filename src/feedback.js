const VALUE_LABELS = {
  oui_totalement: "Oui, totalement",
  plutot_oui: "Plutôt oui",
  moyennement: "Moyennement",
  visiteur_gratuit: "Visiteur gratuit / pas encore acheté",
};

function fieldValue(form, name) {
  const field = form.elements.namedItem(name);
  return field && "value" in field ? String(field.value) : "";
}

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function appendText(parent, tag, text, className) {
  if (!text) return;
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.textContent = text;
  parent.append(node);
}

function renderFeedbackList(root, items) {
  root.replaceChildren();
  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.textContent = "Aucun message pour le moment. Le premier avis peut être le vôtre.";
    root.append(empty);
    return;
  }
  for (const item of items) {
    const card = document.createElement("article");
    card.className = "card feedback-item";
    const meta = document.createElement("p");
    meta.className = "feedback-meta";
    const who = item.pseudo?.trim() || "Visiteur";
    const when = formatDate(item.created_at);
    meta.textContent = when ? `${who} · ${when}` : who;
    card.append(meta);
    if (item.page_path) appendText(card, "p", `Page : ${item.page_path}`, "muted");
    if (item.liked) {
      appendText(card, "h3", "Ce que vous avez aimé");
      appendText(card, "p", item.liked);
    }
    const disliked = item.disliked || item.disliked_or_idea;
    if (disliked) {
      appendText(card, "h3", "Ce que vous n’avez pas aimé");
      appendText(card, "p", disliked);
    }
    if (item.improvement_ideas) {
      appendText(card, "h3", "Vos idées pour améliorer le site");
      appendText(card, "p", item.improvement_ideas);
    }
    if (item.value_for_money && VALUE_LABELS[item.value_for_money]) {
      appendText(card, "p", `Rapport qualité-prix : ${VALUE_LABELS[item.value_for_money]}`, "muted");
    }
    root.append(card);
  }
}

async function loadFeedbackList() {
  const root = document.querySelector("#feedback-list");
  if (!root) return;
  try {
    const response = await fetch("/api/feedback", { credentials: "same-origin" });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      root.replaceChildren();
      const error = document.createElement("p");
      error.className = "muted";
      error.textContent = payload.error || "Les messages n’ont pas pu être chargés.";
      root.append(error);
      return;
    }
    renderFeedbackList(root, Array.isArray(payload.items) ? payload.items : []);
  } catch {
    root.replaceChildren();
    const error = document.createElement("p");
    error.className = "muted";
    error.textContent = "Les messages n’ont pas pu être chargés.";
    root.append(error);
  }
}

async function submitFeedback(form, status) {
  status.textContent = "Envoi en cours…";
  try {
    const response = await fetch("/api/feedback", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        liked: fieldValue(form, "liked"),
        disliked: fieldValue(form, "disliked"),
        improvement_ideas: fieldValue(form, "improvement_ideas"),
        value_for_money: fieldValue(form, "value_for_money"),
        pseudo: fieldValue(form, "pseudo"),
        page_path: window.location.pathname || "/",
      }),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      status.textContent = payload.error || "Le message n’a pas pu être enregistré.";
      return false;
    }
    form.reset();
    status.textContent = payload.message || "Merci, votre message a bien été enregistré.";
    status.scrollIntoView({ block: "nearest", behavior: "smooth" });
    await loadFeedbackList();
    return true;
  } catch {
    status.textContent = "Le message n’a pas pu être envoyé. Réessayez.";
    return false;
  }
}

function bindFeedbackForm(formSelector, statusSelector) {
  const form = document.querySelector(formSelector);
  const status = document.querySelector(statusSelector);
  if (!form || !status || form.dataset.bound) return;
  form.dataset.bound = "1";
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    await submitFeedback(form, status);
  });
}

function bindFeedbackModal() {
  const openers = document.querySelectorAll("[data-feedback-open]");
  const modal = document.querySelector("#feedback-modal");
  const closeBtn = document.querySelector("[data-feedback-close]");
  if (!modal || modal.dataset.bound) return;
  modal.dataset.bound = "1";

  const dialog = modal.querySelector(".feedback-dialog");
  let lastFocus = null;

  function openModal() {
    lastFocus = document.activeElement;
    const status = document.querySelector("#feedback-modal-status");
    if (status) status.textContent = "";
    modal.hidden = false;
    document.body.classList.add("feedback-open");
    const first = modal.querySelector("textarea, input, select, button");
    first?.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove("feedback-open");
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  openers.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      openModal();
    });
  });
  closeBtn?.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });
  dialog?.addEventListener("click", (event) => event.stopPropagation());
}

bindFeedbackModal();
bindFeedbackForm("#feedback-form", "#feedback-status");
bindFeedbackForm("#feedback-modal-form", "#feedback-modal-status");
loadFeedbackList();
