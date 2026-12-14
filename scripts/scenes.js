// Studio renderer for the catalogue artwork. Run: python3 scripts/render.py
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const SIZE = 900;
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setSize(SIZE, SIZE);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 1.0;
document.body.appendChild(renderer.domElement);
const env = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;

let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const M = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.55, clearcoat: 0.15, envMapIntensity: 0.4, ...o });
const gloss = (c) => M(c, { roughness: 0.22, clearcoat: 0.8 });
function mesh(g, m, p = [0, 0, 0], r = [0, 0, 0], s = 1) {
  const x = new THREE.Mesh(g, typeof m === 'string' ? M(m) : m);
  x.position.set(...p); x.rotation.set(...r);
  Array.isArray(s) ? x.scale.set(...s) : x.scale.setScalar(s);
  x.castShadow = x.receiveShadow = true; return x;
}
const G = (...c) => { const g = new THREE.Group(); g.add(...c.flat(Infinity)); return g; };
const cyl = (rt, rb, h, s = 64) => new THREE.CylinderGeometry(rt, rb, h, s);
const sph = (r) => new THREE.SphereGeometry(r, 40, 28);
const tor = (r, t) => new THREE.TorusGeometry(r, t, 20, 80);
const box = (w, h, d, r = 0.08) => new RoundedBoxGeometry(w, h, d, 5, Math.min(r, w / 2.1, h / 2.1, d / 2.1));
const ring = (n, r, f) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return f(Math.cos(a) * r, Math.sin(a) * r, i, a); });
const SPR = ['#f2698f', '#ffd35c', '#7fd0c0', '#ffffff', '#9a86e8'];
const sprinkles = (n, r, y) => Array.from({ length: n }, () => {
  const a = rnd() * 7, d = Math.sqrt(rnd()) * r;
  return mesh(new THREE.CapsuleGeometry(0.018, 0.08, 4, 8), SPR[Math.floor(rnd() * 5)], [Math.cos(a) * d, y, Math.sin(a) * d], [Math.PI / 2, 0, rnd() * 7]);
});
const cherry = (p, s = 1) => { const g = G(mesh(sph(0.15), gloss('#c4163c')), mesh(cyl(0.012, 0.012, 0.28, 8), '#5b7a32', [0.05, 0.22, 0], [0, 0, -0.4])); g.position.set(...p); g.scale.setScalar(s); return g; };
const berry = (p, s = 1) => { const g = G(mesh(new THREE.ConeGeometry(0.17, 0.3, 32), gloss('#e0314b'), [0, 0, 0], [Math.PI, 0, 0]), mesh(sph(0.17), gloss('#e0314b'), [0, 0.13, 0], [0, 0, 0], [1, 0.6, 1]), ring(6, 0.07, (x, z, i, a) => mesh(sph(0.06), '#5e9440', [x, 0.24, z], [0, -a, 0], [1.5, 0.25, 0.6]))); g.position.set(...p); g.scale.setScalar(s); return g; };
function dollop(p, color, s = 1) {
  const g = G([0, 1, 2, 3].map((i) => mesh(tor(0.14 - i * 0.034, 0.065 - i * 0.012), color, [0, i * 0.075, 0], [Math.PI / 2, 0, 0])), mesh(new THREE.ConeGeometry(0.05, 0.12, 20), color, [0, 0.33, 0]));
  g.position.set(...p); g.scale.setScalar(s); return g;
}
const candle = (p, c) => { const g = G(mesh(cyl(0.035, 0.035, 0.5, 16), c, [0, 0.25, 0]), mesh(tor(0.036, 0.008), '#ffffff', [0, 0.18, 0], [1.9, 0, 0]), mesh(tor(0.036, 0.008), '#ffffff', [0, 0.35, 0], [1.9, 0, 0]), mesh(sph(0.055), new THREE.MeshBasicMaterial({ color: '#ffb22e' }), [0, 0.6, 0], [0, 0, 0], [1, 1.8, 1])); g.position.set(...p); return g; };
const stand = (y = 0) => G(mesh(cyl(1.55, 1.55, 0.09), gloss('#fff6ea'), [0, y + 0.42, 0]), mesh(cyl(0.18, 0.32, 0.36), gloss('#fff6ea'), [0, y + 0.2, 0]), mesh(cyl(0.7, 0.75, 0.07), gloss('#fff6ea'), [0, y + 0.035, 0]), mesh(tor(1.54, 0.025), M('#d9a94e', { metalness: 0.8, roughness: 0.25 }), [0, y + 0.45, 0], [Math.PI / 2, 0, 0]));
function drip(r, y, color) {
  return G(mesh(cyl(r + 0.015, r + 0.015, 0.1), gloss(color), [0, y, 0]), ring(26, r - 0.01, (x, z) => { const l = 0.08 + rnd() * 0.34; return mesh(new THREE.CapsuleGeometry(0.058, l, 6, 14), gloss(color), [x, y - l / 2, z]); }));
}
function cake({ body, cream, dripC, top, tiers = 1, layer }) {
  const out = [stand()]; let y = 0.47;
  const t = tiers === 2 ? [[1.15, 0.85], [0.75, 0.7]] : [[1.2, 1.05]];
  t.forEach(([r, h]) => {
    out.push(mesh(cyl(r, r, h), M(body, { roughness: 0.75 }), [0, y + h / 2, 0]));
    if (layer) [0.33, 0.66].forEach((f) => out.push(mesh(cyl(r + 0.006, r + 0.006, 0.07), layer, [0, y + h * f, 0])));
    out.push(ring(Math.round(r * 30), r, (x, z) => mesh(sph(0.075), cream, [x, y + 0.03, z])));
    y += h; if (dripC) out.push(drip(r, y - 0.02, dripC)); else out.push(mesh(cyl(r + 0.01, r + 0.01, 0.07), cream, [0, y, 0]));
  });
  const r = t[t.length - 1][0]; y += 0.07;
  out.push(ring(10, r * 0.78, (x, z, i) => dollop([x, y, z], cream, 0.9)));
  if (top === 'berry') out.push(ring(10, r * 0.78, (x, z) => berry([x, y + 0.33, z], 0.75)), berry([0, y + 0.18, 0], 1.3));
  if (top === 'choco') out.push(ring(10, r * 0.78, (x, z, i) => mesh(sph(0.12), gloss(i % 2 ? '#3b1d12' : '#c99342'), [x, y + 0.36, z])), [-0.2, 0.05, 0.25].map((x, i) => mesh(box(0.34, 0.5, 0.06, 0.02), gloss('#4a2516'), [x, y + 0.27, i * 0.12 - 0.15], [-0.25, i * 0.7, (i - 1) * 0.25])));
  if (top === 'crunch') out.push(Array.from({ length: 110 }, () => { const a = rnd() * 7, d = Math.sqrt(rnd()) * r * 0.65; return mesh(new THREE.IcosahedronGeometry(0.045 + rnd() * 0.05), gloss('#d28a2c'), [Math.cos(a) * d, y + rnd() * 0.12, Math.sin(a) * d], [rnd() * 3, rnd() * 3, 0]); }), candle([0, y, 0], '#f2698f'));
  if (top === 'mango') out.push(Array.from({ length: 34 }, () => { const a = rnd() * 7, d = Math.sqrt(rnd()) * r * 0.55; return mesh(box(0.18, 0.15, 0.18, 0.04), gloss('#ffae17'), [Math.cos(a) * d, y + 0.05 + rnd() * 0.14, Math.sin(a) * d], [rnd(), rnd() * 3, rnd()]); }), ring(5, 0.2, (x, z, i, a) => mesh(sph(0.15), '#5e9440', [x, y + 0.3, z], [0, -a, 0.3], [1.4, 0.15, 0.55])));
  if (top === 'rose') out.push([[0, 0, 1.4], [-0.35, 0.2, 1], [0.32, 0.24, 0.9]].map(([x, z, s]) => G([0, 1, 2, 3].map((i) => mesh(tor(0.2 - i * 0.045, 0.05), i % 2 ? '#e24a6d' : '#c9294f', [x, y + 0.08 + i * 0.045 * s, z], [Math.PI / 2 + rnd() * 0.2, rnd() * 0.2, 0], s)))), ring(10, r * 0.78, (x, z) => mesh(sph(0.07), M('#f4d9a0', { metalness: 0.5 }), [x, y + 0.34, z])));
  if (top === 'candles') out.push(ring(7, r * 0.45, (x, z, i) => candle([x, y, z], SPR[i % 3])), sprinkles(120, r * 0.7, y));
  return G(out);
}
function wrapper(color) {
  const g = new THREE.CylinderGeometry(0.55, 0.4, 0.62, 160, 1);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), a = Math.atan2(z, x), r = Math.hypot(x, z); if (r > 0.1) { const k = 1 + 0.055 * Math.cos(a * 28); p.setX(i, x * k); p.setZ(i, z * k); } }
  g.computeVertexNormals(); return mesh(g, M(color, { flatShading: false }), [0, 0.31, 0]);
}
function cupcake(p, wrap, frost, s = 1) {
  const g = G(wrapper(wrap), mesh(sph(0.57), '#d99a52', [0, 0.6, 0], [0, 0, 0], [1, 0.42, 1]), [[0.42, 0.18, 0.74], [0.31, 0.16, 0.93], [0.19, 0.14, 1.1]].map(([r, t, y]) => mesh(tor(r, t), frost, [0, y, 0], [Math.PI / 2 + 0.06, 0, 0])), mesh(new THREE.ConeGeometry(0.17, 0.34, 32), frost, [0, 1.3, 0]), cherry([0, 1.5, 0]), Array.from({ length: 28 }, () => { const a = rnd() * 7, t = rnd(), r = 0.57 - t * 0.35; return mesh(new THREE.CapsuleGeometry(0.014, 0.06, 4, 8), SPR[Math.floor(rnd() * 5)], [Math.cos(a) * r, 0.83 + t * 0.36, Math.sin(a) * r], [rnd() * 3, rnd() * 3, 0]); }));
  g.position.set(...p); g.scale.setScalar(s); return g;
}
function slice(body, layer, top, fruit) {
  const wedge = (r, h, m, y) => mesh(new THREE.CylinderGeometry(r, r, h, 40, 1, false, -0.42, 0.84), m, [0, y, 0]);
  const side = (m, y, h) => [-0.42, 0.42].map((a) => mesh(new THREE.PlaneGeometry(2, h), m, [Math.sin(a), y, Math.cos(a)], [0, a + (a < 0 ? -Math.PI / 2 : Math.PI / 2), 0]));
  const parts = []; let y = 0.12;
  [[body, 0.3], [layer, 0.12], [body, 0.3], [layer, 0.12], [body, 0.3], [top, 0.14]].forEach(([c, h]) => { const m = M(c, { side: THREE.DoubleSide }); parts.push(wedge(2, h, m, y + h / 2), side(m, y + h / 2, h)); y += h; });
  parts.push(dollop([0, y, 1.5], '#fff3e4', 1.2), fruit === 'cherry' ? cherry([0, y + 0.52, 1.5], 1.1) : mesh(box(0.32, 0.2, 0.28), gloss('#ffc72c'), [0, y + 0.45, 1.5], [0.2, 0.5, 0.1]), dollop([0, y, 0.85], '#fff3e4', 0.7));
  const g = G(parts); g.position.z = -1.1; const w = G(g); w.rotation.y = -0.75;
  return G(mesh(cyl(1.5, 1.4, 0.1), gloss('#fff6ea'), [0, 0.05, 0]), w);
}
function label(lines, bg, fg, w = 512, h = 512) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  x.fillStyle = bg; x.fillRect(0, 0, w, h); x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle';
  lines.forEach(([t, y, s]) => { x.font = `700 ${s}px Georgia, serif`; x.fillText(t, w / 2, y * h); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const plate = (w, h, lines, bg, fg, p, r = [0, 0, 0]) => mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: label(lines, bg, fg, 512, Math.round(512 * h / w)), roughness: 0.6 }), p, r);
function pouch(color, name, sub, grain) {
  const g = new THREE.BoxGeometry(1.7, 2.3, 0.7, 30, 40, 10); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 1.15, x = p.getX(i) / 0.85; const k = Math.max(0.06, (1 - Math.pow(Math.abs(y), 4)) * (1 - 0.45 * x * x * x * x)); p.setZ(i, p.getZ(i) * k); }
  g.computeVertexNormals();
  const bag = G(mesh(g, M(color, { roughness: 0.35, metalness: 0.15 }), [0, 1.16, 0]), plate(1.15, 0.95, [['Jindel Bakers', 0.18, 38], [name, 0.52, 70], [sub, 0.8, 38]], '#fff6e6', '#4a2516', [0, 1.2, 0.362]));
  bag.position.set(-0.35, 0, -0.25); bag.rotation.y = 0.18;
  const bits = Array.from({ length: 330 }, () => { const a = rnd() * 7, t = rnd(), d = Math.sqrt(rnd()) * 0.6 * (1 - t * 0.5); const c = grain[Math.floor(rnd() * grain.length)]; const geo = c === grain[0] ? new THREE.CapsuleGeometry(0.018, 0.17, 3, 6) : new THREE.IcosahedronGeometry(0.055, 0); return mesh(geo, c, [Math.cos(a) * d, 0.38 + t * 0.32, Math.sin(a) * d], [rnd() * 6, rnd() * 6, rnd() * 6]); });
  const bowl = G(mesh(new THREE.LatheGeometry([[0, 0], [0.45, 0], [0.7, 0.2], [0.78, 0.46], [0.72, 0.46], [0.62, 0.24], [0, 0.16]].map(([a, b]) => new THREE.Vector2(a, b)), 64), M('#fff6ea', { side: THREE.DoubleSide, roughness: 0.2 })), bits);
  bowl.position.set(0.75, 0, 0.75);
  return G(bag, bowl);
}
function cookie(p, c, chips, r = [0, 0, 0]) {
  const g = G(mesh(cyl(0.7, 0.72, 0.2), M(c, { roughness: 0.85 })), mesh(tor(0.7, 0.095), M(c, { roughness: 0.85 }), [0, 0, 0], [Math.PI / 2, 0, 0]), Array.from({ length: 16 }, () => { const a = rnd() * 7, d = Math.sqrt(rnd()) * 0.58; return mesh(new THREE.DodecahedronGeometry(chips === '#6b4a22' ? 0.03 : 0.075), chips, [Math.cos(a) * d, 0.1, Math.sin(a) * d], [rnd() * 3, rnd() * 3, 0], [1.2, 0.6, 1]); }));
  g.position.set(...p); g.rotation.set(...r); return g;
}
const cookies = (c, chips) => G(mesh(cyl(1.5, 1.4, 0.1), gloss('#f9c9d5'), [0, 0.05, 0]), [0, 1, 2, 3].map((i) => cookie([-0.35 + rnd() * 0.12, 0.22 + i * 0.25, -0.2 + rnd() * 0.1], c, chips, [0, rnd() * 3, 0])), cookie([0.65, 0.58, 0.45], c, chips, [1.15, 0, -0.35]));
function choco() {
  const dark = gloss('#47220f');
  const bar = G(mesh(box(1.5, 0.2, 2.2, 0.04), dark), [-1, 0, 1].flatMap((i) => [-0.5, 0.5].map((x) => mesh(box(0.62, 0.14, 0.62, 0.05), dark, [x * 1.35 / 1, 0.14, i * 0.7]))), mesh(box(1.58, 0.34, 1.15, 0.03), M('#f4a9bc', { roughness: 0.35 }), [0, 0.04, 0.6]), plate(1.35, 0.9, [['Jindel Bakers', 0.25, 40], ['Dark 70%', 0.55, 86], ['small batch', 0.82, 38]], '#fff1d6', '#4a2516', [0, 0.216, 0.6], [-Math.PI / 2, 0, 0]));
  bar.position.set(-0.2, 1.1, 0); bar.rotation.set(1.15, 0, 0.2);
  return G(bar, [[0.95, 0.9], [1.15, 0.3]].map(([x, z]) => mesh(box(0.55, 0.26, 0.55, 0.07), dark, [x, 0.13, z], [0, rnd() * 2, 0])));
}
function truffles() {
  const pos = [-0.78, 0, 0.78].flatMap((x) => [-0.52, 0.28].map((z) => [x, z + 0.12]));
  return G(mesh(box(2.7, 0.45, 1.9), '#ef9db3', [0, 0.23, 0]), mesh(box(2.5, 0.05, 1.7, 0.02), '#4a2516', [0, 0.47, 0]), pos.map(([x, z], i) => G(mesh(cyl(0.34, 0.27, 0.14, 32), M('#d8a94a', { metalness: 0.75, roughness: 0.35 }), [x, 0.55, z]), mesh(sph(0.29), gloss(['#4a2113', '#8a4a24', '#f3e0c0'][i % 3]), [x, 0.74, z]), mesh(tor(0.18, 0.022), gloss(i % 3 === 2 ? '#8a4a24' : '#f6d9a8'), [x, 0.97, z], [1.45, 0.2, 0]))), mesh(box(2.75, 0.14, 1.95), '#ef9db3', [0, 1.15, -1.35], [1.25, 0, 0]));
}
const glass = () => new THREE.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: 0.2, roughness: 0.05, clearcoat: 1, depthWrite: false });
function wrapped(p, c, r) { const g = G(mesh(sph(0.2), gloss(c), [0, 0, 0], [0, 0, 0], [1.35, 1, 1]), [-1, 1].map((s) => mesh(new THREE.ConeGeometry(0.15, 0.22, 7), gloss(c), [s * 0.36, 0, 0], [0, 0, s * Math.PI / 2]))); g.position.set(...p); g.rotation.set(...r); return g; }
function jar(kind) {
  const cols = kind === 'toffee' ? ['#e9a02f', '#d94f6a', '#b6692d', '#f4c84a'] : ['#ff5d7a', '#ffb52e', '#78c850', '#8d76e8', '#ff8c42'];
  const items = Array.from({ length: kind === 'toffee' ? 55 : 120 }, (_, i) => { const a = rnd() * 7, d = Math.sqrt(rnd()) * 0.65, y = 0.22 + (i / (kind === 'toffee' ? 55 : 120)) * 1.35; const p = [Math.cos(a) * d, y, Math.sin(a) * d]; return kind === 'toffee' ? wrapped(p, cols[i % 4], [rnd(), rnd() * 6, rnd()]) : mesh(new THREE.CapsuleGeometry(0.12, 0.08, 6, 12), M(cols[i % 5], { roughness: 0.18, clearcoat: 1 }), p, [rnd() * 6, rnd() * 6, rnd() * 6]); });
  const j = mesh(cyl(0.92, 0.92, 1.9), glass(), [0, 0.97, 0]); j.castShadow = false;
  const loose = kind === 'toffee' ? [wrapped([1.2, 0.2, 0.7], '#d94f6a', [0, 0.5, 0]), wrapped([-1.15, 0.2, 0.85], '#e9a02f', [0, -0.4, 0])] : [0, 1, 2, 3].map((i) => mesh(new THREE.CapsuleGeometry(0.12, 0.08, 6, 12), gloss(cols[i]), [0.9 + rnd() * 0.5, 0.14, 0.4 + i * 0.2], [1.5, 0, rnd() * 3]));
  return G(items, j, mesh(cyl(0.75, 0.75, 0.26), gloss('#f08ba5'), [0, 2.05, 0]), mesh(tor(0.93, 0.035), glass(), [0, 1.92, 0], [Math.PI / 2, 0, 0]), loose);
}
function lollipops() {
  return G([[-0.85, 1.5, 0.35, '#ff6f91'], [0.05, 2.0, 0, '#ffb52e'], [0.9, 1.45, -0.35, '#8d76e8']].map(([x, y, tilt, c]) => {
    const pts = Array.from({ length: 220 }, (_, i) => { const t = i / 219, a = t * Math.PI * 9; return new THREE.Vector3(Math.cos(a) * t * 0.5, Math.sin(a) * t * 0.5, 0.15); });
    const g = G(mesh(cyl(0.04, 0.04, y, 12), '#ffffff', [0, -y / 2, 0]), mesh(cyl(0.55, 0.55, 0.2), gloss(c), [0, 0, 0], [Math.PI / 2, 0, 0]), mesh(tor(0.55, 0.1), gloss(c)), mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 400, 0.05, 10), gloss('#fff6ea')));
    g.position.set(x * 1.1, y, 0); g.rotation.z = tilt; return g;
  }), mesh(cyl(0.55, 0.45, 0.4), '#f9c9d5', [0, 0.2, 0]));
}
function candles() {
  const tube = (pts, c) => { const curve = new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'catmullrom', 0.35); return G(mesh(new THREE.TubeGeometry(curve, 120, 0.17, 20), gloss(c)), [pts[0], pts[pts.length - 1]].map(([x, y]) => mesh(sph(0.17), gloss(c), [x, y, 0]))); };
  const two = tube([[-0.45, 1.5], [-0.15, 1.9], [0.35, 1.75], [0.35, 1.35], [-0.45, 0.35], [0.45, 0.35]], '#f2698f'); two.position.x = -0.75;
  const five = tube([[0.4, 1.85], [-0.35, 1.85], [-0.38, 1.2], [0.2, 1.28], [0.45, 0.8], [0.15, 0.35], [-0.4, 0.45]], '#ffc83d'); five.position.x = 0.75;
  const flame = (x) => mesh(sph(0.11), new THREE.MeshBasicMaterial({ color: '#ffab2e' }), [x, 2.45, 0], [0, 0, 0], [1, 1.8, 1]);
  return G(two, five, flame(-0.9), flame(0.9), [-0.9, 0.9].map((x) => mesh(cyl(0.018, 0.018, 0.35, 8), '#4a2516', [x, 2.18, 0])), mesh(box(2.8, 0.2, 1, 0.08), '#fff6ea', [0, 0.1, 0]), sprinkles(70, 0.5, 0.22));
}
function sparklers() { return G(Array.from({ length: 9 }, (_, i) => { const x = (i - 4) * 0.2; const g = G(mesh(cyl(0.065, 0.065, 1.7, 20), gloss(SPR[i % 3 === 2 ? 4 : i % 3]), [0, 0.85, 0]), [0.35, 0.75, 1.15].map((y) => mesh(tor(0.067, 0.014), M('#e8bd5a', { metalness: 0.8, roughness: 0.3 }), [0, y, 0], [1.8, 0, 0])), mesh(sph(0.08), new THREE.MeshBasicMaterial({ color: '#ffab2e' }), [0, 1.92, 0], [0, 0, 0], [1, 1.8, 1])); g.position.set(x * 1.4, 0.3, Math.cos(i) * 0.15); g.rotation.z = -x * 0.22; return g; }), mesh(box(2.8, 0.55, 0.8), '#f6b3c4', [0, 0.28, 0]), plate(1.5, 0.35, [['SPARKLE CANDLES', 0.5, 42]], '#fff6e6', '#4a2516', [0, 0.28, 0.405])); }
function hats() { return G([[-0.85, '#f58ca8', 1, 0.1, 0.12], [0.85, '#8fd3c4', 0.95, -0.1, -0.1], [0.05, '#ffd35c', 1.2, 0.75, 0]].map(([x, c, s, z, tz]) => { const g = G(mesh(new THREE.ConeGeometry(0.65, 1.7, 64), c, [0, 0.85, 0]), mesh(sph(0.18), '#fff6ea', [0, 1.75, 0]), ring(26, 0.65, (a, b) => mesh(sph(0.07), '#fff6ea', [a, 0.04, b])), [[0.45, 0.5], [0.8, 0.36], [1.15, 0.22]].map(([y, r]) => ring(7, r, (a, b) => mesh(sph(0.055), gloss('#ffffff'), [a, y, b])))); g.position.set(x, 0, z); g.scale.setScalar(s); g.rotation.z = tz; return g; })); }
function crown() { const gold = M('#f0bf4c', { metalness: 0.85, roughness: 0.25 }); return G(mesh(cyl(1, 1, 0.55), gold, [0, 0.95, 0]), ring(8, 0.98, (x, z) => G(mesh(new THREE.ConeGeometry(0.27, 0.75, 32), gold, [x, 1.55, z]), mesh(sph(0.11), gloss('#ffffff'), [x, 1.98, z]))), ring(8, 1.02, (x, z, i) => mesh(sph(0.13), gloss(i % 2 ? '#e0315f' : '#45b8a5'), [x, 0.95, z])), [0.68, 1.22].map((y) => mesh(tor(1.01, 0.05), gold, [0, y, 0], [Math.PI / 2, 0, 0])), mesh(box(2.8, 0.55, 2.4, 0.26), '#f6b3c4', [0, 0.38, 0])); }
function balloons() { return G([[-0.8, 2.3, 0, '#f27a9c'], [0.75, 2.45, -0.2, '#ffd058'], [0, 3.05, -0.4, '#f8b8c8'], [-0.2, 1.9, 0.55, '#fff0d8'], [0.65, 1.65, 0.45, '#a995ee']].map(([x, y, z, c]) => { const line = new THREE.CatmullRomCurve3([new THREE.Vector3(x, y - 0.65, z), new THREE.Vector3(x * 0.6 + 0.08, y * 0.5, z * 0.5), new THREE.Vector3(0, 0.45, 0)]); return G(mesh(sph(0.55), M(c, { roughness: 0.15, clearcoat: 1, metalness: 0.1 }), [x, y, z], [0, 0, -x * 0.2], [1, 1.2, 1]), mesh(new THREE.ConeGeometry(0.09, 0.13, 16), c, [x, y - 0.69, z]), mesh(new THREE.TubeGeometry(line, 40, 0.01, 6), '#a77b52')); }), mesh(box(0.65, 0.5, 0.65), gloss('#ef9db3'), [0, 0.25, 0]), mesh(box(0.12, 0.52, 0.67, 0.02), '#ffd35c', [0, 0.25, 0])); }
function bunting() { const strand = (y, word, cols, z) => G(mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(-1.9, y + 0.3, z), new THREE.Vector3(0, y - 0.45, z), new THREE.Vector3(1.9, y + 0.3, z)), 60, 0.018, 8), '#a77b52'), word.split('').map((ch, i) => { const t = (i + 0.5) / word.length, x = -1.9 + t * 3.8, yy = y + 0.3 - 1.5 * t * (1 - t); const s = new THREE.Shape(); const w = 1.65 / word.length * 1; s.moveTo(-w, 0); s.lineTo(w, 0); s.lineTo(w, -0.45); s.lineTo(0, -0.72); s.lineTo(-w, -0.45); const f = mesh(new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: false }), cols[i % cols.length], [x, yy, z]); const l = mesh(new THREE.PlaneGeometry(w * 1.5, w * 1.5), new THREE.MeshStandardMaterial({ map: label([[ch, 0.54, 380]], cols[i % cols.length], '#4a2516') }), [x, yy - 0.25, z + 0.05]); return G(f, l); })); return G(strand(2.35, 'HAPPY', ['#f6a4b9', '#ffd966', '#fff0d8'], 0), strand(1.25, 'BIRTHDAY', ['#a8ddd1', '#f6a4b9', '#ffd966'], 0.1), [[-1.2, 0.35], [0.1, 0.28], [1.25, 0.4]].map(([x, r], i) => mesh(sph(r), gloss(['#f27a9c', '#ffd058', '#a995ee'][i]), [x, r, 0.4]))); }
function poppers() { return G([[-0.7, 0.5, '#f27a9c'], [0.7, -0.5, '#ffd058']].map(([x, t, c]) => { const g = G(mesh(cyl(0.34, 0.2, 1.4), gloss(c), [0, 0.7, 0]), [0.25, 0.65, 1.05].map((y) => mesh(tor(0.21 + y * 0.1, 0.035), '#fff6ea', [0, y, 0], [Math.PI / 2, 0, 0]))); g.position.set(x, 0.1, 0); g.rotation.z = t; return g; }), Array.from({ length: 150 }, () => mesh(box(0.12, 0.012, 0.07, 0.003), gloss(SPR[Math.floor(rnd() * 5)]), [(rnd() - 0.5) * 3.4, 1.3 + rnd() * 1.6, (rnd() - 0.5) * 1], [rnd() * 6, rnd() * 6, rnd() * 6])), sprinkles(80, 1.5, 0.03)); }
function tableware() { return G([0, 1, 2, 3, 4].map((i) => G(mesh(cyl(1.15, 0.95, 0.07), gloss(i % 2 ? '#fff6ea' : '#f6a4b9'), [-0.35, 0.05 + i * 0.09, 0]), mesh(tor(1.13, 0.025), M('#e8bd5a', { metalness: 0.8 }), [-0.35, 0.09 + i * 0.09, 0], [Math.PI / 2, 0, 0]))), [[0.95, 0.5, '#8fd3c4'], [1.35, -0.45, '#ffd058']].map(([x, z, c]) => G(mesh(cyl(0.42, 0.3, 1.05), c, [x, 0.53, z]), mesh(tor(0.42, 0.035), '#ffffff', [x, 1.05, z], [Math.PI / 2, 0, 0]), ring(10, 0.365, (a, b) => mesh(sph(0.05), '#ffffff', [x + a, 0.55, z + b])), mesh(cyl(0.035, 0.035, 0.9, 10), gloss('#f27a9c'), [x + 0.15, 1.35, z], [0, 0, -0.3]))), cupcake([-0.35, 0.45, 0], '#ffd35c', '#fff0e2', 0.6)); }
function gift(p, w, h, c, rb) { const g = G(mesh(box(w, h, w), c, [0, h / 2, 0]), mesh(box(w * 1.08, h * 0.22, w * 1.08), c, [0, h, 0]), mesh(box(w * 0.16, h * 1.13, w * 1.1, 0.01), gloss(rb), [0, h * 0.56, 0]), mesh(box(w * 1.1, h * 1.13, w * 0.16, 0.01), gloss(rb), [0, h * 0.56, 0]), [-1, 1].map((s) => mesh(tor(w * 0.15, w * 0.045), gloss(rb), [s * w * 0.14, h * 1.18 + 0.05, 0], [0.4, 0, s * 0.8]))); g.position.set(...p); g.rotation.y = 0.3; return g; }
function combo(k) {
  const mini = (o, p, s) => { o.position.set(...p); o.scale.setScalar(s); return o; };
  if (k === 1) return G(mini(cake({ body: '#f7c3cd', cream: '#fff4e8', dripC: '#ef7896', top: 'candles' }), [-0.35, 0, -0.2], 0.8), mini(balloons(), [1.25, 0, -0.9], 0.75), gift([1.05, 0, 0.8], 0.7, 0.55, '#ffd35c', '#f2698f'), cupcake([-1.3, 0, 0.95], '#8fd3c4', '#f8b0c2', 0.6));
  if (k === 2) return G(mini(cake({ body: '#5a2d1a', cream: '#f4dfc2', dripC: '#2f150c', top: 'choco', tiers: 2 }), [0, 0, -0.25], 0.85), mini(hats(), [-1.45, 0, 0.4], 0.5), mini(balloons(), [1.45, 0, -0.8], 0.8), gift([1.25, 0, 0.85], 0.65, 0.5, '#f6a4b9', '#fff6ea'), mini(crown(), [-0.35, 0, 1.45], 0.32));
  return G(mini(jar('toffee'), [-0.95, 0, -0.5], 0.8), mini(truffles(), [0.25, 0, 0.8], 0.65), mini(lollipops(), [0.8, 0, -0.65], 0.75), gift([-1.15, 0, 0.85], 0.6, 0.5, '#f6a4b9', '#ffd35c'));
}
export const SCENES = {
  'strawberry-cloud-cake': () => cake({ body: '#f8c4cd', cream: '#fff5ea', dripC: '#ee6f8e', top: 'berry', layer: '#fff5ea' }),
  'belgian-truffle-cake': () => cake({ body: '#54291a', cream: '#7a432a', dripC: '#2c130a', top: 'choco' }),
  'butterscotch-crunch-cake': () => cake({ body: '#f6d083', cream: '#fff0d2', dripC: '#c97a1e', top: 'crunch' }),
  'mango-malai-cake': () => cake({ body: '#ffe3a1', cream: '#fff8e8', dripC: '#ffae1f', top: 'mango', layer: '#ffbd33' }),
  'red-velvet-rose-cake': () => cake({ body: '#9e1f35', cream: '#fff3e6', top: 'rose', layer: '#fff3e6' }),
  'confetti-tier-cake': () => cake({ body: '#fff0da', cream: '#f8aec1', dripC: '#f58ba8', top: 'candles', tiers: 2 }),
  'rose-vanilla-cupcakes': () => G(mesh(cyl(1.6, 1.5, 0.12), gloss('#fff6ea'), [0, 0.06, 0]), cupcake([-0.65, 0.1, -0.35], '#f5a3b8', '#fff0e2'), cupcake([0.7, 0.1, -0.2], '#ffd966', '#f8a9bd'), cupcake([0, 0.1, 0.65], '#8fd3c4', '#f7c1cf')),
  'chocolate-fudge-pastry': () => slice('#5b2c19', '#8d4e2e', '#34170c', 'cherry'),
  'pineapple-cream-pastry': () => slice('#f7d58c', '#fff6e9', '#fff1da', 'pine'),
  'number-candles': candles, 'sparkle-candle-pack': sparklers, 'party-hat-set': hats, 'golden-birthday-crown': crown,
  'dark-chocolate-bar': choco, 'truffle-gift-box': truffles, 'fruit-toffee-jar': () => jar('toffee'), 'jelly-bean-jar': () => jar('jelly'), 'swirl-lollipops': lollipops,
  'aloo-bhujia': () => pouch('#e7a52b', 'Bhujia', 'crisp & spiced', ['#eeb23a', '#f5c654', '#d9921f']),
  'masala-mixture': () => pouch('#c9473a', 'Mixture', 'masala crunch', ['#e8ab35', '#a8602a', '#5e8a3a', '#d5452f', '#f1d27a']),
  'butter-cookies': () => cookies('#e9b562', '#5a2c17'), 'jeera-biscuits': () => cookies('#e6c282', '#6b4a22'),
  'balloon-bouquet': balloons, 'birthday-bunting': bunting, 'confetti-poppers': poppers, 'party-tableware-set': tableware,
  'little-star-combo': () => combo(1), 'grand-utsav-combo': () => combo(2), 'sweet-tooth-hamper': () => combo(3),
};
window.renderScene = (name) => {
  seed = 11;
  const scene = new THREE.Scene(); scene.environment = env; scene.environmentIntensity = 0.5;
  const obj = SCENES[name](); scene.add(obj);
  const bb = new THREE.Box3().setFromObject(obj); const c = bb.getCenter(new THREE.Vector3()); const rad = bb.getBoundingSphere(new THREE.Sphere()).radius;
  const cam = new THREE.PerspectiveCamera(26, 1, 0.1, 100);
  const flat = ['birthday-bunting', 'number-candles'].includes(name);
  const dir = new THREE.Vector3(0.18, flat ? 0.2 : 0.55, 1).normalize();
  cam.position.copy(c).addScaledVector(dir, rad / Math.sin((13 * Math.PI) / 180) * 0.95); cam.lookAt(c);
  scene.add(new THREE.HemisphereLight('#fff4ee', '#c9919a', 0.45));
  const key = new THREE.DirectionalLight('#fff0dc', 1.7); key.position.set(-4, 8, 5); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 8; key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02;
  Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 }); scene.add(key);
  const rim = new THREE.DirectionalLight('#ffb3c8', 0.7); rim.position.set(5, 3, -4); scene.add(rim);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.16, color: '#6b2d2d' })); floor.rotation.x = -Math.PI / 2; floor.position.y = bb.min.y - 0.002; floor.receiveShadow = true; scene.add(floor);
  renderer.render(scene, cam);
  return renderer.domElement.toDataURL('image/webp', 0.86);
};
window.ready = true;
