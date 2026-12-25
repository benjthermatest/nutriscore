import { cite, fig, sources } from "./helpers.js";

const rappel = `<div class="callout"><strong>Rappel.</strong> Ces pages informent. Elles ne remplacent pas un médecin ni un diététicien, surtout en cas de maladie, de grossesse, de traitement, de trouble digestif ou d’objectif de poids important.</div>`;

export const generalNutritionPages = [
  {
    slug: "nutrition-generale",
    title: "Nutrition générale",
    section: "Nutrition",
    description: "Guides de nutrition générale : vitamines, digestion, étiquettes, hydratation et repas du quotidien.",
    body: `
      <p class="kicker">Accès complet</p>
      <h1>Nutrition générale et santé au quotidien</h1>
      <p class="lead">Ces guides complètent la nutrition du sport. Ils reprennent les repères de l’Anses, de l’OMS, de l’EFSA, de Santé publique France et de la HAS.</p>
      ${rappel}
      <div class="grid cols-2">
        <article class="card"><h2>Vitamines et minéraux</h2><p>Vitamine D, B12, fer, magnésium, oméga-3, calcium, potassium et zinc.</p><a href="/vitamines-mineraux.html">Lire le guide</a></article>
        <article class="card"><h2>Digestion et fibres</h2><p>Fibres, aliments fermentés et confort digestif.</p><a href="/digestion.html">Lire le guide</a></article>
        <article class="card"><h2>Étiquettes, sucres, sel et graisses</h2><p>Liste d’ingrédients, Nutri-Score, aliments ultra-transformés et santé cardiovasculaire.</p><a href="/etiquettes.html">Lire le guide</a></article>
        <article class="card"><h2>Eau, caféine et alcool</h2><p>Hydratation et énergie au quotidien.</p><a href="/boissons-energie.html">Lire le guide</a></article>
        <article class="card"><h2>Nutrition pratique</h2><p>Petit budget, batch cooking, profils végétarien et flexitarien, bureau, horaires décalés et âges.</p><a href="/nutrition-quotidien.html">Lire le guide</a></article>
      </div>
      <p>L’ensemble fait partie du forfait 20 € qu'une seule fois — accès à vie.</p>
    `,
  },
  {
    slug: "vitamines-mineraux",
    title: "Vitamines et minéraux",
    section: "Nutrition",
    description: "Vitamine D, B12, fer, magnésium, oméga-3, calcium, potassium et zinc : rôles, aliments et repères officiels.",
    body: `
      <p class="kicker">Nutrition générale</p>
      <h1>Vitamines, minéraux et micronutriments clés</h1>
      ${fig("/images/micronutriments.jpg", "Lait, œuf, épinards, orange, saumon et lentilles, sources courantes de vitamines et minéraux", "Les besoins se couvrent d’abord dans l’assiette. Un complément se discute quand un déficit est probable.")}
      ${rappel}
      <p>Les références ci-dessous sont celles de l’Anses pour l’adulte. Une référence n’est pas une prescription individuelle. ${cite("anses-vitamines", "Anses")}</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Nutriment</th><th>Rôle</th><th>Aliments du quotidien</th><th>Repère adulte</th></tr></thead>
        <tbody>
          <tr><td>Vitamine D</td><td>Os, calcium, muscle</td><td>Poissons gras, jaune d’œuf, aliments enrichis, soleil selon la saison</td><td>Apport satisfaisant 15 µg/j. ${cite("anses-vitamines", "Anses")}</td></tr>
          <tr><td>Vitamine B12</td><td>Sang, système nerveux</td><td>Aliments d’origine animale</td><td>Apport satisfaisant 4 µg/j. À complémenter si l’alimentation est végétalienne. ${cite("anses-b12", "Anses")}</td></tr>
          <tr><td>Fer</td><td>Transport de l’oxygène</td><td>Viande, poisson, légumineuses, légumes verts, avec un fruit ou légume riche en vitamine C</td><td>Référence 11 mg/j, ou 16 mg/j si les pertes menstruelles sont élevées. ${cite("anses-vitamines", "Anses")}</td></tr>
          <tr><td>Magnésium</td><td>Énergie, muscle, enzymes</td><td>Fruits à coque, céréales complètes, légumineuses, cacao, certaines eaux</td><td>Apport satisfaisant 380 mg/j chez l’homme et 300 mg/j chez la femme. ${cite("anses-vitamines", "Anses")}</td></tr>
          <tr><td>Oméga-3</td><td>ALA, EPA et DHA</td><td>Huiles de colza et de noix, poissons gras</td><td>ALA 1 % de l’énergie, EPA 250 mg/j, DHA 250 mg/j. Deux poissons par semaine, dont un gras. ${cite("anses-lip", "Anses")} ${cite("spf", "SPF")}</td></tr>
          <tr><td>Calcium</td><td>Os, contraction musculaire</td><td>Produits laitiers, eaux calciques, certains légumes, légumineuses, fruits à coque</td><td>Référence 1 000 mg/j de 18 à 24 ans, puis 950 mg/j. ${cite("anses-vitamines", "Anses")}</td></tr>
          <tr><td>Potassium</td><td>Nerfs, muscle, cœur, tension</td><td>Légumes, fruits, légumineuses, produits laitiers</td><td>Apport satisfaisant 3 500 mg/j. ${cite("anses-vitamines", "Anses")} ${cite("efsa-potassium", "EFSA")}</td></tr>
          <tr><td>Zinc</td><td>Immunité, enzymes</td><td>Viande, fromage, légumineuses, poissons, fruits de mer</td><td>Avec 300 mg de phytates : 9,4 mg/j chez l’homme et 7,5 mg/j chez la femme. ${cite("anses-vitamines", "Anses")}</td></tr>
        </tbody>
      </table></div>
      <p>Un dosage de fer ou de vitamine D se décide avec un médecin. Les compléments de magnésium ont une limite de sécurité distincte de l’apport alimentaire : l’Anses fixe cette limite à 250 mg/j pour le magnésium ajouté. ${cite("anses-vitamines", "Anses")}</p>
      ${sources(`${cite("anses-vitamines", "Anses, références vitamines et minéraux")}, ${cite("anses-b12", "Anses, B12")}, ${cite("anses-lip", "Anses, lipides")}, ${cite("spf", "Santé publique France")}, ${cite("efsa-potassium", "EFSA, potassium")}.`)}
    `,
  },
  {
    slug: "digestion",
    title: "Digestion, fibres et microbiote",
    section: "Nutrition",
    description: "Fibres, aliments fermentés et confort digestif, avec le repère Anses de 30 g de fibres par jour.",
    body: `
      <p class="kicker">Nutrition générale</p>
      <h1>Digestion, fibres et microbiote intestinal</h1>
      ${rappel}
      <p>L’Anses retient un apport satisfaisant de 30 g de fibres par jour chez l’adulte. Une réduction du risque de maladies cardiovasculaires, de diabète de type 2 et de certains cancers est observée parfois dès 25 g/j, et de façon plus concordante vers 30 g/j. ${cite("anses-fibres", "Anses")}</p>
      <h2>Où trouver les fibres</h2>
      <ul>
        <li>Fruits et légumes, au moins 5 portions par jour. ${cite("spf", "Santé publique France")}</li>
        <li>Légumes secs au moins deux fois par semaine. ${cite("spf", "SPF")}</li>
        <li>Féculents complets, pain complet, avoine, plutôt qu’uniquement des versions raffinées.</li>
        <li>Fruits à coque non salés, en petite poignée.</li>
      </ul>
      <p>Augmentez les fibres progressivement et buvez. Une hausse trop rapide ballonne souvent. Les fibres des aliments entiers restent la base. Un complément de fibres ne remplace pas ces aliments.</p>
      <h2>Aliments fermentés</h2>
      <p>Yaourt, certains fromages, choucroute ou autres légumes lactofermentés apportent des micro-organismes vivants lorsqu’ils n’ont pas été pasteurisés après fermentation. Ils peuvent faire partie d’une alimentation variée. Ils ne soignent pas à eux seuls un trouble digestif. Santé publique France propose 2 produits laitiers par jour, ce qui peut inclure un yaourt. ${cite("spf", "SPF")}</p>
      <h2>Confort digestif</h2>
      <ul>
        <li>Mangez à un rythme assez régulier, sans sauter systématiquement un repas.</li>
        <li>Mâchez et laissez le repas durer, surtout si vous mangez vite au bureau.</li>
        <li>Limitez les boissons très sucrées et l’alcool, qui peuvent gêner le confort digestif chez certaines personnes.</li>
        <li>Repérez les aliments qui vous gênent vraiment, sans supprimer des groupes entiers sans avis.</li>
      </ul>
      <div class="callout">Douleur qui dure, sang dans les selles, perte de poids involontaire, vomissements ou fièvre : consultez un médecin. Ces signes ne se règlent pas avec un changement d’alimentation seul.</div>
      <p>Le microbiote intestinal varie beaucoup d’une personne à l’autre. Les fibres, les végétaux variés et une alimentation peu centrée sur les produits ultra-transformés sont les leviers alimentaires les plus simples. Santé publique France recommande de limiter les aliments ultra-transformés. ${cite("spf", "Santé publique France")}</p>
      ${sources(`${cite("anses-fibres", "Anses, fibres")}, ${cite("spf", "Santé publique France, 2019")}.`)}
    `,
  },
  {
    slug: "etiquettes",
    title: "Étiquettes, sucres, sel et graisses",
    section: "Nutrition",
    description: "Lire une étiquette : sucres, sel, graisses, Nutri-Score, aliments ultra-transformés NOVA et santé cardiovasculaire.",
    body: `
      <p class="kicker">Nutrition générale</p>
      <h1>Glycémie, sucres, sel, graisses et étiquettes</h1>
      ${rappel}
      <h2>Lire une étiquette</h2>
      <ol>
        <li>La liste d’ingrédients est écrite par ordre de poids décroissant. Le premier ingrédient est le plus présent.</li>
        <li>Comparez pour 100 g ou 100 ml, pas seulement par portion. Une portion réelle peut être plus grande que celle de l’emballage.</li>
        <li>Regardez les sucres, le sel, les acides gras saturés et les fibres.</li>
        <li>Le Nutri-Score, quand il est affiché, résume la qualité nutritionnelle de A à E. Santé publique France conseille de s’en servir pour limiter les produits D et E. ${cite("spf", "Santé publique France")}</li>
        <li>Une liste très longue, avec plusieurs additifs, oriente souvent vers un aliment ultra-transformé.</li>
      </ol>
      <h2>Sucres et glycémie</h2>
      <p>L’OMS recommande de réduire les sucres libres à moins de 10 % de l’apport énergétique, et idéalement moins de 5 %. Les sucres libres comprennent les sucres ajoutés, ainsi que ceux du miel, des sirops et des jus. ${cite("oms-alim", "OMS")}</p>
      <p>L’Anses recommande de ne pas dépasser 100 g de sucres totaux par jour chez l’adulte, hors lactose et galactose. ${cite("anses-sucres", "Anses")} Les boissons sucrées comptent beaucoup, parce qu’elles apportent du sucre sans rassasier autant qu’un aliment solide. Santé publique France demande de les limiter. ${cite("spf", "SPF")}</p>
      <p>La glycémie se mesure et s’interprète dans un cadre médical. Un repas avec fibres, protéines et féculent peu sucré est en général plus rassasiant qu’une boisson sucrée seule. Ce n’est pas un traitement du diabète.</p>
      <h2>Sel</h2>
      <p>L’OMS recommande moins de 5 g de sel par jour. ${cite("oms-alim", "OMS")} La HAS reprend ce repère, moins de 5 g/j, dans ses conseils de prévention cardiovasculaire. ${cite("has-cardio", "HAS, 2026")} Le sel se cache dans le pain, la charcuterie, les fromages, les sauces et beaucoup de plats préparés. Goûtez avant de resaler, et utilisez herbes et épices.</p>
      <h2>Graisses</h2>
      <p>L’OMS recommande de ramener les acides gras saturés à 10 % de l’énergie, et les acides gras trans à 1 % au plus, en préférant les graisses insaturées. ${cite("oms-graisses", "OMS, 2023")} L’Anses situe les lipides totaux entre 35 et 40 % de l’énergie chez l’adulte, avec des acides gras saturés totaux à 12 % au plus. ${cite("anses-lip", "Anses")} Les deux repères se rejoignent sur la qualité : huile d’olive, colza, noix, poissons gras, plutôt que charcuterie, viennoiseries et fritures fréquentes.</p>
      <h2>Aliments ultra-transformés et NOVA</h2>
      <p>La classification NOVA range les aliments selon leur degré de transformation. Le groupe 4 correspond aux aliments ultra-transformés. Santé publique France recommande de limiter les boissons sucrées, les aliments gras, sucrés, salés et ultra-transformés, et de privilégier le fait maison quand c’est possible. ${cite("spf", "Santé publique France")} L’Anses souligne que NOVA a des limites de classement et ne suffit pas, à elle seule, à construire une recommandation. ${cite("anses-nova", "Anses")} En pratique, NOVA aide à repérer un produit très formulé. Le Nutri-Score et la liste d’ingrédients restent utiles à côté.</p>
      <h2>Santé cardiovasculaire</h2>
      <p>La HAS propose, en prévention primaire, des conseils proches du PNNS : fruits et légumes, féculents complets, fruits à coque, poisson, légumes secs, huiles d’olive et de colza, moins de sel, moins de produits sucrés, moins d’aliments ultra-transformés, et un alcool limité. ${cite("has-cardio", "HAS, 2026")} Un suivi médical reste nécessaire si un risque cardiovasculaire est déjà connu.</p>
      ${sources(`${cite("spf", "Santé publique France")}, ${cite("oms-alim", "OMS")}, ${cite("oms-graisses", "OMS, 2023")}, ${cite("anses-sucres", "Anses, sucres")}, ${cite("anses-lip", "Anses, lipides")}, ${cite("anses-nova", "Anses, aliments ultra-transformés")}, ${cite("has-cardio", "HAS, 2026")}.`)}
    `,
  },
  {
    slug: "boissons-energie",
    title: "Hydratation, caféine, alcool et énergie",
    section: "Nutrition",
    description: "Hydratation au quotidien, caféine, alcool et énergie, avec les repères EFSA, OMS et Santé publique France.",
    body: `
      <p class="kicker">Nutrition générale</p>
      <h1>Hydratation, caféine, alcool et énergie</h1>
      ${fig("/images/hydratation.jpg", "Gourde et verre d’eau pour l’hydratation au quotidien", "L’eau reste la boisson de base. Le café et le thé non sucrés peuvent aussi compter, sans excès.")}
      ${rappel}
      <h2>Hydratation</h2>
      <p>L’EFSA fixe un apport satisfaisant en eau totale de 2,0 L/j pour les femmes et 2,5 L/j pour les hommes. Ce total comprend l’eau des boissons et celle des aliments. ${cite("efsa-eau", "EFSA, 2010")} Santé publique France rappelle que l’eau est la boisson recommandée. ${cite("spf", "SPF")} Les détails pendant le sport sont sur la page <a href="/hydratation.html">Hydratation</a>.</p>
      <h2>Caféine</h2>
      <p>L’EFSA indique que des apports jusqu’à 400 mg de caféine par jour, répartis dans la journée, ne soulèvent pas de problème de sécurité pour les adultes en bonne santé, hors grossesse. Pendant la grossesse, le repère est de 200 mg/j. Une dose de 100 mg peut déjà gêner le sommeil chez certaines personnes, surtout près du coucher. ${cite("efsa-cafeine", "EFSA")}</p>
      <p>Le café, le thé, les sodas au cola et les boissons énergisantes comptent tous. Santé publique France demande de limiter les boissons énergisantes. ${cite("spf", "SPF")} Pour le sommeil, une caféine tardive peut encore réduire le temps de sommeil. ${cite("cafeine-sommeil", "Drake et al., 2013")}</p>
      <h2>Alcool</h2>
      <p>Santé publique France recommande, si l’on boit, au maximum 2 verres par jour, pas tous les jours, et pas plus de 10 verres par semaine. ${cite("spf", "SPF")} La HAS reprend un plafond de 10 verres par semaine et 2 verres par jour dans ses conseils cardiovasculaires. ${cite("has-cardio", "HAS, 2026")} L’alcool apporte environ 7 kcal par gramme, peut gêner le sommeil, et n’aide pas la récupération. Il n’y a pas de quantité d’alcool présentée ici comme utile à la santé.</p>
      <h2>Énergie au quotidien</h2>
      <ul>
        <li>Un petit-déjeuner ou un premier repas avec un féculent, une protéine et un fruit tient souvent mieux qu’une boisson sucrée seule.</li>
        <li>La caféine peut masquer la fatigue. Elle ne remplace ni le sommeil ni un repas.</li>
        <li>Une baisse d’énergie qui dure, un essoufflement ou une soif inhabituelle méritent un avis médical.</li>
      </ul>
      ${sources(`${cite("efsa-eau", "EFSA, eau")}, ${cite("efsa-cafeine", "EFSA, caféine")}, ${cite("spf", "Santé publique France")}, ${cite("has-cardio", "HAS, 2026")}, ${cite("cafeine-sommeil", "Drake et al., 2013")}.`)}
    `,
  },
  {
    slug: "nutrition-quotidien",
    title: "Nutrition pratique au quotidien",
    section: "Nutrition",
    description: "Courses à petit budget, batch cooking, végétarien, flexitarien, travail de bureau, horaires décalés et nutrition selon l’âge.",
    body: `
      <p class="kicker">Nutrition générale</p>
      <h1>Nutrition pratique pour tous les profils</h1>
      ${rappel}
      <h2>Courses malines à petit budget</h2>
      <ul>
        <li>Base peu chère : œufs, lentilles, pois chiches, flocons d’avoine, riz, pâtes, légumes de saison, fruits de saison, conserves de tomates ou de légumineuses, poisson en conserve au naturel.</li>
        <li>Les surgelés nature, sans sauce, gardent les légumes disponibles hors saison.</li>
        <li>Comparez le prix au kilo, et le Nutri-Score quand deux produits se ressemblent. ${cite("spf", "Santé publique France")}</li>
        <li>Une liste courte évite les achats gras, sucrés ou salés pris par fatigue.</li>
      </ul>
      <h2>Repas rapides et batch cooking simple</h2>
      <p>Une fois dans la semaine, cuisez une céréale, une légumineuse ou des œufs, et rôtissez une plaque de légumes. Assemblez ensuite des bols différents : la même base, une sauce au yaourt ou à l’huile de colza, un fruit. Cela réduit le recours aux plats ultra-transformés les soirs pressés. Santé publique France conseille de privilégier le fait maison quand c’est possible. ${cite("spf", "SPF")}</p>
      <h2>Végétarien et flexitarien</h2>
      <p>L’Anses indique qu’une alimentation végétarienne bien construite peut couvrir les besoins de l’adulte, avec plus d’attention pour la vitamine B12, le fer, le zinc et les oméga-3. ${cite("anses-veg", "Anses, 2025")} Une alimentation végétalienne demande une vitamine B12 complémentaire. ${cite("anses-b12", "Anses")}</p>
      <p>Le flexitarien garde une base végétale et mange viande ou poisson moins souvent. Santé publique France recommande des légumes secs au moins deux fois par semaine, et du poisson deux fois par semaine dont un gras. ${cite("spf", "SPF")} Le guide déjà présent sur le site détaille le profil végétarien : <a href="/profil-vegetarien.html">sport végétarien</a>.</p>
      <h2>Bureau et horaires décalés</h2>
      <ul>
        <li>Préparez une boîte : féculent, protéine, légumes, fruit. Ajoutez une poignée de fruits à coque si le repas est loin.</li>
        <li>Gardez une gourde. L’eau reste la boisson recommandée. ${cite("spf", "SPF")}</li>
        <li>En horaires décalés, gardez un vrai repas avant la prise de poste et un repas plus léger si la nuit coupe l’appétit. Évitez de faire de la caféine le seul soutien de fin de nuit. ${cite("efsa-cafeine", "EFSA")}</li>
        <li>Le sommeil reste un pilier de la récupération. ${cite("sommeil", "AASM")}</li>
      </ul>
      <h2>Santé générale à tout âge</h2>
      <p>Les repères de base restent proches : aliments peu transformés, fibres, protéines, eau, activité physique. Les besoins changent avec l’âge, la grossesse, une maladie ou un traitement. Après 65 ans, les protéines et le risque de dénutrition demandent une attention particulière. ${cite("hcsp-seniors", "HCSP, 2021")} Voir aussi le <a href="/profil-seniors.html">profil seniors</a>. Pendant la grossesse, les choix se font avec le professionnel qui suit la grossesse.</p>
      <p>La HAS rappelle qu’un conseil alimentaire ne remplace pas une prise en charge quand une maladie est déjà là. ${cite("has-cardio", "HAS, 2026")}</p>
      ${sources(`${cite("spf", "Santé publique France")}, ${cite("anses-veg", "Anses, 2025")}, ${cite("anses-b12", "Anses")}, ${cite("efsa-cafeine", "EFSA")}, ${cite("sommeil", "AASM")}, ${cite("hcsp-seniors", "HCSP")}, ${cite("has-cardio", "HAS, 2026")}.`)}
    `,
  },
];
