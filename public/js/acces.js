const flash = document.getElementById("offer-flash");
const button = document.getElementById("buy-btn");

async function refresh() {
  const me = await window.ClairBudget.api("/api/me");
  if (me.user?.lifetimeAccess) {
    button.textContent = "Accès déjà débloqué";
    button.disabled = true;
    window.ClairBudget.showFlash(flash, "Votre accès complet est actif. Vous pouvez ouvrir les guides depuis votre espace.");
  }
  const params = new URLSearchParams(location.search);
  if (params.get("paiement") === "annule") {
    window.ClairBudget.showFlash(flash, "Le paiement a été annulé. Vous pouvez réessayer quand vous le souhaitez.", true);
  }
  if (params.get("paiement") === "ok" && params.get("session_id")) {
    if (!me.user) {
      window.ClairBudget.showFlash(flash, "Connectez-vous pour activer l’accès lié à ce paiement.", true);
      return;
    }
    let lastError = null;
    for (let attempt = 0; attempt < 5; attempt += 1) {
      try {
        await window.ClairBudget.api("/api/checkout/confirm", {
          method: "POST",
          body: JSON.stringify({ sessionId: params.get("session_id") }),
        });
        window.ClairBudget.showFlash(flash, "Paiement confirmé. Votre accès à vie est actif.");
        button.disabled = true;
        button.textContent = "Accès déjà débloqué";
        return;
      } catch (error) {
        lastError = error;
        await new Promise((resolve) => setTimeout(resolve, 800));
      }
    }
    window.ClairBudget.showFlash(flash, lastError?.message || "Le paiement n’a pas pu être confirmé.", true);
  }
}

button.addEventListener("click", async () => {
  try {
    const me = await window.ClairBudget.api("/api/me");
    if (!me.user) {
      location.href = "/espace.html?suite=offre";
      return;
    }
    const result = await window.ClairBudget.api("/api/checkout", { method: "POST", body: "{}" });
    location.href = result.url;
  } catch (error) {
    window.ClairBudget.showFlash(flash, error.message, true);
  }
});

refresh().catch((error) => window.ClairBudget.showFlash(flash, error.message, true));
