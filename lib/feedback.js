const VALUE_OPTIONS = new Set([
  "Oui, totalement",
  "Plutôt oui",
  "Moyennement",
  "Visiteur gratuit / pas encore acheté",
]);

function cleanFeedbackText(value, max) {
  return String(value ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, max);
}

export function parseFeedbackInput(body) {
  const liked = cleanFeedbackText(body?.liked, 400);
  const disliked = cleanFeedbackText(body?.disliked, 800);
  const ideas = cleanFeedbackText(body?.improvement_ideas, 1200);
  const previousCombined = cleanFeedbackText(body?.disliked_or_idea, 1200);
  const pseudo = cleanFeedbackText(body?.pseudo, 40);
  const value = cleanFeedbackText(body?.value_for_money, 60);
  let pagePath = cleanFeedbackText(body?.page_path, 200) || "/";
  if (!pagePath.startsWith("/") || pagePath.startsWith("//") || pagePath.includes("://")) {
    pagePath = "/";
  }

  if (!liked && !disliked && !ideas && !previousCombined) {
    return { error: "Indiquez au moins ce que vous avez aimé, ce qui n’allait pas, ou une idée." };
  }
  if (value && !VALUE_OPTIONS.has(value)) {
    return { error: "Le choix sur le rapport qualité-prix n’est pas reconnu." };
  }

  const legacy = [disliked, ideas].filter(Boolean).join("\n\n") || previousCombined;

  return {
    pagePath,
    pseudo: pseudo || null,
    liked: liked || null,
    disliked: disliked || null,
    improvementIdeas: ideas || null,
    legacySummary: legacy,
    valueForMoney: value || null,
  };
}

export function publicFeedback(row) {
  const disliked = row.disliked || "";
  const ideas = row.improvement_ideas || "";
  const legacy = !disliked && !ideas ? row.disliked_or_idea || "" : "";
  return {
    id: row.id,
    created_at: row.created_at,
    page_path: row.page_path,
    pseudo: row.pseudo || "",
    liked: row.liked || "",
    disliked,
    improvement_ideas: ideas,
    disliked_or_idea: legacy,
    value_for_money: row.value_for_money || "",
  };
}
