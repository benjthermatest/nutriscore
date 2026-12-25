import { fig, cite, sources } from "./helpers.js";

export const morePages = [
  {
    slug: "recuperation",
    title: "Récupération et sommeil",
    section: "Récupération",
    description: "Sommeil, récupération entre les séances, courbatures et signes de fatigue.",
    body: `
      <p class="kicker">Récupération</p>
      <h1>Récupération et sommeil</h1>
      ${fig("/images/sommeil-recuperation.jpg", "Personne endormie dans un lit, verre d’eau sur la table de nuit, nuit visible par la fenêtre", "Le sommeil est une partie de l’entraînement, pas un reste de la journée.")}
      <p>L’American Academy of Sleep Medicine et la Sleep Research Society recommandent aux adultes de 18 à 60 ans de dormir 7 heures ou plus par nuit, de façon régulière, pour une santé optimale. Dormir moins de 7 heures est associé notamment à une prise de poids, au diabète, à l’hypertension et à une baisse des performances. ${cite("sommeil", "AASM et SRS, 2015")}</p>
      <h2>Ce qui aide la récupération</h2>
      <ul>
        <li>Un sommeil régulier, dans une chambre sombre et calme.</li>
        <li>Des jours plus légers entre les séances dures.</li>
        <li>Des protéines réparties sur la journée. ${cite("issn-prot", "ISSN")}</li>
        <li>Des glucides après les séances longues ou intenses. ${cite("issn-timing", "ISSN")}</li>
        <li>Une hydratation adaptée. ${cite("efsa-eau", "EFSA")}</li>
        <li>Une progression graduelle des charges. ${cite("acsm-force", "ACSM")}</li>
      </ul>
      <h2>Courbatures</h2>
      <p>Des courbatures apparaissent souvent 24 à 48 heures après un effort inhabituel. Elles diminuent quand le corps s’habitue. Une douleur vive, un gonflement, une boiterie ou une douleur articulaire ne sont pas de simples courbatures : il faut arrêter et demander un avis.</p>
      <h2>Entre deux séances</h2>
      <p>Un débutant récupère souvent en laissant un jour entre deux séances de renforcement. Un pratiquant plus avancé peut s’entraîner plus souvent si les groupes musculaires alternent et si le sommeil suit. La progression de l’ACSM augmente la fréquence avec le niveau, elle ne demande pas de s’entraîner tous les jours dès le départ. ${cite("acsm-force", "ACSM")}</p>
      <h2>Sommeil, en pratique</h2>
      <ul>
        <li>Gardez des horaires de coucher et de lever assez stables.</li>
        <li>Évitez la caféine en fin de journée si elle retarde l’endormissement. ${cite("issn-caf", "ISSN")}</li>
        <li>Une chambre sombre, calme et pas trop chaude aide.</li>
        <li>Un repas très lourd juste avant le coucher gêne certaines personnes. Un laitage ou une collation protéinée reste possible si la faim est réelle. ${cite("issn-prot", "ISSN")}</li>
      </ul>
      <h2>Signes qu’il faut lever le pied</h2>
      <ul>
        <li>Sommeil qui se dégrade.</li>
        <li>Performances qui baissent plusieurs séances de suite.</li>
        <li>Irritabilité, fatigue persistante, infections répétées.</li>
        <li>Douleur qui ne passe pas au repos.</li>
      </ul>
      <p>La caféine peut aider la performance, mais elle peut aussi gêner le sommeil chez certaines personnes. ${cite("issn-caf", "ISSN, 2021")}</p>
      ${sources(`${cite("sommeil", "Watson et al., 2015")}, ${cite("issn-prot", "ISSN")}, ${cite("issn-timing", "ISSN")}, ${cite("efsa-eau", "EFSA")}, ${cite("acsm-force", "ACSM")}, ${cite("issn-caf", "ISSN")}.`)}
    `,
  },
  {
    slug: "complements",
    title: "Compléments",
    section: "Compléments",
    description: "Compléments alimentaires et niveau de preuve : créatine, protéines, caféine, vitamine D, oméga-3, B12.",
    body: `
      <p class="kicker">Compléments</p>
      <h1>Compléments et niveau de preuve</h1>
      ${fig("/images/micronutriments.jpg", "Illustration de lait, œuf, épinards, orange, saumon, lentilles et soleil", "La plupart des besoins se couvrent d’abord par l’alimentation. Le complément vient ensuite, s’il est justifié.")}
      <p>Un complément ne corrige pas une alimentation insuffisante, un sommeil trop court ou un programme mal construit. Les niveaux ci-dessous résument des positions de sociétés savantes ou des autorités. Ils ne sont pas une prescription.</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Complément</th><th>Niveau de preuve</th><th>Ce que disent les sources</th><th>Prudence</th></tr></thead>
        <tbody>
          <tr><td>Créatine monohydrate</td><td>Élevé pour la force et les efforts intenses</td><td>L’ISSN la considère comme le complément ergogénique le plus efficace pour la capacité d’effort intense et la masse maigre. Protocole rapide : environ 0,3 g/kg/j pendant 5 à 7 jours, puis 3 à 5 g/j. Autre option : 3 g/j, avec une saturation plus lente. ${cite("issn-crea", "ISSN, 2017")}</td><td>Avis médical en cas de maladie rénale. Une prise de poids initiale liée à l’eau est fréquente.</td></tr>
          <tr><td>Protéines en poudre</td><td>Utile si l’alimentation ne suffit pas</td><td>L’ISSN indique que les protéines peuvent venir des aliments, et que la poudre est un moyen pratique d’atteindre la quantité et la qualité, surtout si l’appétit ou le temps manquent. ${cite("issn-prot", "ISSN")}</td><td>Ce n’est pas obligatoire. Vérifiez la composition.</td></tr>
          <tr><td>Caféine</td><td>Élevé pour la performance, effet variable</td><td>L’ISSN rapporte une amélioration constante de la performance à 3–6 mg/kg, parfois dès 2 mg/kg. Les doses très élevées, autour de 9 mg/kg, augmentent les effets indésirables sans bénéfice supplémentaire clair. ${cite("issn-caf", "ISSN, 2021")}</td><td>Sommeil, anxiété, grossesse, hypertension : avis médical. Évitez la caféine tardive.</td></tr>
          <tr><td>Vitamine B12</td><td>Nécessaire si l’alimentation est végétalienne</td><td>L’Anses fixe 4 µg/j chez l’adulte et souligne le risque de déficit chez les végétaliens. ${cite("anses-b12", "Anses")} ${cite("anses-veg", "Anses")}</td><td>Le dosage du complément se décide avec un professionnel.</td></tr>
          <tr><td>Vitamine D</td><td>Utile en cas de déficit</td><td>Le statut dépend du soleil, de la saison et de l’alimentation. L’Anses note que la vitamine D reste difficile à couvrir, y compris dans les régimes végétariens. ${cite("anses-veg", "Anses")}</td><td>Un dosage et une dose relèvent du médecin.</td></tr>
          <tr><td>Oméga-3</td><td>Surtout si peu de poisson</td><td>Santé publique France recommande deux poissons par semaine, dont un gras. ${cite("spf", "SPF")}</td><td>Un complément ne remplace pas l’ensemble de l’alimentation.</td></tr>
          <tr><td>BCAA seuls</td><td>Faible si les protéines totales sont déjà suffisantes</td><td>Ce sont les acides aminés indispensables qui stimulent la synthèse protéique, dans une protéine complète. ${cite("issn-prot", "ISSN")}</td><td>Inutile d’en faire une priorité si l’apport protéique est déjà atteint.</td></tr>
          <tr><td>Brûleurs de graisse</td><td>Faible à non établi pour un usage courant</td><td>La perte de graisse repose sur un déficit durable. ${cite("issn-diet", "ISSN")}</td><td>Certains produits stimulants ont des effets indésirables. Évitez les promesses rapides.</td></tr>
        </tbody>
      </table></div>
      <div class="callout"><strong>Contrôle antidopage.</strong> Un complément peut être contaminé. Les sportifs soumis à des contrôles doivent vérifier les produits auprès d’organismes de certification, et rester responsables de ce qu’ils consomment.</div>
      ${sources(`${cite("issn-crea", "Kreider et al., 2017")}, ${cite("issn-prot", "Jäger et al., 2017")}, ${cite("issn-caf", "Guest et al., 2021")}, ${cite("anses-b12", "Anses")}, ${cite("anses-veg", "Anses, 2025")}, ${cite("spf", "Santé publique France")}, ${cite("issn-diet", "ISSN")}.`)}
    `,
  },
  {
    slug: "outils",
    title: "Outils",
    section: "Outils",
    description: "Calculateur de calories et de macronutriments, et sélecteur de profil.",
    body: `
      <p class="kicker">Outils</p>
      <h1>Calculateur et choix du profil</h1>
      <p>Ces outils fonctionnent dans votre navigateur. Ils ne enregistrent rien. Le calculateur estime le métabolisme de repos avec l’équation de Mifflin-St Jeor, puis une dépense et une répartition des macros. ${cite("mifflin", "Mifflin et al., 1990")}</p>
      <p>Pour situer votre niveau sportif, le <a href="/test-bilan-complet.html">bilan sportif complet</a> rassemble force, cardio et mobilité. L’aperçu gratuit est sur la page <a href="/tests-sportifs.html">tests sportifs</a>. Ces pages font partie de l’accès complet, sauf l’aperçu et le mini-test.</p>
      <section class="tool" aria-labelledby="calc-title">
        <h2 id="calc-title">Calculateur de calories et de macros</h2>
        <form id="calc-form" class="form-grid">
          <label>Sexe
            <select name="sex">
              <option value="femme">Femme</option>
              <option value="homme">Homme</option>
            </select>
          </label>
          <label>Âge
            <input name="age" type="number" min="18" max="90" value="35" required>
          </label>
          <label>Poids (kg)
            <input name="weight" type="number" min="35" max="250" step="0.1" value="70" required>
          </label>
          <label>Taille (cm)
            <input name="height" type="number" min="130" max="220" value="170" required>
          </label>
          <label>Activité
            <select name="level">
              <option value="sedentaire">Sédentaire</option>
              <option value="leger">Légèrement actif</option>
              <option value="modere" selected>Modérément actif</option>
              <option value="actif">Actif</option>
              <option value="tres_actif">Très actif</option>
            </select>
          </label>
          <label>Objectif
            <select name="goal">
              <option value="maintien">Maintien</option>
              <option value="masse">Prise de masse</option>
              <option value="seche">Sèche</option>
            </select>
          </label>
          <label>Vous faites de la musculation ?
            <select name="trains">
              <option value="non">Pas encore</option>
              <option value="oui">Oui</option>
            </select>
          </label>
          <div>
            <button class="btn btn-primary" type="submit">Calculer</button>
          </div>
        </form>
        <div class="result" id="calc-result" aria-live="polite">
          <p>Renseignez vos informations, puis lancez le calcul.</p>
        </div>
      </section>
      <section class="section tool" aria-labelledby="profile-title">
        <h2 id="profile-title">Sélecteur de profil</h2>
        <p>Choisissez la situation la plus proche. Le sélecteur vous oriente vers le guide adapté.</p>
        <div class="profile-grid">
          <button type="button" data-profile="obesite" aria-pressed="false">Obésité ou reprise très progressive</button>
          <button type="button" data-profile="masse" aria-pressed="false">Prise de masse ou sous-poids</button>
          <button type="button" data-profile="seche" aria-pressed="false">Perte de gras</button>
          <button type="button" data-profile="debutant" aria-pressed="false">Débutant</button>
          <button type="button" data-profile="senior" aria-pressed="false">65 ans ou plus</button>
          <button type="button" data-profile="femme" aria-pressed="false">Femme</button>
          <button type="button" data-profile="endurance" aria-pressed="false">Sport d’endurance</button>
          <button type="button" data-profile="vegetal" aria-pressed="false">Végétarien ou végétalien</button>
        </div>
        <div class="result" id="profile-result" aria-live="polite">
          <p>Aucun profil sélectionné pour l’instant.</p>
        </div>
      </section>
      ${sources(`${cite("mifflin", "Mifflin et al., 1990")}, ${cite("anses-prot", "Anses")}, ${cite("issn-prot", "ISSN")}.`)}
    `,
  },
  {
    slug: "faq",
    title: "FAQ",
    section: "FAQ",
    description: "Questions fréquentes sur la nutrition, la musculation, la prise de masse et la sèche.",
    body: `
      <p class="kicker">FAQ</p>
      <h1>Questions fréquentes</h1>
      <div class="faq">
        <details open><summary>Faut-il manger toutes les 3 heures pour progresser ?</summary><p>Non. Le total de la journée compte d’abord. Répartir les protéines toutes les 3 à 4 heures est une organisation pratique proposée par l’ISSN, pas une obligation stricte. ${cite("issn-prot", "ISSN")}</p></details>
        <details><summary>Combien de protéines si je ne fais pas de sport ?</summary><p>L’Anses retient 0,83 g/kg/j pour l’adulte en bonne santé, et 1 g/kg/j après 65 ans. ${cite("anses-prot", "Anses")} ${cite("anses-seniors", "Anses")}</p></details>
        <details><summary>La musculation fait-elle grossir les femmes ?</summary><p>Elle augmente surtout la force et aide à préserver le muscle. Les repères d’activité de l’OMS s’appliquent aux femmes. ${cite("oms-ap", "OMS")}</p></details>
        <details><summary>Peut-on perdre du gras sans cardio ?</summary><p>Oui, si l’alimentation crée un déficit. Le cardio aide la dépense et la santé, mais le déficit et la musculation restent centraux pour garder le muscle. ${cite("issn-diet", "ISSN")}</p></details>
        <details><summary>La créatine est-elle un produit dopant ?</summary><p>La créatine monohydrate est un complément étudié, pas un stéroïde. L’ISSN la considère comme efficace et, chez des personnes en bonne santé, sans effet délétère établi aux doses étudiées. Un contrôle médical reste utile en cas de maladie. ${cite("issn-crea", "ISSN")}</p></details>
        <details><summary>Faut-il supprimer les glucides pour sécher ?</summary><p>Non. L’ISSN indique qu’un large éventail d’approches peut fonctionner si le déficit est tenu. Les glucides aident aussi l’entraînement. ${cite("issn-diet", "ISSN")}</p></details>
        <details><summary>Combien d’eau boire ?</summary><p>L’EFSA retient 2,0 L/j pour les femmes et 2,5 L/j pour les hommes, toutes sources comprises, en conditions modérées. Le sport et la chaleur augmentent les besoins. ${cite("efsa-eau", "EFSA")}</p></details>
        <details><summary>Un IMC normal suffit-il à dire que tout va bien ?</summary><p>Non. L’IMC ne mesure pas la masse musculaire, le tour de taille ni l’état de santé. Il sert de repère de population, pas de diagnostic individuel.</p></details>
        <details><summary>Puis-je suivre ce site si j’ai un diabète ou une maladie rénale ?</summary><p>Les principes généraux ne remplacent pas un suivi. Les protéines, les glucides et l’activité doivent être adaptés avec votre médecin.</p></details>
        <details><summary>Les régimes détox sont-ils utiles ?</summary><p>Ce site ne les recommande pas. Le foie et les reins assurent déjà l’élimination. Les approches restrictives ou déséquilibrées sont déconseillées, notamment par la HAS dans le cadre de l’obésité. ${cite("has-obesite", "HAS")}</p></details>
        <details><summary>Combien de temps avant de voir un changement ?</summary><p>La force peut progresser en quelques semaines chez un débutant, surtout grâce à la technique. Le poids, lui, varie d’un jour à l’autre. Une tendance se juge sur plusieurs semaines, pas sur une séance.</p></details>
        <details><summary>Faut-il s’étirer avant la séance ?</summary><p>Un échauffement progressif et de la mobilité active préparent mieux la séance que des étirements longs et passifs. Santé publique France recommande des activités d’assouplissement au moins 2 fois par semaine, en complément de l’activité dynamique. ${cite("spf", "Santé publique France")}</p></details>
        <details><summary>La prise de masse sale est-elle plus efficace ?</summary><p>Un surplus large fait souvent monter le poids plus vite, avec davantage de masse grasse. L’ISSN indique que la composition et l’ampleur du surplus influencent la nature des gains. Pour la plupart des pratiquants, un surplus modeste est plus prudent. ${cite("issn-diet", "ISSN")}</p></details>
        <details><summary>Puis-je m’entraîner à jeun ?</summary><p>Une séance courte à jeun est possible si vous la tolérez. Ce n’est pas une obligation, et ce n’est pas une méthode de perte de graisse à elle seule. La perte de graisse repose sur un déficit durable. ${cite("issn-diet", "ISSN")}</p></details>
        <details><summary>Que faire si j’ai plus de 65 ans ?</summary><p>Gardez l’activité d’endurance, et ajoutez force et équilibre au moins 3 fois par semaine. ${cite("oms-ap", "OMS")} Les protéines de référence passent à 1 g/kg/j selon l’Anses. ${cite("anses-seniors", "Anses")} Voir le <a href="/profil-seniors.html">profil seniors</a>.</p></details>
        <details><summary>Manger le soir fait-il grossir ?</summary><p>Non, pas à lui seul. Le poids suit surtout l’équilibre entre apports et dépenses sur la durée. Un dîner peut être complet. Ce qui compte, c’est le total de la journée et la régularité. ${cite("issn-diet", "ISSN")}</p></details>
        <details><summary>Peut-on perdre la graisse du ventre seulement ?</summary><p>La perte de graisse localisée par un exercice ciblé n’est pas un levier fiable. Un déficit durable réduit la masse grasse de façon générale. Le renforcement du tronc reste utile pour la fonction, pas pour choisir l’endroit où la graisse part. ${cite("issn-diet", "ISSN")}</p></details>
        <details><summary>Combien de repas par jour ?</summary><p>Il n’y a pas un nombre obligatoire. Trois repas, avec une collation si la faim ou l’entraînement le demandent, suffisent souvent. Changer seulement le nombre de repas a un effet limité sur le poids. ${cite("issn-timing", "ISSN")}</p></details>
        <details><summary>Que faire si le poids ne bouge plus ?</summary><p>Un plateau peut venir de l’eau, d’un déficit devenu trop petit parce que la dépense a baissé, ou d’un suivi trop court. Attendez deux à trois semaines, vérifiez les portions et la marche, puis ajustez un peu. Ne répondez pas à un plateau par un régime extrême. ${cite("issn-diet", "ISSN")}</p></details>
        <details><summary>Les courbatures sont-elles obligatoires ?</summary><p>Non. Elles apparaissent surtout après un effort inhabituel, souvent 24 à 48 heures plus tard. On peut progresser sans courbatures fortes. Une douleur articulaire, un gonflement ou une boiterie ne sont pas de simples courbatures.</p></details>
        <details><summary>Combien de fois s’entraîner par semaine ?</summary><p>L’OMS recommande du renforcement au moins 2 jours par semaine, et 150 à 300 minutes d’activité d’endurance modérée. ${cite("oms-ap", "OMS")} L’ACSM propose ensuite 2 à 3 jours de renforcement pour un débutant, puis davantage selon le niveau. ${cite("acsm-force", "ACSM")}</p></details>
        <details><summary>Le sucre est-il interdit ?</summary><p>Non. L’OMS recommande de limiter les sucres libres à moins de 10 % de l’énergie, et idéalement moins de 5 %. ${cite("oms-alim", "OMS")} Un dessert occasionnel peut rester. Les boissons sucrées sont le poste le plus simple à réduire. ${cite("spf", "Santé publique France")}</p></details>
        <details><summary>Comment limiter le grignotage ?</summary><p>Prévoyez des repas rassasiants, avec protéines, fibres et féculents. Gardez une collation seulement si la faim est réelle. Le manque de sommeil et les repas sautés augmentent souvent les prises peu contrôlées. ${cite("sommeil", "AASM")}</p></details>
        <details><summary>L’alcool empêche-t-il de progresser ?</summary><p>L’alcool apporte de l’énergie, environ 7 kcal par gramme, et peut gêner le sommeil et la récupération. Santé publique France recommande, en cas de consommation, au maximum 2 verres par jour, pas tous les jours, et pas plus de 10 verres par semaine. ${cite("spf", "Santé publique France")}</p></details>
        <details><summary>Peut-on bien manger avec un petit budget ?</summary><p>Oui. Œufs, légumes secs, féculents, légumes de saison et surgelés nature couvrent une base solide. Voir la page <a href="/ou-manger.html">où manger</a>. Les légumes secs au moins deux fois par semaine font partie des repères. ${cite("spf", "Santé publique France")}</p></details>
        <details><summary>Et si je manque de temps ?</summary><p>Une marche quotidienne et deux micro-séances de 10 à 15 minutes valent mieux qu’un programme parfait abandonné. Toute quantité d’activité vaut mieux que rien. ${cite("oms-ap", "OMS")} Voir <a href="/petits-exercices.html">petits exercices</a>.</p></details>
        <details><summary>Comment reprendre le sport après une pause ?</summary><p>Reprenez progressivement. Santé publique France conseille de reprendre le sport de façon progressive. ${cite("spf", "Santé publique France")} Commencez par la marche et deux séances faciles, puis augmentez la durée avant l’intensité. Voir le <a href="/profil-debutant.html">profil débutant</a>.</p></details>
        <details><summary>Que faire si les articulations sont sensibles ?</summary><p>Choisissez des activités portées : marche, vélo, aquagym. Renforcez sans chercher la douleur, par exemple chaise, mur, pont fessier. Augmentez la durée avant l’intensité. Une douleur vive impose d’arrêter et de demander un avis. En cas d’obésité, la HAS recommande aussi une progression et des activités adaptées. ${cite("has-obesite", "HAS")}</p></details>
        <details><summary>Le jeûne intermittent est-il meilleur pour sécher ?</summary><p>L’ISSN indique que la restriction intermittente n’a pas montré d’avantage net sur la restriction quotidienne pour la composition corporelle. ${cite("issn-diet", "ISSN")} Elle peut convenir si elle aide à tenir le déficit, pas parce qu’elle serait supérieure en soi.</p></details>
        <details><summary>Faut-il une collation après 18 heures ?</summary><p>Seulement si vous avez faim ou si le dîner est loin. L’heure seule ne décide pas du stockage. Une collation utile reste simple : fruit, yaourt, pain et fromage blanc.</p></details>
        <details><summary>Puis-je m’entraîner avec seulement une chaise et un mur ?</summary><p>Oui, pour commencer. Lever de chaise, pompes au mur, pont et marche forment une base. Ajoutez ensuite de la difficulté ou un accessoire. Voir <a href="/petits-exercices.html">petits exercices</a>.</p></details>
        <details><summary>L’espace personnel remplace-t-il un suivi médical ?</summary><p>Non. Le tableau de bord estime des besoins à partir de formules et de votre profil. Il ne pose pas de diagnostic. Consultez un médecin en cas d’obésité, de maladie, de grossesse, de trouble alimentaire, ou d’objectif de poids extrême.</p></details>
      </div>
    `,
  },
  {
    slug: "glossaire",
    title: "Glossaire",
    section: "Glossaire",
    description: "Définitions simples des termes de nutrition et d’entraînement.",
    body: `
      <p class="kicker">Glossaire</p>
      <h1>Les mots utiles</h1>
      <dl class="glossary">
        <dt>Métabolisme de repos</dt><dd>Énergie dépensée au repos. On l’estime, par exemple, avec l’équation de Mifflin-St Jeor.</dd>
        <dt>NAP</dt><dd>Niveau d’activité physique : rapport entre la dépense sur 24 heures et le métabolisme de base.</dd>
        <dt>TDEE</dt><dd>Dépense énergétique totale estimée sur une journée.</dd>
        <dt>Macronutriment</dt><dd>Protéines, glucides ou lipides. Ils fournissent de l’énergie.</dd>
        <dt>Micronutriment</dt><dd>Vitamine ou minéral. Il n’apporte pas d’énergie, mais il est indispensable.</dd>
        <dt>Déficit</dt><dd>Apports inférieurs à la dépense, sur la durée.</dd>
        <dt>Surplus</dt><dd>Apports supérieurs à la dépense, sur la durée.</dd>
        <dt>Hypertrophie</dt><dd>Augmentation de la taille du muscle.</dd>
        <dt>Surcharge progressive</dt><dd>Augmenter peu à peu la difficulté : répétitions, charge, ou séries.</dd>
        <dt>1RM</dt><dd>Charge maximale qu’une personne peut soulever une fois, avec une technique correcte.</dd>
        <dt>Glycogène</dt><dd>Forme de stockage des glucides dans le muscle et le foie.</dd>
        <dt>Sèche</dt><dd>Période visant à réduire la masse grasse en préservant le muscle.</dd>
        <dt>Prise de masse</dt><dd>Période visant à augmenter la masse, idéalement surtout la masse maigre.</dd>
        <dt>NEAT</dt><dd>Dépense liée aux mouvements du quotidien hors sport structuré.</dd>
        <dt>IMC</dt><dd>Indice de masse corporelle : poids divisé par la taille au carré. Repère, pas diagnostic.</dd>
        <dt>B12</dt><dd>Vitamine présente dans les aliments d’origine animale, à complémenter si l’alimentation est végétalienne.</dd>
        <dt>BMR</dt><dd>Métabolisme de base, ou de repos : énergie dépensée au repos. Le calculateur l’estime avec Mifflin-St Jeor.</dd>
        <dt>Masse maigre</dt><dd>Tout ce qui n’est pas de la masse grasse : muscle, os, organes, eau.</dd>
        <dt>Masse grasse</dt><dd>Part du corps constituée de graisse. Une sèche vise à la réduire en gardant le muscle.</dd>
        <dt>Recharge</dt><dd>Hausse temporaire des calories, souvent par les glucides, pendant une sèche. Elle n’est pas obligatoire.</dd>
        <dt>Sarcopénie</dt><dd>Perte de muscle et de force liée notamment à l’âge. Le renforcement et les protéines aident à la prévenir.</dd>
        <dt>Activité modérée</dt><dd>Effort qui essouffle tout en permettant de parler par phrases.</dd>
        <dt>Activité vigoureuse</dt><dd>Effort où parler devient difficile.</dd>
        <dt>PNNS</dt><dd>Programme national nutrition santé. Les repères alimentaires français pour le grand public en découlent.</dd>
        <dt>RED-S</dt><dd>Ensemble de troubles liés à une disponibilité énergétique trop basse chez le sportif. Ce site ne pose pas ce diagnostic : un médecin doit l’évaluer.</dd>
      </dl>
    `,
  },
  {
    slug: "sources",
    title: "Sources",
    section: "Sources",
    description: "Sources utilisées pour le guide NutriSport.",
    body: `
      <p class="kicker">Sources</p>
      <h1>Sources</h1>
      <p>Les pages citent ces documents. Les liens mènent vers les publications d’origine ou leurs pages officielles.</p>
      <ol>
        <li id="anses-prot"><a href="https://www.anses.fr/fr/article/proteines-role-sources-et-apports-recommandes">Anses. Protéines : rôle, sources et apports recommandés.</a> Référence adulte : 0,83 g/kg/j.</li>
        <li id="anses-macro"><a href="https://www.anses.fr/fr/system/files/NUT2012SA0103Ra-1.pdf">Anses, 2016. Actualisation des repères du PNNS : révision des repères de consommations alimentaires.</a> Intervalles : protéines 10–20 % de l’AET, lipides 35–40 %, glucides 40–55 %.</li>
        <li id="anses-lip"><a href="https://www.anses.fr/fr/article/lipides">Anses. Les lipides.</a></li>
        <li id="anses-fibres"><a href="https://www.anses.fr/fr/system/files/NUT2012SA0103Ra-1.pdf">Anses. Fibres : apport satisfaisant de 30 g/j chez l’adulte.</a></li>
        <li id="anses-seniors"><a href="https://www.anses.fr/fr/system/files?file=NUT2017SA0143.pdf">Anses, 2019. Repères pour les femmes dès la ménopause et les hommes de plus de 65 ans.</a></li>
        <li id="anses-b12"><a href="https://www.anses.fr/fr/article/references-nutritionnelles-vitamines-mineraux">Anses. Références nutritionnelles en vitamines et minéraux, vitamine B12.</a></li>
        <li id="anses-veg"><a href="https://www.anses.fr/fr/content/regimes-vegetariens-effets-sur-la-sante-et-reperes-alimentaires">Anses, 2025. Régimes végétariens : effets sur la santé et repères alimentaires.</a></li>
        <li id="spf"><a href="https://www.santepubliquefrance.fr/nutrition-et-activite-physique/rapportsynthese/recommandations-relatives-a-lalimentation-a-lactivite-physique-et-a-la-sedentarite-pour-les-adultes">Santé publique France, 2019. Recommandations pour les adultes.</a></li>
        <li id="oms-ap"><a href="https://www.who.int/europe/fr/publications/i/item/9789240014886">OMS, 2020. Lignes directrices sur l’activité physique et la sédentarité.</a></li>
        <li id="oms-alim"><a href="https://www.who.int/fr/news-room/fact-sheets/detail/healthy-diet">OMS. Alimentation saine.</a></li>
        <li id="efsa-eau"><a href="https://www.efsa.europa.eu/en/efsajournal/pub/1459">EFSA, 2010. Dietary reference values for water.</a></li>
        <li id="issn-prot"><a href="https://jissn.biomedcentral.com/articles/10.1186/s12970-017-0177-8">Jäger et al., 2017. ISSN position stand: protein and exercise.</a></li>
        <li id="issn-diet"><a href="https://jissn.biomedcentral.com/articles/10.1186/s12970-017-0174-y">Aragon et al., 2017. ISSN position stand: diets and body composition.</a></li>
        <li id="issn-timing"><a href="https://jissn.biomedcentral.com/articles/10.1186/s12970-017-0189-4">Kerksick et al., 2017. ISSN position stand: nutrient timing.</a></li>
        <li id="issn-crea"><a href="https://jissn.biomedcentral.com/articles/10.1186/s12970-017-0173-z">Kreider et al., 2017. ISSN position stand: creatine.</a></li>
        <li id="issn-caf"><a href="https://jissn.biomedcentral.com/articles/10.1186/s12970-020-00383-4">Guest et al., 2021. ISSN position stand: caffeine and exercise performance.</a></li>
        <li id="acsm-force"><a href="https://pubmed.ncbi.nlm.nih.gov/19204579/">Ratamess et al., 2009. ACSM position stand: progression models in resistance training for healthy adults.</a></li>
        <li id="acsm-nut"><a href="https://pubmed.ncbi.nlm.nih.gov/26891166/">Thomas, Erdman, Burke, 2016. Nutrition and Athletic Performance. ACSM, Academy of Nutrition and Dietetics, Dietitians of Canada.</a></li>
        <li id="mifflin"><a href="https://pubmed.ncbi.nlm.nih.gov/2305711/">Mifflin et al., 1990. A new predictive equation for resting energy expenditure in healthy individuals.</a></li>
        <li id="sommeil"><a href="https://pubmed.ncbi.nlm.nih.gov/26039963/">Watson et al., 2015. Recommended amount of sleep for a healthy adult. AASM and Sleep Research Society.</a></li>
        <li id="has-obesite"><a href="https://www.has-sante.fr/jcms/p_3346001/">HAS, 2022. Obésité de l’adulte : prise en charge de 2e et 3e niveaux.</a></li>
        <li id="has-parcours"><a href="https://www.has-sante.fr/jcms/p_3408871/">HAS. Guide du parcours de soins : surpoids et obésité de l’adulte.</a></li>
        <li id="hcsp-seniors"><a href="https://www.hcsp.fr/Explore.cgi/Telecharger?NomFichier=hcspa20210518_rvisidesreprealimepourlespersoge.pdf">HCSP, 2021. Révision des repères alimentaires pour les personnes âgées.</a></li>
        <li id="neat"><a href="https://journals.physiology.org/doi/full/10.1152/ajpendo.00562.2003">Levine, 2004. Nonexercise activity thermogenesis (NEAT): environment and biology.</a></li>
        <li id="neat-var"><a href="https://pubmed.ncbi.nlm.nih.gov/15534426/">Donahoo, Levine et Melanson, 2004. Variability in energy expenditure and its components.</a></li>
        <li id="spot"><a href="https://pubmed.ncbi.nlm.nih.gov/21804427/">Vispute et al., 2011. The effect of abdominal exercise on abdominal fat.</a></li>
        <li id="spot-meta"><a href="https://doi.org/10.5114/hm.2022.110373">Ramírez-Campillo et al., 2022. Méta-analyse sur la réduction localisée des graisses par l’exercice.</a></li>
        <li id="has-lombalgie"><a href="https://www.has-sante.fr/jcms/c_2961499/fr/prise-en-charge-du-patient-presentant-une-lombalgie-commune">HAS, 2019. Prise en charge du patient présentant une lombalgie commune.</a></li>
        <li id="ameli-dos"><a href="https://www.ameli.fr/etablissement/sante-prevention/lombalgies/messages-patients">Assurance Maladie. Lombalgie aiguë : rester actif.</a></li>
        <li id="aasm-hygiene"><a href="https://sleepeducation.org/healthy-sleep/healthy-sleep-habits/">AASM. Healthy sleep habits.</a></li>
        <li id="cafeine-sommeil"><a href="https://pubmed.ncbi.nlm.nih.gov/24235903/">Drake et al., 2013. Caffeine effects on sleep taken 0, 3, or 6 hours before going to bed.</a></li>
        <li id="anses-vitamines"><a href="https://www.anses.fr/fr/article/references-nutritionnelles-vitamines-mineraux">Anses. Références nutritionnelles en vitamines et minéraux.</a></li>
        <li id="anses-sucres"><a href="https://www.anses.fr/fr/article/sucres-lalimentation">Anses. Sucres dans l’alimentation.</a></li>
        <li id="anses-nova"><a href="https://www.anses.fr/system/files/NUT2022-SA-0155.pdf">Anses. Avis sur les aliments dits ultra-transformés et la classification NOVA.</a></li>
        <li id="efsa-cafeine"><a href="https://www.efsa.europa.eu/fr/topics/topic/caffeine">EFSA. Caféine.</a></li>
        <li id="efsa-potassium"><a href="https://www.efsa.europa.eu/en/press/news/161025">EFSA, 2016. Dietary reference values for potassium.</a></li>
        <li id="oms-graisses"><a href="https://www.who.int/news/item/17-07-2023-who-updates-guidelines-on-fats-and-carbohydrates">OMS, 2023. Lignes directrices sur les graisses saturées et les acides gras trans.</a></li>
        <li id="has-cardio"><a href="https://www.has-sante.fr/jcms/p_3260825/">HAS, 2026. Risque cardiovasculaire global : prévention.</a></li>
        <li id="anses-vitc"><a href="https://www.anses.fr/fr/article/vitamine-c">Anses. Vitamine C.</a></li>
        <li id="anses-fer"><a href="https://www.anses.fr/fr/article/savoir-fer">Anses. Tout savoir sur le fer.</a></li>
        <li id="ue-etiquetage"><a href="https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32011R1169">Règlement (UE) n° 1169/2011. Liste des ingrédients par ordre décroissant de poids.</a></li>
        <li id="ruffier"><a href="https://www.irbms.com/test-de-ruffier-dickson/">IRBMS. Test de Ruffier-Dickson : protocole, formules et barèmes.</a></li>
        <li id="marche-6"><a href="https://pubmed.ncbi.nlm.nih.gov/9817683/">Enright et Sherrill, 1998. Reference equations for the six-minute walk in healthy adults.</a></li>
        <li id="ats-marche"><a href="https://erj.ersjournals.com/content/44/6/1428">ATS / ERS, 2014. Field walking tests in chronic respiratory disease.</a></li>
        <li id="cooper"><a href="https://pubmed.ncbi.nlm.nih.gov/5632183/">Cooper, 1968. A means of assessing maximal oxygen intake. JAMA.</a></li>
        <li id="nccih-yoga"><a href="https://www.nccih.nih.gov/health/yoga-effectiveness-and-safety">NCCIH. Yoga: Effectiveness and Safety.</a></li>
        <li id="has-yoga-dos"><a href="https://www.has-sante.fr/upload/docs/application/pdf/2024-04/synthese_aps_lombalgie_commune_chronique.pdf">HAS, 2024. Lombalgie commune chronique et activité physique, dont les activités corps-esprit comme le yoga.</a></li>
      </ol>
    `,
  },
  {
    slug: "avertissement",
    title: "Avertissement",
    section: "Avertissement",
    description: "Avertissement : contenu informatif, pas un avis médical.",
    body: `
      <p class="kicker">Avertissement</p>
      <h1>Information, pas un avis médical</h1>
      <p>NutriSport propose une information générale sur la nutrition et l’activité physique. Ce contenu ne remplace pas une consultation, un diagnostic ou un traitement.</p>
      <p>Consultez un médecin avant de commencer un programme ou de modifier fortement votre alimentation, en particulier si vous êtes en situation d’obésité, si vous avez une maladie, si vous êtes enceinte ou en post-partum, si vous prenez un traitement, ou si vous avez ou avez eu un trouble du comportement alimentaire.</p>
      <p>Les calculateurs donnent des estimations. Ils peuvent se tromper selon la masse musculaire, les traitements, l’âge et l’état de santé. N’utilisez pas un résultat pour justifier un régime extrême, un jeûne prolongé ou une restriction sévère.</p>
      <p>En cas de douleur thoracique, de malaise, d’essoufflement inhabituel ou de blessure, arrêtez l’effort et demandez un avis médical. En France, en cas d’urgence, appelez le 15 ou le 112.</p>
      <p>Les illustrations du site sont des images générées ou des schémas dessinés pour ce guide. Elles montrent des idées simples. Elles ne remplacent pas une démonstration faite par un professionnel.</p>
    `,
  },
];
