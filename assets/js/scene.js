/* TunisPOS WebGL layer (v6, brief: tools/DESIGN-3D.md). Imported by depth.js after the first paint, when WebGL2 exists.
   A product film in real time: the terminal in a gold halo, then the whole counter (printer, scanner, drawer, scale),
   one scene per screen of scroll. Every word is plain HTML; if this file fails, depth.js removes the "gl" class
   and the page shows its still black-and-gold version. */
import { WebGLRenderer, Scene, PerspectiveCamera, BufferGeometry, BufferAttribute, ShaderMaterial, Mesh, PlaneGeometry, Group,
  Vector2, Vector3, Color, TextureLoader, CanvasTexture, SRGBColorSpace, LinearMipmapLinearFilter, AdditiveBlending, DoubleSide,
  CylinderGeometry, TorusGeometry, CircleGeometry, SphereGeometry, BoxGeometry, MeshPhysicalMaterial, MeshStandardMaterial, MeshBasicMaterial,
  DirectionalLight, HemisphereLight, PMREMGenerator, ACESFilmicToneMapping, RoundedBoxGeometry, RoomEnvironment,
  EffectComposer, RenderPass, UnrealBloomPass, OutputPass, ShaderPass } from '../vendor/three-r188/three.min.js';
import { gsap, ScrollTrigger } from '../vendor/gsap-3.15.1/gsap-scrolltrigger.min.js';
import Lenis from '../vendor/lenis-1.3.32/lenis.min.js';

gsap.registerPlugin(ScrollTrigger);
const root = document.documentElement;
const RTL = root.dir === 'rtl';
// Reduced motion: the scenes still change with the scroll, but cut with a short crossfade:
// no camera moves, no turntable, no pointer orbit, native scroll.
const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const LANG = root.lang;
const SMALL = innerWidth < 700 || (navigator.hardwareConcurrency || 8) <= 4; // phones: no bloom, still objects
const DPR = Math.min(devicePixelRatio || 1, SMALL ? 1.5 : 1.75);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (k) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
const win = (s, a, b) => smooth((s - a) / (b - a));
const mix = (a, b, k) => a + (b - a) * k;

/* ---------- Smooth scroll (Lenis) wired to ScrollTrigger ---------- */
let velocity = 0;
if (!CALM) {
  const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -80 }, prevent: (n) => n.closest && n.closest('dialog, [data-lenis-prevent]') });
  lenis.on('scroll', (e) => { velocity = e.velocity; ScrollTrigger.update(); });
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ---------- Words for the textures drawn on the objects ---------- */
const TXT = {
  en: { shop: 'YOUR CAFÉ', no: 'Receipt 0042', items: [['Espresso x2', '4.40'], ['Latte', '3.40'], ['Croissant', '1.80']], total: ['TOTAL', '€9.60'], bye: 'Thank you', toast: ['Olive oil 1 L', '€8.90'], paid: 'PAID', kg: '0.452 kg' },
  fr: { shop: 'VOTRE COMMERCE', no: 'Ticket n° 0042', items: [['Café express x2', '3,000'], ['Croissant', '1,200'], ["Huile d'olive 1 L", '18,500']], total: ['TOTAL', '22,700 DT'], bye: 'Merci de votre visite', toast: ["Huile d'olive 1 L", '18,500 DT'], paid: 'PAYÉ', kg: '0,452 kg' },
  ar: { shop: 'محلّك', no: 'تذكرة رقم 0042', items: [['قهوة ×2', '3.000'], ['كرواسون', '1.200'], ['زيت زيتون 1 ل', '18.500']], total: ['المجموع', '22.700 DT'], bye: 'شكرًا لزيارتكم', toast: ['زيت زيتون 1 ل', '18.500 DT'], paid: 'مدفوع', kg: '0.452 kg' }
}[LANG] || null;
// A page for shops abroad counts in its own money (<html data-money>): the objects show it too.
const ABROAD = { lyd: ['LYD', '3.000', '5.000', '12.000', '20.000'], aed: ['AED', '12.00', '7.00', '14.00', '33.00'], eur: ['€', '3.00', '1.20', '9.90', '14.10'] }[root.dataset.money];
if (ABROAD && LANG === 'ar') {
  const [sign, a, b, c, sum] = ABROAD;
  TXT.items = [['قهوة ×2', a], ['كرواسون', b], ['زيت 1 ل', c]];
  TXT.total = ['المجموع', sum + ' ' + sign]; TXT.toast = ['زيت 1 ل', c + ' ' + sign];
} else if (ABROAD && root.dataset.money === 'aed') {
  TXT.items = [['Coffee x2', '12.00'], ['Croissant', '7.00'], ['Olive oil 1 L', '34.00']];
  TXT.total = ['TOTAL', 'AED 53.00']; TXT.toast = ['Olive oil 1 L', 'AED 34.00'];
}
const MONO = '"IBM Plex Mono", ui-monospace, monospace', SANS = '"Readex Pro", system-ui, sans-serif';
const GOLD = '#E6C989', GOLD2 = '#C9A46A';
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, w, h);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return t;
}
function bars(g, x, y, w, h, seed) { // a barcode, regular enough to look real
  let k = seed;
  for (let px = x; px < x + w;) { k = (k * 9301 + 49297) % 233280; const b = 1 + (k % 3), gap = 1 + ((k >> 3) % 3); g.fillRect(px, y, b * 2, h); px += (b + gap) * 2; }
}
function receiptTex(t) {
  return canvasTex(256, 768, (g, w, h) => {
    g.fillStyle = '#F7F4EC'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#050403'; g.textBaseline = 'middle';
    const rtl = LANG === 'ar', F = (wt, px) => `${wt} ${px}px ${rtl ? SANS : MONO}`;
    const C = (s, y, f) => { g.font = f; g.textAlign = 'center'; g.fillText(s, w / 2, y); };
    const row = (a, b, y, f) => { g.font = f; g.textAlign = rtl ? 'right' : 'left'; g.fillText(a, rtl ? w - 18 : 18, y); g.font = `700 ${f.match(/\d+(?=px)/)[0]}px ${MONO}`; g.textAlign = rtl ? 'left' : 'right'; g.fillText(b, rtl ? 18 : w - 18, y); };
    const rule = (y) => { g.fillRect(18, y, w - 36, 0); for (let x = 18; x < w - 18; x += 8) g.fillRect(x, y, 4, 2); };
    C(t.shop, 64, F(700, 28)); C(t.no, 100, F(500, 17));
    rule(126);
    t.items.forEach((it, i) => row(it[0], it[1], 162 + i * 42, F(500, 19)));
    rule(292);
    row(t.total[0], t.total[1], 334, F(700, 30));
    rule(374);
    C(t.paid + ' ✓', 416, F(700, 26));
    C(t.bye, 462, F(700, 28));
    bars(g, 40, 510, w - 80, 80, 7);
    g.font = `500 15px ${MONO}`; g.textAlign = 'center'; g.fillText('6 194 000 42 0042', w / 2, 612);
  });
}

/* ---------- Product film ---------- */
async function startFilm(zone, film) {
  const heroVisual = zone.querySelector('.hero-visual'), heroEl = zone.querySelector('.hero');
  const caps = [...film.querySelectorAll('.fs')];
  const canvas = document.createElement('canvas');
  canvas.className = 'gl-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  const stick = document.createElement('div'); // a sticky canvas inside a layer as tall as the zone: it stops where the zone ends
  stick.className = 'gl-stick';
  stick.appendChild(canvas);
  zone.insertBefore(stick, zone.firstChild);

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(DPR);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const scene = new Scene();
  scene.background = new Color(0x050505);
  const pm = new PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.32;
  const cam = new PerspectiveCamera(32, 1, 0.1, 60);

  try { await Promise.all([document.fonts.load(`600 20px ${MONO}`), document.fonts.load(`600 20px ${SANS}`)]); } catch (e) { /* the textures fall back to system fonts */ }

  // Lights: one warm key, a champagne rim from behind, almost no fill: a dark studio
  const key = new DirectionalLight(0xffe2bf, 2.6); key.position.set(-3.5, 5, 4);
  const rim = new DirectionalLight(0xE6C989, 3.4); rim.position.set(3, 2.6, -4.5);
  const rim2 = new DirectionalLight(0xC9A46A, 1.6); rim2.position.set(-4, 1.5, -3);
  const fill = new HemisphereLight(0x30343c, 0x000000, 0.35);
  scene.add(key, rim, rim2, fill);

  const M = {
    gloss: new MeshPhysicalMaterial({ color: 0x0b0b0d, metalness: 0.25, roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.06 }),
    matte: new MeshPhysicalMaterial({ color: 0x151518, metalness: 0.15, roughness: 0.6, clearcoat: 0.6, clearcoatRoughness: 0.28 }),
    metal: new MeshPhysicalMaterial({ color: 0xb8bbc1, metalness: 1, roughness: 0.3 }),
    steel: new MeshPhysicalMaterial({ color: 0xd8dade, metalness: 1, roughness: 0.07, envMapIntensity: 3.2 }),
    graph: new MeshPhysicalMaterial({ color: 0x232429, metalness: 0.7, roughness: 0.4, clearcoat: 0.8, clearcoatRoughness: 0.18 }),
    gold: new MeshPhysicalMaterial({ color: 0xC9A46A, metalness: 1, roughness: 0.22 }),
    black: new MeshStandardMaterial({ color: 0x030303, roughness: 0.9 }),
    red: new MeshBasicMaterial({ color: new Color(0xE21B2D).multiplyScalar(2.2), toneMapped: false })
  };
  const glow = (hex, k) => new MeshBasicMaterial({ color: new Color(hex).multiplyScalar(k), toneMapped: false, transparent: true, depthWrite: false });
  const RB = (w, h, d, r, mat, seg = 3) => new Mesh(new RoundedBoxGeometry(w, h, d, seg, r), mat);
  const at = (m, x, y, z) => { m.position.set(x, y, z); return m; };

  // Floor: a soft pool of light in a black room
  const floorTex = canvasTex(512, 512, (g, w) => { const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); r.addColorStop(0, '#1d1d21'); r.addColorStop(0.45, '#0e0e10'); r.addColorStop(1, '#050505'); g.fillStyle = r; g.fillRect(0, 0, w, w); });
  const floor = new Mesh(new CircleGeometry(9, 64), new MeshBasicMaterial({ map: floorTex, toneMapped: false }));
  floor.rotation.x = -Math.PI / 2; scene.add(floor);
  const blobTex = canvasTex(128, 128, (g, w) => { const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); r.addColorStop(0, 'rgba(0,0,0,.9)'); r.addColorStop(0.55, 'rgba(0,0,0,.45)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, w, w); });
  const shadows = [];
  function contact(obj, sx, sz) {
    const m = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, toneMapped: false }));
    m.rotation.x = -Math.PI / 2; m.scale.set(sx, sz, 1); m.renderOrder = 1; scene.add(m); shadows.push({ m, obj }); return m;
  }

  // ---- The terminal: 15" touch screen, glossy black body, metal neck and foot ----
  const term = new Group(); scene.add(term);
  const foot = at(new Mesh(new CylinderGeometry(0.46, 0.5, 0.05, 64), M.metal), 0, 0.025, 0); foot.scale.z = 0.72; term.add(foot);
  const footTop = at(new Mesh(new CylinderGeometry(0.43, 0.43, 0.012, 64), M.gloss), 0, 0.056, 0); footTop.scale.z = 0.72; term.add(footTop);
  const neck = at(RB(0.15, 0.82, 0.08, 0.035, M.metal), 0, 0.46, -0.1); neck.rotation.x = 0.16; term.add(neck);
  const head = new Group(); head.position.set(0, 1.05, -0.02); head.rotation.x = -0.17; term.add(head);
  head.add(RB(1.62, 1.04, 0.085, 0.04, M.gloss, 4));
  head.add(at(RB(0.72, 0.5, 0.12, 0.05, M.matte), 0, -0.04, -0.07));
  head.add(at(new Mesh(new BoxGeometry(1.3, 0.004, 0.004), M.gold), 0, -0.505, 0.04));
  head.add(at(new Mesh(new CircleGeometry(0.012, 20), M.red), 0, -0.47, 0.0435));
  const screenMat = new MeshBasicMaterial({ color: new Color(0.86, 0.86, 0.86), toneMapped: false });
  const screen = at(new Mesh(new PlaneGeometry(1.5, 0.844), screenMat), 0, 0.03, 0.0434); head.add(screen);
  // dark glass over the screen: a little reflection of the room, deeper blacks
  head.add(at(new Mesh(new PlaneGeometry(1.5, 0.844), new MeshPhysicalMaterial({ color: 0x000000, metalness: 0, roughness: 0.04, transparent: true, opacity: 0.16, clearcoat: 1, envMapIntensity: 2.5, depthWrite: false })), 0, 0.03, 0.0438));
  const own = document.querySelector('.en-screen img'), named = document.querySelector('.hero-visual[data-screen]'); // a page may bring its own screen: the till in Arabic, the till of its trade
  const src = own ? own.src : new URL('../img/screens/' + (named ? named.dataset.screen : { fr: 'cafe-caisse', ar: 'epicerie-arabe' }[LANG] || 'en-till') + '.webp', import.meta.url).href;
  new TextureLoader().load(src, (t) => { t.colorSpace = SRGBColorSpace; t.anisotropy = 8; t.minFilter = LinearMipmapLinearFilter; screenMat.map = t; screenMat.needsUpdate = true; });
  const overlay = (w, h, tex, x, y) => { const m = at(new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, toneMapped: false, depthWrite: false })), x, y, 0.046); head.add(m); return m; };
  const toast = overlay(0.74, 0.185, canvasTex(512, 128, (g, w, h) => {
    g.fillStyle = 'rgba(8,8,10,.94)'; g.beginPath(); g.roundRect(4, 4, w - 8, h - 8, 22); g.fill();
    g.strokeStyle = GOLD; g.lineWidth = 3; g.stroke();
    g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.font = `500 30px ${LANG === 'ar' ? SANS : MONO}`; g.textAlign = LANG === 'ar' ? 'right' : 'left';
    g.fillText(TXT.toast[0], LANG === 'ar' ? w - 34 : 34, h / 2);
    g.fillStyle = GOLD; g.font = `600 36px ${MONO}`; g.textAlign = LANG === 'ar' ? 'left' : 'right'; g.fillText(TXT.toast[1], LANG === 'ar' ? 34 : w - 34, h / 2);
  }), 0.3, -0.24);
  const paid = overlay(0.62, 0.62, canvasTex(512, 512, (g, w) => {
    g.fillStyle = 'rgba(5,5,6,.9)'; g.beginPath(); g.arc(w / 2, w / 2, 236, 0, 7); g.fill();
    g.strokeStyle = GOLD; g.lineWidth = 10; g.beginPath(); g.arc(w / 2, 210, 110, 0, 7); g.stroke();
    g.lineWidth = 18; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(200, 212); g.lineTo(240, 252); g.lineTo(318, 172); g.stroke();
    g.fillStyle = GOLD; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 64px ${SANS}`; g.fillText(TXT.paid, w / 2, 400);
  }), 0, 0.03);

  // Pedestal and the gold halo (hero and closing scene)
  const ped = new Group(); scene.add(ped);
  ped.add(at(new Mesh(new CylinderGeometry(0.95, 1, 0.28, 96), M.gloss), 0, 0.14, 0));
  const pedRing = at(new Mesh(new TorusGeometry(0.952, 0.006, 8, 160), M.gold), 0, 0.279, 0); pedRing.rotation.x = Math.PI / 2; ped.add(pedRing);
  const halo = new Group(); scene.add(halo);
  const ringMat = glow(0xE6C989, SMALL ? 1.6 : 2.4);
  halo.add(new Mesh(new TorusGeometry(1.28, 0.009, 12, 220), ringMat));
  const haloTex = canvasTex(512, 512, (g, w) => {
    const r = g.createRadialGradient(w / 2, w / 2, w * 0.36, w / 2, w / 2, w / 2);
    r.addColorStop(0, 'rgba(230,201,137,0)'); r.addColorStop(0.28, 'rgba(230,201,137,.55)'); r.addColorStop(0.36, 'rgba(201,164,106,.18)'); r.addColorStop(1, 'rgba(201,164,106,0)');
    g.fillStyle = r; g.fillRect(0, 0, w, w);
  });
  const haloGlow = new Mesh(new PlaneGeometry(3.6, 3.6), new MeshBasicMaterial({ map: haloTex, transparent: true, blending: AdditiveBlending, depthWrite: false, toneMapped: false, opacity: 0.8 }));
  haloGlow.position.z = -0.02; halo.add(haloGlow);

  // ---- Thermal receipt printer, with a receipt that prints out of its slot ----
  const printer = new Group(); scene.add(printer);
  printer.add(at(RB(0.5, 0.34, 0.6, 0.06, M.matte, 4), 0, 0.17, 0));
  printer.add(at(new Mesh(new BoxGeometry(0.505, 0.006, 0.5), M.black), 0, 0.335, -0.04));
  printer.add(at(new Mesh(new BoxGeometry(0.42, 0.012, 0.03), M.black), 0, 0.338, 0.2));
  printer.add(at(new Mesh(new BoxGeometry(0.43, 0.008, 0.014), M.steel), 0, 0.343, 0.222)); // paper cutter
  for (let k = 0; k < 14; k++) printer.add(at(new Mesh(new BoxGeometry(0.012, 0.004, 0.006), M.metal), -0.2 + k * 0.0307, 0.348, 0.229));
  printer.add(at(new Mesh(new BoxGeometry(0.505, 0.004, 0.004), M.gold), 0, 0.24, 0.302));
  printer.add(at(new Mesh(new CylinderGeometry(0.018, 0.018, 0.01, 20), M.gold), 0.17, 0.343, 0.25));
  printer.add(at(new Mesh(new SphereGeometry(0.008, 10, 8), glow(0x3cff8a, 2)), 0.12, 0.343, 0.255));
  const PL = 1.25, PSEG = 90;
  const paperGeo = new PlaneGeometry(0.46, PL, 1, PSEG);
  const paper = new Mesh(paperGeo, new MeshStandardMaterial({ map: receiptTex(TXT), roughness: 0.85, color: 0xffffff }));
  const paperBack = new Mesh(paperGeo, new MeshStandardMaterial({ color: 0xe6e0d2, roughness: 0.9, side: 1 })); // BackSide: plain paper behind
  paper.frustumCulled = paperBack.frustumCulled = false; printer.add(paper, paperBack);
  const pPos = paperGeo.attributes.position;
  function printTo(k) { // k: 0..1 of the receipt out of the slot; the paper rises, then curls back over the printer
    const vis = k * PL, A = 0.16, R = 0.3;
    for (let j = 0; j <= PSEG; j++) {
      const d = vis - (j / PSEG) * PL;
      let y, z;
      if (d <= 0) { y = d * 0.25; z = 0; } else if (d < A) { y = d; z = 0; } else {
        const TH = 2.0, th = Math.min((d - A) / R, TH), rest = Math.max(0, d - A - TH * R); // curls back over the lid, print side up
        y = A + R * Math.sin(th) + rest * Math.cos(TH);
        z = -(R * (1 - Math.cos(th)) + rest * Math.sin(TH));
      }
      for (let i = 0; i < 2; i++) { const v = j * 2 + i; pPos.setY(v, 0.338 + y); pPos.setZ(v, 0.2 + z); }
    }
    pPos.needsUpdate = true; paperGeo.computeVertexNormals();
    paper.visible = paperBack.visible = k > 0.002;
  }
  printTo(0);

  // ---- Handheld barcode scanner (the window looks along +z) ----
  const scanner = new Group(); scene.add(scanner);
  const sBody = new Group(); scanner.add(sBody);
  sBody.add(at(RB(0.17, 0.15, 0.34, 0.05, M.matte, 4), 0, 0, 0));
  sBody.add(at(new Mesh(new PlaneGeometry(0.13, 0.09), glow(0xFF2A3D, 1.1)), 0, 0, 0.171));
  const knurl = canvasTex(128, 128, (g, w) => { g.fillStyle = '#2a2a2e'; g.fillRect(0, 0, w, w); g.strokeStyle = '#0c0c0e'; g.lineWidth = 3; for (let k = -w; k < w * 2; k += 10) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k + w, w); g.stroke(); g.beginPath(); g.moveTo(k + w, 0); g.lineTo(k, w); g.stroke(); } });
  knurl.wrapS = knurl.wrapT = 1000; knurl.repeat.set(2, 5);
  const rubber = new MeshStandardMaterial({ color: 0x9a9aa0, map: knurl, bumpMap: knurl, bumpScale: 1.2, roughness: 0.92 });
  const grip = at(RB(0.11, 0.36, 0.13, 0.045, rubber), 0, -0.19, -0.09); grip.rotation.x = -0.32; sBody.add(grip);
  sBody.add(at(new Mesh(new BoxGeometry(0.115, 0.004, 0.3), M.gold), 0, 0.077, 0));
  const scanDock = new Group(); scene.add(scanDock); // the cradle on the counter
  scanDock.add(at(new Mesh(new CylinderGeometry(0.13, 0.15, 0.06, 40), M.graph), 0, 0.03, 0));

  // ---- Cash drawer, its tray opens when the sale is paid ----
  const drawer = new Group(); scene.add(drawer);
  drawer.add(at(RB(1.5, 0.28, 1.15, 0.03, M.graph, 3), 0, 0.14, 0));
  const tray = new Group(); drawer.add(tray);
  tray.add(at(RB(1.4, 0.2, 0.035, 0.012, M.graph), 0, 0.13, 0.582));
  tray.add(at(new Mesh(new BoxGeometry(1.3, 0.12, 0.9), M.black), 0, 0.13, 0.12));
  tray.add(at(new Mesh(new BoxGeometry(0.3, 0.006, 0.006), M.gold), 0, 0.2, 0.602));
  drawer.add(at(new Mesh(new BoxGeometry(1.44, 0.004, 0.004), M.gold), 0, 0.245, 0.578));
  drawer.add(at(new Mesh(new BoxGeometry(1.44, 0.004, 0.004), M.gold), 0, 0.018, 0.578));
  const lock = at(new Mesh(new CylinderGeometry(0.025, 0.025, 0.02, 24), M.metal), 0.55, 0.13, 0.6); lock.rotation.x = Math.PI / 2; tray.add(lock);

  // ---- Scale, with a pack on its plate and the barcode on top ----
  const scale = new Group(); scene.add(scale);
  scale.add(at(RB(0.64, 0.08, 0.52, 0.03, M.matte), 0, 0.04, 0));
  scale.add(at(RB(0.58, 0.022, 0.46, 0.01, M.steel), 0, 0.093, -0.01));
  const disp = at(new Mesh(new PlaneGeometry(0.26, 0.05), new MeshBasicMaterial({ map: canvasTex(256, 48, (g, w, h) => { g.fillStyle = '#060606'; g.fillRect(0, 0, w, h); g.fillStyle = GOLD; g.font = `600 32px ${MONO}`; g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText(TXT.kg, w - 12, h / 2 + 2); }), toneMapped: false })), 0, 0.045, 0.262);
  scale.add(disp);
  const pack = new Group(); pack.position.set(0, 0.104, 0); scale.add(pack);
  pack.add(at(RB(0.22, 0.28, 0.16, 0.02, new MeshPhysicalMaterial({ color: 0x1e3a2a, roughness: 0.5, clearcoat: 0.6 })), 0, 0.14, 0));
  pack.add(at(new Mesh(new BoxGeometry(0.222, 0.04, 0.162), M.gold), 0, 0.2, 0));
  const code = at(new Mesh(new PlaneGeometry(0.16, 0.1), new MeshBasicMaterial({ map: canvasTex(256, 160, (g, w, h) => { g.fillStyle = '#F7F4EC'; g.fillRect(0, 0, w, h); g.fillStyle = '#111'; bars(g, 18, 14, w - 36, h - 50, 3); g.font = `500 22px ${MONO}`; g.textAlign = 'center'; g.fillText('6 194 000 12345', w / 2, h - 14); }), toneMapped: false, color: new Color(0.85, 0.85, 0.82) })), 0, 0.281, 0);
  code.rotation.x = -Math.PI / 2; pack.add(code);

  // The laser: a fan from the scanner window to the barcode, and the bright line it draws
  const fanGeo = new BufferGeometry(); fanGeo.setAttribute('position', new BufferAttribute(new Float32Array(9), 3));
  const fan = new Mesh(fanGeo, new MeshBasicMaterial({ color: new Color(0xFF2A3D).multiplyScalar(2.2), transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false, side: DoubleSide, toneMapped: false }));
  fan.frustumCulled = false; scene.add(fan);
  const beam = new Mesh(new BoxGeometry(0.2, 0.004, 0.006), glow(0xFF2A3D, 5)); scene.add(beam);

  // Wi-Fi above the terminal, that goes out in "Never offline"
  const wifi = new Group(); scene.add(wifi);
  const wifiMat = glow(0xE6C989, 2.2);
  [0.16, 0.3, 0.44].forEach((r) => { const a = new Mesh(new TorusGeometry(r, 0.018, 8, 40, Math.PI / 2), wifiMat); a.rotation.z = Math.PI / 4; wifi.add(a); });
  wifi.add(new Mesh(new SphereGeometry(0.04, 16, 12), wifiMat));

  contact(term, 1.5, 1.1); contact(printer, 0.9, 1); contact(scanner, 0.5, 0.6); contact(drawer, 2.2, 1.7); contact(scale, 1, 0.85);

  /* ---- Choreography. s runs 0..1 while the hero scrolls away, then 1..6 across the five film scenes ---- */
  const v3 = (x, y, z) => new Vector3(x, y, z);
  const OBJ = [ // assembled on the counter (A), floating apart (E): position and rotation
    { o: term, A: [0, 0.28, -0.12], Ar: [0, -0.32, 0], E: [0.05, 0.95, -0.5], Er: [0.12, -0.6, 0.04] },
    { o: drawer, A: [0, 0, 0.05], Ar: [0, 0, 0], E: [-0.1, -0.15, 0.7], Er: [0.28, 0.5, -0.06] },
    { o: printer, A: [1.25, 0, 0.25], Ar: [0, 0.28, 0], E: [1.65, 1.05, 0.2], Er: [0.35, -0.7, 0.22] },
    { o: scale, A: [-1.3, 0, 0.2], Ar: [0, 0.3, 0], E: [-0.85, -0.05, 1.45], Er: [-0.25, 0.6, 0.12] },
    { o: scanner, A: [-0.6, 0.47, 0.45], Ar: [-1.2, 0.5, 0], E: [-0.95, 1.6, 0.2], Er: [0.5, 0.9, -0.5] },
    { o: scanDock, A: [-0.6, 0.28, 0.45], Ar: [0, 0, 0], E: [-1.1, 0.7, 0.9], Er: [0.6, 0, 0.3] }
  ];
  // Arabic reads right to left: the counter is laid out in mirror (printer on the left), the meshes themselves are not flipped
  const MX = RTL ? -1 : 1;
  OBJ.forEach((d, i) => { [d.A, d.E].forEach((v) => { v[0] *= MX; }); [d.Ar, d.Er].forEach((r) => { r[1] *= MX; r[2] *= MX; }); d.Av = v3(...d.A); d.Ev = v3(...d.E); d.i = i; });
  // s, camera position, camera target, where the subject sits across the screen (-1 left .. 1 right, mirrored in Arabic):
  // the words alternate sides, the subject takes the other half
  const KEYS = [
    [0, [0, 1.6, 6.1], [0, 1.25, 0], 0.36], [0.3, [0, 1.6, 6.1], [0, 1.25, 0], 0.36],
    [1.05, [0.4, 2.1, 7.2], [0, 0.85, 0], 0.34], [1.25, [0.6, 2.1, 7.1], [0, 0.85, 0], 0.34],
    [1.85, [2.4, 2.7, 5.9], [0, 0.55, 0], 0.34], [2.0, [2.4, 2.7, 5.8], [0, 0.55, 0], 0.34],
    [2.3, [3.9, 2.7, 5.6], [0.05, 0.62, 0.1], -0.44], [2.9, [3.7, 2.55, 5.2], [0.15, 0.62, 0.1], -0.44],
    [3.25, [-2.9, 1.95, 3.0], [-0.95, 0.66, 0.15], 0.38], [3.85, [-2.7, 1.9, 2.85], [-0.95, 0.66, 0.15], 0.38],
    [4.25, [-0.6, 1.65, 4.3], [0, 1.45, -0.1], -0.42], [4.85, [-0.4, 1.6, 4.1], [0, 1.45, -0.1], -0.42],
    [5.4, [0, 1.45, 5.5], [0, 1.1, 0], 0.4], [6, [0, 1.45, 5.3], [0, 1.1, 0], 0.4]
  ].map((k) => ({ s: k[0], p: v3(k[1][0] * MX, k[1][1], k[1][2]), t: v3(k[2][0] * MX, k[2][1], k[2][2]), x: k[3] }));
  let camX = 0;
  const camP = v3(0, 0, 0), camT = v3(0, 0, 0), tmp = v3(0, 0, 0), win1 = v3(0, 0, 0), code1 = v3(0, 0, 0);
  function camAt(s) {
    let i = 0; while (i < KEYS.length - 2 && s > KEYS[i + 1].s) i++;
    const a = KEYS[i], b = KEYS[i + 1], k = smooth((s - a.s) / (b.s - a.s));
    camP.lerpVectors(a.p, b.p, k); camT.lerpVectors(a.t, b.t, k); camX = mix(a.x, b.x, k);
  }
  const CAPS = [[1.05, 1.95], [2.1, 2.95], [3.1, 3.95], [4.1, 4.95], [5.12, 6.01]];
  const CUTS = [1, 2, 3, 4, 5], REP = [0.15, 1.95, 2.88, 3.7, 4.8, 5.8]; // reduced motion: one still per scene

  /* Selective bloom: a first pass sees only what glows (halo, Wi-Fi, laser, LEDs, a dimmed screen), the rest in black;
     the final pass adds that light over the normal picture. Phones skip it: the halo has its own soft glow texture. */
  let W = 1, H = 1, composer = null, glowComposer = null;
  const NOIR = new MeshBasicMaterial({ color: 0x000000 }), BLACK = new Color(0x000000), BG = scene.background;
  const screenGlow = new MeshBasicMaterial({ color: new Color(0.09, 0.09, 0.09), toneMapped: false });
  const GLOWS = new Map([[ringMat, ringMat], [wifiMat, wifiMat], [fan.material, fan.material], [beam.material, beam.material], [M.red, M.red]]);
  scene.traverse((o) => { if (o.isMesh && o.material.toneMapped === false && o.material.color && o.material.color.r > 1.5 && !GLOWS.has(o.material)) GLOWS.set(o.material, o.material); });
  if (!SMALL) {
    glowComposer = new EffectComposer(renderer);
    glowComposer.renderToScreen = false;
    glowComposer.addPass(new RenderPass(scene, cam));
    glowComposer.addPass(new UnrealBloomPass(new Vector2(256, 256), 1.05, 0.45, 0));
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, cam));
    composer.addPass(new ShaderPass(new ShaderMaterial({
      uniforms: { baseTexture: { value: null }, glowTexture: { value: glowComposer.renderTarget2.texture } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: 'uniform sampler2D baseTexture, glowTexture; varying vec2 vUv; void main(){ gl_FragColor = texture2D(baseTexture, vUv) + vec4(texture2D(glowTexture, vUv).rgb, 0.); }'
    }), 'baseTexture'));
    composer.addPass(new OutputPass());
  }
  const toGlow = (o) => { if (o.isMesh) { o.userData.m = o.material; if (screenGlow.map !== screenMat.map) screenGlow.map = screenMat.map, screenGlow.needsUpdate = true; o.material = GLOWS.get(o.material) || NOIR; } };
  const back = (o) => { if (o.isMesh && o.userData.m) { o.material = o.userData.m; o.userData.m = null; } };
  function size() {
    W = canvas.clientWidth || innerWidth; H = canvas.clientHeight || innerHeight;
    renderer.setSize(W, H, false);
    if (composer) { composer.setPixelRatio(DPR); composer.setSize(W, H); glowComposer.setPixelRatio(DPR); glowComposer.setSize(W, H); }
    cam.aspect = W / H;
  }
  size(); addEventListener('resize', size);

  const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
  if (!CALM && matchMedia('(hover: hover) and (pointer: fine)').matches) addEventListener('pointermove', (e) => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5; }, { passive: true });

  function progress() {
    const y = scrollY, hT = heroEl.getBoundingClientRect().top + y, hH = heroEl.offsetHeight;
    const fT = film.getBoundingClientRect().top + y, fH = film.offsetHeight - innerHeight;
    if (y < fT) return clamp((y - hT) / Math.max(1, fT - hT), 0, 1);
    return 1 + 5 * clamp((y - fT) / Math.max(1, fH), 0, 1);
  }

  let on = true, t0 = performance.now(), first = true;
  const cover = zone.querySelector('.seo-copy');
  const Q = new Vector3();
  function frame(now) {
    if (!on) return;
    requestAnimationFrame(frame);
    // Guide pages: their text slides over the scene. While it fills the screen there is nothing to draw.
    if (cover && !first) { const r = cover.getBoundingClientRect(); if (r.top <= 0 && r.bottom >= innerHeight) return; }
    const t = (now - t0) / 1000, live = !CALM && !SMALL;
    const sRaw = progress();
    let s = sRaw, fade = 1;
    if (CALM) { // cut between stills, dip to black at each cut
      let i = 0; while (i < CUTS.length && sRaw >= CUTS[i]) i++;
      s = REP[i];
      CUTS.forEach((c) => { fade = Math.min(fade, clamp(Math.abs(sRaw - c) / 0.1, 0, 1)); });
      canvas.style.opacity = (0.15 + 0.85 * fade).toFixed(3);
    }

    // captions: one scene's words at a time
    caps.forEach((c, i) => c.classList.toggle('on', sRaw >= CAPS[i][0] && sRaw < CAPS[i][1]));

    // objects
    const flyIn = win(s, 0.3, 1.0), fin = win(s, 4.9, 5.4);
    OBJ.forEach((d) => {
      const asm = win(s, 1.25 + d.i * 0.05, 1.75 + d.i * 0.04);
      const o = d.o;
      if (o === term) {
        Q.set(...d.A).lerp(d.Ev, flyIn * (1 - asm));
        o.position.copy(Q);
        const turn = live ? Math.sin(t * 0.25) * 0.38 : 0;
        const ry = mix(mix((-0.42 + turn) * MX, d.Er[1] + (live ? Math.sin(t * 0.3) * 0.15 : 0), flyIn * (1 - asm)), d.Ar[1], asm);
        o.rotation.set(d.Er[0] * flyIn * (1 - asm), mix(ry, 0, fin), d.Er[2] * flyIn * (1 - asm));
        o.position.z = mix(o.position.z, 0.15, fin);
        return;
      }
      const far = tmp.copy(d.Ev).multiplyScalar(2.2).setY(d.Ev.y + 2.5);
      Q.lerpVectors(far, d.Ev, flyIn).lerp(d.Av, asm);
      const sway = live ? 1 : 0, f = flyIn * (1 - asm);
      o.position.copy(Q);
      o.position.y += Math.sin(t * 0.7 + d.i) * 0.05 * f * sway;
      o.rotation.set(mix(d.Ar[0], d.Er[0] + Math.sin(t * 0.35 + d.i) * 0.12 * sway, f), mix(d.Ar[1], d.Er[1] + t * 0.08 * sway, f), mix(d.Ar[2], d.Er[2], f));
      // leaving for the closing shot: everything but the terminal sinks into the dark
      o.position.y -= fin * 1.6; o.position.x *= 1 + fin * 0.6;
      const sc = Math.max(0.001, flyIn * (1 - fin));
      o.scale.setScalar(sc); o.visible = sc > 0.01;
    });

    // pedestal and halo: the hero, and again at the end
    const pedK = 1 - win(s, 0.35, 0.95) * (1 - win(s, 4.95, 5.4));
    ped.position.y = -0.3 * (1 - pedK); ped.scale.setScalar(Math.max(0.001, pedK)); ped.visible = pedK > 0.01;
    const haloK = 1 - win(s, 0.3, 0.8) * (1 - win(s, 5.0, 5.5));
    halo.visible = haloK > 0.01;
    halo.position.set(term.position.x, term.position.y + 1.08, term.position.z - 0.55);
    halo.scale.setScalar(0.75 + 0.25 * haloK);
    ringMat.opacity = haloK; haloGlow.material.opacity = 0.8 * haloK * (live ? 0.9 + 0.1 * Math.sin(t * 1.3) : 1);

    // scene 2: the receipt prints, in thermal steps
    const pk = win(s, 2.25, 2.85);
    printTo(CALM ? pk : Math.floor(pk * 46) / 46);

    // scene 3: the scanner lifts and aims at the pack, the laser fires, the price lands on the screen
    const lift = win(s, 2.95, 3.25) * (1 - win(s, 3.85, 4.1));
    if (lift > 0.001) {
      scale.updateMatrixWorld(); code.getWorldPosition(code1);
      const aimFrom = tmp.set(code1.x + 0.32 * MX, code1.y + 0.55, code1.z + 0.38);
      scanner.position.lerp(aimFrom, lift);
      scanner.lookAt(code1); // its +z, the window, faces the barcode
      const q = scanner.quaternion.clone();
      scanner.rotation.set(...OBJ[4].Ar); scanner.quaternion.slerp(q, lift);
    }
    const laser = win(s, 3.3, 3.42) * (1 - win(s, 3.75, 3.85)) * (CALM ? 1 : 0.75 + 0.25 * Math.sin(t * 40));
    fan.material.opacity = laser * 0.55; beam.visible = laser > 0.02; fan.visible = beam.visible;
    if (beam.visible) {
      scanner.updateMatrixWorld(); win1.set(0, 0, 0.175).applyMatrix4(scanner.matrixWorld);
      const sweep = CALM ? 0 : Math.sin(t * 5) * 0.03;
      const p = fanGeo.attributes.position;
      p.setXYZ(0, win1.x, win1.y, win1.z); p.setXYZ(1, code1.x - 0.1, code1.y + 0.002, code1.z + sweep); p.setXYZ(2, code1.x + 0.1, code1.y + 0.002, code1.z + sweep); p.needsUpdate = true;
      beam.position.set(code1.x, code1.y + 0.004, code1.z + sweep); beam.material.opacity = laser;
    }
    toast.material.opacity = win(s, 3.55, 3.7) * (1 - win(s, 4.05, 4.2));

    // scene 4: the room goes dark, the Wi-Fi flickers out, the screen keeps glowing, the sale is paid
    const dim = win(s, 4.15, 4.35) * (1 - win(s, 4.85, 5.1));
    key.intensity = 2.6 * (1 - 0.8 * dim); rim.intensity = 3.4 * (1 - 0.6 * dim); rim2.intensity = 1.6 * (1 - 0.7 * dim);
    scene.environmentIntensity = 0.32 * (1 - 0.75 * dim); fill.intensity = 0.35 * (1 - dim);
    const wOn = win(s, 4.0, 4.15), wOut = win(s, 4.3, 4.6);
    const flick = wOut > 0 && wOut < 1 && !CALM ? (Math.sin(t * 53) * Math.sin(t * 17) > 0 ? 1 : 0.15) : 1;
    wifiMat.opacity = wOn * (1 - wOut) * flick; wifi.visible = wifiMat.opacity > 0.01;
    wifi.position.set(term.position.x, 2.12, term.position.z); wifi.scale.setScalar(0.7);
    const pay = win(s, 4.6, 4.72) * (1 - win(s, 4.95, 5.1));
    paid.material.opacity = pay; paid.scale.setScalar(0.8 + 0.2 * pay);
    tray.position.z = 0.32 * win(s, 4.62, 4.78) * (1 - win(s, 4.9, 5.0));
    screenMat.color.setScalar(0.9 - 0.3 * pay);

    // contact shadows follow their objects and soften as they rise
    shadows.forEach(({ m, obj }) => {
      m.position.set(obj.position.x, 0.003, obj.position.z);
      const lift = Math.max(0, obj.position.y - (obj === term ? 0.28 : 0));
      m.material.opacity = obj.visible ? clamp(0.85 - lift * 0.55, 0, 0.85) * Math.min(1, obj.scale.x) : 0;
    });

    // camera: scene keys, a little orbit with the pointer, framed beside the words
    camAt(s);
    mouse.sx += (mouse.x - mouse.sx) * 0.05; mouse.sy += (mouse.y - mouse.sy) * 0.05;
    const portrait = W / H < 1.05;
    const far = portrait ? clamp(1.15 / (W / H), 1, 2.1) : 1;
    cam.position.copy(camP).sub(camT).multiplyScalar(far).add(camT);
    cam.position.x += mouse.sx * 0.5; cam.position.y -= mouse.sy * 0.25;
    cam.lookAt(camT);
    cam.updateProjectionMatrix();
    // where the object sits on screen: the hero's visual column, then beside (or above, on phones) the film's words
    const cr = canvas.getBoundingClientRect();
    let hx = 0, hy = 0;
    if (heroVisual) { const r = heroVisual.getBoundingClientRect(); hx = ((r.left + r.width / 2) / W) * 2 - 1; hy = -(((r.top + r.height / 2 - cr.top) / H) * 2 - 1); }
    const fx = portrait ? 0 : (RTL ? -camX : camX), fy = portrait ? 0.3 : (s > 4.9 ? -0.06 * win(s, 4.9, 5.4) : 0);
    const toFilm = smooth(s / 0.9);
    const ox = mix(hx, fx, toFilm), oy = mix(hy, fy, toFilm);
    cam.projectionMatrix.elements[8] = -ox; cam.projectionMatrix.elements[9] = -oy;
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();

    if (composer) { scene.background = BLACK; scene.traverse(toGlow); glowComposer.render(); scene.traverse(back); scene.background = BG; composer.render(); }
    else renderer.render(scene, cam);
    // The still picture leaves only when the scene can show the same till, its screen included.
    if (first && (screenMat.map || now - t0 > 6000)) { first = false; canvas.classList.add('on'); root.classList.add('gl-ready', 'scene-on'); dispatchEvent(new Event('tunispos:scene')); }
  }
  let inView = true;
  const setOn = () => { const v = inView && !document.hidden; if (v !== on) { on = v; if (on) requestAnimationFrame(frame); } };
  new IntersectionObserver((e) => { inView = e[0].isIntersecting; setOn(); }).observe(zone);
  document.addEventListener('visibilitychange', setOn);
  requestAnimationFrame(frame);
}

/* ---------- Curved WebGL gallery of the real screens ---------- */
function startGallery() {
  const list = document.querySelector('[data-ring]');
  const btns = list ? [...list.querySelectorAll('.shot-btn')] : [];
  if (btns.length < 3) return;
  const box = document.createElement('div');
  box.className = 'gl-gal';
  box.setAttribute('aria-hidden', 'true');
  const cv = document.createElement('canvas');
  box.appendChild(cv);
  list.parentNode.insertBefore(box, list);
  list.classList.add('gl-list'); // stays in the page for screen readers and keyboards, drawn by WebGL instead
  const renderer = new WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
  renderer.setPixelRatio(DPR);
  const scene = new Scene(), cam = new PerspectiveCamera(30, 1, 0.1, 100);
  cam.position.z = 5.6;
  const PW = 3.2, PH = 1.8, GAP = 0.32, STEP = PW + GAP;
  const reps = btns.length < 6 ? 2 : 1, n = btns.length * reps, L = n * STEP;
  const geo = new PlaneGeometry(PW, PH, SMALL ? 16 : 48, 1);
  const loader = new TextureLoader();
  const vs = `uniform float uX, uCurve; varying vec2 vUv; varying float vSx;
    void main(){ vUv = uv; float x = position.x + uX, a = x * uCurve;
      vec4 c = projectionMatrix * modelViewMatrix * vec4(sin(a) / uCurve, position.y, (1. - cos(a)) / uCurve, 1.);
      vSx = c.x / c.w; gl_Position = c; }`;
  const fs = `uniform sampler2D uTex; uniform float uShift, uBlur, uOn; varying vec2 vUv; varying float vSx;
    void main(){
      float e = smoothstep(.3, 1.05, abs(vSx)), b = e * uBlur;
      vec2 o = vec2(uShift * (.35 + e), 0.);
      vec3 c = vec3(texture2D(uTex, vUv + o, b).r, texture2D(uTex, vUv, b).g, texture2D(uTex, vUv - o, b).b);
      vec2 q = abs(vUv - .5) * vec2(${PW}, ${PH}) - vec2(${PW / 2 - 0.1}, ${PH / 2 - 0.1});
      float dd = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - .1, corner = 1. - smoothstep(0., .012, dd);
      float rim = 1. - smoothstep(.002, .007, abs(dd + .014)); // a gold hairline just inside the edge
      c = mix(c * mix(1., .55, e), vec3(.79, .64, .42), rim * .9);
      gl_FragColor = vec4(c, corner * (1. - smoothstep(.72, 1.08, abs(vSx))) * uOn); }`;
  const planes = [];
  for (let i = 0; i < n; i++) {
    const img = btns[i % btns.length].querySelector('img');
    const u = { uTex: { value: null }, uX: { value: 0 }, uCurve: { value: 0.09 }, uShift: { value: 0 }, uBlur: { value: SMALL ? 1.5 : 3 }, uOn: { value: 0 } };
    const m = new Mesh(geo, new ShaderMaterial({ uniforms: u, vertexShader: vs, fragmentShader: fs, transparent: true }));
    if (i < btns.length) loader.load(img.currentSrc || img.src, (t) => { t.colorSpace = SRGBColorSpace; t.minFilter = LinearMipmapLinearFilter; t.anisotropy = 4;
      for (let k = i; k < n; k += btns.length) { planes[k].u.uTex.value = t; gsap.to(planes[k].u.uOn, { value: 1, duration: CALM ? 0.3 : 0.8, onComplete: () => { if (!on) draw(); } }); } });
    scene.add(m);
    planes.push({ m, u });
  }
  let off = 0, vel = 0, target = null, drag = null, moved = false, hover = false, inView = false, on = false, last = 0, bw = 1, visW = 1;
  const dir = RTL ? -1 : 1;
  function size() {
    const w = box.clientWidth, h = box.clientHeight;
    renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    visW = 2 * cam.position.z * Math.tan((cam.fov * Math.PI) / 360) * cam.aspect; bw = w;
  }
  size(); addEventListener('resize', size);
  const wrap = (x) => ((x % L) + L * 1.5) % L - L / 2;
  const front = () => { let best = 0, bd = 1e9; planes.forEach((p, i) => { const d = Math.abs(wrap(i * STEP + off)); if (d < bd) { bd = d; best = i; } }); return best; };
  function bring(i) { target = off - wrap(i * STEP + off); }
  function frame(now) {
    if (!on) return;
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now;
    if (!drag) {
      if (target !== null) { off += (target - off) * 0.1; if (Math.abs(target - off) < 0.002) { off = target; if (!hover) target = null; } vel = 0; }
      else { off += vel; vel *= 0.93; if (!CALM && !hover && Math.abs(vel) < 0.002) off -= dir * 0.22 * dt; }
    }
    draw();
  }
  function draw() {
    const v = CALM ? 0 : clamp(Math.abs(vel) * 6 + Math.abs(velocity) * 0.004, 0, 1);
    planes.forEach((p, i) => { p.u.uX.value = wrap(i * STEP + off); p.u.uCurve.value = 0.09 + v * 0.05; p.u.uShift.value = v * 0.012; });
    renderer.render(scene, cam);
  }
  const setOn = () => { const want = inView && !document.hidden; if (want !== on) { on = want; if (on) { last = performance.now(); requestAnimationFrame(frame); } } };
  new IntersectionObserver((e) => { inView = e[0].isIntersecting; setOn(); }, { rootMargin: '100px' }).observe(box);
  document.addEventListener('visibilitychange', setOn);
  // Page scroll nudges the strip, unless the visitor is holding it
  if (!CALM) addEventListener('scroll', () => { if (inView && !drag && !hover && target === null) vel -= dir * velocity * 0.0006; }, { passive: true });
  box.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hover = true; });
  box.addEventListener('pointerleave', () => { hover = false; });
  box.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, off, lx: e.clientX }; moved = false; target = null; });
  addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 6) moved = true;
    off = drag.off + dx * visW / bw; vel = (e.clientX - drag.lx) * visW / bw; drag.lx = e.clientX;
  });
  addEventListener('pointerup', (e) => {
    if (!drag) return;
    drag = null;
    if (CALM) vel = 0;
    if (moved) return;
    // A click: the screen under the pointer comes to the front; the front one opens enlarged
    const r = box.getBoundingClientRect(), x = ((e.clientX - r.left) / r.width - 0.5) * visW;
    let hit = -1; planes.forEach((p, i) => { if (Math.abs(wrap(i * STEP + off) - x) < PW / 2) hit = i; });
    if (hit < 0) return;
    if (hit === front()) btns[hit % btns.length].click(); else bring(hit);
  });
  list.addEventListener('focusin', (e) => { const i = btns.indexOf(e.target.closest('.shot-btn')); if (i > -1) { box.classList.add('kb'); bring(i); } });
  list.addEventListener('focusout', () => box.classList.remove('kb'));
  document.querySelectorAll('[data-scroll]').forEach((b) => b.addEventListener('click', () => bring((front() + Number(b.dataset.scroll) * dir + n) % n)));
  root.classList.add('gl-gallery');
}

const zone = document.querySelector('.gl-zone'), film = document.querySelector('.film');
if (zone && film && zone.querySelector('.hero')) {
  try { await startFilm(zone, film); } catch (e) { console.warn('film off:', e); root.classList.remove('gl'); }
}
try { startGallery(); } catch (e) { console.warn('gallery off:', e); }
root.classList.add('gl-ready');
ScrollTrigger.refresh();
