import { cite, fig, sources, goldenRules, safetyBlock } from "./helpers.js";

function pose(id, name, html) {
  return `
    <article class="exercise" id="${id}">
      <h3>${name}</h3>
      <figure>
        <img src="/diagrams/${id}.svg" alt="Schéma de la posture ${name}, position de départ et position d’arrivée">
        <figcaption>Départ à gauche, arrivée à droite. Schéma simple, pas une démonstration professionnelle.</figcaption>
      </figure>
      ${html}
      ${safetyBlock(id)}
    </article>`;
}

function sessionPreview(title, duration, goal, benefits) {
  return `
    <article class="card">
      <p class="badge badge-paid">Accès complet</p>
      <p class="fresh">Mis à jour régulièrement</p>
      <h3>${title}</h3>
      <p><strong>Durée :</strong> ${duration}</p>
      <p><strong>Objectif :</strong> ${goal}</p>
      <p>${benefits}</p>
      <p class="offer-line">Accès à vie • Aucun abonnement</p>
      <a class="btn btn-primary" href="/acces.html">Voir l’offre</a>
    </article>`;
}

export const yogaPages = [
  {
    slug: "yoga",
    title: "Yoga débutant à la maison",
    section: "Gratuit",
    description: "Yoga débutant à la maison, sans matériel : bienfaits pour le dos, le stress et le sommeil, respiration simple et quatre postures faciles.",
    body: `
      <p class="kicker">Aperçu gratuit</p>
      <p class="fresh">Mis à jour régulièrement</p>
      <h1>Yoga débutant à la maison, sans matériel</h1>
      <p class="lead">Le yoga, ici, c’est bouger lentement, respirer, et s’arrêter avant la douleur. Pas besoin d’être souple, ni d’avoir un tapis de marque. Un sol stable, une tenue confortable et quelques minutes suffisent pour commencer.</p>
      ${fig("/images/types-exercice.jpg", "Personne qui s’étire, pour illustrer une pratique de yoga douce à la maison", "Une pratique courte et régulière aide souvent plus qu’une séance trop ambitieuse.")}

      <div class="callout"><strong>Écoutez vos sensations.</strong> Une tension légère peut être normale. Une douleur vive, un fourmillement, un vertige ou un essoufflement inhabituel demandent d’arrêter. En cas de douleur aiguë, de blessure, de grossesse, de maladie ou de reprise après une longue pause, demandez un avis médical avant de commencer. Ce guide ne pose pas de diagnostic et ne remplace pas un cours encadré ni un professionnel de santé.</div>
      ${goldenRules()}

      <h2>Pourquoi essayer le yoga, concrètement</h2>
      <p>Le yoga associe postures, respiration et temps de pause. Le NCCIH indique qu’il peut aider le bien-être général, le stress, le sommeil et l’équilibre, et qu’il peut apporter un léger bénéfice pour certaines douleurs, dont le bas du dos. ${cite("nccih-yoga", "NCCIH")} Ces effets varient selon les personnes. Ils ne sont pas une promesse de guérison.</p>
      <ul>
        <li><strong>Le corps.</strong> Les postures lentes sollicitent la mobilité, l’équilibre et un renforcement doux. L’OMS rappelle que l’activité physique, y compris l’assouplissement, compte pour la santé des adultes. ${cite("oms-ap", "OMS, 2020")}</li>
        <li><strong>Le dos et la posture.</strong> Après une journée assise, quelques mouvements lents aident souvent à se « déplier ». La HAS cite le yoga parmi les activités de type corps-esprit étudiées dans la lombalgie commune chronique, sans en faire un traitement unique. ${cite("has-yoga-dos", "HAS, 2024")} ${cite("has-lombalgie", "HAS, 2019")}</li>
        <li><strong>Le stress.</strong> Ralentir le souffle et l’attention peut diminuer la sensation de tension. Ce n’est pas un traitement de l’anxiété.</li>
        <li><strong>Le sommeil.</strong> Une routine calme le soir, loin des écrans, prépare parfois mieux la nuit. L’AASM rappelle aussi l’intérêt d’horaires réguliers. ${cite("sommeil", "AASM et SRS, 2015")} ${cite("aasm-hygiene", "AASM")}</li>
      </ul>
      <p>Santé publique France conseille de bouger chaque jour et de couper le temps assis. ${cite("spf", "Santé publique France")} Dix minutes de yoga doux peuvent faire partie de ces pauses, sans remplacer la marche ni le renforcement.</p>

      <h2>Zéro matériel indispensable</h2>
      <ul>
        <li>Un sol qui ne glisse pas. Un tapis aide, un tapis de yoga n’est pas obligatoire.</li>
        <li>Un mur, utile pour l’équilibre et pour les jambes au mur plus tard.</li>
        <li>Une chaise stable, si s’asseoir au sol est inconfortable.</li>
        <li>Un coussin ou une couverture pliée, pour les genoux ou pour surélever le bassin.</li>
      </ul>
      <p>Pas besoin de tenue spéciale, ni de savoir faire le grand écart. Si une posture classique est trop intense, prenez la variante plus facile. C’est encore du yoga.</p>

      <nav class="toc" aria-label="Sommaire du yoga gratuit">
        <strong>Aller à</strong>
        <ol>
          <li><a href="#niveaux">Selon votre niveau</a></li>
          <li><a href="#respiration">Respiration simple</a></li>
          <li><a href="#postures">Quatre postures de base</a></li>
          <li><a href="#seances">Séances complètes</a></li>
        </ol>
      </nav>

      <h2 id="niveaux">Selon votre niveau, des adaptations concrètes</h2>
      <div class="grid cols-2">
        <article class="card">
          <h3>Grand débutant</h3>
          <p>Commencez par 8 à 12 minutes : respiration, chat-vache, posture de l’enfant, puis relaxation. Gardez les yeux ouverts si fermer les yeux gêne. Répétez la même courte routine plusieurs jours avant d’ajouter une posture.</p>
        </article>
        <article class="card">
          <h3>Intermédiaire</h3>
          <p>Si les bases sont confortables, allongez un peu les maintiens et ajoutez une posture debout adaptée. La bibliothèque illustrée, les séances par objectif et les programmes sur plusieurs semaines sont dans l’accès complet.</p>
        </article>
        <article class="card">
          <h3>Reprise après une pause</h3>
          <p>Reprenez plus bas que votre ancien niveau. Deux séances courtes valent mieux qu’une séance longue mal tolérée. Notez ce qui tire, ce qui soulage, et progressez seulement si le lendemain reste confortable.</p>
        </article>
        <article class="card">
          <h3>Corps raide, surpoids ou senior</h3>
          <p>Utilisez la chaise, le mur et les coussins. Pliez les genoux. Évitez de forcer l’amplitude. Après 65 ans, l’équilibre compte autant que la souplesse : gardez un appui à portée de main. ${cite("oms-ap", "OMS")} En cas de surpoids ou d’obésité, un avis médical avant de commencer reste utile. ${cite("has-obesite", "HAS")}</p>
        </article>
      </div>

      <h2 id="respiration">Respiration simple, deux techniques guidées</h2>
      <p>La respiration se pratique assis sur une chaise, ou allongé. Si vous avez le vertige, revenez tout de suite à une respiration normale. Ne bloquez jamais le souffle longtemps.</p>

      <article class="exercise" id="respiration-abdominale">
        <h3>1. Respiration abdominale</h3>
        <figure>
          <img src="/diagrams/yoga-respiration.svg" alt="Schéma de la respiration abdominale, ventre au repos puis ventre qui se gonfle">
          <figcaption>À gauche, le ventre est calme. À droite, il se gonfle doucement à l’inspire.</figcaption>
        </figure>
        <ol class="breath-steps">
          <li><strong>Installez-vous.</strong> Dos soutenu, épaules basses, une main sur le ventre, l’autre sur la poitrine.</li>
          <li><strong>Inspirez par le nez</strong> en comptant jusqu’à 4. Le ventre pousse un peu la main. La poitrine bouge peu.</li>
          <li><strong>Expirez par le nez ou la bouche</strong> en comptant jusqu’à 6. Le ventre redescend, sans rentrer de force.</li>
          <li><strong>Répétez</strong> 6 à 8 cycles, soit environ 2 minutes. Si le compte 4-6 est trop long, comptez 3-4.</li>
        </ol>
        <p><strong>Durée conseillée :</strong> 2 minutes. <strong>Quand :</strong> au début d’une séance, ou le soir. <strong>Adaptation :</strong> si le nez est bouché, respirez par la bouche, plus lentement.</p>
        ${safetyBlock("respiration-abdominale")}
      </article>

      <article class="exercise" id="coherence">
        <h3>2. Cohérence cardiaque, version simple</h3>
        <figure>
          <img src="/diagrams/yoga-coherence.svg" alt="Schéma d’une personne assise pour pratiquer une respiration régulière de cohérence cardiaque">
          <figcaption>Assis, dos droit sans raideur, inspire et expire de même durée.</figcaption>
        </figure>
        <ol class="breath-steps">
          <li><strong>Asseyez-vous</strong> pieds au sol, mains sur les cuisses.</li>
          <li><strong>Inspirez</strong> en comptant jusqu’à 5.</li>
          <li><strong>Expirez</strong> en comptant jusqu’à 5, sans pause forcée.</li>
          <li><strong>Continuez</strong> 5 minutes si c’est confortable, sinon 2 minutes. L’idée est un rythme régulier, pas une performance.</li>
        </ol>
        <p><strong>Variante 4-7-8, seulement si elle vous convient :</strong> inspirez sur 4, retenez doucement sur 7, expirez sur 8. Faites 3 cycles maximum au début. Si retenir le souffle angoisse ou donne le vertige, restez sur la cohérence 5-5, sans rétention.</p>
        <p><strong>Durée conseillée :</strong> 2 à 5 minutes. <strong>Respiration associée :</strong> nasale si possible. <strong>Précaution :</strong> pas de rétention longue en cas de problème cardiaque, respiratoire, de grossesse ou d’hypertension non suivie, sans avis médical.</p>
        ${safetyBlock("coherence")}
      </article>

      <h2 id="postures">Quatre postures de base, faciles pour débuter</h2>
      <p>Faites-les dans l’ordre. Respirez. Sortez d’une posture dès que la gêne devient vive. Un coussin sous les genoux ou les fesses n’est pas un échec.</p>

      ${pose("yoga-enfant", "Posture de l’enfant (Balasana)", `
        <ol>
          <li>Mettez-vous à genoux, gros orteils proches, genoux écartés de la largeur du tapis si le ventre ou les cuisses le demandent.</li>
          <li>Asseyez-vous vers les talons. Si les fesses ne descendent pas, posez un coussin entre fesses et talons.</li>
          <li>Penchez le buste, front vers le sol ou sur les mains empilées. Les bras peuvent s’allonger devant, ou rester le long du corps.</li>
          <li>Respirez dans le dos. Pour sortir, ramenez les mains près des genoux et redressez-vous lentement.</li>
        </ol>
        <p><strong>Durée conseillée :</strong> 5 à 8 respirations, ou 30 à 60 secondes. <strong>Respiration :</strong> inspire dans le dos, expire en relâchant les épaules.</p>
        <p><strong>Bienfaits recherchés :</strong> pause, dos qui s’allonge, hanches qui se plient sans charge.</p>
        <p><strong>Précautions :</strong> si les genoux protestent, glissez une couverture dessous, ou faites la version chaise : assis, penchez le buste sur les cuisses, front sur les avant-bras. Évitez si le genou est douloureux ou récemment blessé, sans avis.</p>
      `)}

      ${pose("chat-vache", "Chat-vache (Marjaryasana-Bitilasana)", `
        <ol>
          <li>À quatre pattes, poignets sous les épaules, genoux sous les hanches. Si les poignets gênent, posez les avant-bras au sol.</li>
          <li>En soufflant, arrondissez le dos comme un chat, regard vers les cuisses.</li>
          <li>En inspirant, laissez le ventre descendre un peu et le regard se lever légèrement : c’est la vache. Ne cassez pas la nuque.</li>
          <li>Enchaînez 6 à 8 allers-retours lents. Le mouvement reste petit si le bas du dos est sensible.</li>
        </ol>
        <p><strong>Durée conseillée :</strong> 1 à 2 minutes. <strong>Respiration :</strong> expire en chat, inspire en vache.</p>
        <p><strong>Bienfaits recherchés :</strong> mobilité douce de la colonne, souvent agréable après la position assise.</p>
        <p><strong>Précautions :</strong> version chaise : assis, mains sur les genoux, arrondissez puis redressez le dos. Arrêtez en cas de douleur vive lombaire ou de fourmillements dans une jambe.</p>
      `)}

      ${pose("yoga-chien", "Chien tête en bas, adapté débutant", `
        <ol>
          <li>Partez à quatre pattes. Reculez les orteils. Montez les genoux du sol seulement si les poignets et le dos le permettent.</li>
          <li>Poussez le sol avec les mains, hanches vers le haut et l’arrière. Les genoux restent pliés. Le dos s’allonge plus que les jambes ne se tendent.</li>
          <li>Talons vers le sol, sans obligation de les poser. Tête entre les bras, nuque longue.</li>
          <li>Tenez 3 à 5 respirations, puis revenez à quatre pattes. Version encore plus facile : mains sur une chaise ou un mur, hanches en arrière.</li>
        </ol>
        <p><strong>Durée conseillée :</strong> 3 à 5 respirations, deux fois. <strong>Respiration :</strong> souffle régulier, sans bloquer.</p>
        <p><strong>Bienfaits recherchés :</strong> étirement de l’arrière des jambes et des épaules, sensation d’allonger le dos.</p>
        <p><strong>Précautions :</strong> évitez ou demandez un avis en cas de glaucome, d’hypertension non suivie, de vertiges, ou de blessure au poignet. Si les ischio-jambiers sont très raides, pliez davantage les genoux. Ne cherchez pas la forme « parfaite » du V.</p>
      `)}

      ${pose("yoga-savasana", "Posture de relaxation (Savasana)", `
        <ol>
          <li>Allongez-vous sur le dos. Écartez un peu les pieds, paumes vers le ciel ou vers le sol, selon le confort des épaules.</li>
          <li>Si le bas du dos tire, pliez les genoux, pieds au sol, ou glissez un coussin sous les genoux.</li>
          <li>Fermez les yeux seulement si cela vous convient. Sinon, regard doux vers le plafond ou le sol.</li>
          <li>Laissez le souffle naturel. Pour sortir, pliez les genoux, roulez sur le côté, puis redressez-vous.</li>
        </ol>
        <p><strong>Durée conseillée :</strong> 2 à 5 minutes. <strong>Respiration :</strong> libre, ou expire un peu plus longue que l’inspire.</p>
        <p><strong>Bienfaits recherchés :</strong> retour au calme, fin de séance, transition vers le repos.</p>
        <p><strong>Précautions :</strong> en cas de reflux ou d’inconfort allongé à plat, surélevez le buste. En fin de grossesse, préférez le côté, selon l’avis reçu. Ne vous endormez pas au milieu d’une pièce froide sans couverture si vous avez froid.</p>
      `)}

      <h2>Erreurs fréquentes au début</h2>
      <ul>
        <li>Chercher l’amplitude maximale dès le premier jour.</li>
        <li>Bloquer la respiration pour « tenir » plus longtemps.</li>
        <li>Comparer sa posture à une photo avancée.</li>
        <li>Sauter la relaxation finale, alors qu’elle fait partie de la séance.</li>
        <li>Continuer malgré une douleur vive, en se disant que « ça doit tirer ».</li>
      </ul>

      <section class="section" id="seances">
        <h2>Aperçu des séances complètes</h2>
        <p>Les bases ci-dessus sont gratuites, sans compte. Les séances guidées par objectif, la bibliothèque illustrée, les respirations plus avancées et les programmes sur plusieurs semaines font partie de l’accès complet. Un compte permet aussi une orientation de départ dans l’espace personnel.</p>
        <div class="grid cols-2">
          ${sessionPreview("Yoga spécial dos et posture", "20 minutes", "Soulager les tensions du bas du dos, de la nuque et des épaules après la position assise.", "Échauffement, chat-vache, sphinx doux, torsion adaptée, puis relaxation. Progression débutant vers intermédiaire.")}
          ${sessionPreview("Yoga du soir pour mieux dormir", "10 à 15 minutes", "Calmer le rythme avant le coucher, sans séance intense.", "Respiration lente, postures au sol, jambes au mur si elles conviennent, Savasana prolongé.")}
          ${sessionPreview("Yoga souplesse et mobilité globale", "25 minutes", "Hanches, arrière des cuisses, colonne et épaules, même si vous n’êtes pas souple.", "Étirements progressifs, variantes chaise et coussin, sans chercher le grand écart.")}
          ${sessionPreview("Yoga anti-stress et récupération active", "15 à 20 minutes", "Relâcher la pression, ou récupérer entre deux séances de sport.", "Respiration guidée, enchaînements fluides, retour au calme.")}
        </div>
        <div class="offer">
          <p class="offer-line">Accès à vie • Aucun abonnement</p>
          <p>L’accès complet ouvre aussi les programmes yoga sur plusieurs semaines, le guide des postures et l’accompagnement personnalisé dans l’espace personnel.</p>
          <div class="actions">
            <a class="btn btn-primary" href="/acces.html">Voir l’offre</a>
            <a class="btn btn-secondary" href="/yoga-seances.html">Voir les séances</a>
            <a class="btn btn-secondary" href="/espace.html">Ouvrir mon espace</a>
          </div>
        </div>
      </section>
      ${sources(`${cite("nccih-yoga", "NCCIH")}, ${cite("oms-ap", "OMS, 2020")}, ${cite("spf", "Santé publique France")}, ${cite("has-lombalgie", "HAS, 2019")}, ${cite("has-yoga-dos", "HAS, 2024")}, ${cite("sommeil", "AASM et SRS, 2015")}, ${cite("aasm-hygiene", "AASM")}, ${cite("has-obesite", "HAS")}.`)}
    `,
  },
  {
    slug: "yoga-postures",
    title: "Bibliothèque de postures de yoga",
    section: "Yoga",
    description: "Bibliothèque illustrée de postures de yoga : bienfaits, respiration, erreurs fréquentes, variantes et pranayama accessible.",
    body: `
      <p class="kicker">Accès complet</p>
      <h1>Bibliothèque de postures et respirations</h1>
      <p>Ces fiches complètent les quatre postures gratuites. Chaque posture indique un objectif simple, le souffle, les erreurs fréquentes et une variante. Le NCCIH rappelle que le yoga est en général une activité sûre pour une personne en bonne santé lorsqu’il est pratiqué avec prudence, et que les débutants gagnent à éviter les postures extrêmes. ${cite("nccih-yoga", "NCCIH")}</p>
      <div class="callout"><strong>Arrêtez</strong> en cas de douleur vive, de fourmillement, de vertige ou d’essoufflement inhabituel. Demandez un avis médical en cas de blessure, de douleur aiguë, de grossesse ou de maladie.</div>
      ${goldenRules()}

      <nav class="toc" aria-label="Sommaire de la bibliothèque yoga">
        <strong>Aller à</strong>
        <ol>
          <li><a href="#debout">Postures debout</a></li>
          <li><a href="#sol">Postures au sol</a></li>
          <li><a href="#pranayama">Respirations accessibles</a></li>
          <li><a href="#niveaux-payants">Selon le niveau</a></li>
        </ol>
      </nav>

      <h2 id="debout">Postures debout</h2>
      ${pose("yoga-montagne", "Montagne (Tadasana)", `
        <p><strong>Bienfaits recherchés :</strong> ancrage, posture debout, point de départ des enchaînements.</p>
        <ol>
          <li>Pieds écartés de la largeur du bassin, orteils un peu ouverts.</li>
          <li>Genoux souples, bassin neutre, tête au-dessus du bassin.</li>
          <li>Épaules basses, bras le long du corps, mâchoire relâchée.</li>
        </ol>
        <p><strong>Respiration :</strong> 5 respirations calmes. <strong>Durée :</strong> 30 à 45 secondes.</p>
        <p><strong>Erreurs fréquentes :</strong> verrouiller les genoux, avancer la tête, hausser les épaules.</p>
        <p><strong>Variantes :</strong> dos contre le mur ; pieds un peu plus écartés si l’équilibre est fragile ; une main sur une chaise.</p>
      `)}
      ${pose("yoga-guerrier", "Guerrier I adapté (Virabhadrasana I)", `
        <p><strong>Bienfaits recherchés :</strong> force des jambes, ouverture des hanches, stabilité.</p>
        <ol>
          <li>Fente courte, pied avant à plat, talon arrière un peu levé ou pied arrière ouvert.</li>
          <li>Genou avant au-dessus de la cheville, sans rentrer vers l’intérieur.</li>
          <li>Buste droit. Bras vers le ciel seulement si les épaules restent basses. Sinon, mains sur les hanches.</li>
        </ol>
        <p><strong>Respiration :</strong> 4 à 6 souffles de chaque côté. <strong>Durée :</strong> 20 à 40 secondes par côté.</p>
        <p><strong>Erreurs fréquentes :</strong> fente trop longue, genou avant qui dépasse trop et s’effondre, cambrure lombaire.</p>
        <p><strong>Variantes :</strong> fente plus courte ; mains sur une chaise ; version très haute, presque une montagne décalée. Seniors et reprise : gardez un appui.</p>
      `)}
      ${pose("yoga-chien", "Chien tête en bas, progression", `
        <p>La version débutant est sur la <a href="/yoga.html#yoga-chien">page yoga gratuite</a>. Ici, si les ischio-jambiers le permettent, allongez un peu les jambes sans arrondir le haut du dos. Gardez les genoux pliés dès que le dos s’arrondit.</p>
        <p><strong>Erreurs fréquentes :</strong> reporter tout le poids sur les poignets, hausser les épaules jusqu’aux oreilles, bloquer le souffle.</p>
        <p><strong>Variantes :</strong> mains sur chaise ; avant-bras au mur ; un pied au sol, l’autre genou plié.</p>
      `)}

      <h2 id="sol">Postures au sol</h2>
      ${pose("yoga-enfant", "Enfant, variantes", `
        <p>Revoir les bases sur la <a href="/yoga.html#yoga-enfant">page gratuite</a>. Variantes utiles : genoux très écartés si le ventre est présent ; front sur un coussin ; bras le long du corps si les épaules sont raides.</p>
        <p><strong>Erreurs fréquentes :</strong> forcer les fesses vers les talons malgré une douleur de genou ; retenir le souffle.</p>
      `)}
      ${pose("chat-vache", "Chat-vache, précision", `
        <p>Gardez le mouvement fluide. En vache, le regard reste doux, sans jeter la tête en arrière. En chat, poussez le sol sans bloquer les coudes.</p>
        <p><strong>Erreurs fréquentes :</strong> aller trop vite ; laisser le bassin partir trop loin ; s’affaisser dans les épaules.</p>
        <p><strong>Variante :</strong> version assise sur chaise, déjà décrite dans la partie gratuite.</p>
      `)}
      ${pose("yoga-sphinx", "Sphinx", `
        <p><strong>Bienfaits recherchés :</strong> ouverture douce de l’avant du buste, mobilité du haut du dos.</p>
        <ol>
          <li>Allongé sur le ventre, avant-bras au sol, coudes sous les épaules ou un peu devant.</li>
          <li>Poussez légèrement les avant-bras, poitrine vers l’avant, pubis lourd.</li>
          <li>Fesses relâchées. Le bas du dos ne doit pas pincer.</li>
        </ol>
        <p><strong>Respiration :</strong> 5 à 8 souffles. <strong>Durée :</strong> 30 à 60 secondes.</p>
        <p><strong>Erreurs fréquentes :</strong> trop monter, épaules aux oreilles, pieds trop tournés qui crispent les lombaires.</p>
        <p><strong>Variantes :</strong> coussin sous le bassin ; sphinx très bas ; à éviter si l’extension du dos est douloureuse. Dans ce cas, restez au chat-vache.</p>
      `)}
      ${pose("pont-fessier", "Pont adapté (Setu Bandha, version douce)", `
        <p><strong>Bienfaits recherchés :</strong> fessiers, arrière des jambes, ouverture de l’avant des hanches.</p>
        <ol>
          <li>Allongé, genoux pliés, pieds à plat, écartés du bassin.</li>
          <li>Expirez, poussez dans les pieds, montez le bassin sans coller les genoux ni cambrer à l’excès.</li>
          <li>Bras le long du corps. Redescendez vertèbre après vertèbre.</li>
        </ol>
        <p><strong>Respiration :</strong> inspire en bas, expire en montant, 6 à 8 répétitions lentes, ou maintien 3 respirations.</p>
        <p><strong>Erreurs fréquentes :</strong> monter trop haut, tourner les genoux vers l’extérieur, bloquer la nuque.</p>
        <p><strong>Variantes :</strong> petit pont seulement ; coussin sous le bassin en maintien très bas. Évitez si le cou est fragile.</p>
      `)}
      ${pose("yoga-torsion", "Torsion douce assise", `
        <p><strong>Bienfaits recherchés :</strong> mobilité de la colonne, souvent utile après le bureau.</p>
        <ol>
          <li>Assis, une jambe pliée, l’autre allongée ou pliée selon le confort. Sur une chaise : pieds au sol.</li>
          <li>Grandissez-vous à l’inspire. À l’expire, tournez le buste, main sur le genou ou le dossier.</li>
          <li>Le bassin reste lourd. La tête suit le mouvement sans à-coup.</li>
        </ol>
        <p><strong>Durée :</strong> 4 respirations par côté. <strong>Respiration :</strong> grandir à l’inspire, tourner un peu plus à l’expire, sans forcer.</p>
        <p><strong>Erreurs fréquentes :</strong> s’affaisser, tirer avec le bras, tourner depuis la nuque seulement.</p>
        <p><strong>Variantes :</strong> torsion allongée genoux vers un côté ; amplitude très petite si le dos est sensible.</p>
      `)}
      ${pose("yoga-papillon", "Papillon (Baddha Konasana adapté)", `
        <p><strong>Bienfaits recherchés :</strong> hanches, intérieur des cuisses.</p>
        <ol>
          <li>Assis, plantes de pieds jointes, genoux ouverts.</li>
          <li>Surélevez le bassin avec un coussin si le dos s’arrondit.</li>
          <li>Dos long. Les genoux descendent seulement avec le relâchement, jamais en poussant avec les mains.</li>
        </ol>
        <p><strong>Durée :</strong> 45 à 90 secondes. <strong>Respiration :</strong> expire en relâchant l’aine.</p>
        <p><strong>Erreurs fréquentes :</strong> arrondir le dos, appuyer sur les genoux, comparer l’ouverture.</p>
        <p><strong>Variantes :</strong> pieds plus loin du bassin ; une jambe à la fois ; version allongée, mollets sur une chaise.</p>
      `)}
      ${pose("etirement-ischio", "Étirement assis de l’arrière des cuisses", `
        <p><strong>Bienfaits recherchés :</strong> ischio-jambiers, dos long.</p>
        <ol>
          <li>Assis, une jambe allongée, l’autre pliée. Fléchissez le pied de la jambe allongée.</li>
          <li>Penchez depuis les hanches, dos long, jusqu’à une tension légère.</li>
          <li>Pas de rebond. Changez de côté.</li>
        </ol>
        <p><strong>Durée :</strong> 20 à 40 secondes par côté. <strong>Respiration :</strong> expire en avançant d’un centimètre, sans douleur vive.</p>
        <p><strong>Erreurs fréquentes :</strong> arrondir le dos pour « aller plus loin », verrouiller le genou douloureusement.</p>
        <p><strong>Variantes :</strong> sangle ou serviette autour du pied ; jambe un peu pliée ; version chaise déjà vue dans le guide dos.</p>
      `)}
      ${pose("yoga-jambes-mur", "Jambes au mur", `
        <p><strong>Bienfaits recherchés :</strong> pause, jambes lourdes, transition vers le soir.</p>
        <ol>
          <li>Asseyez-vous de côté près d’un mur, puis basculez pour poser le bassin près du mur et les jambes vers le haut.</li>
          <li>Si les ischio-jambiers tirent trop, éloignez un peu le bassin.</li>
          <li>Bras au sol, respiration lente. Pour sortir, pliez les genoux et roulez sur le côté.</li>
        </ol>
        <p><strong>Durée :</strong> 1 à 3 minutes. <strong>Respiration :</strong> expire longue.</p>
        <p><strong>Erreurs fréquentes :</strong> coller le bassin au point de cambrer, rester trop longtemps dès le premier essai.</p>
        <p><strong>Variantes :</strong> mollets sur l’assise d’une chaise, plus simple pour beaucoup de débutants. Prudence en cas de glaucome, de reflux important ou de vertiges.</p>
      `)}
      ${pose("yoga-savasana", "Savasana, pour aller plus loin", `
        <p>Après une séance complète, restez 3 à 8 minutes. Couverture si besoin. Une main sur le ventre aide à sentir le souffle ralentir. Les détails de base sont sur la <a href="/yoga.html#yoga-savasana">page gratuite</a>.</p>
      `)}

      <h2 id="pranayama">Pranayama accessible</h2>
      <p>Le pranayama désigne ici des respirations guidées, simples, sans technique avancée. Les deux bases gratuites restent le point de départ : <a href="/yoga.html#respiration">respiration abdominale et cohérence</a>.</p>
      <article class="card" id="respiration-carree">
        <h3>Respiration carrée</h3>
        <ol class="breath-steps">
          <li>Inspirez sur 4.</li>
          <li>Pause poumons pleins sur 4, seulement si c’est confortable.</li>
          <li>Expirez sur 4.</li>
          <li>Pause poumons vides sur 4, sans forcer.</li>
        </ol>
        <p>4 cycles. Si les pauses gênent, faites seulement inspire 4, expire 4. Pas de rétention en cas de vertige, de grossesse ou de problème cardiorespiratoire sans avis.</p>
        ${safetyBlock("respiration-carree")}
      </article>
      <article class="card" id="nadi">
        <h3>Respiration alternée, version très simple</h3>
        <p>Assis, bouchez doucement une narine avec le pouce, inspirez par l’autre, changez, expirez. 6 cycles. Le geste reste léger. Si le nez est bouché, revenez à la cohérence cardiaque. Ce n’est pas un exercice de performance.</p>
        ${safetyBlock("nadi")}
      </article>
      <article class="card" id="expire-longue">
        <h3>Expire plus longue, pour le soir</h3>
        <p>Inspirez sur 4, expirez sur 6 ou 8. 8 cycles. Utile avant Savasana. Si le souffle manque, raccourcissez.</p>
        ${safetyBlock("expire-longue")}
      </article>

      <h2 id="niveaux-payants">Repères selon le niveau</h2>
      <ul>
        <li><strong>Grand débutant :</strong> montagne, enfant, chat-vache, Savasana, respiration abdominale. 10 à 15 minutes.</li>
        <li><strong>Débutant régulier :</strong> ajoutez chien adapté, torsion assise, pont doux. 15 à 20 minutes.</li>
        <li><strong>Intermédiaire :</strong> guerrier adapté, sphinx, papillon, jambes au mur, séances de 20 à 30 minutes.</li>
        <li><strong>Corps raide :</strong> coussins, genoux pliés, chaise. L’amplitude vient après la régularité.</li>
        <li><strong>Surpoids :</strong> genoux écartés en enfant, chien mains sur chaise, torsions assises. Évitez les compressions inconfortables du ventre.</li>
        <li><strong>Senior :</strong> appuis, lever du sol en plusieurs temps, équilibre près d’un mur. ${cite("oms-ap", "OMS")}</li>
      </ul>
      <p>Les séances guidées sont sur la page <a href="/yoga-seances.html">séances et programmes yoga</a>.</p>
      ${sources(`${cite("nccih-yoga", "NCCIH")}, ${cite("oms-ap", "OMS, 2020")}, ${cite("has-lombalgie", "HAS, 2019")}.`)}
    `,
  },
  {
    slug: "yoga-seances",
    title: "Séances et programmes de yoga",
    section: "Yoga",
    description: "Séances guidées de yoga dos, sommeil, souplesse et anti-stress, avec programmes sur plusieurs semaines.",
    body: `
      <p class="kicker">Accès complet</p>
      <h1>Séances guidées et programmes yoga</h1>
      <p>Chaque séance suit le même fil : arriver, échauffer, enchaîner, revenir au calme. Les temps sont indicatifs. Si une posture ne convient pas, prenez la variante de la <a href="/yoga-postures.html">bibliothèque</a>. Les bases gratuites restent disponibles sur la <a href="/yoga.html">page yoga</a>.</p>
      <div class="callout">Ces séances ne traitent pas une maladie. En cas de douleur aiguë ou de blessure, arrêtez et demandez un avis médical. La HAS rappelle qu’en cas de lombalgie, l’activité se choisit aussi selon la préférence de la personne, de façon progressive. ${cite("has-lombalgie", "HAS, 2019")}</div>
      ${goldenRules()}
      <p>Chaque posture de la <a href="/yoga-postures.html">bibliothèque</a> détaille les erreurs à éviter, le risque de blessure et le bon repère. Si une posture de séance ne convient pas, prenez la variante plutôt que de forcer.</p>

      <nav class="toc" aria-label="Sommaire des séances yoga">
        <strong>Aller à</strong>
        <ol>
          <li><a href="#dos">Dos et posture</a></li>
          <li><a href="#soir">Soir et sommeil</a></li>
          <li><a href="#souplesse">Souplesse et mobilité</a></li>
          <li><a href="#stress">Anti-stress et récupération</a></li>
          <li><a href="#programmes-yoga">Programmes sur plusieurs semaines</a></li>
        </ol>
      </nav>

      <article class="card" id="dos">
        <h2>Yoga spécial dos et posture — 20 minutes</h2>
        <p><strong>Objectif :</strong> soulager les tensions du bas du dos, de la nuque et des épaules après la position assise. <strong>Niveau :</strong> débutant, avec options intermédiaires.</p>
        <figure>
          <img src="/diagrams/chat-vache.svg" alt="Schéma du chat-vache, mouvement central de la séance dos">
          <figcaption>Le chat-vache ouvre souvent la séance dos : petit mouvement, souffle régulier.</figcaption>
        </figure>
        <h3>1. Arrivée, 2 minutes</h3>
        <p>Assis ou allongé, respiration abdominale 6 cycles. Sentez le contact du dos ou des pieds.</p>
        <h3>2. Échauffement, 3 minutes</h3>
        <ol>
          <li>Montagne, 5 respirations, ou assis pieds au sol si rester debout fatigue.</li>
          <li>Cercles d’épaules lents, 6 vers l’avant, 6 vers l’arrière.</li>
          <li>Menton un peu rentré, 6 fois, sans baisser la tête.</li>
        </ol>
        ${safetyBlock("yoga-montagne")}
        ${safetyBlock("cercles-epaules")}
        ${safetyBlock("menton-rentre")}
        <h3>3. Enchaînement, 10 minutes</h3>
        <ol>
          <li>Chat-vache, 8 allers-retours, mouvement petit.</li>
          <li>Posture de l’enfant, 6 respirations. Variante chaise si les genoux gênent.</li>
          <li>Sphinx très bas, 5 respirations, seulement si l’extension ne pince pas. Sinon, restez à quatre pattes et allongez un bras puis l’autre.</li>
          <li>Torsion douce assise ou sur chaise, 4 respirations par côté.</li>
          <li>Pont doux, 6 montées lentes, ou bascule du bassin allongé si le pont est trop fort.</li>
        </ol>
        ${safetyBlock("chat-vache")}
        ${safetyBlock("yoga-enfant")}
        ${safetyBlock("yoga-sphinx")}
        ${safetyBlock("yoga-torsion")}
        ${safetyBlock("pont-fessier")}
        <h3>4. Retour au calme, 5 minutes</h3>
        <p>Savasana, genoux pliés si le bas du dos tire. Expire un peu plus longue.</p>
        ${safetyBlock("yoga-savasana")}
        <h3>Progression</h3>
        <ul>
          <li><strong>Débutant :</strong> gardez les variantes chaise et les petits mouvements, 3 fois par semaine.</li>
          <li><strong>Intermédiaire :</strong> ajoutez le chien tête en bas adapté, 4 respirations, et allongez Savasana à 6 minutes.</li>
        </ul>
        <p>Le suivi douleur et mobilité peut se noter dans <a href="/espace.html">l’espace personnel</a>.</p>
      </article>

      <article class="card" id="soir">
        <h2>Yoga du soir pour mieux dormir — 10 à 15 minutes</h2>
        <p><strong>Objectif :</strong> ralentir avant le coucher. Pas de posture stimulante, pas d’écran pendant la séance. L’AASM conseille aussi une chambre propice au sommeil et des horaires réguliers. ${cite("aasm-hygiene", "AASM")}</p>
        <figure>
          <img src="/diagrams/yoga-savasana.svg" alt="Schéma de Savasana, relaxation allongée en fin de séance du soir">
          <figcaption>Le soir, la relaxation n’est pas un supplément : c’est le cœur de la séance.</figcaption>
        </figure>
        <h3>Déroulé</h3>
        <ol>
          <li><strong>2 minutes.</strong> Lumière basse. Inspire 4, expire 6, 8 cycles.</li>
          <li><strong>2 minutes.</strong> Chat-vache très lent, 6 fois, ou version assise au bord du lit.</li>
          <li><strong>2 minutes.</strong> Enfant, 6 respirations, ou buste posé sur les cuisses.</li>
          <li><strong>3 minutes.</strong> Jambes au mur, ou mollets sur une chaise. Si cela ne convient pas, genoux pliées, pieds au sol.</li>
          <li><strong>4 à 6 minutes.</strong> Savasana. Si le sommeil vient, la séance a rempli son rôle. Sinon, levez-vous pour une activité calme plutôt que de lutter au lit. ${cite("aasm-hygiene", "AASM")}</li>
        </ol>
        ${safetyBlock("expire-longue")}
        ${safetyBlock("chat-vache")}
        ${safetyBlock("yoga-enfant")}
        ${safetyBlock("yoga-jambes-mur")}
        ${safetyBlock("yoga-savasana")}
        <p><strong>Progression :</strong> débutant, 10 minutes. Intermédiaire, 15 minutes en allongeant seulement la respiration et Savasana, sans ajouter de posture intense.</p>
      </article>

      <article class="card" id="souplesse">
        <h2>Yoga souplesse et mobilité globale — 25 minutes</h2>
        <p><strong>Objectif :</strong> hanches, ischio-jambiers, colonne et épaules, de façon progressive, même sans être souple.</p>
        <figure>
          <img src="/diagrams/yoga-papillon.svg" alt="Schéma du papillon, ouverture douce des hanches">
          <figcaption>Le papillon se fait dos long, bassin éventuellement surélevé.</figcaption>
        </figure>
        <h3>Déroulé</h3>
        <ol>
          <li><strong>Échauffement, 4 minutes.</strong> Marche sur place, cercles de poignets et d’épaules, chat-vache 8 fois.</li>
          <li><strong>Colonne, 4 minutes.</strong> Torsion assise, 4 respirations par côté.</li>
          <li><strong>Hanches, 6 minutes.</strong> Papillon 1 minute, puis fente basse genou au sol si confortable, 4 respirations par côté. Coussin sous le genou.</li>
          <li><strong>Arrière des cuisses, 4 minutes.</strong> Étirement assis, 30 secondes par jambe, deux passages.</li>
          <li><strong>Épaules, 3 minutes.</strong> Enfant bras allongés, ou mains sur le dossier d’une chaise, buste qui recule.</li>
          <li><strong>Retour au calme, 4 minutes.</strong> Savasana.</li>
        </ol>
        ${safetyBlock("chat-vache")}
        ${safetyBlock("yoga-torsion")}
        ${safetyBlock("yoga-papillon")}
        ${safetyBlock("fente-mobilite")}
        ${safetyBlock("etirement-ischio")}
        ${safetyBlock("yoga-enfant")}
        ${safetyBlock("yoga-savasana")}
        <p><strong>Progression :</strong> semaines 1 et 2, amplitudes petites. Ensuite, ajoutez 10 secondes de maintien, jamais de douleur vive. Un corps raide progresse souvent par la régularité, pas par la force.</p>
      </article>

      <article class="card" id="stress">
        <h2>Yoga anti-stress et récupération active — 15 à 20 minutes</h2>
        <p><strong>Objectif :</strong> relâcher la pression, ou récupérer entre deux séances de sport, sans chercher la fatigue.</p>
        <figure>
          <img src="/diagrams/yoga-coherence.svg" alt="Schéma d’une respiration assise régulière pour la séance anti-stress">
          <figcaption>La séance commence et se termine par un souffle régulier.</figcaption>
        </figure>
        <h3>Déroulé</h3>
        <ol>
          <li><strong>3 minutes.</strong> Cohérence 5-5, assis.</li>
          <li><strong>4 minutes.</strong> Enchaînement fluide : montagne, flexion avant genoux pliés, demi-redressement, retour. 5 fois, lentement.</li>
          <li><strong>4 minutes.</strong> Guerrier adapté, 4 respirations par côté, mains sur les hanches si besoin. Puis chien adapté, 3 respirations.</li>
          <li><strong>3 minutes.</strong> Torsion allongée douce, 4 respirations par côté.</li>
          <li><strong>4 minutes.</strong> Expire longue, puis Savasana.</li>
        </ol>
        ${safetyBlock("coherence")}
        ${safetyBlock("yoga-montagne")}
        ${safetyBlock("flexion-avant")}
        ${safetyBlock("yoga-guerrier")}
        ${safetyBlock("yoga-chien")}
        ${safetyBlock("torsion-allongee")}
        ${safetyBlock("expire-longue")}
        ${safetyBlock("yoga-savasana")}
        <p>Après le sport, attendez que le souffle soit redescendu. Le yoga de récupération n’est pas un second entraînement intense. ${cite("oms-ap", "OMS")}</p>
        <p><strong>Progression :</strong> débutant, 15 minutes et guerrier très court. Intermédiaire, 20 minutes avec un second passage de l’enchaînement debout.</p>
      </article>

      <section class="section" id="programmes-yoga">
        <h2>Programmes structurés</h2>
        <h3>4 semaines, grand débutant</h3>
        <ol>
          <li><strong>Semaine 1.</strong> Trois séances de 10 minutes : respiration, enfant, chat-vache, Savasana.</li>
          <li><strong>Semaine 2.</strong> Ajoutez la montagne et la torsion assise. Toujours 10 à 12 minutes.</li>
          <li><strong>Semaine 3.</strong> Ajoutez le chien adapté, mains éventuellement sur chaise. 15 minutes.</li>
          <li><strong>Semaine 4.</strong> Alternez séance dos et séance du soir. Notez dans l’espace personnel ce qui a été fait.</li>
        </ol>
        <h3>6 semaines, dos et posture</h3>
        <ol>
          <li><strong>Semaines 1 et 2.</strong> Séance dos en version douce, trois fois par semaine. Marche les autres jours si elle convient.</li>
          <li><strong>Semaines 3 et 4.</strong> Ajoutez le pont et le sphinx bas, si l’extension est confortable.</li>
          <li><strong>Semaines 5 et 6.</strong> Gardez trois séances. Ajoutez 5 minutes de mobilité le matin, sans séance complète. Si la douleur augmente d’une semaine à l’autre, revenez à l’étape précédente et demandez un avis. ${cite("has-yoga-dos", "HAS, 2024")}</li>
        </ol>
        <h3>3 semaines, soir et sommeil</h3>
        <ol>
          <li><strong>Semaine 1.</strong> Routine de 10 minutes, quatre soirs.</li>
          <li><strong>Semaine 2.</strong> Même routine, cinq soirs, heure de lever plus stable. ${cite("sommeil", "AASM")}</li>
          <li><strong>Semaine 3.</strong> 15 minutes, en allongeant Savasana. Le journal de sommeil de l’espace personnel aide à voir une tendance, pas à juger une seule nuit.</li>
        </ol>
        <h3>4 semaines, souplesse</h3>
        <ol>
          <li><strong>Semaine 1.</strong> Séance souplesse deux fois, amplitudes petites.</li>
          <li><strong>Semaine 2.</strong> Trois fois, en gardant les coussins.</li>
          <li><strong>Semaine 3.</strong> Ajoutez le papillon en fin de journée de bureau, 1 minute.</li>
          <li><strong>Semaine 4.</strong> Trois séances. Comparez le confort, pas la photo d’une posture avancée.</li>
        </ol>
        <p>L’orientation selon votre niveau, vos zones sensibles et le temps disponible se règle dans <a href="/espace.html">l’espace personnel</a>, dès la création d’un compte. Les séances détaillées de cette page s’ouvrent avec l’accès complet.</p>
      </section>
      ${sources(`${cite("nccih-yoga", "NCCIH")}, ${cite("has-lombalgie", "HAS, 2019")}, ${cite("has-yoga-dos", "HAS, 2024")}, ${cite("sommeil", "AASM et SRS, 2015")}, ${cite("aasm-hygiene", "AASM")}, ${cite("oms-ap", "OMS, 2020")}.`)}
    `,
  },
];
