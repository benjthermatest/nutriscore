import { fig, cite, sources } from "./helpers.js";

export const goalPages = [
  {
    slug: "prise-de-masse",
    title: "Prise de masse",
    section: "Objectifs",
    description: "Prise de masse : surplus calorique, protéines, entraînement, progression, masse propre ou sale, menus et semaine type.",
    body: `
      <p class="kicker">Objectif</p>
      <h1>Prise de masse</h1>
      ${fig("/images/masse-seche-repas.jpg", "Deux assiettes : à gauche un repas plus copieux avec riz, poulet, pain et légumes, à droite un repas plus léger avec poisson, pommes de terre et beaucoup de légumes", "À gauche, une assiette de prise de masse. À droite, une assiette de sèche. Les deux gardent protéines, féculents et légumes.")}
      <p>L’ISSN indique que les régimes visant surtout la masse maigre reposent sur un surplus calorique durable, qui soutient les processus anaboliques et la hausse des charges d’entraînement. La composition et l’ampleur du surplus, la présence d’un entraînement et le niveau du pratiquant influencent la nature des gains. ${cite("issn-diet", "ISSN, Aragon et al., 2017")}</p>
      <p>Une prise de masse n’est pas une obligation de santé. Elle a du sens si l’objectif est d’augmenter la force ou la masse musculaire, ou si le poids est trop bas. Une personne déjà en surpoids n’a en général pas besoin d’un surplus pour progresser en force au début.</p>

      <h2>Surplus calorique</h2>
      <p>Un surplus modeste, de l’ordre de 5 à 15 % au-dessus de la dépense estimée, est un point de départ prudent pour une prise de masse dite propre. Ce pourcentage est un repère pratique de programmation, pas une valeur officielle de l’Anses. L’ISSN note que des surplus plus importants peuvent convenir davantage à des débutants, qui progressent plus vite, et à des personnes dont la dépense hors sport est élevée. Des surplus plus petits conviennent souvent mieux aux pratiquants avancés, plus exposés à un gain de masse grasse si le surplus est agressif. L’ISSN précise aussi que ce cadre n’est pas universel : certains débutants ont besoin d’un petit surplus, certains pratiquants avancés d’un surplus plus grand. ${cite("issn-diet", "ISSN")}</p>
      <p>Le calculateur du site propose environ +10 % comme point de départ. Suivez ensuite la tendance, pas une seule pesée.</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Observation sur 2 à 3 semaines</th><th>Ajustement prudent</th></tr></thead>
        <tbody>
          <tr><td>Le poids ne bouge pas, les charges progressent peu</td><td>Ajoutez environ 150 à 250 kcal par jour, surtout en féculents et en repas.</td></tr>
          <tr><td>Le poids monte lentement, le tour de taille reste stable, les charges montent</td><td>Gardez le même apport.</td></tr>
          <tr><td>Le tour de taille monte vite alors que les charges stagnent</td><td>Réduisez un peu le surplus et vérifiez le sommeil et le volume d’entraînement.</td></tr>
          <tr><td>L’appétit baisse et les séances deviennent lourdes</td><td>Ne forcez pas un très gros surplus. Revenez à des repas plus simples et plus fréquents.</td></tr>
        </tbody>
      </table></div>
      <p>Pesez-vous dans les mêmes conditions, par exemple le matin, puis regardez la moyenne de la semaine. Le poids du jour varie avec l’eau, le sel et les glucides.</p>

      <h2>Protéines</h2>
      <p>Visez 1,4 à 2,0 g/kg/j, répartis en prises de 20 à 40 g, environ toutes les 3 à 4 heures. ${cite("issn-prot", "ISSN, 2017")} Au-delà, le surplus de protéines n’est pas nécessaire pour la plupart des gens et prend la place des glucides utiles à l’entraînement. Les aliments suffisent : œufs, laitages, poisson, volaille, viande, tofu, tempeh, légumineuses. Une poudre de protéines peut dépanner, elle n’est pas obligatoire. ${cite("issn-prot", "ISSN")}</p>

      <h2>Glucides et lipides</h2>
      <p>Les glucides soutiennent les séances de musculation et le volume d’entraînement. Les lipides restent présents pour l’énergie et les acides gras indispensables. Une base simple : protéines fixées, lipides autour de 25 à 35 % de l’énergie en période de prise de masse sportive, glucides pour le reste. Ce partage est un outil de programmation. L’Anses, pour l’adulte en population générale, situe plutôt les lipides entre 35 et 40 % de l’apport énergétique. ${cite("anses-lip", "Anses")}</p>
      <p>Si manger assez est difficile, augmentez d’abord les portions de féculents, ajoutez une cuillère d’huile, un laitage, des fruits à coque, et une collation. Les aliments très gras et sucrés montent vite les calories, mais ils rassasient peu longtemps et n’améliorent pas la qualité de l’assiette.</p>

      <h2>Entraînement et progression</h2>
      <p>La masse se construit avec une surcharge progressive. Un débutant peut progresser avec 3 séances corps entier. Un pratiquant intermédiaire peut passer à 4 séances. ${cite("acsm-force", "ACSM, 2009")} Notez les charges. Quand toutes les séries atteignent le haut de la fourchette avec une bonne technique, augmentez légèrement la charge, souvent de 2 à 10 % selon l’ACSM.</p>
      <ul>
        <li>Gardez les mouvements de base : squat ou fente, poussée, tirage, charnière de hanche, gainage.</li>
        <li>Laissez au moins un jour entre deux séances dures du même groupe musculaire au début.</li>
        <li>Dormez suffisamment. L’AASM et la Sleep Research Society recommandent 7 heures ou plus par nuit chez l’adulte de 18 à 60 ans. ${cite("sommeil", "AASM et SRS, 2015")}</li>
        <li>Le cardio peut rester présent pour la santé, sans empêcher de manger assez. ${cite("oms-ap", "OMS")}</li>
      </ul>

      <h2>Masse propre ou masse sale</h2>
      <div class="table-wrap"><table>
        <thead><tr><th></th><th>Masse propre</th><th>Masse sale</th></tr></thead>
        <tbody>
          <tr><td>Surplus</td><td>Modeste et suivi</td><td>Large, peu contrôlé</td></tr>
          <tr><td>Aliments</td><td>Repas structurés, aliments peu transformés</td><td>Beaucoup d’aliments très denses, gras et sucrés</td></tr>
          <tr><td>Résultat probable</td><td>Gain plus lent, moins de gras</td><td>Gain de poids plus rapide, davantage de masse grasse</td></tr>
          <tr><td>Pour qui</td><td>La plupart des pratiquants</td><td>Parfois utilisé chez des personnes très maigres qui peinent à manger, mais ce n’est pas un modèle de santé</td></tr>
        </tbody>
      </table></div>
      <div class="callout"><strong>Pas de prise de masse extrême.</strong> Manger très au-dessus de ses besoins augmente surtout la masse grasse. Une personne en sous-poids doit d’abord voir un médecin, car une maigreur peut avoir une cause médicale.</div>

      <h2>Exemple de journée, environ 2 800 kcal</h2>
      <p>Cet exemple est illustratif. Il ne correspond pas à un besoin individuel. Les quantités dépendent du poids, de la dépense et de l’appétit. Adaptez-les avec le <a href="/outils.html">calculateur</a>.</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Repas</th><th>Exemple</th><th>Rôle</th></tr></thead>
        <tbody>
          <tr><td>Petit-déjeuner</td><td>Flocons d’avoine, lait ou boisson enrichie, banane, œufs ou yaourt</td><td>Protéines et glucides pour démarrer la journée</td></tr>
          <tr><td>Déjeuner</td><td>Riz ou pâtes, poulet ou lentilles, légumes, huile d’olive, fruit</td><td>Repas principal, facile à augmenter en féculents</td></tr>
          <tr><td>Collation</td><td>Pain complet, fromage ou houmous, fruit à coque</td><td>Combler l’écart entre deux repas</td></tr>
          <tr><td>Dîner</td><td>Pommes de terre, poisson ou tofu, légumes, laitage</td><td>Protéines et glucides après la journée</td></tr>
          <tr><td>Si besoin</td><td>Yaourt et flocons, ou un repas supplémentaire simple</td><td>Utile si le poids ne monte pas</td></tr>
        </tbody>
      </table></div>

      <h2>Semaine d’entraînement</h2>
      <p>Reprenez le programme débutant ou intermédiaire de la page <a href="/programmes.html">programmes</a>. En prise de masse, une semaine simple peut ressembler à ceci :</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Jour</th><th>Séance</th></tr></thead>
        <tbody>
          <tr><td>Lundi</td><td>Renforcement corps entier ou bas du corps</td></tr>
          <tr><td>Mardi</td><td>Marche, 30 minutes si possible</td></tr>
          <tr><td>Mercredi</td><td>Renforcement</td></tr>
          <tr><td>Jeudi</td><td>Repos ou mobilité</td></tr>
          <tr><td>Vendredi</td><td>Renforcement</td></tr>
          <tr><td>Samedi</td><td>Activité plaisir, sans épuiser la récupération</td></tr>
          <tr><td>Dimanche</td><td>Repos</td></tr>
        </tbody>
      </table></div>
      <p>Si vous êtes mince et que manger est difficile, lisez aussi le <a href="/profil-prise-de-masse.html">profil prise de masse</a>.</p>
      ${sources(`${cite("issn-diet", "ISSN, 2017")}, ${cite("issn-prot", "ISSN, 2017")}, ${cite("acsm-force", "ACSM, 2009")}, ${cite("anses-lip", "Anses")}, ${cite("sommeil", "AASM et SRS, 2015")}, ${cite("oms-ap", "OMS")}.`)}
    `,
  },
  {
    slug: "seche",
    title: "Sèche",
    section: "Objectifs",
    description: "Sèche : déficit, préservation du muscle, cardio, recharge, plans types.",
    body: `
      <p class="kicker">Objectif</p>
      <h1>Sèche</h1>
      ${fig("/images/masse-seche-repas.jpg", "Deux assiettes : à gauche un repas de prise de masse plus copieux, à droite un repas de sèche avec poisson, pommes de terre et beaucoup de légumes", "Une assiette de sèche garde les protéines, une portion de féculent et une grande part de légumes.")}
      <p>Une sèche vise à réduire la masse grasse en gardant autant de muscle que possible. L’ISSN indique que la perte de graisse repose sur un déficit calorique durable. Ce déficit peut être quotidien, ou réparti de façon non linéaire sur la semaine. Plus la masse grasse de départ est élevée, plus le déficit peut être marqué. Chez les personnes déjà minces, une perte plus lente préserve mieux la masse maigre. ${cite("issn-diet", "ISSN, 2017")}</p>
      <p>Une sèche sportive n’est pas le bon cadre pour une personne malade, enceinte, en situation d’obésité non suivie, ou présentant un trouble alimentaire. Dans ces cas, le point de départ est un avis médical. Voir le <a href="/profil-obesite.html">profil obésité</a>.</p>

      <h2>Déficit</h2>
      <p>Un déficit d’environ 10 à 20 % sous la dépense estimée est un cadre prudent pour la plupart des adultes en bonne santé. Le calculateur du site propose environ −15 %, sans descendre sous l’estimation du métabolisme de repos. L’ISSN cite, pour des pratiquants, l’exemple de Garthe et ses collègues : une perte d’environ 0,7 % du poids corporel par semaine a mieux préservé la masse maigre qu’une perte d’environ 1,4 %. Helms et ses collègues ont suggéré un rythme de 0,5 à 1,0 % du poids par semaine pour des culturistes en préparation. ${cite("issn-diet", "ISSN")} Ces chiffres viennent du contexte sportif. Ils ne sont pas une consigne pour une personne malade ou en situation d’obésité, qui relève d’un suivi.</p>
      <p>La HAS, dans la prise en charge de l’obésité, rappelle qu’un bilan énergétique négatif est nécessaire pour perdre du poids, et donne comme exemple qu’un déficit de 500 à 1 000 kcal par jour permet une perte attendue de 0,5 à 1 kg par semaine, présentée comme un rythme souhaitable. ${cite("has-obesite", "HAS, 2022")} Cet exemple ne remplace pas une prise en charge personnalisée.</p>

      <h2>Préserver le muscle</h2>
      <ul>
        <li>Gardez la musculation. C’est le signal qui dit au corps de conserver le muscle. ${cite("issn-diet", "ISSN")}</li>
        <li>Montez les protéines. L’ISSN indique que 1,4 à 2,0 g/kg/j conviennent à la plupart des personnes qui s’entraînent, et que 2,3 à 3,1 g/kg/j peuvent être nécessaires pour maximiser la rétention de masse maigre chez des sujets entraînés en période hypocalorique. ${cite("issn-prot", "ISSN, 2017")}</li>
        <li>Évitez les déficits très agressifs si vous êtes déjà mince.</li>
        <li>Gardez des glucides autour des séances, pour tenir l’entraînement.</li>
        <li>Dormez suffisamment. ${cite("sommeil", "AASM")}</li>
      </ul>

      <h2>Cardio</h2>
      <p>Le cardio augmente la dépense et aide à tenir le déficit sans trop baisser l’alimentation. Commencez par la marche. Gardez le renforcement au moins 2 fois par semaine. ${cite("oms-ap", "OMS")} Le cardio ne remplace ni le déficit, ni la musculation, si l’objectif est de garder le muscle. ${cite("issn-diet", "ISSN")}</p>

      <h2>Recharge</h2>
      <p>Une recharge, ou refeed, est une hausse temporaire des glucides et des calories, souvent autour du maintien, pendant une journée. Elle peut aider l’entraînement et l’adhérence chez certaines personnes. Elle n’est pas obligatoire. Elle ne doit pas devenir une journée sans limite. L’ISSN note que la restriction intermittente n’a pas montré d’avantage net sur la restriction quotidienne pour la composition corporelle. Le choix d’un déficit linéaire ou non linéaire dépend donc surtout de la préférence, de la tolérance et de l’objectif. ${cite("issn-diet", "ISSN")}</p>
      <p>Exemple pratique, non obligatoire : six jours au déficit prévu, un jour proche du maintien, avec davantage de féculents et les mêmes protéines. Si le poids ne baisse plus sur plusieurs semaines, revoyez d’abord les portions et la marche, plutôt que d’ajouter des jours de recharge.</p>

      <h2>Ce qu’il faut éviter</h2>
      <ul>
        <li>Les régimes très restrictifs, déconseillés notamment dans la prise en charge de l’obésité. ${cite("has-obesite", "HAS")}</li>
        <li>La suppression complète d’un macronutriment sans suivi. L’ISSN indique qu’un large éventail d’approches peut fonctionner si le déficit est tenu. ${cite("issn-diet", "ISSN")}</li>
        <li>La déshydratation volontaire.</li>
        <li>Les séances de cardio à jeun poussées à l’extrême.</li>
        <li>Les compléments « brûleurs de graisse » présentés comme une solution rapide.</li>
      </ul>

      <h2>Exemple de journée</h2>
      <p>Exemple illustratif, sans quantité individuelle. Les portions se règlent avec le <a href="/outils.html">calculateur</a> et le suivi du poids.</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Repas</th><th>Exemple</th></tr></thead>
        <tbody>
          <tr><td>Petit-déjeuner</td><td>Yaourt, flocons d’avoine, fruit, œuf</td></tr>
          <tr><td>Déjeuner</td><td>Grande portion de légumes, poisson ou tofu, portion modérée de féculent</td></tr>
          <tr><td>Collation</td><td>Fromage blanc ou fruit, selon la faim</td></tr>
          <tr><td>Dîner</td><td>Légumes, volaille ou légumineuses, pommes de terre ou pain complet</td></tr>
        </tbody>
      </table></div>
      <p>Gardez les légumes, les fruits et une source de protéines à chaque repas. Réduire seulement les féculents jusqu’à les supprimer rend souvent les séances plus difficiles.</p>

      <h2>Semaine type</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Jour</th><th>Contenu</th></tr></thead>
        <tbody>
          <tr><td>Lundi</td><td>Renforcement corps entier</td></tr>
          <tr><td>Mardi</td><td>Marche rapide, 30 à 45 minutes</td></tr>
          <tr><td>Mercredi</td><td>Renforcement</td></tr>
          <tr><td>Jeudi</td><td>Marche et mobilité</td></tr>
          <tr><td>Vendredi</td><td>Renforcement</td></tr>
          <tr><td>Samedi</td><td>Activité plaisir : vélo, natation, marche longue</td></tr>
          <tr><td>Dimanche</td><td>Repos, ou marche facile</td></tr>
        </tbody>
      </table></div>
      <p>Si la fatigue monte, le sommeil baisse ou les charges chutent nettement, réduisez le déficit. Une sèche qui détruit l’entraînement et le sommeil n’est pas une sèche réussie.</p>
      <p>Pour une perte de poids liée à un surpoids ou une obésité, lisez d’abord le <a href="/profil-obesite.html">profil dédié</a>. Pour une perte de gras chez un adulte en bonne santé, le <a href="/profil-perte-de-gras.html">profil perte de gras</a> résume les priorités.</p>
      ${sources(`${cite("issn-diet", "ISSN, 2017")}, ${cite("issn-prot", "ISSN, 2017")}, ${cite("oms-ap", "OMS")}, ${cite("has-obesite", "HAS, 2022")}, ${cite("sommeil", "AASM et SRS, 2015")}.`)}
    `,
  },
];
