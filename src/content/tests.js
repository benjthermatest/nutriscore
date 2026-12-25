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

export const testPages = [
  {
    slug: "tests-sportifs",
    title: "Tests sportifs à la maison",
    section: "Gratuit",
    description: "Aperçu gratuit des tests sportifs à faire chez soi, avec règles de sécurité, échauffement et un mini-test chaise et planche.",
    body: `
      <p class="kicker">Aperçu gratuit</p>
      <p class="fresh">Mis à jour régulièrement</p>
      <h1>Tests sportifs d’auto-évaluation, chez soi</h1>
      <p class="lead">Ces tests aident à voir où vous en êtes, sans salle et souvent sans matériel. Une chaise, un mur et un chronomètre suffisent. Ils ne posent pas de diagnostic et ne remplacent pas un médecin.</p>
      ${fig("/images/types-exercice.jpg", "Trois illustrations : une personne en squat, une personne qui court, une personne qui s’étire", "Force, cardio et mobilité se testent séparément. Un seul chiffre ne résume pas votre forme.")}

      <h2>À qui s’adressent ces tests</h2>
      <p>Débutant, reprise après une pause, personne en surpoids, senior, ou pratiquant déjà régulier : chacun peut choisir une version adaptée. Si un mouvement classique est trop dur, prenez la variante plus facile. Le but est de mesurer un point de départ, pas de se comparer à un athlète.</p>
      <p>L’OMS recommande aux adultes au moins 150 à 300 minutes d’activité d’endurance modérée par semaine, et du renforcement au moins 2 fois par semaine. ${cite("oms-ap", "OMS, 2020")} Un test sert à orienter cette activité. Il ne remplace pas ces repères.</p>

      <div class="callout"><strong>Sécurité.</strong> Consultez un médecin avant de vous tester en cas d’obésité, de maladie cardiaque, d’hypertension non suivie, de grossesse, de douleur thoracique, d’essoufflement inhabituel, ou de reprise après une longue pause. Arrêtez tout de suite en cas de douleur vive, de vertige, de malaise ou d’oppression. En France, en cas d’urgence, appelez le 15 ou le 112.</div>
      ${goldenRules()}

      <h2>Matériel utile</h2>
      <ul>
        <li>Un mur libre et un sol stable.</li>
        <li>Une chaise solide, sans roulettes.</li>
        <li>Un chronomètre : téléphone ou montre.</li>
        <li>De l’eau, et une tenue dans laquelle vous pouvez plier les genoux.</li>
      </ul>
      <p>Pas besoin d’haltères, de tapis de course ni de montre cardio pour le mini-test ci-dessous. Pour compter le pouls, deux doigts sur le poignet ou le côté du cou suffisent.</p>

      <h2>Échauffement rapide, 5 minutes</h2>
      <ol>
        <li>Marchez sur place ou dans le logement, 2 minutes, à une allure où parler reste possible.</li>
        <li>Faites 8 rotations d’épaules vers l’avant, puis 8 vers l’arrière.</li>
        <li>Faites 8 levers de chaise lents, en vous aidant des mains si besoin.</li>
        <li>Tenez-vous au mur et montez 8 fois sur la pointe des pieds.</li>
        <li>Respirez calmement. Vous devez être un peu plus chaud, pas essoufflé.</li>
      </ol>
      <p>Ne vous testez pas à jeun depuis trop longtemps, ni juste après un repas très lourd. Évitez aussi le test si vous êtes malade ou très fatigué.</p>

      <section class="section tool" id="mini-test">
        <h2>Mini-test gratuit : chaise contre le mur et gainage planche</h2>
        <p>Faites d’abord la chaise, reposez-vous 2 minutes, puis la planche. Notez le temps tenu avec une technique propre. Arrêtez dès que le dos s’arrondit, que les genoux rentrent, ou que la douleur apparaît.</p>
        ${move("chaise", "Chaise contre le mur", "Dos contre le mur, pieds un peu avancés, descendez jusqu’à ce que les cuisses soient proches de l’horizontale si c’est confortable. Sinon, restez plus haut. Chronométrez. Respirez. Les genoux restent au-dessus des pieds.")}
        ${move("planche", "Gainage planche", "Avant-bras au sol, corps aligné de la tête aux talons. Version plus facile : genoux au sol. Chronométrez tant que le bassin ne tombe pas et que vous respirez.")}
        <form id="mini-test-form" class="form-grid">
          <label>Temps de chaise (secondes)
            <input name="chair" type="number" min="0" max="300" value="25" required>
          </label>
          <label>Temps de planche (secondes)
            <input name="plank" type="number" min="0" max="300" value="20" required>
          </label>
          <button class="btn btn-primary" type="submit">Voir mon interprétation</button>
        </form>
        <div id="mini-test-result" class="result" hidden></div>
        <h3>Barème simple du mini-test</h3>
        <div class="table-wrap"><table>
          <thead><tr><th>Niveau</th><th>Chaise contre le mur</th><th>Planche</th></tr></thead>
          <tbody>
            <tr><td>À construire</td><td>Moins de 15 s</td><td>Moins de 15 s</td></tr>
            <tr><td>Débutant</td><td>15 à 29 s</td><td>15 à 29 s</td></tr>
            <tr><td>Intermédiaire</td><td>30 à 59 s</td><td>30 à 59 s</td></tr>
            <tr><td>Confirmé</td><td>60 à 89 s</td><td>60 à 89 s</td></tr>
            <tr><td>Avancé</td><td>90 s ou plus</td><td>90 s ou plus</td></tr>
          </tbody>
        </table></div>
        <p>Ces seuils sont des repères pratiques pour s’auto-évaluer à la maison. Ils ne sont pas un examen médical. Une personne en surpoids ou senior peut viser d’abord la version plus haute de la chaise, ou la planche sur les genoux, et noter quand même son temps.</p>
      </section>

      <section class="section">
        <h2>Les tests complets de l’accès à vie</h2>
        <p>Le mini-test ci-dessus est gratuit. Les protocoles détaillés, les barèmes homme/femme, le cardio et le bilan interactif font partie de l’accès complet.</p>
        <div class="grid cols-3">
          <article class="card">
            <p class="badge badge-paid">Accès complet</p>
            <p class="fresh">Mis à jour régulièrement</p>
            <h3>Tests de force</h3>
            <p>Pompes au mur, sur les genoux ou classiques, squats en 1 minute, chaise, planche ventrale et latérale. Protocoles, erreurs fréquentes et barèmes par niveau.</p>
            <p class="offer-line">Accès à vie</p>
            <a href="/test-force.html">Voir les tests de force</a>
          </article>
          <article class="card">
            <p class="badge badge-paid">Accès complet</p>
            <p class="fresh">Mis à jour régulièrement</p>
            <h3>Tests d’endurance</h3>
            <p>Ruffier-Dickson avec calculateur, marche de 6 minutes pour débutants, surpoids et seniors, Cooper et demi-Cooper pour les profils plus entraînés.</p>
            <p class="offer-line">Accès à vie</p>
            <a href="/test-endurance.html">Voir les tests d’endurance</a>
          </article>
          <article class="card">
            <p class="badge badge-paid">Accès complet</p>
            <p class="fresh">Mis à jour régulièrement</p>
            <h3>Bilan sportif complet</h3>
            <p>Saisissez vos résultats et obtenez un profil par domaine, vos points forts, vos axes prioritaires et les pages adaptées. Suivi dans le temps, ou nouveau bilan tous les 30 jours.</p>
            <p class="offer-line">Accès à vie</p>
            <a href="/test-bilan-complet.html">Voir le bilan complet</a>
          </article>
        </div>
        <div class="offer">
          <p class="offer-line">Accès à vie • Aucun abonnement</p>
          <p>L’accès complet ouvre aussi les programmes, la bibliothèque d’exercices et l’espace coach personnel.</p>
          <div class="actions">
            <a class="btn btn-primary" href="/acces.html">Voir l’offre</a>
            <a class="btn btn-secondary" href="/exercices.html">Revoir les bases du sport</a>
          </div>
        </div>
      </section>
      ${sources(`${cite("oms-ap", "OMS, 2020")}, ${cite("spf", "Santé publique France")}.`)}
    `,
  },
  {
    slug: "test-force",
    title: "Tests de force à la maison",
    section: "Tests sportifs",
    description: "Tests de force sans matériel : pompes, squats, chaise contre le mur et gainage, avec protocoles, erreurs fréquentes et barèmes.",
    body: `
      <p class="kicker">Accès complet</p>
      <p class="fresh">Mis à jour régulièrement</p>
      <h1>Tests de force sans matériel</h1>
      <p>Ces tests mesurent l’endurance de force : combien de répétitions propres, ou combien de temps vous tenez une position. Ils se font à la maison, avec le poids du corps, un mur et une chaise. ${cite("acsm-force", "ACSM, 2009")}</p>
      <div class="callout"><strong>Avant de commencer.</strong> Échauffez-vous 5 minutes. Arrêtez en cas de douleur vive au genou, à l’épaule ou au dos. En cas d’obésité, de maladie ou de reprise, demandez un avis médical. ${cite("has-obesite", "HAS")}</div>
      ${goldenRules()}
      <p class="offer-line">Accès à vie • Aucun abonnement</p>

      <nav class="toc" aria-label="Sommaire des tests de force">
        <strong>Aller à</strong>
        <ol>
          <li><a href="#pompes-test">Pompes</a></li>
          <li><a href="#squats-test">Squats en 1 minute</a></li>
          <li><a href="#chaise-test">Chaise contre le mur</a></li>
          <li><a href="#gainage-test">Gainage</a></li>
          <li><a href="#baremes-force">Barèmes</a></li>
          <li><a href="#suite-force">Que faire ensuite</a></li>
        </ol>
      </nav>

      <h2 id="pompes-test">Pompes : mur, genoux ou classiques</h2>
      <p>Choisissez la variante où vous pouvez faire au moins quelques répétitions propres. Comptez seulement les répétitions où la poitrine descend assez et où le corps reste aligné. Arrêtez la série quand la technique se casse.</p>
      ${move("pompe-mur", "Pompes contre le mur", "Debout, mains sur le mur un peu plus larges que les épaules, pieds reculés. Corps aligné. Pliez les coudes pour approcher la poitrine du mur, puis poussez. Idéal pour débuter, en surpoids, ou si les poignets sont sensibles au sol.")}
      ${move("pompe-genoux", "Pompes sur les genoux", "Genoux au sol, corps aligné des genoux à la tête. Descendez la poitrine vers le sol, puis poussez. Les hanches ne doivent pas partir vers l’arrière.")}
      ${move("pompes", "Pompes classiques", "Mains au sol, un peu plus larges que les épaules. Corps aligné de la tête aux talons. Descendez la poitrine, puis poussez sans laisser le bassin s’affaisser.")}
      <h3>Protocole</h3>
      <ol>
        <li>Échauffement : 8 pompes très faciles, ou 8 cercles d’épaules si le mur est déjà un effort.</li>
        <li>Repos 1 minute.</li>
        <li>Faites le maximum de répétitions propres, sans pause longue en haut.</li>
        <li>Notez la variante et le nombre.</li>
      </ol>
      <h3>Erreurs fréquentes</h3>
      <ul>
        <li>Hanches qui tombent ou qui montent trop haut.</li>
        <li>Amplitude trop courte : la poitrine bouge à peine.</li>
        <li>Coudes trop ouverts, épaules qui remontent vers les oreilles.</li>
        <li>Compter des répétitions incomplètes pour gonfler le score.</li>
      </ul>

      <h2 id="squats-test">Squats en 1 minute</h2>
      ${move("squat", "Squat", "Pieds largeur d’épaules. Descendez en poussant les hanches vers l’arrière, genoux dans l’axe des pieds, talons au sol. Remontez sans verrouiller brutalement.")}
      ${move("squat-chaise", "Variante : se lever d’une chaise", "Si le squat libre est trop dur, comptez les levers de chaise en 1 minute. Asseyez-vous, penchez un peu le buste, poussez dans les talons, levez-vous sans élan.")}
      <h3>Protocole</h3>
      <ol>
        <li>Réglez le chronomètre sur 1 minute.</li>
        <li>Faites autant de squats propres que possible, à un rythme régulier.</li>
        <li>Un squat compte si les cuisses descendent au moins vers la parallèle, ou vers la hauteur de chaise pour la variante.</li>
        <li>Arrêtez si les genoux rentrent ou si le dos s’arrondit.</li>
      </ol>
      <h3>Erreurs fréquentes</h3>
      <ul>
        <li>Talons qui décollent.</li>
        <li>Genoux qui rentrent vers l’intérieur.</li>
        <li>Descendre trop peu pour aller plus vite.</li>
        <li>Retenir sa respiration pendant toute la minute.</li>
      </ul>

      <h2 id="chaise-test">Chaise contre le mur</h2>
      ${move("chaise", "Chaise contre le mur", "Dos contre le mur, pieds avancés. Descendez jusqu’à une position confortable, idéalement cuisses proches de l’horizontale. Tenez. Respirez. Chronométrez jusqu’à ce que vous deviez remonter.")}
      <p>Si l’horizontale est trop dure, tenez une position plus haute et notez-le. Mieux vaut un temps honnête qu’une position trop basse qui fait trembler les genoux.</p>
      <h3>Erreurs fréquentes</h3>
      <ul>
        <li>Pieds trop près du mur, genoux trop en avant.</li>
        <li>Mains posées sur les cuisses pour tricher.</li>
        <li>Dos qui se décolle du mur.</li>
        <li>Bloquer la respiration.</li>
      </ul>

      <h2 id="gainage-test">Gainage planche ventrale et latérale</h2>
      ${move("planche", "Planche ventrale", "Avant-bras au sol, corps aligné. Serrez le ventre et les fessiers. Tenez tant que le bassin reste dans l’axe. Version facile : genoux au sol.")}
      ${move("gainage-lateral", "Planche latérale", "Sur un avant-bras, corps aligné, hanche haute. Tenez un côté, puis l’autre. Version facile : genou du bas au sol.")}
      <h3>Protocole</h3>
      <ol>
        <li>Planche ventrale : un essai, temps maximum propre.</li>
        <li>Repos 1 à 2 minutes.</li>
        <li>Planche latérale : un essai de chaque côté. Gardez le temps le plus court des deux.</li>
      </ol>
      <h3>Erreurs fréquentes</h3>
      <ul>
        <li>Bassin trop haut, en tente.</li>
        <li>Bassin qui s’affaisse vers le sol.</li>
        <li>Tête qui tombe ou qui se relève trop.</li>
        <li>Hanche qui tourne vers l’avant en planche latérale.</li>
      </ul>

      <h2 id="baremes-force">Barèmes homme / femme et par niveau</h2>
      <p>Ces barèmes sont des repères d’auto-évaluation à domicile, inspirés des fourchettes courantes d’endurance de force. Ils ne sont pas un classement officiel. ${cite("acsm-force", "ACSM")}</p>
      <h3>Pompes classiques, maximum propre</h3>
      <div class="table-wrap"><table>
        <thead><tr><th>Niveau</th><th>Femme</th><th>Homme</th></tr></thead>
        <tbody>
          <tr><td>À construire</td><td>0 à 2</td><td>0 à 4</td></tr>
          <tr><td>Débutant</td><td>3 à 7</td><td>5 à 11</td></tr>
          <tr><td>Intermédiaire</td><td>8 à 14</td><td>12 à 19</td></tr>
          <tr><td>Confirmé</td><td>15 à 24</td><td>20 à 34</td></tr>
          <tr><td>Avancé</td><td>25 ou plus</td><td>35 ou plus</td></tr>
        </tbody>
      </table></div>
      <h3>Pompes au mur ou sur les genoux</h3>
      <div class="table-wrap"><table>
        <thead><tr><th>Niveau</th><th>Mur</th><th>Genoux</th></tr></thead>
        <tbody>
          <tr><td>À construire</td><td>Moins de 8</td><td>Moins de 5</td></tr>
          <tr><td>Débutant</td><td>8 à 14</td><td>5 à 11</td></tr>
          <tr><td>Intermédiaire</td><td>15 à 24</td><td>12 à 19</td></tr>
          <tr><td>Confirmé</td><td>25 ou plus</td><td>20 à 29</td></tr>
          <tr><td>Avancé</td><td>Passer aux genoux</td><td>30 ou plus, puis classiques</td></tr>
        </tbody>
      </table></div>
      <h3>Squats en 1 minute</h3>
      <div class="table-wrap"><table>
        <thead><tr><th>Niveau</th><th>Femme</th><th>Homme</th></tr></thead>
        <tbody>
          <tr><td>À construire</td><td>Moins de 13</td><td>Moins de 15</td></tr>
          <tr><td>Débutant</td><td>13 à 22</td><td>15 à 24</td></tr>
          <tr><td>Intermédiaire</td><td>23 à 32</td><td>25 à 34</td></tr>
          <tr><td>Confirmé</td><td>33 à 42</td><td>35 à 44</td></tr>
          <tr><td>Avancé</td><td>43 ou plus</td><td>45 ou plus</td></tr>
        </tbody>
      </table></div>
      <h3>Chaise et planche, en secondes</h3>
      <div class="table-wrap"><table>
        <thead><tr><th>Niveau</th><th>Chaise contre le mur</th><th>Planche ventrale</th><th>Planche latérale, côté le plus faible</th></tr></thead>
        <tbody>
          <tr><td>À construire</td><td>Moins de 15 s</td><td>Moins de 15 s</td><td>Moins de 10 s</td></tr>
          <tr><td>Débutant</td><td>15 à 29 s</td><td>15 à 29 s</td><td>10 à 19 s</td></tr>
          <tr><td>Intermédiaire</td><td>30 à 59 s</td><td>30 à 59 s</td><td>20 à 39 s</td></tr>
          <tr><td>Confirmé</td><td>60 à 89 s</td><td>60 à 89 s</td><td>40 à 59 s</td></tr>
          <tr><td>Avancé</td><td>90 s ou plus</td><td>90 s ou plus</td><td>60 s ou plus</td></tr>
        </tbody>
      </table></div>
      <p>Après 50 ans, ou en reprise, visez d’abord le passage d’un niveau au suivant, pas le barème avancé. La technique propre compte plus que le record du jour.</p>

      <h2 id="suite-force">Recommandations selon le résultat</h2>
      <ul>
        <li><strong>À construire ou débutant :</strong> <a href="/profil-debutant.html">profil débutant</a>, <a href="/petits-exercices.html">petits exercices</a>, <a href="/programmes.html">programme débutant</a>. En cas de surpoids : <a href="/profil-obesite.html">reprise en douceur</a>.</li>
        <li><strong>Intermédiaire :</strong> <a href="/musculation.html">musculation</a>, <a href="/bibliotheque.html">bibliothèque</a>, <a href="/programmes.html">programmes</a>.</li>
        <li><strong>Confirmé ou avancé :</strong> progression de charge, <a href="/prise-de-masse.html">prise de masse</a> si c’est l’objectif, ou <a href="/seche.html">sèche</a>.</li>
        <li>Après 65 ans : <a href="/profil-seniors.html">profil seniors</a>.</li>
      </ul>
      <p>Pour regrouper force, cardio et mobilité : <a href="/test-bilan-complet.html">bilan sportif complet</a>.</p>
      ${sources(`${cite("acsm-force", "ACSM, 2009")}, ${cite("oms-ap", "OMS, 2020")}, ${cite("has-obesite", "HAS, 2022")}.`)}
    `,
  },
  {
    slug: "test-endurance",
    title: "Tests d’endurance et cardio",
    section: "Tests sportifs",
    description: "Tests cardio accessibles : Ruffier-Dickson avec calculateur, marche de 6 minutes, Cooper et demi-Cooper, avec barèmes et progression.",
    body: `
      <p class="kicker">Accès complet</p>
      <p class="fresh">Mis à jour régulièrement</p>
      <h1>Tests cardio et d’endurance</h1>
      <p>Le cardio décrit la capacité à tenir un effort où le souffle et le cœur montent. Choisissez le test adapté : marche de 6 minutes si vous débutez, si vous êtes en surpoids ou senior ; Ruffier-Dickson si les flexions de jambes sont possibles ; Cooper seulement si vous courez déjà. ${cite("oms-ap", "OMS")}</p>
      <div class="callout"><strong>Sécurité cardio.</strong> Ne faites pas ces tests en cas de douleur thoracique, de malaise, de fièvre, ou si un médecin a limité l’effort. Arrêtez si l’essoufflement devient inhabituel. Un test de Ruffier ne dépiste pas une maladie du cœur. En urgence, appelez le 15 ou le 112.</div>
      ${goldenRules()}
      <p class="offer-line">Accès à vie • Aucun abonnement</p>

      <nav class="toc" aria-label="Sommaire des tests d’endurance">
        <strong>Aller à</strong>
        <ol>
          <li><a href="#ruffier">Ruffier-Dickson</a></li>
          <li><a href="#marche-6">Marche de 6 minutes</a></li>
          <li><a href="#cooper">Cooper et demi-Cooper</a></li>
          <li><a href="#progression-cardio">Progression</a></li>
        </ol>
      </nav>

      <h2 id="ruffier">Test de Ruffier-Dickson</h2>
      ${move("ruffier", "Flexions pour le test de Ruffier", "Après le pouls de repos, faites 30 flexions de jambes en 45 secondes, bras tendus devant vous si l’équilibre le permet. Puis reprenez le pouls tout de suite, et encore après 1 minute.")}
      <h3>Protocole</h3>
      <ol>
        <li>Allongez-vous ou asseyez-vous au calme 5 minutes. Comptez le pouls 30 secondes, multipliez par 2 : c’est P0.</li>
        <li>Levez-vous et faites 30 flexions complètes en 45 secondes.</li>
        <li>Juste après, comptez le pouls 15 secondes, multipliez par 4 : c’est P1.</li>
        <li>Allongez-vous. Exactement 1 minute après la fin des flexions, comptez encore le pouls : c’est P2.</li>
      </ol>
      <p>Si 30 flexions en 45 secondes sont trop dures, ne forcez pas. Passez à la marche de 6 minutes. Les genoux douloureux, l’équilibre fragile ou le surpoids important rendent souvent ce test peu adapté.</p>
      <p>Deux formules existent. NutriSport calcule les deux, et interprète surtout l’indice de Ruffier-Dickson :</p>
      <ul>
        <li><strong>Ruffier-Dickson :</strong> [(P1 − 70) + 2 × (P2 − P0)] ÷ 10</li>
        <li><strong>Ruffier :</strong> (P0 + P1 + P2 − 200) ÷ 10</li>
      </ul>
      <p>Gardez toujours la même formule pour comparer deux dates. ${cite("ruffier", "IRBMS, Ruffier-Dickson")}</p>

      <section class="section tool" id="calculateur-ruffier">
        <h2>Calculateur d’indice cardiaque</h2>
        <p>Saisissez les trois pouls déjà mesurés, en battements par minute. Le calcul se fait dans votre navigateur.</p>
        <form id="ruffier-form" class="form-grid">
          <label>P0, pouls au repos
            <input name="p0" type="number" min="35" max="220" value="70" required>
          </label>
          <label>P1, pouls juste après l’effort
            <input name="p1" type="number" min="35" max="220" value="120" required>
          </label>
          <label>P2, pouls après 1 minute
            <input name="p2" type="number" min="35" max="220" value="90" required>
          </label>
          <button class="btn btn-primary" type="submit">Calculer les indices</button>
        </form>
        <div id="ruffier-result" class="result" hidden></div>
      </section>

      <h3>Barème Ruffier-Dickson</h3>
      <div class="table-wrap"><table>
        <thead><tr><th>Indice</th><th>Lecture</th></tr></thead>
        <tbody>
          <tr><td>Moins de 0</td><td>Excellente adaptation</td></tr>
          <tr><td>0 à moins de 2</td><td>Très bonne</td></tr>
          <tr><td>2 à moins de 4</td><td>Bonne</td></tr>
          <tr><td>4 à moins de 6</td><td>Moyenne</td></tr>
          <tr><td>6 à moins de 8</td><td>Faible</td></tr>
          <tr><td>8 à moins de 10</td><td>Très faible</td></tr>
          <tr><td>10 ou plus</td><td>Mauvaise adaptation — avis médical utile</td></tr>
        </tbody>
      </table></div>
      <h3>Barème Ruffier, autre formule</h3>
      <div class="table-wrap"><table>
        <thead><tr><th>Indice</th><th>Lecture</th></tr></thead>
        <tbody>
          <tr><td>Moins de 0</td><td>Très bonne adaptation</td></tr>
          <tr><td>0 à moins de 5</td><td>Bonne</td></tr>
          <tr><td>5 à moins de 10</td><td>Moyenne</td></tr>
          <tr><td>10 à moins de 15</td><td>Insuffisante</td></tr>
          <tr><td>15 ou plus</td><td>Mauvaise adaptation</td></tr>
        </tbody>
      </table></div>

      <h2 id="marche-6">Test de marche de 6 minutes</h2>
      ${move("marche", "Marche de 6 minutes", "Marchez le plus loin possible en 6 minutes, sans courir, sur un parcours plat. Vous pouvez ralentir ou vous arrêter si besoin : le chronomètre continue.")}
      <p>Ce test convient particulièrement aux débutants, aux personnes en surpoids ou en situation d’obésité, et aux seniors. Il mesure une endurance fonctionnelle, plus proche de la vie quotidienne que la course. ${cite("marche-6", "Enright et Sherrill, 1998")} ${cite("ats-marche", "ATS / ERS")}</p>
      <h3>Protocole simple à la maison ou dehors</h3>
      <ol>
        <li>Choisissez un couloir, un trottoir calme ou un tour de pâté de maisons. Mesurez une longueur, par exemple 20 mètres.</li>
        <li>Échauffez-vous 3 minutes en marchant lentement.</li>
        <li>Marchez 6 minutes à l’allure la plus rapide que vous pouvez tenir, sans courir.</li>
        <li>Comptez les longueurs, ajoutez le dernier morceau, notez la distance en mètres.</li>
        <li>Vous pouvez faire des pauses. Ne vous asseyez que si c’est nécessaire, et notez-le.</li>
      </ol>
      <p>À l’intérieur, un aller-retour trop court augmente les demi-tours et baisse un peu la distance. Refaites le test sur le même parcours pour comparer.</p>
      <h3>Barème pratique, adultes</h3>
      <div class="table-wrap"><table>
        <thead><tr><th>Niveau</th><th>Adulte, parcours standard</th><th>Débutant, surpoids, senior</th></tr></thead>
        <tbody>
          <tr><td>À construire</td><td>Moins de 300 m</td><td>Moins de 250 m</td></tr>
          <tr><td>Débutant</td><td>300 à 399 m</td><td>250 à 349 m</td></tr>
          <tr><td>Intermédiaire</td><td>400 à 499 m</td><td>350 à 449 m</td></tr>
          <tr><td>Confirmé</td><td>500 à 599 m</td><td>450 à 549 m</td></tr>
          <tr><td>Avancé</td><td>600 m ou plus</td><td>550 m ou plus</td></tr>
        </tbody>
      </table></div>
      <p>Chez des adultes en bonne santé, des études de référence trouvent souvent une distance médiane autour de 500 à 580 mètres, plus basse en moyenne chez les femmes, les personnes plus âgées, plus petites ou plus lourdes. ${cite("marche-6", "Enright et Sherrill, 1998")} Votre progrès personnel compte plus qu’une case du tableau.</p>

      <h2 id="cooper">Cooper 12 minutes et demi-Cooper 6 minutes</h2>
      ${move("course", "Course pour le test de Cooper", "Courez ou alternez course et marche pendant 12 minutes, ou 6 minutes pour le demi-Cooper. Notez la distance. Ce test s’adresse aux personnes déjà capables de courir.")}
      <p>Le test de Cooper consiste à parcourir la plus grande distance possible en 12 minutes. ${cite("cooper", "Cooper, 1968")} Le demi-Cooper, sur 6 minutes, est un peu moins long. Il reste un effort soutenu : ne le choisissez pas pour une première reprise.</p>
      <h3>Protocole</h3>
      <ol>
        <li>Échauffement : 8 à 10 minutes de marche, puis quelques accélérations courtes.</li>
        <li>Parcours plat, idéalement une piste ou un tour mesuré.</li>
        <li>Partez à une allure que vous pensez tenir jusqu’au bout. Un départ trop rapide fait s’écrouler la fin.</li>
        <li>À 12 minutes, ou 6 minutes, notez la distance.</li>
        <li>Marchez encore 3 à 5 minutes pour redescendre.</li>
      </ol>
      <h3>Barème Cooper 12 minutes, repères classiques, 20 à 49 ans</h3>
      <div class="table-wrap"><table>
        <thead><tr><th>Niveau</th><th>Femme</th><th>Homme</th></tr></thead>
        <tbody>
          <tr><td>À construire</td><td>Moins de 1 400 m</td><td>Moins de 1 600 m</td></tr>
          <tr><td>Débutant</td><td>1 400 à 1 699 m</td><td>1 600 à 1 999 m</td></tr>
          <tr><td>Intermédiaire</td><td>1 700 à 1 999 m</td><td>2 000 à 2 399 m</td></tr>
          <tr><td>Confirmé</td><td>2 000 à 2 399 m</td><td>2 400 à 2 799 m</td></tr>
          <tr><td>Avancé</td><td>2 400 m ou plus</td><td>2 800 m ou plus</td></tr>
        </tbody>
      </table></div>
      <p>Pour le demi-Cooper, une lecture simple consiste à comparer la distance de 6 minutes à environ la moitié de ces seuils. Après 50 ans, les distances de référence baissent. ${cite("cooper", "Cooper, 1968")}</p>

      <h2 id="progression-cardio">Conseils de progression</h2>
      <ul>
        <li>Si la marche de 6 minutes est basse : marchez presque tous les jours, d’abord plus longtemps, puis un peu plus vite. Voir <a href="/cardio.html">cardio</a> et <a href="/profil-debutant.html">profil débutant</a>.</li>
        <li>En surpoids ou obésité : gardez la marche, les pauses et un avis médical. Voir <a href="/profil-obesite.html">reprise en douceur</a>. ${cite("has-obesite", "HAS")}</li>
        <li>Après 65 ans : marche, équilibre, et renforcement. Voir <a href="/profil-seniors.html">profil seniors</a>.</li>
        <li>Si vous tenez déjà la course : la plupart des séances restent faciles ou modérées. Voir <a href="/profil-endurance.html">profil endurance</a>.</li>
        <li>Refaites le même test toutes les 4 à 6 semaines, dans des conditions proches.</li>
      </ul>
      <p>Le bilan qui rassemble force, cardio et mobilité est sur la page <a href="/test-bilan-complet.html">bilan sportif complet</a>.</p>
      ${sources(`${cite("oms-ap", "OMS, 2020")}, ${cite("ruffier", "IRBMS")}, ${cite("marche-6", "Enright et Sherrill, 1998")}, ${cite("ats-marche", "ATS / ERS, 2014")}, ${cite("cooper", "Cooper, 1968")}, ${cite("has-obesite", "HAS, 2022")}.`)}
    `,
  },
  {
    slug: "test-bilan-complet",
    title: "Bilan sportif complet",
    section: "Tests sportifs",
    description: "Calculateur de bilan sportif : force, cardio et mobilité, avec profil, points forts, axes prioritaires et suivi dans le temps.",
    body: `
      <p class="kicker">Accès complet</p>
      <p class="fresh">Mis à jour régulièrement</p>
      <h1>Calculateur de bilan sportif complet</h1>
      <p>Faites d’abord les tests, puis saisissez vos résultats. Le calculateur donne un niveau par domaine, un point fort, un axe prioritaire et des liens vers les pages NutriSport adaptées. Il fonctionne dans votre navigateur, sans service extérieur.</p>
      <div class="callout">Ce bilan est une auto-évaluation. Il ne remplace pas un médecin. Arrêtez les tests en cas de douleur, de malaise ou d’essoufflement inhabituel.</div>
      ${goldenRules()}
      <p class="offer-line">Accès à vie • Aucun abonnement</p>
      <p>Protocoles détaillés : <a href="/test-force.html">tests de force</a> et <a href="/test-endurance.html">tests d’endurance</a>. Mini-test gratuit : <a href="/tests-sportifs.html">aperçu des tests sportifs</a>.</p>

      <section class="section tool" id="bilan">
        <h2>Saisir vos résultats</h2>
        <p id="bilan-reminder" class="notice" hidden></p>
        <form id="bilan-form" class="form-grid">
          <label>Sexe, pour les barèmes
            <select name="sex">
              <option value="femme">Femme</option>
              <option value="homme">Homme</option>
            </select>
          </label>
          <label>Profil pour la marche
            <select name="profile">
              <option value="standard">Adulte, parcours standard</option>
              <option value="doux">Débutant, surpoids ou senior</option>
            </select>
          </label>
          <label>Variante de pompes
            <select name="push_variant">
              <option value="mur">Pompes contre le mur</option>
              <option value="genoux">Pompes sur les genoux</option>
              <option value="classiques">Pompes classiques</option>
            </select>
          </label>
          <label>Répétitions de pompes
            <input name="push_reps" type="number" min="0" max="120" value="8" required>
          </label>
          <label>Planche (secondes)
            <input name="plank" type="number" min="0" max="300" value="25" required>
          </label>
          <label>Chaise contre le mur (secondes)
            <input name="chair" type="number" min="0" max="300" value="25" required>
          </label>
          <label>Squats en 1 minute
            <input name="squats" type="number" min="0" max="80" value="18" required>
          </label>
          <label>Mobilité, de 0 à 10
            <input name="mobility" type="number" min="0" max="10" value="5" required>
          </label>
          <label>Test cardio réalisé
            <select name="cardio_type">
              <option value="marche">Marche de 6 minutes</option>
              <option value="ruffier">Ruffier-Dickson</option>
              <option value="demi-cooper">Demi-Cooper, 6 minutes</option>
              <option value="cooper">Cooper, 12 minutes</option>
            </select>
          </label>
          <label data-cardio="marche">Distance de marche en 6 minutes (m)
            <input name="walk" type="number" min="50" max="900" value="400">
          </label>
          <label data-cardio="course">Distance de course (m)
            <input name="run" type="number" min="200" max="4000" value="900">
          </label>
          <label data-cardio="ruffier">P0, pouls au repos
            <input name="p0" type="number" min="35" max="220" value="70">
          </label>
          <label data-cardio="ruffier">P1, pouls juste après
            <input name="p1" type="number" min="35" max="220" value="120">
          </label>
          <label data-cardio="ruffier">P2, pouls après 1 minute
            <input name="p2" type="number" min="35" max="220" value="90">
          </label>
          <p class="sources">Mobilité : 0 = très raide ou douloureux, 10 = mouvements du quotidien fluides, sans douleur vive. En cas de douleur, voyez aussi <a href="/mal-de-dos.html">le module dos</a>.</p>
          <button class="btn btn-primary" type="submit">Calculer mon bilan</button>
        </form>
        <div id="bilan-result" class="result" hidden></div>
      </section>

      <section class="section">
        <h2>Suivre l’évolution</h2>
        <p>Le bilan est enregistré sur cet appareil. Si vous êtes connecté avec l’accès complet, il est aussi gardé dans l’espace personnel. Refaire le bilan tous les 30 jours suffit pour voir une tendance. Un test trop rapproché varie surtout avec la fatigue du jour.</p>
        <div id="bilan-history" class="result"></div>
        <p><a href="/espace.html">Ouvrir l’espace coach personnel</a></p>
      </section>
      ${sources(`${cite("oms-ap", "OMS, 2020")}, ${cite("acsm-force", "ACSM, 2009")}, ${cite("ruffier", "IRBMS")}, ${cite("marche-6", "Enright et Sherrill, 1998")}, ${cite("cooper", "Cooper, 1968")}.`)}
    `,
  },
];
