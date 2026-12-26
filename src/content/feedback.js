export const feedbackPages = [
  {
    slug: "boite-a-idees",
    title: "Boîte à idées & avis",
    section: "Site",
    description: "Partager un avis, une idée d’amélioration ou un retour sur NutriSport. Les messages aident à faire évoluer le site.",
    body: `
      <p class="kicker">Votre avis compte</p>
      <h1>Boîte à idées & avis</h1>
      <p class="lead">Dites-nous ce qui vous a plu, ce qui vous a moins plu, ou une idée pour la suite. Les messages restent lisibles ici, pour que l’équipe puisse les lire directement.</p>
      <form id="feedback-form" class="form-grid feedback-form">
        <label>Ce que vous avez aimé
          <textarea name="liked" rows="3" maxlength="500" placeholder="Facultatif"></textarea>
        </label>
        <label>Ce que vous n’avez pas aimé
          <textarea name="disliked" rows="4" maxlength="2000" placeholder="Facultatif"></textarea>
        </label>
        <label>Vos idées pour améliorer le site
          <textarea name="improvement_ideas" rows="4" maxlength="2000" placeholder="Nouvelles rubriques, sujets manquants, conseils ou fonctionnalités que vous aimeriez voir..."></textarea>
        </label>
        <label>Avez-vous eu l’impression d’en avoir pour votre argent ?
          <select name="value_for_money">
            <option value="">Facultatif</option>
            <option value="oui_totalement">Oui, totalement</option>
            <option value="plutot_oui">Plutôt oui</option>
            <option value="moyennement">Moyennement</option>
            <option value="visiteur_gratuit">Visiteur gratuit / pas encore acheté</option>
          </select>
        </label>
        <label>Prénom ou pseudo
          <input name="pseudo" type="text" maxlength="40" autocomplete="nickname" placeholder="Facultatif">
        </label>
        <button class="btn btn-primary" type="submit">Envoyer mon message</button>
      </form>
      <p id="feedback-status" class="ad-status" role="status"></p>
      <section class="section" id="avis-recus">
        <h2>Messages reçus</h2>
        <p class="muted">Les derniers avis et idées, du plus récent au plus ancien.</p>
        <div id="feedback-list" class="feedback-list" aria-live="polite">
          <p class="muted">Chargement des messages…</p>
        </div>
      </section>
    `,
  },
];
