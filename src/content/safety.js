function item(what, why) {
  return { what, why };
}

export const SAFETY = {
  squat: {
    mistakes: [
      item("Genoux qui rentrent vers l’intérieur.", "Le genou n’est plus dans l’axe du pied. Cela tire sur les ligaments et peut irriter le cartilage, surtout en bas du squat."),
      item("Talons qui décollent.", "Le poids part vers l’avant. Les genoux et les chevilles encaissent trop, et l’équilibre devient fragile."),
      item("Dos qui s’arrondit en bas.", "Le bas du dos se plie sous la charge. Les disques lombaires sont comprimés de façon inégale, ce qui peut déclencher une douleur vive."),
      item("Descente trop rapide, ou genoux verrouillés en haut.", "L’élan empêche de contrôler le mouvement. Un verrouillage brutal des genoux surcharge l’articulation."),
    ],
    cue: "Pieds stables, genoux qui suivent la pointe des pieds, talons au sol, dos long. Remontez sans claquer les genoux.",
  },
  fente: {
    mistakes: [
      item("Pas trop court, genou avant qui s’effondre vers l’intérieur.", "Le genou sort de l’axe. Les ligaments et la rotule travaillent de travers, ce qui peut faire mal tout de suite ou après la séance."),
      item("Buste qui tombe vers l’avant.", "Le dos s’arrondit et l’équilibre se perd. Le bas du dos et le genou avant prennent alors trop de charge."),
      item("Grand pas mal contrôlé, ou perte d’équilibre.", "Un appui instable peut provoquer une chute, une torsion du genou ou une entorse de cheville."),
    ],
    cue: "Pas assez long pour garder le talon avant au sol, genou avant au-dessus du pied, buste droit. Tenez-vous à un mur si besoin.",
  },
  "souleve-de-terre": {
    mistakes: [
      item("Dos rond.", "La colonne se plie au lieu de rester neutre. Les disques lombaires sont comprimés d’un côté, ce qui est une cause fréquente de lumbago."),
      item("Charge trop loin des jambes.", "Le levier s’allonge. Le bas du dos doit alors porter beaucoup plus, même avec une charge légère."),
      item("Hyperextension en haut, ou charge trop lourde pour la technique.", "Se cambrer fort en fin de mouvement pince les lombaires. Une charge trop lourde force le dos à compenser."),
    ],
    cue: "Dos neutre, poitrine ouverte, charge près des tibias. Poussez le sol, puis tendez les hanches sans vous pencher en arrière.",
  },
  "pont-fessier": {
    mistakes: [
      item("Pousser avec les pointes de pieds.", "Les ischio-jambiers et le bas du dos prennent le relais. Les fessiers travaillent moins, et les lombaires se fatiguent."),
      item("Cambrer le bas du dos pour monter plus haut.", "Les vertèbres lombaires se pincent. Cela peut donner une douleur au bas du dos, surtout si le ventre n’est pas serré."),
      item("Monter trop vite, ou coller les genoux.", "L’élan enlève le contrôle. Des genoux qui se touchent désaxent aussi les hanches."),
    ],
    cue: "Poussez dans les talons, serrez les fessiers, montez jusqu’à une ligne épaules-hanches-genoux, sans cambrer.",
  },
  mollets: {
    mistakes: [
      item("Rebondir en bas.", "Le tendon d’Achille encaisse un choc répété. Cela peut l’irriter, surtout sur une marche."),
      item("Amplitude trop courte, ou se pencher trop.", "Le mollet travaille peu, et un buste trop penché charge les lombaires et l’équilibre."),
      item("Appui instable, sans se tenir.", "Une perte d’équilibre peut faire chuter, surtout après 65 ans ou en reprise."),
    ],
    cue: "Tenez-vous à un mur, montez sans à-coup, marquez une courte pause, redescendez lentement.",
  },
  pompes: {
    mistakes: [
      item("Hanches qui tombent, ou bassin trop haut.", "Si le bassin s’affaisse, le bas du dos se cambre et se comprime. S’il monte trop, les épaules et les poignets portent mal la charge."),
      item("Coudes trop ouverts, épaules vers les oreilles.", "L’épaule se pince. Cela peut irriter les tendons et donner une douleur à l’avant de l’épaule."),
      item("Tête qui part vers l’avant, ou amplitude trop courte.", "La nuque se crispe. Une descente trop petite fatigue peu le muscle, mais une descente forcée sans gainage charge les lombaires."),
    ],
    cue: "Corps aligné de la tête aux talons, ventre serré, coudes un peu vers l’arrière, regard vers le sol un peu devant les mains.",
  },
  "pompe-mur": {
    mistakes: [
      item("Pieds trop près du mur, ou corps cassé au bassin.", "Le mouvement devient trop facile ou mal aligné. Le bas du dos peut se cambrer si le ventre n’est pas tenu."),
      item("Coudes trop ouverts, épaules haussées.", "L’épaule se pince contre l’articulation. Une douleur à l’avant de l’épaule est un signal d’arrêt."),
      item("Mains qui glissent, mur instable.", "Une perte d’appui peut faire chuter ou tordre le poignet."),
    ],
    cue: "Mains un peu plus larges que les épaules, corps en planche inclinée, ventre serré, poitrine qui s’approche du mur.",
  },
  "pompe-genoux": {
    mistakes: [
      item("Hanches qui partent vers l’arrière, ou bassin qui tombe.", "Le corps n’est plus aligné. Le bas du dos se cambre, ou les épaules portent trop."),
      item("Coudes trop ouverts.", "L’épaule se retrouve en position de pincement, avec un risque de douleur au tendon."),
      item("Genoux durs au sol, sans protection.", "La pression directe peut irriter la rotule. Un tapis ou une serviette suffit souvent."),
    ],
    cue: "Ligne genoux-hanches-tête, poitrine vers le sol, coudes un peu rentrés. Protégez les genoux si le sol est dur.",
  },
  rowing: {
    mistakes: [
      item("Tirer avec le bas du dos, en se redressant par à-coups.", "Le mouvement part des lombaires au lieu du dos et des bras. Cela peut déclencher une douleur lombaire."),
      item("Hausser les épaules.", "Le cou et le haut des trapèzes se crispent. Des douleurs cervicales apparaissent souvent le soir même."),
      item("Dos rond, ou amplitude incomplète.", "Un dos arrondi comprime les disques. Une traction trop courte fatigue peu le dos, mais un à-coup trop fort irrite l’épaule."),
    ],
    cue: "Buste penché, dos neutre, coude vers la hanche, épaules basses. Redescendez sans laisser le poids tomber.",
  },
  "rowing-elastique": {
    mistakes: [
      item("Élastique mal fixé, ou poignée de porte fragile.", "L’élastique peut lâcher et revenir vers le visage, ou la porte peut s’ouvrir d’un coup."),
      item("Tirer en haussant les épaules, ou en cambrant.", "Le cou se crispe et le bas du dos se creuse. Les cervicales et les lombaires encaissent alors l’effort."),
      item("Revenir trop vite, élastique qui claque.", "Le retour non contrôlé peut irriter l’épaule et le coude."),
    ],
    cue: "Fixation solide, dos droit, coudes vers l’arrière, omoplates qui se rapprochent, retour lent.",
  },
  tractions: {
    mistakes: [
      item("Élan des jambes, ou menton qui part seul vers l’avant.", "Le corps se balance. Les épaules et le cou compensent, avec un risque de douleur cervicale et de traction sur l’épaule."),
      item("Descente en chute libre.", "L’épaule et le coude encaissent un choc. Les tendons peuvent s’irriter, surtout si la prise est trop large."),
      item("Épaules qui remontent vers les oreilles dès le départ.", "L’articulation de l’épaule n’est pas stable. Un pincement ou une douleur à l’avant de l’épaule peut suivre."),
    ],
    cue: "Épaules actives, poitrine vers la barre, descente contrôlée. Si besoin, commencez par des tractions australiennes ou un élastique.",
  },
  "developpe-militaire": {
    mistakes: [
      item("Cambrer le bas du dos pour pousser plus haut.", "Les lombaires se pincent sous la charge. Une douleur au bas du dos peut apparaître dès les premières séries."),
      item("Pousser la tête vers l’avant, ou hausser les épaules.", "La nuque se crispe et l’épaule perd de l’espace. Cela favorise les douleurs cervicales et le pincement d’épaule."),
      item("Descendre trop bas si l’épaule tire, ou verrouiller violemment les coudes.", "Une amplitude forcée irrite l’épaule. Un verrouillage brutal surcharge le coude."),
    ],
    cue: "Gainage serré, fessiers actifs, charge au-dessus de la tête sans casser le dos. Arrêtez si l’épaule pince.",
  },
  "elevation-laterale": {
    mistakes: [
      item("Charge trop lourde, ou élan du buste.", "Le corps se balance. L’épaule et le bas du dos compensent, au lieu du deltoïde."),
      item("Monter plus haut que les épaules en haussant.", "L’épaule se pince en haut du mouvement. Une douleur à l’avant ou sur le côté de l’épaule est fréquente dans ce cas."),
      item("Coudes trop tendus, ou descente trop rapide.", "Le coude et l’épaule encaissent un à-coup. Les tendons s’irritent plus vite."),
    ],
    cue: "Charge légère, épaules basses, montée jusqu’à hauteur d’épaules, descente lente.",
  },
  curl: {
    mistakes: [
      item("Balancer le dos pour monter la charge.", "Le bas du dos se cambre et se redresse par à-coups. Cela peut provoquer une douleur lombaire, surtout debout."),
      item("Coudes qui partent vers l’avant.", "Le biceps travaille moins, et l’épaule prend le relais dans une position peu stable."),
      item("Descente trop rapide, ou charge trop lourde.", "Le coude encaisse un choc. Une tendinite du coude peut s’installer si cela se répète."),
    ],
    cue: "Coudes près du corps, montée sans élan, descente en environ 2 secondes.",
  },
  "curl-bouteille": {
    mistakes: [
      item("Balancer le buste, ou se pencher en arrière.", "Le bas du dos compense. Même avec une bouteille, un à-coup répété peut irriter les lombaires."),
      item("Coudes qui s’écartent, épaules qui montent.", "Le cou se crispe et l’épaule travaille de travers."),
      item("Bouteille mal fermée, ou descente trop rapide.", "L’eau bouge et déséquilibre le geste. Une descente libre surcharge le coude."),
    ],
    cue: "Bouteille fermée, coudes collés au corps, montée calme, descente contrôlée.",
  },
  dips: {
    mistakes: [
      item("Descendre trop bas si l’épaule tire.", "L’avant de l’épaule s’étire trop. Cela peut pincer l’articulation et irriter les tendons."),
      item("Coudes trop ouverts, épaules vers les oreilles.", "L’épaule perd sa stabilité. Une douleur à l’épaule ou au sternum peut suivre."),
      item("Support instable, ou verrouillage brutal des coudes.", "Un banc qui glisse peut faire chuter. Un verrouillage sec surcharge le coude."),
    ],
    cue: "Support stable, épaules loin des oreilles, descente seulement tant que l’épaule reste confortable, pieds au sol pour débuter.",
  },
  planche: {
    mistakes: [
      item("Bassin trop bas, dos qui se cambre.", "Le bas du dos porte le poids du corps. Les lombaires se compriment et peuvent faire mal pendant ou après le maintien."),
      item("Bassin trop haut, en tente.", "Le gainage disparaît. Les épaules et les poignets prennent trop de charge, et l’exercice ne protège plus le dos."),
      item("Tête qui pend, ou respiration bloquée.", "La nuque se crispe. Bloquer le souffle fait monter la tension et fatigue plus vite, sans mieux protéger le dos."),
    ],
    cue: "Coudes sous les épaules, corps aligné, ventre et fessiers serrés, respiration continue. Passez sur les genoux dès que le bassin tombe.",
  },
  "gainage-lateral": {
    mistakes: [
      item("Hanche qui tombe vers le sol.", "Le côté du tronc lâche. Le bas du dos et l’épaule du bas encaissent alors la charge."),
      item("Épaule qui s’écrase, coude mal placé.", "L’épaule du bas se pince. Une douleur à l’épaule peut apparaître même si le temps tenu semble bon."),
      item("Rotation du buste, ou tête qui part.", "Le corps n’est plus aligné. Le cou et les lombaires compensent."),
    ],
    cue: "Coude sous l’épaule, hanche haute, tête-bassin-pieds alignés. Posez le genou du bas si la hanche tombe.",
  },
  chaise: {
    mistakes: [
      item("Genoux qui rentrent vers l’intérieur.", "Le genou n’est plus dans l’axe. Les ligaments et la rotule travaillent de travers, surtout si le maintien dure."),
      item("Descendre trop bas trop tôt, ou pieds trop près du mur.", "Les genoux avancent trop et se chargent trop. Une douleur à l’avant du genou est un signal pour remonter."),
      item("Retenir sa respiration, ou s’aider des mains sur les cuisses.", "Le souffle bloqué fatigue plus vite. S’aider des mains fausse l’effort et peut faire perdre l’équilibre en se relevant."),
    ],
    cue: "Dos contre le mur, genoux au-dessus des pieds, position confortable, respiration continue.",
  },
  marche: {
    mistakes: [
      item("Partir trop vite, ou trop longtemps dès le premier jour.", "Les mollets, les genoux et le souffle n’ont pas le temps de s’adapter. Courbatures fortes, ampoules ou essoufflement inhabituel peuvent suivre."),
      item("Chaussures inadaptées, sol glissant ou irrégulier.", "Le pied se tord plus facilement. Une entorse ou une douleur au genou peut arriver sur un simple trottoir."),
      item("Regarder le téléphone, ou marcher tête baissée longtemps.", "La nuque se crispe et l’équilibre baisse. Une chute ou une douleur cervicale devient plus probable."),
    ],
    cue: "Allure où parler reste possible, chaussures stables, regard loin, ralentir en fin de sortie.",
  },
  "montee-genoux": {
    mistakes: [
      item("Taper fort des pieds.", "Chaque impact remonte dans les genoux, les hanches et le bas du dos. Les articulations s’irritent plus vite qu’avec un appui léger."),
      item("Se pencher en arrière.", "Le bas du dos se cambre pour compenser. Une douleur lombaire peut apparaître même sur un exercice court."),
      item("Aller trop vite dès le début.", "La technique se casse, le souffle monte trop, et le risque de faux pas augmente."),
    ],
    cue: "Appuis légers, buste droit, rythme où vous restez stable. Ralentissez dès que les pieds deviennent lourds.",
  },
  "chat-vache": {
    mistakes: [
      item("Forcer l’amplitude, surtout en creusant le bas du dos.", "Une cambrure trop grande pince les lombaires. Une douleur vive ou un fourmillement dans une jambe demande d’arrêter."),
      item("Bloquer la respiration, ou aller trop vite.", "Le mouvement devient saccadé. Le dos se crispe au lieu de se mobiliser."),
      item("S’affaisser dans les épaules, ou casser la nuque en vache.", "Les poignets et le cou prennent trop de charge. Une douleur cervicale peut suivre si la tête part trop en arrière."),
    ],
    cue: "Mouvement petit et lent, expire en chat, inspire en vache, regard doux. Posez les avant-bras si les poignets gênent.",
  },
  "fente-mobilite": {
    mistakes: [
      item("Genou avant qui s’effondre vers l’intérieur.", "Le genou sort de l’axe. Les ligaments travaillent de travers, même sans charge."),
      item("Rotation forcée du bas du dos.", "La torsion part des lombaires au lieu du haut du dos. Cela peut irriter le bas du dos."),
      item("Perte d’équilibre, ou genou arrière douloureux au sol.", "Une chute ou une pression trop forte sur la rotule peut arriver si le sol est dur et le geste trop ambitieux."),
    ],
    cue: "Genou avant au-dessus du pied, coussin sous le genou arrière, rotation douce du buste, appui de la main au sol.",
  },
  "rotation-thoracique": {
    mistakes: [
      item("Tourner seulement le bras, sans le haut du dos.", "L’épaule force dans une petite amplitude. Le haut du dos reste raide, et l’épaule peut pincer."),
      item("Bouger le bassin pour aller plus loin.", "La rotation descend dans les lombaires. Le bas du dos n’est pas fait pour tourner autant."),
      item("Forcer si l’épaule est douloureuse, ou tirer sur la nuque.", "Une épaule déjà sensible s’irrite vite. Tirer la tête avec la main peut aussi donner des douleurs cervicales."),
    ],
    cue: "Main légère derrière la tête, bassin stable, rotation qui vient du haut du dos, amplitude confortable.",
  },
  "etirement-ischio": {
    mistakes: [
      item("Arrondir le dos pour aller plus loin.", "L’étirement passe dans les lombaires au lieu de l’arrière des cuisses. Les disques du bas du dos sont alors sollicités en flexion."),
      item("À-coups, ou rebond.", "Le muscle se défend et se contracte. Un étirement brusque peut provoquer une élongation."),
      item("Chercher une douleur vive, ou verrouiller un genou douloureux.", "Une douleur vive n’est pas un progrès. Un genou trop tendu peut aussi tirer derrière l’articulation."),
    ],
    cue: "Penchez-vous depuis les hanches, dos long, tension légère, genou un peu fléchi si besoin. Sortez lentement.",
  },
  "squat-chaise": {
    mistakes: [
      item("Se laisser tomber sur la chaise, ou se relever avec un élan.", "Le genou et le bas du dos encaissent un choc. En reprise ou après 65 ans, cela augmente aussi le risque de rater l’assise."),
      item("Genoux qui rentrent, ou talons qui décollent.", "Le genou sort de l’axe et le poids part vers l’avant. Les genoux et les chevilles se chargent trop."),
      item("Chaise instable, à roulettes, ou trop basse.", "La chaise peut reculer. Une chute est alors possible, surtout si l’équilibre est fragile."),
    ],
    cue: "Chaise stable contre un mur si besoin, pieds à plat, descente lente, poussée dans les talons pour se relever.",
  },
  "squat-sac": {
    mistakes: [
      item("Sac trop lourd, ou mal fermé.", "La charge tire vers l’avant. Le dos s’arrondit plus facilement, et un objet qui tombe peut faire trébucher."),
      item("Dos qui s’arrondit, genoux qui rentrent.", "Les lombaires et les genoux compensent. Une douleur au bas du dos ou au genou est un signal d’arrêt."),
      item("Talons qui décollent.", "Le squat part sur l’avant du pied. Les genoux encaissent trop."),
    ],
    cue: "Sac contre la poitrine, dos long, talons au sol, genoux dans l’axe. Allégez dès que la technique se casse.",
  },
  "corde-sauter": {
    mistakes: [
      item("Sauter trop haut, ou trop longtemps dès le début.", "Les mollets, les tendons d’Achille et les genoux encaissent beaucoup d’impacts. Une douleur au talon ou au genou peut apparaître vite."),
      item("Retomber jambes tendues, ou sur un sol trop dur.", "Le choc n’est plus amorti. Les genoux et le bas du dos prennent l’impact."),
      item("Continuer malgré une douleur articulaire.", "Une douleur au genou, au tibia ou au talon n’est pas une simple fatigue musculaire. Insister peut aggraver l’irritation."),
    ],
    cue: "Petits sauts, genoux souples, séries courtes. Remplacez par de la marche si les articulations protestent.",
  },
  ruffier: {
    mistakes: [
      item("Descendre trop bas trop vite, genoux qui rentrent.", "Les genoux et le bas du dos encaissent 30 flexions rapides. Une douleur articulaire peut apparaître même si le cœur suit."),
      item("Forcer malgré des genoux douloureux, un équilibre fragile ou un essoufflement inhabituel.", "Ce test n’est pas adapté à tout le monde. Forcer peut provoquer un malaise, une chute ou une douleur vive."),
      item("Se relever trop vite après le pouls, ou bloquer la respiration.", "Un vertige est possible. Le test mesure mal l’effort si la technique s’écroule."),
    ],
    cue: "Flexions confortables, rythme régulier, arrêt immédiat en cas de douleur thoracique, de malaise ou de vertige. Sinon, passez à la marche de 6 minutes.",
  },
  course: {
    mistakes: [
      item("Partir trop vite.", "Le souffle et les jambes s’épuisent avant la fin. Un départ trop rapide augmente aussi le risque de faux pas et de douleur."),
      item("Courir sans échauffement, ou sur un sol irrégulier.", "Les mollets, les genoux et les chevilles ne sont pas prêts. Une entorse ou une douleur au tibia devient plus probable."),
      item("Continuer malgré une douleur thoracique, un malaise ou une douleur vive au genou.", "Ces signes ne font pas partie d’un test d’endurance. Il faut s’arrêter et demander un avis, ou appeler le 15 ou le 112 en urgence."),
    ],
    cue: "Échauffement, allure tenable, parcours plat. Ce test s’adresse seulement aux personnes déjà capables de courir.",
  },
  "bascule-bassin": {
    mistakes: [
      item("Écraser le bas du dos de toutes ses forces.", "Le mouvement devient un effort de crispation. Les lombaires et les fessiers se fatiguent, sans mieux mobiliser le bassin."),
      item("Retenir sa respiration, ou aller trop vite.", "Le ventre se bloque. Le bas du dos se crispe au lieu de bouger doucement."),
      item("Forcer si une douleur irradie dans la jambe.", "Une douleur qui descend dans la jambe n’est pas un simple raideur. Il faut arrêter et demander un avis."),
    ],
    cue: "Mouvement petit, bas du dos qui se plaque doucement puis revient, souffle calme. Le but est de bouger, pas d’écraser le sol.",
  },
  "menton-rentre": {
    mistakes: [
      item("Baisser toute la tête, comme pour regarder ses pieds.", "Ce n’est plus le menton qui recule. La nuque se plie trop, et les cervicales peuvent se raidir davantage."),
      item("Forcer jusqu’à une douleur vive, ou tourner la tête en même temps.", "Une douleur vive, un vertige ou un fourmillement dans un bras demandent d’arrêter. La nuque n’aime pas les mouvements brusques."),
      item("Hausser les épaules pendant le geste.", "Le cou se crispe. La tension remonte souvent vers la tête en fin de journée."),
    ],
    cue: "Regard horizontal, menton qui recule un peu comme un double menton, épaules basses, mouvement petit.",
  },
  "ouverture-buste": {
    mistakes: [
      item("Hausser les épaules en ouvrant les bras.", "Le cou travaille à la place du haut du dos. Des douleurs cervicales peuvent suivre."),
      item("Cambrer le bas du dos pour ouvrir davantage.", "Les lombaires se pincent. L’ouverture doit venir de la poitrine et des omoplates."),
      item("Aller trop loin si l’épaule pince.", "Une épaule déjà sensible peut s’irriter. Réduire l’amplitude suffit souvent."),
    ],
    cue: "Bras à hauteur confortable, omoplates qui se rapprochent, épaules basses, bas du dos calme.",
  },
  "etirement-pectoraux": {
    mistakes: [
      item("Avancer trop loin d’un coup, jusqu’à une douleur vive à l’épaule.", "L’avant de l’épaule s’étire trop. Cela peut irriter l’articulation au lieu de relâcher la poitrine."),
      item("Tourner le buste en forçant, ou bloquer le coude douloureusement.", "L’épaule part en rotation forcée. Une douleur à l’avant de l’épaule est un signal pour reculer."),
      item("Retenir sa respiration.", "Le haut du corps se crispe. L’étirement devient moins confortable et moins utile."),
    ],
    cue: "Petit pas, tension légère à l’avant de l’épaule, épaule basse, 20 secondes sans douleur vive.",
  },
  "posture-assise": {
    mistakes: [
      item("Se figer longtemps dans une posture « parfaite ».", "Rester immobile fatigue le dos plus qu’une posture moyenne que l’on change souvent. Les raideurs de fin de journée viennent souvent de là."),
      item("Écran trop bas, tête trop avancée.", "La nuque porte la tête loin devant. Les cervicales et le haut du dos se chargent pendant des heures."),
      item("Se redresser en cambrant fort, ou en bloquant le souffle.", "Une cambrure forcée pince les lombaires. Le redressement doit rester simple : pieds au sol, bassin au fond du siège."),
    ],
    cue: "Pieds au sol, dos contre le dossier, écran à hauteur des yeux si possible. Levez-vous toutes les 30 à 45 minutes.",
  },
  "equilibre-un-pied": {
    mistakes: [
      item("S’éloigner d’un appui alors que l’équilibre est fragile.", "Une chute est le vrai risque, surtout après 65 ans. Un mur ou une chaise stable doit rester à portée de main."),
      item("Verrouiller le genou d’appui, ou regarder ses pieds en se crispant.", "Le genou se charge trop, et le corps devient plus raide. L’équilibre baisse au lieu de s’améliorer."),
      item("Tenir jusqu’à trembler fort, sans pause.", "La fatigue fait perdre le contrôle. Mieux vaut plusieurs essais courts."),
    ],
    cue: "Près d’un mur, genou d’appui souple, regard loin, 10 secondes puis pause.",
  },
  "yoga-enfant": {
    mistakes: [
      item("Forcer les fesses vers les talons malgré une douleur de genou.", "Le genou se plie sous compression. Une douleur à l’avant ou à l’intérieur du genou peut durer après la posture."),
      item("Retenir le souffle, ou pousser le front de force vers le sol.", "Le dos et la nuque se crispent. La posture de pause devient alors un effort."),
      item("Écarter trop peu les genoux si le ventre ou les cuisses bloquent.", "Le bassin ne peut pas reculer. Le bas du dos s’arrondit et tire au lieu de s’allonger."),
    ],
    cue: "Coussin entre fesses et talons si besoin, genoux écartés si le ventre le demande, respiration dans le dos. Version chaise si le genou proteste.",
  },
  "yoga-chien": {
    mistakes: [
      item("Reporter tout le poids sur les poignets, doigts mous.", "Les poignets se plient trop. Une douleur au poignet peut apparaître même chez un débutant."),
      item("Hausser les épaules jusqu’aux oreilles, ou arrondir le haut du dos pour tendre les jambes.", "Le cou se crispe et le dos perd son allongement. Les ischio-jambiers trop raides tirent alors sur le bas du dos."),
      item("Bloquer le souffle, ou chercher la forme parfaite du V.", "La posture devient une performance. Vertiges, fatigue des bras et tension lombaire arrivent plus vite."),
    ],
    cue: "Mains qui poussent le sol, genoux pliés, dos long. Version chaise ou mur si les poignets ou le dos le demandent.",
  },
  "yoga-savasana": {
    mistakes: [
      item("Rester à plat alors que le bas du dos tire.", "Les lombaires restent en légère tension. Une gêne au bas du dos peut gâcher la relaxation."),
      item("Se relever d’un coup, surtout après être resté allongé.", "Un vertige est possible. Le passage par le côté protège la tête et le dos."),
      item("Forcer la fermeture des yeux, ou rester au froid sans couverture.", "L’inconfort empêche le retour au calme. En fin de grossesse, le dos à plat peut aussi être inconfortable."),
    ],
    cue: "Genoux pliés ou coussin sous les genoux si le dos tire, souffle libre, sortie en roulant sur le côté.",
  },
  "yoga-montagne": {
    mistakes: [
      item("Verrouiller les genoux.", "L’articulation se bloque en hyperextension. Les genoux et le bas du dos se chargent, et l’équilibre devient plus fragile."),
      item("Avancer la tête, ou hausser les épaules.", "La nuque et le haut du dos se crispent. La posture debout perd son rôle d’ancrage."),
      item("Pieds trop serrés si l’équilibre est fragile.", "Le risque de vaciller augmente. Un appui ou des pieds un peu plus écartés sont plus sûrs."),
    ],
    cue: "Genoux souples, tête au-dessus du bassin, épaules basses. Une main sur une chaise si besoin.",
  },
  "yoga-guerrier": {
    mistakes: [
      item("Fente trop longue, genou avant qui dépasse trop et s’effondre.", "Le genou sort de l’axe et se charge trop. Une douleur à l’avant du genou peut suivre."),
      item("Cambrure lombaire, surtout en levant les bras.", "Le bas du dos se pince pour compenser des hanches raides ou des épaules fatiguées."),
      item("Pied arrière instable, ou perte d’équilibre.", "Une chute ou une torsion de cheville est possible, surtout sans appui en reprise ou après 65 ans."),
    ],
    cue: "Fente courte, genou avant au-dessus de la cheville, buste droit, mains sur les hanches ou sur une chaise si besoin.",
  },
  "yoga-sphinx": {
    mistakes: [
      item("Trop monter, jusqu’à un pincement dans le bas du dos.", "L’extension lombaire devient trop forte. Une douleur vive au bas du dos demande de redescendre tout de suite."),
      item("Épaules aux oreilles, ou avant-bras trop loin.", "Le cou se crispe et le haut du dos se tasse. La posture n’ouvre plus la poitrine, elle fatigue la nuque."),
      item("Serrer les fesses et tourner trop les pieds.", "Les lombaires se compriment davantage. Le pubis doit rester lourd, les fesses plutôt relâchées."),
    ],
    cue: "Sphinx bas, avant-bras qui poussent un peu, bas du dos sans pincement. Revenez au chat-vache si l’extension fait mal.",
  },
  "yoga-torsion": {
    mistakes: [
      item("S’affaisser, puis tirer avec le bras pour tourner plus.", "La rotation part d’un dos déjà rond. Les lombaires et les côtes travaillent de travers."),
      item("Tourner depuis la nuque seulement.", "Le cou force alors que le buste bouge peu. Des douleurs cervicales peuvent suivre."),
      item("Forcer l’amplitude si le dos est sensible.", "Une torsion trop grande peut irriter le bas du dos. Une petite rotation confortable suffit."),
    ],
    cue: "Grandissez-vous d’abord, bassin lourd, rotation douce à l’expire, tête qui suit sans à-coup.",
  },
  "yoga-papillon": {
    mistakes: [
      item("Arrondir le dos pour descendre les genoux.", "L’ouverture passe dans les lombaires. Le bas du dos s’arrondit et peut tirer après la posture."),
      item("Appuyer sur les genoux avec les mains.", "Le genou n’est pas fait pour être poussé vers le sol. Les ligaments internes peuvent s’irriter."),
      item("Comparer l’ouverture, ou rester trop longtemps dès le premier essai.", "Forcer l’aine ou les hanches peut provoquer une douleur vive. L’amplitude vient avec le relâchement."),
    ],
    cue: "Bassin surélevé si le dos s’arrondit, dos long, genoux qui descendent seulement tout seuls.",
  },
  "yoga-jambes-mur": {
    mistakes: [
      item("Coller le bassin au mur au point de cambrer.", "Le bas du dos se creuse et peut pincer. Éloigner un peu le bassin suffit souvent."),
      item("Rester trop longtemps dès le premier essai, ou se relever trop vite.", "Les ischio-jambiers tirent trop, et un vertige est possible en se redressant."),
      item("Ignorer un glaucome, un reflux important ou des vertiges.", "La tête plus basse que le cœur ne convient pas à tout le monde. Dans ces cas, la variante mollets sur chaise est plus prudente."),
    ],
    cue: "Bassin un peu éloigné si les jambes tirent trop, respiration lente, sortie en pliant les genoux et en roulant sur le côté.",
  },
  "respiration-abdominale": {
    mistakes: [
      item("Gonfler le ventre de force, ou rentrer le ventre brutalement à l’expire.", "Le souffle devient un effort. Des tensions au ventre, au dos ou un léger vertige peuvent apparaître."),
      item("Bloquer la respiration, ou compter trop longtemps dès le début.", "Le manque d’air crispe le cou et la poitrine. Un compte plus court reste utile."),
      item("Continuer en cas de vertige.", "Un étourdissement n’est pas un signe de bonne pratique. Il faut revenir tout de suite à une respiration normale."),
    ],
    cue: "Ventre qui bouge un peu, inspire confortable, expire un peu plus longue, sans forcer.",
  },
  coherence: {
    mistakes: [
      item("Retenir le souffle longtemps, ou forcer une variante 4-7-8.", "Une rétention trop longue peut donner le vertige, surtout en cas de problème cardiaque, respiratoire ou d’hypertension non suivie."),
      item("Chercher la performance, épaules montées, mâchoire serrée.", "La respiration se crispe. Le rythme régulier compte plus que la durée."),
      item("Continuer malgré un malaise.", "Si le souffle manque ou si la tête tourne, revenez à une respiration naturelle."),
    ],
    cue: "Inspire et expire de même durée, sans pause forcée. Raccourcissez dès que c’est inconfortable.",
  },
  "respiration-carree": {
    mistakes: [
      item("Forcer les pauses poumons pleins ou vides.", "Retenir l’air peut donner le vertige, une oppression ou une sensation d’angoisse."),
      item("Allonger le compte pour « mieux faire ».", "Un compte trop long bloque le souffle. Quatre temps confortables suffisent."),
      item("Pratiquer malgré un vertige, une grossesse ou un problème cardiorespiratoire, sans avis.", "Les rétentions ne sont pas anodines dans ces situations."),
    ],
    cue: "Si les pauses gênent, gardez seulement inspire 4, expire 4, sans rétention.",
  },
  nadi: {
    mistakes: [
      item("Appuyer trop fort sur le nez, ou forcer si le nez est bouché.", "Le geste devient irritant. Forcer le passage de l’air crispe le visage et le souffle."),
      item("Enchaîner trop vite, jusqu’à l’essoufflement.", "La respiration alternée doit rester lente. Un rythme trop rapide peut étourdir."),
      item("Continuer malgré un vertige.", "Revenez à une cohérence simple, sans boucher les narines."),
    ],
    cue: "Geste léger, 6 cycles lents. Si le nez est bouché, revenez à la cohérence cardiaque.",
  },
  "expire-longue": {
    mistakes: [
      item("Vider l’air de force, jusqu’à manquer de souffle.", "Une expire trop forcée crispe le ventre et peut donner le vertige."),
      item("Allonger le compte alors que le souffle manque.", "Le corps se met en tension au lieu de ralentir."),
      item("Continuer si la tête tourne.", "Raccourcissez l’expire et revenez à un souffle naturel."),
    ],
    cue: "Inspire 4, expire 6 ou 8 seulement si c’est confortable. Sinon, raccourcissez.",
  },
  "cercles-epaules": {
    mistakes: [
      item("Faire de grands cercles rapides, épaules vers les oreilles.", "L’épaule peut pincer, et le cou se crispe. Un geste trop ample irrite plus qu’il n’échauffe."),
      item("Cambrer le bas du dos pour accompagner le mouvement.", "Les lombaires compensent alors que seules les épaules doivent bouger."),
      item("Forcer si l’épaule est déjà douloureuse.", "Une douleur vive à l’épaule demande de réduire le cercle, ou d’arrêter."),
    ],
    cue: "Cercles lents et moyens, épaules qui restent basses, souffle libre.",
  },
  "flexion-avant": {
    mistakes: [
      item("Arrondir le dos et tirer pour toucher les pieds.", "L’étirement passe dans les lombaires. Les disques du bas du dos se compriment en flexion."),
      item("Verrouiller les genoux.", "L’arrière des jambes tire trop, et le bas du dos s’arrondit encore plus pour compenser."),
      item("Se relever d’un coup.", "Un vertige ou une douleur lombaire peut suivre, surtout après une journée assise."),
    ],
    cue: "Genoux pliés, dos long, penchez-vous depuis les hanches. Remontez lentement, éventuellement en pliant davantage les genoux.",
  },
  "torsion-allongee": {
    mistakes: [
      item("Forcer les genoux vers le sol si le bas du dos tire.", "La torsion devient trop grande pour les lombaires. Une douleur vive demande de réduire l’amplitude."),
      item("Décoller l’épaule opposée en poussant avec la main.", "Le haut du dos se tord trop, et l’épaule peut pincer."),
      item("Tourner la tête d’un coup, ou retenir le souffle.", "La nuque se crispe. Le regard peut suivre, sans à-coup."),
    ],
    cue: "Genoux groupés, amplitude petite, épaule autant que possible au sol, respiration lente.",
  },
};

export function safetyBlock(id) {
  const itemData = SAFETY[id];
  if (!itemData) return "";
  return `
    <div class="safety">
      <h4>Erreurs à éviter &amp; risques de blessure</h4>
      <ul>${itemData.mistakes.map((entry) => `<li><strong>${entry.what}</strong> ${entry.why}</li>`).join("")}</ul>
      <p class="safety-cue"><strong>Le bon repère :</strong> ${itemData.cue}</p>
    </div>`;
}

export function goldenRules() {
  return `
    <aside class="golden-rules" id="regles-or">
      <h2>Règles d’or pour éviter les blessures</h2>
      <ul>
        <li><strong>Charge progressive.</strong> Ajoutez des répétitions, du temps ou un peu de charge seulement quand la technique reste propre. Une hausse trop rapide fatigue les tendons et les articulations avant que le muscle ne suive.</li>
        <li><strong>Échauffement court.</strong> 5 à 10 minutes de marche, de mobilité ou de mouvements faciles préparent les muscles et les articulations. Un départ à froid rend les faux mouvements plus probables.</li>
        <li><strong>Respiration.</strong> Soufflez pendant l’effort, sans bloquer l’air longtemps. Bloquer sa respiration fait monter la tension et fatigue plus vite.</li>
        <li><strong>Fatigue musculaire ou douleur articulaire.</strong> Une brûlure musculaire légère, qui s’arrête avec le repos, peut être normale. Une douleur vive, un pincement, un craquement douloureux, un gonflement ou une douleur au genou, à l’épaule, au dos ou au cou ne sont pas un progrès : arrêtez l’exercice.</li>
      </ul>
    </aside>`;
}
