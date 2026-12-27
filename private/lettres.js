const templates = {
  "resil-fr": ({ nom, adresse, destinataire, reference, ville, date, detail }) => `${nom}
${adresse}

${destinataire}

${ville}, le ${date}

Objet : résiliation du contrat ${reference}

Madame, Monsieur,

Je vous informe de ma décision de résilier le contrat référencé ${reference}.
${detail || "Merci de prendre en compte cette résiliation à la date prévue par le contrat, ou à défaut dans le respect du préavis applicable."}

Je vous remercie de m’adresser une confirmation écrite de la résiliation et de la date de fin des prélèvements.

Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.

${nom}`,

  "resil-be": ({ nom, adresse, destinataire, reference, ville, date, detail }) => `${nom}
${adresse}

${destinataire}

${ville}, le ${date}

Objet : résiliation du contrat ${reference}

Madame, Monsieur,

Par la présente, je résilie le contrat portant la référence ${reference}.
${detail || "Je vous demande de mettre fin au contrat et aux prélèvements à la date d’échéance, dans le respect du délai de préavis applicable en Belgique."}

Merci de me confirmer par écrit la prise en compte de cette résiliation.

Je vous prie d’agréer, Madame, Monsieur, mes salutations distinguées.

${nom}`,

  frais: ({ nom, adresse, destinataire, reference, ville, date, detail }) => `${nom}
${adresse}

${destinataire}

${ville}, le ${date}

Objet : demande de remise de frais bancaires — ${reference}

Madame, Monsieur,

Je sollicite un geste commercial concernant les frais prélevés sur le compte ${reference}.
${detail || "Ces frais font suite à un incident ponctuel. Je vous remercie d’examiner une remise totale ou partielle."}

Je reste à votre disposition pour tout justificatif utile.

Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.

${nom}`,

  nego: ({ nom, adresse, destinataire, reference, ville, date, detail }) => `${nom}
${adresse}

${destinataire}

${ville}, le ${date}

Objet : demande de renégociation du contrat ${reference}

Madame, Monsieur,

Cliente ou client de votre établissement, je souhaite renégocier les conditions du contrat ${reference}.
${detail || "Une offre concurrente m’amène à revoir ce contrat. Je préférerais toutefois poursuivre avec vous si une proposition plus adaptée peut être faite."}

Je vous remercie de votre retour écrit.

Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.

${nom}`,

  echeancier: ({ nom, adresse, destinataire, reference, ville, date, detail }) => `${nom}
${adresse}

${destinataire}

${ville}, le ${date}

Objet : demande d’échéancier — ${reference}

Madame, Monsieur,

Je rencontre une difficulté temporaire pour régler la somme liée à la référence ${reference}.
${detail || "Je vous propose un échéancier réaliste et m’engage à respecter les versements convenus."}

Je vous remercie d’examiner cette demande et de me confirmer votre accord par écrit.

Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.

${nom}`,

  facture: ({ nom, adresse, destinataire, reference, ville, date, detail }) => `${nom}
${adresse}

${destinataire}

${ville}, le ${date}

Objet : réclamation relative à la facture ${reference}

Madame, Monsieur,

Je conteste la facture ${reference}.
${detail || "Le montant ou la prestation facturée ne correspond pas à ce qui était convenu. Je vous demande de réexaminer cette facture."}

Dans l’attente de votre réponse écrite, je vous prie d’agréer, Madame, Monsieur, l’expression de mes salutations distinguées.

${nom}`,
};

function values() {
  const dateValue = document.getElementById("date").value;
  const date = dateValue
    ? new Date(`${dateValue}T00:00:00`).toLocaleDateString("fr-FR")
    : new Date().toLocaleDateString("fr-FR");
  return {
    nom: document.getElementById("nom").value.trim() || "[Votre nom]",
    adresse: document.getElementById("adresse").value.trim() || "[Votre adresse]",
    destinataire: document.getElementById("destinataire").value.trim() || "[Destinataire]",
    reference: document.getElementById("reference").value.trim() || "[Référence]",
    ville: document.getElementById("ville").value.trim() || "[Ville]",
    date,
    detail: document.getElementById("detail").value.trim(),
  };
}

function render() {
  const key = document.getElementById("modele").value;
  document.getElementById("letter").textContent = templates[key](values());
}

document.querySelectorAll("input, select").forEach((field) => {
  field.addEventListener("input", render);
});

document.getElementById("copy-btn").addEventListener("click", async () => {
  const status = document.getElementById("copy-status");
  try {
    await navigator.clipboard.writeText(document.getElementById("letter").textContent);
    status.hidden = false;
    status.textContent = "Lettre copiée.";
  } catch {
    status.hidden = false;
    status.textContent = "La copie automatique a échoué. Sélectionnez le texte pour le copier.";
  }
});

render();
