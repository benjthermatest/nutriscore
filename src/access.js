function payMessage(text) {
  document.querySelectorAll(".pay-message").forEach((node) => {
    node.textContent = text;
  });
}

async function startCheckout() {
  payMessage("Préparation du paiement…");
  const me = await fetch("/api/me", { credentials: "same-origin" });
  if (!me.ok) {
    window.location.href = "/compte.html";
    return;
  }
  const response = await fetch("/api/checkout", {
    method: "POST",
    credentials: "same-origin",
    headers: { "content-type": "application/json" },
    body: "{}",
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.url) {
    payMessage(data.error || "Le paiement n’a pas pu démarrer.");
    return;
  }
  window.location.href = data.url;
}

document.querySelectorAll(".pay-btn").forEach((button) => {
  button.addEventListener("click", () => {
    startCheckout().catch(() => payMessage("Le paiement n’a pas pu démarrer."));
  });
});

const paidRoot = document.querySelector("[data-paid-slug]");
if (paidRoot) {
  const slug = paidRoot.getAttribute("data-paid-slug");
  fetch("/api/me", { credentials: "same-origin" })
    .then((response) => (response.ok ? response.json() : null))
    .then(async (me) => {
      if (!me?.has_paid) return;
      if (slug === "espace") {
        paidRoot.innerHTML = `<p class="kicker">Espace coach personnel</p><h1>Mon espace</h1><div id="espace-root"><p>Chargement de votre espace…</p></div>`;
        document.dispatchEvent(new Event("nutrisport:content"));
        return;
      }
      const response = await fetch(`/api/content?slug=${encodeURIComponent(slug)}`, { credentials: "same-origin" });
      if (!response.ok) return;
      const data = await response.json();
      paidRoot.innerHTML = data.html;
      document.dispatchEvent(new Event("nutrisport:content"));
    })
    .catch(() => {});
}

const status = document.querySelector("#payment-status");
if (status) {
  const sessionId = new URLSearchParams(window.location.search).get("session_id");
  if (!sessionId) {
    status.textContent = "Aucune session de paiement n’a été fournie.";
  } else {
    fetch(`/api/checkout/confirm?session_id=${encodeURIComponent(sessionId)}`, { credentials: "same-origin" })
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        status.textContent = response.ok
          ? "Paiement confirmé. L’accès complet est ouvert sur votre compte."
          : data.error || "Le paiement n’a pas encore pu être confirmé.";
      })
      .catch(() => {
        status.textContent = "Le paiement n’a pas encore pu être confirmé.";
      });
  }
}
