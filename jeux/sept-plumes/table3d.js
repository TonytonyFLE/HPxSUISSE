// TABLE 3D : le bureau d'Ammann, les élèves derrière, les plumes qui montent en escalier.
// make() rend null sans WebGL : scene.js montre alors les plumes à plat.
// Repère : dessus du bureau y = 0, élèves derrière (z négatif), caméra devant (z positif).
const Table3D = { make(el, { onImage } = {}) {
  if (!window.THREE) return null; const T = THREE; let R;
  try { R = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); } catch { return null; }
  const calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let pr = Math.min(devicePixelRatio || 1, 2); R.setPixelRatio(pr); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; el.prepend(R.domElement);
  const sc = new T.Scene(); sc.background = new T.Color('#1a120c');
  const cam = new T.PerspectiveCamera(36, 1, .1, 120);
  sc.add(new T.HemisphereLight('#fff1dc', '#7a6350', 2.0));
  const sol = new T.DirectionalLight('#ffd9a0', 2.1); sol.position.set(-6, 9, 6); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -.0008; sol.shadow.normalBias = .02;
  Object.assign(sol.shadow.camera, { left: -8, right: 8, top: 6, bottom: -4, near: 1, far: 26 }); sc.add(sol);

  /* ----- Outils ----- */
  const net = t => { t.colorSpace = T.SRGBColorSpace; t.magFilter = T.NearestFilter; t.anisotropy = R.capabilities.getMaxAnisotropy(); return t; };
  const toile = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = net(new T.CanvasTexture(c)); f(c.getContext('2d'), w, h, t); return t; };
  const image = (n, f) => { const i = new Image(); i.onload = () => f(i); i.src = 'img/' + n; };
  const mat = (color, o = {}) => new T.MeshLambertMaterial({ color, ...o });
  const boite = (w, h, d, m) => { const b = new T.Mesh(new T.BoxGeometry(w, h, d), m); b.castShadow = b.receiveShadow = true; return b; };
  const tw = new Set(); let marcheOn = true;
  const anim = (ms, f) => calme || !marcheOn ? (f(1), Promise.resolve()) : new Promise(r => tw.add({ ms, f, r, t: 0 }));
  const doux = t => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;

  /* ----- Salle et bureau ----- */
  const fond = new T.Mesh(new T.PlaneGeometry(48, 27), new T.MeshBasicMaterial({ color: '#b9ab9b' })); fond.position.set(0, 3.6, -17); sc.add(fond);
  image('salle.webp', i => { const t = net(new T.Texture(i)); t.needsUpdate = true; fond.material.map = t; fond.material.needsUpdate = true; });
  const bois = toile(512, 256, (g, w) => { for (let k = 0; k < 4; k++) { g.fillStyle = ['#5c2f1a', '#66361f', '#572b17', '#61331c'][k]; g.fillRect(0, k * 64, w, 64); for (let i = 0; i < 30; i++) { g.fillStyle = i % 2 ? '#43200f66' : '#8a4c2c44'; g.fillRect((i * 97 + k * 53) % w, k * 64 + (i * 13) % 60, 60 + i * 7 % 90, 2); } g.fillStyle = '#35180b'; g.fillRect(0, k * 64, w, 3); } });
  bois.wrapS = bois.wrapT = T.RepeatWrapping; bois.repeat.set(3, 1.5);
  const dessus = boite(24, .22, 4.4, mat('#fff', { map: bois })); dessus.position.y = -.11; sc.add(dessus);
  const bord = boite(24, .1, .1, mat('#d9a653', { emissive: '#4a2f0c' })); bord.position.set(0, -.06, 2.22); sc.add(bord);
  const facade = boite(24, 6, .2, mat('#3c1c0f')); facade.position.set(0, -3.2, 2); sc.add(facade);
  const nappe = new T.Mesh(new T.PlaneGeometry(6.6, 2.1).rotateX(-Math.PI / 2), mat('#fff', { map: toile(330, 105, (g, w, h) => { g.fillStyle = '#18265f'; g.fillRect(0, 0, w, h); g.strokeStyle = '#F2C46B'; g.lineWidth = 3; g.strokeRect(6.5, 6.5, w - 13, h - 13); g.lineWidth = 1; g.strokeRect(11.5, 11.5, w - 23, h - 23); }) })); nappe.position.set(0, .006, .75); nappe.receiveShadow = true; sc.add(nappe);

  /* ----- Plume : dessinée en pixels, puis courbée ----- */
  const dessinePlume = (col, metal) => toile(40, 96, g => {
    const pal = metal ? ['#8d99ab', '#c9d2df', '#f4f8ff'] : ['#cdbfa9', '#efe6d6', '#ffffff'];
    for (let y = 0; y < 96; y++) {
      const v = y / 80; if (y > 80) { g.fillStyle = metal ? '#7d889b' : '#b59a6a'; g.fillRect(19, y, 2, 1); continue; }
      const l = Math.round(17 * Math.sin(Math.min(1, v * 1.25 + .04) * Math.PI * .62) * (v > .72 ? 1 - (v - .72) * 2.6 : 1)), d = Math.round(l * .78);
      for (let x = -l; x <= d; x++) {
        const rai = (y * 2 + Math.abs(x) * 2) % 11, trou = (y === 34 + Math.abs(x) >> 0 && x < -5) || (y === 58 - (x >> 1) && x > 5); if (trou) continue;
        g.fillStyle = Math.abs(x) >= (x < 0 ? l : d) - 1 ? pal[0] : rai < 3 ? pal[1] : pal[2]; g.fillRect(20 + x, y, 1, 1);
        if (col && v < .3 && (y + Math.abs(x) * .5) < 24) { g.globalAlpha = .82; g.fillStyle = col; g.fillRect(20 + x, y, 1, 1); g.globalAlpha = 1; }
      }
      g.fillStyle = metal ? '#7d889b' : '#b59a6a'; g.fillRect(19, y, 2, 1);
    }
  });
  const PG = new T.PlaneGeometry(.52, 1.25, 4, 12), pp = PG.attributes.position; for (let i = 0; i < pp.count; i++) { const x = pp.getX(i), y = pp.getY(i); pp.setZ(i, y * y * .22 - x * x * .5); pp.setX(i, x + y * y * .1); } PG.computeVertexNormals();
  const matP = {}, plumeMat = (col, metal) => matP[col + metal] ??= new T.MeshLambertMaterial({ map: dessinePlume(col, metal), alphaTest: .5, side: T.DoubleSide, emissive: metal ? '#5a6272' : '#857a66' });
  const jetons = {}, jeton = c => jetons[c] ??= (() => { const t = toile(128, 128, g => { g.fillStyle = '#24120B'; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill(); g.fillStyle = '#F2C46B'; g.beginPath(); g.arc(64, 64, 56, 0, 7); g.fill(); g.fillStyle = '#24120B'; g.font = '800 74px "Alegreya Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(c, 64, 69); }); t.magFilter = T.LinearFilter; return new T.SpriteMaterial({ map: t, depthTest: false }); })();
  function plume(col, metal) { const g = new T.Group(), m = new T.Mesh(PG, plumeMat(col, metal)); m.castShadow = true; g.add(m); g.userData.m = m; sc.add(g); return g; }

  /* ----- Écrin aux sept plumes d'argent ----- */
  const ecrin = new T.Group(); { const b = boite(2.7, .16, .95, mat('#7a4a22')); b.position.y = .08; const v = boite(2.54, .05, .8, mat('#6d1524')); v.position.y = .15; ecrin.add(b, v); }
  const argent = Array.from({ length: 7 }, (_, i) => { const p = plume('', true); p.scale.setScalar(.52); p.position.set(-1.05 + i * .35, .42, .02); p.rotation.set(-.95, 0, -.12); ecrin.add(p); return p; }); ecrin.position.set(0, 0, 1.6); sc.add(ecrin);

  /* ----- Bougies : les vies ----- */
  const lueur = toile(64, 64, g => { const r = g.createRadialGradient(32, 38, 2, 32, 32, 31); r.addColorStop(0, '#fff6d0'); r.addColorStop(.25, '#ffc95a'); r.addColorStop(.6, '#ff8a2a55'); r.addColorStop(1, '#ff8a2a00'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  const bougies = [0, 1, 2].map(i => { const g = new T.Group(), h = [.85, 1.1, .7][i], b = new T.Mesh(new T.CylinderGeometry(.14, .16, h, 18), mat('#f3e6c8', { emissive: '#4a3018' })), s = new T.Mesh(new T.CylinderGeometry(.27, .3, .06, 24), mat('#c08a3a')), f = new T.Sprite(new T.SpriteMaterial({ map: lueur, blending: T.AdditiveBlending, depthWrite: false })); b.position.y = h / 2 + .05; s.position.y = .03; b.castShadow = s.castShadow = true; f.position.y = h + .28; g.add(b, s, f); sc.add(g); return { g, f, h, on: true, k: 1 }; });
  const feu = new T.PointLight('#ffa347', 10, 9, 1.8); sc.add(feu);

  /* ----- Métronome ----- */
  const metro = new T.Group(), corps = new T.Mesh(new T.CylinderGeometry(.2, .52, 1.35, 4, 1).rotateY(Math.PI / 4), mat('#7a4022')), cadran = new T.Mesh(new T.PlaneGeometry(.34, .95), mat('#f0e2c0')), tige = new T.Group(), barre = boite(.035, 1.15, .035, mat('#d9dde4')), poids = boite(.17, .15, .08, mat('#e0b04a', { emissive: '#4a3208' }));
  corps.position.y = .68; corps.castShadow = true; cadran.position.set(0, .66, .31); cadran.rotation.x = -.17; barre.position.y = .58; poids.position.y = .86; tige.add(barre, poids); tige.position.set(0, .18, .44); tige.rotation.x = -.17; metro.add(corps, cadran, tige); sc.add(metro); let bat = { a: 0, b: 0, t0: 0, ms: 1000 };

  /* ----- Personnages ----- */
  const planche = (n, w, h) => toile(w, h, (g, _w, _h, t) => image(`${n}.webp`, i => { const s = document.createElement('canvas'); s.width = w; s.height = h; const q = s.getContext('2d'); q.drawImage(i, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#fff4dc'; q.fillRect(0, 0, w, h); for (let a = 0; a < 10; a++) g.drawImage(s, Math.cos(a * Math.PI / 5) * 2.4, Math.sin(a * Math.PI / 5) * 2.4); g.drawImage(i, 0, 0); t.needsUpdate = true; }));
  function perso(n, w, h, haut) { const t = planche(n, w, h), l = haut * (w / 4) / h, v = new T.Mesh(new T.PlaneGeometry(l, haut).translate(0, haut / 2, 0), new T.MeshBasicMaterial({ map: t, alphaTest: .45, side: T.DoubleSide })); t.repeat.x = .25; v.castShadow = true; v.position.y = -1.35; sc.add(v); return { v, t, pose(k) { t.offset.x = k * .25; } }; }
  const ammann = perso('ammann', 1200, 420, 4.5), mattia = perso('p-mattia', 1200, 250, 3.9); mattia.v.visible = false;
  let P = [];
  const plaque = (nom, col, moi) => { const t = toile(320, 96, g => { g.fillStyle = '#24120B'; g.fillRect(0, 0, 320, 96); g.fillStyle = moi ? '#F2C46B' : '#F7EAD2'; g.fillRect(6, 6, 308, 84); g.fillStyle = col; g.fillRect(6, 72, 308, 18); g.fillStyle = '#24120B'; g.font = '800 46px "Alegreya Sans",sans-serif'; g.textAlign = 'center'; g.fillText(nom, 160, 56, 290); }); t.magFilter = T.LinearFilter; return t; };
  let moiQ = -1;
  function nouvelle(j, moi = -1) {
    moiQ = moi; vider(); P.forEach(p => { sc.remove(p.p.v, p.pl); p.p.t.dispose(); p.main.forEach(m => sc.remove(m)); });
    P = j.map((q, i) => { const p = perso('p-' + q.perso, 1200, 250, 3.55), pl = new T.Mesh(new T.PlaneGeometry(1.25, .375), new T.MeshBasicMaterial({ map: plaque(q.nom, q.col, i === moi) })); pl.rotation.x = -.35; sc.add(pl); return { p, pl, col: q.col, main: [] }; });
    argent.forEach(a => { a.visible = true; }); vies(3); mattia.v.visible = false; ranger();
  }

  /* ----- Disposition : se resserre sur un écran étroit ----- */
  let W = 1, H = 1, mg = [0, 0, 0, 0], k = 1, frais = true;
  const X = i => { const n = P.length; return (n === 2 ? [-.9, 2.1] : n === 3 ? [-1.9, .5, 2.9] : [-2.2, -.4, 1.4, 3.2])[i] * k; };
  function ranger() {
    const lx = Math.max(80, W - mg[0] - mg[1]), ly = Math.max(80, H - mg[2] - mg[3]); k = Math.min(1, Math.max(.52, lx / ly / 1.75));
    const s = .62 + .38 * k; ammann.v.position.set(-4.1 * k, -1.35, -2.5); ammann.v.scale.setScalar(s); mattia.v.position.set(4.6 * k, -1.35, -2.2); mattia.v.scale.setScalar(s);
    metro.position.set(-3.75 * k, 0, -.3); metro.scale.setScalar(s); bougies.forEach((b, i) => { b.g.position.set((3.65 + i * .48) * k, 0, .85 + (i % 2) * .5); b.g.scale.setScalar(s); }); feu.position.set(4 * k, 1.7, 1.2); nappe.scale.x = Math.max(.6, k); ecrin.scale.setScalar(Math.max(.72, k));
    P.forEach((p, i) => { p.p.v.position.set(X(i), -1.35, -2.75 - (i % 2) * .12); p.p.v.scale.setScalar(s); p.pl.position.set(X(i), .17, -.55); p.pl.scale.setScalar(s); poserMain(p, i, true); });
    leve.forEach(o => { if (o.pose) o.g.position.copy(slot(o.i)); o.base = slot(o.i); });
  }
  const placeMain = (p, i, m, n) => new T.Vector3(X(i) + (m - (n - 1) / 2) * .3 * k, .05 + m * .012, -1.25);
  function poserMain(p, i, vite) { p.main.forEach((m, q) => { const b = placeMain(p, i, q, p.main.length), a = m.position.clone(); m.rotation.set(-Math.PI / 2, 0, (q - (p.main.length - 1) / 2) * -.12); if (vite) m.position.copy(b); else anim(260, t => m.position.lerpVectors(a, b, doux(t))); }); }
  function mains(l) { P.forEach((p, i) => { while (p.main.length > l[i]) sc.remove(p.main.pop()); while (p.main.length < l[i]) { const m = plume(p.col); m.scale.setScalar(.62); m.position.set(0, .3, 1); p.main.push(m); } poserMain(p, i); }); }

  // Signes d'un camarade : sa première plume frémit (1), puis monte à côté de lui (2)
  function signe(i, n) { const p = P[i], m = p?.main[0]; if (!p || (p.sg || 0) === n && !n) return; if ((p.sg || 0) !== n) p.p.pose(n === 2 ? 2 : 0); p.sg = n; if (!m) return; const a = m.position.clone(), ra = m.rotation.x; m.userData.t0 = 0;
    anim(450, t => { if (p.main[0] !== m) return; const e = doux(t), b = n ? new T.Vector3(X(i) - .68 * k, n === 2 ? 1.45 : .75, -1.2) : placeMain(p, i, 0, p.main.length); m.position.lerpVectors(a, b, e); m.rotation.x = ra + ((n ? 0 : -Math.PI / 2) - ra) * e; }); }

  /* ----- Escalier de plumes ----- */
  let leve = [], tombees = [], total = 9;
  const slot = i => { const n = Math.max(total, 5), u = n > 1 ? i / (n - 1) : 0, x = (-2.3 + u * 5.6) * k; return new T.Vector3(x, 2.6 + u * .8, .35 - Math.abs(u - .5) * .3); };
  function vider() { [...leve, ...tombees].forEach(o => sc.remove(o.g, o.b)); leve = []; tombees = []; }
  function lever(p, c) {
    const q = P[p]; q.sg = 0; let g = q.main.shift(); if (!g) g = plume(q.col); poserMain(q, p);
    const b = new T.Sprite(jeton(c)); b.scale.setScalar(.5); b.renderOrder = 6; sc.add(b); const o = { g, b, c, i: leve.length, base: null, pose: false, ph: c * 1.7, gros: 1 }; o.base = slot(o.i); leve.push(o); leve.forEach(x => { x.gros = x === o ? 1 : 0; });
    const a = g.position.clone(), ra = g.rotation.clone(); q.p.pose(2); setTimeout(() => q.p.pose(0), 900);
    return anim(820, t => { const e = doux(t); g.position.lerpVectors(a, o.base, e); g.position.y += Math.sin(t * Math.PI) * .5; g.position.z += Math.sin(t * Math.PI) * .9; g.rotation.set(ra.x * (1 - e), e * Math.PI * 2, ra.z * (1 - e)); g.scale.setScalar(.62 + .38 * e); }).then(() => { g.rotation.set(0, 0, 0); o.pose = true; });
  }
  // Une plume révélée retombe devant (faute) ou se pose à droite de l'écrin (silence)
  function reveler(l, doucement) {
    return Promise.all(l.map(({ p, c }, i) => { const q = P[p], g = q.main.shift() || plume(q.col), b = new T.Sprite(jeton(c)); b.scale.setScalar(.42); b.renderOrder = 6; sc.add(b); const n = tombees.length, o = { g, b, pose: true, sol: true }; tombees.push(o); poserMain(q, p);
      const a = g.position.clone(), z = new T.Vector3(((doucement ? 1.75 : -1.75) + ((n * .37) % 1.3 - .4) * (doucement ? 1 : -1)) * k, .08 + n * .012, 1.05 + (n % 3) * .3), ph = i * .7;
      return anim(doucement ? 900 : 1250, t => { const e = doux(t); g.position.lerpVectors(a, z, e); g.position.y += Math.sin(Math.min(1, t * 1.1) * Math.PI) * (doucement ? .9 : 1.7); g.position.x += Math.sin(t * 9 + ph) * .28 * (1 - t); g.rotation.set(-Math.PI / 2 * e - (1 - e) * .8, 0, Math.sin(t * 8 + ph) * .7 * (1 - t) + ph); }); }));
  }

  /* ----- Effets ----- */
  function vies(n) { bougies.forEach((b, i) => { const on = i < n; if (b.on && !on && marcheOn) fumee(b.g.position.x, b.h + .2, b.g.position.z); b.on = on; }); }
  const grains = []; const grainT = toile(16, 16, g => { g.fillStyle = '#fff'; g.fillRect(4, 4, 8, 8); });
  const grain = (x, y, z, o) => { if (calme) return; const s = new T.Sprite(new T.SpriteMaterial({ map: grainT, color: o.col || '#fff', transparent: true, depthWrite: false, blending: o.add ? T.AdditiveBlending : T.NormalBlending })); s.position.set(x, y, z); s.scale.set(o.l || .08, o.h || .08, 1); sc.add(s); grains.push({ s, v: o.v, t: 0, d: o.d || 1, a: o.a || .9, g: o.g || 0 }); };
  const fumee = (x, y, z) => { for (let i = 0; i < 14; i++) grain(x, y, z, { col: '#b8b0a8', l: .12 + i * .012, h: .12 + i * .012, v: [Math.sin(i) * .15, .5 + i * .05, 0], d: 1.6, a: .55 }); };
  const eclat = (i, col = '#ffe6a0') => { const o = leve[i < 0 ? leve.length + i : i]; if (!o) return; for (let n = 0; n < 18; n++) { const a = n / 18 * 6.283; grain(o.base.x, o.base.y, o.base.z + .1, { col, add: 1, l: .07, h: .07, v: [Math.cos(a) * 1.3, Math.sin(a) * 1.3, 0], d: .7 }); } };
  let vent = 0;
  async function souffle(a, b) {
    mattia.v.visible = true; mattia.pose(0); const x = 4.6 * k; await anim(500, t => { mattia.v.position.x = x + (1 - doux(t)) * 2.5; }); mattia.pose(3); vent = 1;
    for (let i = 0; i < 46; i++) setTimeout(() => grain(5 * k, .3 + Math.random() * 3.2, -1 + Math.random() * 2.6, { col: '#fff6e0', l: .5 + Math.random() * .7, h: .025, v: [-7 - Math.random() * 4, (Math.random() - .5) * .5, 0], d: 1.3, a: .6 }), i * 28);
    const A = P[a]?.main[0], B = P[b]?.main[0], pa = A?.position.clone(), pb = B?.position.clone(); setTimeout(() => { argent[4].visible = false; }, 700);
    if (A && B) await anim(1500, t => { const e = doux(t); A.position.lerpVectors(pa, pb, e); B.position.lerpVectors(pb, pa, e); A.position.y += Math.sin(t * Math.PI) * 1.5; B.position.y += Math.sin(t * Math.PI) * .9; A.rotation.z = t * 9; B.rotation.z = -t * 7; }); else await anim(1500, () => {});
    if (A && B) { const i = P[a].main.indexOf(A), j = P[b].main.indexOf(B); [P[a].main[i], P[b].main[j]] = [B, A]; A.children[0].material = plumeMat(P[b].col); B.children[0].material = plumeMat(P[a].col); poserMain(P[a], a); poserMain(P[b], b); }
    vent = 0; mattia.pose(0); await anim(600, t => { mattia.v.position.x = x + doux(t) * 2.8; }); mattia.v.visible = false;
  }
  // Finale : Ammann recompte. Six plumes se lèvent, un vide reste.
  async function compter(cb) { cadre('ecrin'); argent[4].visible = false; await anim(900, () => {}); let n = 0; for (const p of argent) { if (!p.visible) { await anim(260, () => {}); continue; } cb?.(++n); await anim(300, t => { p.position.y = .42 + Math.sin(t * Math.PI) * .35; }); } await anim(500, () => {}); }
  function fete() { leve.forEach((o, i) => setTimeout(() => eclat(i), i * 90)); P.forEach(p => p.p.pose(2)); }

  /* ----- Caméra ----- */
  let plan = 'table', cv = new T.Vector3(0, 1.4, 0), cp = new T.Vector3(0, 3, 12);
  function cadre(n) { plan = n; }
  function camera(dt, t) {
    const lx = Math.max(.2, (W - mg[0] - mg[1]) / W), ly = Math.max(.2, (H - mg[2] - mg[3]) / H), tn = Math.tan(cam.fov * Math.PI / 360); let v, e, d;
    if (plan === 'ecrin') { v = new T.Vector3(0, .35, 1.6); e = .75; d = Math.max(1.5 / (tn * ly), 1.75 * k / (tn * W / H * lx)); }
    else { v = new T.Vector3(plan === 'table' ? .05 * k : 0, 1.42, 0); e = .17; d = Math.max(2.75 / (tn * ly), 5.35 * k / (tn * W / H * lx)); }
    const sw = calme || plan !== 'table' ? 0 : Math.sin(t * .00022) * .05, but = new T.Vector3(Math.sin(sw) * Math.cos(e) * d, Math.sin(e) * d, Math.cos(sw) * Math.cos(e) * d).add(v), s = calme || frais ? 1 : 1 - Math.exp(-dt * 3.2); frais = false;
    cv.lerp(v, s); cp.lerp(but, s); cam.position.copy(cp); cam.lookAt(cv); cam.setViewOffset(W, H, (mg[1] - mg[0]) / 2, (mg[3] - mg[2]) / 2, W, H); cam.updateMatrixWorld();
  }
  const taille = () => { W = el.clientWidth; H = el.clientHeight; if (!W || !H) return; R.setSize(W, H); cam.aspect = W / H; cam.updateProjectionMatrix(); ranger(); frais = true; }; new ResizeObserver(taille).observe(el); taille();

  /* ----- Boucle ----- */
  let av = performance.now(), lent = 0, nb = 0;
  R.setAnimationLoop(t => {
    const ms = Math.min(120, t - av); av = t; if (!marcheOn || !W || !H || !el.clientWidth) return; const dt = ms / 1000;
    for (const x of [...tw]) { x.t += ms / x.ms; x.f(Math.min(1, x.t)); if (x.t >= 1) { tw.delete(x); x.r(); } }
    const s = 1 - Math.exp(-dt * 8), fl = calme ? 0 : 1;
    leve.forEach(o => { if (o.pose) { o.g.position.set(o.base.x, o.base.y + Math.sin(t * .0016 + o.ph) * .07 * fl, o.base.z); o.g.rotation.set(vent * .3, Math.sin(t * .0011 + o.ph) * .35 * fl, Math.sin(t * .0013 + o.ph) * .08 * fl + vent * .5 * Math.sin(t * .02 + o.ph)); } const e = (o.gros ? .74 : .5) * (.72 + .28 * k); o.b.scale.setScalar(o.b.scale.x + (e - o.b.scale.x) * s); o.b.position.set(o.g.position.x, o.g.position.y - .78 * o.g.scale.x, o.g.position.z + .12); });
    P.forEach(p => { if (p.sg && p.main[0]) p.main[0].rotation.z = Math.sin(t * (p.sg === 2 ? .03 : .012)) * (p.sg === 2 ? .16 : .1) * fl; });
    tombees.forEach(o => o.b.position.set(o.g.position.x, o.g.position.y + .28, o.g.position.z + .1));
    bougies.forEach((b, i) => { b.k += ((b.on ? 1 : 0) - b.k) * s; const q = b.k * (.95 + (Math.sin(t * .011 + i * 2) * .07 + Math.sin(t * .023 + i) * .05) * fl); b.f.visible = b.k > .03; b.f.scale.set(q * .75, q * .95, 1); b.f.position.x = -vent * .15; }); feu.intensity = 10 * bougies.reduce((n, b) => n + b.k, 0) / 3;
    tige.rotation.z = bat.a + (bat.b - bat.a) * (.5 - Math.cos(Math.min(1, (performance.now() - bat.t0) / bat.ms) * Math.PI) / 2);
    for (let i = grains.length - 1; i >= 0; i--) { const g = grains[i]; g.t += dt / g.d; if (g.t >= 1) { sc.remove(g.s); g.s.material.dispose(); grains.splice(i, 1); continue; } g.s.position.x += g.v[0] * dt; g.s.position.y += g.v[1] * dt; g.s.material.opacity = g.a * (1 - g.t); }
    camera(dt, t); onImage?.(); R.render(sc, cam);
    // Appareil lent : moins de pixels, puis plus d'ombres
    if (++nb > 40) { lent = lent * .95 + ms * .05; if (nb > 160 && lent > 45) { nb = 0; lent = 0; if (pr > 1) { pr = 1; R.setPixelRatio(1); taille(); } else if (R.shadowMap.enabled) { sol.castShadow = false; R.shadowMap.enabled = false; } } }
  });
  return {
    nouvelle, mains, lever, reveler, vider, vies, souffle, compter, fete, eclat, cadre,
    signe, total(n) { total = n; }, ammann: n => ammann.pose(n), pose: (p, n) => P[p]?.p.pose(n),
    battre(i, ms) { const a = tige.rotation.z; bat = { a, b: i % 2 ? .42 : -.42, t0: performance.now(), ms }; },
    marges(g, d, h, b) { if ([g, d, h, b].some((x, i) => Math.abs(x - mg[i]) > 1)) { mg = [g, d, h, b]; ranger(); } },
    plumesArgent: () => argent.filter(a => a.visible).length,
    marche(on) { marcheOn = on; if (on) { taille(); } else for (const x of [...tw]) { x.f(1); tw.delete(x); x.r(); } }
  };
} };
