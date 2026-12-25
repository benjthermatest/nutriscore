import { fig, cite, sources, goldenRules, safetyBlock } from "./helpers.js";

export const profilePages = [
  {
    slug: "profils",
    title: "Profils",
    section: "Profils",
    description: "Conseils adaptés selon le profil : obésité, prise de masse, perte de gras, débutant, senior, femme, endurance, alimentation végétale.",
    body: `
      <p class="kicker">Profils</p>
      <h1>Des conseils selon votre situation</h1>
      ${fig("/images/profils.jpg", "Huit illustrations de personnes dans des situations différentes : marche, repas, préparation de légumes, laçage de chaussures, lever de chaise, haltère, course, bol végétal", "Le même principe de base s’adapte à l’âge, à l’objectif, au niveau et à l’alimentation.")}
      <p>Choisissez le profil le plus proche. Si plusieurs s’appliquent, commencez par la sécurité : avis médical, puis progression. Une femme de 70 ans qui débute et mange végétarien peut lire plusieurs pages, en commençant par le senior et l’avis médical si besoin.</p>
      <div class="grid cols-2">
        <article class="card"><h2>Obésité</h2><p>Départ sûr, avis médical, activité progressive, alimentation durable.</p><a href="/profil-obesite.html">Lire</a></article>
        <article class="card"><h2>Prise de masse, sous-poids</h2><p>Surplus, protéines, musculation, et prudence si le poids est trop bas.</p><a href="/profil-prise-de-masse.html">Lire</a></article>
        <article class="card"><h2>Perte de gras</h2><p>Déficit modéré et préservation du muscle.</p><a href="/profil-perte-de-gras.html">Lire</a></article>
        <article class="card"><h2>Débutant</h2><p>Peu de séances, technique simple, habitudes tenables.</p><a href="/profil-debutant.html">Lire</a></article>
        <article class="card"><h2>Senior</h2><p>Force, équilibre, protéines, prévention des chutes.</p><a href="/profil-seniors.html">Lire</a></article>
        <article class="card"><h2>Femmes</h2><p>Entraînement, fer, énergie disponible, grossesse.</p><a href="/profil-femmes.html">Lire</a></article>
        <article class="card"><h2>Endurance</h2><p>Glucides selon la charge, hydratation, renforcement.</p><a href="/profil-endurance.html">Lire</a></article>
        <article class="card"><h2>Végétarien ou végétalien</h2><p>Protéines, fer, oméga-3 et vitamine B12.</p><a href="/profil-vegetarien.html">Lire</a></article>
      </div>
      <p><a href="/outils.html">Utiliser le sélecteur de profil</a></p>
    `,
  },
  {
    slug: "profil-obesite",
    title: "Profil obésité",
    section: "Profils",
    description: "Que faire en cas d’obésité : avis médical, activité progressive et alimentation durable.",
    body: `
      <p class="kicker">Profil</p>
      <h1>Obésité : commencer en sécurité</h1>
      <figure class="figure portrait"><img src="/images/profil-obesite.jpg" alt="Illustration d’une femme qui marche d’un pas tranquille"><figcaption>La marche est souvent le premier geste, avant l’intensité.</figcaption></figure>
      <p>L’obésité est une maladie chronique. La HAS rappelle que sa prise en charge ne se résume pas à un objectif de poids : elle vise la santé, la qualité de vie et des habitudes tenables. ${cite("has-parcours", "HAS, 2023")}</p>
      <div class="callout"><strong>Avant de commencer.</strong> Consultez un médecin, surtout en cas d’essoufflement, de douleur thoracique, de diabète, d’hypertension, de traitement en cours, ou si vous n’avez pas bougé depuis longtemps.</div>
      <h2>Ce que ce profil ne propose pas</h2>
      <ul>
        <li>Pas de régime très restrictif, de jeûne prolongé ou de suppression d’un groupe d’aliments.</li>
        <li>Pas de programme sportif intense dès la première semaine.</li>
        <li>Pas d’objectif de poids fixé par ce site.</li>
        <li>Pas de complément pour « brûler » les graisses.</li>
      </ul>
      <h2>Activité progressive</h2>
      <p>La HAS recommande d’atteindre progressivement 150 à 300 minutes par semaine d’activité modérée, ou 75 à 150 minutes d’activité vigoureuse, plus un renforcement au moins 2 jours par semaine, et de rompre la sédentarité. ${cite("has-obesite", "HAS, 2022")} L’OMS rappelle que toute quantité d’activité vaut mieux que rien. ${cite("oms-ap", "OMS")}</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Étape</th><th>Exemple</th><th>Quand passer à la suite</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>Marcher 5 à 10 minutes, plusieurs fois dans la journée</td><td>Quand cela devient facile et sans douleur inhabituelle</td></tr>
          <tr><td>2</td><td>Allonger une marche jusqu’à 20 ou 30 minutes</td><td>Quand l’essoufflement reste compatible avec la parole</td></tr>
          <tr><td>3</td><td>Ajouter le renforcement sur chaise : se lever, s’asseoir, pousser un mur</td><td>Quand les gestes sont stables</td></tr>
          <tr><td>4</td><td>Viser progressivement les repères de durée hebdomadaire</td><td>Avec l’accord du médecin si une maladie est présente</td></tr>
        </tbody>
      </table></div>
      <ul>
        <li>Choisissez des activités portées si les articulations sont sensibles : marche, vélo, aquagym.</li>
        <li>Augmentez la durée avant l’intensité.</li>
        <li>Levez-vous régulièrement pour rompre le temps assis. ${cite("spf", "Santé publique France")}</li>
      </ul>
      ${goldenRules()}
      ${safetyBlock("marche")}
      ${safetyBlock("squat-chaise")}
      ${safetyBlock("pompe-mur")}
      <h2>Alimentation durable</h2>
      <p>La HAS indique que la réduction énergétique doit être modérée et personnalisée, que les régimes déséquilibrés ou très restrictifs sont déconseillés, et qu’une alimentation de type méditerranéen est un modèle intéressant. Les modifications doivent rester en phase avec le PNNS. ${cite("has-obesite", "HAS")}</p>
      <p>La HAS rappelle aussi qu’un bilan énergétique négatif est nécessaire pour perdre du poids, et donne comme exemple qu’un déficit de 500 à 1 000 kcal par jour permet une perte attendue de 0,5 à 1 kg par semaine. ${cite("has-obesite", "HAS")} Ce chiffre est un exemple de la HAS, pas une consigne à appliquer seul.</p>
      <ul>
        <li>Gardez des repas réguliers.</li>
        <li>Augmentez les légumes, les légumineuses et les aliments complets pour la satiété. ${cite("spf", "Santé publique France")}</li>
        <li>Limitez les boissons sucrées et les aliments ultra-transformés, sans interdire tout plaisir.</li>
        <li>Buvez de l’eau. ${cite("spf", "Santé publique France")}</li>
        <li>Évitez le jeûne extrême et les produits de régime non suivis.</li>
      </ul>
      <h2>Suivi</h2>
      <p>La HAS insiste sur le repérage des troubles du comportement alimentaire et sur un accompagnement, parfois pluriprofessionnel. ${cite("has-parcours", "HAS")} Le médecin peut orienter vers un diététicien, un enseignant en activité physique adaptée, ou un autre professionnel selon la situation.</p>
      <p>Le calculateur du site peut donner une estimation, mais un IMC élevé déclenche un avertissement : ces formules ne remplacent pas le suivi.</p>
      ${sources(`${cite("has-parcours", "HAS, parcours surpoids et obésité")}, ${cite("has-obesite", "HAS, 2022")}, ${cite("oms-ap", "OMS")}, ${cite("spf", "Santé publique France")}.`)}
    `,
  },
  {
    slug: "profil-prise-de-masse",
    title: "Profil prise de masse",
    section: "Profils",
    description: "Conseils pour prendre de la masse, y compris en cas de sous-poids.",
    body: `
      <p class="kicker">Profil</p>
      <h1>Prendre de la masse, y compris si vous êtes mince</h1>
      <figure class="figure portrait"><img src="/images/profil-masse.jpg" alt="Illustration d’un homme mince qui mange un repas complet avec féculents, légumes et protéines"><figcaption>Quand l’appétit est faible, un repas prévu vaut mieux qu’un repas sauté.</figcaption></figure>
      <p>Un morphotype mince, parfois appelé ectomorphe dans le langage courant, n’est pas un diagnostic. Certaines personnes mangent peu sans s’en rendre compte, bougent beaucoup, ou ont un appétit faible. D’autres ont une maigreur liée à une maladie, un trouble alimentaire ou un traitement.</p>
      <div class="callout"><strong>Sous-poids.</strong> Si votre IMC est inférieur à 18,5, ou si vous perdez du poids sans le vouloir, consultez un médecin avant de commencer un programme.</div>
      <h2>Ce qui aide vraiment</h2>
      <ul>
        <li>Un surplus modeste et régulier. L’ISSN note que des surplus plus grands peuvent convenir à certains débutants, sans que ce soit une règle pour tout le monde. ${cite("issn-diet", "ISSN")}</li>
        <li>Des repas et des collations prévus, car l’appétit ne suffit pas toujours.</li>
        <li>Des aliments denses mais simples : féculents, huile, fruits à coque, laitages, œufs.</li>
        <li>La musculation progressive, 3 fois par semaine au début. ${cite("acsm-force", "ACSM")}</li>
        <li>Des protéines autour de 1,4 à 2,0 g/kg/j si vous vous entraînez. ${cite("issn-prot", "ISSN")}</li>
      </ul>
      <h2>Si manger est difficile</h2>
      <p>Ajoutez une collation liquide ou semi-liquide : lait, yaourt, banane, flocons. Augmentez les portions de féculents. Ajoutez une cuillère d’huile dans l’assiette. Ne remplacez pas les repas par des compléments. Un complément protéiné peut dépanner, il ne construit pas le programme à lui seul. ${cite("issn-prot", "ISSN")}</p>
      <h2>Semaine simple</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Jour</th><th>Entraînement</th><th>Alimentation</th></tr></thead>
        <tbody>
          <tr><td>Lundi, mercredi, vendredi</td><td>Renforcement corps entier, programme débutant</td><td>Trois repas et une ou deux collations</td></tr>
          <tr><td>Autres jours</td><td>Marche facile, sans chercher à brûler le surplus</td><td>Même structure de repas</td></tr>
        </tbody>
      </table></div>
      <p>Suivez le poids chaque semaine. S’il ne monte pas après deux à trois semaines, ajoutez une collation. S’il monte surtout au tour de taille, réduisez un peu le surplus.</p>
      <p>Le détail des menus et de la progression est sur la page <a href="/prise-de-masse.html">prise de masse</a>.</p>
      ${sources(`${cite("issn-diet", "ISSN")}, ${cite("issn-prot", "ISSN")}, ${cite("acsm-force", "ACSM")}.`)}
    `,
  },
  {
    slug: "profil-perte-de-gras",
    title: "Profil perte de gras",
    section: "Profils",
    description: "Perdre du gras sans régime extrême : déficit modéré, muscle, marche et suivi.",
    body: `
      <p class="kicker">Profil</p>
      <h1>Perdre du gras</h1>
      <figure class="figure portrait"><img src="/images/profil-perte.jpg" alt="Illustration d’une femme qui prépare une assiette de légumes"><figcaption>Une assiette riche en légumes aide la satiété pendant un déficit modéré.</figcaption></figure>
      <p>Perdre du gras n’est pas la même chose que perdre du poids à tout prix. L’eau, le glycogène et le muscle peuvent faire baisser la balance sans que la graisse ait beaucoup changé. Ce profil s’adresse à un adulte en bonne santé. En cas d’obésité, de maladie ou de trouble alimentaire, commencez par un avis médical.</p>
      <ul>
        <li>Créez un déficit modéré, souvent autour de 10 à 20 % sous la dépense estimée. ${cite("issn-diet", "ISSN")}</li>
        <li>Gardez les protéines et la musculation. ${cite("issn-prot", "ISSN")}</li>
        <li>Marchez davantage et réduisez le temps assis. ${cite("spf", "Santé publique France")}</li>
        <li>Gardez les légumes, les fruits et les féculents, en ajustant les portions.</li>
        <li>Visez une tendance sur plusieurs semaines. Chez des pratiquants déjà assez minces, une perte plus lente a mieux préservé la masse maigre dans l’exemple cité par l’ISSN. ${cite("issn-diet", "ISSN")}</li>
      </ul>
      <h2>Une semaine tenable</h2>
      <p>Trois séances de renforcement, de la marche presque tous les jours, des repas réguliers. Si la faim devient difficile à tenir, augmentez les légumes et les protéines avant de baisser encore les calories. Si le sommeil se dégrade, le déficit est probablement trop grand.</p>
      <p>Si vous êtes en situation d’obésité, suivez le <a href="/profil-obesite.html">profil obésité</a> et un avis médical. Le détail de la sèche sportive est sur la page <a href="/seche.html">sèche</a>.</p>
      <div class="callout"><strong>Troubles alimentaires.</strong> Si vous avez des crises, des vomissements, une peur intense de manger ou une restriction sévère, arrêtez le suivi de poids et demandez de l’aide à un médecin.</div>
      ${sources(`${cite("issn-diet", "ISSN")}, ${cite("issn-prot", "ISSN")}, ${cite("spf", "Santé publique France")}.`)}
    `,
  },
  {
    slug: "profil-debutant",
    title: "Profil débutant",
    section: "Profils",
    description: "Débuter le sport et l’alimentation : un plan simple pour les premières semaines.",
    body: `
      <p class="kicker">Profil</p>
      <h1>Débuter</h1>
      <figure class="figure portrait"><img src="/images/profil-debutant.jpg" alt="Illustration d’un homme qui lace ses chaussures avant de bouger"><figcaption>Débuter, c’est d’abord installer une habitude simple.</figcaption></figure>
      <p>Santé publique France conseille, si l’on reprend ou débute le sport, de le faire progressivement. ${cite("spf", "Santé publique France")} L’OMS rappelle que toute quantité d’activité vaut mieux que rien. ${cite("oms-ap", "OMS")}</p>
      <h2>Les quatre premières semaines</h2>
      <ol>
        <li>Marchez 20 à 30 minutes, 4 à 5 jours par semaine, à une allure où vous pouvez parler.</li>
        <li>Faites 2 séances de renforcement corps entier, avec les mouvements débutants de la <a href="/bibliotheque.html">bibliothèque</a>.</li>
        <li>Gardez 1 ou 2 jours plus calmes.</li>
        <li>Mangez à heures régulières, avec une source de protéines à chaque repas.</li>
        <li>Buvez de l’eau, et dormez à horaires assez réguliers.</li>
      </ol>
      ${goldenRules()}
      <h2>Séance débutant, 30 à 40 minutes</h2>
      <ul>
        <li>Échauffement : 5 minutes de marche, puis chat-vache.</li>
        <li><a href="/bibliotheque.html#squat">Squat</a> ou chaise contre le mur, 2 séries de 8.</li>
        <li><a href="/bibliotheque.html#pompes">Pompes</a> inclinées, 2 séries de 6 à 10.</li>
        <li><a href="/bibliotheque.html#rowing">Rowing</a> avec élastique, 2 séries de 8 à 12.</li>
        <li><a href="/bibliotheque.html#pont-fessier">Pont fessier</a>, 2 séries de 10.</li>
        <li><a href="/bibliotheque.html#planche">Planche</a> sur les genoux, 2 fois 15 secondes.</li>
      </ul>
      <p>Chaque fiche de la bibliothèque explique comment ne pas faire le mouvement, et pourquoi une mauvaise exécution peut blesser.</p>
      ${safetyBlock("squat")}
      ${safetyBlock("pompes")}
      ${safetyBlock("rowing")}
      ${safetyBlock("pont-fessier")}
      ${safetyBlock("planche")}
      <h2>Erreurs de débutant</h2>
      <ul>
        <li>Trop de séances dès la première semaine.</li>
        <li>Copier le programme d’une personne avancée.</li>
        <li>Changer toute l’alimentation d’un coup.</li>
        <li>Négliger le sommeil.</li>
        <li>Confondre courbature et douleur articulaire. Une douleur vive impose d’arrêter et de demander un avis.</li>
      </ul>
      <p>Quand les séances deviennent faciles, passez au programme débutant de la page <a href="/programmes.html">programmes</a>.</p>
      ${sources(`${cite("spf", "Santé publique France")}, ${cite("oms-ap", "OMS")}.`)}
    `,
  },
  {
    slug: "profil-seniors",
    title: "Profil seniors",
    section: "Profils",
    description: "Nutrition et activité après 65 ans : protéines, force, équilibre et progression.",
    body: `
      <p class="kicker">Profil</p>
      <h1>Seniors</h1>
      <figure class="figure portrait"><img src="/images/profil-seniors.jpg" alt="Illustration d’une femme âgée assise sur une chaise, prête à se lever"><figcaption>Se lever d’une chaise est un exercice de force utile au quotidien.</figcaption></figure>
      <p>Après 65 ans, l’OMS recommande la même base d’activité aérobie que chez l’adulte, et ajoute des activités variées qui travaillent l’équilibre fonctionnel et la force, au moins 3 fois par semaine, pour prévenir les chutes. Il faut commencer par de petites quantités et augmenter progressivement. ${cite("oms-ap", "OMS, 2020")}</p>
      <h2>Protéines</h2>
      <p>L’Anses retient 1 g/kg/j de protéines pour les hommes et les femmes de plus de 65 ans, contre 0,83 g/kg/j chez l’adulte plus jeune. ${cite("anses-seniors", "Anses, 2019")} Le HCSP estime l’apport optimal pour prévenir la sarcopénie entre 1,2 et 1,5 g/kg/j, en l’absence d’insuffisance rénale avérée. ${cite("hcsp-seniors", "HCSP, 2021")} En cas de maladie rénale, seul un médecin peut fixer l’apport.</p>
      <h2>Assiette et hydratation</h2>
      <p>Répartissez les protéines sur les repas. Gardez les produits laitiers, les œufs, le poisson, les légumineuses. L’EFSA applique aux personnes âgées les mêmes apports satisfaisants en eau que chez l’adulte : 2,0 L/j pour les femmes et 2,5 L/j pour les hommes, toutes sources comprises. La soif peut être moins nette avec l’âge. ${cite("efsa-eau", "EFSA")}</p>
      <h2>Exercices utiles</h2>
      <ul>
        <li>Se lever d’une chaise, avec appui si besoin.</li>
        <li>Marche, éventuellement avec bâtons.</li>
        <li>Équilibre près d’un mur : appui sur un pied quelques secondes.</li>
        <li>Renforcement avec élastique léger.</li>
        <li>Mollets, pour la stabilité à la marche.</li>
      </ul>
      ${goldenRules()}
      ${safetyBlock("squat-chaise")}
      ${safetyBlock("marche")}
      ${safetyBlock("equilibre-un-pied")}
      ${safetyBlock("rowing-elastique")}
      ${safetyBlock("mollets")}
      <h2>Semaine possible</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Jour</th><th>Activité</th></tr></thead>
        <tbody>
          <tr><td>Lundi, mercredi, vendredi</td><td>Force et équilibre, 20 à 30 minutes, près d’un appui</td></tr>
          <tr><td>Autres jours</td><td>Marche adaptée, même courte</td></tr>
          <tr><td>Tous les jours</td><td>Se lever souvent, boire régulièrement</td></tr>
        </tbody>
      </table></div>
      <div class="callout"><strong>Avis médical.</strong> Demandez un avis avant de reprendre si vous avez chuté, si vous avez une maladie cardiaque, de l’ostéoporose sévère ou des vertiges.</div>
      ${sources(`${cite("oms-ap", "OMS")}, ${cite("anses-seniors", "Anses, 2019")}, ${cite("hcsp-seniors", "HCSP, 2021")}, ${cite("efsa-eau", "EFSA")}.`)}
    `,
  },
  {
    slug: "profil-femmes",
    title: "Profil femmes",
    section: "Profils",
    description: "Nutrition et sport chez la femme : entraînement, fer, énergie disponible et grossesse.",
    body: `
      <p class="kicker">Profil</p>
      <h1>Femmes</h1>
      <figure class="figure portrait"><img src="/images/profil-femmes.jpg" alt="Illustration d’une femme qui fait un développé avec un haltère"><figcaption>Le renforcement fait partie des repères d’activité, pour les femmes comme pour les hommes.</figcaption></figure>
      <p>Les principes de base sont les mêmes : alimentation variée, renforcement, cardio, sommeil. Quelques points demandent une attention particulière. Cette page ne remplace pas un suivi gynécologique ou médical.</p>
      <h2>Entraînement</h2>
      <p>La musculation ne « masculinise » pas à elle seule. Elle améliore la force, l’os et la fonction. Les repères de l’OMS s’appliquent aux femmes comme aux hommes : 150 à 300 minutes d’activité modérée par semaine, et du renforcement au moins 2 jours par semaine. ${cite("oms-ap", "OMS")}</p>
      <h2>Fer</h2>
      <p>Les pertes menstruelles augmentent le besoin en fer. Les sources sont la viande, le poisson, les légumineuses et les légumes verts. La vitamine C du repas aide l’absorption du fer végétal. Une fatigue inhabituelle justifie un avis médical, pas une supplémentation au hasard.</p>
      <h2>Énergie disponible</h2>
      <p>Manger trop peu par rapport à la dépense peut perturber le cycle, l’os et la récupération. Une aménorrhée, des fractures de fatigue ou une fatigue persistante doivent être évaluées par un médecin. Ce site ne pose pas ce diagnostic. Une sèche très restrictive n’est pas un objectif de santé.</p>
      <h2>Grossesse et post-partum</h2>
      <p>L’OMS indique que les femmes enceintes et en post-partum doivent viser les recommandations d’activité selon leurs possibilités. ${cite("oms-ap", "OMS")} L’EFSA propose un apport en eau un peu plus élevé pendant la grossesse et l’allaitement : environ 300 mL de plus par jour pendant la grossesse, et environ 700 mL de plus pendant l’allaitement. ${cite("efsa-eau", "EFSA")} Tout programme pendant la grossesse se décide avec le professionnel qui suit la grossesse. Les sports à risque de chute ou de choc sont à éviter. Les besoins en protéines et en micronutriments changent aussi : ils se discutent avec ce professionnel, pas à partir d’un calculateur général.</p>
      <h2>Ménopause</h2>
      <p>Le renforcement et l’activité portante aident l’os et le muscle. Les protéines restent importantes. L’Anses a publié des repères alimentaires pour les femmes dès la ménopause et les hommes de plus de 65 ans. ${cite("anses-seniors", "Anses, 2019")}</p>
      <div class="callout"><strong>Avant de commencer.</strong> Consultez un médecin en cas de grossesse, de post-partum, de trouble du cycle, de fatigue inhabituelle ou de maladie.</div>
      ${sources(`${cite("oms-ap", "OMS")}, ${cite("efsa-eau", "EFSA")}, ${cite("anses-seniors", "Anses, 2019")}.`)}
    `,
  },
  {
    slug: "profil-endurance",
    title: "Profil endurance",
    section: "Profils",
    description: "Nutrition et entraînement pour la course, le vélo et les sports d’endurance.",
    body: `
      <p class="kicker">Profil</p>
      <h1>Sports d’endurance</h1>
      <figure class="figure portrait"><img src="/images/profil-endurance.jpg" alt="Illustration d’une femme qui court"><figcaption>En endurance, les glucides suivent la durée et l’intensité des séances.</figcaption></figure>
      <p>En endurance, la disponibilité en glucides suit la charge. La position ACSM propose environ 5 à 7 g/kg/j pour un entraînement modéré d’environ 1 heure par jour, 6 à 10 g/kg/j pour 1 à 3 heures par jour, et 8 à 12 g/kg/j pour des charges très élevées. ${cite("acsm-nut", "Thomas et al., 2016")}</p>
      <h2>Avant, pendant, après</h2>
      <ul>
        <li>Avant un effort de plus de 60 minutes : 1 à 4 g/kg de glucides dans les 1 à 4 heures précédentes. ${cite("acsm-nut", "ACSM")}</li>
        <li>Pendant un effort intense de plus de 60 à 70 minutes : environ 30 à 60 g de glucides par heure. ${cite("issn-timing", "ISSN")}</li>
        <li>Après : glucides et protéines pour refaire les réserves et réparer.</li>
        <li>Si deux séances exigeantes sont séparées de moins de 4 heures, l’ISSN propose une recharge plus rapide, autour de 1,2 g/kg/h de glucides. ${cite("issn-timing", "ISSN")}</li>
      </ul>
      <h2>Protéines et renforcement</h2>
      <p>L’ISSN indique que les sportifs d’endurance doivent d’abord couvrir leurs glucides, et que les protéines aident à limiter les dommages musculaires et à récupérer. La fourchette de 1,4 à 2,0 g/kg/j reste un repère utile. ${cite("issn-prot", "ISSN")} Deux séances de renforcement par semaine aident aussi la santé générale. ${cite("oms-ap", "OMS")}</p>
      <h2>Hydratation</h2>
      <p>Sur les sorties longues, buvez régulièrement. Par forte chaleur, les besoins augmentent. Évitez de boire uniquement de très grandes quantités d’eau pure pendant plusieurs heures. ${cite("efsa-eau", "EFSA")}</p>
      <h2>Semaine d’un pratiquant régulier</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Jour</th><th>Exemple</th></tr></thead>
        <tbody>
          <tr><td>2 ou 3 jours</td><td>Sortie d’endurance, durée adaptée au niveau</td></tr>
          <tr><td>2 jours</td><td>Renforcement simple : squat, fente, gainage, tirage</td></tr>
          <tr><td>1 jour</td><td>Sortie plus longue, avec boisson et glucides si elle dépasse 60 à 70 minutes</td></tr>
          <tr><td>1 ou 2 jours</td><td>Repos ou mobilité</td></tr>
        </tbody>
      </table></div>
      ${goldenRules()}
      ${safetyBlock("course")}
      ${safetyBlock("squat")}
      ${safetyBlock("fente")}
      ${safetyBlock("planche")}
      ${safetyBlock("rowing")}
      <h2>Fer</h2>
      <p>Les sports d’endurance, surtout chez les femmes, justifient une attention au fer. Un bilan se fait avec un médecin, pas par une supplémentation systématique.</p>
      ${sources(`${cite("acsm-nut", "ACSM, 2016")}, ${cite("issn-timing", "ISSN")}, ${cite("issn-prot", "ISSN")}, ${cite("oms-ap", "OMS")}, ${cite("efsa-eau", "EFSA")}.`)}
    `,
  },
  {
    slug: "profil-vegetarien",
    title: "Profil végétarien",
    section: "Profils",
    description: "Alimentation végétarienne ou végétalienne et sport : protéines, fer, oméga-3 et vitamine B12.",
    body: `
      <p class="kicker">Profil</p>
      <h1>Végétarien ou végétalien</h1>
      <figure class="figure portrait"><img src="/images/profil-vegetarien.jpg" alt="Illustration d’une femme qui tient un bol de légumineuses, céréales et légumes"><figcaption>Un bol varié peut réunir légumineuses, céréales, légumes et graines.</figcaption></figure>
      <p>L’Anses a publié en 2025 des repères pour les personnes qui excluent tout ou partie des aliments d’origine animale. Une alimentation végétarienne bien construite peut couvrir les protéines chez l’adulte, hors situations particulières comme la grossesse, le grand âge ou une activité physique très élevée, qui demandent plus d’attention. ${cite("anses-veg", "Anses, 2025")}</p>
      <h2>Protéines</h2>
      <p>Associez légumineuses, céréales, soja, et, si vous en consommez, œufs et produits laitiers. Répartissez les sources sur la journée. Si vous vous entraînez pour le muscle, visez la fourchette ISSN de 1,4 à 2,0 g/kg/j, en surveillant que le volume alimentaire reste digeste. ${cite("issn-prot", "ISSN")}</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Repas</th><th>Exemple végétarien</th><th>Exemple végétalien</th></tr></thead>
        <tbody>
          <tr><td>Petit-déjeuner</td><td>Flocons, lait, fruit, œuf</td><td>Flocons, boisson de soja enrichie, fruit, purée de fruits à coque</td></tr>
          <tr><td>Déjeuner</td><td>Lentilles, riz, légumes, yaourt</td><td>Pois chiches, semoule, légumes, huile de colza</td></tr>
          <tr><td>Dîner</td><td>Omelette, pommes de terre, salade</td><td>Tofu, quinoa, légumes, graines</td></tr>
        </tbody>
      </table></div>
      <h2>Points de vigilance de l’Anses</h2>
      <p>L’Anses souligne la difficulté à couvrir certains oméga-3, EPA et DHA, et la vitamine D chez les végétariens. Chez les végétaliens s’ajoutent la vitamine B12 et le zinc chez les hommes. ${cite("anses-veg", "Anses, 2025")}</p>
      <ul>
        <li><strong>Vitamine B12</strong> : elle vient des aliments d’origine animale. La référence Anses est de 4 µg/j chez l’adulte. Une complémentation est nécessaire en cas d’alimentation végétalienne. ${cite("anses-b12", "Anses")}</li>
        <li><strong>Fer</strong> : légumineuses, tofu, graines, légumes verts, avec une source de vitamine C.</li>
        <li><strong>Oméga-3</strong> : huiles de colza et de noix, noix. Les EPA et DHA restent difficiles à couvrir sans poisson ni complément adapté.</li>
        <li><strong>Calcium</strong> : produits laitiers si vous en consommez, eaux calciques, tofu au calcium, légumes.</li>
        <li><strong>Iode</strong> : sel iodé, et sources adaptées selon le mode d’alimentation.</li>
      </ul>
      <div class="callout"><strong>Grossesse, enfant, maladie.</strong> Une alimentation végétalienne dans ces situations doit être suivie par un professionnel de santé.</div>
      ${sources(`${cite("anses-veg", "Anses, 2025")}, ${cite("anses-b12", "Anses")}, ${cite("issn-prot", "ISSN")}.`)}
    `,
  },
];
