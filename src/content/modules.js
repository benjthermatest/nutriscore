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

export const modulePages = [
  {
    slug: "mal-de-dos",
    title: "Mal de dos et posture",
    section: "Gratuit",
    description: "Aperçu gratuit sur le mal de dos, la lombalgie, la posture au bureau et la mobilité, avec un test interactif.",
    body: `
      <p class="kicker">Aperçu gratuit</p>
      <h1>Mal de dos, posture et mobilité</h1>
      <p class="lead">Pour une lombalgie commune, rester actif dans la limite de la douleur aide souvent plus qu’un repos prolongé au lit. Ce module donne un aperçu de prévention et de bien-être. Il ne pose pas de diagnostic.</p>
      <div class="callout"><strong>Consultez un médecin</strong> en cas de douleur forte ou persistante, de douleur après un choc, de fièvre, de perte de force, ou de troubles pour uriner. Ces signes demandent un avis médical, pas un exercice de plus.</div>
      ${goldenRules()}
      <p>La Haute Autorité de Santé indique que l’exercice physique est le traitement principal d’une évolution favorable de la lombalgie commune, avec une reprise des activités quotidiennes et une activité progressive. ${cite("has-lombalgie", "HAS, 2019")} L’Assurance Maladie rappelle qu’un repos au lit de plus d’une journée ou deux n’est pas une solution, et que rester actif aide souvent à aller mieux plus vite. ${cite("ameli-dos", "Assurance Maladie")}</p>
      <p>La posture au bureau, les étirements doux et la mobilité comptent surtout comme habitudes : se lever, marcher un peu, et éviter de rester figé longtemps. Santé publique France conseille de bouger régulièrement et de couper le temps assis. ${cite("spf", "Santé publique France")}</p>

      <section class="section tool" id="test-posture">
        <h2>Test de posture et de mobilité</h2>
        <p>Répondez selon votre semaine habituelle. Le résultat est un profil d’habitudes, pas un examen médical.</p>
        <form id="posture-form" class="form-grid">
          <label>Temps assis d’affilée, un jour de travail
            <select name="sit" required>
              <option value="">Choisir</option>
              <option value="0">Moins de 30 minutes</option>
              <option value="1">Entre 30 et 60 minutes</option>
              <option value="2">Plus d’une heure</option>
            </select>
          </label>
          <label>Tourner la tête des deux côtés
            <select name="neck" required>
              <option value="">Choisir</option>
              <option value="0">Sans gêne importante</option>
              <option value="1">Un peu raide</option>
              <option value="2">Difficile ou douloureux</option>
            </select>
          </label>
          <label>Ramasser un objet léger en se penchant
            <select name="bend" required>
              <option value="">Choisir</option>
              <option value="0">Sans douleur vive</option>
              <option value="1">Avec une gêne</option>
              <option value="2">Avec une douleur</option>
            </select>
          </label>
          <label>Nuque ou haut du dos en fin de journée
            <select name="tight" required>
              <option value="">Choisir</option>
              <option value="0">Rarement raides</option>
              <option value="1">Parfois raides</option>
              <option value="2">Souvent raides</option>
            </select>
          </label>
          <label>Marche ou mouvement dans la journée
            <select name="walk" required>
              <option value="">Choisir</option>
              <option value="0">Oui, presque chaque jour</option>
              <option value="1">Parfois</option>
              <option value="2">Rarement</option>
            </select>
          </label>
          <button class="btn btn-primary" type="submit">Voir mon profil</button>
        </form>
        <div id="posture-result" class="result" hidden></div>
      </section>

      <section class="section">
        <h2>Ce que l’accès complet ajoute</h2>
        <p>L’accès complet ouvre les guides illustrés par zone, le programme de 6 à 8 semaines, les routines bureau, voiture et après-sport, et le suivi douleur et mobilité dans l’espace personnel.</p>
        <p><a class="btn btn-primary" href="/dos-guide.html">Voir le guide dos</a> <a class="btn btn-secondary" href="/acces.html">Voir l’offre</a></p>
      </section>
      ${sources(`${cite("has-lombalgie", "HAS, 2019")}, ${cite("ameli-dos", "Assurance Maladie")}, ${cite("spf", "Santé publique France")}.`)}
    `,
  },
  {
    slug: "sommeil",
    title: "Sommeil et récupération",
    section: "Gratuit",
    description: "Bases gratuites pour mieux dormir : caféine, horloge interne, récupération sportive, poids et calculateur de cycles de sommeil.",
    body: `
      <p class="kicker">Aperçu gratuit</p>
      <h1>Sommeil et récupération</h1>
      ${fig("/images/sommeil-recuperation.jpg", "Personne endormie dans un lit, verre d’eau sur la table de nuit, pour illustrer le sommeil et la récupération", "Le sommeil fait partie de la récupération, au même titre que les repas et les jours plus légers.")}
      <p class="lead">Mieux dormir commence souvent par des horaires plus réguliers, moins de caféine en fin de journée, et une chambre propice au sommeil. Ce n’est pas un traitement de l’insomnie.</p>
      <p>L’American Academy of Sleep Medicine et la Sleep Research Society recommandent aux adultes de 18 à 60 ans de dormir 7 heures ou plus par nuit, de façon régulière. Dormir moins est associé notamment à une prise de poids et à une baisse des performances. ${cite("sommeil", "AASM et SRS, 2015")}</p>
      <ul>
        <li><strong>Caféine.</strong> L’AASM conseille d’éviter la caféine l’après-midi et le soir. Une étude a observé qu’une dose élevée prise six heures avant le coucher réduisait encore le temps de sommeil. ${cite("cafeine-sommeil", "Drake et al., 2013")}</li>
        <li><strong>Horloge interne.</strong> Se lever à une heure proche chaque jour aide le rythme veille-sommeil. La lumière vive le soir et les écrans juste avant le coucher vont dans l’autre sens. ${cite("aasm-hygiene", "AASM")}</li>
        <li><strong>Récupération sportive.</strong> Le sommeil participe à la récupération entre les séances. Une nuit trop courte rend souvent l’entraînement plus difficile le lendemain.</li>
        <li><strong>Poids.</strong> Le lien entre sommeil court et prise de poids est une association observée, pas une promesse qu’une nuit de plus fait maigrir. ${cite("sommeil", "AASM")}</li>
      </ul>
      <div class="callout">Si les difficultés à dormir durent, ou si vous vous endormez au volant, parlez-en à un médecin. Une insomnie qui s’installe mérite un avis de santé.</div>

      <section class="section tool" id="cycles">
        <h2>Calculateur de cycles de sommeil</h2>
        <p>Ce calcul estime des heures à partir de cycles d’environ 90 minutes. La durée réelle d’un cycle varie selon les personnes et les nuits. Ajoutez le temps habituel pour vous endormir.</p>
        <form id="sleep-form" class="form-grid">
          <label>Je veux
            <select name="mode">
              <option value="wake">Me réveiller à une heure donnée</option>
              <option value="bed">Me coucher à une heure donnée</option>
            </select>
          </label>
          <label>Heure
            <input name="clock" type="time" value="07:00" required>
          </label>
          <label>Minutes pour s’endormir
            <input name="fall" type="number" min="0" max="60" value="15" required>
          </label>
          <button class="btn btn-primary" type="submit">Calculer</button>
        </form>
        <div id="sleep-result" class="result" hidden></div>
      </section>

      <section class="section">
        <h2>Ce que l’accès complet ajoute</h2>
        <p>L’accès complet ouvre le programme sommeil et récupération sur 21 jours, les routines du soir, les techniques de relaxation écrites, et le journal de sommeil dans l’espace personnel. <a href="/acces.html">Voir l’offre</a>.</p>
        <p><a class="btn btn-primary" href="/sommeil-programme.html">Voir le programme sommeil</a> <a class="btn btn-secondary" href="/recuperation.html">Récupération après le sport</a></p>
      </section>
      ${sources(`${cite("sommeil", "Watson et al., 2015")}, ${cite("aasm-hygiene", "AASM")}, ${cite("cafeine-sommeil", "Drake et al., 2013")}.`)}
    `,
  },
  {
    slug: "dos-guide",
    title: "Guide dos, posture et mobilité",
    section: "Dos",
    description: "Guides illustrés pour les lombaires, la nuque, le haut du dos, les étirements et la posture au bureau, avec un programme de 6 à 8 semaines.",
    body: `
      <p class="kicker">Accès complet</p>
      <h1>Mal de dos, posture et mobilité</h1>
      <p>Ces exercices sont simples et progressifs. Ils s’adressent à une gêne commune, dans la limite d’une douleur supportable. Ils ne remplacent pas un médecin ni un kinésithérapeute. La HAS recommande une activité progressive, adaptée à la personne. ${cite("has-lombalgie", "HAS, 2019")}</p>
      <div class="callout"><strong>Arrêtez</strong> en cas de douleur vive, d’irradiation dans la jambe qui augmente, de fourmillements, ou de perte de force. Consultez en cas de douleur forte ou persistante.</div>
      ${goldenRules()}

      <nav class="toc" aria-label="Sommaire du guide dos">
        <strong>Aller à</strong>
        <ol>
          <li><a href="#lombaires">Lombaires</a></li>
          <li><a href="#nuque">Nuque</a></li>
          <li><a href="#haut-du-dos">Haut du dos</a></li>
          <li><a href="#etirements">Étirements</a></li>
          <li><a href="#bureau">Posture au bureau</a></li>
          <li><a href="#programme-dos">Programme 6 à 8 semaines</a></li>
          <li><a href="#routines-dos">Routines</a></li>
        </ol>
      </nav>

      <h2 id="lombaires">Lombaires</h2>
      ${move("bascule-bassin", "Bascule du bassin", "Allongé sur le dos, genoux pliés, faites basculer le bassin pour plaquer doucement le bas du dos, puis revenez. 8 à 10 mouvements lents. Respirez. Le but est de bouger, pas d’écraser le sol.")}
      ${move("chat-vache", "Chat-vache", "À quatre pattes, arrondissez le dos en soufflant, puis laissez-le se creuser un peu en inspirant. 6 à 8 allers-retours. Gardez le mouvement petit si le bas du dos est sensible.")}

      <h2 id="nuque">Nuque</h2>
      ${move("menton-rentre", "Menton rentré", "Assis ou debout, regard horizontal, rentrez le menton comme pour faire un double menton, sans baisser la tête. Tenez 3 secondes, relâchez. 8 répétitions. Le mouvement reste petit.")}

      <h2 id="haut-du-dos">Haut du dos</h2>
      ${move("ouverture-buste", "Ouverture du buste", "Debout, ouvrez les bras sur les côtés à hauteur confortable, puis ramenez les omoplates l’une vers l’autre sans hausser les épaules. 8 répétitions lentes.")}

      <h2 id="etirements">Étirements</h2>
      <article class="exercise" id="etirement-ischio">
        <h3>Arrière des cuisses, dos long</h3>
        <p>Assis au bord d’une chaise, une jambe allongée, penchez le buste depuis les hanches jusqu’à une tension légère derrière la cuisse. Le dos reste long. 20 à 30 secondes, puis l’autre côté. Pas de rebond.</p>
        ${safetyBlock("etirement-ischio")}
      </article>
      <article class="exercise" id="etirement-pectoraux">
        <h3>Ouverture devant une porte</h3>
        <p>Avant-bras contre le montant, avancez d’un petit pas jusqu’à sentir l’avant de l’épaule et le haut de la poitrine. 20 secondes, sans douleur vive. Utile après une journée épaules en avant.</p>
        ${safetyBlock("etirement-pectoraux")}
      </article>

      <h2 id="bureau">Posture au bureau</h2>
      ${move("posture-assise", "Se redresser sur la chaise", "Pieds au sol, bassin au fond du siège, écran à hauteur des yeux si possible. Toutes les 30 à 45 minutes, levez-vous, marchez, et refaites deux ouvertures du buste. La meilleure posture reste celle que l’on change souvent.")}

      <h2 id="programme-dos">Programme progressif sur 6 à 8 semaines</h2>
      <p>Trois séances courtes par semaine suffisent pour commencer. Les autres jours, marchez si cela vous convient. La HAS recommande une activité progressive. ${cite("has-lombalgie", "HAS")}</p>
      <ol>
        <li><strong>Semaines 1 et 2.</strong> Bascule du bassin, menton rentré, marche facile 10 minutes. Notez la douleur et la mobilité dans l’espace personnel.</li>
        <li><strong>Semaines 3 et 4.</strong> Ajoutez le chat-vache et l’ouverture du buste. Gardez les mouvements lents.</li>
        <li><strong>Semaines 5 et 6.</strong> Ajoutez les deux étirements. Allongez la marche si elle est bien tolérée.</li>
        <li><strong>Semaines 7 et 8.</strong> Enchaînez la routine après-sport ou bureau, et gardez deux séances complètes. Si la douleur augmente d’une semaine à l’autre, revenez à l’étape précédente et demandez un avis.</li>
      </ol>

      <h2 id="routines-dos">Routines</h2>
      <h3>Bureau</h3>
      <p>Toutes les heures : se lever, 8 mentons rentrés, 8 ouvertures du buste, quelques pas. En fin de journée, 6 bascules du bassin si le bas du dos est raide.</p>
      <h3>Voiture</h3>
      <p>À l’arrêt, et seulement à l’arrêt : réglez le siège pour garder le dos contre le dossier, puis faites 5 mentons rentrés. Après un long trajet, marchez quelques minutes avant de porter un sac.</p>
      <h3>Après-sport</h3>
      <p>Marche lente 3 minutes, puis étirement léger de l’arrière des cuisses et ouverture de la poitrine. Pas d’étirement forcé sur un muscle encore très chaud et douloureux.</p>
      ${safetyBlock("marche")}
      ${safetyBlock("etirement-ischio")}
      ${safetyBlock("etirement-pectoraux")}
      <p>Le suivi douleur, mobilité et séances se fait dans <a href="/espace.html">l’espace personnel</a>, inclus dans l’accès complet.</p>
      ${sources(`${cite("has-lombalgie", "HAS, 2019")}, ${cite("ameli-dos", "Assurance Maladie")}, ${cite("spf", "Santé publique France")}.`)}
    `,
  },
  {
    slug: "sommeil-programme",
    title: "Programme sommeil et récupération",
    section: "Sommeil",
    description: "Programme sommeil et récupération sportive sur 21 jours, routines du soir, relaxation écrite et journal de sommeil.",
    body: `
      <p class="kicker">Accès complet</p>
      <h1>Programme sommeil et récupération</h1>
      ${fig("/images/sommeil-recuperation.jpg", "Chambre calme avec un lit préparé pour la nuit, pour le programme sommeil et récupération", "Un programme de 21 jours sert à installer des habitudes, pas à garantir une nuit parfaite.")}
      <p>Ce programme aide à mieux dormir et à mieux récupérer après le sport. Il ne traite pas une insomnie chronique. L’AASM rappelle qu’un adulte vise en général 7 heures ou plus, avec des horaires réguliers. ${cite("sommeil", "AASM et SRS, 2015")}</p>
      <div class="callout">Si vous ne dormez presque pas depuis plusieurs semaines, ou si la somnolence devient dangereuse, consultez un médecin.</div>

      <h2>21 jours</h2>
      <ol>
        <li><strong>Jours 1 à 7.</strong> Fixez une heure de lever. Notez chaque matin l’heure de coucher, l’heure de lever et la qualité dans le journal. Coupez la caféine en fin d’après-midi.</li>
        <li><strong>Jours 8 à 14.</strong> Ajoutez une routine du soir de 20 minutes, sans écran dans le dernier quart d’heure. Gardez la même heure de lever, week-end compris autant que possible.</li>
        <li><strong>Jours 15 à 21.</strong> Après une séance, gardez une soirée plus calme. Relisez le journal : repérez les soirs où la qualité baisse, souvent liés à l’heure, à la caféine ou à un repas très tardif.</li>
      </ol>

      <h2>Routines du soir</h2>
      <ul>
        <li>Baisser les lumières une heure avant le coucher.</li>
        <li>Préparer les affaires du lendemain pour réduire les allers-retours.</li>
        <li>Boire un peu d’eau si besoin, sans grande quantité juste avant le lit.</li>
        <li>Chambre sombre, calme, et plutôt fraîche. ${cite("aasm-hygiene", "AASM")}</li>
        <li>Éviter l’alcool comme aide au sommeil : il peut fragmenter la nuit.</li>
      </ul>

      <h2>Techniques de relaxation écrites</h2>
      <h3>Respiration lente</h3>
      <p>Allongé, inspirez par le nez en comptant jusqu’à 4, puis expirez en comptant jusqu’à 6. Continuez 3 à 5 minutes. Si vous avez le vertige, revenez à une respiration normale.</p>
      ${safetyBlock("expire-longue")}
      <h3>Relâchement du corps</h3>
      <p>Serrez doucement les pieds 3 secondes, puis relâchez. Remontez : mollets, cuisses, ventre, mains, épaules, visage. Le contraste aide à remarquer la tension, sans chercher une performance.</p>
      <h3>Si le sommeil ne vient pas</h3>
      <p>L’AASM conseille de ne pas rester longtemps au lit à lutter. Levez-vous pour une activité calme, lumière basse, puis revenez quand la somnolence revient. ${cite("aasm-hygiene", "AASM")}</p>

      <h2>Journal</h2>
      <p>Le journal de sommeil, avec les heures, la qualité et le suivi des progrès, est dans <a href="/espace.html">l’espace personnel</a>. Il fait partie de l’accès complet.</p>
      <p><a href="/sommeil.html">Revoir les bases gratuites et le calculateur de cycles</a></p>
      ${sources(`${cite("sommeil", "Watson et al., 2015")}, ${cite("aasm-hygiene", "AASM")}, ${cite("cafeine-sommeil", "Drake et al., 2013")}.`)}
    `,
  },
];
