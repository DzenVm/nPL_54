// Procedurally generates every raster asset of the site (illustrations, favicon, OG image).
// Run: node scripts/generate-images.mjs
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const out = path.join(root, "public", "img");
const appDir = path.join(root, "src", "app");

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

const ballDefs = `
  <radialGradient id="ball" cx="35%" cy="30%" r="70%">
    <stop offset="0" stop-color="#ffffff"/>
    <stop offset="0.25" stop-color="#e6ebf2"/>
    <stop offset="0.6" stop-color="#8d97a8"/>
    <stop offset="0.9" stop-color="#3b4252"/>
    <stop offset="1" stop-color="#1c212b"/>
  </radialGradient>
  <radialGradient id="pin" cx="40%" cy="35%" r="65%">
    <stop offset="0" stop-color="#fff6d8"/>
    <stop offset="0.5" stop-color="#d9b15a"/>
    <stop offset="1" stop-color="#6b4a12"/>
  </radialGradient>
  <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter>
  <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
  <filter id="blur2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2"/></filter>
`;

const ball = (x, y, r, op = 1) =>
  `<g opacity="${op}"><ellipse cx="${x + r * 0.25}" cy="${y + r * 0.9}" rx="${r * 0.9}" ry="${r * 0.3}" fill="#000" opacity="0.35"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#ball)"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.4}" r="${r * 0.18}" fill="#fff" opacity="0.9"/></g>`;

/** A single pachinko cabinet drawn at (x,y) with width w. */
function cabinet(x, y, w, seed, hue = "#d9472b") {
  const r = rng(seed);
  const h = w * 1.55;
  const cx = x + w / 2;
  const fieldR = w * 0.4;
  const fy = y + h * 0.38;
  let s = `<g>`;
  s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w * 0.06}" fill="#141a2b" stroke="#2c3550" stroke-width="${w * 0.012}"/>`;
  s += `<rect x="${x + w * 0.04}" y="${y + w * 0.04}" width="${w * 0.92}" height="${h * 0.7}" rx="${w * 0.05}" fill="url(#cab${seed})"/>`;
  s += `<defs><radialGradient id="cab${seed}" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="${hue}" stop-opacity="0.55"/><stop offset="1" stop-color="#0d1120"/></radialGradient>
  <radialGradient id="fld${seed}" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#fdf3dc"/><stop offset="0.7" stop-color="#e9d3a6"/><stop offset="1" stop-color="#a8844a"/></radialGradient></defs>`;
  s += `<circle cx="${cx}" cy="${fy}" r="${fieldR * 1.08}" fill="none" stroke="#c9a24a" stroke-width="${w * 0.02}"/>`;
  s += `<circle cx="${cx}" cy="${fy}" r="${fieldR}" fill="url(#fld${seed})"/>`;
  // pins
  const rows = 9;
  for (let i = 0; i < rows; i++) {
    const py = fy - fieldR * 0.8 + (i * fieldR * 1.6) / (rows - 1);
    const cols = 9;
    for (let j = 0; j < cols; j++) {
      const px = cx - fieldR * 0.8 + (j * fieldR * 1.6) / (cols - 1) + (i % 2 ? fieldR * 0.09 : 0);
      if (Math.hypot(px - cx, py - fy) < fieldR * 0.88 && Math.hypot(px - cx, py - fy) > fieldR * 0.22)
        s += `<circle cx="${px}" cy="${py}" r="${w * 0.008}" fill="#7a5a1c"/>`;
    }
  }
  // centre screen
  s += `<rect x="${cx - fieldR * 0.32}" y="${fy - fieldR * 0.24}" width="${fieldR * 0.64}" height="${fieldR * 0.48}" rx="${w * 0.02}" fill="#0b1630" stroke="#c9a24a" stroke-width="${w * 0.008}"/>`;
  const shapes = ["#ff5a3c", "#ffd166", "#4cc9f0"];
  for (let k = 0; k < 3; k++)
    s += `<circle cx="${cx - fieldR * 0.18 + k * fieldR * 0.18}" cy="${fy}" r="${fieldR * 0.07}" fill="${shapes[Math.floor(r() * 3)]}"/>`;
  // balls inside field
  for (let k = 0; k < 6; k++) {
    const a = r() * Math.PI * 2;
    const d = fieldR * (0.3 + r() * 0.55);
    s += ball(cx + Math.cos(a) * d, fy + Math.sin(a) * d, w * 0.018);
  }
  // tray + handle
  s += `<rect x="${x + w * 0.1}" y="${y + h * 0.78}" width="${w * 0.8}" height="${h * 0.1}" rx="${w * 0.05}" fill="#232b42" stroke="#3a4566"/>`;
  for (let k = 0; k < 14; k++) s += ball(x + w * 0.18 + r() * w * 0.6, y + h * 0.82 + r() * h * 0.03, w * 0.022);
  s += `<circle cx="${x + w * 0.82}" cy="${y + h * 0.93}" r="${w * 0.05}" fill="#3a4566" stroke="#c9a24a" stroke-width="${w * 0.008}"/>`;
  // top lights
  for (let k = 0; k < 5; k++)
    s += `<circle cx="${x + w * (0.2 + k * 0.15)}" cy="${y + w * 0.08}" r="${w * 0.018}" fill="${["#ff6b4a", "#ffd166", "#ff6b4a", "#4cc9f0", "#ffd166"][k]}"/>`;
  s += `</g>`;
  return s;
}

function bokeh(W, H, n, seed, colors) {
  const r = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    s += `<circle cx="${r() * W}" cy="${r() * H}" r="${10 + r() * 60}" fill="${colors[i % colors.length]}" opacity="${0.08 + r() * 0.25}" filter="url(#glow)"/>`;
  }
  return s;
}

const svg = (W, H, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>${ballDefs}</defs>${body}</svg>`;

// 1. HERO — a row of cabinets in a dim hall with neon bokeh
function hero() {
  const W = 1800, H = 1100;
  let b = `<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0e1c"/><stop offset="1" stop-color="#1a1030"/></linearGradient>
  <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#20163a"/><stop offset="1" stop-color="#07080f"/></linearGradient></defs>`;
  b += `<rect width="${W}" height="${H}" fill="url(#bg)"/>`;
  b += bokeh(W, H * 0.6, 40, 11, ["#ff5a3c", "#ffd166", "#4cc9f0", "#c77dff"]);
  b += `<rect y="${H * 0.78}" width="${W}" height="${H * 0.22}" fill="url(#floor)"/>`;
  const n = 6, w = 250, gap = 40;
  const startX = (W - (n * w + (n - 1) * gap)) / 2;
  const hues = ["#d9472b", "#2b6bd9", "#d9a62b", "#8b2bd9", "#2bd9a6", "#d92b72"];
  for (let i = 0; i < n; i++) b += cabinet(startX + i * (w + gap), 230, w, 100 + i, hues[i]);
  // reflections
  b += `<g opacity="0.18" transform="translate(0 ${2 * (230 + 250 * 1.55) + 16}) scale(1 -1)" filter="url(#soft)">`;
  for (let i = 0; i < n; i++) b += cabinet(startX + i * (w + gap), 230, w, 100 + i, hues[i]);
  b += `</g>`;
  b += `<rect width="${W}" height="${H}" fill="url(#bg)" opacity="0.15"/>`;
  return svg(W, H, b);
}

// 2. PINS — macro view of the pin field with balls cascading
function pins() {
  const W = 1400, H = 1000;
  const r = rng(7);
  let b = `<defs><radialGradient id="pf" cx="50%" cy="40%" r="80%"><stop offset="0" stop-color="#fbf1d9"/><stop offset="0.6" stop-color="#e7cf9b"/><stop offset="1" stop-color="#7d5d27"/></radialGradient></defs>`;
  b += `<rect width="${W}" height="${H}" fill="url(#pf)"/>`;
  // wood grain lines
  for (let i = 0; i < 60; i++) {
    const y = r() * H;
    b += `<path d="M0 ${y} C ${W * 0.3} ${y + (r() - 0.5) * 40}, ${W * 0.6} ${y + (r() - 0.5) * 40}, ${W} ${y + (r() - 0.5) * 30}" stroke="#b38b4a" stroke-width="${0.5 + r() * 1.5}" fill="none" opacity="0.25"/>`;
  }
  // rails
  b += `<path d="M120 0 C 60 300, 60 700, 260 1000" stroke="#c9a24a" stroke-width="14" fill="none" opacity="0.9"/>`;
  b += `<path d="M1300 0 C 1360 300, 1340 700, 1140 1000" stroke="#c9a24a" stroke-width="14" fill="none" opacity="0.9"/>`;
  const sp = 70;
  for (let y = 60, row = 0; y < H; y += sp * 0.8, row++) {
    for (let x = 160 + (row % 2) * (sp / 2); x < W - 140; x += sp) {
      b += `<ellipse cx="${x + 4}" cy="${y + 6}" rx="8" ry="4" fill="#000" opacity="0.25"/><circle cx="${x}" cy="${y}" r="7" fill="url(#pin)"/>`;
    }
  }
  // falling balls with trails
  for (let i = 0; i < 16; i++) {
    const x = 220 + r() * (W - 440);
    const y = 80 + r() * (H - 160);
    const rr = 20 + r() * 8;
    b += `<path d="M${x - 10} ${y - 140} Q ${x - 30} ${y - 70} ${x} ${y}" stroke="#ffffff" stroke-width="${rr * 1.2}" stroke-linecap="round" fill="none" opacity="0.12" filter="url(#soft)"/>`;
    b += ball(x, y, rr);
  }
  // decorative tulip pockets
  for (const [x, y] of [[480, 760], [920, 640]]) {
    b += `<path d="M${x - 50} ${y} Q ${x} ${y + 70} ${x + 50} ${y} L ${x + 30} ${y - 30} Q ${x} ${y + 10} ${x - 30} ${y - 30} Z" fill="#d9472b" stroke="#7a1d0c" stroke-width="3"/>`;
  }
  b += `<rect width="${W}" height="${H}" fill="#000" opacity="0.06"/>`;
  return svg(W, H, b);
}

// 3. HALL — perspective rows of machines
function hall() {
  const W = 1600, H = 1000;
  const r = rng(21);
  let b = `<defs><linearGradient id="hb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121833"/><stop offset="0.55" stop-color="#25183f"/><stop offset="1" stop-color="#0b0d18"/></linearGradient>
  <linearGradient id="aisle" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2a5c"/><stop offset="1" stop-color="#7a3b2c"/></linearGradient></defs>`;
  b += `<rect width="${W}" height="${H}" fill="url(#hb)"/>`;
  const vx = W / 2, vy = H * 0.42;
  // ceiling lights
  for (let i = 0; i < 9; i++) {
    const t = i / 9;
    const y = vy - (1 - t) * vy * 0.95;
    const wl = 40 + (1 - t) * 500;
    b += `<rect x="${vx - wl / 2}" y="${y}" width="${wl}" height="${4 + (1 - t) * 10}" rx="4" fill="#ffe7b0" opacity="${0.35 + (1 - t) * 0.5}"/>`;
    b += `<rect x="${vx - wl / 2}" y="${y}" width="${wl}" height="${4 + (1 - t) * 10}" fill="#ffd166" opacity="0.4" filter="url(#glow)"/>`;
  }
  // aisle floor
  b += `<path d="M${vx - 20} ${vy} L ${vx + 20} ${vy} L ${W * 0.75} ${H} L ${W * 0.25} ${H} Z" fill="url(#aisle)" opacity="0.8"/>`;
  // rows of cabinets both sides
  for (const side of [-1, 1]) {
    for (let i = 11; i >= 0; i--) {
      const t = i / 12;
      const scale = 1 - t * 0.92;
      const x = vx + side * (W * 0.27 * scale + 30) - (side < 0 ? 210 * scale : 0);
      const y = vy - 300 * scale * 0.55;
      const w = 210 * scale;
      b += `<g opacity="${0.4 + scale * 0.6}">${cabinet(x, y, w, 300 + i + (side > 0 ? 50 : 0), ["#d9472b", "#2b6bd9", "#d9a62b", "#8b2bd9"][i % 4])}</g>`;
    }
  }
  // lanterns
  for (let i = 0; i < 6; i++) {
    const x = 120 + i * 270 + r() * 30, y = 60 + r() * 40;
    b += `<line x1="${x}" y1="0" x2="${x}" y2="${y}" stroke="#555" stroke-width="2"/><ellipse cx="${x}" cy="${y + 30}" rx="24" ry="34" fill="#e0482d"/><ellipse cx="${x}" cy="${y + 30}" rx="40" ry="50" fill="#ff6b4a" opacity="0.35" filter="url(#glow)"/>`;
  }
  b += bokeh(W, H, 18, 5, ["#ffd166", "#ff5a3c", "#4cc9f0"]);
  return svg(W, H, b);
}

// 4. BALLS — a tray overflowing with steel balls
function balls() {
  const W = 1400, H = 1000;
  const r = rng(99);
  let b = `<defs><linearGradient id="tb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1b2238"/><stop offset="1" stop-color="#0a0d18"/></linearGradient>
  <linearGradient id="tray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9a24a"/><stop offset="1" stop-color="#6b4a12"/></linearGradient></defs>`;
  b += `<rect width="${W}" height="${H}" fill="url(#tb)"/>`;
  b += bokeh(W, H, 20, 3, ["#ff5a3c", "#ffd166"]);
  b += `<rect x="80" y="420" width="${W - 160}" height="520" rx="60" fill="url(#tray)"/>`;
  b += `<rect x="110" y="450" width="${W - 220}" height="460" rx="45" fill="#121624"/>`;
  const placed = [];
  for (let i = 0; i < 2600 && placed.length < 420; i++) {
    const rr = 26 + r() * 4;
    const x = 140 + rr + r() * (W - 280 - rr * 2);
    const y = 300 + r() * 600;
    const mound = 470 - 230 * Math.exp(-Math.pow((x - W / 2) / 380, 2));
    if (y < mound || y > 900 - rr) continue;
    if (placed.some((p) => Math.hypot(p[0] - x, p[1] - y) < p[2] + rr - 4)) continue;
    placed.push([x, y, rr]);
  }
  placed.sort((a, b2) => a[1] - b2[1]).forEach(([x, y, rr]) => (b += ball(x, y, rr)));
  // a few balls in the air
  for (let i = 0; i < 6; i++) b += ball(300 + r() * 800, 60 + r() * 160, 26);
  return svg(W, H, b);
}

// 5. LOUNGE — warm tea bar with lanterns and low tables
function lounge() {
  const W = 1600, H = 1000;
  const r = rng(42);
  let b = `<defs><linearGradient id="lw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a14"/><stop offset="1" stop-color="#120b08"/></linearGradient>
  <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9b6a3c"/><stop offset="1" stop-color="#4a2c14"/></linearGradient></defs>`;
  b += `<rect width="${W}" height="${H}" fill="url(#lw)"/>`;
  // shoji wall panels
  for (let i = 0; i < 8; i++) {
    const x = i * 200 + 10;
    b += `<rect x="${x}" y="120" width="180" height="440" fill="#f3e2bf" opacity="0.16"/>`;
    for (let k = 1; k < 4; k++) b += `<line x1="${x + k * 45}" y1="120" x2="${x + k * 45}" y2="560" stroke="#2a1a14" stroke-width="4" opacity="0.5"/>`;
    for (let k = 1; k < 6; k++) b += `<line x1="${x}" y1="${120 + k * 73}" x2="${x + 180}" y2="${120 + k * 73}" stroke="#2a1a14" stroke-width="4" opacity="0.5"/>`;
  }
  b += `<rect x="0" y="560" width="${W}" height="${H - 560}" fill="#1a110c"/>`;
  // bar counter
  b += `<rect x="120" y="600" width="${W - 240}" height="60" rx="10" fill="url(#wood)"/>`;
  b += `<rect x="140" y="660" width="${W - 280}" height="260" fill="#2e1d12"/>`;
  // teapots & cups
  for (let i = 0; i < 6; i++) {
    const x = 240 + i * 220;
    b += `<ellipse cx="${x}" cy="590" rx="34" ry="24" fill="#3c5a4a"/><rect x="${x - 6}" y="556" width="12" height="10" rx="3" fill="#2b4436"/><path d="M${x + 30} 585 q 26 -6 30 -22" stroke="#3c5a4a" stroke-width="7" fill="none"/>`;
    b += `<rect x="${x + 70}" y="578" width="26" height="22" rx="6" fill="#efe3c8"/>`;
    b += `<path d="M${x} 540 q -10 -30 5 -50 q 10 -20 -5 -40" stroke="#ffffff" stroke-width="4" fill="none" opacity="0.15" filter="url(#blur2)"/>`;
  }
  // stools
  for (let i = 0; i < 7; i++) {
    const x = 220 + i * 195;
    b += `<rect x="${x - 4}" y="760" width="8" height="160" fill="#0d0805"/><ellipse cx="${x}" cy="760" rx="50" ry="14" fill="#7a2c1c"/>`;
  }
  // lanterns
  for (let i = 0; i < 7; i++) {
    const x = 140 + i * 220 + r() * 20, y = 40 + r() * 30;
    b += `<ellipse cx="${x}" cy="${y + 40}" rx="70" ry="80" fill="#ffb24a" opacity="0.3" filter="url(#glow)"/><line x1="${x}" y1="0" x2="${x}" y2="${y}" stroke="#000" stroke-width="2"/><ellipse cx="${x}" cy="${y + 40}" rx="30" ry="42" fill="#f08a3a"/><rect x="${x - 18}" y="${y - 4}" width="36" height="8" fill="#1a110c"/><rect x="${x - 18}" y="${y + 78}" width="36" height="8" fill="#1a110c"/>`;
  }
  b += bokeh(W, 560, 14, 8, ["#ffb24a", "#ff6b4a"]);
  return svg(W, H, b);
}

// 6. GROUP — tables with game cards / scoreboard for events
function group() {
  const W = 1600, H = 1000;
  const r = rng(77);
  let b = `<defs><linearGradient id="gb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#101736"/><stop offset="1" stop-color="#2a0f2a"/></linearGradient></defs>`;
  b += `<rect width="${W}" height="${H}" fill="url(#gb)"/>`;
  b += bokeh(W, H, 30, 13, ["#c77dff", "#4cc9f0", "#ffd166"]);
  // scoreboard
  b += `<rect x="420" y="60" width="760" height="300" rx="20" fill="#0a0f22" stroke="#4cc9f0" stroke-width="4"/>`;
  b += `<rect x="420" y="60" width="760" height="300" rx="20" fill="#4cc9f0" opacity="0.15" filter="url(#glow)"/>`;
  const bars = [0.9, 0.72, 0.6, 0.45];
  bars.forEach((v, i) => {
    const y = 100 + i * 62;
    b += `<circle cx="480" cy="${y + 20}" r="18" fill="${["#ffd166", "#c9d1e0", "#d98b4a", "#4cc9f0"][i]}"/>`;
    b += `<rect x="520" y="${y + 6}" width="${600 * v}" height="28" rx="14" fill="${["#ff5a3c", "#c77dff", "#4cc9f0", "#2bd9a6"][i]}"/>`;
  });
  // three cabinets
  for (let i = 0; i < 3; i++) b += cabinet(360 + i * 330, 420, 220, 500 + i, ["#8b2bd9", "#d9472b", "#2b6bd9"][i]);
  // confetti
  for (let i = 0; i < 90; i++) {
    const x = r() * W, y = r() * H * 0.6;
    b += `<rect x="${x}" y="${y}" width="${6 + r() * 8}" height="${3 + r() * 4}" fill="${["#ffd166", "#ff5a3c", "#4cc9f0", "#c77dff"][i % 4]}" transform="rotate(${r() * 180} ${x} ${y})" opacity="0.8"/>`;
  }
  return svg(W, H, b);
}

// 7. ICON — a steel ball over a gold pin ring (favicon, not a logo)
function icon(size) {
  const s = size;
  let b = `<rect width="${s}" height="${s}" rx="${s * 0.22}" fill="#141a2b"/>`;
  b += `<circle cx="${s / 2}" cy="${s / 2}" r="${s * 0.38}" fill="none" stroke="#c9a24a" stroke-width="${s * 0.05}"/>`;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    b += `<circle cx="${s / 2 + Math.cos(a) * s * 0.27}" cy="${s / 2 + Math.sin(a) * s * 0.27}" r="${s * 0.035}" fill="#e0482d"/>`;
  }
  b += `<circle cx="${s / 2}" cy="${s / 2}" r="${s * 0.17}" fill="url(#ball)"/><circle cx="${s / 2 - s * 0.06}" cy="${s / 2 - s * 0.07}" r="${s * 0.035}" fill="#fff"/>`;
  return svg(s, s, b);
}

// 8. OG image
function og() {
  const W = 1200, H = 630;
  let b = `<rect width="${W}" height="${H}" fill="#0d1120"/>`;
  b += bokeh(W, H, 18, 4, ["#ff5a3c", "#ffd166", "#4cc9f0"]);
  b += cabinet(860, 90, 260, 900, "#d9472b");
  b += `<text x="70" y="250" font-family="DejaVu Sans, sans-serif" font-size="64" font-weight="700" fill="#fdf3dc">Pachinko</text>`;
  b += `<text x="70" y="325" font-family="DejaVu Sans, sans-serif" font-size="44" fill="#fdf3dc">jako czysta rozrywka</text>`;
  b += `<text x="70" y="400" font-family="DejaVu Sans, sans-serif" font-size="28" fill="#ffd166">Stała cena za czas gry · bez stawek · bez wygranych</text>`;
  return svg(W, H, b);
}

function ico(pngs) {
  // ICO container with embedded PNG images
  const header = Buffer.alloc(6 + 16 * pngs.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  let offset = header.length;
  pngs.forEach(({ size, buf }, i) => {
    const o = 6 + i * 16;
    header.writeUInt8(size >= 256 ? 0 : size, o);
    header.writeUInt8(size >= 256 ? 0 : size, o + 1);
    header.writeUInt8(0, o + 2);
    header.writeUInt8(0, o + 3);
    header.writeUInt16LE(1, o + 4);
    header.writeUInt16LE(32, o + 6);
    header.writeUInt32LE(buf.length, o + 8);
    header.writeUInt32LE(offset, o + 12);
    offset += buf.length;
  });
  return Buffer.concat([header, ...pngs.map((p) => p.buf)]);
}

await mkdir(out, { recursive: true });
const scenes = { hero, pins, hall, balls, lounge, group };
for (const [name, fn] of Object.entries(scenes)) {
  await sharp(Buffer.from(fn())).webp({ quality: 82 }).toFile(path.join(out, `${name}.webp`));
  console.log("img", name);
}
await sharp(Buffer.from(og())).png().toFile(path.join(appDir, "opengraph-image.png"));
await sharp(Buffer.from(icon(512))).png().toFile(path.join(appDir, "icon.png"));
await sharp(Buffer.from(icon(180))).png().toFile(path.join(appDir, "apple-icon.png"));
await sharp(Buffer.from(icon(192))).png().toFile(path.join(root, "public", "icon-192.png"));
await sharp(Buffer.from(icon(512))).png().toFile(path.join(root, "public", "icon-512.png"));
const icoPngs = [];
for (const size of [16, 32, 48]) icoPngs.push({ size, buf: await sharp(Buffer.from(icon(size * 4))).resize(size, size).png().toBuffer() });
await writeFile(path.join(appDir, "favicon.ico"), ico(icoPngs));
console.log("icons done");
