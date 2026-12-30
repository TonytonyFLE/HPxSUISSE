// DEUXIÈME LOT DE MINI-JEUX : dessins, vol et lunette sur le téléphone, scènes de la télé, tutoriels.
// Les règles sont dans moteur.js. Ici : `tele` (scènes), `manette` (écrans), `demos` et `essais` (tutoriels), `monte` (jeux dessinés sur un canevas).
const Lot2 = (() => {
  const M = Moteur, { esc, sprite, liste } = Avatars, MA = M.MAISONS, ENCRE = '#24120B', calme = matchMedia('(prefers-reduced-motion:reduce)');

  /* ---------- Dessins ---------- */
  const st = `stroke="${ENCRE}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`, or = '#F2C46B', bois = '#8a5a30', gris = '#aab2c8';
  const FORME = [
    c => `<path d="M26 8h12v14l14 26q3 10-8 10H20q-11 0-8-10l14-26z" fill="#e8f4ff" ${st}/><path d="M20 36h24l7 13q2 7-6 7H19q-8 0-6-7z" fill="${c}"/><path d="M26 8h12v14l14 26q3 10-8 10H20q-11 0-8-10l14-26z" fill="none" ${st}/><path d="M24 5h16v6H24z" fill="${bois}" ${st}/><circle cx="28" cy="46" r="3" fill="#fff8"/><circle cx="37" cy="42" r="2" fill="#fff8"/>`,
    c => `<path d="M10 12q12-5 22 2 10-7 22-2v40q-12-5-22 2-10-7-22-2z" fill="${c}" ${st}/><path d="M14 15q10-3 18 3v32q-8-6-18-3zM50 15q-10-3-18 3v32q8-6 18-3z" fill="#fff6dc" ${st} stroke-width="1.6"/><path d="M18 24q6-1 10 1M18 31q6-1 10 1M46 24q-6-1-10 1M46 31q-6-1-10 1" fill="none" ${st} stroke-width="1.6"/>`,
    c => `<circle cx="20" cy="20" r="12" fill="${c}" ${st}/><circle cx="20" cy="20" r="5" fill="#142052" ${st}/><path d="m28 28 26 26-5 5-5-5-4 4-5-5 3-4-15-15z" fill="${c}" ${st}/>`,
    c => `<path d="M32 4q9 10 4 17-4 4-8 0-5-7 4-17z" fill="#ffb648" ${st}/><path d="M22 24h20v28H22z" fill="${c}" ${st}/><path d="M22 24q3 9 6 4 3 10 7 0 4 6 7-4z" fill="#fff8"/><path d="M12 50h40l-5 9H17z" fill="${or}" ${st}/>`,
    c => `<path d="M34 5q-14 14-18 42h34Q45 24 34 5z" fill="${c}" ${st}/><path d="M34 5q8 0 12 9l-7 1" fill="${c}" ${st}/><path d="M18 38h29l3 9H16z" fill="${ENCRE}"/><path d="M28 38h9v9h-9z" fill="none" stroke="${or}" stroke-width="3"/><ellipse cx="32" cy="50" rx="27" ry="7" fill="${c}" ${st}/>`,
    c => `<circle cx="32" cy="9" r="5" fill="none" ${st}/><path d="M32 13q17 0 18 22 1 11 6 15H8q5-4 6-15 1-22 18-22z" fill="${c}" ${st}/><circle cx="32" cy="55" r="5" fill="${or}" ${st}/><path d="M22 22q-4 8-4 18" fill="none" stroke="#fff9" stroke-width="3" stroke-linecap="round"/>`,
    c => `<path d="M24 34h16q0 14 4 22-12 5-24 0 4-8 4-22z" fill="#fff6dc" ${st}/><path d="M6 36Q6 8 32 8t26 28q-26 8-52 0z" fill="${c}" ${st}/><circle cx="20" cy="24" r="5" fill="#fff"/><circle cx="37" cy="18" r="4" fill="#fff"/><circle cx="46" cy="29" r="4.500" fill="#fff"/>`,
    c => `<path d="m8 16 13 14L32 8l11 22 13-14-5 32H13z" fill="${c}" ${st}/><path d="M12 46h40v9H12z" fill="${or}" ${st}/><circle cx="32" cy="50" r="3" fill="#fff" ${st} stroke-width="1.6"/><circle cx="8" cy="15" r="3.500" fill="#fff" ${st}/><circle cx="32" cy="8" r="3.500" fill="#fff" ${st}/><circle cx="56" cy="15" r="3.500" fill="#fff" ${st}/>`,
    c => `<path d="M22 12q0-8 10-8t10 8" fill="none" ${st} stroke-width="3.600"/><path d="M18 12h28l4 8H14z" fill="${gris}" ${st}/><path d="M17 20h30v30H17z" fill="#ffe9a0" ${st}/><path d="M32 25q8 9 3 17-3 3-6 0-5-8 3-17z" fill="${c}" ${st}/><path d="M23 20v30M41 20v30" ${st}/><path d="M12 50h40v8H12z" fill="${gris}" ${st}/>`,
    c => `<path d="M44 24h6q9 0 9 9t-9 9h-7" fill="none" ${st} stroke-width="5"/><path d="M8 18h38v20q0 16-19 16T8 38z" fill="${c}" ${st}/><ellipse cx="27" cy="18" rx="19" ry="5" fill="#6b3a1e" ${st}/><path d="M21 11q-4-3 0-7M31 11q-4-3 0-7" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/>`,
    c => `<path d="M18 10h28q0 14-11 22 11 8 11 22H18q0-14 11-22-11-8-11-22z" fill="#e8f4ff" ${st}/><path d="M23 18h18q-3 7-9 12-6-5-9-12zM20 53q2-9 12-13 10 4 12 13z" fill="${c}"/><path d="M12 4h40v7H12zM12 53h40v7H12z" fill="${bois}" ${st}/>`,
    c => `<path d="M14 52q0-8 9-9h18q9 1 9 9v7H14z" fill="${bois}" ${st}/><circle cx="32" cy="27" r="21" fill="${c}" ${st}/><path d="M18 26q3-11 13-13" fill="none" stroke="#fffb" stroke-width="4" stroke-linecap="round"/><path d="m38 26 2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff"/>`
  ];
  const objet = o => `<svg class="ob" viewBox="0 0 64 64" role="img" aria-label="${M.FORMES[o[0]]}, ${M.TEINTES[o[1]].nom}">${FORME[o[0]](M.TEINTES[o[1]].col)}</svg>`;
  const coeur = on => `<svg class="coeur ${on ? '' : 'off'}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21S3 14.500 3 8.500A4.700 4.700 0 0 1 12 6.300a4.700 4.700 0 0 1 9 2.200C21 14.500 12 21 12 21z"/></svg>`, coeurs = v => `<span class="coeurs" aria-label="${v} cœurs">${[0, 1, 2].map(i => coeur(i < v)).join('')}</span>`;
  const anneau = '<i class="anneauI"></i>', bouclier = on => `<svg class="bouc ${on ? '' : 'off'}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l8 3v7c0 5-4 8-8 10-4-2-8-5-8-10V5z"/><path d="M12 6v11M8 11h8"/></svg>`, louche = on => `<svg class="louche ${on ? '' : 'off'}" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 3 11 14"/><ellipse cx="8" cy="17" rx="6" ry="4.500"/></svg>`;
  const motif = (k, c = '') => { const K = M.CONSTELLATIONS[k]; return `<svg class="motif ${c}" viewBox="-12 -12 124 124" role="img" aria-label="${K.nom}">${K.l.map(([a, b]) => `<line x1="${K.p[a][0]}" y1="${K.p[a][1]}" x2="${K.p[b][0]}" y2="${K.p[b][1]}"/>`).join('')}${K.p.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.500"/>`).join('')}</svg>`; };
  const orbe = '<div class="orbe"><i></i><i></i><i></i></div>';
  const caquelon = G => { const n = Math.min(1, G.verse / G.limite), trop = G.verse > G.limite; return `<svg class="caq ${trop ? 'trop' : ''}" viewBox="0 0 320 220" aria-hidden="true"><path d="M250 92q58-16 62 6 2 14-14 12l-46-2" fill="#8a2f1c" stroke="${ENCRE}" stroke-width="6"/><clipPath id="caqC"><path d="M44 62h224q0 120-58 128H102Q44 182 44 62z"/></clipPath><path d="M36 58h240q0 132-62 140H98Q36 190 36 58z" fill="#6b2416" stroke="${ENCRE}" stroke-width="6"/><g clip-path="url(#caqC)"><path d="M44 62h224v130H44z" fill="#2d100a"/><g class="niveau" style="--n:${n}"><path d="M40 0q28-9 56 0t56 0 56 0 56 0 56 0v150H40z" fill="#ffd45e"/><circle cx="96" cy="24" r="7" fill="#ffe9a0"/><circle cx="170" cy="36" r="5" fill="#ffe9a0"/><circle cx="222" cy="20" r="8" fill="#ffe9a0"/></g></g><path d="M30 50h252v14H30z" rx="7" fill="#a33a22" stroke="${ENCRE}" stroke-width="5"/>${trop ? `<path class="coule" d="M34 48q-10 30 4 60 8 14 14-2l2-40q30 6 60 0l3 74q8 18 16 0l2-72q40 6 72 0l2 104q9 18 18 0l2-104h24l3 52q8 14 16-2 8-40 2-70-8-18-120-18T34 48z" fill="#ffd45e" stroke="${ENCRE}" stroke-width="5"/>` : ''}<path d="M100 200h120l10 14H90z" fill="#4a4a55" stroke="${ENCRE}" stroke-width="5"/></svg>`; };

  /* ---------- Outils des canevas ---------- */
  let ici = null; // jeu dessiné en cours
  const cadre = cv => { const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1), W = Math.max(1, r.width), H = Math.max(1, r.height); if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); } const g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return { g, W, H }; };
  const image = k => { const i = new Image(); i.src = `img/p-${liste.includes(k) ? k : 'laura'}.webp`; return i; }, borne = (x, a, b) => Math.max(a, Math.min(b, x));
  function boucle(cv, f) { const j = { cv, vivant: true }; const pas = t => { if (!j.vivant || !cv.isConnected) { j.vivant = false; if (ici === j) ici = null; return; } f(t); requestAnimationFrame(pas); }; requestAnimationFrame(pas); return j; }
  const FL = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };
  // Au clavier, les flèches vont au jeu et plus à la caméra du plateau
  addEventListener('keydown', e => { if (FL[e.key] && ici?.vivant && ici.touche) { e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) ici.touche(FL[e.key], true); } }, true);
  addEventListener('keyup', e => { if (FL[e.key] && ici?.vivant && ici.touche) ici.touche(FL[e.key], false); }, true);

  /* ---------- Le slalom des cerceaux ---------- */
  const LX = 2.5, LY = [.9, 3, 5.1], VUE = 74;
  // o : parcours, maison, perso, t() seconde de vol (négative avant le départ), a { r, v }, envoi(etat), fini(etat), duree, essai
  function vol(cv, o) {
    const son = n => { if (!o.auto) Sons.joue(n); };
    const im = image(o.perso), col = MA[o.maison].col, e = { r: o.a.r, v: o.a.v, c: 1, h: 1, x: 0, y: LY[1], dx: 0, inv: 0, choc: 0, f: false, chute: 0 }, ecl = []; let i = 0, der = 0, envoi = 0; const t00 = o.t(); while (i < o.parcours.length && o.parcours[i].t < t00) i++;
    const dist = t => t <= 0 ? t * 13 : 13 * t + .17 * t * t, dit = f => { envoi = performance.now(); o.envoi({ r: e.r, v: e.v, t: Math.round(borne(o.t(), 0, o.duree) * 10) / 10, f }); };
    const arbres = Array.from({ length: 26 }, (_, k) => ({ z: k * 6 + 3, x: (k % 2 ? 1 : -1) * (7.5 + (k * 37 % 11)), s: 1.6 + (k * 13 % 7) / 5 }));
    function bouge([a, b]) { if (e.f) return; o.premier?.(); const c = borne(e.c + a, 0, 2), h = borne(e.h + b, 0, 2); if (c !== e.c || h !== e.h) { e.c = c; e.h = h; son('main'); } }
    const j = boucle(cv, now => {
      const { g, W, H } = cadre(cv), dt = Math.min(.05, der ? (now - der) / 1000 : .016), t = o.t(); der = now; const D = dist(t);
      const vx = (e.c - 1) * LX, vy = LY[e.h], x0 = e.x; e.x += (vx - e.x) * Math.min(1, dt * 14); e.y += (vy - e.y) * Math.min(1, dt * 14); e.dx += ((e.x - x0) / dt * .035 - e.dx) * .2; if (e.f && !e.v) { e.chute += dt; e.y -= dt * 7 * e.chute * 3; }
      if (o.auto) o.auto(e, t, i);
      // Passages : la case visée compte, pas le pixel
      while (!e.f && i < o.parcours.length && o.parcours[i].t <= t) {
        const q = o.parcours[i++]; if (q.k === 'anneau') { if (M.passe(q, e.c, e.h)) { e.r++; q.pris = true; son('or'); for (let k = 0; k < 14; k++) ecl.push({ x: e.x, y: e.y, a: k * .45, v: 2 + k % 3, t: 0 }); dit(false); } }
        else if (now > e.inv && !M.passe(q, e.c, e.h)) { e.v--; e.inv = now + 1300; e.choc = 1; q.casse = true; son('boum'); if (!o.auto) navigator.vibrate?.(180); if (o.essai) e.v = Math.max(1, e.v); if (!e.v) { e.f = true; dit(true); setTimeout(() => o.fini(e), 1300); } else dit(false); }
      }
      if (!e.f && t >= o.duree) { e.f = true; dit(true); setTimeout(() => o.fini(e), 900); }
      if (!e.f && now - envoi > 2000 && t > 0) dit(false);
      /* dessin */
      const s = calme.matches ? 0 : e.choc * 9; e.choc = Math.max(0, e.choc - dt * 2.6); g.save(); if (s) g.translate((Math.random() - .5) * s, (Math.random() - .5) * s);
      const F = Math.min(W * 1.15, H * .95), cz = 5.5, cx = e.x * .72, cy = 2.1 + e.y * .62, HY = H * .36, X = (x, z) => W / 2 + (x - cx) * F / (z + cz), Y = (y, z) => HY - (y - cy - .6) * F / (z + cz);
      let gr = g.createLinearGradient(0, 0, 0, HY); gr.addColorStop(0, '#2d4fa8'); gr.addColorStop(.6, '#7a9be0'); gr.addColorStop(1, '#ffd9a8'); g.fillStyle = gr; g.fillRect(-20, -20, W + 40, HY + 40);
      g.fillStyle = '#fff3cf'; g.beginPath(); g.arc(W * .72 - cx * 3, HY * .5, Math.min(W, H) * .055, 0, 7); g.fill();
      [['#8ea3d6', .30, 5, 0], ['#5f78b8', .2, 9, 2]].forEach(([c, a, p, d]) => { g.fillStyle = c; g.beginPath(); g.moveTo(-60, HY + 8); for (let k = 0; k <= 14; k++) { const x = -60 + k * (W + 120) / 14 - cx * p, h = HY * a * (.45 + .55 * Math.abs(Math.sin(k * 2.3 + d))); g.lineTo(x, HY - (k % 2 ? h : h * .35)); } g.lineTo(W + 60, HY + 8); g.fill(); });
      gr = g.createLinearGradient(0, HY, 0, H); gr.addColorStop(0, '#cfe0f7'); gr.addColorStop(1, '#f6fbff'); g.fillStyle = gr; g.fillRect(-20, HY, W + 40, H - HY + 30);
      g.fillStyle = '#a9c3ea'; for (let k = 13; k >= 0; k--) { const z = k * 6 - (D % 6); if (z < -4) continue; const y1 = Y(0, z), y2 = Y(0, z + 1.4); g.globalAlpha = .55; g.beginPath(); g.moveTo(X(-5, z), y1); g.lineTo(X(5, z), y1); g.lineTo(X(5, z + 1.4), y2); g.lineTo(X(-5, z + 1.4), y2); g.fill(); } g.globalAlpha = 1;
      const L = 156, prop = [];
      arbres.forEach(a => { const z = ((a.z - D) % L + L) % L - 4; if (z < VUE) prop.push({ z, f() { const u = F / (z + cz), x = X(a.x, z), y = Y(0, z); g.fillStyle = '#5b3a22'; g.fillRect(x - .12 * u, y - .7 * u, .24 * u, .7 * u); [[0, 1.25], [.8, 1], [1.6, .7]].forEach(([b, w]) => { g.fillStyle = '#2f6b54'; g.beginPath(); g.moveTo(x - w * a.s * .7 * u, y - (.5 + b) * a.s * .8 * u); g.lineTo(x, y - (2 + b) * a.s * .8 * u); g.lineTo(x + w * a.s * .7 * u, y - (.5 + b) * a.s * .8 * u); g.fill(); g.fillStyle = '#eef6ff'; g.beginPath(); g.moveTo(x - w * a.s * .28 * u, y - (1.4 + b) * a.s * .8 * u); g.lineTo(x, y - (2 + b) * a.s * .8 * u); g.lineTo(x + w * a.s * .28 * u, y - (1.4 + b) * a.s * .8 * u); g.fill(); }); } }); });
      const bloc = (x1, x2, y1, y2, z, c, c2, ep = 1.6) => { const a = X(x1, z), b = X(x2, z), h = Y(y2, z), k = Y(y1, z), a2 = X(x1, z + ep), b2 = X(x2, z + ep), h2 = Y(y2, z + ep), k2 = Y(y1, z + ep); g.fillStyle = c2; if (a2 > a) { g.beginPath(); g.moveTo(a, h); g.lineTo(a2, h2); g.lineTo(a2, k2); g.lineTo(a, k); g.fill(); } if (b2 < b) { g.beginPath(); g.moveTo(b, h); g.lineTo(b2, h2); g.lineTo(b2, k2); g.lineTo(b, k); g.fill(); } if (h2 > h) { } g.beginPath(); g.moveTo(a, h); g.lineTo(a2, h2); g.lineTo(b2, h2); g.lineTo(b, h); g.fill(); if (k2 < k) { g.beginPath(); g.moveTo(a, k); g.lineTo(a2, k2); g.lineTo(b2, k2); g.lineTo(b, k); g.fill(); } g.fillStyle = c; g.fillRect(a, h, b - a, k - h); g.strokeStyle = ENCRE; g.lineWidth = Math.max(1, .07 * F / (z + cz)); g.strokeRect(a, h, b - a, k - h); const u = F / (z + cz); if (u > 9) { g.strokeStyle = '#24120b44'; g.lineWidth = 1; g.beginPath(); for (let y = Math.ceil(y1); y < y2; y++) { g.moveTo(a, Y(y, z)); g.lineTo(b, Y(y, z)); for (let x = Math.ceil(x1) + (y & 1) * .5; x < x2; x += 1.4) { g.moveTo(X(x, z), Y(y, z)); g.lineTo(X(x, z), Y(Math.min(y + 1, y2), z)); } } g.stroke(); } };
      const neige = (x1, x2, y, z) => { const u = F / (z + cz); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(X(x1 - .1, z), Y(y - .25, z)); for (let k = 0; k <= 8; k++) g.lineTo(X(x1 + (x2 - x1) * k / 8, z), Y(y + .22 + (k % 2) * .12, z)); g.lineTo(X(x2 + .1, z), Y(y - .25, z)); g.fill(); };
      const tour = (c, z) => { const x = (c - 1) * LX; bloc(x - 1.12, x + 1.12, 0, 6.4, z, '#b8ab98', '#83776a', 1.8); const u = F / (z + cz); g.fillStyle = '#b23a2a'; g.strokeStyle = ENCRE; g.lineWidth = Math.max(1, .07 * u); g.beginPath(); g.moveTo(X(x - 1.45, z), Y(6.3, z)); g.lineTo(X(x, z), Y(9, z)); g.lineTo(X(x + 1.45, z), Y(6.3, z)); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#ffd76a'; [2.2, 4.4].forEach(y => g.fillRect(X(x - .28, z), Y(y + .5, z), .56 * u, .9 * u)); };
      const chevron = (y, haut, z) => { const u = F / (z + cz); g.strokeStyle = '#ffd34d'; g.lineWidth = .3 * u; g.lineCap = 'round'; [-1, 0, 1].forEach(k => { const x = X(k * LX, z), w = .62 * u, q = Y(y, z), d = haut ? -.42 * u : .42 * u; g.beginPath(); g.moveTo(x - w, q - d); g.lineTo(x, q + d); g.lineTo(x + w, q - d); g.stroke(); }); };
      o.parcours.forEach(q => {
        const z = dist(q.t) - D; if (z < -3.5 || z > VUE || q.pris) return; prop.push({ z: q.k === 'anneau' ? z - .3 : z, f() {
          const u = F / (z + cz); g.globalAlpha = Math.min(1, (VUE - z) / 14) * (z < -.5 ? .35 : q.casse ? .5 : 1);
          if (q.k === 'tour') tour(q.c, z); if (q.k === 'porte') [0, 1, 2].filter(c => c !== q.c).sort((a, b) => Math.abs(b - 1 - cx / LX) - Math.abs(a - 1 - cx / LX)).forEach(c => tour(c, z));
          if (q.k === 'tunnel') { bloc(-4.4, 4.4, 2.1, 7.4, z, '#8d94ad', '#5e6480', 3.2); [-4.4, 3.9].forEach(x => bloc(x, x + .5, 0, 2.1, z, '#8d94ad', '#5e6480', 3.2)); neige(-4.4, 4.4, 7.4, z); chevron(4.3, false, z); }
          if (q.k === 'pont') { bloc(-4.4, 4.4, 0, 3.9, z, '#a98a6a', '#6f573f', 2.4); neige(-4.4, 4.4, 3.9, z); chevron(2, true, z); }
          if (q.k === 'anneau') { const x = X((q.c - 1) * LX, z), y = Y(LY[q.h], z), R = 1.02 * u; g.strokeStyle = '#ffe27a55'; g.lineWidth = .55 * u; g.beginPath(); g.ellipse(x, y, R, R, 0, 0, 7); g.stroke(); g.strokeStyle = ENCRE; g.lineWidth = .32 * u; g.stroke(); g.strokeStyle = '#ffc93a'; g.lineWidth = .22 * u; g.stroke(); g.strokeStyle = '#fff3b8'; g.lineWidth = .07 * u; g.beginPath(); g.arc(x, y, R, -2.6, -1.2); g.stroke(); }
          g.globalAlpha = 1;
        } });
      });
      prop.push({ z: 0, f() {
        const u = F / cz, x = X(e.x, 0), y = Y(e.y, 0) + Math.sin(now / 260) * .06 * u, ombre = Y(0, 0); g.fillStyle = '#24407a44'; g.beginPath(); g.ellipse(x, ombre, .9 * u, .2 * u, 0, 0, 7); g.fill(); if (now < e.inv && !e.f && Math.floor(now / 90) % 2) return;
        g.save(); g.translate(x, y); g.rotate(borne(e.dx, -.5, .5) + (e.f && !e.v ? e.chute * 4 : 0)); const w = 2.55 * u, h = w * 250 / 300; if (im.complete && im.naturalWidth) g.drawImage(im, 300, 0, 300, 250, -w / 2, -h * .74, w, h);
        // Le balai, vu de derrière
        g.fillStyle = '#d9a441'; g.strokeStyle = ENCRE; g.lineWidth = Math.max(1.5, .05 * u); g.beginPath(); g.moveTo(-.2 * u, .5 * u); g.lineTo(-.46 * u, 1.05 * u); g.quadraticCurveTo(0, 1.3 * u, .46 * u, 1.05 * u); g.lineTo(.2 * u, .5 * u); g.closePath(); g.fill(); g.stroke(); g.beginPath(); [-.2, 0, .2].forEach(k => { g.moveTo(k * .5 * u, .6 * u); g.lineTo(k * 1.2 * u, 1.1 * u); }); g.stroke(); g.fillStyle = col; g.beginPath(); g.rect(-.24 * u, .42 * u, .48 * u, .16 * u); g.fill(); g.stroke(); g.restore();
        for (let k = ecl.length - 1; k >= 0; k--) { const q = ecl[k]; q.t += dt; if (q.t > .6) { ecl.splice(k, 1); continue; } g.globalAlpha = 1 - q.t / .6; g.fillStyle = '#ffe27a'; g.beginPath(); g.arc(X(q.x + Math.cos(q.a) * q.v * q.t * 1.4, 0), Y(q.y + Math.sin(q.a) * q.v * q.t * 1.4, 0), .09 * u, 0, 7); g.fill(); g.globalAlpha = 1; }
      } });
      prop.sort((a, b) => b.z - a.z).forEach(p => p.f()); g.restore();
      if (e.choc > .4) { g.fillStyle = `rgba(200,56,44,${(e.choc - .4) * .5})`; g.fillRect(0, 0, W, H); }
      const hud = cv.parentElement.querySelector('.hudV'); if (hud) { const k = `${e.v}/${e.r}`; if (hud.dataset.k !== k) { hud.dataset.k = k; hud.innerHTML = `${coeurs(e.v)}<b>${anneau}${e.r}</b>`; } cv.parentElement.querySelector('.avance i').style.width = borne(t / o.duree, 0, 1) * 100 + '%'; const m = cv.parentElement.querySelector('.decompte'), n = Math.ceil(-t), tx = o.pause?.() ? 'Glisse le doigt pour décoller' : t < 0 ? (n > 3 ? 'Prêt ?' : String(n)) : e.f ? (e.v ? 'Arrivée !' : 'Aïe !') : ''; if (m.textContent !== tx && Langue.tr(tx) !== m.textContent) m.textContent = tx; }
    });
    // Glisser : chaque tranche de 26 px compte, on peut enchaîner sans lever le doigt
    let d = null; cv.addEventListener('pointerdown', ev => { d = [ev.clientX, ev.clientY]; try { cv.setPointerCapture(ev.pointerId); } catch {} }); cv.addEventListener('pointermove', ev => { if (!d) return; const x = ev.clientX - d[0], y = ev.clientY - d[1]; if (Math.max(Math.abs(x), Math.abs(y)) < 26) return; bouge(Math.abs(x) > Math.abs(y) ? [Math.sign(x), 0] : [0, -Math.sign(y)]); d = [ev.clientX, ev.clientY]; }); ['pointerup', 'pointercancel'].forEach(k => cv.addEventListener(k, () => { d = null; }));
    j.touche = (v, on) => { if (on) bouge(v); }; j.e = e; return j;
  }

  /* ---------- La lunette ---------- */
  const PORTEE = 118; // demi-largeur de ciel visible
  function lunette(cv, o) { // o : ciel, cible, trouve(), indice() secondes écoulées
    const p = { x: o.depart?.[0] ?? 500, y: o.depart?.[1] ?? 500, vx: 0, vy: 0, garde: 0, ok: 0, mal: '' }, trace = [], but = o.ciel.co.find(c => c.k === o.cible); let d = null, clav = [0, 0], der = 0, bruit = 0;
    const j = boucle(cv, now => {
      const { g, W, H } = cadre(cv), dt = Math.min(.05, der ? (now - der) / 1000 : .016); der = now; const R = Math.min(W, H) * .47, k = R / PORTEE, cx = W / 2, cy = H / 2;
      // Lourde et lente : la vitesse suit le doigt avec du retard
      const V = 128; let ax = clav[0], ay = -clav[1]; if (d) { ax = (d.x - d.x0) / 85; ay = (d.y - d.y0) / 85; } const n = Math.hypot(ax, ay); if (n > 1) { ax /= n; ay /= n; } if (p.ok) ax = ay = 0;
      p.vx += (ax * V - p.vx) * Math.min(1, dt * 1.7); p.vy += (ay * V - p.vy) * Math.min(1, dt * 1.7); p.x = borne(p.x + p.vx * dt, 60, 940); p.y = borne(p.y + p.vy * dt, 60, 940); if (Math.hypot(p.vx, p.vy) > 40 && now - bruit > 700) { bruit = now; Sons.joue('tic'); }
      const pres = o.ciel.co.map(c => ({ c, d: Math.hypot(c.x - p.x, c.y - p.y) })).sort((a, b) => a.d - b.d)[0]; if (pres.d < 40 && !p.ok) { p.garde += dt / 1.1; if (p.garde >= 1) { if (pres.c === but) { p.ok = now; Sons.joue('trouve'); navigator.vibrate?.(120); setTimeout(o.trouve, 1100); } else if (p.mal !== pres.c.k) { p.mal = pres.c.k; Sons.joue('faute'); } p.garde = p.ok ? 1 : 0; } } else if (!p.ok) { p.garde = 0; if (pres.d > 90) p.mal = ''; }
      g.fillStyle = '#080b1d'; g.fillRect(0, 0, W, H); g.save(); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.clip(); const gr = g.createRadialGradient(cx, cy, 0, cx, cy, R); gr.addColorStop(0, '#1a2a68'); gr.addColorStop(1, '#0a1030'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
      const X = x => cx + (x - p.x) * k, Y = y => cy + (y - p.y) * k; g.fillStyle = '#ffffff0c'; g.save(); g.translate(X(500), Y(500)); g.rotate(-.7); g.fillRect(-900 * k, -70 * k, 1800 * k, 140 * k); g.restore();
      for (const [x, y, r] of o.ciel.et) { if (Math.abs(x - p.x) > PORTEE + 5 || Math.abs(y - p.y) > PORTEE + 5) continue; g.fillStyle = r > 1.5 ? '#dfe8ff' : '#9fb0de'; g.beginPath(); g.arc(X(x), Y(y), r * .62 * k, 0, 7); g.fill(); }
      for (const c of o.ciel.co) { if (Math.hypot(c.x - p.x, c.y - p.y) > PORTEE + 75) continue; const K = M.CONSTELLATIONS[c.k], P = K.p.map(([x, y]) => [X(c.x + (x - 50) * 1.15), Y(c.y + (y - 50) * 1.15)]); if (p.ok && c === but) { g.strokeStyle = '#ffd34d'; g.lineWidth = 1.3 * k; g.globalAlpha = Math.min(1, (now - p.ok) / 500); g.beginPath(); K.l.forEach(([a, b]) => { g.moveTo(...P[a]); g.lineTo(...P[b]); }); g.stroke(); g.globalAlpha = 1; } P.forEach(([x, y], q) => { const s = (2.1 + Math.sin(now / 420 + q * 2) * .3) * k; g.fillStyle = '#ffe9a033'; g.beginPath(); g.arc(x, y, s * 2, 0, 7); g.fill(); g.fillStyle = '#fff1bd'; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); }); }
      g.restore(); const chaud = o.indice() > 25 ? borne(1 - Math.hypot(but.x - p.x, but.y - p.y) / 520, 0, 1) : 0; g.lineWidth = Math.max(8, R * .07); g.strokeStyle = ENCRE; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke(); g.lineWidth = Math.max(5, R * .045); g.strokeStyle = chaud ? `rgb(${190 + 65 * chaud},${150 - 50 * chaud},${75 - 40 * chaud})` : '#c39a4e'; g.stroke();
      g.strokeStyle = '#ffffff55'; g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, 24 * k, 0, 7); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { g.moveTo(cx + a * 24 * k, cy + b * 24 * k); g.lineTo(cx + a * 34 * k, cy + b * 34 * k); }); g.stroke(); if (p.garde > .05) { g.strokeStyle = '#8df0a4'; g.lineWidth = 5; g.beginPath(); g.arc(cx, cy, 24 * k, -Math.PI / 2, -Math.PI / 2 + p.garde * 6.283); g.stroke(); }
      if (d && !p.ok) { g.strokeStyle = '#ffffff40'; g.lineWidth = 3; g.beginPath(); g.moveTo(d.x0, d.y0); g.lineTo(d.x, d.y); g.stroke(); }
      // Petite carte : où l'on est, où l'on est déjà passé
      const q = Math.min(74, Math.min(W, H) * .2), mx = W - q - 10, my = H - q - 10, u = q / 1000; if (!trace.length || Math.hypot(trace.at(-1)[0] - p.x, trace.at(-1)[1] - p.y) > 45) trace.push([p.x, p.y]); g.fillStyle = '#0d1538'; g.strokeStyle = '#c39a4e'; g.lineWidth = 2; g.fillRect(mx, my, q, q); g.strokeRect(mx, my, q, q); g.save(); g.beginPath(); g.rect(mx, my, q, q); g.clip(); g.fillStyle = '#3b56b8'; trace.forEach(([x, y]) => { g.beginPath(); g.arc(mx + x * u, my + y * u, PORTEE * u * .85, 0, 7); g.fill(); }); g.fillStyle = '#ffd34d'; g.beginPath(); g.arc(mx + p.x * u, my + p.y * u, 4, 0, 7); g.fill(); g.restore();
      const m = cv.parentElement.querySelector('.decompte'), tx = p.ok ? 'Trouvée !' : p.mal !== '' ? 'Ce n’est pas celle-là' : chaud ? 'Le bord rougit quand tu approches' : ''; if (m && m.dataset.t !== tx) { m.dataset.t = tx; m.textContent = tx; }
    });
    const pt = ev => { const r = cv.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top]; };
    cv.addEventListener('pointerdown', ev => { const [x, y] = pt(ev); d = { x0: x, y0: y, x, y }; try { cv.setPointerCapture(ev.pointerId); } catch {} }); cv.addEventListener('pointermove', ev => { if (d) [d.x, d.y] = pt(ev); }); ['pointerup', 'pointercancel'].forEach(k => cv.addEventListener(k, () => { d = null; }));
    j.touche = ([a, b], on) => { if (a) clav[0] = on ? a : 0; if (b) clav[1] = on ? b : 0; }; j.p = p; return j;
  }

  /* ---------- Mise en route après l'affichage du téléphone ---------- */
  function monte(el, V, moi, ech, agir) {
    const cv = el.querySelector('canvas[data-k]'); if (!cv || cv.dataset.la) return; cv.dataset.la = 1; const G = V.jeu, k = cv.dataset.k;
    if (k === 'cerceaux') { const t0 = ech - M.VOL2.ms + M.VOL2.avant * 1000; ici = vol(cv, { parcours: M.parcours(G.seed), maison: V.j[moi].maison, perso: V.j[moi].perso, duree: M.VOL2.duree, a: G.a[moi], t: () => (performance.now() - t0) / 1000, envoi: x => agir('vol', { r: x.r, v: x.v, t: x.f && x.v ? M.VOL2.duree : x.t }), fini() {} }); }
    if (k === 'telescope') { const t0 = performance.now() - (V.ms - Math.max(0, ech - performance.now())); ici = lunette(cv, { ciel: M.ciel(G.seed), cible: G.cible, indice: () => (performance.now() - t0) / 1000, trouve: () => agir('trouve', G.cible) }); }
    if (k === 'e-cerceaux') { let d = 0; ici = vol(cv, { parcours: ESSAI_VOL.map(x => ({ ...x })), maison: V.j[moi].maison, perso: V.j[moi].perso, duree: 11, a: { r: 0, v: 3 }, essai: true, premier() { d ||= performance.now(); }, pause: () => !d, t: () => d ? (performance.now() - d) / 1000 : -.01, envoi() {}, fini: e => Tuto.geste(`fin${e.r}/${e.v}`, true) }); }
    if (k === 'e-telescope') { const c = { co: [{ k: 1, x: 690, y: 610 }, { k: 3, x: 300, y: 330 }], et: M.ciel(7).et.filter(([x, y]) => Math.hypot(x - 690, y - 610) > 85 && Math.hypot(x - 300, y - 330) > 85) }; ici = lunette(cv, { ciel: c, cible: 1, indice: () => 0, trouve: () => Tuto.geste('fin', true) }); }
  }
  // Démonstrations de la télé : le vrai vol, en pilotage automatique
  const DEMO_VOL = {
    cotes: [{ t: 1.6, k: 'anneau', c: 0, h: 1 }, { t: 2.8, k: 'anneau', c: 1, h: 1 }, { t: 4, k: 'anneau', c: 2, h: 1 }, { t: 5.2, k: 'anneau', c: 1, h: 1 }],
    hauteurs: [{ t: 1.6, k: 'anneau', c: 1, h: 2 }, { t: 2.9, k: 'anneau', c: 1, h: 1 }, { t: 4.1, k: 'anneau', c: 1, h: 0 }, { t: 5.3, k: 'anneau', c: 1, h: 2 }],
    obstacles: [{ t: 1.7, k: 'tour', c: 1, h: 1 }, { t: 3.3, k: 'tunnel', c: 1, h: 0 }, { t: 3.31, k: 'anneau', c: 2, h: 0 }, { t: 5, k: 'pont', c: 1, h: 2 }, { t: 5.01, k: 'anneau', c: 1, h: 2 }],
    choc: [{ t: 2.2, k: 'tour', c: 1, h: 1 }, { t: 4.6, k: 'tunnel', c: 1, h: 0 }]
  };
  function demo(el) {
    const cv = el.querySelector('canvas[data-demo]'); if (!cv) return; const k = cv.dataset.demo, t0 = performance.now(); vol(cv, { parcours: DEMO_VOL[k].map(x => ({ ...x })), maison: 1, perso: 'timo', duree: 60, a: { r: 0, v: 3 }, t: () => (performance.now() - t0) / 1000, envoi() {}, fini() {},
      auto(e, t, i) { if (k === 'choc') return; const l = DEMO_VOL[k].filter((q, n) => n >= i && q.t - DEMO_VOL[k][i].t < .1); if (!l.length || l[0].t - t > .85) return; for (let c = 0; c < 3; c++) for (let h = 0; h < 3; h++) if (l.every(q => M.passe(q, c, h)) && (l.length > 1 || l[0].k !== 'tour' || c === 2 && h === 1)) { e.c = c; e.h = h; return; } } });
  }
  const ESSAI_VOL = [{ t: 2, k: 'anneau', c: 1, h: 2 }, { t: 4, k: 'tunnel', c: 1, h: 0 }, { t: 4.01, k: 'anneau', c: 1, h: 0 }, { t: 6.2, k: 'tour', c: 1, h: 1 }, { t: 6.21, k: 'anneau', c: 2, h: 1 }, { t: 8.4, k: 'pont', c: 0, h: 2 }, { t: 8.41, k: 'anneau', c: 2, h: 2 }];
  const toile = (k, h = '') => `<div class="toileJ">${h}<canvas data-k="${k}"></canvas><p class="decompte"></p></div>`, hudVol = '<div class="hudV"></div><div class="avance"><i></i></div>';

  /* ---------- Télé ---------- */
  const tele = x => {
    const { coul, nom, tete } = x, J = p => x.V.j[p], C = {};
    C.cerceaux = {
      titre: G => G.sous === 'vif' ? '50 secondes de vol' : 'Atterrissage',
      scene: G => `<div class="courseV">${x.V.j.map((j, p) => `<div class="ligneV" data-p="${p}" style="--c:${coul(p)}"><div class="volant">${sprite(j.perso)}<i class="balaiI"></i></div><p></p></div>`).join('')}</div>`,
      suite(G, el) { el.querySelectorAll('.ligneV').forEach(l => { const a = G.a[+l.dataset.p]; l.style.setProperty('--av', a.t / M.VOL2.duree); l.classList.toggle('tombe', !a.v); const h = `${coeurs(a.v)}<b>${anneau}${a.r}</b>${G.pts ? `<em>${G.pts[+l.dataset.p]} points</em>` : a.f ? `<em>${a.v ? 'arrivé' : 'tombé'}</em>` : ''}`; const q = l.querySelector('p'); if (q.dataset.h !== h) { q.dataset.h = h; q.innerHTML = h; } }); },
      maison: (G, p) => { const a = G.a[p]; return G.pts ? `${G.pts[p]} points` : !a.v ? 'tombé' : a.f ? 'arrivé' : a.t ? 'en l’air' : 'prend son élan'; }
    };
    C.etagere = {
      titre: G => `Étagère ${G.n} sur ${G.max}`,
      scene(G) { const m = G.sous === 'montre', L = i => m ? V2(i) : '', V2 = i => x.V.j.map((_, p) => G.rep[p] === i ? tete(p) : '').join(''); return `<p class="dit">${{ regarde: 'Mémorisez tout.', rideau: 'Le rideau tombe…', vif: 'Un seul objet a changé. Lequel ?', montre: 'C’était celui-ci !' }[G.sous]}</p>${G.sous === 'rideau' ? '<div class="etagere rideau"><i></i><i></i></div>' : `<div class="etagere" style="--n:${Math.ceil(G.l.length / 2)}">${G.l.map((o, i) => `<div class="${m && i === G.q ? 'bon' : ''}">${m && i === G.q ? `<span class="avantO">${objet(G.avant)}</span>` : ''}${objet(o)}<span class="qui2">${L(i)}</span></div>`).join('')}</div>`}`; },
      maison: (G, p) => `${G.sous === 'vif' ? (G.rep[p] !== null ? 'a répondu' : 'cherche…') : G.gagne ? (G.gagne[p] ? `+${G.gagne[p]}` : 'raté') : 'mémorise…'} · ${G.pts[p]}`
    };
    C.malefice = {
      titre: G => `Manche ${G.manche} sur ${G.manches}`,
      scene: G => `<div class="ronde ${G.sous}"><div class="orbeP">${orbe}</div>${x.V.j.map((j, p) => `<div class="tenant" data-p="${p}" style="--c:${coul(p)}">${sprite(j.perso, G.sous === 'boum' && G.tenu === p ? 3 : 0)}<b></b></div>`).join('')}</div><p class="dit ${G.sous === 'boum' ? 'mal' : ''}">${G.sous === 'boum' ? `Boum ! ${esc(nom(G.tenu))} perd ${G.perdu} points.` : G.sous === 'pause' ? `${esc(nom(G.tenu))} tient le maléfice.` : 'Le garder rapporte. Jusqu’à quand ?'}</p>`,
      suite(G, el) { const r = el.querySelector('.ronde'); if (!r) return; r.style.setProperty('--p', G.tenu); r.style.setProperty('--a', Math.min(1, G.age / 24)); r.querySelectorAll('.tenant').forEach(t => { const p = +t.dataset.p; t.classList.toggle('tient', p === G.tenu); t.querySelector('b').textContent = `+${G.sac[p]}`; }); },
      maison: (G, p) => `${bouclier(G.bouclier[p])} total ${G.total[p]}`
    };
    C.deborde = {
      titre: G => `Caquelon ${G.manche} sur ${G.manches}`,
      scene(G) { const c = G.coup, n = c && nom(c.p); return `<div class="table2"><div>${caquelon(G)}</div><div class="jauge"><b>${G.verse}</b><span>sur ${G.limite}</span></div></div><p class="dit ${G.sous === 'boum' ? 'mal' : ''}">${G.sous === 'boum' ? `${esc(n)} verse ${c.x} : ça déborde !` : G.sous === 'lance' ? c.d ? `${esc(n)} verse ${c.x}` : `${esc(n)} retire ${c.x} avec la louche` : `À ${esc(nom(G.tour))} de verser`}</p>`; },
      maison: (G, p) => G.sortis.includes(p) ? 'éliminé' : `${louche(G.louche[p])} ${p === G.tour && G.sous === 'vif' ? 'choisit son dé…' : 'en jeu'}`, signe: (G, p) => p === G.tour && G.sous === 'vif' ? 2 : 0
    };
    C.tribunal = {
      titre: G => `Affaire ${G.n} sur ${G.max}`,
      scene(G) {
        const a = G.accuse, q = `<div class="carte ${G.sous === 'vif' ? 'grandeQ' : ''}">${esc(M.PROCES[G.q])}</div>`; if (G.sous === 'vif') return `${q}<p class="dit">Accusez quelqu’un en secret.</p>`;
        const contre = x.V.j.flatMap((_, p) => G.voix[p] === a ? [p] : []); return `${q}<div class="barre2"><div class="accuse ${G.coupable === null ? '' : G.coupable ? 'coupable' : 'libre'}" style="--c:${coul(a)}">${sprite(J(a).perso, G.coupable === false ? 2 : 0)}<b>${esc(nom(a))}</b></div><div class="cote"><p>Accusé par</p><div class="tetes">${contre.map(tete).join('') || '<span>le hasard</span>'}</div>${G.defense >= 0 ? `<blockquote>${esc(M.DEFENSES[G.defense])}</blockquote>` : ''}</div></div><p class="dit ${G.coupable ? 'mal' : ''}">${G.sous === 'plaide' ? `La parole est à ${esc(nom(a))} : défends-toi à voix haute !` : G.sous === 'juge' ? 'Coupable ou innocent ? Votez.' : G.coupable ? 'Coupable ! Deux points pour les accusateurs.' : 'Innocent ! Trois points pour la défense.'}</p>`;
      },
      maison: (G, p) => `${G.sous === 'vif' ? (G.voix[p] !== null ? 'a accusé' : 'réfléchit…') : p === G.accuse ? 'accusé' : G.sous === 'juge' ? (G.juge[p] !== null ? 'a voté' : 'délibère…') : G.sous === 'verdict' ? { 0: 'innocent', 1: 'coupable' }[G.juge[p]] || 'sans avis' : 'écoute'} · ${G.pts[p]}`
    };
    C.telescope = {
      titre: G => `Ciel ${G.n} sur ${G.max}`,
      scene(G) { if (G.sous === 'vif') return `<div class="cherche">${motif(G.cible, 'grand')}<p class="dit">Trouvez <b>${esc(M.CONSTELLATIONS[G.cible].nom)}</b></p></div>`; const c = M.ciel(G.seed); return `<svg class="carteC" viewBox="0 0 1000 1000" aria-hidden="true">${c.et.map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${(r * 2).toFixed(1)}"/>`).join('')}${c.co.map(o => `<g class="${o.k === G.cible ? 'but' : ''}" transform="translate(${o.x - 57} ${o.y - 57}) scale(1.15)">${M.CONSTELLATIONS[o.k].l.map(([a, b]) => { const P = M.CONSTELLATIONS[o.k].p; return `<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}"/>`; }).join('')}${M.CONSTELLATIONS[o.k].p.map(([a, b]) => `<circle cx="${a}" cy="${b}" r="5"/>`).join('')}</g>`).join('')}</svg><p class="dit">${esc(M.CONSTELLATIONS[G.cible].nom)} était là.</p>`; },
      maison: (G, p) => `${G.gagne ? (G.gagne[p] ? `+${G.gagne[p]}` : 'pas trouvée') : G.ordre.includes(p) ? `trouvée en ${G.ordre.indexOf(p) + 1}${G.ordre.indexOf(p) ? 'e' : 're'}` : 'cherche…'} · ${G.pts[p]}`, signe: (G, p) => G.sous === 'vif' && G.ordre.includes(p) ? 2 : 0
    };
    return C;
  };
  // Bruits de la télé pour les événements de ces jeux
  const BRUIT = { choc: 'faute', rideau: 'vent', passe: 'main', renvoi: 'objet', tic: 'pouls', verse: 'bulle', louche: 'objet', proces: 'cloche', trouve: 'trouve' };

  /* ---------- Téléphone ---------- */
  const manette = x => {
    const { b, attend, nom, coul } = x, JX = {};
    const cible = (a, p, off, plus = '') => b(a, p, `<span class="ligneM" style="--c:${coul(p)}"><span class="tete">${sprite(x.V.j[p].perso)}</span><b>${nom(p)}</b>${plus ? `<em>${plus}</em>` : ''}</span>`, 'large', off);
    JX.cerceaux = G => { const a = G.a[x.moi]; if (G.sous === 'vif' && !a.f) return toile('cerceaux', hudVol); return `<h2>${a.v ? 'Arrivée !' : 'Tu es tombé !'}</h2><p class="gainM">${coeurs(a.v)} ${anneau} ${a.r}</p>${attend(G.pts ? `${G.pts[x.moi]} points` : 'Regarde les autres sur la télé.')}`; };
    JX.etagere = G => {
      const r = G.rep[x.moi], m = G.sous === 'montre'; if (G.sous === 'rideau') return `<h2>Le rideau tombe…</h2><div class="etagere rideau"><i></i><i></i></div>`;
      return `<h2>${{ regarde: 'Mémorise tout', vif: r === null ? 'Lequel a changé ?' : 'On attend les autres…', montre: G.gagne?.[x.moi] ? `Bien vu ! +${G.gagne[x.moi]}` : 'Raté' }[G.sous]}</h2><div class="etagere" style="--n:3">${G.l.map((o, i) => `<div class="${m && i === G.q ? 'bon' : i === r ? 'mien' : ''}">${G.sous === 'vif' && r === null ? b('touche', i, objet(o)) : objet(o)}</div>`).join('')}</div>`;
    };
    // Les nombres qui changent chaque seconde sont mis à jour par `suite`, pour ne jamais effacer un bouton sous le doigt
    JX.malefice = G => {
      const p = x.moi, tiens = G.tenu === p; if (G.sous === 'boum') return `<h2>${tiens ? 'Boum ! Tu perds tout' : 'Boum !'}</h2><p class="gainM">${tiens ? `−${G.perdu}` : `+${G.sac[p]}`}</p>${attend(`Total : ${G.total[p]}`)}`;
      if (!tiens) return `<h2>${nom(G.tenu)} tient le maléfice</h2><p class="note">${G.sous === 'pause' ? 'Ça commence…' : 'Reste prêt : il peut arriver chez toi.'}</p><p class="gainM">+<span data-s="sac"></span></p><p class="note">${bouclier(G.bouclier[p])} ${G.bouclier[p] ? 'Ton bouclier est prêt.' : 'Ton bouclier est déjà utilisé.'}</p>`;
      if (G.sous === 'pause') return `<h2>C’est toi qui commences !</h2><div class="orbeT">${orbe}</div>${attend('Le maléfice se réveille…')}`;
      return `<h2 class="brule">Tu as le maléfice !</h2><div class="orbeT">${orbe}<b>+<span data-s="sac"></span></b></div><p class="note">Garde-le pour gagner, ou passe-le avant qu’il explose.</p>${x.V.j.map((_, q) => q === p ? '' : cible('passer', q, q === G.de || !G.depuis, q === G.de ? 'vient de te le donner' : '')).join('')}${G.de >= 0 && G.bouclier[p] ? b('bouclier', null, `${bouclier(true)} Bouclier : le renvoyer`, 'or haut') : ''}`;
    };
    JX.deborde = G => {
      const p = x.moi, r = `<p class="nb"><small>Dans le caquelon</small>${G.verse}<i>sur ${G.limite}</i></p><div class="barreC"><i style="width:${Math.min(100, G.verse / G.limite * 100)}%"></i></div>`; if (G.sortis.includes(p)) return `${r}<h2>${G.sous === 'boum' && G.coup.p === p ? 'Ça déborde ! Tu es éliminé' : 'Tu es éliminé'}</h2>${attend('Regarde les autres sur la télé.')}`;
      if (G.sous === 'boum') return `${r}<h2>${nom(G.coup.p)} a fait déborder !</h2>${attend('Tu restes en jeu.')}`; if (G.sous === 'lance') return `${r}<h2>${G.coup.d ? `${G.coup.p === p ? 'Tu verses' : `${nom(G.coup.p)} verse`} ${G.coup.x}` : `${G.coup.p === p ? 'Tu retires' : `${nom(G.coup.p)} retire`} ${G.coup.x}`}</h2>`;
      if (G.tour !== p) return `${r}${attend(`À ${nom(G.tour)} de verser.`)}`; const q = G.limite - G.verse;
      return `${r}<h2>À toi de verser !</h2><div class="desD">${[4, 6, 8].map(d => b('verser', d, `<b>1–${d}</b><small>${d <= q ? 'sans risque' : `risque ${Math.round((d - q) / d * 100)} %`}</small>`, d <= q ? 'or' : '')).join('')}</div>${G.louche[p] ? b('louche', null, `${louche(true)} Louche : retirer 4`, 'haut', !G.verse) : '<p class="note">Ta louche est déjà utilisée.</p>'}`;
    };
    JX.tribunal = G => {
      const p = x.moi, a = G.accuse, q = `<p class="carteM">${esc(M.PROCES[G.q])}</p>`; if (G.sous === 'vif') return G.voix[p] === null ? `${q}<p class="note">Accuse en secret. Personne ne saura avant le procès.</p>${x.V.j.map((_, i) => i === p ? '' : cible('accuser', i)).join('')}` : `${q}${attend(`Tu accuses ${nom(G.voix[p])}. On attend les autres…`)}`;
      if (G.sous === 'plaide') return a === p ? `${q}<h2>On t’accuse ! Défends-toi à voix haute</h2><p class="note">Un alibi, une excuse, une contre-attaque… Tout est permis.</p>${b('fini', null, 'J’ai fini de parler', 'or haut')}` : `${q}${attend(`Écoute la défense de ${nom(a)}.`)}`;
      if (G.sous === 'juge') return a === p ? `${q}${attend('Les jurés délibèrent. Fais ton plus beau sourire.')}` : G.juge[p] === null ? `${q}<h2>${nom(a)}, c’est…</h2>${b('juger', 1, 'Coupable', 'haut rouge')}${b('juger', 0, 'Innocent', 'haut vert')}` : `${q}${attend('A voté ! On attend les autres jurés…')}`;
      return `${q}<h2>${G.coupable ? 'Coupable !' : 'Innocent !'}</h2><p class="gainM">+${G.gagne[p]}</p>`;
    };
    JX.telescope = G => { const i = G.ordre.indexOf(x.moi), n = M.CONSTELLATIONS[G.cible].nom; if (G.sous === 'vif' && i < 0) return toile('telescope', `<div class="modele">${motif(G.cible)}<b>${esc(n)}</b></div>`); return `<h2>${i < 0 ? 'Pas trouvée' : i ? `Trouvée en ${i + 1}e` : 'Trouvée en premier !'}</h2><div class="modele grand">${motif(G.cible)}</div>${G.gagne ? `<p class="gainM">+${G.gagne[x.moi]}</p>` : attend('Les autres cherchent encore. Ne dis rien !')}`; };
    return JX;
  };
  let tenait = -1;
  function suite(el, V, moi) { const G = V.jeu; if (V.phase !== 'jeu' || G.cle !== 'malefice') { tenait = -1; return; } el.querySelectorAll('[data-s=sac]').forEach(s => { s.textContent = G.sac[moi]; }); el.querySelector('.orbeT')?.style.setProperty('--a', Math.min(1, G.age / 24)); if (G.tenu === moi && tenait !== moi && G.sous === 'vif') { navigator.vibrate?.([80, 40, 80]); } tenait = G.tenu; }

  /* ---------- Tutoriels ---------- */
  const zero = [0, 0, 0, 0], nul = [null, null, null, null], L4 = [[0, 2], [5, 1], [9, 3], [4, 4], [6, 0], [11, 3]];
  const eta = o => ({ n: 1, max: 5, sous: 'regarde', l: L4, rep: nul, pts: zero, gagne: null, ...o }), mal = o => ({ manche: 1, manches: 3, sous: 'vif', tenu: 0, age: 2, sac: [2, 0, 0, 0], total: zero, bouclier: [1, 1, 1, 1], perdu: 0, ...o }), deb = o => ({ manche: 1, manches: 3, limite: 20, verse: 9, sous: 'vif', tour: 0, sortis: [], louche: [1, 1, 1, 1], coup: null, ...o }), tri = o => ({ n: 1, max: 3, q: 1, sous: 'vif', voix: nul, juge: nul, accuse: -1, coupable: null, gagne: null, defense: -1, pts: zero, ...o }), tel = o => ({ n: 1, max: 3, seed: 21, cible: M.ciel(21).co[0].k, sous: 'vif', ordre: [], pts: zero, gagne: null, ...o });
  const demos = {
    cerceaux: () => [
      ['Ton téléphone devient ton balai. Glisse le doigt à gauche ou à droite pour changer de couloir.', `<div class="toileD"><div class="hudV"></div><div class="avance"><i></i></div><canvas data-demo="cotes"></canvas><p class="decompte"></p></div>`],
      ['Glisse vers le haut pour monter, vers le bas pour descendre. Chaque cerceau vaut 10 points.', `<div class="toileD"><div class="hudV"></div><div class="avance"><i></i></div><canvas data-demo="hauteurs"></canvas><p class="decompte"></p></div>`],
      ['Contourne les tours, plonge sous les murs gris, passe par-dessus les murs bruns.', `<div class="toileD"><div class="hudV"></div><div class="avance"><i></i></div><canvas data-demo="obstacles"></canvas><p class="decompte"></p></div>`],
      ['Chaque choc coûte un cœur. Au troisième, c’est la chute. Et tout va de plus en plus vite.', `<div class="toileD"><div class="hudV"></div><div class="avance"><i></i></div><canvas data-demo="choc"></canvas><p class="decompte"></p></div>`]],
    etagere: () => [
      ['Quelques secondes pour mémoriser l’étagère : les formes et les couleurs.', eta()],
      ['Le rideau tombe. Derrière, un objet se transforme.', eta({ sous: 'rideau' })],
      ['Un seul a changé de forme ou de couleur. Touche-le sur ton téléphone. Tu n’as qu’un essai.', eta({ sous: 'vif', l: L4.map((o, i) => i === 3 ? [4, 1] : o) })],
      ['Le chapeau vert est devenu jaune. Deux points, et trois pour la plus rapide.', eta({ sous: 'montre', q: 3, avant: [4, 2], l: L4.map((o, i) => i === 3 ? [4, 1] : o), rep: [3, 3, 1, 3], gagne: [3, 2, 0, 2] })]],
    malefice: () => [
      ['Quelqu’un reçoit le maléfice. Tant qu’il le garde, il gagne des points.', mal({ sac: [3, 0, 0, 0] })],
      ['Sur ton téléphone, choisis à qui le passer. Impossible de le rendre à qui te l’a donné.', mal({ tenu: 2, age: 7, sac: [5, 0, 2, 0] })],
      ['Une seule fois, ton bouclier le renvoie quand même. Garde-le pour le bon moment.', mal({ tenu: 0, age: 11, sac: [6, 0, 5, 0], bouclier: [1, 1, 0, 1] })],
      ['Il explose sans prévenir. Celui qui le tient perd ses points de la manche.', mal({ sous: 'boum', tenu: 0, age: 20, perdu: 14, sac: [0, 0, 5, 0] })]],
    deborde: () => [
      ['Un seul caquelon pour tout le monde, et une limite à ne pas dépasser.', deb({ verse: 0 })],
      ['À ton tour, choisis un dé : 1 à 4, 1 à 6 ou 1 à 8. Il se verse dans le caquelon.', deb({ sous: 'lance', verse: 15, coup: { p: 0, d: 6, x: 6 } })],
      ['Trop risqué ? Ta louche en retire 4. Elle ne sert qu’une fois.', deb({ sous: 'lance', verse: 14, coup: { p: 1, d: 0, x: 4 }, louche: [1, 0, 1, 1] })],
      ['Qui fait déborder est éliminé. On recommence jusqu’à ce qu’il ne reste qu’une maison.', deb({ sous: 'boum', verse: 23, coup: { p: 2, d: 8, x: 5 }, sortis: [2] })]],
    tribunal: () => [
      ['Une question tombe. Sur ton téléphone, accuse quelqu’un en secret.', tri()],
      ['La maison la plus accusée a 25 secondes pour se défendre à voix haute.', tri({ sous: 'plaide', accuse: 1, voix: [1, 2, 1, 0] })],
      ['Les autres votent : coupable ou innocent ?', tri({ sous: 'juge', accuse: 1, voix: [1, 2, 1, 0], defense: 6 })],
      ['Innocente, elle marque 3 points. Coupable, ses accusateurs en marquent 2 chacun.', tri({ sous: 'verdict', accuse: 1, voix: [1, 2, 1, 0], juge: [1, null, 0, 0], coupable: false, gagne: [0, 3, 0, 0] })]],
    telescope: () => [
      ['La télé montre une constellation. Retiens bien sa forme.', tel()],
      ['Sur ton téléphone, tu regardes dans une lunette. Glisse le doigt : elle bouge lentement.', `<div class="lunetteD"><i></i>${motif(M.ciel(21).co[0].k)}</div>`],
      ['Place la constellation au centre et garde-la une seconde. Attention, d’autres lui ressemblent.', `<div class="lunetteD centre"><i></i>${motif(M.ciel(21).co[0].k)}</div>`],
      ['La première maison marque 4 points. Trois manches, et le ciel change à chaque fois.', tel({ sous: 'montre', ordre: [0, 2, 3], gagne: [4, 0, 3, 2] })]]
  };
  const essais = o => { const { g, coach, encore } = o; return {
    cerceaux: { init: () => ({ fin: null }), html: e => e.fin ? `<p class="gainM">${coeurs(e.fin[1])} ${anneau} ${e.fin[0]}</p>${coach(e.fin[0] > 3 ? 'Quatre cerceaux sur quatre : le ciel est à toi !' : `${e.fin[0]} cerceau${e.fin[0] > 1 ? 'x' : ''} sur 4. Glisse un peu avant d’arriver dessus.`, e.fin[0] > 2 ? 'bien' : '')}${encore()}` : `<div class="toileE">${toile('e-cerceaux', hudVol)}</div>`, va(e, a) { if (a.startsWith('fin')) e.fin = a.slice(3).split('/').map(Number); } },
    etagere: { init: () => ({ s: 0, r: null }), html(e) { const l = L4.slice(0, 4).map((x, i) => i === 1 && e.s ? [5, 4] : x); return `${e.s === 0 ? coach('Mémorise ces quatre objets.') : e.r === null ? coach('Un objet a changé. Touche-le !') : coach(e.r === 1 ? 'Oui ! La cloche jaune est devenue violette.' : 'Non, c’était la cloche : elle était jaune.', e.r === 1 ? 'bien' : 'mal')}<div class="etagere" style="--n:2">${l.map((x, i) => `<div class="${e.r !== null && i === 1 ? 'bon' : ''}">${e.s && e.r === null ? g('t' + i, objet(x)) : objet(x)}</div>`).join('')}</div>${e.s === 0 ? g('suite', 'C’est mémorisé', 'or haut') : e.r === null ? '' : encore()}`; }, va(e, a) { if (a === 'suite') { e.s = 1; Sons.joue('vent'); } if (a[0] === 't') { e.r = +a[1]; Sons.joue(e.r === 1 ? 'juste' : 'faute'); } } },
    malefice: { init: () => ({ n: 0, fin: '' }), html: e => `<div class="orbeT" style="--a:${e.n / 9}">${orbe}<b>+${e.n}</b></div>${e.fin === 'passe' ? coach(`Tu gardes ${e.n} point${e.n > 1 ? 's' : ''}. ${e.n < 4 ? 'Tu pouvais oser un peu plus.' : 'Quel courage !'}`, 'bien') + encore() : e.fin ? coach('Boum ! Il a explosé dans tes mains : zéro point.', 'mal') + encore() : e.n ? coach('Un point par seconde. Tu le gardes encore ?') + g('passe', 'Le passer à quelqu’un', 'or haut') : coach('Touche le bouton pour recevoir le maléfice.') + g('prend', 'Le prendre', 'or haut')}`,
      va(e, a) { if (a === 'prend') { const t = () => { if (o.E?.e !== e || e.fin) return; e.n++; if (e.n >= 9) { e.fin = 'boum'; Sons.joue('boum'); } else { Sons.joue('pouls'); setTimeout(t, 1000); } o.redessine(); }; e.n = 1; setTimeout(t, 1000); } if (a === 'passe') { e.fin = 'passe'; Sons.joue('objet'); } } },
    deborde: { init: () => ({ v: 14, m: '', f: '' }), html: e => `<p class="nb"><small>Dans le caquelon</small>${e.v}<i>sur 20</i></p><div class="barreC"><i style="width:${Math.min(100, e.v * 5)}%"></i></div>${e.f === 'mal' ? coach(e.m, 'mal') + encore() : coach(e.m || 'Il reste 6 avant le bord. Quel dé oses-tu ?') + `<div class="desD">${[4, 6, 8].map(d => g('d' + d, `<b>1–${d}</b>`, d <= 20 - e.v ? 'or' : '')).join('')}</div>`}`, va(e, a) { if (a[0] !== 'd') return; const x = 1 + Math.floor(Math.random() * +a[1]); e.v += x; if (e.v > 20) { e.f = 'mal'; e.m = `Tu verses ${x} : ça déborde ! Tu serais éliminé.`; Sons.joue('boum'); } else { e.m = `Tu verses ${x}. Aux autres de jouer… puis encore à toi.`; Sons.joue('bulle'); } } },
    tribunal: { init: () => ({ r: '' }), html: e => `<p class="carteM">Qui a renversé l’encre dans la bibliothèque ?</p>${!e.r ? coach('Accuse quelqu’un.') + g('fantome', 'Le fantôme') + g('chouette', 'La chouette') : e.r === 'juge' ? coach('Coupable : si tu l’avais accusé, tu gagnes 2 points. Innocent : c’est la défense qui en marque 3.', 'bien') + encore() : `<p class="carteM">${e.r === 'fantome' ? '« Je traverse les encriers, moi. Je ne les renverse pas. »' : '« Hou. »'}</p>${coach('Voilà sa défense. À toi de juger.')}${g('juge', 'Coupable', 'rouge')}${g('juge', 'Innocent', 'vert')}`}`, va(e, a) { e.r = a; Sons.joue('stop'); } },
    telescope: { init: () => ({ fin: 0 }), html: e => e.fin ? coach('Trouvée ! En jeu, le ciel est bien plus grand.', 'bien') + encore() : `<p class="note">Trouve la cloche : elle est en bas à droite.</p><div class="toileE">${toile('e-telescope', `<div class="modele">${motif(1)}</div>`)}</div>`, va(e, a) { if (a === 'fin') e.fin = 1; } }
  }; };
  return { tele, manette, monte, demo, suite, demos, essais, BRUIT, objet, motif, get jeu() { return ici; } };
})();
