import { fig, cite, sources, goldenRules, safetyBlock } from "./helpers.js";
import { exercises } from "./exercises-data.js";

function exerciseCard(exercise) {
  return `
    <article class="exercise" id="${exercise.id}">
      <div class="meta"><span class="pill">${exercise.group}</span><span class="pill">${exercise.level}</span></div>
      <h3>${exercise.name}</h3>
      <figure>
        <img src="/diagrams/${exercise.id}.svg" alt="Schéma de l’exercice ${exercise.name}, position de départ et position d’arrivée">
        <figcaption>Schéma simple : départ à gauche, arrivée à droite. La zone colorée indique la région surtout sollicitée.</figcaption>
      </figure>
      <p><strong>Muscles :</strong> ${exercise.muscles}</p>
      <p><strong>Séries et répétitions :</strong> ${exercise.sets}</p>
      <p><strong>Technique</strong></p>
      <ol>${exercise.steps.map((step) => `<li>${step}</li>`).join("")}</ol>
      ${safetyBlock(exercise.id)}
      <p><strong>Maison :</strong> ${exercise.home}<br><strong>Salle :</strong> ${exercise.gym}</p>
    </article>`;
}

const groups = [...new Set(exercises.map((item) => item.group))];

export const trainingPages = [
  {
    slug: "exercices",
    title: "Exercices",
    section: "Exercices",
    description: "Musculation, cardio et mobilité : les trois familles d’exercices, avec les repères de l’OMS.",
    body: `
      <p class="kicker">Exercices</p>
      <h1>Bouger de trois façons</h1>
      ${fig("/images/types-exercice.jpg", "Trois illustrations : une personne en squat, une personne qui court, une personne qui s’étire sur le côté", "Renforcement, cardio et mobilité se complètent.")}
      <p>L’OMS recommande aux adultes de 18 à 64 ans au moins 150 à 300 minutes d’activité aérobie d’intensité modérée par semaine, ou 75 à 150 minutes d’intensité soutenue, ou une combinaison des deux. Elle recommande aussi un renforcement musculaire d’intensité modérée ou plus, sollicitant les principaux groupes musculaires, au moins 2 fois par semaine. ${cite("oms-ap", "OMS, 2020")}</p>
      <p>Santé publique France formule un repère plus quotidien : au moins 30 minutes d’activités physiques dynamiques par jour, et en complément du renforcement, de l’assouplissement et de l’équilibre au moins 2 fois par semaine. Elle conseille aussi de marcher un peu toutes les 2 heures pour rompre le temps assis. ${cite("spf", "Santé publique France")}</p>
      ${goldenRules()}
      <div class="grid cols-3">
        <article class="card"><h2>Musculation</h2><p>Charges, poids du corps ou élastiques pour gagner en force et en muscle.</p><a href="/musculation.html">Lire</a></article>
        <article class="card"><h2>Cardio</h2><p>Marche, vélo, course, natation : le cœur, le souffle et la dépense.</p><a href="/cardio.html">Lire</a></article>
        <article class="card"><h2>Mobilité</h2><p>Amplitude utile, échauffement et récupération, sans chercher la douleur.</p><a href="/mobilite.html">Lire</a></article>
      </div>
      <p>La bibliothèque détaille la technique. Les programmes organisent la semaine. La page maison ou salle adapte le matériel. Les tests sportifs aident à choisir un point de départ.</p>
      <div class="actions">
        <a class="btn btn-primary" href="/bibliotheque.html">Ouvrir la bibliothèque</a>
        <a class="btn btn-secondary" href="/programmes.html">Voir les programmes</a>
        <a class="btn btn-secondary" href="/petits-exercices.html">Petits exercices faciles</a>
        <a class="btn btn-secondary" href="/tests-sportifs.html">Faire un mini-test gratuit</a>
      </div>
      <p>Les tests de force, d’endurance et le bilan complet font partie de l’accès complet. <a href="/test-force.html">Tests de force</a> · <a href="/test-endurance.html">Tests d’endurance</a> · <a href="/test-bilan-complet.html">Bilan complet</a>.</p>
      ${sources(`${cite("oms-ap", "OMS, 2020")}, ${cite("spf", "Santé publique France")}.`)}
    `,
  },
  {
    slug: "musculation",
    title: "Musculation",
    section: "Exercices",
    description: "Principes de musculation : technique, charge, séries, répétitions et progression.",
    body: `
      <p class="kicker">Exercices</p>
      <h1>Musculation</h1>
      ${fig("/images/types-exercice.jpg", "Trois illustrations : une personne en squat, une personne qui court, une personne qui s’étire", "Le squat illustre le renforcement. Le cardio et la mobilité restent à côté, pas à la place.")}
      <p>La musculation, ou entraînement contre résistance, améliore la force, la masse musculaire, l’os et la fonction. L’ACSM recommande une progression adaptée au niveau. ${cite("acsm-force", "ACSM, 2009")}</p>
      <p>L’OMS demande un renforcement des principaux groupes musculaires au moins 2 jours par semaine. ${cite("oms-ap", "OMS")} Une séance utile couvre en général une poussée, un tirage, un mouvement de jambes et un gainage.</p>
      ${goldenRules()}
      <h2>Repères de l’ACSM</h2>
      <ul>
        <li><strong>Débutant</strong> : charges permettant environ 8 à 12 répétitions, 1 à 3 séries, 2 à 3 jours par semaine.</li>
        <li><strong>Intermédiaire</strong> : 3 à 4 jours par semaine, charges plus variées.</li>
        <li><strong>Avancé</strong> : 4 à 5 jours par semaine, périodisation, charges lourdes pour la force.</li>
        <li><strong>Hypertrophie</strong> : accent sur 6 à 12 répétitions, repos d’environ 1 à 2 minutes, volume en plusieurs séries.</li>
        <li><strong>Force</strong> : exercices multiarticulaires, charges plus lourdes, repos de 3 à 5 minutes chez les pratiquants avancés.</li>
        <li><strong>Progression</strong> : augmenter la charge de 2 à 10 % quand les répétitions cibles sont dépassées d’une ou deux répétitions.</li>
      </ul>
      <h2>Ordre et technique</h2>
      <p>Placez les exercices polyarticulaires et les grands groupes avant les petits. Gardez une vitesse contrôlée. Une répétition propre vaut mieux qu’une charge mal maîtrisée. Arrêtez une série quand la technique se dégrade.</p>
      <h2>Répétitions en réserve</h2>
      <p>Au début, gardez 2 ou 3 répétitions en réserve : la série s’arrête avant l’échec, tant que la technique est propre. Chercher l’échec à chaque série fatigue beaucoup et n’est pas nécessaire pour progresser chez un débutant. La charge augmente quand les répétitions prévues sont faites proprement.</p>
      <h2>Douleur et blessure</h2>
      <p>Une gêne musculaire légère après une séance nouvelle est fréquente. Une douleur vive, un craquement douloureux, un gonflement ou une douleur qui augmente pendant le mouvement ne sont pas un signe de progrès. Arrêtez l’exercice et demandez un avis si la douleur persiste.</p>
      <h2>Échauffement</h2>
      <p>5 à 10 minutes de cardio facile, puis de la mobilité, puis une ou deux séries légères du premier exercice. L’échauffement prépare l’effort. Il ne remplace pas la progression.</p>
      <p><a href="/bibliotheque.html">Voir les mouvements</a> · <a href="/programmes.html">Voir un programme</a></p>
      ${sources(cite("acsm-force", "ACSM, Progression Models in Resistance Training for Healthy Adults, 2009"))}
    `,
  },
  {
    slug: "cardio",
    title: "Cardio",
    section: "Exercices",
    description: "Activité d’endurance : intensité, durée, progression et place dans la semaine.",
    body: `
      <p class="kicker">Exercices</p>
      <h1>Cardio</h1>
      ${fig("/images/types-exercice.jpg", "Illustration centrale d’une personne qui court, entre un squat et un étirement", "La course est une forme de cardio. La marche rapide en est une autre, souvent plus accessible.")}
      <p>Le cardio, ou activité aérobie, sollicite le cœur, les poumons et les grands groupes musculaires de façon prolongée. Il améliore l’endurance et contribue à la santé cardiovasculaire. ${cite("oms-ap", "OMS")}</p>
      ${goldenRules()}
      <h2>Intensité, en termes simples</h2>
      <ul>
        <li><strong>Modérée</strong> : vous êtes essoufflé, mais vous pouvez encore parler par phrases. La marche rapide en est l’exemple le plus accessible.</li>
        <li><strong>Soutenue</strong> : parler devient difficile. La course, le vélo rapide ou la natation soutenue en font partie.</li>
      </ul>
      <p>Une minute d’activité soutenue peut compter pour environ deux minutes d’activité modérée dans l’équivalence proposée par l’OMS. ${cite("oms-ap", "OMS")}</p>
      <h2>Comment progresser</h2>
      <ol>
        <li>Commencez par la marche, même 10 minutes.</li>
        <li>Ajoutez quelques minutes quand l’effort devient facile.</li>
        <li>Gardez la plupart des séances en intensité modérée.</li>
        <li>Ajoutez du fractionné seulement quand la base est régulière, et jamais tous les jours au début.</li>
      </ol>
      <p>Le cardio aide la sèche en augmentant la dépense, mais il ne remplace pas le déficit alimentaire ni la musculation pour préserver le muscle. ${cite("issn-diet", "ISSN")}</p>
      <h2>Exemples de séances</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Niveau</th><th>Séance</th><th>Repère</th></tr></thead>
        <tbody>
          <tr><td>Débutant</td><td>Marche 20 à 30 minutes</td><td>Pouvoir parler par phrases</td></tr>
          <tr><td>Reprise</td><td>Marche rapide ou vélo, 30 à 45 minutes</td><td>Essoufflement modéré</td></tr>
          <tr><td>Régulier</td><td>Course, vélo ou natation, selon l’habitude</td><td>Garder la plupart des séances faciles ou modérées</td></tr>
        </tbody>
      </table></div>
      <p>Santé publique France conseille au moins 30 minutes d’activités physiques dynamiques par jour, et de marcher un peu toutes les 2 heures. ${cite("spf", "Santé publique France")}</p>
      ${sources(`${cite("oms-ap", "OMS, 2020")}, ${cite("issn-diet", "ISSN, 2017")}.`)}
    `,
  },
  {
    slug: "mobilite",
    title: "Mobilité",
    section: "Exercices",
    description: "Mobilité et assouplissement : échauffement, amplitude utile et précautions.",
    body: `
      <p class="kicker">Exercices</p>
      <h1>Mobilité</h1>
      ${fig("/images/types-exercice.jpg", "Illustration d’une personne qui s’étire sur le côté, à côté d’un squat et d’une course", "La mobilité prépare les gestes du quotidien et les exercices de renforcement.")}
      <p>La mobilité est la capacité à bouger une articulation dans une amplitude utile, avec du contrôle. Elle aide la technique du squat, de la fente ou du développé. Santé publique France recommande, en complément de l’activité dynamique, des activités d’assouplissement et d’équilibre au moins 2 fois par semaine. ${cite("spf", "Santé publique France")}</p>
      ${goldenRules()}
      <h2>Règles simples</h2>
      <ul>
        <li>Échauffez-vous avant d’étirer longtemps.</li>
        <li>Cherchez une tension légère, pas une douleur.</li>
        <li>Respirez. Un étirement tenu 20 à 30 secondes suffit souvent.</li>
        <li>La mobilité active, où vous contrôlez le mouvement, est plus utile avant la séance que les étirements passifs longs.</li>
      </ul>
      <p>Chez les personnes de 65 ans et plus, l’OMS ajoute des activités qui travaillent l’équilibre fonctionnel et la force, au moins 3 fois par semaine, pour prévenir les chutes. ${cite("oms-ap", "OMS")}</p>
      <p><a href="/bibliotheque.html#chat-vache">Voir les mouvements de mobilité</a></p>
      ${sources(`${cite("spf", "Santé publique France")}, ${cite("oms-ap", "OMS")}.`)}
    `,
  },
  {
    slug: "bibliotheque",
    title: "Bibliothèque d’exercices",
    section: "Exercices",
    description: "Exercices par groupe musculaire : schéma, technique, erreurs, séries et répétitions.",
    body: `
      <p class="kicker">Exercices</p>
      <h1>Bibliothèque par groupe musculaire</h1>
      <p>Chaque fiche montre le mouvement en deux temps, la technique, les erreurs à éviter avec le risque de blessure, le bon repère, et une version maison ou salle. Les séries indiquées sont des points de départ, cohérents avec les fourchettes de l’ACSM pour le renforcement. ${cite("acsm-force", "ACSM, 2009")}</p>
      ${goldenRules()}
      <nav class="toc" aria-label="Groupes musculaires">
        <strong>Aller à un groupe</strong>
        <ol>${groups.map((group) => `<li><a href="#groupe-${group.toLowerCase().replace(/[^a-z]+/g, "-")}">${group}</a></li>`).join("")}</ol>
      </nav>
      ${groups
        .map((group) => {
          const id = group.toLowerCase().replace(/[^a-z]+/g, "-");
          return `<section class="section" id="groupe-${id}"><h2>${group}</h2>${exercises
            .filter((item) => item.group === group)
            .map(exerciseCard)
            .join("")}</section>`;
        })
        .join("")}
      ${sources(cite("acsm-force", "ACSM, 2009"))}
    `,
  },
  {
    slug: "programmes",
    title: "Programmes",
    section: "Exercices",
    description: "Programmes débutant, intermédiaire et avancé, avec une semaine type.",
    body: `
      <p class="kicker">Exercices</p>
      <h1>Programmes du débutant à l’avancé</h1>
      ${fig("/images/semaine-programme.jpg", "Sept cases colorées représentant une semaine, avec des icônes d’haltère, de chaussure de course et de lune", "Une semaine lisible alterne renforcement, cardio et récupération.")}
      <p>Les fréquences ci-dessous suivent les repères de progression de l’ACSM : 2 à 3 jours pour un débutant, 3 à 4 pour un intermédiaire, 4 à 5 pour un pratiquant avancé. ${cite("acsm-force", "ACSM, 2009")} Le cardio complète la semaine pour atteindre les repères de l’OMS. ${cite("oms-ap", "OMS")}</p>
      ${goldenRules()}
      <p>Avant chaque mouvement, lisez la fiche : erreurs à éviter, risque de blessure et bon repère. <a href="/bibliotheque.html">Ouvrir la bibliothèque</a>.</p>
      <h2>Débutant : 3 séances, corps entier</h2>
      <p>Lundi, mercredi, vendredi. Échauffement 8 minutes. Repos d’au moins un jour entre deux séances de renforcement.</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Exercice</th><th>Séries</th><th>Répétitions</th></tr></thead>
        <tbody>
          <tr><td><a href="/bibliotheque.html#squat">Squat</a></td><td>3</td><td>8 à 12</td></tr>
          <tr><td><a href="/bibliotheque.html#pompes">Pompes</a></td><td>3</td><td>6 à 12</td></tr>
          <tr><td><a href="/bibliotheque.html#rowing">Rowing</a></td><td>3</td><td>8 à 12</td></tr>
          <tr><td><a href="/bibliotheque.html#pont-fessier">Pont fessier</a></td><td>2</td><td>10 à 15</td></tr>
          <tr><td><a href="/bibliotheque.html#planche">Planche</a></td><td>3</td><td>20 secondes</td></tr>
        </tbody>
      </table></div>
      <p>Les autres jours : marche, 30 minutes si possible. Après 4 semaines, ajoutez une répétition ou une petite charge.</p>
      <h2>Intermédiaire : haut / bas, 4 jours</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Jour</th><th>Contenu</th></tr></thead>
        <tbody>
          <tr><td>Lundi, bas</td><td>Squat 4×6–10, fentes 3×8, soulevé de terre 3×6–8, mollets 3×12</td></tr>
          <tr><td>Mardi, haut</td><td>Développé 4×6–10, rowing 4×8, développé militaire 3×8, curl 2×10</td></tr>
          <tr><td>Jeudi, bas</td><td>Même schéma, variante : presse ou squat gobelet, pont fessier</td></tr>
          <tr><td>Vendredi, haut</td><td>Tractions ou tirage, pompes ou développé, élévations, gainage</td></tr>
          <tr><td>Autres jours</td><td>Marche, vélo ou mobilité</td></tr>
        </tbody>
      </table></div>
      <h2>Avancé : 5 jours, force et hypertrophie</h2>
      <p>Deux jours orientés force, avec des séries de 3 à 6 répétitions sur les mouvements principaux et des repos plus longs. Deux jours orientés hypertrophie, 6 à 12 répétitions. Un jour plus léger, technique ou cardio. Une semaine plus facile toutes les 4 à 6 semaines aide à récupérer. Ce niveau suppose une technique déjà solide.</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Jour</th><th>Orientation</th><th>Exemple</th></tr></thead>
        <tbody>
          <tr><td>Lundi</td><td>Force bas</td><td>Squat 5×3–5, soulevé de terre 4×3–5, gainage</td></tr>
          <tr><td>Mardi</td><td>Force haut</td><td>Développé 5×3–5, rowing lourd 4×5, développé militaire 3×5</td></tr>
          <tr><td>Mercredi</td><td>Léger</td><td>Cardio modéré et mobilité</td></tr>
          <tr><td>Jeudi</td><td>Hypertrophie bas</td><td>Fentes 4×8–12, pont fessier 3×10, mollets 3×12–15</td></tr>
          <tr><td>Vendredi</td><td>Hypertrophie haut</td><td>Tractions 4×6–10, pompes ou développé 4×8–12, élévations, curl</td></tr>
        </tbody>
      </table></div>
      <h2>Semaine à la maison, sans matériel lourd</h2>
      <p>Trois séances suffisent. Remplacez la barre par le poids du corps, un sac ou un élastique. La progression se fait en ajoutant des répétitions, en ralentissant la descente, puis en passant à une variante plus difficile, par exemple des pompes inclinées vers des pompes au sol.</p>
      <h2>Semaine type, prise de masse ou santé générale</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Jour</th><th>Séance</th></tr></thead>
        <tbody>
          <tr><td>Lundi</td><td>Renforcement corps entier ou bas du corps</td></tr>
          <tr><td>Mardi</td><td>Marche rapide 30 à 45 minutes</td></tr>
          <tr><td>Mercredi</td><td>Renforcement</td></tr>
          <tr><td>Jeudi</td><td>Mobilité et marche</td></tr>
          <tr><td>Vendredi</td><td>Renforcement</td></tr>
          <tr><td>Samedi</td><td>Activité plaisir : vélo, natation, sport collectif</td></tr>
          <tr><td>Dimanche</td><td>Repos, ou marche facile</td></tr>
        </tbody>
      </table></div>
      ${sources(`${cite("acsm-force", "ACSM, 2009")}, ${cite("oms-ap", "OMS, 2020")}.`)}
    `,
  },
  {
    slug: "maison-ou-salle",
    title: "Maison ou salle",
    section: "Exercices",
    description: "Comment s’entraîner à la maison ou en salle, avec le même principe de progression.",
    body: `
      <p class="kicker">Exercices</p>
      <h1>Maison ou salle</h1>
      ${fig("/images/maison-salle.jpg", "À gauche une personne fait un squat dans un salon, à droite un banc, des haltères et un rack", "Le lieu change le matériel. La progression reste la même : technique, puis un peu plus de répétitions ou de charge.")}
      <div class="grid cols-2">
        <article class="card">
          <h2>À la maison</h2>
          <ul>
            <li>Matériel utile : tapis, élastique, une paire d’haltères ou des sacs, une chaise stable.</li>
            <li>Progressez en passant des pompes inclinées aux pompes au sol, puis pieds surélevés.</li>
            <li>Ralentissez la descente pour rendre l’exercice plus difficile.</li>
            <li>Ajoutez des répétitions avant d’acheter du matériel.</li>
          </ul>
        </article>
        <article class="card">
          <h2>En salle</h2>
          <ul>
            <li>Les machines guident le mouvement et rassurent au début.</li>
            <li>Les charges libres demandent plus de gainage et de technique.</li>
            <li>Notez les charges et les répétitions pour progresser.</li>
            <li>Demandez un réglage de machine si vous débutez.</li>
          </ul>
        </article>
      </div>
      ${goldenRules()}
      <p>Les deux lieux permettent d’atteindre les repères de l’OMS. La régularité compte plus que le cadre. ${cite("oms-ap", "OMS")}</p>
      ${sources(cite("oms-ap", "OMS, 2020"))}
    `,
  },
];
