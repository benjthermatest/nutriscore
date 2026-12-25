export const publicitePages = [
  {
    slug: "publicite",
    title: "Publicité & Partenariats",
    section: "Site",
    description: "Proposer une publicité ou un partenariat sur la partie gratuite de NutriSport. Chaque demande est étudiée avant validation.",
    body: `
      <p class="kicker">Annonceurs</p>
      <h1>Publicité & Partenariats</h1>
      <p class="lead">Vous pouvez proposer une publicité ou un partenariat sur la partie gratuite de NutriSport. Les pages de l’accès complet restent sans publicité.</p>
      <p>Chaque demande est étudiée avant validation. L’envoi de ce formulaire ne publie rien et n’engage pas le site. Les informations transmises servent uniquement à examiner la proposition.</p>
      <form id="ad-form" class="form-grid ad-form">
        <label>Nom / Entreprise
          <input name="name" type="text" autocomplete="organization" maxlength="120" required>
        </label>
        <label>E-mail
          <input name="email" type="email" autocomplete="email" maxlength="180" required>
        </label>
        <label>Type de pub ou format souhaité
          <input name="format" type="text" maxlength="200" required>
        </label>
        <label>Budget indicatif
          <input name="budget" type="text" maxlength="80" required>
        </label>
        <label class="ad-message">Message
          <textarea name="message" rows="6" maxlength="4000" required></textarea>
        </label>
        <button class="btn btn-primary" type="submit">Envoyer la demande</button>
      </form>
      <p id="ad-status" class="ad-status" role="status"></p>
    `,
  },
];
