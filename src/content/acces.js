export const FREE_SLUGS = new Set([
  "index",
  "nutrition",
  "exercices",
  "apercu-exercices",
  "trois-reperes",
  "sources",
  "avertissement",
  "compte",
  "acces",
  "paiement-succes",
  "paiement-annule",
  "publicite",
  "boite-a-idees",
  "mal-de-dos",
  "sommeil",
  "tests-sportifs",
  "yoga",
]);

export function isFree(slug) {
  return FREE_SLUGS.has(slug);
}
