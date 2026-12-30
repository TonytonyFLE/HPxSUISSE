// TABLE 3D : le château vu de la télé. Couloirs en relief, six salles illustrées, pions debout, étoile, dés.
// make() rend null sans WebGL : tele.js dessine alors un plan à plat.
// Repère : 1 unité = 1 case. x = colonne - 4,5 ; z = ligne - 3 ; caméra toujours devant (z positif).
const Table3D = { make(el, { M }) {
  if (!window.THREE) return null; const T = THREE; let R;
  try { R = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); } catch { return null; }
  const calme = matchMedia('(prefers-reduced-motion:reduce)').matches, PI = Math.PI;
  let pr = Math.min(devicePixelRatio || 1, 2); R.setPixelRatio(pr); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; el.prepend(R.domElement);
  const sc = new T.Scene(); sc.background = new T.Color('#0d0a12'); sc.fog = new T.Fog('#0d0a12', 16, 46);
  const cam = new T.PerspectiveCamera(34, 1, .1, 120); sc.add(cam);
  sc.add(new T.HemisphereLight('#fff1dc', '#6a5a70', 2.2));
  const sol = new T.DirectionalLight('#ffe0b0', 1.9); sol.position.set(-6, 13, 5); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -.0008; sol.shadow.normalBias = .02;
  Object.assign(sol.shadow.camera, { left: -8, right: 8, top: 7, bottom: -7, near: 2, far: 28 }); sc.add(sol);

  /* ----- Outils ----- */
  const charge = new T.TextureLoader(), cache = {}, net = t => { t.colorSpace = T.SRGBColorSpace; t.magFilter = T.NearestFilter; t.anisotropy = R.capabilities.getMaxAnisotropy(); return t; };
  const tex = n => cache[n] ??= net(charge.load('img/' + n));
  const toile = (w, h, f, lisse) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = net(new T.CanvasTexture(c)); if (lisse) t.magFilter = T.LinearFilter; f(c.getContext('2d'), w, h, t); return t; };
  const image = (n, f) => { const i = new Image(); i.onload = () => f(i); i.src = 'img/' + n; };
  const mat = (color, o = {}) => new T.MeshLambertMaterial({ color, ...o });
  const boite = (w, h, d, m) => { const b = new T.Mesh(new T.BoxGeometry(w, h, d), m); b.castShadow = b.receiveShadow = true; return b; };
  const tw = new Set(); let marcheOn = true;
  const anim = (ms, f) => calme || !marcheOn ? (f(1), Promise.resolve()) : new Promise(r => tw.add({ ms, f, r, t: 0 }));
  const doux = t => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
  const POLICE = '"Alegreya Sans",sans-serif';

  /* ----- Table et cadre ----- */
  const bois = toile(512, 512, (g, w) => { for (let k = 0; k < 8; k++) { g.fillStyle = ['#3a2418', '#40291b', '#352015', '#3d2619'][k % 4]; g.fillRect(0, k * 64, w, 64); for (let i = 0; i < 26; i++) { g.fillStyle = i % 2 ? '#2c1a1155' : '#5a3b2744'; g.fillRect((i * 97 + k * 53) % w, k * 64 + (i * 13) % 60, 60 + i * 7 % 90, 2); } g.fillStyle = '#1c100a'; g.fillRect(0, k * 64, w, 3); g.fillRect((k * 197) % w, k * 64, 3, 64); } });
  bois.wrapS = bois.wrapT = T.RepeatWrapping; bois.repeat.set(9, 9);
  const table = new T.Mesh(new T.PlaneGeometry(90, 90), mat('#fff', { map: bois })); table.rotation.x = -PI / 2; table.position.y = -.42; table.receiveShadow = true; sc.add(table);
  const fond = boite(10.9, .3, 7.9, mat('#4b2f1d')); fond.position.y = -.25; sc.add(fond);
  [[0, 3.78, 10.9, .3], [0, -3.78, 10.9, .3], [5.28, 0, .3, 7.3], [-5.28, 0, .3, 7.3]].forEach(([x, z, w, d]) => { const b = boite(w, .26, d, mat('#6b4327')); b.position.set(x, -.03, z); sc.add(b); const l = boite(w > 1 ? w - .5 : .05, .02, d > 1 ? d + .02 : .05, mat('#e8bb62', { emissive: '#5a3c10' })); l.position.set(x, .105, z); sc.add(l); });
  const lueur = toile(64, 64, g => { const r = g.createRadialGradient(32, 38, 2, 32, 32, 31); r.addColorStop(0, '#fff6d0'); r.addColorStop(.25, '#ffc95a'); r.addColorStop(.6, '#ff8a2a55'); r.addColorStop(1, '#ff8a2a00'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  const flammes = [[-6.6, -4.4, 1.2], [6.7, -4.6, .9], [7.2, -3.9, .6], [-6.8, 4.2, .8], [6.7, 4.1, 1.1]].map(([x, z, h], i) => { const b = new T.Mesh(new T.CylinderGeometry(.2, .23, h, 20), mat('#f3e6c8', { emissive: '#5a3a18' })); b.position.set(x, h / 2 - .42, z); b.castShadow = true; sc.add(b); const f = new T.Sprite(new T.SpriteMaterial({ map: lueur, blending: T.AdditiveBlending, depthWrite: false })); f.position.set(x, h - .2, z); f.userData.i = i; sc.add(f); if (i % 2 === 0) { const l = new T.PointLight('#ffa347', 9, 9, 1.8); l.position.set(x, h + .2, z); sc.add(l); } return f; });

  /* ----- Couloirs ----- */
  const ici = c => new T.Vector3(M.CASES[c].c - 4.5, 0, M.CASES[c].r - 3), FORMES = { I: [0, 2], L: [0, 1], T: [0, 1, 3], X: [0, 1, 2, 3] };
  const tranche = mat('#3a2a20'), GT = new T.BoxGeometry(.98, .13, .98), JG = new T.CylinderGeometry(.3, .33, .07, 32);
  // Pastilles : une couleur et un signe par type de case
  const icone = { salle(g) { g.fillStyle = '#C8382C'; g.fillRect(30, 56, 68, 34); g.fillRect(38, 90, 52, 8); g.fillRect(98, 62, 16, 10); g.fillStyle = '#F2C46B'; g.fillRect(30, 48, 68, 12); g.fillStyle = '#F7EAD2'; g.fillRect(48, 26, 6, 14); g.fillRect(62, 20, 6, 20); g.fillRect(76, 26, 6, 14); }, toilettes(g) { g.fillStyle = '#bfe6ff'; g.beginPath(); g.arc(64, 56, 30, PI, 0); g.lineTo(94, 100); g.lineTo(82, 90); g.lineTo(73, 102); g.lineTo(64, 90); g.lineTo(54, 102); g.lineTo(45, 90); g.lineTo(34, 100); g.fill(); g.fillStyle = '#142052'; g.fillRect(49, 50, 9, 13); g.fillRect(70, 50, 9, 13); } };
  const PAST = { or: ['#F2C46B', '#24120B', '+' + M.OR], vent: ['#C8382C', '#fff', '−' + M.VENT], surprise: ['#7E4BC4', '#fff', '?'] }, pasts = {};
  const pastille = k => pasts[k] ??= [mat(PAST[k]?.[0] || '#4C6FD6'), mat('#fff', { map: toile(128, 128, (g, w, h, t) => {
    const p = PAST[k]; g.fillStyle = '#24120B'; g.fillRect(0, 0, w, h); g.fillStyle = p?.[0] || '#1b2c6e'; g.beginPath(); g.arc(64, 64, 58, 0, 7); g.fill(); g.strokeStyle = p ? '#ffffff88' : '#F2C46B'; g.lineWidth = 6; g.stroke();
    if (p) { g.fillStyle = p[1]; g.font = `800 74px ${POLICE}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(p[2], 64, 70); } else if (icone[k]) icone[k](g); else image(`i-${k}.png`, i => { g.imageSmoothingEnabled = false; g.drawImage(i, 24, 24, 80, 80); t.needsUpdate = true; });
  }, true) }), tranche];
  const cases = M.CASES.map((k, c) => {
    const d = M.VOISIN[c].flatMap((v, i) => v >= 0 ? [i] : []); let f = 'I', o = 0; for (const x in FORMES) for (let q = 0; q < 4; q++) if (FORMES[x].length === d.length && FORMES[x].every(y => d.includes((y + q) % 4))) { f = x; o = q; }
    const g = new T.Group(), b = new T.Mesh(GT, [tranche, tranche, mat('#fff', { map: tex(`t-${f}.png`) }), tranche, tranche, tranche]); b.castShadow = b.receiveShadow = true; b.rotation.y = -o * PI / 2; const j = new T.Mesh(JG, pastille(k.type === 'porte' ? 'salle' : k.type)); j.position.y = .09; j.rotation.y = PI / 2; j.receiveShadow = true; g.add(b, j); g.position.copy(ici(c)); sc.add(g); return { g, j };
  });
  // CylinderGeometry : le dessin du dessus regarde vers +x, d'où le quart de tour ci-dessus.

  /* ----- Salles : panneaux illustrés, inclinés vers la caméra ----- */
  const PG = k => toile(512, 512, (g, w, h, t) => {
    g.fillStyle = '#24120B'; g.fillRect(0, 0, w, h); const nom = M.SALLES[k].nom, cours = !!M.SALLES[k].jeux;
    const bande = () => { g.fillStyle = cours ? '#F2C46B' : '#142052'; g.fillRect(14, 408, 484, 90); g.strokeStyle = cours ? '#fff0c8' : '#C79E73'; g.lineWidth = 6; g.strokeRect(17, 411, 478, 84); g.fillStyle = cours ? '#24120B' : '#F7EAD2'; g.font = `800 ${nom.length > 14 ? 50 : 62}px ${POLICE}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(nom, 256, 456, 460); };
    bande(); image(`v-${k}.webp`, i => { const s = i.height * .98; g.drawImage(i, (i.width - s * 1.2) / 2, i.height * .02, s * 1.2, s, 14, 14, 484, 396); bande(); t.needsUpdate = true; });
  }, true);
  const lieu = k => new T.Vector3(M.PLACES[k].c - 4.5, .2, M.PLACES[k].r - 3), salles = {};
  Object.keys(M.SALLES).forEach(k => { const g = new T.Group(), s = boite(1.92, .16, 1.92, [tranche, tranche, mat('#fff', { map: PG(k) }), tranche, tranche, tranche]); s.rotation.x = .16; g.add(s); sc.add(g); salles[k] = { g, s, ph: 0 }; });
  const portes = l => M.CASES.forEach((k, c) => { if (k.type === 'porte') cases[c].j.material = pastille(l[k.place]); });
  function poserSalles(l) { l.forEach((k, i) => salles[k].g.position.copy(lieu(i))); portes(l); }
  async function bougerSalles(l) { suivi = -1; const a = l.map(k => salles[k].g.position.clone()); await anim(1500, t => { const e = doux(t); l.forEach((k, i) => { const b = lieu(i), g = salles[k].g; g.position.lerpVectors(a[i], b, e); const loin = a[i].distanceTo(b) > .1; if (loin) { g.position.y += Math.sin(t * PI) * (i % 2 ? 1.6 : 2.2); g.rotation.y = Math.sin(t * PI) * .5 * (i % 2 ? 1 : -1); } }); }); poserSalles(l); }

  /* ----- Repères de choix ----- */
  const cadreG = (() => { const s = new T.Shape(), a = .48, b = .39; s.moveTo(-a, -a); s.lineTo(a, -a); s.lineTo(a, a); s.lineTo(-a, a); s.closePath(); const h = new T.Path(); h.moveTo(-b, -b); h.lineTo(-b, b); h.lineTo(b, b); h.lineTo(b, -b); h.closePath(); s.holes.push(h); return new T.ShapeGeometry(s).rotateX(-PI / 2); })();
  const reperes = [0, 1, 2].map(() => { const m = new T.Mesh(cadreG, new T.MeshBasicMaterial({ color: '#7fe3ff', transparent: true, depthWrite: false })); m.visible = false; m.renderOrder = 3; sc.add(m); return m; });
  const choix = (l = []) => reperes.forEach((m, i) => { m.visible = !!l[i]; if (l[i]) { m.position.copy(ici(l[i].c)); m.position.y = .15; } });

  /* ----- Étoile ----- */
  const etoile = new T.Group(); { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i * PI / 5, r = i % 2 ? .15 : .34; s[i ? 'lineTo' : 'moveTo'](Math.sin(a) * r, Math.cos(a) * r); } s.closePath(); const m = new T.Mesh(new T.ExtrudeGeometry(s, { depth: .09, bevelEnabled: true, bevelSize: .025, bevelThickness: .03, bevelSegments: 2 }).translate(0, 0, -.045), mat('#ffd34d', { emissive: '#a86a00' })); m.castShadow = true; const h = new T.Sprite(new T.SpriteMaterial({ map: lueur, blending: T.AdditiveBlending, depthWrite: false, opacity: .8 })); h.scale.setScalar(1.7); const l = new T.PointLight('#ffd060', 5, 4, 1.6); etoile.add(m, h, l); etoile.userData = { m, h }; sc.add(etoile); }
  let etC = 0; const etY = 1.05, ouEtoile = c => { const v = ici(c); v.y = etY; return v; };
  function poserEtoile(c) { etC = c; etoile.position.copy(ouEtoile(c)); }
  async function volerEtoile(c) { const a = etoile.position.clone(), b = ouEtoile(c); etC = c; await anim(1300, t => { const e = doux(t); etoile.position.lerpVectors(a, b, e); etoile.position.y += Math.sin(t * PI) * 2.2; }); eclats(b, '#ffe6a0'); }

  /* ----- Pions ----- */
  let P = [], actif = -1; const anneau = new T.Mesh(new T.RingGeometry(.34, .43, 40).rotateX(-PI / 2), new T.MeshBasicMaterial({ color: '#fff', transparent: true, depthWrite: false })); anneau.visible = false; sc.add(anneau);
  const planche = n => toile(1200, 250, (g, w, h, t) => image(`p-${n}.webp`, i => { const s = document.createElement('canvas'); s.width = w; s.height = h; const q = s.getContext('2d'); q.drawImage(i, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#fff4dc'; q.fillRect(0, 0, w, h); for (let a = 0; a < 12; a++) g.drawImage(s, Math.cos(a * PI / 6) * 3.4, Math.sin(a * PI / 6) * 3.4); g.drawImage(i, 0, 0); t.needsUpdate = true; }));
  const PP = new T.PlaneGeometry(1.44, 1.2).translate(0, .6, 0);
  function pions(j) {
    P.forEach(p => { sc.remove(p.g); p.t.dispose(); });
    P = j.map(q => { const g = new T.Group(), t = planche(q.perso), col = M.MAISONS[q.maison].col, s = new T.Mesh(new T.CylinderGeometry(.27, .3, .1, 36), mat(col)), b = new T.Mesh(new T.CylinderGeometry(.305, .32, .045, 36), mat('#F2C46B')), v = new T.Mesh(PP, new T.MeshBasicMaterial({ map: t, alphaTest: .45, side: T.DoubleSide })); t.repeat.x = .25; s.position.y = .07; b.position.y = .02; v.position.y = .1; g.add(b, s, v); g.traverse(o => { o.castShadow = true; }); sc.add(g); return { g, v, t, pos: q.pos, dir: null, pose: 0, b: null }; });
    placer(j.map(q => q.pos), true);
  }
  const place = i => { const p = P[i], l = P.map((_, k) => k).filter(k => P[k].pos === p.pos), v = ici(p.pos), n = l.length, k = l.indexOf(i); v.y = .13; if (n > 1) { v.x += (k - (n - 1) / 2) * (n > 2 ? .3 : .42); v.z += (k % 2 ? .16 : -.12); } return v; };
  function placer(l, direct) { l.forEach((c, i) => { P[i].pos = c; }); P.forEach((p, i) => { p.b = place(i); if (direct) p.g.position.copy(p.b); }); }
  function pas(i, c, ms = 330) { const p = P[i]; const a = p.g.position.clone(), b = ici(c); b.y = .13; p.pos = c; p.dir = [b.x - a.x, b.z - a.z]; P.forEach((q, k) => { q.b = place(k); }); p.pas = 1; return anim(ms, t => { p.g.position.lerpVectors(a, b, t); p.g.position.y = .13 + Math.sin(t * PI) * .36; }).then(() => { p.pas = 0; }); }
  async function vole(l) { const A = l.map(e => P[e.p].g.position.clone()); l.forEach(e => { P[e.p].pos = e.c; P[e.p].pas = 1; }); P.forEach((q, k) => { q.b = place(k); }); suivi = -1; await anim(1400, t => { const e = doux(t); l.forEach((x, i) => { const p = P[x.p]; p.g.position.lerpVectors(A[i], p.b, e); p.g.position.y += Math.sin(t * PI) * (2.2 + i * .7); p.g.rotation.y = t * PI * 4; }); }); l.forEach(x => { P[x.p].g.rotation.y = 0; P[x.p].pas = 0; }); }

  /* ----- Dés ----- */
  const chiffre = n => mat('#fff', { emissive: '#3a2a10', map: toile(128, 128, g => { g.fillStyle = '#F2C46B'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#8a5a26'; g.lineWidth = 10; g.strokeRect(5, 5, 118, 118); g.fillStyle = '#24120B'; g.font = `800 96px ${POLICE}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, 64, 71); }, true) });
  const faces = [1, 2, 3, 4, 5, 6].map(chiffre), N = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map(a => new T.Vector3(...a)), VERS = [[0, -PI / 2, 0], [0, PI / 2, 0], [PI / 2, 0, 0], [-PI / 2, 0, 0], [0, 0, 0], [0, PI, 0]];
  const devant = new T.Group(); devant.position.set(0, -1.15, -8.2); devant.visible = false; cam.add(devant); const dd = [0, 1].map(() => { const d = new T.Mesh(new T.BoxGeometry(1, 1, 1), faces); devant.add(d); return d; }); let tourne = false;
  const faceA = n => new T.Quaternion().setFromEuler(new T.Euler(.22, -.28, 0)).multiply(new T.Quaternion().setFromEuler(new T.Euler(...VERS[n - 1])));
  function des(on, n = 1) { tourne = on; devant.visible = on; dd[1].visible = n > 1; dd[0].position.x = n > 1 ? -.75 : 0; dd[1].position.x = .75; dd.forEach(d => { d.position.y = 0; }); if (on && calme) dd.forEach(d => d.quaternion.copy(faceA(6))); }
  async function lance(l) { des(true, l.length); tourne = false; const A = dd.map(d => d.quaternion.clone()), x = new T.Vector3(.6, 1, .3).normalize(), q = new T.Quaternion(); await anim(900, t => { const e = 1 - (1 - t) ** 3; l.forEach((n, i) => { dd[i].quaternion.copy(A[i]).slerp(faceA(n), e).premultiply(q.setFromAxisAngle(x, (1 - e) * (10 + i * 3))); dd[i].position.y = Math.abs(Math.cos(t * PI * 2.5)) * (1 - t) * 1.1; }); }); }

  /* ----- Effets ----- */
  const grains = [], grainT = toile(16, 16, g => { g.fillStyle = '#fff'; g.fillRect(4, 4, 8, 8); });
  function eclats(v, col = '#ffe6a0', n = 22) { if (calme) return; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, s = new T.Sprite(new T.SpriteMaterial({ map: grainT, color: col, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); s.position.copy(v); s.scale.setScalar(.13); sc.add(s); grains.push({ s, v: [Math.cos(a) * 1.5, 1.4 + (i % 3) * .5, Math.sin(a) * 1.5], t: 0 }); } }
  const eclatPion = (i, col) => { const v = P[i].g.position.clone(); v.y = .8; eclats(v, col); };

  /* ----- Caméra ----- */
  const c = { v: new T.Vector3(), e: 1, d: 20 }; let suivi = -1, W = 1, H = 1, mg = [0, 0, 0, 0], frais = true;
  const coins = [-5.45, 5.45].flatMap(x => [-3.9, 3.9].map(z => new T.Vector3(x, .1, z)));
  function recul(e) { const lx = Math.max(.2, (W - mg[0] - mg[1]) / W), ly = Math.max(.2, (H - mg[2] - mg[3]) / H), tn = Math.tan(cam.fov * PI / 360), asp = W / H; let d = 4; for (const k of coins) { const p = Math.sin(e) * k.y + Math.cos(e) * k.z, u = Math.cos(e) * k.y - Math.sin(e) * k.z; d = Math.max(d, p + Math.abs(k.x) / (tn * asp * lx), p + Math.abs(u) / (tn * ly)); } return d; }
  function camera(dt) {
    const large = W - mg[0] - mg[1] > (H - mg[2] - mg[3]) * 1.3, e = large ? .98 : 1.25; let b = { v: new T.Vector3(0, 0, .1), e, d: recul(e) * 1.01 };
    if (suivi >= 0 && P[suivi]) { const v = P[suivi].g.position.clone(); v.y = .35; v.x = Math.max(-3.4, Math.min(3.4, v.x)); v.z = Math.max(-2.2, Math.min(2, v.z)); b = { v, e: .8, d: recul(.98) * .56 }; }
    const s = calme || frais ? 1 : 1 - Math.exp(-dt * 3.4); frais = false; c.e += (b.e - c.e) * s; c.d += (b.d - c.d) * s; c.v.lerp(b.v, s);
    cam.position.set(0, Math.sin(c.e), Math.cos(c.e)).multiplyScalar(c.d).add(c.v); cam.lookAt(c.v); cam.setViewOffset(W, H, (mg[1] - mg[0]) / 2, (mg[3] - mg[2]) / 2, W, H); cam.updateMatrixWorld();
  }
  const taille = () => { W = el.clientWidth; H = el.clientHeight; if (!W || !H) return; R.setSize(W, H); cam.aspect = W / H; cam.updateProjectionMatrix(); frais = true; }; new ResizeObserver(taille).observe(el); taille();

  /* ----- Boucle ----- */
  let av = performance.now(), lent = 0, nb = 0; const w = new T.Vector3();
  R.setAnimationLoop(t => {
    const ms = Math.min(120, t - av); av = t; if (!marcheOn || !W || !H || !el.clientWidth) return; const dt = ms / 1000;
    for (const x of [...tw]) { x.t += ms / x.ms; x.f(Math.min(1, x.t)); if (x.t >= 1) { tw.delete(x); x.r(); } }
    if (tourne && !calme) dd.forEach((d, i) => { d.rotateX(dt * (2.4 + i)); d.rotateY(dt * 3.3); });
    P.forEach((p, i) => {
      if (!p.pas) { p.g.position.lerp(w.copy(p.b), calme ? 1 : 1 - Math.exp(-dt * 6)); }
      let n = p.pose; if (!n && p.pas && p.dir && p.dir[1] < -.3) n = 1; p.t.offset.x = n * .25; p.v.rotation.x = -Math.max(0, c.e - .55) * .8;
      if (i === actif) { anneau.position.set(p.g.position.x, .155, p.g.position.z); anneau.scale.setScalar(1 + Math.sin(t * .005) * .08); }
    });
    anneau.visible = actif >= 0 && !!P[actif]; if (!calme) { etoile.userData.m.rotation.y = t * .0018; etoile.userData.m.position.y = Math.sin(t * .0025) * .07; }
    const occ = P.some(p => p.pos === etC); etoile.userData.m.position.y += occ ? .45 : 0;
    reperes.forEach(m => { m.material.opacity = .65 + Math.sin(t * .008) * .35; });
    flammes.forEach(f => { const k = calme ? 1 : .95 + Math.sin(t * .011 + f.userData.i * 2) * .07 + Math.sin(t * .023 + f.userData.i) * .05; f.scale.set(k, k * 1.25, 1); });
    for (let i = grains.length - 1; i >= 0; i--) { const g = grains[i]; g.t += dt / .9; if (g.t >= 1) { sc.remove(g.s); g.s.material.dispose(); grains.splice(i, 1); continue; } g.s.position.x += g.v[0] * dt; g.s.position.y += (g.v[1] - g.t * 4) * dt; g.s.position.z += g.v[2] * dt; g.s.material.opacity = 1 - g.t; }
    camera(dt); { const lx = (W - mg[0] - mg[1]) / W; devant.scale.setScalar(Math.min(1, W / H * lx * .9)); } sc.fog.near = c.d + 6; sc.fog.far = c.d + 38; R.render(sc, cam);
    // Appareil lent : moins de pixels, puis plus d'ombres
    if (++nb > 40) { lent = lent * .95 + ms * .05; if (nb > 160 && lent > 45) { nb = 0; lent = 0; if (pr > 1) { pr = 1; R.setPixelRatio(1); taille(); } else if (R.shadowMap.enabled) { sol.castShadow = false; R.shadowMap.enabled = false; } } }
  });
  return {
    pions, placer, pas, vole, des, lance, choix, poserEtoile, volerEtoile, poserSalles, bougerSalles, eclat: eclatPion,
    actif(i) { actif = i; }, suivre(i) { suivi = i; }, pose(i, n) { if (P[i]) P[i].pose = n; },
    marges(g, d, h, b) { mg = [g, d, h, b]; },
    ecran(i) { const v = P[i].g.position.clone(); v.y += 1.3; v.project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; },
    marche(on) { if (on === marcheOn) return; marcheOn = on; if (on) taille(); else for (const x of [...tw]) { x.f(1); tw.delete(x); x.r(); } }
  };
} };
