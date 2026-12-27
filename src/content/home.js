import { fig, cite, sources } from "./helpers.js";
import { HOME_FAQ, OFFICIAL_DESCRIPTION } from "../seo.js";

export const homePages = [
  {
    slug: "index",
    title: "Accueil",
    section: "Accueil",
    description: OFFICIAL_DESCRIPTION,
    body: `
      <section class="hero">
        <div>
          <p class="kicker">Guide de santé générale, nutrition et sport</p>
          <p class="fresh">Mis à jour régulièrement</p>
          <h1>NutriSport — Guide de santé générale, nutrition et sport</h1>
          <p class="lead">${OFFICIAL_DESCRIPTION}</p>
          <div class="actions">
            <a class="btn btn-primary" href="/trois-reperes.html">Lire les 3 repères gratuits</a>
            <a class="btn btn-secondary" href="/acces.html">Voir l’offre</a>
          </div>
        </div>
        ${fig("/images/hero-nutrition-sport.jpg", "Personne qui fait un squat, personne qui marche et assiette de poulet, riz et légumes, pour illustrer le sport et la nutrition", "Trois gestes de base : renforcer, marcher, et composer une assiette lisible.")}
      </section>

      <section class="section" id="offre">
        <h2>Gratuit, ou accès complet à vie</h2>
        <div class="grid cols-2">
          <article class="card">
            <p class="badge">Gratuit</p>
            <h3>Sans compte et sans paiement</h3>
            <ul>
              <li><a href="/nutrition.html">Les bases de la nutrition</a></li>
              <li><a href="/exercices.html">Les bases du sport</a></li>
              <li><a href="/apercu-exercices.html">Quelques petits exercices en aperçu</a></li>
              <li><a href="/trois-reperes.html">Trois explications peu connues, sourcées</a></li>
              <li><a href="/#astuces">Astuces alimentaires rapides</a></li>
              <li><a href="/mal-de-dos.html">Mal de dos, posture et test de mobilité</a></li>
              <li><a href="/sommeil.html">Sommeil, récupération et cycles de sommeil</a></li>
              <li><a href="/yoga.html">Yoga débutant à la maison, respiration et postures</a></li>
              <li><a href="/tests-sportifs.html">Tests sportifs à la maison, mini-test gratuit</a></li>
              <li><a href="/avertissement.html">Avertissement médical</a> et <a href="/sources.html">sources</a></li>
            </ul>
          </article>
          <article class="card offer">
            <p class="badge badge-paid">Accès complet</p>
            <p class="fresh">Mis à jour régulièrement</p>
            <h3>Tous les guides et l’espace coach</h3>
            <p class="offer-line">Accès à vie • Aucun abonnement</p>
            <p>Tous les guides détaillés, la bibliothèque d’exercices, les programmes, les profils, la FAQ, le calculateur, le guide dos, le programme sommeil, les séances et programmes de yoga, la nutrition générale, les tests de force, d’endurance et le bilan sportif, et l’espace coach personnel avec le suivi douleur, mobilité, sommeil, yoga et tests.</p>
            <a class="btn btn-primary" href="/acces.html">Voir l’offre</a>
          </article>
        </div>
      </section>

      <section class="section" id="trois-reperes">
        <h2>3 explications utiles que peu de gens savent</h2>
        <div class="grid cols-3">
          <article class="card">
            <h3>La dépense hors séance</h3>
            <p>Le NEAT, activité hors sport, peut peser beaucoup dans la dépense de la journée. ${cite("neat", "Levine, 2004")}</p>
          </article>
          <article class="card">
            <h3>Les protéines de la journée</h3>
            <p>L’ISSN place le total quotidien avant une fenêtre stricte de 30 minutes. ${cite("issn-timing", "ISSN")}</p>
          </article>
          <article class="card">
            <h3>Pas de fonte localisée</h3>
            <p>Des abdominaux seuls n’ont pas réduit la graisse du ventre dans l’essai de Vispute. ${cite("spot", "Vispute, 2011")}</p>
          </article>
        </div>
        <p><a href="/trois-reperes.html">Lire les trois explications avec leurs sources</a></p>
      </section>

      <section class="section" id="astuces">
        <h2>Astuces alimentaires rapides</h2>
        <div class="grid cols-2">
          <article class="card">
            <h3>Le fruit entier plutôt que le jus</h3>
            <p>Santé publique France indique que les jus de fruits sont très sucrés et pauvres en fibres, et conseille de ne pas dépasser un verre par jour. Le fruit entier garde ses fibres, utiles à la satiété. ${cite("spf", "Santé publique France")}</p>
          </article>
          <article class="card">
            <h3>Vitamine C avec le fer végétal</h3>
            <p>L’Anses rappelle que la vitamine C facilite l’absorption du fer non héminique, celui des aliments d’origine végétale comme les légumineuses. Un fruit, un poivron ou un filet de citron dans le même repas aide. ${cite("anses-vitc", "Anses, vitamine C")} ${cite("anses-fer", "Anses, fer")}</p>
          </article>
          <article class="card">
            <h3>Les légumes surgelés nature comptent</h3>
            <p>Les fruits et légumes peuvent être frais, surgelés ou en conserve. Un sachet de légumes nature, sans sauce, reste un légume. Évitez les versions déjà cuisinées et salées. ${cite("spf", "Santé publique France")}</p>
          </article>
          <article class="card">
            <h3>Lire les 3 premiers ingrédients</h3>
            <p>La liste d’ingrédients est écrite par ordre de poids décroissant. Les trois premiers disent donc de quoi le produit est surtout fait. ${cite("ue-etiquetage", "règlement UE 1169/2011")}</p>
          </article>
        </div>
        <p>La lecture détaillée des étiquettes, les vitamines, les fibres et les repas à petit budget sont dans l’accès complet. <a href="/acces.html">Voir l’offre</a>.</p>
      </section>

      <section class="section" id="modules">
        <h2>Dos, posture, sommeil, yoga, récupération et tests</h2>
        <div class="grid cols-2">
          <article class="card">
            <p class="badge">Aperçu gratuit</p>
            <h3>Mal de dos, posture et mobilité</h3>
            <p>Pourquoi rester actif aide souvent plus qu’un repos prolongé au lit, quand consulter, et un test de posture et de mobilité. Les guides illustrés et le programme sont dans l’accès complet.</p>
            <a href="/mal-de-dos.html">Ouvrir l’aperçu et le test</a>
          </article>
          <article class="card">
            <p class="badge">Aperçu gratuit</p>
            <h3>Sommeil et récupération</h3>
            <p>Caféine, horloge interne, lien avec la récupération sportive et le poids, et un calculateur de cycles de sommeil. Le programme de 21 jours et le journal sont dans l’accès complet.</p>
            <a href="/sommeil.html">Ouvrir l’aperçu et le calculateur</a>
          </article>
          <article class="card">
            <p class="badge">Aperçu gratuit</p>
            <h3>Tests sportifs à la maison</h3>
            <p>Sécurité, échauffement, et un mini-test chaise contre le mur et gainage planche. Les tests de force, d’endurance et le bilan complet sont dans l’accès complet.</p>
            <a href="/tests-sportifs.html">Ouvrir l’aperçu et le mini-test</a>
          </article>
          <article class="card">
            <p class="badge">Aperçu gratuit</p>
            <h3>Yoga débutant à la maison</h3>
            <p>Bienfaits concrets, respiration simple et quatre postures faciles, sans matériel. Les séances guidées dos, sommeil, souplesse et anti-stress sont dans l’accès complet.</p>
            <a href="/yoga.html">Ouvrir le yoga gratuit</a>
          </article>
        </div>
      </section>

      <section class="section" id="themes">
        <h2>Thèmes populaires</h2>
        <ul class="theme-links">
          <li><a href="/bibliotheque.html">Abdos et gainage</a></li>
          <li><a href="/prise-de-masse.html">Prise de masse</a></li>
          <li><a href="/profil-perte-de-gras.html">Sèche et perte de poids</a></li>
          <li><a href="/profil-obesite.html">Obésité et reprise en douceur</a></li>
          <li><a href="/petits-exercices.html">Exercices maison sans matériel</a></li>
          <li><a href="/musculation.html">Musculation maison</a></li>
          <li><a href="/outils.html">Calculateur calories et protéines</a></li>
          <li><a href="/aliments.html">Quoi manger et rééquilibrage alimentaire</a></li>
          <li><a href="/timing-repas.html">Quand manger</a></li>
          <li><a href="/profil-debutant.html">Programme sportif débutant</a></li>
          <li><a href="/mal-de-dos.html">Mal de dos, lombalgie et posture bureau</a></li>
          <li><a href="/sommeil.html">Mieux dormir et cycles de sommeil</a></li>
          <li><a href="/yoga.html">Yoga débutant, respiration et étirements</a></li>
          <li><a href="/tests-sportifs.html">Tests sportifs d’auto-évaluation</a></li>
          <li><a href="/vitamines-mineraux.html">Vitamines, minéraux et micronutriments</a></li>
          <li><a href="/digestion.html">Digestion, fibres et microbiote</a></li>
          <li><a href="/etiquettes.html">Étiquettes, sucres, sel et graisses</a></li>
        </ul>
      </section>

      <section class="section" id="questions">
        <h2>Questions fréquentes</h2>
        <div class="faq">
          ${HOME_FAQ.map((item) => `<details><summary>${item.question}</summary><p>${item.answer}</p></details>`).join("")}
        </div>
        <p><a href="/faq.html">Voir la FAQ complète</a></p>
      </section>

      <section class="section companion-card" id="clairbudget">
        <p class="kicker">Un coup de pouce à côté</p>
        <h2>Se sentir bien, aussi dans sa tête</h2>
        <p>Prendre soin de son corps avec le sport et la nutrition, c’est déjà beaucoup. Pour se sentir bien dans sa tête et plus serein au quotidien, maîtriser son budget et son argent aide aussi.</p>
        <p><a class="btn btn-secondary" href="https://mon-budget-clair.onrender.com" target="_blank" rel="noopener noreferrer">Découvrir ClairBudget</a></p>
      </section>

      <section class="section grid cols-2">
        <article class="card">
          <h2>Ce que disent les repères publics</h2>
          <ul>
            <li>Au moins 5 fruits et légumes par jour. ${cite("spf", "Santé publique France")}</li>
            <li>150 à 300 minutes d’activité d’endurance modérée par semaine, et du renforcement au moins 2 fois par semaine. ${cite("oms-ap", "OMS")}</li>
            <li>Protéines : 0,83 g/kg/j pour l’adulte en bonne santé. ${cite("anses-prot", "Anses")}</li>
          </ul>
        </article>
        <article class="card">
          <h2>Ce que ce site ne fait pas</h2>
          <p>Il ne pose pas de diagnostic, ne prescrit pas de régime extrême et ne remplace pas un médecin. Les chiffres sont des repères, pas une ordonnance.</p>
          <a href="/avertissement.html">Lire l’avertissement complet</a>
        </article>
      </section>
      ${sources(`${cite("spf", "Santé publique France, 2019")}, ${cite("oms-ap", "OMS, 2020")}, ${cite("anses-prot", "Anses")}, ${cite("anses-vitc", "Anses, vitamine C")}, ${cite("anses-fer", "Anses, fer")}, ${cite("ue-etiquetage", "règlement UE 1169/2011")}, ${cite("neat", "Levine, 2004")}, ${cite("issn-timing", "ISSN, 2017")}, ${cite("spot", "Vispute et al., 2011")}.`)}
    `,
  },
];
