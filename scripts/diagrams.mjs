import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "diagrams");
mkdirSync(outDir, { recursive: true });

const ink = "#1c3d3a";
const accent = "#e07a5f";
const teal = "#0f6e6b";
const cream = "#efe0c8";
const muscle = "#f2c6b8";
const panelFill = "#fbf4e8";
const panelLine = "#dcc7a8";

function limb(points, width = 7) {
  const d = points.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ");
  return `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

function figure(pose) {
  const {
    head, neck, hip, lHand, rHand, lElbow, rElbow, lKnee, rKnee, lFoot, rFoot,
    highlight,
  } = pose;
  const parts = [];
  if (highlight) {
    parts.push(`<ellipse cx="${highlight[0]}" cy="${highlight[1]}" rx="${highlight[2] || 16}" ry="${highlight[3] || 12}" fill="${muscle}" opacity="0.95"/>`);
  }
  parts.push(limb([lFoot, lKnee, hip, rKnee, rFoot], 8));
  parts.push(limb([neck, hip], 9));
  parts.push(limb([lHand, lElbow, neck, rElbow, rHand], 7));
  parts.push(`<circle cx="${head[0]}" cy="${head[1]}" r="11" fill="${cream}" stroke="${ink}" stroke-width="3"/>`);
  return parts.join("");
}

function panel(title, pose, x, extra = "") {
  return `
    <g transform="translate(${x},0)">
      <rect x="8" y="8" width="300" height="250" rx="18" fill="${panelFill}" stroke="${panelLine}"/>
      <text x="158" y="36" text-anchor="middle" font-family="Georgia, serif" font-size="16" fill="${teal}">${title}</text>
      <line x1="40" y1="230" x2="276" y2="230" stroke="#d9cbb6" stroke-width="3"/>
      <g transform="translate(70,28)">${extra}${figure(pose)}</g>
    </g>`;
}

function diagram(id, start, end, note, props = {}) {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="640" height="300" viewBox="0 0 640 300" role="img" aria-label="${note}">
  <rect width="640" height="300" fill="${cream}"/>
  ${panel("Départ", start, 0, props.start || "")}
  ${panel("Arrivée", end, 320, props.end || "")}
  <text x="320" y="286" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" fill="${ink}">${note}</text>
</svg>`;
  writeFileSync(join(outDir, `${id}.svg`), svg);
}

const chair = `
  <rect x="42" y="86" width="10" height="112" rx="2" fill="#b08968"/>
  <rect x="42" y="128" width="78" height="10" rx="2" fill="#b08968"/>
  <rect x="48" y="138" width="8" height="60" fill="#b08968"/>
  <rect x="104" y="138" width="8" height="60" fill="#b08968"/>`;
const wall = `<rect x="-48" y="8" width="12" height="196" rx="2" fill="#b08968"/>`;

const stand = {
  head: [78, 28], neck: [78, 46], hip: [78, 108],
  lElbow: [58, 78], rElbow: [98, 78], lHand: [52, 112], rHand: [104, 112],
  lKnee: [66, 158], rKnee: [90, 158], lFoot: [62, 198], rFoot: [96, 198],
};

diagram("squat", {
  head: [86, 28], neck: [84, 48], hip: [80, 112],
  lElbow: [70, 78], rElbow: [98, 76], lHand: [66, 112], rHand: [104, 108],
  lKnee: [78, 156], rKnee: [86, 156], lFoot: [74, 198], rFoot: [92, 198],
  highlight: [82, 140, 14, 16],
}, {
  head: [62, 62], neck: [70, 80], hip: [104, 128],
  lElbow: [48, 92], rElbow: [58, 88], lHand: [28, 86], rHand: [36, 82],
  lKnee: [72, 162], rKnee: [80, 164], lFoot: [78, 198], rFoot: [96, 198],
  highlight: [78, 148, 16, 14],
}, "Squat de profil : hanches en arrière, genoux au-dessus des pieds");

diagram("pompes", {
  head: [36, 118], neck: [54, 124], hip: [118, 132],
  lElbow: [62, 150], rElbow: [70, 156], lHand: [58, 188], rHand: [78, 188],
  lKnee: [150, 150], rKnee: [158, 156], lFoot: [188, 188], rFoot: [196, 188],
  highlight: [86, 128, 22, 12],
}, {
  head: [40, 150], neck: [58, 156], hip: [122, 162],
  lElbow: [48, 168], rElbow: [78, 172], lHand: [58, 188], rHand: [78, 188],
  lKnee: [154, 168], rKnee: [162, 172], lFoot: [188, 188], rFoot: [196, 188],
  highlight: [90, 156, 22, 12],
}, "Pompes : corps aligné, poitrine vers le sol");

diagram("fente", {
  head: [70, 28], neck: [74, 48], hip: [78, 112],
  lElbow: [62, 78], rElbow: [92, 78], lHand: [58, 108], rHand: [108, 108],
  lKnee: [70, 156], rKnee: [88, 156], lFoot: [64, 198], rFoot: [96, 198],
}, {
  head: [78, 42], neck: [80, 60], hip: [82, 118],
  lElbow: [64, 90], rElbow: [98, 90], lHand: [58, 122], rHand: [106, 122],
  lKnee: [48, 158], rKnee: [124, 168], lFoot: [36, 198], rFoot: [142, 198],
  highlight: [86, 150, 20, 14],
}, "Fente : genou avant stable, buste droit");

diagram("souleve-de-terre", {
  head: [70, 78], neck: [78, 96], hip: [92, 140],
  lElbow: [70, 128], rElbow: [96, 132], lHand: [78, 168], rHand: [104, 168],
  lKnee: [78, 168], rKnee: [108, 168], lFoot: [70, 198], rFoot: [112, 198],
  highlight: [100, 128, 20, 14],
}, {
  ...stand,
  highlight: [86, 120, 18, 14],
}, "Soulevé de terre : dos neutre, barre proche des jambes");

diagram("rowing", {
  head: [58, 70], neck: [70, 88], hip: [108, 118],
  lElbow: [78, 120], rElbow: [92, 124], lHand: [86, 168], rHand: [104, 168],
  lKnee: [100, 160], rKnee: [124, 160], lFoot: [92, 198], rFoot: [132, 198],
  highlight: [96, 108, 18, 12],
}, {
  head: [58, 70], neck: [70, 88], hip: [108, 118],
  lElbow: [62, 108], rElbow: [108, 100], lHand: [78, 128], rHand: [96, 122],
  lKnee: [100, 160], rKnee: [124, 160], lFoot: [92, 198], rFoot: [132, 198],
  highlight: [92, 104, 20, 12],
}, "Rowing : tirer le coude vers la hanche, dos stable");

diagram("developpe-militaire", {
  head: [78, 28], neck: [78, 46], hip: [78, 108],
  lElbow: [52, 70], rElbow: [104, 70], lHand: [48, 48], rHand: [108, 48],
  lKnee: [66, 158], rKnee: [90, 158], lFoot: [62, 198], rFoot: [96, 198],
  highlight: [78, 58, 22, 12],
}, {
  head: [78, 28], neck: [78, 46], hip: [78, 108],
  lElbow: [58, 36], rElbow: [98, 36], lHand: [62, 8], rHand: [94, 8],
  lKnee: [66, 158], rKnee: [90, 158], lFoot: [62, 198], rFoot: [96, 198],
  highlight: [78, 52, 22, 12],
}, "Développé : pousser au-dessus de la tête sans cambrer");

diagram("elevation-laterale", stand, {
  head: [78, 28], neck: [78, 46], hip: [78, 108],
  lElbow: [40, 62], rElbow: [116, 62], lHand: [18, 58], rHand: [138, 58],
  lKnee: [66, 158], rKnee: [90, 158], lFoot: [62, 198], rFoot: [96, 198],
  highlight: [78, 58, 28, 10],
}, "Élévations : monter les bras à hauteur d’épaules");

diagram("curl", stand, {
  head: [78, 28], neck: [78, 46], hip: [78, 108],
  lElbow: [58, 86], rElbow: [98, 86], lHand: [62, 58], rHand: [94, 58],
  lKnee: [66, 158], rKnee: [90, 158], lFoot: [62, 198], rFoot: [96, 198],
  highlight: [78, 78, 20, 12],
}, "Curl : coudes fixes, monter sans balancer le buste");

diagram("planche", {
  head: [36, 128], neck: [54, 132], hip: [118, 136],
  lElbow: [58, 158], rElbow: [70, 160], lHand: [48, 188], rHand: [78, 188],
  lKnee: [150, 150], rKnee: [158, 154], lFoot: [188, 188], rFoot: [196, 188],
  highlight: [100, 136, 24, 10],
}, {
  head: [36, 128], neck: [54, 132], hip: [118, 136],
  lElbow: [58, 158], rElbow: [70, 160], lHand: [48, 188], rHand: [78, 188],
  lKnee: [150, 150], rKnee: [158, 154], lFoot: [188, 188], rFoot: [196, 188],
  highlight: [100, 136, 24, 10],
}, "Planche : aligner tête, bassin et talons");

diagram("pont-fessier", {
  head: [36, 168], neck: [54, 172], hip: [108, 176],
  lElbow: [58, 186], rElbow: [70, 186], lHand: [40, 188], rHand: [86, 188],
  lKnee: [140, 150], rKnee: [150, 150], lFoot: [150, 188], rFoot: [162, 188],
  highlight: [112, 168, 18, 12],
}, {
  head: [36, 168], neck: [54, 168], hip: [112, 140],
  lElbow: [58, 186], rElbow: [70, 186], lHand: [40, 188], rHand: [86, 188],
  lKnee: [142, 132], rKnee: [152, 132], lFoot: [150, 188], rFoot: [162, 188],
  highlight: [116, 142, 18, 12],
}, "Pont fessier : monter le bassin sans cambrer le bas du dos");

diagram("mollets", stand, {
  head: [78, 16], neck: [78, 34], hip: [78, 96],
  lElbow: [58, 66], rElbow: [98, 66], lHand: [52, 100], rHand: [104, 100],
  lKnee: [66, 146], rKnee: [90, 146], lFoot: [62, 186], rFoot: [96, 186],
  highlight: [78, 160, 16, 14],
}, "Mollets : monter sur la pointe des pieds, redescendre lentement");

diagram("tractions", {
  head: [78, 48], neck: [78, 66], hip: [78, 128],
  lElbow: [52, 40], rElbow: [104, 40], lHand: [42, 12], rHand: [114, 12],
  lKnee: [68, 168], rKnee: [90, 168], lFoot: [64, 198], rFoot: [96, 198],
  highlight: [78, 96, 18, 16],
}, {
  head: [78, 28], neck: [78, 46], hip: [78, 112],
  lElbow: [50, 48], rElbow: [106, 48], lHand: [42, 12], rHand: [114, 12],
  lKnee: [68, 156], rKnee: [90, 156], lFoot: [64, 188], rFoot: [96, 188],
  highlight: [78, 78, 20, 14],
}, "Traction : tirer la poitrine vers la barre, sans élan");

diagram("dips", {
  head: [78, 48], neck: [78, 66], hip: [78, 124],
  lElbow: [50, 78], rElbow: [106, 78], lHand: [42, 96], rHand: [114, 96],
  lKnee: [70, 164], rKnee: [88, 164], lFoot: [66, 196], rFoot: [94, 196],
  highlight: [78, 78, 18, 12],
}, {
  head: [78, 78], neck: [78, 96], hip: [78, 148],
  lElbow: [46, 108], rElbow: [110, 108], lHand: [42, 96], rHand: [114, 96],
  lKnee: [70, 176], rKnee: [88, 176], lFoot: [66, 198], rFoot: [94, 198],
  highlight: [78, 108, 18, 12],
}, "Dips : descendre en contrôlant, coudes près du corps");

diagram("gainage-lateral", {
  head: [40, 118], neck: [56, 128], hip: [112, 150],
  lElbow: [58, 158], rElbow: [70, 120], lHand: [48, 188], rHand: [78, 96],
  lKnee: [148, 168], rKnee: [156, 172], lFoot: [186, 188], rFoot: [194, 188],
  highlight: [96, 142, 18, 12],
}, {
  head: [40, 118], neck: [56, 128], hip: [112, 150],
  lElbow: [58, 158], rElbow: [70, 120], lHand: [48, 188], rHand: [78, 96],
  lKnee: [148, 168], rKnee: [156, 172], lFoot: [186, 188], rFoot: [194, 188],
  highlight: [96, 142, 18, 12],
}, "Gainage latéral : hanche haute, corps aligné");

diagram("marche", {
  head: [70, 28], neck: [72, 46], hip: [78, 108],
  lElbow: [58, 78], rElbow: [96, 70], lHand: [48, 108], rHand: [112, 96],
  lKnee: [58, 156], rKnee: [100, 150], lFoot: [42, 198], rFoot: [118, 188],
}, {
  head: [86, 28], neck: [84, 46], hip: [78, 108],
  lElbow: [60, 70], rElbow: [98, 78], lHand: [44, 96], rHand: [112, 108],
  lKnee: [56, 150], rKnee: [98, 156], lFoot: [40, 188], rFoot: [116, 198],
}, "Marche rapide : buste droit, bras qui accompagnent le pas");

diagram("chat-vache", {
  head: [42, 108], neck: [58, 118], hip: [128, 128],
  lElbow: [62, 150], rElbow: [74, 154], lHand: [58, 188], rHand: [82, 188],
  lKnee: [140, 168], rKnee: [152, 170], lFoot: [148, 188], rFoot: [164, 188],
}, {
  head: [48, 128], neck: [62, 122], hip: [128, 112],
  lElbow: [62, 150], rElbow: [74, 154], lHand: [58, 188], rHand: [82, 188],
  lKnee: [140, 168], rKnee: [152, 170], lFoot: [148, 188], rFoot: [164, 188],
}, "Chat-vache : alterner dos rond et dos creusé, sans forcer");

diagram("fente-mobilite", {
  head: [86, 48], neck: [86, 66], hip: [86, 124],
  lElbow: [64, 96], rElbow: [108, 96], lHand: [58, 128], rHand: [114, 128],
  lKnee: [54, 160], rKnee: [124, 168], lFoot: [40, 198], rFoot: [146, 198],
}, {
  head: [78, 56], neck: [80, 74], hip: [92, 128],
  lElbow: [58, 100], rElbow: [112, 88], lHand: [48, 128], rHand: [128, 70],
  lKnee: [58, 164], rKnee: [128, 172], lFoot: [42, 198], rFoot: [150, 198],
}, "Fente de mobilité : ouvrir la hanche et tourner le buste");

diagram("rotation-thoracique", {
  head: [48, 120], neck: [64, 128], hip: [124, 140],
  lElbow: [70, 158], rElbow: [86, 150], lHand: [62, 188], rHand: [108, 168],
  lKnee: [140, 168], rKnee: [152, 170], lFoot: [148, 188], rFoot: [164, 188],
}, {
  head: [58, 96], neck: [70, 112], hip: [124, 140],
  lElbow: [70, 158], rElbow: [96, 100], lHand: [62, 188], rHand: [118, 72],
  lKnee: [140, 168], rKnee: [152, 170], lFoot: [148, 188], rFoot: [164, 188],
}, "Rotation thoracique : suivre la main du regard, bassin stable");

diagram("montee-genoux", {
  head: [78, 28], neck: [78, 46], hip: [78, 108],
  lElbow: [56, 74], rElbow: [100, 78], lHand: [48, 104], rHand: [112, 108],
  lKnee: [62, 150], rKnee: [96, 128], lFoot: [58, 198], rFoot: [108, 150],
}, {
  head: [78, 28], neck: [78, 46], hip: [78, 108],
  lElbow: [54, 78], rElbow: [102, 72], lHand: [44, 108], rHand: [114, 100],
  lKnee: [58, 128], rKnee: [96, 150], lFoot: [48, 150], rFoot: [100, 198],
}, "Montées de genoux : rythme régulier, appui léger");

diagram("etirement-ischio", {
  head: [70, 78], neck: [78, 96], hip: [96, 132],
  lElbow: [78, 128], rElbow: [104, 132], lHand: [86, 168], rHand: [118, 172],
  lKnee: [78, 164], rKnee: [118, 164], lFoot: [70, 198], rFoot: [128, 198],
}, {
  head: [62, 96], neck: [74, 112], hip: [100, 136],
  lElbow: [78, 140], rElbow: [108, 148], lHand: [92, 176], rHand: [128, 184],
  lKnee: [80, 166], rKnee: [120, 166], lFoot: [70, 198], rFoot: [130, 198],
}, "Étirement : pencher depuis les hanches, dos long");

diagram("chaise", {
  head: [78, 48], neck: [78, 66], hip: [78, 124],
  lElbow: [52, 78], rElbow: [104, 78], lHand: [40, 70], rHand: [116, 70],
  lKnee: [58, 160], rKnee: [100, 160], lFoot: [52, 198], rFoot: [106, 198],
  highlight: [78, 148, 24, 14],
}, {
  head: [78, 48], neck: [78, 66], hip: [78, 124],
  lElbow: [52, 78], rElbow: [104, 78], lHand: [40, 70], rHand: [116, 70],
  lKnee: [58, 160], rKnee: [100, 160], lFoot: [52, 198], rFoot: [106, 198],
  highlight: [78, 148, 24, 14],
}, "Chaise : dos contre le mur imaginaire, genoux au-dessus des pieds");

diagram("squat-chaise", {
  head: [86, 62], neck: [84, 80], hip: [78, 124],
  lElbow: [62, 100], rElbow: [104, 100], lHand: [58, 124], rHand: [110, 124],
  lKnee: [108, 150], rKnee: [118, 152], lFoot: [112, 198], rFoot: [128, 198],
  highlight: [96, 146, 18, 12],
}, {
  head: [108, 28], neck: [106, 48], hip: [104, 112],
  lElbow: [86, 78], rElbow: [126, 78], lHand: [80, 112], rHand: [132, 112],
  lKnee: [96, 156], rKnee: [118, 156], lFoot: [92, 198], rFoot: [124, 198],
  highlight: [108, 140, 16, 14],
}, "Se lever d’une chaise : pousser dans les talons, sans élan", { start: chair, end: chair });

diagram("pompe-mur", {
  head: [18, 42], neck: [28, 58], hip: [78, 118],
  lElbow: [-18, 78], rElbow: [-10, 86], lHand: [-34, 72], rHand: [-30, 84],
  lKnee: [108, 158], rKnee: [118, 162], lFoot: [128, 198], rFoot: [140, 198],
  highlight: [48, 86, 16, 12],
}, {
  head: [-2, 48], neck: [10, 64], hip: [62, 122],
  lElbow: [-8, 92], rElbow: [2, 100], lHand: [-34, 78], rHand: [-30, 90],
  lKnee: [100, 160], rKnee: [110, 164], lFoot: [124, 198], rFoot: [136, 198],
  highlight: [28, 92, 16, 12],
}, "Pompes contre le mur : corps aligné, poitrine vers le mur", { start: wall, end: wall });

diagram("rowing-elastique", {
  head: [70, 36], neck: [74, 54], hip: [78, 116],
  lElbow: [58, 78], rElbow: [96, 78], lHand: [48, 70], rHand: [118, 70],
  lKnee: [68, 156], rKnee: [90, 156], lFoot: [64, 198], rFoot: [96, 198],
  highlight: [76, 78, 16, 12],
}, {
  head: [70, 36], neck: [74, 54], hip: [78, 116],
  lElbow: [48, 86], rElbow: [104, 86], lHand: [62, 78], rHand: [92, 78],
  lKnee: [68, 156], rKnee: [90, 156], lFoot: [64, 198], rFoot: [96, 198],
  highlight: [76, 78, 16, 12],
}, "Tirage élastique : coudes vers l’arrière, omoplates serrées");

diagram("curl-bouteille", {
  head: [78, 28], neck: [78, 46], hip: [78, 110],
  lElbow: [58, 78], rElbow: [98, 78], lHand: [54, 112], rHand: [102, 112],
  lKnee: [68, 156], rKnee: [90, 156], lFoot: [64, 198], rFoot: [96, 198],
  highlight: [56, 92, 10, 12],
}, {
  head: [78, 28], neck: [78, 46], hip: [78, 110],
  lElbow: [58, 78], rElbow: [98, 78], lHand: [62, 58], rHand: [94, 58],
  lKnee: [68, 156], rKnee: [90, 156], lFoot: [64, 198], rFoot: [96, 198],
  highlight: [56, 70, 10, 12],
}, "Curl avec bouteilles : coudes fixes, sans balancer le dos");

diagram("squat-sac", {
  head: [78, 28], neck: [78, 48], hip: [80, 112],
  lElbow: [60, 78], rElbow: [96, 78], lHand: [70, 92], rHand: [86, 92],
  lKnee: [70, 156], rKnee: [90, 156], lFoot: [66, 198], rFoot: [96, 198],
  highlight: [80, 140, 16, 14],
}, {
  head: [64, 58], neck: [72, 76], hip: [100, 124],
  lElbow: [52, 88], rElbow: [78, 86], lHand: [64, 96], rHand: [78, 94],
  lKnee: [70, 160], rKnee: [96, 162], lFoot: [66, 198], rFoot: [108, 198],
  highlight: [88, 146, 16, 14],
}, "Squat avec sac : le sac reste contre la poitrine");

diagram("bascule-bassin", {
  head: [42, 108], neck: [58, 116], hip: [118, 128],
  lElbow: [70, 150], rElbow: [78, 156], lHand: [62, 188], rHand: [86, 188],
  lKnee: [150, 150], rKnee: [158, 156], lFoot: [176, 188], rFoot: [188, 188],
  highlight: [112, 124, 18, 12],
}, {
  head: [42, 108], neck: [58, 116], hip: [118, 118],
  lElbow: [70, 150], rElbow: [78, 156], lHand: [62, 188], rHand: [86, 188],
  lKnee: [150, 146], rKnee: [158, 152], lFoot: [176, 188], rFoot: [188, 188],
  highlight: [112, 116, 18, 12],
}, "Bascule du bassin : le bas du dos s’arrondit puis revient, sans forcer");

diagram("menton-rentre", {
  head: [86, 28], neck: [78, 48], hip: [78, 112],
  lElbow: [58, 78], rElbow: [98, 78], lHand: [52, 112], rHand: [104, 112],
  lKnee: [66, 158], rKnee: [90, 158], lFoot: [62, 198], rFoot: [96, 198],
  highlight: [80, 40, 12, 10],
}, {
  head: [74, 30], neck: [78, 48], hip: [78, 112],
  lElbow: [58, 78], rElbow: [98, 78], lHand: [52, 112], rHand: [104, 112],
  lKnee: [66, 158], rKnee: [90, 158], lFoot: [62, 198], rFoot: [96, 198],
  highlight: [76, 40, 12, 10],
}, "Menton rentré : la tête recule un peu, le regard reste horizontal");

diagram("ouverture-buste", {
  head: [78, 28], neck: [78, 46], hip: [78, 110],
  lElbow: [58, 78], rElbow: [98, 78], lHand: [54, 112], rHand: [102, 112],
  lKnee: [68, 156], rKnee: [90, 156], lFoot: [64, 198], rFoot: [96, 198],
  highlight: [78, 70, 18, 12],
}, {
  head: [78, 28], neck: [78, 46], hip: [78, 110],
  lElbow: [48, 70], rElbow: [108, 70], lHand: [28, 62], rHand: [128, 62],
  lKnee: [68, 156], rKnee: [90, 156], lFoot: [64, 198], rFoot: [96, 198],
  highlight: [78, 68, 20, 12],
}, "Ouverture du buste : les bras s’écartent, les omoplates se rapprochent");

diagram("chat-vache", {
  head: [36, 100], neck: [54, 108], hip: [130, 112],
  lElbow: [62, 140], rElbow: [70, 146], lHand: [58, 188], rHand: [78, 188],
  lKnee: [150, 150], rKnee: [158, 156], lFoot: [168, 188], rFoot: [180, 188],
  highlight: [96, 96, 22, 12],
}, {
  head: [40, 128], neck: [56, 124], hip: [128, 108],
  lElbow: [62, 148], rElbow: [70, 154], lHand: [58, 188], rHand: [78, 188],
  lKnee: [150, 150], rKnee: [158, 156], lFoot: [168, 188], rFoot: [180, 188],
  highlight: [96, 128, 22, 12],
}, "Chat-vache : le dos s’arrondit puis se creuse doucement, à quatre pattes");

diagram("pompe-genoux", {
  head: [36, 128], neck: [54, 134], hip: [118, 142],
  lElbow: [62, 158], rElbow: [70, 164], lHand: [58, 188], rHand: [78, 188],
  lKnee: [148, 188], rKnee: [158, 188], lFoot: [178, 168], rFoot: [188, 164],
  highlight: [86, 136, 22, 12],
}, {
  head: [40, 156], neck: [58, 162], hip: [122, 168],
  lElbow: [48, 172], rElbow: [78, 176], lHand: [58, 188], rHand: [78, 188],
  lKnee: [150, 188], rKnee: [160, 188], lFoot: [180, 168], rFoot: [190, 164],
  highlight: [90, 164, 22, 12],
}, "Pompes sur les genoux : corps aligné des genoux à la tête");

diagram("course", {
  head: [68, 28], neck: [72, 46], hip: [80, 108],
  lElbow: [52, 70], rElbow: [100, 78], lHand: [40, 92], rHand: [118, 108],
  lKnee: [52, 148], rKnee: [108, 142], lFoot: [36, 188], rFoot: [128, 168],
  highlight: [80, 88, 16, 14],
}, {
  head: [88, 28], neck: [84, 46], hip: [76, 108],
  lElbow: [56, 78], rElbow: [104, 70], lHand: [40, 108], rHand: [120, 92],
  lKnee: [48, 142], rKnee: [104, 148], lFoot: [28, 168], rFoot: [120, 188],
  highlight: [80, 88, 16, 14],
}, "Course : buste droit, foulée régulière, regard devant");

diagram("ruffier", {
  head: [78, 28], neck: [78, 46], hip: [78, 108],
  lElbow: [52, 70], rElbow: [104, 70], lHand: [48, 58], rHand: [108, 58],
  lKnee: [66, 158], rKnee: [90, 158], lFoot: [62, 198], rFoot: [96, 198],
  highlight: [78, 88, 16, 12],
}, {
  head: [62, 62], neck: [70, 80], hip: [104, 128],
  lElbow: [48, 92], rElbow: [58, 88], lHand: [28, 86], rHand: [36, 82],
  lKnee: [72, 162], rKnee: [80, 164], lFoot: [78, 198], rFoot: [96, 198],
  highlight: [78, 148, 16, 14],
}, "Ruffier : 30 flexions en 45 secondes, puis prise du pouls");

diagram("posture-assise", {
  head: [92, 48], neck: [86, 66], hip: [78, 128],
  lElbow: [70, 96], rElbow: [108, 96], lHand: [78, 128], rHand: [118, 128],
  lKnee: [108, 150], rKnee: [124, 150], lFoot: [112, 198], rFoot: [132, 198],
  highlight: [84, 90, 14, 16],
}, {
  head: [78, 36], neck: [78, 56], hip: [78, 128],
  lElbow: [60, 88], rElbow: [96, 88], lHand: [70, 124], rHand: [108, 124],
  lKnee: [100, 150], rKnee: [118, 150], lFoot: [104, 198], rFoot: [126, 198],
  highlight: [78, 84, 14, 14],
}, "Posture assise : tête au-dessus du bassin, pieds au sol");

diagram("yoga-enfant", {
  head: [70, 42], neck: [72, 60], hip: [78, 118],
  lElbow: [54, 92], rElbow: [92, 92], lHand: [50, 124], rHand: [98, 124],
  lKnee: [62, 188], rKnee: [86, 188], lFoot: [122, 188], rFoot: [146, 188],
}, {
  head: [46, 176], neck: [62, 168], hip: [132, 150],
  lElbow: [50, 182], rElbow: [70, 184], lHand: [28, 188], rHand: [40, 188],
  lKnee: [150, 188], rKnee: [164, 188], lFoot: [178, 188], rFoot: [190, 188],
  highlight: [132, 150, 16, 12],
}, "Posture de l’enfant : à genoux, puis s’asseoir vers les talons, front vers le sol", {
  start: `<circle cx="62" cy="188" r="5" fill="#1c3d3a"/><circle cx="86" cy="188" r="5" fill="#1c3d3a"/>`,
  end: `<circle cx="156" cy="188" r="5" fill="#1c3d3a"/><circle cx="170" cy="188" r="5" fill="#1c3d3a"/>`,
});

diagram("yoga-chien", {
  head: [40, 108], neck: [56, 116], hip: [128, 120],
  lElbow: [60, 148], rElbow: [72, 152], lHand: [56, 188], rHand: [80, 188],
  lKnee: [148, 168], rKnee: [160, 170], lFoot: [168, 188], rFoot: [182, 188],
}, {
  head: [50, 150], neck: [64, 132], hip: [120, 72],
  lElbow: [54, 158], rElbow: [72, 156], lHand: [44, 188], rHand: [80, 188],
  lKnee: [150, 128], rKnee: [160, 132], lFoot: [170, 188], rFoot: [182, 188],
  highlight: [120, 84, 16, 14],
}, "Chien tête en bas adapté : à quatre pattes, puis hanches hautes, genoux souples");

diagram("yoga-savasana", {
  head: [34, 176], neck: [52, 180], hip: [112, 184],
  lElbow: [68, 168], rElbow: [68, 196], lHand: [92, 164], rHand: [92, 200],
  lKnee: [148, 176], rKnee: [148, 192], lFoot: [186, 174], rFoot: [186, 194],
}, {
  head: [34, 176], neck: [52, 180], hip: [112, 184],
  lElbow: [64, 160], rElbow: [64, 204], lHand: [90, 152], rHand: [90, 210],
  lKnee: [148, 174], rKnee: [148, 194], lFoot: [186, 170], rFoot: [186, 198],
  highlight: [112, 184, 20, 12],
}, "Savasana : allongé sur le dos, bras un peu écartés, respiration calme");

diagram("yoga-torsion", {
  head: [78, 48], neck: [78, 66], hip: [78, 128],
  lElbow: [60, 96], rElbow: [96, 96], lHand: [70, 128], rHand: [108, 128],
  lKnee: [100, 158], rKnee: [118, 158], lFoot: [104, 198], rFoot: [126, 198],
}, {
  head: [92, 52], neck: [86, 70], hip: [78, 128],
  lElbow: [58, 100], rElbow: [112, 88], lHand: [48, 128], rHand: [128, 78],
  lKnee: [100, 158], rKnee: [124, 150], lFoot: [104, 198], rFoot: [140, 188],
  highlight: [86, 92, 16, 14],
}, "Torsion douce assise : grandir d’abord, tourner ensuite, sans forcer");

diagram("yoga-respiration", {
  head: [78, 48], neck: [78, 66], hip: [78, 128],
  lElbow: [58, 96], rElbow: [98, 96], lHand: [70, 118], rHand: [86, 118],
  lKnee: [100, 158], rKnee: [118, 158], lFoot: [104, 198], rFoot: [126, 198],
  highlight: [78, 112, 12, 10],
}, {
  head: [78, 48], neck: [78, 66], hip: [78, 128],
  lElbow: [52, 100], rElbow: [104, 100], lHand: [62, 118], rHand: [94, 118],
  lKnee: [100, 158], rKnee: [118, 158], lFoot: [104, 198], rFoot: [126, 198],
  highlight: [78, 116, 22, 16],
}, "Respiration abdominale : assis, le ventre se gonfle à l’inspire", { start: chair, end: chair });

diagram("yoga-montagne", stand, {
  head: [78, 24], neck: [78, 42], hip: [78, 108],
  lElbow: [58, 74], rElbow: [98, 74], lHand: [54, 108], rHand: [102, 108],
  lKnee: [66, 158], rKnee: [90, 158], lFoot: [62, 198], rFoot: [96, 198],
  highlight: [78, 70, 16, 18],
}, "Montagne : pieds ancrés, tête au-dessus du bassin, épaules basses");

diagram("yoga-guerrier", {
  head: [78, 28], neck: [78, 46], hip: [78, 112],
  lElbow: [58, 78], rElbow: [98, 78], lHand: [52, 112], rHand: [104, 112],
  lKnee: [66, 158], rKnee: [90, 158], lFoot: [62, 198], rFoot: [96, 198],
}, {
  head: [78, 28], neck: [78, 48], hip: [82, 118],
  lElbow: [52, 36], rElbow: [104, 36], lHand: [48, 12], rHand: [108, 12],
  lKnee: [52, 158], rKnee: [124, 168], lFoot: [40, 198], rFoot: [146, 198],
  highlight: [70, 150, 16, 14],
}, "Guerrier adapté : fente courte, genou avant stable, bras selon le confort");

diagram("yoga-sphinx", {
  head: [42, 148], neck: [58, 156], hip: [128, 168],
  lElbow: [62, 176], rElbow: [74, 178], lHand: [70, 188], rHand: [86, 188],
  lKnee: [160, 176], rKnee: [172, 176], lFoot: [196, 176], rFoot: [208, 176],
}, {
  head: [48, 118], neck: [62, 132], hip: [128, 168],
  lElbow: [58, 168], rElbow: [70, 172], lHand: [52, 188], rHand: [78, 188],
  lKnee: [160, 176], rKnee: [172, 176], lFoot: [196, 176], rFoot: [208, 176],
  highlight: [96, 148, 18, 12],
}, "Sphinx : avant-bras au sol, poitrine ouverte, bas du dos sans pincement");

diagram("yoga-papillon", {
  head: [78, 48], neck: [78, 66], hip: [78, 128],
  lElbow: [58, 96], rElbow: [98, 96], lHand: [70, 128], rHand: [86, 128],
  lKnee: [48, 158], rKnee: [108, 158], lFoot: [70, 178], rFoot: [86, 178],
}, {
  head: [78, 56], neck: [78, 74], hip: [78, 132],
  lElbow: [52, 108], rElbow: [104, 108], lHand: [64, 148], rHand: [92, 148],
  lKnee: [36, 162], rKnee: [120, 162], lFoot: [70, 178], rFoot: [86, 178],
  highlight: [78, 148, 22, 12],
}, "Papillon : plantes de pieds jointes, dos long, genoux qui descendent sans forcer");

diagram("yoga-jambes-mur", {
  head: [36, 168], neck: [54, 172], hip: [118, 176],
  lElbow: [62, 160], rElbow: [78, 184], lHand: [78, 156], rHand: [94, 188],
  lKnee: [150, 176], rKnee: [162, 176], lFoot: [188, 176], rFoot: [198, 176],
}, {
  head: [36, 168], neck: [54, 172], hip: [108, 176],
  lElbow: [62, 160], rElbow: [78, 184], lHand: [78, 156], rHand: [94, 188],
  lKnee: [128, 118], rKnee: [140, 118], lFoot: [132, 62], rFoot: [144, 62],
  highlight: [128, 118, 14, 16],
}, "Jambes au mur : bassin proche du mur, jambes posées, respiration lente", {
  start: `<rect x="188" y="20" width="12" height="188" rx="2" fill="#b08968"/>`,
  end: `<rect x="148" y="20" width="12" height="188" rx="2" fill="#b08968"/>`,
});

diagram("yoga-coherence", {
  head: [78, 48], neck: [78, 66], hip: [78, 128],
  lElbow: [60, 96], rElbow: [96, 96], lHand: [70, 128], rHand: [108, 128],
  lKnee: [100, 158], rKnee: [118, 158], lFoot: [104, 198], rFoot: [126, 198],
  highlight: [78, 86, 12, 10],
}, {
  head: [78, 48], neck: [78, 66], hip: [78, 128],
  lElbow: [60, 96], rElbow: [96, 96], lHand: [70, 128], rHand: [108, 128],
  lKnee: [100, 158], rKnee: [118, 158], lFoot: [104, 198], rFoot: [126, 198],
  highlight: [78, 90, 20, 14],
}, "Cohérence cardiaque : assis, inspire 5 secondes, expire 5 secondes", { start: chair, end: chair });

console.log("diagrams written");
