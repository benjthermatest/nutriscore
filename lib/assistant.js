const TOPICS = [
  {
    id: "prets",
    match: /prêt|pret bancaire|crédit|credit|hypothèque|hypotheque|emprunt|endettement|taeg|courtier|rachat de crédit|regroupement/i,
    title: "Préparer un prêt bancaire",
  },
  {
    id: "succession",
    match: /succession|héritage|heritage|donation|donner de son vivant|usufruit|léguer|leguer|notaire|droits de succession/i,
    title: "Droits de succession et donations",
  },
  {
    id: "deces",
    match: /décès|deces|obsèques|obseques|prévoyance|prevoyance|assurance décès|funérailles|funerailles/i,
    title: "Épargne décès et prévoyance",
  },
  {
    id: "sante",
    match: /santé|sante|mutuelle|dentaire|optique|hospitalisation|franchise|arrêt de travail|arret de travail/i,
    title: "Épargne santé",
  },
  {
    id: "pension",
    match: /pension|retraite|per\b|épargne-pension|epargne-pension/i,
    title: "Épargne-pension et retraite",
  },
  {
    id: "priorites",
    match: /par quoi commencer|dans quel ordre|sécurité.*santé|sante.*pension/i,
    title: "Par quoi commencer",
  },
  {
    id: "decouvert",
    match: /découvert|decouvert|fin de mois|à découvert|a decouvert|rouge/i,
    title: "Sortir du découvert",
  },
  {
    id: "factures",
    match: /facture|dépense|depense|économ|econom|abonnement|énergie|energie|assurance|courses/i,
    title: "Réduire ses factures ce mois-ci",
  },
  {
    id: "impots",
    match: /impôt|impot|déduction|deduction|déclaration|declaration|tax-on-web|myminfin|fisc/i,
    title: "Déductions à vérifier aux impôts",
  },
  {
    id: "epargne",
    match: /épargne|epargne|mettre de côté|mettre de cote|livret|sécurité|securite|matelas/i,
    title: "Épargne de sécurité",
  },
];

function countryLabel(country) {
  return country === "BE" ? "Belgique" : "France";
}

function situationHint(situation) {
  const map = {
    seul: "En vivant seul, chaque euro fixe pèse davantage : commencez par le loyer, l’énergie et les abonnements.",
    couple: "En couple, séparez clairement les charges communes et les dépenses personnelles pour éviter les angles morts.",
    famille: "En famille, les postes courses, garde et activités bougent vite : suivez-les chaque semaine, pas seulement en fin de mois.",
    etudiant: "En tant qu’étudiant, le levier le plus fort est souvent le logement, les transports et les abonnements oubliés.",
    salarie: "En tant que salarié, vérifiez aussi ce qui se joue sur la fiche de paie et, plus tard, sur la déclaration de revenus.",
    independant: "En tant qu’indépendant, gardez une réserve pour les cotisations et l’impôt : le revenu encaissé n’est pas le revenu disponible.",
  };
  return map[situation] || "Partez de votre situation réelle : revenus nets, charges fixes, puis le reste à vivre.";
}

function goalHint(goal) {
  const map = {
    decouvert: "Votre objectif prioritaire est de sortir du découvert : la première victoire est un mois sans agios.",
    factures: "Votre objectif prioritaire est de baisser les factures : un poste traité à fond vaut mieux que dix intentions.",
    impots: "Votre objectif prioritaire est de préparer les impôts : une check-list cochée évite les oublis de dernière minute.",
    epargne: "Votre objectif prioritaire est l’épargne de sécurité : un petit virement automatique bat un grand projet reporté.",
    budget: "Votre objectif prioritaire est d’organiser le budget : une méthode simple, tenue chaque mois, suffit pour commencer.",
  };
  return map[goal] || "";
}

function stepsFor(topic, country, lifetime) {
  const fr = country !== "BE";
  if (topic === "prets") {
    if (fr) {
      return [
        "Distinguez d’abord le type de prêt : immobilier, travaux, auto, personnel ou rachat de crédits.",
        "La banque regarde en premier la capacité de remboursement, l’apport et la tenue des relevés.",
        "En France, le taux d’endettement se calcule avec toutes les mensualités, assurance comprise. Le repère HCSF est de 35 %, sans être une promesse d’accord.",
        "Préparez trois mois de relevés sans découvert ni rejet, avec une épargne régulière visible.",
        "Comparez les offres avec le TAEG, pas seulement le taux nominal, et lisez l’assurance emprunteur ainsi que les indemnités de remboursement anticipé.",
        lifetime
          ? "Le guide prêts détaille chaque type de crédit, le plan sur 3 mois et la check-list du dossier."
          : "L’aperçu prêts pose le cadre. Le plan détaillé et la négociation font partie du guide complet.",
      ];
    }
    return [
      "Distinguez d’abord le type de crédit : hypothécaire, travaux, auto, personnel ou regroupement.",
      "La banque regarde en premier la capacité de remboursement, le reste à vivre, l’apport et la tenue des relevés.",
      "En Belgique, l’apport sert souvent à payer les droits d’enregistrement et les frais, selon la région et le type d’achat.",
      "Préparez trois mois de relevés sans découvert ni rejet, avec une épargne régulière visible.",
      "Comparez les offres avec le TAEG, puis vérifiez l’assurance solde restant dû et l’indemnité de remploi.",
      lifetime
        ? "Le guide prêts détaille le crédit hypothécaire, le plan sur 3 mois et la check-list du dossier."
        : "L’aperçu prêts pose le cadre. Le plan détaillé et la négociation font partie du guide complet.",
    ];
  }
  if (topic === "priorites") {
    return [
      "Commencez par l’épargne de sécurité disponible : elle évite le découvert et les crédits chers.",
      "Ensuite, constituez un coussin santé pour les restes à charge et un arrêt de travail.",
      "Puis prévoyez de quoi protéger vos proches : obsèques, liquidités, et une idée claire des droits de succession.",
      "Seulement après, placez vers la retraite l’argent dont vous n’aurez pas besoin avant longtemps.",
      "Ne bloquez jamais la réserve du quotidien dans un produit retraite ou un contrat peu disponible.",
    ];
  }
  if (topic === "pension") {
    if (fr) {
      return [
        "Gardez d’abord une épargne de sécurité sur un support disponible, comme le Livret A.",
        "Le PER individuel peut convenir à la part vraiment destinée à la retraite. Les versements peuvent être déduits, avec une imposition différente à la sortie.",
        "Le PER est en principe bloqué jusqu’à la retraite, sauf achat de la résidence principale ou accident de la vie.",
        "L’assurance-vie reste plus souple pour un horizon moyen. Elle ne remplace pas la réserve de sécurité.",
        lifetime
          ? "Le guide retraite détaille déduction, sortie, déblocage anticipé et frais à comparer."
          : "L’aperçu épargne pose le cadre. Le détail PER, frais et déblocage fait partie du guide complet.",
      ];
    }
    return [
      "Gardez d’abord une épargne disponible sur un compte d’épargne réglementé.",
      "L’épargne-pension peut ouvrir une réduction d’impôt, avec un plafond de base et un plafond majoré. Le taux n’est pas le même selon le montant versé.",
      "Un fonds suit les marchés. Une assurance branche 21 vise davantage un rendement garanti. Comparez les frais.",
      "Une taxe est en principe prélevée à 60 ans si le contrat a ouvert un avantage fiscal. Un retrait anticipé coûte cher.",
      lifetime
        ? "Le guide Belgique détaille plafonds, taxe à 60 ans et épargne à long terme."
        : "L’aperçu épargne explique l’idée. Les plafonds et la taxe à 60 ans sont dans le guide complet.",
    ];
  }
  if (topic === "sante") {
    return [
      "Listez ce qui reste vraiment à votre charge : dentaire, optique, hospitalisation, franchises, dépassements.",
      fr
        ? "En France, partez de la Sécurité sociale, de votre mutuelle et du panier 100 % Santé."
        : "En Belgique, partez de la mutualité obligatoire, puis de l’assurance hospitalisation ou dentaire si vous en avez une.",
      "Ajoutez un à trois mois de trou de revenu possible en cas d’arrêt de travail.",
      "Vérifiez que vous ne payez pas deux fois la même garantie, via l’employeur, le conjoint et un contrat personnel.",
      lifetime
        ? "Le guide santé donne la méthode de dimensionnement et la check-list anti-doublon."
        : "L’aperçu épargne explique le coussin santé. La check-list complète est dans le guide.",
    ];
  }
  if (topic === "deces") {
    return [
      "Séparez deux besoins : payer les obsèques, et protéger le revenu des proches.",
      "Une épargne libre dédiée reste disponible. Un contrat obsèques ou une assurance décès a des frais, un délai de carence et une clause bénéficiaire à relire.",
      "Comparez le total des cotisations prévues avec le capital garanti.",
      "Rassemblez les documents utiles : contrats, bénéficiaires, coordonnées, et le lieu où tout est rangé.",
      "Prévoyez aussi des liquidités pour les droits de succession : transmettre n’est pas gratuit.",
    ];
  }
  if (topic === "succession") {
    if (fr) {
      return [
        "Léguer à sa famille n’est pas gratuit. Les droits dépendent du lien de parenté et du montant.",
        "Le conjoint marié ou pacsé est exonéré. Un enfant a un abattement en ligne directe. Un concubin non pacsé est beaucoup plus taxé.",
        "Les héritiers doivent souvent payer dans un délai court. Sans liquidités, un bien peut devoir être vendu.",
        "Donner de son vivant peut réduire les droits : abattements tous les 15 ans, dons d’argent sous conditions, réserve d’usufruit, assurance-vie avant 70 ans.",
        "Ne vous démunissez pas, gardez des preuves, et consultez un notaire avant tout acte.",
      ];
    }
    return [
      "En Belgique, les droits de succession sont régionaux : Wallonie, Bruxelles et Flandre n’ont pas les mêmes taux.",
      "La ligne directe est moins taxée que les frères, sœurs ou personnes sans lien proche. Le logement familial suit des règles régionales.",
      "Un don bancaire non enregistré peut rester sans droit de donation si vous survivez à la période suspecte. Cette durée a été allongée selon les régions : vérifiez la vôtre.",
      "Une donation mobilière enregistrée coûte un taux réduit, autour de 3 % à 3,3 % en ligne directe, et met en principe le don à l’abri des droits de succession.",
      "Ne vous démunissez pas, respectez la part des héritiers protégés, et consultez un notaire.",
    ];
  }
  if (topic === "decouvert") {
    return [
      "Listez le solde actuel, les prélèvements des 10 prochains jours et les rentrées certaines.",
      "Gelez pendant 7 jours les dépenses non vitales : sorties, achats impulsifs, nouveaux abonnements.",
      "Appelez la banque avant un rejet : demandez un report ou un échéancier plutôt que de laisser filer les frais.",
      "Dès le prochain revenu, versez d’abord le loyer, l’énergie et l’alimentation, puis reconstituez une petite réserve.",
      lifetime
        ? "Ouvrez le plan 30 jours dans les guides complets et suivez-le jour après jour."
        : "Le plan détaillé sur 30 jours fait partie du guide complet. En attendant, le calculateur gratuit montre votre reste à vivre.",
    ];
  }
  if (topic === "factures") {
    return [
      "Faites la liste de tous les prélèvements des trois derniers mois : c’est là que se cachent les doublons.",
      "Comparez une seule facture cette semaine : énergie, assurance ou forfait mobile.",
      fr
        ? "En France, regardez aussi les frais bancaires, les options d’assurance et les abonnements oubliés."
        : "En Belgique, regardez aussi les frais de compte, les assurances et les abonnements télécom ou streaming.",
      "Fixez une date de résiliation ou de renégociation, et notez le gain mensuel attendu.",
      lifetime
        ? "Les modèles de lettres du guide complet permettent de résilier ou de négocier sans repartir de zéro."
        : "Les 10 astuces gratuites donnent déjà des gestes concrets. Les lettres prêtes à copier font partie du guide complet.",
    ];
  }
  if (topic === "impots") {
    if (fr) {
      return [
        "Connectez-vous sur impots.gouv.fr et vérifiez l’état civil, les revenus préremplis et le taux de prélèvement.",
        "Pour chaque salaire, comparez l’abattement automatique de 10 % avec vos frais réels justifiés.",
        "Passez en revue les dons, la garde d’enfants, l’emploi à domicile, la scolarité et les cotisations syndicales.",
        "Ne validez qu’après avoir coché une check-list : pièces conservées, cases relues, avis précédent sous les yeux.",
        lifetime
          ? "Le guide impôts complet détaille chaque étape et enregistre votre check-list dans l’espace personnel."
          : "L’aperçu impôts présente le calendrier. Le pas-à-pas complet et la check-list enregistrée font partie du guide.",
      ];
    }
    return [
      "Ouvrez MyMinfin / Tax-on-web et contrôlez les fiches préremplies avant toute modification.",
      "Vérifiez la quotité exemptée et les personnes à charge déclarées.",
      "Comparez les frais professionnels forfaitaires avec vos frais réels, seulement si vous pouvez les justifier.",
      "Selon votre région, revoyez l’épargne-pension, la garde d’enfants, les dons, la protection juridique et, le cas échéant, les titres-services.",
      lifetime
        ? "Le guide Belgique du dossier impôts complet suit Tax-on-web écran par écran."
        : "L’aperçu impôts rappelle le calendrier belge. Le guide complet reste réservé à l’accès à vie.",
    ];
  }
  return [
    "Visez d’abord une réserve qui couvre un imprévu courant, avant tout placement.",
    fr
      ? "En France, le Livret A, le LDDS et, sous conditions, le LEP sont des supports simples pour cette réserve."
      : "En Belgique, un compte d’épargne réglementé sert de base : regardez le taux de base et la prime de fidélité.",
    "Programmez un virement le jour du salaire, même modeste.",
    "Gardez cette épargne disponible : elle n’est pas faite pour être investie à long terme.",
    lifetime
      ? "Le guide épargne du dossier complet explique comment dimensionner cette réserve selon votre foyer."
      : "Le calculateur gratuit indique déjà quel montant mensuel votre reste à vivre peut absorber.",
  ];
}

function linksFor(topic, lifetime) {
  if (topic === "decouvert") {
    return lifetime
      ? [{ href: "/guides-complets.html", label: "Ouvrir le plan 30 jours" }, { href: "/calculateur.html", label: "Recalculer le reste à vivre" }]
      : [{ href: "/calculateur.html", label: "Calculer mon reste à vivre" }, { href: "/budget-gratuit.html", label: "Revoir les bases du budget" }];
  }
  if (topic === "factures") {
    return lifetime
      ? [{ href: "/guides-complets.html", label: "Guide poste par poste" }, { href: "/modeles-lettres.html", label: "Modèles de lettres" }]
      : [{ href: "/astuces-economies.html", label: "Voir les astuces gratuites" }, { href: "/acces.html", label: "Voir l'offre" }];
  }
  if (topic === "impots") {
    return lifetime
      ? [{ href: "/impots-complets.html", label: "Ouvrir le guide impôts" }]
      : [{ href: "/impots-apercu.html", label: "Voir l’aperçu impôts" }, { href: "/acces.html", label: "Voir l'offre" }];
  }
  if (topic === "prets") {
    return lifetime
      ? [{ href: "/prets-complets.html", label: "Ouvrir le guide prêts" }, { href: "/prets.html", label: "Revoir l’aperçu" }]
      : [{ href: "/prets.html", label: "Voir l’aperçu prêts" }, { href: "/acces.html", label: "Voir l'offre" }];
  }
  if (topic === "pension" || topic === "sante" || topic === "deces" || topic === "succession" || topic === "priorites") {
    return lifetime
      ? [{ href: "/epargne-complets.html", label: "Ouvrir le guide épargne" }, { href: "/espace.html", label: "Suivre mes objectifs" }]
      : [{ href: "/epargne-apercu.html", label: "Voir l’aperçu épargne" }, { href: "/acces.html", label: "Voir l'offre" }];
  }
  return lifetime
    ? [{ href: "/guides-complets.html", label: "Construire l’épargne de sécurité" }, { href: "/espace.html", label: "Suivre mes objectifs" }]
    : [{ href: "/calculateur.html", label: "Estimer ma capacité d’épargne" }, { href: "/espace.html", label: "Compléter mon profil" }];
}

export function listTopics() {
  return TOPICS.map(({ id, title }) => ({ id, title }));
}

export function answerQuestion({ question, topic, country, situation, goal, lifetimeAccess }) {
  const text = String(question ?? "").trim().slice(0, 500);
  const chosen =
    TOPICS.find((item) => item.id === topic) ||
    TOPICS.find((item) => item.match.test(text)) ||
    null;

  if (!country) {
    return {
      title: "Commençons par votre pays",
      intro: "Indiquez France ou Belgique dans votre profil. Les impôts, l’épargne et certaines démarches ne se traitent pas de la même façon.",
      steps: ["Ouvrez votre profil dans l’espace personnel.", "Choisissez votre pays et votre situation.", "Revenez ensuite poser votre question."],
      links: [{ href: "/espace.html", label: "Compléter mon profil" }],
    };
  }

  if (!chosen) {
    return {
      title: "Par où commencer",
      intro: `Vous êtes en ${countryLabel(country)}. ${situationHint(situation)} ${goalHint(goal)}`.trim(),
      steps: [
        "Si le compte est dans le rouge, commencez par le découvert.",
        "Sinon, traitez une facture précise ce mois-ci.",
        "Gardez une question impôts pour le moment de la déclaration, avec vos documents sous les yeux.",
        "Dès qu’il reste une marge, automatisez une petite épargne de sécurité.",
        "Ensuite seulement, pensez santé, protection des proches et retraite, dans cet ordre.",
      ],
      links: [
        { href: "/calculateur.html", label: "Ouvrir le calculateur" },
        { href: "/espace.html", label: "Voir les questions guidées" },
      ],
      topics: listTopics(),
    };
  }

  return {
    title: chosen.title,
    intro: `${countryLabel(country)} · ${situationHint(situation)} ${goalHint(goal)}`.trim(),
    steps: stepsFor(chosen.id, country, lifetimeAccess),
    links: linksFor(chosen.id, lifetimeAccess),
    note: "Ces pistes sont pédagogiques. Elles ne remplacent pas un conseil personnalisé, ni les informations officielles de l’administration.",
  };
}
