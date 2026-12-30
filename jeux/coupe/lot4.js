// LOT 4 : quatre mini-jeux (en trois gestes, lierres rivaux, tige capricieuse, séquence d'étoiles). Même forme que lot3.js. Toutes les classes CSS commencent par x4.
(() => {
  const M = Moteur, { esc, sprite } = Avatars, ENCRE = '#24120b', avant = { ...Lot2 }, calme = matchMedia('(prefers-reduced-motion: reduce)');
  const st = `stroke="${ENCRE}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`, prof = (n, p = 0) => `<img class="x4prof" src="img/prof-${n}${p}.webp" alt="">`;

  /* ---------- Dessins ---------- */
  // Objet à transformer : la taille et les suppléments se voient au premier coup d'œil
  const chose = o => {
    const [f, c, t, x] = o, w = t ? 74 : 44, X = 50 - w / 2, Y = 95 - w, k = t ? .84 : .56, cy = 95 - w / 2;
    return `<svg class="x4o" viewBox="0 17 100 83" role="img" aria-label="${M.FORMES[M.METAS.f[f]]}, ${M.TEINTES[c].nom}"><ellipse cx="50" cy="95" rx="${w * .46}" ry="4" fill="#0006"/>${x === 1 ? [-1, 1].map(d => `<path transform="translate(50 ${cy}) scale(${d * k} ${k})" d="M20 4Q30-34 58-30q-4 8-8 11 6 0 8 2-4 9-10 12 4 0 5 3-10 14-33 14z" fill="#f4f7ff" ${st}/>`).join('') : ''}${Lot2.objet([M.METAS.f[f], c]).replace(/<svg class="ob"[^>]*>/, `<svg x="${X}" y="${Y}" width="${w}" height="${w}" viewBox="0 0 64 64">`)}${x === 2 ? `<path transform="translate(50 ${cy + 6 * k}) scale(${k})" d="M0-3Q-9-12-19-4q-7 5-13-2 1 15 17 13Q-5 6 0 1q5 5 15 6 16 2 17-13-6 7-13 2Q9-12 0-3z" fill="#3a2217" stroke="#fff3dc" stroke-width="1.800"/>` : ''}</svg>`;
  };
  const fleche = '<svg class="x4f" viewBox="0 0 30 20" aria-hidden="true"><path d="M2 7h14V1l12 9-12 9v-6H2z" fill="#f2c46b" stroke="#24120b" stroke-width="2" stroke-linejoin="round"/></svg>';
  const ASTRES = ['#ff6b5e', '#ffd34d', '#5fd98a', '#5ca8ff', '#c58bff', '#ff9ed2', '#f4f7ff'];
  const etoile = (n, c = '') => `<svg class="x4s ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 1.500 3.200 6.900 7.500.9-5.500 5.200 1.400 7.500L12 18.300 5.400 22l1.400-7.500L1.300 9.300l7.500-.9z" fill="${ASTRES[n]}" stroke="${ENCRE}" stroke-width="1.500"/></svg>`;
  const traits = K => K.l.map(([a, b]) => `<line x1="${K.p[a][0]}" y1="${K.p[a][1]}" x2="${K.p[b][0]}" y2="${K.p[b][1]}"/>`).join('');
  // seq : étoiles à allumer l'une après l'autre ; chaque éclat a son propre retard
  const voute = (k, seq, c = '') => { const K = M.CONSTELLATIONS[k]; return `<div class="x4ciel ${c}"><div class="x4int"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${traits(K)}</svg>${K.p.map(([x, y], i) => `<span style="left:${x}%;top:${y}%;--c:${ASTRES[i]}">${etoile(i)}${(seq || []).map((q, n) => q === i ? `<i style="animation-delay:${1400 + n * M.PASSEQ}ms"></i>` : '').join('')}</span>`).join('')}</div></div>`; };
  const suiteE = l => `<div class="x4suite">${l.map((x, i) => `<span><small>${i + 1}</small>${etoile(x)}</span>`).join('')}</div>`;
  // La serre : une règle de 0 à 100, le ruban doré à la hauteur demandée, et une ou quatre tiges
  const regle = '<div class="x4regle">' + [20, 40, 60, 80].map(v => `<span style="bottom:${v}%">${v}</span>`).join('') + '</div>', ruban = but => `<div class="x4ruban" style="bottom:${but}%"><b>${but}</b></div>`;
  const serre = (G, tete) => { const m = G.sous === 'montre'; return `<div class="x4serre">${regle}${ruban(G.but)}${G.rep.map((r, p) => `<div class="x4tige ${m ? 'va' : ''}" style="left:${24 + p * 20}%;height:${m ? r || 0 : 5}%">${m && r !== null ? `<em>${Math.round(r)}</em>` : ''}<span>${tete ? tete(p) : ''}</span><i></i></div>`).join('')}</div>`; };

  /* Les lierres rivaux : le massif vu de dessus, dessiné en continu entre deux pas de l'hôte */
  const W5 = M.HAIE.W, H5 = M.HAIE.H, COL5 = i => M.MAISONS[i].col;
  // o : W, H, L [{ c, d, v, col, nom }], f fleur, u part du pas en cours, t temps, pause
  function massif(cv, o) {
    const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1), w = Math.max(1, r.width), h = Math.max(1, r.height); if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
    const g = cv.getContext('2d'), k = Math.min(w / (o.W + 1), h / (o.H + 1)), X = i => ((i % o.W) + 1) * k + (w - k * (o.W + 1)) / 2, Y = i => ((i / o.W | 0) + 1) * k + (h - k * (o.H + 1)) / 2; g.setTransform(d, 0, 0, d, 0, 0); g.fillStyle = '#6b3f22'; g.fillRect(0, 0, w, h);
    const x0 = X(0) - k / 2, y0 = Y(0) - k / 2; g.fillStyle = '#1d3b34'; g.fillRect(x0, y0, o.W * k, o.H * k); g.fillStyle = '#23463d'; for (let y = 0; y < o.H; y++) for (let x = y % 2; x < o.W; x += 2) g.fillRect(x0 + x * k, y0 + y * k, k, k); g.strokeStyle = '#c9a06a'; g.lineWidth = Math.max(2, k * .14); g.strokeRect(x0, y0, o.W * k, o.H * k);
    if (o.f >= 0) { const s = 1 + (calme.matches ? 0 : Math.sin(o.t / 170) * .14), x = X(o.f), y = Y(o.f), a = g.createRadialGradient(x, y, 0, x, y, k * 1.7); a.addColorStop(0, '#fff3b8cc'); a.addColorStop(1, '#fff3b800'); g.fillStyle = a; g.fillRect(x - k * 1.7, y - k * 1.7, k * 3.4, k * 3.4); g.fillStyle = '#fff'; for (let i = 0; i < 6; i++) { const b = i * 1.047 + o.t / 1500; g.beginPath(); g.ellipse(x + Math.cos(b) * k * .32 * s, y + Math.sin(b) * k * .32 * s, k * .3 * s, k * .18 * s, b, 0, 7); g.fill(); } g.fillStyle = '#ffd34d'; g.beginPath(); g.arc(x, y, k * .22, 0, 7); g.fill(); }
    o.L.forEach(l => {
      const c = l.v ? l.col : '#77706a', n = l.c.length, P = l.c.map(i => [X(i), Y(i)]); if (l.v && n > 1 && o.u < 1) { const [a, b] = P.slice(-2); P[n - 1] = [a[0] + (b[0] - a[0]) * o.u, a[1] + (b[1] - a[1]) * o.u]; }
      const trait = (q, e) => { g.strokeStyle = q; g.lineWidth = e; g.lineCap = g.lineJoin = 'round'; g.beginPath(); P.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); if (n === 1) g.lineTo(P[0][0] + .01, P[0][1]); g.stroke(); }; trait(ENCRE, k * .62); trait(c, k * .4);
      for (let i = 1; i < n - 1; i++) { const [x, y] = P[i], a = Math.atan2(P[i + 1][1] - P[i - 1][1], P[i + 1][0] - P[i - 1][0]) + (i % 2 ? 1 : -1) * 1.05; g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(k * .1, 0); g.quadraticCurveTo(k * .34, -k * .3, k * .66, 0); g.quadraticCurveTo(k * .34, k * .3, k * .1, 0); g.fillStyle = c; g.fill(); g.strokeStyle = ENCRE; g.lineWidth = k * .07; g.stroke(); g.restore(); }
      const [x, y] = P[n - 1], [dx, dy] = M.HAIE.D[l.d]; g.save(); g.translate(x, y); g.rotate(Math.atan2(dy, dx)); g.lineWidth = k * .09; g.strokeStyle = ENCRE; g.fillStyle = l.v ? '#fff3dc' : '#a59c92'; for (let i = 0; i < 5; i++) { const a = Math.PI + (i - 2) * .62; g.beginPath(); g.ellipse(Math.cos(a) * k * .4, Math.sin(a) * k * .4, k * .32, k * .2, a, 0, 7); g.fill(); g.stroke(); } g.fillStyle = c; g.beginPath(); g.arc(0, 0, k * .5, 0, 7); g.fill(); g.stroke();
      [-1, 1].forEach(s => { if (l.v) { g.fillStyle = '#fff'; g.beginPath(); g.arc(k * .17, s * k * .2, k * .16, 0, 7); g.fill(); g.fillStyle = ENCRE; g.beginPath(); g.arc(k * .23, s * k * .2, k * .08, 0, 7); g.fill(); } else { g.beginPath(); g.moveTo(k * .05, s * k * .2 - k * .1); g.lineTo(k * .27, s * k * .2 + k * .1); g.moveTo(k * .27, s * k * .2 - k * .1); g.lineTo(k * .05, s * k * .2 + k * .1); g.stroke(); } }); g.restore();
      if (o.pause) { const b = calme.matches ? 0 : (o.t / 500) % 1; g.fillStyle = l.col; g.globalAlpha = 1 - b * .6; for (let i = 1; i < 4; i++) { const u = k * (.7 + i * .75 + b * .4); g.save(); g.translate(x + dx * u, y + dy * u); g.rotate(Math.atan2(dy, dx)); g.beginPath(); g.moveTo(k * .3, 0); g.lineTo(-k * .15, -k * .32); g.lineTo(-k * .15, k * .32); g.fill(); g.restore(); } g.globalAlpha = 1; g.font = `800 ${Math.max(12, k * .95)}px Alegreya Sans, sans-serif`; g.textAlign = 'center'; g.lineWidth = k * .22; g.strokeStyle = ENCRE; g.fillStyle = '#fff3dc'; g.strokeText(l.nom, x, y - k); g.fillText(l.nom, x, y - k); }
    });
  }
  let poste5 = null;
  // La commande : quatre flèches, un doigt qui glisse, ou les flèches du clavier. dit(direction)
  function croix(z, dit, col) {
    z.innerHTML += `<div class="x5croix" style="--c:${col}">${['Haut', 'Droite', 'Bas', 'Gauche'].map((n, i) => `<button type="button" class="d${i}" data-d="${i}" aria-label="${n}"><svg viewBox="0 0 24 24" aria-hidden="true"><path transform="rotate(${i * 90} 12 12)" d="M12 3 21 14h-5v7H8v-7H3z"/></svg></button>`).join('')}</div>`;
    const c = z.querySelector('.x5croix'); let t = null; const va = d => { const b = c.querySelector(`.d${d}`); b.classList.remove('la'); void b.offsetWidth; b.classList.add('la'); navigator.vibrate?.(12); dit(d); };
    c.addEventListener('pointerdown', e => { e.preventDefault(); const b = e.target.closest('[data-d]'); if (b) return va(+b.dataset.d); t = [e.clientX, e.clientY]; c.setPointerCapture?.(e.pointerId); });
    c.addEventListener('pointermove', e => { if (!t) return; const x = e.clientX - t[0], y = e.clientY - t[1]; if (Math.max(Math.abs(x), Math.abs(y)) < 26) return; t = [e.clientX, e.clientY]; va(Math.abs(x) > Math.abs(y) ? x > 0 ? 1 : 3 : y > 0 ? 2 : 0); }); ['pointerup', 'pointercancel'].forEach(k => c.addEventListener(k, () => { t = null; }));
    c.addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b && !e.detail) va(+b.dataset.d); }); poste5 = { c, va };
  }
  addEventListener('keydown', e => { const d = ['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft'].indexOf(e.key); if (d < 0 || !poste5?.c.isConnected) return; e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) poste5.va(d); }, true);
  // L'essai : un petit massif sur le téléphone, trois fleurs à cueillir
  function essai5(z, col) {
    z.innerHTML = '<canvas class="x5 petit"></canvas>'; const W = 13, H = 9, l = { c: [4 * W + 1], d: 1, v: true, col, nom: '' }, F = [4 * W + 8, 1 * W + 9, 6 * W + 3], q = []; let n = 0, t0 = performance.now() + 1200, fini = false; croix(z, d => { const a = q.at(-1) ?? l.d; if (q.length < 2 && a !== d && (a + 2) % 4 !== d) q.push(d); }, col); const cv = z.querySelector('canvas');
    const pas = t => { if (!cv.isConnected) return; while (!fini && t - t0 > 330) { t0 += 330; l.d = q.shift() ?? l.d; const i = l.c.at(-1), x = i % W + M.HAIE.D[l.d][0], y = (i / W | 0) + M.HAIE.D[l.d][1], j = y * W + x; if (x < 0 || y < 0 || x >= W || y >= H || l.c.includes(j)) { l.v = false; fini = true; Sons.joue('faute'); setTimeout(() => cv.isConnected && Tuto.geste('mal', true), 900); break; } l.c.push(j); if (j === F[n]) { Sons.joue('objet'); if (++n === 3) { fini = true; setTimeout(() => cv.isConnected && Tuto.geste('bien', true), 700); } } } massif(cv, { W, H, L: [l], f: F[n] ?? -1, u: fini ? 1 : Math.max(0, Math.min(1, (t - t0) / 330)), t }); requestAnimationFrame(pas); }; requestAnimationFrame(pas);
  }

  /* ---------- Ce qui se joue directement sur le téléphone ---------- */
  // En trois gestes. o : depart, but, sorts, s (sorts déjà lancés), envoi(suite)
  function gestes(z, o) {
    let s = [...o.s], neuf = false; const etats = () => s.reduce((l, k) => [...l, M.mue(l.at(-1), k)], [o.depart]);
    const peint = () => {
      const E = etats(), ici = E.at(-1), fini = M.memeObjet(ici, o.but), plein = s.length >= 3;
      z.innerHTML = `<div class="x4but"><div class="${neuf ? 'mue' : ''}"><small>Ton objet</small>${chose(ici)}</div>${fini ? '<b class="x4egal">=</b>' : fleche}<div class="modele4"><small>Modèle</small>${chose(o.but)}</div></div>
        <div class="x4pas">${[0, 1, 2].map(i => `<span class="${i < s.length ? 'la' : ''}">${i < s.length ? M.SORTS[s[i]].nom : i + 1}</span>`).join('')}</div>
        ${fini ? '<p class="coach bien">Exactement pareil. Bravo !</p>' : `${plein ? '<p class="coach mal">Trois gestes, et ce n’est pas encore ça. Reviens en arrière.</p>' : ''}<div class="x4sorts">${o.sorts.map(k => { const a = M.mue(ici, k), rien = M.memeObjet(a, ici); return `<button type="button" data-k="${k}" ${plein || rien ? 'disabled' : ''}><span class="x4av">${chose(ici)}${fleche}${chose(a)}</span><b>${M.SORTS[k].nom}</b><small>${rien ? 'ne change rien' : M.SORTS[k].d}</small></button>`; }).join('')}</div><div class="x4arr"><button type="button" data-r="1" ${s.length ? '' : 'disabled'}>Retour en arrière</button><button type="button" data-r="9" ${s.length > 1 ? '' : 'disabled'}>Tout refaire</button></div>`}`;
      neuf = false; return fini;
    };
    z.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.dataset.k) { if (s.length >= 3) return; s.push(+b.dataset.k); neuf = true; } else s = b.dataset.r === '1' ? s.slice(0, -1) : []; const f = peint(); Sons.joue(f ? 'trouve' : b.dataset.k ? 'bulle' : 'main'); if (f) navigator.vibrate?.(60); o.envoi([...s], f); }); peint();
  }
  // La tige capricieuse. o : k (plante), but, envoi(secondes, hauteur). Tout se passe sur le téléphone : aucun décalage
  function arroser(z, o) {
    const C = M.TIGES[o.k]; z.innerHTML = `<p class="x4car2"><b>${C.nom}</b>${C.d}</p><div class="x4serre seule">${regle}<div class="x4tige" style="left:56%;height:0"><b></b><i></i></div>${C.cache != null ? `<div class="x4rideau" style="bottom:${C.cache}%"></div>` : ''}${ruban(o.but)}</div><button type="button" class="x4eau or enorme">Garde le doigt ici pour arroser</button>`;
    const t = z.querySelector('.x4tige'), b = z.querySelector('.x4eau'); let t0 = 0, fini = false;
    const pas = () => { if (!t0 || fini || !z.isConnected) return; const s = (performance.now() - t0) / 1000, h = Math.min(100, C.h(s)); t.style.height = h + '%'; if (h >= 100) return lache(); requestAnimationFrame(pas); };
    const presse = e => { e.preventDefault(); e.stopPropagation(); if (t0 || fini) return; t0 = performance.now(); b.setPointerCapture?.(e.pointerId ?? 0); b.classList.add('coule'); b.textContent = 'Lâche à la bonne hauteur !'; Sons.joue('bulle'); requestAnimationFrame(pas); };
    const lache = () => { if (!t0 || fini) return; fini = true; const s = (performance.now() - t0) / 1000, h = M.hautTige(o.k, s); b.disabled = true; b.classList.remove('coule'); b.textContent = 'Lâché !'; z.classList.add('fini5'); t.style.height = h + '%'; Sons.joue('stop'); navigator.vibrate?.(40); setTimeout(() => o.envoi(s, h), 900); };
    z.addEventListener('pointerdown', e => { try { presse(e); } catch { } }); ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(k => b.addEventListener(k, lache)); b.addEventListener('contextmenu', e => e.preventDefault());
    b.addEventListener('keydown', e => { if ([' ', 'Enter'].includes(e.key)) presse(e); }); b.addEventListener('keyup', e => { if ([' ', 'Enter'].includes(e.key)) { e.preventDefault(); lache(); } }); b.addEventListener('blur', lache);
  }
  // La séquence d'étoiles. o : k, but (bon ordre), lire (l'essai montre d'abord la suite), envoi(liste)
  function pave(z, o) {
    const K = M.CONSTELLATIONS[o.k], l = []; let libre = !o.lire, fini = false;
    z.innerHTML = `<div class="x4pave"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${traits(K)}</svg>${K.p.map(([x, y], i) => `<button type="button" data-e="${i}" style="left:${x}%;top:${y}%;--c:${ASTRES[i]}" aria-label="Étoile ${i + 1}">${etoile(i)}</button>`).join('')}</div><div class="x4fait">${o.but.map(() => '<i></i>').join('')}</div>`;
    const B = [...z.querySelectorAll('[data-e]')], F = [...z.querySelectorAll('.x4fait i')], eclat = i => { Sons.joue('note', i); B[i].classList.remove('luit'); void B[i].offsetWidth; B[i].classList.add('luit'); };
    if (o.lire) { o.but.forEach((x, n) => setTimeout(() => { if (z.isConnected) eclat(x); }, 700 + n * M.PASSEQ)); setTimeout(() => { libre = true; z.classList.add('pret4'); }, 700 + o.but.length * M.PASSEQ); }
    const touche = i => { if (!libre || fini) return; eclat(i); const n = l.length, bon = o.but[n] === i; l.push(i); F[n].innerHTML = bon ? etoile(i) : '✗'; F[n].className = bon ? 'ok' : 'non'; if (!bon || l.length === o.but.length) { fini = true; z.classList.add('fini4'); if (!bon) { setTimeout(() => Sons.joue('faute'), 150); navigator.vibrate?.(150); } o.envoi([...l], bon); } };
    B.forEach(b => { b.addEventListener('pointerdown', e => { e.preventDefault(); touche(+b.dataset.e); }); b.addEventListener('click', e => { if (!e.detail) touche(+b.dataset.e); }); });
  }

  const E1 = { depart: [0, 0, 0, 0], but: [0, 3, 1, 0], sorts: [2, 0] }, T1 = { k: 0, but: 60 };
  function monte(el, V, moi, ech, agir) {
    const z = el.querySelector('[data-x4]:not([data-la])'); if (z) {
      z.dataset.la = 1; const G = V.jeu, [k, e] = z.dataset.x4.split('/');
      if (k === 'gestes') gestes(z, e === 'essai' ? { ...E1, s: [], envoi: (s, f) => { if (f) setTimeout(() => Tuto.geste('fin', true), 1300); } } : { ...G, s: G.s[moi], envoi: s => agir('geste', s) });
      if (k === 'lierres') e === 'essai' ? essai5(z, COL5(V.j[moi].maison)) : croix(z, d => agir('vire', d), COL5(V.j[moi].maison));
      if (k === 'tiges') arroser(z, e === 'essai' ? { ...T1, envoi: (s, h) => Tuto.geste('h' + Math.round(h), true) } : { k: G.k, but: G.but, envoi: s => agir('arrose', s) });
      if (k === 'sequence') pave(z, e === 'essai' ? { k: 1, but: [0, 3, 2], lire: true, envoi: (l, f) => setTimeout(() => Tuto.geste(f ? 'bien' : 'mal', true), 900) } : { k: G.k, but: G.envers ? [...G.seq].reverse() : G.seq, envoi: l => agir('rejoue', l) });
    }
    avant.monte(el, V, moi, ech, agir);
  }

  /* ---------- La télé ---------- */
  function tele(x) {
    const { coul, nom, tete } = x, J = p => x.V.j[p], ordinal = i => ['1re', '2e', '3e', '4e'][i];
    return {
      gestes: {
        titre: G => `Objet ${G.n} sur ${G.max}`,
        scene(G) {
          if (G.sous === 'montre') { let o = G.depart; return `<div class="x4chaine"><div>${chose(o)}<b>Au départ</b></div>${G.sol.map(k => { o = M.mue(o, k); return `${fleche}<div>${chose(o)}<b>${M.SORTS[k].nom}</b><small>${M.SORTS[k].d}</small></div>`; }).join('')}</div><p class="dit">${G.ordre.length ? `${nom(G.ordre[0])} a trouvé en premier.` : 'Personne n’a trouvé. Voici la solution.'}</p>`; }
          return `<div class="x4face"><div><small>Au départ</small>${chose(G.depart)}</div><div class="x4mil">${fleche}<b>En ${G.g} gestes</b></div><div class="modele4"><small>Modèle</small>${chose(G.but)}</div></div><div class="x4suivi">${G.s.map((l, p) => `<div class="${G.ordre.includes(p) ? 'ok' : ''}" style="--c:${coul(p)}">${tete(p)}${G.ordre.includes(p) ? `<b>${ordinal(G.ordre.indexOf(p))}</b>` : `<span>${[0, 1, 2].map(i => `<i class="${i < l.length ? 'la' : ''}"></i>`).join('')}</span>`}</div>`).join('')}</div>`;
        },
        maison: (G, p) => `${G.sous === 'montre' ? `+${G.gagne[p]}` : G.ordre.includes(p) ? 'trouvé !' : 'cherche…'} · ${G.pts[p]}`
      },
      lierres: {
        titre: G => `Manche ${G.n} sur ${G.max}`,
        scene(G) { const v = G.sous === 'montre' ? G.L.findIndex(l => l.v) : -1; return `<canvas class="x5" role="img" aria-label="Le massif vu de dessus"></canvas><p class="dit">${G.sous === 'pause' ? 'Repérez votre lierre et sa direction…' : G.sous === 'pousse' ? 'Le dernier lierre libre gagne la manche !' : v < 0 ? 'Tous coincés en même temps !' : `${nom(v)} a tenu le plus longtemps !`}</p>`; },
        suite(G, el) {
          const cv = el.querySelector('canvas.x5'); if (!cv) return; const neuf = !cv.x5; cv.x5 ??= {}; if (cv.x5.k !== G.k) cv.x5.t = performance.now(); Object.assign(cv.x5, { G, k: G.k, L: G.L.map((l, p) => ({ ...l, col: coul(p), nom: nom(p) })) }); if (!neuf) return;
          const pas = t => { if (!cv.isConnected) return; const { G, L } = cv.x5, u = G.sous === 'pousse' && !G.demo ? Math.min(1, (performance.now() - cv.x5.t) / (G.ms + 25)) : 1; massif(cv, { W: W5, H: H5, L: G.demo ? L.map(l => ({ ...l, c: l.c.slice(0, Math.max(1, Math.min(l.c.length, 1 + (performance.now() - cv.x5.t) / 130 | 0))) })) : L, f: G.f, u, t, pause: G.sous === 'pause' }); requestAnimationFrame(pas); }; requestAnimationFrame(pas);
        },
        maison: (G, p) => `${G.sous === 'montre' ? `+${G.gagne[p]}` : G.L[p].v ? 'pousse…' : 'coincé'}${G.sous === 'pousse' && G.fleurs[p] ? ` ${'✿'.repeat(G.fleurs[p])}` : ''} · ${G.pts[p]}`
      },
      tiges: {
        titre: G => G.n === G.max ? 'Dernière plante : elle compte double' : `Plante ${G.n} sur ${G.max}`,
        scene: G => { const C = M.TIGES[G.k], m = Math.max(...(G.gagne || [0])); return `<p class="x4car2"><b>${C.nom}</b>${C.d}</p>${serre(G, tete)}<p class="dit">${G.sous === 'vif' ? `Lâchez l’arrosoir à ${G.but} !` : m ? `Au plus près : ${G.rep.flatMap((r, p) => r !== null && G.gagne[p] && Math.abs(r - G.but) === Math.min(...G.rep.filter((x, q) => x !== null && G.gagne[q]).map(x => Math.abs(x - G.but))) ? [nom(p)] : []).join(', ')}` : 'Personne n’est tombé assez près.'}</p>`; },
        maison: (G, p) => `${G.sous === 'vif' ? G.rep[p] !== null ? 'a lâché' : 'arrose…' : `+${G.gagne[p]}`} · ${G.pts[p]}`
      },
      sequence: {
        titre: G => G.envers ? 'Dernière séquence : à l’envers !' : `Séquence ${G.n} sur ${G.max}`,
        scene(G) {
          const b = G.envers ? [...G.seq].reverse() : G.seq; return `${voute(G.k, G.sous === 'ecoute' ? G.seq : null, G.sous === 'montre' ? 'court' : '')}${G.sous === 'montre' ? suiteE(b) : ''}<p class="dit ${G.envers && G.sous !== 'montre' ? 'mal' : ''}">${G.sous === 'ecoute' ? G.envers ? 'Attention : il faudra la refaire à l’envers !' : `Regardez bien : ${G.seq.length} étoiles` : G.sous === 'vif' ? G.envers ? 'À l’envers ! Commencez par la dernière.' : 'À vous, sur votre téléphone' : G.rep.some(r => r === b.length) ? 'Voici le bon ordre.' : 'Personne ne l’a eue en entier. La voici.'}</p>`;
        },
        suite(G, el) { const z = el.querySelector('.x4ciel'); if (!z || z.dataset.son || G.sous !== 'ecoute' || el.classList.contains('demo')) return; z.dataset.son = 1; G.seq.forEach((x, n) => setTimeout(() => { if (z.isConnected) Sons.joue('note', x); }, 1400 + n * M.PASSEQ)); },
        maison: (G, p) => `${G.sous === 'ecoute' ? 'regarde le ciel' : G.sous === 'vif' ? G.rep[p] === null ? 'refait la suite…' : `${G.rep[p]} sur ${G.seq.length}` : `+${G.gagne[p]}`} · ${G.pts[p]}`
      }
    };
  }

  /* ---------- Le téléphone ---------- */
  function manette(x) {
    const { b, attend, nom, coul } = x, tt = q => `<span class="tete" style="--c:${coul(q)}">${sprite(x.V.j[q].perso)}</span>`;
    return {
      gestes(G) {
        const p = x.moi, i = G.ordre.indexOf(p); if (G.sous === 'montre') { let o = G.depart; return `<h2>${i < 0 ? 'La solution' : `Trouvé ! +${G.gagne[p]}`}</h2><div class="x4sol">${G.sol.map(k => { o = M.mue(o, k); return `<div>${chose(o)}<b>${M.SORTS[k].nom}</b></div>`; }).join('')}</div>`; }
        return i >= 0 ? `<h2>Trouvé !</h2><div class="x4seul">${chose(G.but)}</div><p class="gainM">+${x.V.n - i}</p>${attend('Les autres cherchent encore…')}` : `<div class="x4g" data-x4="gestes/${x.V.tour}-${G.n}"></div>`;
      },
      lierres(G) {
        const p = x.moi, f = G.fleurs[p]; if (G.sous === 'montre') return `<h2>${G.L[p].v ? 'Le dernier libre, c’est toi !' : 'Manche finie'}</h2><p class="gainM">+${G.gagne[p]}</p>${f ? `<p class="note">Dont ${f} fleur${f > 1 ? 's' : ''} de lune.</p>` : ''}`;
        return G.L[p].v ? `<h2 class="x5h" style="--c:${coul(p)}">Ton lierre a cette couleur</h2><div class="x5z" data-x4="lierres/${x.V.tour}-${G.n}"></div><p class="note">Regarde la télé. Touche une flèche ou glisse le doigt.</p>` : `<h2>Coincé !</h2>${attend('Les autres poussent encore…')}`;
      },
      tiges(G) {
        const p = x.moi, r = G.rep[p]; if (G.sous === 'montre') { const e = r === null ? 0 : Math.round(r) - G.but; return `<h2>${r === null ? 'Pas d’eau cette fois' : r >= 100 ? 'Elle a touché la verrière !' : !e ? 'Pile dessus !' : e > 0 ? `${e} de trop` : `Il manquait ${-e}`}</h2><p class="gainM">+${G.gagne[p]}</p><p class="note">Hauteur demandée : ${G.but}. La tienne : ${Math.round(r || 0)}.</p>`; }
        return r !== null ? `<h2>Lâché !</h2>${attend('On attend les autres…')}` : `<div class="x4t" data-x4="tiges/${x.V.tour}-${G.n}"></div>`;
      },
      sequence(G) {
        const p = x.moi, r = G.rep[p], n = G.seq.length; if (G.sous === 'ecoute') return `<h2>${G.envers ? 'À l’envers, cette fois !' : 'Regarde le ciel'}</h2><div class="x4seul">${etoile(1, 'tourne4')}</div>${attend(G.envers ? 'Retiens l’ordre, puis commence par la dernière étoile.' : 'La suite s’allume sur la télé.')}`;
        if (G.sous === 'montre') return `<h2>${r === n ? 'Parfait !' : 'Le bon ordre'}</h2>${suiteE(G.envers ? [...G.seq].reverse() : G.seq)}<p class="gainM">+${G.gagne[p]}</p>`;
        if (r !== null) return `<h2>${r === n ? 'Séquence complète !' : `${r} étoile${r > 1 ? 's' : ''} juste${r > 1 ? 's' : ''}`}</h2>${attend('On attend les autres…')}`;
        return `<h2>${G.envers ? 'À l’envers !' : 'Refais la suite'}</h2><div class="x4q" data-x4="sequence/${x.V.tour}-${G.n}"></div>`;
      }
    };
  }

  /* ---------- Tutoriels ---------- */
  const nul = [null, null, null, null], zero = [0, 0, 0, 0];
  const ge = o => ({ n: 1, max: 4, ...E1, g: 2, sol: [0, 2], s: [[], [], [], []], ordre: [], pts: zero, gagne: null, sous: 'vif', ...o }), ch = (x, y, s) => { const l = [y * W5 + x]; for (const [d, n] of s) for (let i = 0; i < n; i++) l.push(M.pasLierre(l.at(-1), d)); return l; }, li = (l, o) => ({ n: 1, max: 3, k: 0, demo: 1, ms: 200, f: -1, L: l.map(([x, y, s, v = true]) => ({ c: ch(x, y, s), d: s.at(-1)[0], v })), fleurs: zero, pts: zero, gagne: null, sous: 'pousse', ...o }), ti = o => ({ n: 1, max: 6, ...T1, rep: nul, pts: zero, gagne: null, sous: 'vif', ...o }), se = o => ({ n: 1, max: 6, k: 1, seq: [0, 3, 2], envers: false, rep: nul, pts: zero, gagne: null, sous: 'ecoute', ...o });
  const demos = {
    gestes: () => [
      ['À gauche, ton objet. À droite, le modèle. Il faut qu’ils deviennent exactement pareils.', ge()],
      ['Chaque bouton montre l’objet avant et après. Ici, Gonflette agrandit, mais rend vert.', `<div class="x4face"><div>${chose([0, 0, 0, 0])}</div><div class="x4mil">${fleche}<b>Gonflette</b></div><div>${chose([0, 2, 1, 0])}</div></div>`],
      ['L’ordre compte. Gonflette puis Givre : une grande tasse bleue, comme le modèle !', ge({ sous: 'montre', ordre: [2], gagne: [0, 0, 4, 0] })],
      ['Trois gestes au plus, mais tu peux toujours revenir en arrière. Plus tu trouves vite, plus tu marques.', ge({ s: [[0], [2, 0], [], [0]], ordre: [2] })]],
    lierres: () => [
      ['Quatre lierres, un par maison. Repère ta couleur et ta direction de départ.', li([[5, 3, [[1, 0]]], [24, 3, [[3, 0]]], [5, 11, [[1, 0]]], [24, 11, [[3, 0]]]], { sous: 'pause' })],
      ['Ils avancent tout seuls, de plus en plus vite. Sur ton téléphone, tu ne fais que tourner.', li([[5, 3, [[1, 6], [2, 4], [1, 5]]], [24, 3, [[3, 5], [0, 2], [3, 6]]], [5, 11, [[1, 8], [0, 1], [1, 4]]], [24, 11, [[3, 4], [0, 5], [3, 4]]]])],
      ['Un mur ou une branche, et il se coince. Passe devant les autres pour leur fermer la route !', li([[5, 3, [[1, 13], [2, 9]]], [24, 3, [[3, 3], [2, 3], [1, 2]]], [5, 11, [[1, 12]], false], [24, 11, [[3, 2], [0, 2], [1, 3]]]])],
      ['1 point par maison coincée avant toi, et 1 par fleur de lune. Oseras-tu le détour ?', li([[5, 3, [[1, 9], [2, 4], [1, 3]]], [24, 3, [[3, 4], [2, 3]], false], [5, 11, [[1, 5], [0, 2]], false], [24, 11, [[3, 3], [0, 3]]]], { f: 7 * W5 + 18 })]],
    tiges: () => [
      ['Le ruban doré montre la hauteur à atteindre, ici 60. La même pour tout le monde.', ti()],
      ['Garde le doigt sur l’arrosoir, et ta tige pousse. Lâche, et elle s’arrête. Un seul essai !', ti({ rep: [-1, null, -1, null] })],
      ['Les tiges se dévoilent ensemble. Pile dessus : 5 points. Plus tu es loin, moins tu marques.', ti({ sous: 'montre', rep: [61, 52, 74, 40], gagne: [5, 3, 1, 1] })],
      ['Six plantes, six caractères. La cinquième se cache à mi-chemin, et la dernière est invisible.', ti({ n: 6, k: 5, but: 72, sous: 'montre', rep: [66, 80, 72, 91], gagne: [6, 6, 10, 2] })]],
    sequence: () => [
      ['Les étoiles s’allument l’une après l’autre sur la télé. Retiens leur ordre.', se()],
      ['Ton téléphone montre la même constellation. Touche les étoiles dans le même ordre.', se({ sous: 'vif', rep: [null, 3, null, 1] })],
      ['1 point par étoile juste, et 2 de plus si tout est juste. À la première erreur, tu t’arrêtes.', se({ sous: 'montre', rep: [3, 3, 2, 1], gagne: [5, 5, 2, 1] })],
      ['La suite s’allonge à chaque manche. Et la dernière se refait à l’envers !', se({ n: 6, envers: true, sous: 'vif' })]]
  };
  const essais = o => { const { g, coach, encore } = o; return {
    gestes: { init: () => ({ f: 0 }), html: e => e.f ? `<div class="x4seul">${chose(E1.but)}</div>${coach('Oui ! Dans l’autre sens, la tasse finit verte : l’ordre compte.', 'bien')}${encore()}` : `${coach('Fais une grande tasse bleue. Touche un sort pour l’essayer.')}<div class="x4g" data-x4="gestes/essai"></div>`, va(e, a) { if (a === 'fin') e.f = 1; } },
    lierres: { init: () => ({ r: '' }), html: e => e.r ? coach(e.r === 'bien' ? 'Trois fleurs, bravo ! En jeu, trois autres lierres te barrent la route.' : 'Coincé ! Tourne avant le mur, et jamais sur ta propre branche.', e.r) + encore() : `${coach('Cueille les trois fleurs sans te coincer.')}<div class="x5z" data-x4="lierres/essai"></div>`, va(e, a) { if (a === 'bien' || a === 'mal') { e.r = a; Sons.joue(a === 'bien' ? 'juste' : 'faute'); } } },
    tiges: { init: () => ({ r: null }), html: e => e.r === null ? `${coach('Vise le ruban doré, à 60.')}<div class="x4t" data-x4="tiges/essai"></div>` : `<div class="x4seul"><p class="nb"><small>Ta tige</small>${e.r}<i>pour 60</i></p></div>${Math.abs(e.r - 60) <= 4 ? coach('Quelle main ! En jeu, les plantes suivantes sont moins sages.', 'bien') : coach(e.r > 60 ? 'Trop haut. Lâche un peu plus tôt.' : 'Trop bas. Garde le doigt un peu plus longtemps.', 'mal')}${encore()}`, va(e, a) { if (a[0] === 'h') { e.r = +a.slice(1); Sons.joue(Math.abs(e.r - 60) <= 4 ? 'juste' : 'faute'); } } },
    sequence: { init: () => ({ r: '' }), html: e => e.r ? coach(e.r === 'bien' ? 'Parfait, trois sur trois. En jeu, la suite s’allonge.' : 'Pas dans cet ordre. Regarde bien la suite avant de toucher.', e.r) + encore() : `${coach('Regarde la suite, puis refais-la.')}<div class="x4q" data-x4="sequence/essai"></div>`, va(e, a) { if (a === 'bien' || a === 'mal') { e.r = a; Sons.joue(a === 'bien' ? 'juste' : 'faute'); } } }
  }; };

  Object.assign(Lot2, {
    tele: x => Object.assign(avant.tele(x), tele(x)), manette: x => Object.assign(avant.manette(x), manette(x)), monte, demos: Object.assign(Lot2.demos, demos), essais: o => ({ ...avant.essais(o), ...essais(o) }),
    BRUIT: Object.assign(Lot2.BRUIT, { mue: 'bulle', coince: 'faute', fleur: 'objet', lierre: 'vent', pousse: 'vent', ciel: 'main' })
  });
})();
