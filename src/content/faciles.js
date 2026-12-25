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

export const easyPages = [
  {
    slug: "petits-exercices",
    title: "Petits exercices",
    section: "Exercices",
    description: "Petits exercices faciles sans accessoire ou avec élastique, haltères, chaise, mur et objets du quotidien.",
    body: `
      <p class="kicker">Exercices</p>
      <h1>Petits exercices faciles</h1>
      ${fig("/images/maison-salle.jpg", "Exercices maison sans matériel : squat dans un salon, puis banc et haltères pour progresser", "On peut commencer sans matériel, puis ajouter un accessoire simple.")}
      <p>Ces exercices servent à bouger un peu chaque jour, ou à faire une micro-séance de 10 à 15 minutes. Ils ne remplacent pas, à eux seuls, les repères de l’OMS : 150 à 300 minutes d’activité modérée par semaine, et du renforcement au moins 2 jours par semaine. ${cite("oms-ap", "OMS")} Ils aident à démarrer, à couper le temps assis, et à garder une habitude quand la journée est courte. Santé publique France conseille aussi de marcher un peu toutes les 2 heures. ${cite("spf", "Santé publique France")}</p>
      <div class="callout"><strong>Avant de commencer.</strong> Arrêtez en cas de douleur vive, de vertige ou d’essoufflement inhabituel. En cas d’obésité, de maladie, de grossesse ou de reprise après une longue pause, demandez un avis médical.</div>
      ${goldenRules()}

      <nav class="toc" aria-label="Sommaire des petits exercices">
        <strong>Aller à</strong>
        <ol>
          <li><a href="#sans-accessoire">Sans accessoire</a></li>
          <li><a href="#micro-seance">Micro-séance de 10 à 15 minutes</a></li>
          <li><a href="#avec-accessoires">Avec accessoires simples</a></li>
          <li><a href="#bureau">Au bureau ou en journée chargée</a></li>
        </ol>
      </nav>

      <section class="section" id="sans-accessoire">
        <h2>Sans accessoire</h2>
        <p>Le poids du corps, une chaise stable, un mur et le sol suffisent. Gardez un appui si l’équilibre est fragile.</p>
        ${move("squat-chaise", "Se lever d’une chaise", "Asseyez-vous sur une chaise stable, pieds à plat. Penchez légèrement le buste, poussez dans les talons et levez-vous sans élan. Rasseyez-vous lentement. 2 à 3 séries de 6 à 10. Utile en reprise, et après 65 ans pour la force des jambes.")}
        ${move("pompe-mur", "Pompes contre le mur", "Mains sur le mur, un peu plus larges que les épaules. Corps aligné. Pliez les coudes pour approcher la poitrine du mur, puis poussez. 2 à 3 séries de 8 à 12. Plus facile que les pompes au sol.")}
        ${move("chaise", "Chaise contre le mur", "Dos contre le mur, descendez jusqu’à une position confortable, genoux au-dessus des pieds. Tenez 20 à 40 secondes, 3 fois. Respirez.")}
        ${move("pont-fessier", "Pont fessier", "Allongé, genoux fléchis. Poussez dans les talons, montez le bassin, serrez les fessiers sans cambrer. 2 à 3 séries de 10 à 15.")}
        ${move("planche", "Planche", "Avant-bras au sol, corps aligné. Commencez sur les genoux si besoin. 3 maintiens de 15 à 30 secondes.")}
        ${move("fente", "Fente courte", "Petit pas en arrière plutôt qu’un grand pas en avant si l’équilibre manque. Tenez-vous à un mur. 2 séries de 6 par jambe.")}
        ${move("chat-vache", "Chat-vache", "À quatre pattes, arrondissez puis creusez doucement le dos, sans douleur. 6 à 8 cycles lents, pour la mobilité.")}
        ${move("marche", "Marche", "10 à 20 minutes, à une allure où parler reste possible. C’est l’activité la plus simple pour augmenter le volume de la semaine.")}
      </section>

      <section class="section" id="micro-seance">
        <h2>Micro-séance de 10 à 15 minutes</h2>
        <p>À faire à la maison, sans matériel. Enchaînez calmement, avec 30 à 45 secondes de récupération entre les exercices.</p>
        <div class="table-wrap"><table>
          <thead><tr><th>Ordre</th><th>Exercice</th><th>Dose de départ</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Marche sur place ou montées de genoux lentes</td><td>2 minutes</td></tr>
            <tr><td>2</td><td>Se lever d’une chaise</td><td>8 répétitions</td></tr>
            <tr><td>3</td><td>Pompes contre le mur</td><td>8 répétitions</td></tr>
            <tr><td>4</td><td>Pont fessier</td><td>10 répétitions</td></tr>
            <tr><td>5</td><td>Planche sur les genoux</td><td>20 secondes</td></tr>
            <tr><td>6</td><td>Chat-vache</td><td>6 cycles</td></tr>
          </tbody>
        </table></div>
        <p>Répétez le tour une deuxième fois si la technique reste propre. Deux ou trois micro-séances dans la semaine peuvent compléter la marche, en attendant un programme plus complet sur la page <a href="/programmes.html">programmes</a>.</p>
      </section>

      <section class="section" id="avec-accessoires">
        <h2>Avec accessoires simples</h2>
        <p>Un accessoire sert à rendre l’exercice un peu plus difficile, ou plus confortable. Il n’est pas obligatoire pour progresser au début.</p>
        <div class="grid cols-2">
          <article class="card"><h3>Tapis</h3><p>Confort au sol pour la planche, le pont et la mobilité. Il ne change pas l’exercice.</p></article>
          <article class="card"><h3>Élastique</h3><p>Tirages, rotations, et aide pour apprendre un mouvement. Choisissez une tension légère au début.</p></article>
          <article class="card"><h3>Haltères</h3><p>Squat gobelet, rowing, développé. Une paire légère suffit pour commencer.</p></article>
          <article class="card"><h3>Kettlebell</h3><p>Utile pour un soulevé de terre simple ou un porté. La technique passe avant la charge.</p></article>
          <article class="card"><h3>Corde à sauter</h3><p>Cardio court. Commencez par 20 à 30 secondes, puis marchez. Évitez si les articulations sont douloureuses.</p></article>
          <article class="card"><h3>Objets du quotidien</h3><p>Bouteilles d’eau, sac à dos chargé de livres, serviette. Vérifiez que le sac est bien fermé.</p></article>
        </div>
        ${move("rowing-elastique", "Tirage avec élastique", "Fixez l’élastique à une poignée de porte solide, ou tenez-le devant vous. Tirez les coudes vers l’arrière, serrez les omoplates, revenez lentement. 2 à 3 séries de 10 à 12.")}
        ${move("curl-bouteille", "Curl avec bouteilles", "Une bouteille d’eau dans chaque main. Coudes près du corps, montez sans balancer le dos, redescendez en 2 secondes. 2 séries de 10 à 12.")}
        ${move("squat-sac", "Squat avec sac à dos", "Sac contre la poitrine, comme un gobelet. Pieds largeur d’épaules, hanches en arrière, talons au sol. 2 à 3 séries de 8. Arrêtez si le dos s’arrondit.")}
        ${move("souleve-de-terre", "Soulevé de terre avec sacs ou haltères", "Charges proches des jambes, dos neutre, poussez le sol. Amplitude confortable. 3 séries de 6 à 8, charge légère pour apprendre.")}
        <h3>Corde à sauter, mode d’emploi prudent</h3>
        <ol>
          <li>Échauffez-vous 3 minutes en marchant ou en montant les genoux.</li>
          <li>Sautez 20 secondes, puis récupérez 40 secondes.</li>
          <li>Répétez 6 à 8 fois si les appuis restent légers.</li>
          <li>Remplacez par de la marche rapide si les genoux, les mollets ou le souffle posent problème.</li>
        </ol>
        ${safetyBlock("corde-sauter")}
      </section>

      <section class="section" id="bureau">
        <h2>Au bureau ou en journée chargée</h2>
        <ul>
          <li>Au bout de 2 heures assis, levez-vous, marchez quelques minutes et étirez-vous. ${cite("spf", "SPF")}</li>
          <li>Faites 8 levers de chaise, sans vous aider des mains si possible.</li>
          <li>Poussez le mur 8 fois, comme une pompe facile.</li>
          <li>Tenez-vous sur un pied 10 secondes près du bureau, pour l’équilibre, surtout après 65 ans. ${cite("oms-ap", "OMS")}</li>
          <li>Ouvrez la poitrine et tournez doucement le haut du dos, sans forcer le cou.</li>
        </ul>
        ${safetyBlock("squat-chaise")}
        ${safetyBlock("pompe-mur")}
        ${safetyBlock("equilibre-un-pied")}
        ${safetyBlock("ouverture-buste")}
        <p>Ces pauses ne sont pas une séance complète. Elles réduisent le temps assis. La séance, elle, peut être la micro-séance du soir.</p>
      </section>
      ${sources(`${cite("oms-ap", "OMS, 2020")}, ${cite("spf", "Santé publique France")}.`)}
    `,
  },
];
