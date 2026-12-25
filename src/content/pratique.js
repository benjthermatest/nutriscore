import { fig, cite, sources } from "./helpers.js";

export const pratiquePages = [
  {
    slug: "aliments",
    title: "Guide des aliments",
    section: "Nutrition",
    description: "Quoi manger : protéines, glucides, lipides, fruits, légumes, collations, portions repères et substitutions.",
    body: `
      <p class="kicker">Nutrition</p>
      <h1>Quoi manger, concrètement</h1>
      ${fig("/images/groupes-aliments.jpg", "Illustration de légumes, fruits, pain complet, lentilles, saumon, yaourt, noix, huile et eau", "Les groupes d’aliments se combinent dans l’assiette. Aucun aliment isolé ne fait tout le travail.")}
      <p>Ce guide traduit les repères français en choix de tous les jours. Les quantités en grammes, quand elles sont données, sont des ordres de grandeur pratiques pour lire une assiette. Elles ne remplacent pas un besoin individuel calculé, ni un avis de professionnel.</p>

      <h2>Protéines animales</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Aliment</th><th>Pourquoi il est utile</th><th>Repère pratique</th><th>Substitution simple</th></tr></thead>
        <tbody>
          <tr><td>Œufs</td><td>Protéines complètes, faciles à cuisiner</td><td>2 œufs dans un repas ou une omelette</td><td>Yaourt grec, tofu, ou une portion de poisson</td></tr>
          <tr><td>Yaourt, fromage blanc, skyr</td><td>Protéines et calcium. Santé publique France propose 2 produits laitiers par jour. ${cite("spf", "SPF")}</td><td>Un pot au petit-déjeuner ou en collation</td><td>Boisson de soja enrichie, si vous évitez les laitages</td></tr>
          <tr><td>Volaille</td><td>Protéines, peu de préparation</td><td>Une portion de la taille de la paume, environ</td><td>Poisson, œufs, tofu, lentilles</td></tr>
          <tr><td>Poisson</td><td>Protéines, et oméga-3 pour les poissons gras</td><td>Deux fois par semaine, dont un poisson gras. ${cite("spf", "SPF")}</td><td>Sardines, maquereau, ou œufs plus huile de colza si le poisson manque</td></tr>
          <tr><td>Viande hors volaille</td><td>Protéines, fer</td><td>Limiter à 500 g par semaine. ${cite("spf", "SPF")}</td><td>Volaille, poisson, légumineuses</td></tr>
          <tr><td>Charcuterie</td><td>Pratique, mais salée et transformée</td><td>Limiter à 150 g par semaine. ${cite("spf", "SPF")}</td><td>Jambon de volaille occasionnel, œuf, thon au naturel</td></tr>
        </tbody>
      </table></div>

      <h2>Protéines végétales</h2>
      <p>Les protéines végétales se complètent sur la journée si les sources sont variées. L’Anses indique qu’une alimentation végétarienne bien construite peut couvrir les protéines chez l’adulte, avec plus d’attention pendant la grossesse, le grand âge ou une activité très élevée. ${cite("anses-veg", "Anses, 2025")}</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Aliment</th><th>Usage simple</th><th>Point d’attention</th></tr></thead>
        <tbody>
          <tr><td>Lentilles, pois chiches, haricots</td><td>Plat, salade, soupe. Au moins 2 fois par semaine selon Santé publique France. ${cite("spf", "SPF")}</td><td>Les faire tremper ou choisir des bocaux rincés si le temps manque</td></tr>
          <tr><td>Tofu, tempeh</td><td>Poêlé, en sauce, en dés dans un bol</td><td>Le tofu nature apporte peu de goût seul : ajoutez épices, sauce soja en petite quantité, légumes</td></tr>
          <tr><td>Céréales : pain, riz, pâtes, avoine</td><td>Base du repas, à associer à une légumineuse</td><td>Au moins un féculent complet par jour. ${cite("spf", "SPF")}</td></tr>
          <tr><td>Fruits à coque et graines</td><td>Collation, salade, porridge</td><td>Une petite poignée non salée. ${cite("spf", "SPF")} Ils sont denses en énergie</td></tr>
        </tbody>
      </table></div>

      <h2>Glucides</h2>
      <p>Les glucides soutiennent l’effort intense et le cerveau. L’Anses situe, pour l’adulte, les glucides entre 40 et 55 % de l’apport énergétique, et recommande de ne pas dépasser 100 g par jour de sucres totaux hors lactose et galactose. ${cite("anses-macro", "Anses")}</p>
      <ul>
        <li><strong>À privilégier</strong> : pain complet, avoine, riz, pâtes, pommes de terre, semoule, fruits, légumineuses.</li>
        <li><strong>Autour de l’entraînement</strong> : une portion de féculent avant une séance longue, et des glucides après si la séance a été exigeante. ${cite("issn-timing", "ISSN")}</li>
        <li><strong>À limiter</strong> : boissons sucrées, jus, confiseries. L’OMS recommande de rester sous 10 % de l’énergie en sucres libres, et idéalement sous 5 %. ${cite("oms-alim", "OMS")}</li>
      </ul>
      <p>Une assiette de sport n’a pas besoin d’être sans féculent. En sèche, on réduit souvent la portion, on ne la supprime pas forcément. ${cite("issn-diet", "ISSN")}</p>

      <h2>Lipides</h2>
      <p>Les lipides apportent de l’énergie et permettent d’absorber les vitamines A, D, E et K. L’Anses retient 35 à 40 % de l’énergie pour l’adulte, avec des acides gras saturés à 12 % ou moins. ${cite("anses-lip", "Anses")}</p>
      <ul>
        <li>Huiles de colza, de noix et d’olive. ${cite("spf", "SPF")}</li>
        <li>Poissons gras, fruits à coque, avocat, graines.</li>
        <li>Limiter fritures fréquentes, viennoiseries et charcuteries comme source principale de gras.</li>
      </ul>
      <p>Une cuillère d’huile sur les légumes suffit souvent. Les lipides ne sont pas à supprimer en sèche : ils participent à la satiété et aux apports en acides gras indispensables.</p>

      <h2>Fruits et légumes</h2>
      <p>Santé publique France recommande au moins 5 fruits et légumes par jour. ${cite("spf", "SPF")} Ils apportent fibres, eau, vitamines et minéraux, pour peu de densité énergétique dans la plupart des cas.</p>
      <ul>
        <li>Visez des légumes à chaque repas principal, crus ou cuits.</li>
        <li>Un fruit peut être un dessert, une collation, ou un ajout au petit-déjeuner.</li>
        <li>Les surgelés nature et les conserves sans sauce sucrée dépannent.</li>
        <li>Les jus comptent moins bien qu’un fruit entier : ils rassasient moins et concentrent les sucres.</li>
      </ul>
      <p>L’Anses retient un apport satisfaisant de 30 g de fibres par jour chez l’adulte. ${cite("anses-fibres", "Anses")} Augmentez progressivement pour limiter les ballonnements.</p>

      <h2>Collations utiles</h2>
      <p>Une collation sert à tenir jusqu’au repas suivant, pas à grignoter sans faim. Elle est surtout utile si le déjeuner est loin, si la séance tombe en fin d’après-midi, ou si l’appétit est faible en prise de masse.</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Situation</th><th>Collation simple</th></tr></thead>
        <tbody>
          <tr><td>Faim légère</td><td>Fruit, ou yaourt</td></tr>
          <tr><td>Avant une séance dans 1 à 2 heures</td><td>Banane et yaourt, ou pain et fromage blanc</td></tr>
          <tr><td>Après une séance, si le repas est loin</td><td>Yaourt, fruit, et une poignée de flocons</td></tr>
          <tr><td>Petit budget</td><td>Œuf dur, fruit de saison, pain</td></tr>
          <tr><td>Sans lactose</td><td>Fruit, poignée de noix, ou tartine de houmous</td></tr>
        </tbody>
      </table></div>

      <h2>Portions repères, sans balance</h2>
      <p>Ces repères aident à démarrer. Ils sont pratiques, pas des normes officielles.</p>
      <ul>
        <li>Légumes : la moitié de l’assiette au déjeuner et au dîner.</li>
        <li>Féculent cuit : environ un poing, à ajuster selon la faim et l’entraînement.</li>
        <li>Protéine : environ la paume de la main, ou deux œufs, ou un bol de légumineuses.</li>
        <li>Matière grasse : une cuillère à soupe d’huile, ou une petite poignée de fruits à coque.</li>
        <li>Fruit : une pièce, ou une poignée de fruits rouges.</li>
      </ul>
      <p>Si le poids, la faim ou les performances ne suivent pas la tendance attendue après deux à trois semaines, ajustez les portions de féculents et de matières grasses avant de bouleverser toute l’assiette.</p>

      <h2>Substitutions du quotidien</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Si vous n’avez pas…</th><th>Vous pouvez prendre…</th></tr></thead>
        <tbody>
          <tr><td>Du poulet</td><td>Œufs, thon, tofu, lentilles</td></tr>
          <tr><td>Du riz</td><td>Pommes de terre, pâtes, pain, semoule</td></tr>
          <tr><td>Un yaourt</td><td>Fromage blanc, ou boisson de soja enrichie</td></tr>
          <tr><td>Une salade fraîche</td><td>Légumes surgelés, soupe de légumes, crudités en sachet</td></tr>
          <tr><td>De l’huile d’olive</td><td>Huile de colza, pour varier les acides gras</td></tr>
          <tr><td>Un repas complet</td><td>Un bol : féculent, protéine, légumes, et un fruit</td></tr>
        </tbody>
      </table></div>
      <p>Voir aussi <a href="/timing-repas.html">quand manger</a> et <a href="/ou-manger.html">où manger</a>.</p>
      ${sources(`${cite("spf", "Santé publique France")}, ${cite("anses-macro", "Anses")}, ${cite("anses-lip", "Anses")}, ${cite("anses-fibres", "Anses")}, ${cite("anses-veg", "Anses, 2025")}, ${cite("oms-alim", "OMS")}, ${cite("issn-timing", "ISSN")}, ${cite("issn-diet", "ISSN")}.`)}
    `,
  },
  {
    slug: "ou-manger",
    title: "Où manger",
    section: "Nutrition",
    description: "Manger à la maison, au travail, au restaurant, en voyage, avec un petit budget, et gérer les écarts.",
    body: `
      <p class="kicker">Nutrition</p>
      <h1>Où et dans quel contexte manger</h1>
      ${fig("/images/assiette-macros.jpg", "Assiette illustrée avec protéines, féculents, lipides et légumes", "Le même principe d’assiette s’adapte à la maison, au travail, au restaurant ou en voyage.")}
      <p>Le contexte change le temps, le budget et les choix disponibles. Il ne change pas la base : des repas réguliers, des légumes, une source de protéines, un féculent, et de l’eau. ${cite("spf", "Santé publique France")}</p>

      <h2>À la maison</h2>
      <ul>
        <li>Préparez une base pour deux jours : une casserole de riz ou de lentilles, des légumes lavés, une protéine cuite.</li>
        <li>Gardez des options de secours : œufs, conserves de poisson, légumes surgelés, flocons d’avoine.</li>
        <li>Assaisonnez avec des épices, de l’ail, du citron, plutôt qu’avec beaucoup de sauce toute prête.</li>
        <li>Mangez assis, sans écran si possible, pour mieux remarquer la satiété.</li>
      </ul>

      <h2>Au travail et la gamelle</h2>
      <p>Une gamelle évite souvent le repas pris trop vite. Une boîte simple suffit.</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Élément</th><th>Exemple</th></tr></thead>
        <tbody>
          <tr><td>Base</td><td>Riz, semoule, pâtes, pommes de terre, ou salade de lentilles</td></tr>
          <tr><td>Protéine</td><td>Œufs durs, poulet, thon, tofu, pois chiches</td></tr>
          <tr><td>Légumes</td><td>Crudités, ratatouille, légumes rôtis de la veille</td></tr>
          <tr><td>Plus</td><td>Fruit, yaourt, petite poignée de noix</td></tr>
          <tr><td>Boisson</td><td>Eau, gourde remplie le matin</td></tr>
        </tbody>
      </table></div>
      <p>Si vous achetez sur place, cherchez le même schéma : un plat avec légumes, une protéine, et un fruit plutôt qu’un dessert très sucré tous les jours. Une viennoiserie occasionnelle n’annule pas la semaine.</p>

      <h2>Restaurant et restauration rapide</h2>
      <ul>
        <li>Choisissez d’abord le plat principal, puis voyez si une entrée de légumes ou un fruit est possible.</li>
        <li>Un burger ou une pizza peut entrer dans la journée si le reste des repas est plus simple. Ce n’est pas un écart à compenser par un jeûne.</li>
        <li>Demandez la sauce à part si vous voulez en mettre moins.</li>
        <li>L’eau reste la boisson la plus simple. ${cite("spf", "SPF")}</li>
        <li>Au fast-food, un menu avec une source de protéines, et de l’eau, est plus rassasiant qu’une succession de produits frits et sucrés.</li>
      </ul>

      <h2>Déplacement et voyage</h2>
      <ul>
        <li>Emportez une gourde, un fruit, des fruits à coque, et éventuellement un sandwich simple.</li>
        <li>Dans une gare ou un aéroport, un yaourt, un fruit et un sandwich peu saucé dépannent mieux qu’un grignotage continu.</li>
        <li>À l’hôtel, le petit-déjeuner peut être : fruit, produit céréalier, laitage ou œuf, plutôt que seulement des viennoiseries.</li>
        <li>Le décalage horaire perturbe surtout le rythme. Revenez à des repas réguliers dès que possible, sans chercher à tout compenser le jour même.</li>
      </ul>

      <h2>Petit budget et liste de courses</h2>
      <p>Manger correctement ne demande pas des produits chers. Les aliments suivants couvrent une semaine simple pour une personne, à ajuster selon l’appétit :</p>
      <ul>
        <li>Flocons d’avoine, pain, riz ou pâtes, pommes de terre.</li>
        <li>Œufs, lentilles ou pois chiches, éventuellement poulet ou poisson selon le budget.</li>
        <li>Légumes de saison, carottes, oignons, surgelés nature.</li>
        <li>Fruits de saison, bananes.</li>
        <li>Lait ou yaourts, ou boisson de soja enrichie.</li>
        <li>Huile de colza, et une petite quantité de fruits à coque si le budget le permet.</li>
      </ul>
      <p>Les légumes secs sont nourrissants et souvent économiques. Santé publique France recommande d’en manger au moins deux fois par semaine. ${cite("spf", "SPF")}</p>

      <h2>Écarts et sorties</h2>
      <p>Un repas plus riche, un anniversaire ou un restaurant ne demandent pas de compensation extrême. Revenez au repas suivant à une assiette habituelle. L’ISSN rappelle que la composition corporelle dépend surtout de l’équilibre tenu dans la durée. ${cite("issn-diet", "ISSN")}</p>
      <ul>
        <li>Ne sautez pas le repas suivant pour « rattraper ».</li>
        <li>Ne doublez pas le cardio le lendemain en punition.</li>
        <li>Si les sorties sont fréquentes, gardez les autres repas simples et réguliers.</li>
        <li>L’alcool, s’il est consommé, reste dans les limites de Santé publique France : au maximum 2 verres par jour, pas tous les jours, et pas plus de 10 verres par semaine. ${cite("spf", "SPF")}</li>
      </ul>
      <div class="callout"><strong>Si les écarts deviennent des crises.</strong> Des prises alimentaires vécues comme incontrôlables, suivies de culpabilité, de restriction ou de vomissements, demandent l’aide d’un médecin. Ce n’est pas un manque de volonté à corriger seul.</div>
      ${sources(`${cite("spf", "Santé publique France")}, ${cite("issn-diet", "ISSN, 2017")}.`)}
    `,
  },
];
