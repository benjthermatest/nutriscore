import { cite, fig, sources, goldenRules, safetyBlock } from "./helpers.js";

function move(id, name, text) {
  return `
    <article class="exercise" id="${id}">
      <h3>${name}</h3>
      <figure>
        <img src="/diagrams/${id}.svg" alt="Schéma de l’exercice ${name}, position de départ et position d’arrivée">
        <figcaption>Départ à gauche, arrivée à droite.</figcaption>
      </figure>
      <p>${text}</p>
      ${safetyBlock(id)}
    </article>`;
}

export const freePages = [
  {
    slug: "trois-reperes",
    title: "Trois repères peu connus",
    section: "Gratuit",
    description: "Trois explications sourcées : NEAT, protéines sur la journée, et absence de fonte localisée des graisses.",
    body: `
      <p class="kicker">Gratuit</p>
      <h1>Trois explications utiles que peu de gens connaissent</h1>
      <p>Ces trois points changent souvent la façon de manger et de bouger. Ils sont développés ici avec leurs sources. Les guides détaillés restent dans l’accès complet.</p>
      <article class="card">
        <h2>1. La dépense ne se résume pas à la séance</h2>
        <p>Le NEAT, ou thermogenèse d’activité hors exercice, est l’énergie dépensée pour tout ce qui n’est ni le sommeil, ni le repas, ni un exercice sportif : marcher, se lever, travailler debout, porter, même bouger sur sa chaise. ${cite("neat", "Levine, 2004")}</p>
        <p>Cette part varie beaucoup. Levine indique qu’elle peut représenter environ 15 % de la dépense quotidienne chez une personne très sédentaire, et 50 % ou plus chez une personne très active. ${cite("neat", "Levine, 2004")} Une revue de Donahoo, Levine et Melanson conclut que la dépense sur 24 heures varie surtout à cause de cette activité hors sport, plus qu’à cause du métabolisme de repos ou de l’exercice structuré. ${cite("neat-var", "Donahoo et al., 2004")}</p>
        <p>Une séance d’une heure ne décrit donc pas, à elle seule, la dépense de la journée. Marcher, prendre les escaliers et couper le temps assis comptent aussi. Santé publique France conseille de marcher un peu et de s’étirer au bout de 2 heures assis. ${cite("spf", "Santé publique France")}</p>
      </article>
      <article class="card">
        <h2>2. Les protéines de la journée passent avant les 30 minutes</h2>
        <p>L’idée d’une fenêtre stricte de 30 minutes après la séance est trop étroite. L’ISSN place en premier le total de protéines de la journée, de préférence réparti environ toutes les 3 heures. ${cite("issn-timing", "ISSN, 2017")}</p>
        <p>Pour la plupart des personnes qui s’entraînent, l’ISSN retient 1,4 à 2,0 g de protéines par kilo et par jour. ${cite("issn-prot", "ISSN, 2017")} L’effet anabolisant de l’exercice dure au moins 24 heures. ${cite("issn-prot", "ISSN, 2017")} Prendre des protéines après la séance reste utile, surtout dans les 2 heures, mais cela ne remplace pas le total de la journée. ${cite("issn-timing", "ISSN, 2017")}</p>
      </article>
      <article class="card">
        <h2>3. Un exercice ciblé ne fait pas fondre la graisse de cette zone</h2>
        <p>Faire des abdominaux ne suffit pas à réduire la graisse du ventre. Dans l’essai de Vispute et ses collègues, six semaines d’exercices abdominaux ont amélioré l’endurance musculaire, sans réduire significativement la graisse abdominale ni le tour de taille, par rapport au groupe témoin. ${cite("spot", "Vispute et al., 2011")}</p>
        <p>Une méta-analyse d’exercices d’un seul membre, comparé au membre opposé, n’a pas observé de réduction localisée de la graisse. ${cite("spot-meta", "Ramírez-Campillo et al., 2022")} Le renforcement du tronc reste utile pour la fonction. La baisse de masse grasse dépend surtout de l’équilibre énergétique tenu dans la durée. ${cite("issn-diet", "ISSN, 2017")}</p>
      </article>
      ${sources(`${cite("neat", "Levine, 2004")}, ${cite("neat-var", "Donahoo, Levine et Melanson, 2004")}, ${cite("issn-timing", "ISSN, 2017")}, ${cite("issn-prot", "ISSN, 2017")}, ${cite("spot", "Vispute et al., 2011")}, ${cite("spot-meta", "Ramírez-Campillo et al., 2022")}, ${cite("spf", "Santé publique France")}, ${cite("issn-diet", "ISSN, 2017")}.`)}
    `,
  },
  {
    slug: "apercu-exercices",
    title: "Aperçu des petits exercices",
    section: "Gratuit",
    description: "Quelques petits exercices faciles, en aperçu gratuit, avec schémas simples.",
    body: `
      <p class="kicker">Gratuit · aperçu</p>
      <h1>Quelques petits exercices pour commencer</h1>
      ${fig("/images/maison-salle.jpg", "Musculation maison : une personne fait un squat dans un salon, à côté d’un banc et d’haltères", "Trois mouvements suffisent pour un premier aperçu. La bibliothèque complète fait partie de l’accès à vie.")}
      <h2>Trois mouvements</h2>
      <p>Ces trois exercices se font sans matériel. Arrêtez en cas de douleur vive. En cas d’obésité, de maladie ou de reprise après une longue pause, demandez un avis médical.</p>
      ${goldenRules()}
      ${move("squat-chaise", "Se lever d’une chaise", "Asseyez-vous sur une chaise stable, pieds à plat. Penchez légèrement le buste, poussez dans les talons et levez-vous sans élan. Rasseyez-vous lentement. 2 à 3 séries de 6 à 10.")}
      ${move("pompe-mur", "Pompes contre le mur", "Mains sur le mur, un peu plus larges que les épaules. Corps aligné. Pliez les coudes pour approcher la poitrine du mur, puis poussez. 2 à 3 séries de 8 à 12.")}
      ${move("marche", "Marche", "10 à 20 minutes, à une allure où parler reste possible.")}
      <p>La page complète, avec micro-séances, élastiques, haltères et objets du quotidien, est incluse dans l’accès complet. <a href="/petits-exercices.html">Voir la page complète</a>.</p>
      ${sources(`${cite("oms-ap", "OMS, 2020")}.`)}
    `,
  },
  {
    slug: "acces",
    title: "Accès complet",
    section: "Accès",
    description: "Débloquer l’accès complet NutriSport à 20 € qu'une seule fois — accès à vie.",
    body: `
      <p class="kicker">Accès complet</p>
      <h1>Tout le site, une seule fois</h1>
      <div class="offer">
        <p class="fresh">Mis à jour régulièrement</p>
        <p class="offer-line">20 € qu'une seule fois — accès à vie • Aucun abonnement</p>
        <p>L’accès complet ouvre tous les guides détaillés et l’espace coach personnel : profil sauvegardé, tableau de bord, suivi du poids et des séances.</p>
        <ul>
          <li>Guides illustrés dos : lombaires, nuque, haut du dos, étirements et posture au bureau.</li>
          <li>Programme dos progressif sur 6 à 8 semaines, et routines bureau, voiture et après-sport.</li>
          <li>Suivi douleur, mobilité et séances dans l’espace personnel.</li>
          <li>Programme sommeil et récupération sur 21 jours, routines du soir et relaxation écrite.</li>
          <li>Journal de sommeil : heures, qualité et suivi des progrès.</li>
          <li>Nutrition générale : vitamines et minéraux, digestion et fibres, étiquettes, hydratation, caféine, alcool et repas du quotidien.</li>
          <li>Tests sportifs complets : force, endurance, calculateur Ruffier-Dickson et bilan avec suivi.</li>
          <li>Yoga : bibliothèque de postures, séances guidées dos, sommeil, souplesse et anti-stress, programmes sur plusieurs semaines.</li>
        </ul>
        <div class="actions">
          <button class="btn btn-primary pay-btn" type="button">Débloquer — 20 € qu'une seule fois — accès à vie</button>
          <a class="btn btn-secondary" href="/compte.html">Créer un compte ou se connecter</a>
        </div>
        <p class="pay-message" role="status"></p>
      </div>
    `,
  },
  {
    slug: "paiement-succes",
    title: "Paiement réussi",
    section: "Accès",
    description: "Confirmation du paiement de l’accès complet NutriSport.",
    body: `
      <p class="kicker">Paiement</p>
      <h1>Vérification du paiement</h1>
      <p class="offer-line">20 € qu'une seule fois — accès à vie • Aucun abonnement</p>
      <p id="payment-status">Vérification auprès de Stripe…</p>
      <p><a href="/espace.html">Ouvrir l’espace coach personnel</a></p>
    `,
  },
  {
    slug: "paiement-annule",
    title: "Paiement annulé",
    section: "Accès",
    description: "Le paiement NutriSport a été annulé.",
    body: `
      <p class="kicker">Paiement</p>
      <h1>Paiement annulé</h1>
      <p class="offer-line">20 € qu'une seule fois — accès à vie • Aucun abonnement</p>
      <p>Aucun montant n’a été débité. Vous pouvez reprendre quand vous voulez.</p>
      <p><a class="btn btn-primary" href="/acces.html">Revenir à l’offre</a></p>
    `,
  },
];
