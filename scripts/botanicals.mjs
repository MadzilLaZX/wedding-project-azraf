// Generates the site's original botanical artwork as static SVGs in public/art/.
// Palette and motifs are drawn from the client's printed reception card
// (ivory/cream blooms, sage + muted green foliage, white leaves, gypsophila,
// a few blush buds). Deterministic: re-running produces identical files.
//
//   node scripts/botanicals.mjs

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = join(process.cwd(), "public", "art");
mkdirSync(OUT, { recursive: true });

// ---------- deterministic randomness ----------
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
let rand = rng(1);
const r = (a, b) => a + (b - a) * rand();
const f = (n) => Math.round(n * 10) / 10;

// ---------- shared defs ----------
const DEFS = `
<defs>
  <radialGradient id="cream" cx="50%" cy="60%" r="65%">
    <stop offset="0" stop-color="#ecd3a6"/>
    <stop offset=".45" stop-color="#f5e6cb"/>
    <stop offset="1" stop-color="#fffaf1"/>
  </radialGradient>
  <radialGradient id="ivory" cx="50%" cy="70%" r="70%">
    <stop offset="0" stop-color="#f1eadb"/>
    <stop offset="1" stop-color="#fffdf8"/>
  </radialGradient>
  <linearGradient id="white" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#ffffff"/>
    <stop offset="1" stop-color="#e6eadf"/>
  </linearGradient>
  <linearGradient id="sage" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#a9b796"/>
    <stop offset="1" stop-color="#cbd4bd"/>
  </linearGradient>
  <linearGradient id="deep" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#5d7152"/>
    <stop offset="1" stop-color="#8a9c78"/>
  </linearGradient>
  <linearGradient id="silver" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#e9ece2"/>
    <stop offset="1" stop-color="#fbfbf7"/>
  </linearGradient>
</defs>`;

// ---------- primitives ----------
const LEAF = {
  sage: { fill: "url(#sage)", shade: "#8fa07c", vein: "#eef1e8" },
  deep: { fill: "url(#deep)", shade: "#4b5e42", vein: "#a9b796" },
  silver: { fill: "url(#silver)", shade: "#cfd6c4", vein: "#ffffff" },
};

function leaf(x, y, len, w, angle, kind = "sage", alpha = 0.92) {
  const p = LEAF[kind];
  const body = `M0 0 C${f(len * 0.22)} ${f(-w)} ${f(len * 0.72)} ${f(-w * 1.05)} ${f(len)} 0 C${f(len * 0.72)} ${f(w * 0.95)} ${f(len * 0.22)} ${f(w)} 0 0Z`;
  const half = `M0 0 C${f(len * 0.22)} ${f(w)} ${f(len * 0.72)} ${f(w * 0.95)} ${f(len)} 0 Q${f(len * 0.5)} ${f(w * 0.15)} 0 0Z`;
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(angle)})" opacity="${alpha}">
<path d="${body}" fill="${p.fill}"/>
<path d="${half}" fill="${p.shade}" opacity=".35"/>
<path d="M${f(len * 0.04)} 0 Q${f(len * 0.5)} ${f(-w * 0.12)} ${f(len * 0.93)} 0" stroke="${p.vein}" stroke-width=".9" fill="none" opacity=".8"/>
</g>`;
}

/** A gently curving stem with alternating leaves. */
function sprig(x, y, angle, length, { leaves = 6, size = 34, kind = "sage", alpha = 0.92, bend = 0.18 } = {}) {
  const rad = (angle * Math.PI) / 180;
  const ex = x + Math.cos(rad) * length;
  const ey = y + Math.sin(rad) * length;
  const nx = -Math.sin(rad) * length * bend;
  const ny = Math.cos(rad) * length * bend;
  const cx = (x + ex) / 2 + nx;
  const cy = (y + ey) / 2 + ny;
  let out = `<path d="M${f(x)} ${f(y)} Q${f(cx)} ${f(cy)} ${f(ex)} ${f(ey)}" stroke="#8a9a7b" stroke-width="1.3" fill="none" opacity=".75"/>`;
  for (let i = 1; i <= leaves; i++) {
    const t = i / (leaves + 0.6);
    const px = (1 - t) * (1 - t) * x + 2 * (1 - t) * t * cx + t * t * ex;
    const py = (1 - t) * (1 - t) * y + 2 * (1 - t) * t * cy + t * t * ey;
    const side = i % 2 ? 1 : -1;
    const s = size * (1 - t * 0.45) * r(0.85, 1.1);
    out += leaf(px, py, s, s * 0.34, angle + side * r(38, 55), kind, alpha);
  }
  out += leaf(ex, ey, size * 0.6, size * 0.2, angle + r(-8, 8), kind, alpha);
  return out;
}

/** Layered cream bloom — reads as a garden rose / peony. */
function rose(x, y, size, rot = 0) {
  let out = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})">`;
  out += `<circle r="${f(size * 1.02)}" fill="#e9dcc3" opacity=".35"/>`;
  const rings = [
    { n: 7, rad: 0.62, w: 0.55, h: 0.42 },
    { n: 6, rad: 0.42, w: 0.46, h: 0.36 },
    { n: 5, rad: 0.24, w: 0.36, h: 0.3 },
  ];
  rings.forEach((ring, ri) => {
    const off = r(0, 60);
    for (let i = 0; i < ring.n; i++) {
      const a = off + (360 / ring.n) * i + r(-8, 8);
      const rad = (a * Math.PI) / 180;
      const px = Math.cos(rad) * size * ring.rad;
      const py = Math.sin(rad) * size * ring.rad;
      out += `<ellipse cx="${f(px)}" cy="${f(py)}" rx="${f(size * ring.w)}" ry="${f(size * ring.h)}" transform="rotate(${f(a + 90)} ${f(px)} ${f(py)})" fill="url(#${ri === 0 ? "ivory" : "cream"})" stroke="#dcc8a4" stroke-width=".7" stroke-opacity=".55"/>`;
    }
  });
  out += `<path d="M${f(-size * 0.16)} 0 C${f(-size * 0.16)} ${f(-size * 0.2)} ${f(size * 0.18)} ${f(-size * 0.2)} ${f(size * 0.14)} ${f(size * 0.04)} C${f(size * 0.1)} ${f(size * 0.18)} ${f(-size * 0.1)} ${f(size * 0.16)} ${f(-size * 0.04)} ${f(size * 0.02)}" stroke="#c9a873" stroke-width="1.1" fill="none" opacity=".7"/>`;
  return out + "</g>";
}

/** Five/six-petal white blossom (anemone / jasmine). */
function blossom(x, y, size, rot = 0, petals = 6) {
  let out = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})">`;
  for (let i = 0; i < petals; i++) {
    const a = (360 / petals) * i + r(-6, 6);
    out += `<path d="M0 0 C${f(size * 0.3)} ${f(-size * 0.32)} ${f(size * 0.85)} ${f(-size * 0.3)} ${f(size)} 0 C${f(size * 0.85)} ${f(size * 0.3)} ${f(size * 0.3)} ${f(size * 0.32)} 0 0Z" transform="rotate(${f(a)})" fill="url(#white)" stroke="#d3dac8" stroke-width=".7"/>`;
  }
  out += `<circle r="${f(size * 0.2)}" fill="#e3d49a"/>`;
  for (let i = 0; i < 7; i++) {
    const a = r(0, Math.PI * 2);
    const d = r(size * 0.18, size * 0.3);
    out += `<circle cx="${f(Math.cos(a) * d)}" cy="${f(Math.sin(a) * d)}" r="${f(size * 0.035)}" fill="#7d6a3f" opacity=".75"/>`;
  }
  return out + "</g>";
}

/** Airy baby's-breath spray. */
function gypsophila(x, y, angle, length, heads = 14) {
  let out = "";
  for (let i = 0; i < heads; i++) {
    const a = ((angle + r(-35, 35)) * Math.PI) / 180;
    const d = r(length * 0.35, length);
    const hx = x + Math.cos(a) * d;
    const hy = y + Math.sin(a) * d;
    out += `<path d="M${f(x)} ${f(y)} L${f(hx)} ${f(hy)}" stroke="#a3b18f" stroke-width=".7" opacity=".7"/>`;
    const dots = Math.floor(r(2, 5));
    for (let k = 0; k < dots; k++) {
      out += `<circle cx="${f(hx + r(-4, 4))}" cy="${f(hy + r(-4, 4))}" r="${f(r(1.6, 3))}" fill="#fffdf6" stroke="#cdd5c1" stroke-width=".6"/>`;
    }
  }
  return out;
}

function bud(x, y, size, rot) {
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})">
<path d="M0 ${f(size)} C${f(-size * 0.7)} ${f(size * 0.2)} ${f(-size * 0.35)} ${f(-size * 0.8)} 0 ${f(-size)} C${f(size * 0.35)} ${f(-size * 0.8)} ${f(size * 0.7)} ${f(size * 0.2)} 0 ${f(size)}Z" fill="#efd2cc" stroke="#ddb6ae" stroke-width=".6"/>
<path d="M0 ${f(size)} L0 ${f(size * 2.2)}" stroke="#8a9a7b" stroke-width=".9"/>
</g>`;
}

const svg = (w, h, body, extra = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" ${extra}>${DEFS}${body}</svg>\n`;

// ---------- compositions ----------

/** Corner cluster: blooms nested in foliage, spilling inward/downward. dir=1 → left corner, -1 → right. */
function cornerCluster(cx, cy, dir, scale = 1) {
  let g = "";
  // back foliage
  g += sprig(cx, cy, dir === 1 ? 20 : 160, 260 * scale, { leaves: 7, size: 46 * scale, kind: "deep", alpha: 0.85 });
  g += sprig(cx, cy, dir === 1 ? 62 : 118, 220 * scale, { leaves: 6, size: 42 * scale, kind: "sage" });
  g += sprig(cx, cy, dir === 1 ? 95 : 85, 190 * scale, { leaves: 5, size: 40 * scale, kind: "silver", alpha: 0.95 });
  g += sprig(cx, cy, dir === 1 ? 4 : 176, 330 * scale, { leaves: 8, size: 36 * scale, kind: "sage", bend: -0.12 });
  g += sprig(cx + dir * 60 * scale, cy - 10, dir === 1 ? 40 : 140, 200 * scale, { leaves: 5, size: 36 * scale, kind: "silver" });
  g += gypsophila(cx + dir * 150 * scale, cy + 40 * scale, dir === 1 ? 30 : 150, 120 * scale, 16);
  g += gypsophila(cx + dir * 40 * scale, cy + 130 * scale, 90, 90 * scale, 10);
  // blooms
  g += rose(cx + dir * 70 * scale, cy + 35 * scale, 58 * scale, r(0, 90));
  g += rose(cx + dir * 175 * scale, cy + 5 * scale, 40 * scale, r(0, 90));
  g += blossom(cx + dir * 10 * scale, cy + 95 * scale, 34 * scale, r(0, 60));
  g += blossom(cx + dir * 135 * scale, cy + 80 * scale, 26 * scale, r(0, 60), 5);
  g += blossom(cx + dir * 240 * scale, cy + 40 * scale, 20 * scale, r(0, 60), 5);
  g += bud(cx + dir * 215 * scale, cy + 105 * scale, 7 * scale, dir * 20);
  g += bud(cx + dir * 105 * scale, cy + 150 * scale, 6 * scale, -dir * 15);
  return g;
}

// 1) Top garland — mirrors the card's head spray: dense corners, open centre.
rand = rng(7);
writeFileSync(
  join(OUT, "garland-top.svg"),
  svg(1200, 380, cornerCluster(-30, -40, 1, 1.75) + cornerCluster(1230, -40, -1, 1.75) +
    sprig(420, -20, 70, 120, { leaves: 4, size: 26, kind: "silver" }) +
    sprig(780, -20, 110, 120, { leaves: 4, size: 26, kind: "silver" }) +
    bud(560, 40, 6, 10) + bud(650, 55, 5, -12), 'preserveAspectRatio="xMidYMin slice"')
);

// 1b) Independent corner sprays, so narrow screens can pin one to each corner
// instead of cropping the wide garland.
rand = rng(11);
writeFileSync(join(OUT, "corner-left.svg"), svg(640, 420, cornerCluster(-20, -30, 1, 1.6)));
rand = rng(12);
writeFileSync(join(OUT, "corner-right.svg"), svg(640, 420, cornerCluster(660, -30, -1, 1.6)));

// 2) Bottom spray — centred bouquet with foliage fanning outwards.
rand = rng(21);
{
  const cx = 600, cy = 330;
  let g = "";
  for (const [a, len, kind] of [[200, 330, "deep"], [-20, 330, "deep"], [228, 250, "sage"], [-48, 250, "sage"], [250, 200, "silver"], [-70, 200, "silver"], [190, 420, "sage"], [-10, 420, "sage"]]) {
    g += sprig(cx, cy, a, len, { leaves: 7, size: 40, kind });
  }
  g += gypsophila(cx - 120, cy - 60, 220, 110, 14) + gypsophila(cx + 120, cy - 60, -40, 110, 14);
  g += rose(cx - 55, cy - 40, 56, 15) + rose(cx + 60, cy - 30, 48, 70);
  g += blossom(cx - 150, cy - 25, 30, 10) + blossom(cx + 160, cy - 20, 28, 40, 5) + blossom(cx + 5, cy - 95, 24, 20, 5);
  g += bud(cx - 215, cy - 75, 6, -20) + bud(cx + 230, cy - 70, 6, 25);
  g = `<g transform="translate(${cx} ${cy}) scale(1.45) translate(${-cx} ${-cy})">${g}</g>`;
  writeFileSync(join(OUT, "garland-bottom.svg"), svg(1200, 330, g, 'preserveAspectRatio="xMidYMax slice"'));
}

// 3) Bouquet for the arched panel (replaces the couple photo placeholder).
rand = rng(33);
{
  const cx = 200, cy = 470;
  let g = "";
  for (const [a, len, kind] of [[-90, 330, "sage"], [-112, 300, "deep"], [-68, 300, "deep"], [-135, 240, "silver"], [-45, 240, "silver"], [-155, 190, "sage"], [-25, 190, "sage"], [-98, 380, "silver"], [-80, 360, "sage"]]) {
    g += sprig(cx, cy, a, len, { leaves: 7, size: 34, kind, bend: r(-0.15, 0.15) });
  }
  g += gypsophila(cx - 40, cy - 190, -120, 120, 18) + gypsophila(cx + 40, cy - 180, -60, 120, 18);
  g += rose(cx - 30, cy - 130, 54, 10) + rose(cx + 52, cy - 85, 44, 60) + rose(cx - 70, cy - 60, 36, 120);
  g += blossom(cx + 30, cy - 200, 30, 0) + blossom(cx - 105, cy - 170, 24, 30, 5) + blossom(cx + 105, cy - 155, 24, 15, 5) + blossom(cx + 10, cy - 40, 26, 50);
  g += bud(cx - 20, cy - 285, 6, -10) + bud(cx + 80, cy - 250, 6, 20) + bud(cx - 115, cy - 240, 5, -25);
  writeFileSync(join(OUT, "bouquet.svg"), svg(400, 500, g));
}

// 4) Garden arches — the venue banner. A soft colonnade with hedges and a floral sill.
rand = rng(55);
{
  const W = 1200, H = 520;
  let g = `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf6ec"/><stop offset="1" stop-color="#efe4cf"/></linearGradient>
<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9dcc4"/><stop offset="1" stop-color="#ddcdb0"/></linearGradient>
<linearGradient id="light" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#f1e7d3"/></linearGradient>
<rect width="${W}" height="${H}" fill="url(#wall)"/>`;
  const arches = [{ x: 90, w: 260 }, { x: 470, w: 260 }, { x: 850, w: 260 }];
  for (const a of arches) {
    const top = 70, base = H - 70;
    const rad = a.w / 2;
    g += `<path d="M${a.x} ${base} V${top + rad} A${rad} ${rad} 0 0 1 ${a.x + a.w} ${top + rad} V${base}Z" fill="url(#light)"/>`;
    g += `<path d="M${a.x - 14} ${base} V${top + rad} A${rad + 14} ${rad + 14} 0 0 1 ${a.x + a.w + 14} ${top + rad} V${base}" fill="none" stroke="#c9b48c" stroke-width="1.2" opacity=".6"/>`;
    // distant garden through the arch
    g += `<ellipse cx="${a.x + a.w / 2}" cy="${base - 20}" rx="${a.w * 0.62}" ry="70" fill="#c3cdb2" opacity=".55"/>`;
    g += `<ellipse cx="${a.x + a.w / 2 - 50}" cy="${base - 10}" rx="${a.w * 0.4}" ry="48" fill="#a9b796" opacity=".55"/>`;
    g += `<ellipse cx="${a.x + a.w / 2 + 60}" cy="${base - 6}" rx="${a.w * 0.38}" ry="40" fill="#97a884" opacity=".5"/>`;
  }
  g += `<rect x="0" y="${H - 70}" width="${W}" height="70" fill="#d8c7a8"/>`;
  g += `<rect x="0" y="${H - 72}" width="${W}" height="3" fill="#c9b48c" opacity=".6"/>`;
  // floral sill along the base
  for (let x = -40; x < W + 60; x += 120) {
    g += sprig(x, H - 60, -150 + r(-15, 15), 120, { leaves: 4, size: 30, kind: rand() > 0.5 ? "sage" : "deep" });
    g += sprig(x + 40, H - 60, -30 + r(-15, 15), 120, { leaves: 4, size: 30, kind: rand() > 0.5 ? "silver" : "sage" });
  }
  for (let x = 20; x < W; x += 160) {
    g += rose(x + r(-20, 20), H - 55, r(26, 34), r(0, 90));
    g += blossom(x + 70 + r(-15, 15), H - 75, r(16, 20), r(0, 60), 5);
    g += gypsophila(x + 110, H - 70, -90, 70, 8);
  }
  writeFileSync(join(OUT, "garden-arches.svg"), svg(W, H, g, 'preserveAspectRatio="xMidYMid slice"'));
}

console.log("Wrote botanical SVGs to", OUT);
