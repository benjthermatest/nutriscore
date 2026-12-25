import { fig, cite, sources } from "./helpers.js";

export const nutritionPages = [
  {
    slug: "nutrition",
    title: "Nutrition",
    section: "Nutrition",
    description: "Les bases de la nutrition pour le sport : énergie, macronutriments, micronutriments, hydratation et rythme des repas.",
    body: `
      <p class="kicker">Nutrition</p>
      <h1>Les bases, sans jargon inutile</h1>
      <p class="lead">La nutrition du sport repose d’abord sur une alimentation suffisante, variée et adaptée à la dépense. Les détails viennent ensuite : protéines, glucides autour de l’effort, hydratation, puis éventuellement un complément.</p>
      ${fig("/images/assiette-macros.jpg", "Assiette illustrée séparant poulet, œufs et lentilles, riz pain et pommes de terre, huile, avocat et fruits à coque", "Une assiette simple : une source de protéines, une source de glucides, un peu de lipides de qualité, et des légumes.")}
      <nav class="toc" aria-label="Sommaire nutrition">
        <strong>Dans cette partie</strong>
        <ol>
          <li><a href="/calories.html">Calories et balance énergétique</a></li>
          <li><a href="/macronutriments.html">Protéines, glucides et lipides</a></li>
          <li><a href="/micronutriments.html">Vitamines, minéraux et fibres</a></li>
          <li><a href="/hydratation.html">Hydratation</a></li>
          <li><a href="/timing-repas.html">Horaires des repas</a></li>
          <li><a href="/aliments.html">Guide des aliments, portions et substitutions</a></li>
          <li><a href="/ou-manger.html">Maison, travail, restaurant, voyage et petit budget</a></li>
          <li><a href="/besoins-energie.html">Calculer le métabolisme, la dépense et les macros</a></li>
          <li><a href="/nutrition-generale.html">Nutrition générale : vitamines, digestion, étiquettes et quotidien</a></li>
        </ol>
      </nav>
      <section class="section">
        <h2>Les repères alimentaires utiles en France</h2>
        <p>Santé publique France recommande notamment au moins 5 fruits et légumes par jour, au moins 2 fois par semaine des légumes secs, au moins un féculent complet par jour, du poisson deux fois par semaine dont un poisson gras, 2 produits laitiers par jour, une petite poignée de fruits à coque non salés, et de privilégier les huiles de colza, de noix et d’olive. Elle recommande aussi de limiter la charcuterie à 150 g par semaine et les viandes hors volaille à 500 g par semaine. ${cite("spf", "Santé publique France")}</p>
        <p>L’eau est la boisson recommandée. Les boissons sucrées doivent être limitées. L’alcool, s’il est consommé, est limité à 2 verres par jour maximum et pas tous les jours, sans dépasser 10 verres par semaine. ${cite("spf", "Santé publique France")}</p>
        ${fig("/images/groupes-aliments.jpg", "Illustration de légumes, fruits, pain complet, lentilles, saumon, yaourt, noix, huile et eau", "Les groupes d’aliments des repères français, montrés simplement.")}
      </section>
      <section class="section" id="astuces">
        <h2>Astuces alimentaires rapides</h2>
        <ul>
          <li>Préférez le fruit entier au jus : les jus sont très sucrés et pauvres en fibres. ${cite("spf", "Santé publique France")}</li>
          <li>Associez une source de vitamine C au fer des légumineuses : la vitamine C facilite l’absorption du fer non héminique. ${cite("anses-vitc", "Anses")}</li>
          <li>Les légumes surgelés nature comptent dans les fruits et légumes du jour. ${cite("spf", "Santé publique France")}</li>
          <li>Sur une étiquette, les trois premiers ingrédients sont ceux présents en plus grande quantité. ${cite("ue-etiquetage", "UE 1169/2011")}</li>
        </ul>
        <p>Les guides complets sur les vitamines, la digestion, les étiquettes et le petit budget font partie de l’accès complet. <a href="/acces.html">Voir l’offre</a>.</p>
      </section>
      ${sources(`${cite("spf", "Santé publique France, recommandations adultes, 2019")}, ${cite("anses-vitc", "Anses, vitamine C")}, ${cite("ue-etiquetage", "règlement UE 1169/2011")}.`)}
    `,
  },
  {
    slug: "calories",
    title: "Calories",
    section: "Nutrition",
    description: "Comprendre les calories, la dépense énergétique et la balance entre apports et dépenses.",
    body: `
      <p class="kicker">Nutrition</p>
      <h1>Calories et balance énergétique</h1>
      ${fig("/images/assiette-macros.jpg", "Assiette illustrée séparant des aliments riches en protéines, en glucides et en lipides", "Les calories viennent surtout des protéines, des glucides, des lipides, et de l’alcool s’il est consommé.")}
      <p>Une calorie alimentaire, au sens courant, est une kilocalorie : l’énergie nécessaire pour élever d’un degré la température d’un kilogramme d’eau. Les étiquettes en France indiquent l’énergie en kilojoules et en kilocalories.</p>
      <p>Les facteurs d’Atwater, utilisés pour l’étiquetage, attribuent en moyenne 4 kcal par gramme aux protéines, 4 kcal par gramme aux glucides, 9 kcal par gramme aux lipides et 7 kcal par gramme à l’alcool. Ce sont des moyennes d’énergie métabolisable, pas une mesure individuelle.</p>
      <h2>D’où vient la dépense</h2>
      <ul>
        <li><strong>Métabolisme de repos</strong> : l’énergie du corps au repos, estimée notamment par l’équation de Mifflin-St Jeor. ${cite("mifflin", "Mifflin et al., 1990")}</li>
        <li><strong>Effet thermique des aliments</strong> : le coût de la digestion, plus élevé pour les protéines.</li>
        <li><strong>Activité physique</strong> : sport, marche, travail, gestes du quotidien.</li>
        <li><strong>Thermogenèse hors exercice</strong> : mouvements spontanés, posture, fidgeting.</li>
      </ul>
      <p>L’Anses rappelle que le besoin énergétique se calcule en multipliant le métabolisme de base par le niveau d’activité physique, le NAP. Pour estimer les besoins de la population française, l’Anses a repris un NAP médian de 1,63, issu de mesures par eau doublement marquée chez des adultes en bonne santé, et rapporté par le SACN. Ce NAP médian correspond à un niveau d’activité faible. ${cite("anses-macro", "Anses, 2016")}</p>
      <h2>Lire une étiquette</h2>
      <p>En France, l’énergie est indiquée pour 100 g ou 100 ml, et parfois par portion. Comparez des aliments proches sur la même base. Une portion réelle peut être plus grande que la portion de l’étiquette. Les fibres, le sel et les sucres aident aussi à juger la qualité, pas seulement les calories.</p>
      <h2>Ce qui fait varier le poids sans changer la graisse</h2>
      <ul>
        <li>Le sel et les repas riches en glucides retiennent de l’eau.</li>
        <li>Le transit et le contenu digestif changent d’un jour à l’autre.</li>
        <li>Une séance longue peut baisser temporairement le poids par la sueur.</li>
        <li>Le cycle menstruel peut modifier la rétention d’eau chez certaines femmes.</li>
      </ul>
      <h2>Maintien, surplus, déficit</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Situation</th><th>Ce qui se passe</th><th>Repère prudent</th></tr></thead>
          <tbody>
            <tr><td>Maintien</td><td>Les apports couvrent la dépense sur la durée.</td><td>Le poids reste globalement stable, hors variations d’eau et de glycogène.</td></tr>
            <tr><td>Prise de masse</td><td>Un surplus soutenu aide à construire de la masse maigre, avec l’entraînement. ${cite("issn-diet", "ISSN")}</td><td>Un surplus modeste limite le gain de gras. Voir <a href="/prise-de-masse.html">prise de masse</a>.</td></tr>
            <tr><td>Sèche</td><td>La perte de graisse demande un déficit durable. ${cite("issn-diet", "ISSN")}</td><td>Un déficit modéré préserve mieux la masse maigre qu’une restriction sévère. Voir <a href="/seche.html">sèche</a>.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="callout"><strong>À retenir.</strong> Le poids du jour varie avec l’eau, le sel, les glucides et le transit. On juge une tendance sur plusieurs semaines, pas sur une pesée.</div>
      <p><a href="/besoins-energie.html">Calculer une estimation de vos besoins</a></p>
      ${sources(`${cite("mifflin", "Mifflin et al., 1990")}, ${cite("anses-macro", "Anses, 2016")}, ${cite("issn-diet", "ISSN, Aragon et al., 2017")}.`)}
    `,
  },
  {
    slug: "macronutriments",
    title: "Macronutriments",
    section: "Nutrition",
    description: "Rôle, sources et repères pour les protéines, les glucides et les lipides.",
    body: `
      <p class="kicker">Nutrition</p>
      <h1>Protéines, glucides et lipides</h1>
      ${fig("/images/assiette-macros.jpg", "Assiette en trois parties montrant des aliments riches en protéines, en glucides et en lipides", "Bleu : protéines. Corail : glucides. Vert : lipides. Les légumes entourent l’assiette.")}
      <h2>Protéines</h2>
      <p>Les protéines fournissent les acides aminés nécessaires aux tissus, aux enzymes et à la réparation. Neuf acides aminés sont indispensables : histidine, isoleucine, leucine, lysine, méthionine, phénylalanine, thréonine, tryptophane et valine. ${cite("anses-macro", "Anses")}</p>
      <p>Pour l’adulte en bonne santé, l’Anses retient 0,83 g/kg/j, et 10 à 20 % de l’apport énergétique. Après 65 ans, la référence passe à 1 g/kg/j. ${cite("anses-prot", "Anses")} ${cite("anses-seniors", "Anses, 2019")}</p>
      <p>Pour la plupart des personnes qui s’entraînent, l’ISSN indique que 1,4 à 2,0 g/kg/j suffisent pour construire ou maintenir la masse musculaire. Une dose de 0,25 g/kg, ou 20 à 40 g de protéines de bonne qualité, toutes les 3 à 4 heures, est une répartition pratique. ${cite("issn-prot", "ISSN, Jäger et al., 2017")}</p>
      <p>Sources utiles : œufs, produits laitiers, poissons, viandes, volailles, tofu, tempeh, légumineuses, céréales. Les protéines végétales se complètent sur la journée si les sources sont variées.</p>
      <h2>Glucides</h2>
      <p>Les glucides sont le carburant principal des efforts intenses et du cerveau. L’Anses fixe, pour l’adulte, un intervalle de 40 à 55 % de l’apport énergétique, et recommande de ne pas dépasser 100 g/j de sucres totaux hors lactose et galactose. ${cite("anses-macro", "Anses, 2016")}</p>
      <p>Pour les sportifs, les besoins suivent la charge d’entraînement. La position commune ACSM, Academy of Nutrition and Dietetics et Dietitians of Canada propose des ordres de grandeur : 3 à 5 g/kg/j pour une activité légère, 5 à 7 g/kg/j pour un programme modéré d’environ 1 heure par jour, 6 à 10 g/kg/j pour un programme d’endurance de 1 à 3 heures par jour, et 8 à 12 g/kg/j pour des charges très élevées. ${cite("acsm-nut", "Thomas, Erdman, Burke, 2016")}</p>
      <p>Privilégiez les féculents complets, les fruits, les légumineuses et les légumes. Limitez les sucres libres : l’OMS recommande moins de 10 % de l’énergie, et idéalement moins de 5 %. ${cite("oms-alim", "OMS")}</p>
      <h2>Lipides</h2>
      <p>Les lipides fournissent de l’énergie, participent aux membranes et permettent l’absorption des vitamines A, D, E et K. L’Anses retient 35 à 40 % de l’apport énergétique pour l’adulte, avec des acides gras saturés totaux à 12 % ou moins. Les apports satisfaisants sont de 4 % de l’énergie pour l’acide linoléique, 1 % pour l’acide alpha-linolénique, et 250 mg de DHA plus 250 mg d’EPA. ${cite("anses-lip", "Anses")}</p>
      <p>L’OMS, dans une approche de santé publique, recommande de limiter les graisses totales à 30 % ou moins, les saturées à moins de 10 % et les trans à moins de 1 %, en préférant les graisses insaturées. ${cite("oms-alim", "OMS")} Les deux cadres ne sont pas identiques : l’Anses vise aussi la couverture des acides gras indispensables dans l’alimentation française. En pratique, la qualité compte autant que le pourcentage : huiles de colza, de noix et d’olive, poissons gras, fruits à coque, plutôt que charcuteries et fritures fréquentes.</p>
      <h2>Exemple d’assiette</h2>
      <ul>
        <li>La moitié de l’assiette en légumes.</li>
        <li>Un quart en féculent, de préférence complet.</li>
        <li>Un quart en protéine : poisson, œufs, volaille, légumineuses, tofu.</li>
        <li>Une cuillère d’huile, ou une petite poignée de noix.</li>
        <li>Un fruit, un produit laitier, de l’eau.</li>
      </ul>
      ${sources(`${cite("anses-prot", "Anses, protéines")}, ${cite("anses-macro", "Anses, macronutriments")}, ${cite("anses-lip", "Anses, lipides")}, ${cite("issn-prot", "ISSN, 2017")}, ${cite("acsm-nut", "ACSM, 2016")}, ${cite("oms-alim", "OMS, alimentation saine")}.`)}
    `,
  },
  {
    slug: "micronutriments",
    title: "Micronutriments",
    section: "Nutrition",
    description: "Vitamines, minéraux et fibres : rôles, sources alimentaires et points de vigilance.",
    body: `
      <p class="kicker">Nutrition</p>
      <h1>Micronutriments et fibres</h1>
      ${fig("/images/micronutriments.jpg", "Illustration de lait, œuf, épinards, orange, saumon, lentilles et soleil", "Lait et œuf, légumes verts, agrume, poisson, légumineuses et soleil : des sources simples de micronutriments.")}
      <p>Les vitamines et minéraux ne fournissent pas d’énergie, mais ils permettent le métabolisme, la contraction musculaire, l’immunité, l’os et le transport de l’oxygène. Une alimentation variée couvre la plupart des besoins. Les compléments ne remplacent pas cette base, sauf indication précise, comme la vitamine B12 en cas d’alimentation végétalienne. ${cite("anses-veg", "Anses, 2025")}</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Nutriment</th><th>Rôle utile au sport</th><th>Sources simples</th><th>Point de vigilance</th></tr></thead>
          <tbody>
            <tr><td>Fer</td><td>Transport de l’oxygène</td><td>Viande, poisson, légumineuses, légumes verts</td><td>Les femmes réglées, les végétariens et les sportifs d’endurance sont plus exposés à un déficit. Un dosage se discute avec un médecin.</td></tr>
            <tr><td>Calcium</td><td>Os, contraction musculaire</td><td>Produits laitiers, eaux calciques, certains végétaux</td><td>Santé publique France propose 2 produits laitiers par jour. ${cite("spf", "SPF")}</td></tr>
            <tr><td>Vitamine D</td><td>Os, fonction musculaire</td><td>Soleil, poissons gras, aliments enrichis</td><td>Le statut est souvent bas en hiver. Une supplémentation relève d’un avis médical.</td></tr>
            <tr><td>Vitamine B12</td><td>Sang, système nerveux</td><td>Aliments d’origine animale</td><td>Référence Anses : 4 µg/j chez l’adulte. Indispensable à complémenter si l’alimentation est végétalienne. ${cite("anses-b12", "Anses")}</td></tr>
            <tr><td>Magnésium</td><td>Énergie, muscle</td><td>Fruits à coque, légumineuses, céréales complètes, cacao</td><td>Un déficit se corrige d’abord par l’alimentation.</td></tr>
            <tr><td>Iode</td><td>Thyroïde</td><td>Produits de la mer, sel iodé, produits laitiers</td><td>Santé publique France conseille de privilégier le sel iodé. ${cite("spf", "SPF")}</td></tr>
            <tr><td>Vitamine C</td><td>Antioxydant, absorption du fer végétal</td><td>Fruits et légumes</td><td>Un fruit ou un légume cru au cours du repas aide l’absorption du fer non héminique.</td></tr>
            <tr><td>Oméga-3</td><td>EPA et DHA</td><td>Poissons gras, huiles de colza et de noix</td><td>Deux poissons par semaine, dont un gras. ${cite("spf", "SPF")}</td></tr>
          </tbody>
        </table>
      </div>
      <h2>Fibres</h2>
      <p>L’Anses retient un apport satisfaisant de 30 g de fibres par jour chez l’adulte. Une réduction du risque de maladies cardiovasculaires, de diabète de type 2 et de certains cancers est observée parfois dès 25 g/j, et de façon plus concordante vers 30 g/j. ${cite("anses-fibres", "Anses")} Les fibres viennent des fruits, légumes, légumineuses et céréales complètes. Une hausse trop rapide peut ballonner : augmentez progressivement et buvez.</p>
      <h2>Sel</h2>
      <p>L’OMS recommande moins de 5 g de sel par jour, soit moins de 2 g de sodium. ${cite("oms-alim", "OMS")} Le sport prolongé et la chaleur augmentent les pertes de sodium, mais cela ne justifie pas une alimentation très salée au quotidien.</p>
      ${sources(`${cite("spf", "Santé publique France")}, ${cite("anses-b12", "Anses, vitamine B12")}, ${cite("anses-veg", "Anses, régimes végétariens, 2025")}, ${cite("anses-fibres", "Anses, fibres")}, ${cite("oms-alim", "OMS")}.`)}
    `,
  },
  {
    slug: "hydratation",
    title: "Hydratation",
    section: "Nutrition",
    description: "Besoins en eau au quotidien et pendant l’effort, sans excès ni restriction.",
    body: `
      <p class="kicker">Nutrition</p>
      <h1>Hydratation</h1>
      ${fig("/images/hydratation.jpg", "Gourde, verre d’eau et personne qui boit après avoir marché", "L’eau reste la boisson de base, avant, pendant et après l’effort.")}
      <p>L’EFSA fixe un apport satisfaisant en eau totale de 2,0 L/j pour les femmes et 2,5 L/j pour les hommes, à partir de 14 ans. Ce total comprend l’eau de boisson, les autres boissons et l’eau des aliments. Il vaut pour une température modérée et une activité physique modérée, avec un NAP de 1,6. Les mêmes valeurs s’appliquent aux personnes âgées. ${cite("efsa-eau", "EFSA, 2010")}</p>
      <p>Pendant la grossesse, l’EFSA propose d’ajouter environ 300 mL/j. Pendant l’allaitement, environ 700 mL/j de plus que l’apport de la femme non allaitante. ${cite("efsa-eau", "EFSA")}</p>
      <h2>Pendant le sport</h2>
      <ul>
        <li>Buvez selon la soif lors des efforts courts, dans un climat tempéré.</li>
        <li>Si l’effort dépasse environ 60 minutes, surtout s’il est intense, l’ISSN indique un apport de glucides d’environ 30 à 60 g par heure, dans une boisson à 6–8 % de glucides, en particulier au-delà de 70 minutes. ${cite("issn-timing", "ISSN, 2017")}</li>
        <li>La chaleur, l’humidité et une forte sudation augmentent les besoins. L’EFSA rappelle que les pertes liées à l’exercice et à la chaleur peuvent être importantes et doivent être remplacées, avec les électrolytes perdus. ${cite("efsa-eau", "EFSA")}</li>
        <li>Une urine jaune très foncée, des maux de tête ou une baisse nette de performance peuvent signaler un déficit. Une prise de poids pendant l’effort, des nausées ou un gonflement peuvent signaler un excès d’eau.</li>
      </ul>
      <div class="callout"><strong>Hyponatrémie.</strong> Boire de très grandes quantités d’eau pure pendant un effort très long peut diluer le sodium sanguin. L’EFSA décrit ce risque d’intoxication par l’eau. Pour les efforts longs, une boisson contenant un peu de sodium et de glucides est plus adaptée que l’eau seule en grande quantité. ${cite("efsa-eau", "EFSA")}</div>
      <p>Santé publique France rappelle que l’eau est la seule boisson recommandée, et que le thé, le café sans excès et les infusions non sucrées peuvent aussi contribuer à l’apport. ${cite("spf", "Santé publique France")}</p>
      ${sources(`${cite("efsa-eau", "EFSA, 2010")}, ${cite("issn-timing", "ISSN, Kerksick et al., 2017")}, ${cite("spf", "Santé publique France")}.`)}
    `,
  },
  {
    slug: "timing-repas",
    title: "Horaires des repas",
    section: "Nutrition",
    description: "Répartition des protéines, repas autour de l’entraînement et glucides selon la durée de l’effort.",
    body: `
      <p class="kicker">Nutrition</p>
      <h1>Quand manger</h1>
      ${fig("/images/assiette-macros.jpg", "Assiette avec une source de protéines, des féculents et des lipides", "Autour de l’entraînement, l’assiette garde les mêmes familles d’aliments. C’est surtout la quantité de glucides qui suit la durée de l’effort.")}
      <p>Le total de la journée compte plus que l’heure exacte. L’ISSN indique toutefois que des prises de protéines régulièrement espacées, environ toutes les 3 à 4 heures, soutiennent mieux la synthèse des protéines musculaires qu’une seule grosse prise. ${cite("issn-prot", "ISSN, 2017")} ${cite("issn-timing", "ISSN, 2017")}</p>
      <h2>Autour de la séance</h2>
      <ul>
        <li><strong>Avant</strong> : un repas digeste 2 à 3 heures avant, avec glucides et protéines. Si l’effort dure plus de 60 minutes, 1 à 4 g/kg de glucides dans les 1 à 4 heures qui précèdent est un repère de la position ACSM pour les sportifs. ${cite("acsm-nut", "ACSM, 2016")}</li>
        <li><strong>Pendant</strong> : inutile pour une séance courte. Au-delà de 60 à 70 minutes d’effort intense, 30 à 60 g de glucides par heure. ${cite("issn-timing", "ISSN")}</li>
        <li><strong>Après</strong> : des protéines de bonne qualité, 20 à 40 g, et des glucides si la séance a vidé une partie du glycogène. L’effet anabolisant de l’exercice dure au moins 24 heures, donc le repas suivant compte aussi. ${cite("issn-prot", "ISSN")}</li>
        <li><strong>Avant le sommeil</strong> : 30 à 40 g de caséine peuvent augmenter la synthèse protéique nocturne. ${cite("issn-prot", "ISSN")}</li>
      </ul>
      <h2>Récupération rapide</h2>
      <p>Si moins de 4 heures séparent deux séances exigeantes, l’ISSN propose une recharge glucidique d’environ 1,2 g/kg/h, ou 0,8 g/kg/h de glucides avec 0,2 à 0,4 g/kg/h de protéines. ${cite("issn-timing", "ISSN")}</p>
      <h2>Fréquence des repas et poids</h2>
      <p>Hors contexte sportif, changer seulement le nombre de repas a un effet limité sur la perte de poids. La régularité aide surtout l’appétit, la satiété et l’organisation. ${cite("issn-timing", "ISSN")} Évitez de sauter des repas si cela conduit ensuite à des prises alimentaires peu contrôlées.</p>
      <h2>Matin, midi et soir</h2>
      <ul>
        <li><strong>Matin</strong> : un petit-déjeuner aide si vous avez faim ou si la matinée est longue. Il peut contenir un féculent, une protéine et un fruit. Il n’est pas obligatoire si vous n’avez pas faim et que le reste de la journée est suffisant.</li>
        <li><strong>Midi</strong> : l’assiette repère fonctionne bien : légumes, féculent, protéine, un peu de matière grasse.</li>
        <li><strong>Soir</strong> : manger le soir ne fait pas grossir à lui seul. C’est le total de la journée qui compte. Un dîner digeste, avec protéines et légumes, convient à la plupart des gens.</li>
        <li><strong>Collation</strong> : utile en cas de faim réelle, de séance éloignée du repas, ou d’appétit faible. Inutile si elle s’ajoute sans faim.</li>
      </ul>
      <h2>Horaires décalés</h2>
      <p>Travail de nuit, service du soir ou journée très longue : gardez trois prises structurées, même si elles ne tombent pas aux heures habituelles. Placez la prise la plus complète dans les heures qui suivent le réveil de votre journée, et une source de protéines à chaque prise. Évitez de remplacer tous les repas par un grignotage continu.</p>
      <h2>Jeûne intermittent</h2>
      <p>Le jeûne intermittent regroupe plusieurs organisations, par exemple une fenêtre alimentaire plus courte dans la journée. L’ISSN indique que la restriction intermittente n’a pas montré d’avantage net sur la restriction quotidienne pour la composition corporelle. Le déficit, les protéines et la musculation restent les leviers principaux. ${cite("issn-diet", "ISSN")}</p>
      <ul>
        <li>Ce n’est pas une obligation pour perdre du gras.</li>
        <li>Une fenêtre trop courte peut rendre difficile d’atteindre les protéines et l’énergie de l’entraînement.</li>
        <li>Il est déconseillé en cas de trouble alimentaire, de grossesse, de diabète traité, ou chez l’adolescent, sans avis médical.</li>
        <li>Si vous le pratiquez, gardez des repas complets pendant la fenêtre, plutôt qu’un seul repas très pauvre.</li>
      </ul>
      ${sources(`${cite("issn-prot", "ISSN, protéines, 2017")}, ${cite("issn-timing", "ISSN, nutrient timing, 2017")}, ${cite("issn-diet", "ISSN, 2017")}, ${cite("acsm-nut", "ACSM, 2016")}.`)}
    `,
  },
  {
    slug: "besoins-energie",
    title: "Calcul des besoins",
    section: "Nutrition",
    description: "Estimer le métabolisme de repos, la dépense totale et une répartition des macronutriments.",
    body: `
      <p class="kicker">Nutrition</p>
      <h1>Calculer ses besoins</h1>
      ${fig("/images/semaine-programme.jpg", "Semaine illustrée alternant renforcement, marche et sommeil", "Le besoin estimé dépend aussi de la semaine réelle : séances, marche et repos.")}
      <p>Une estimation utile se fait en trois temps : métabolisme de repos, dépense totale, puis répartition des macronutriments. Le résultat reste une estimation. Le suivi du poids, de l’énergie et des performances permet ensuite d’ajuster.</p>
      <h2>1. Métabolisme de repos</h2>
      <p>L’équation de Mifflin-St Jeor, établie chez 498 adultes, s’écrit : ${cite("mifflin", "Mifflin et al., 1990")}</p>
      <ul>
        <li>Hommes : 10 × poids (kg) + 6,25 × taille (cm) − 5 × âge + 5</li>
        <li>Femmes : 10 × poids (kg) + 6,25 × taille (cm) − 5 × âge − 161</li>
      </ul>
      <p>L’Anses note que plusieurs équations, dont Mifflin-St Jeor, Harris-Benedict et Schofield, sont considérées comme satisfaisantes de manière comparable par l’EFSA. ${cite("anses-macro", "Anses")}</p>
      <h2>2. Dépense totale</h2>
      <p>On multiplie le métabolisme de repos par un facteur d’activité. Les facteurs ci-dessous sont des estimations pratiques largement utilisées. Ils ne sont pas une mesure individuelle, et l’Anses raisonne plutôt en NAP, rapport entre dépense sur 24 heures et métabolisme de base. ${cite("anses-macro", "Anses")}</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Niveau</th><th>Facteur pratique</th><th>Exemple</th></tr></thead>
          <tbody>
            <tr><td>Sédentaire</td><td>1,2</td><td>Peu de marche, travail assis</td></tr>
            <tr><td>Légèrement actif</td><td>1,375</td><td>Marche quotidienne, sport léger 1 à 3 fois par semaine</td></tr>
            <tr><td>Modérément actif</td><td>1,55</td><td>Sport 3 à 5 fois par semaine</td></tr>
            <tr><td>Actif</td><td>1,725</td><td>Entraînement presque quotidien</td></tr>
            <tr><td>Très actif</td><td>1,9</td><td>Travail physique et entraînement intense</td></tr>
          </tbody>
        </table>
      </div>
      <h2>3. Répartir les macronutriments</h2>
      <ol>
        <li>Fixer les protéines selon le profil : 0,83 g/kg/j pour l’adulte peu actif, 1,4 à 2,0 g/kg/j si l’on s’entraîne pour le muscle. ${cite("anses-prot", "Anses")} ${cite("issn-prot", "ISSN")}</li>
        <li>Garder une part suffisante de lipides. Pour un adulte, l’Anses situe les lipides entre 35 et 40 % de l’énergie. En nutrition sportive, on descend parfois vers 20 à 30 % pour laisser de la place aux glucides, sans descendre trop bas.</li>
        <li>Attribuer le reste de l’énergie aux glucides.</li>
      </ol>
      <p>Exemple de lecture, sans valeur individuelle : une dépense estimée de 2 400 kcal, 140 g de protéines et 80 g de lipides laisse 2 400 − 560 − 720 = 1 120 kcal, soit 280 g de glucides.</p>
      <p><a class="btn btn-primary" href="/outils.html">Utiliser le calculateur</a></p>
      ${sources(`${cite("mifflin", "Mifflin et al., 1990")}, ${cite("anses-macro", "Anses")}, ${cite("anses-prot", "Anses")}, ${cite("issn-prot", "ISSN")}.`)}
    `,
  },
];
