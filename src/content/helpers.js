export { goldenRules, safetyBlock } from "./safety.js";

export function fig(src, alt, caption) {
  return `<figure class="figure"><img src="${src}" alt="${alt}"><figcaption>${caption}</figcaption></figure>`;
}

export function cite(id, label) {
  return `<a href="/sources.html#${id}">${label}</a>`;
}

export function sources(text) {
  return `<p class="sources">Sources : ${text}</p>`;
}
