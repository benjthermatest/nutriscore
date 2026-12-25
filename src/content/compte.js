export const accountPages = [
  {
    slug: "compte",
    title: "Compte",
    section: "Espace personnel",
    description: "Inscription et connexion à l’espace personnel NutriSport.",
    body: `
      <p class="kicker">Espace personnel</p>
      <h1>Votre espace, si vous le souhaitez</h1>
      <p>Les pages gratuites restent ouvertes sans compte. Un compte ouvre l’espace personnel : orientation yoga et bien-être, puis, avec l’accès complet, le coaching nutrition, sport et le suivi. Le mot de passe est haché. Il n’est jamais affiché.</p>
      <p class="offer-line">Accès à vie • Aucun abonnement</p>
      <p><a href="/acces.html">Voir l’offre</a></p>
      <div class="grid cols-2">
        <section class="tool">
          <h2>Créer un compte</h2>
          <form id="register-form" class="form-grid">
            <label>E-mail
              <input name="email" type="email" autocomplete="email" required>
            </label>
            <label>Mot de passe
              <input name="password" type="password" autocomplete="new-password" minlength="10" required>
            </label>
            <p class="sources">10 caractères minimum.</p>
            <button class="btn btn-primary" type="submit">S’inscrire</button>
          </form>
          <p id="register-message" role="status"></p>
        </section>
        <section class="tool">
          <h2>Se connecter</h2>
          <form id="login-form" class="form-grid">
            <label>E-mail
              <input name="email" type="email" autocomplete="email" required>
            </label>
            <label>Mot de passe
              <input name="password" type="password" autocomplete="current-password" required>
            </label>
            <button class="btn btn-primary" type="submit">Se connecter</button>
          </form>
          <p id="login-message" role="status"></p>
        </section>
      </div>
    `,
  },
  {
    slug: "espace",
    title: "Mon espace",
    section: "Espace personnel",
    description: "Profil, orientation yoga, assistance bien-être, tableau de bord, suivi du poids, des séances, de la douleur, de la mobilité, du sommeil et des bilans sportifs.",
    body: `
      <p class="kicker">Espace personnel</p>
      <h1>Mon espace</h1>
      <div class="callout"><strong>Rappel médical.</strong> Les orientations et, avec l’accès complet, le tableau de bord restent informatifs. Ils ne remplacent pas un médecin, surtout en cas d’obésité, de maladie, de grossesse, de trouble alimentaire, de douleur aiguë ou d’objectif de poids important.</div>
      <div id="espace-root">
        <p>Chargement de votre espace…</p>
      </div>
    `,
  },
];
