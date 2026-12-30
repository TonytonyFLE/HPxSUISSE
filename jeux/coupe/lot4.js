// LOT 4 : quatre mini-jeux (en trois gestes, mensongère, entre deux tiges, séquence d'étoiles). Même forme que lot3.js. Toutes les classes CSS commencent par x4.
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
  const pot = '<path d="M26 66h48l-6 29H32z" fill="#b5613a" ' + st + '/><path d="M22 58h56v11H22z" fill="#cf7a4c" ' + st + '/>', oeil = (x, y, r = 2.4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${ENCRE}"/>`, feuille = (x, y, a, c = '#3f9a5c', l = 18) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0Q${l * .4}-${l * .5} ${l} 0 ${l * .4} ${l * .5} 0 0z" fill="${c}" ${st}/>`, tige = (d, c = '#2f7a4a') => `<path d="${d}" fill="none" stroke="${ENCRE}" stroke-width="7" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="3.600" stroke-linecap="round"/>`;
  const HAUT = [
    () => `${tige('M42 58 34 20M50 58V12M58 58l9-36', '#d8486a')}<path d="M27 21q8-12 15 0z" fill="#f2c9a0" ${st}/><path d="M42 13q8-12 16 0z" fill="#f2c9a0" ${st}/><path d="M60 23q8-12 15 0z" fill="#f2c9a0" ${st}/><path d="M72 40q8 2 10 9M20 38q-7 3-8 10" fill="none" stroke="#3f9a5c" stroke-width="3" stroke-linecap="round"/>`,
    () => `${tige('M50 58V34')}${[0, 60, 120, 180, 240, 300].map(a => `<path transform="rotate(${a} 50 26)" d="M50 26q-7-13 0-23 7 10 0 23z" fill="#fff" ${st}/>`).join('')}<circle cx="50" cy="26" r="8" fill="#f2c230" ${st}/><path d="m44 22 5 3M56 22l-5 3" ${st} stroke-width="2"/>${oeil(47, 27, 1.6)}${oeil(53, 27, 1.6)}${feuille(50, 52, -20)}${feuille(50, 52, 200)}`,
    () => `${tige('M50 58V10')}${[[18, 0], [30, 1], [43, 0]].map(([y]) => `<path d="M50 ${y}l22-8-3 7 5 2-7 3 2 5-19-4zM50 ${y}l-22-8 3 7-5 2 7 3-2 5 19-4z" fill="#57b05e" ${st}/>`).join('')}<path d="M43 8q7-9 14 0l-7 8z" fill="#57b05e" ${st}/><path d="M43 28q7 8 14 0z" fill="#8a1f2a" ${st} stroke-width="2"/>`,
    () => `${tige('M50 58V34M50 48 32 40M50 48l18-8')}${[[50, 20], [28, 32], [72, 32]].map(([x, y]) => [0, 72, 144, 216, 288].map(a => `<circle cx="${x + 7 * Math.cos(a / 57.3)}" cy="${y + 7 * Math.sin(a / 57.3)}" r="6.500" fill="#e0483e" ${st} stroke-width="2"/>`).join('')).join('')}<circle cx="44" cy="21" r="6" fill="#cfe6ff" ${st}/><circle cx="58" cy="21" r="6" fill="#cfe6ff" ${st}/><path d="M50 21h2" ${st}/>${oeil(44, 21)}${oeil(58, 21)}`,
    () => `<path d="M34 58q-8-28 16-30 24 2 16 30z" fill="#d9a066" ${st}/>${feuille(50, 29, -50)}${feuille(50, 29, -90, '#57b05e', 22)}${feuille(50, 29, -130)}<path d="m39 42 7 2M61 42l-7 2" ${st}/><circle cx="50" cy="48" r="4.500" fill="#ff7a6a" ${st} stroke-width="2"/><path d="M45 55q5-4 10 0" fill="none" ${st}/><path d="M66 50q9 1 12 6M68 45q9-2 14 1" fill="none" stroke="#bfe3ff" stroke-width="3" stroke-linecap="round"/>`,
    () => `${tige('M50 58V36')}<path d="M34 38Q30 12 38 8l6 9 6-11 6 11 6-9q8 4 4 30-16 8-32 0z" fill="#3f63dd" ${st}/><circle cx="43" cy="27" r="6" fill="#fff" ${st}/><circle cx="57" cy="27" r="6" fill="#fff" ${st}/>${oeil(43, 27)}${oeil(57, 27)}<path d="M37 36q5 3 9 0M54 36q5 3 9 0" fill="none" stroke="#9db8ff" stroke-width="2.400"/>${feuille(50, 54, -15)}${feuille(50, 54, 195)}`,
    () => `<path d="M35 58V24q0-15 15-15t15 15v34z" fill="#4fae5a" ${st}/><path d="M35 44H26q-6 0-6-7v-6M65 38h9q6 0 6-7v-6" fill="none" stroke="${ENCRE}" stroke-width="13" stroke-linecap="round"/><path d="M35 44H26q-6 0-6-7v-6M65 38h9q6 0 6-7v-6" fill="none" stroke="#4fae5a" stroke-width="8" stroke-linecap="round"/>${oeil(44, 27)}${oeil(56, 27)}<path d="M44 35q6 7 12 0" fill="none" ${st}/><circle cx="39" cy="33" r="3" fill="#ff9e9e"/><circle cx="61" cy="33" r="3" fill="#ff9e9e"/><path d="m50 9-6-6 6 2 6-2z" fill="#ff7ab0" ${st} stroke-width="2"/>`,
    () => `<path d="M46 50h8v9h-8z" fill="#8a5a30" ${st}/><path d="M50 18 72 52H28z" fill="#2f8a55" ${st}/><path d="M50 8 65 33H35z" fill="#3f9a5c" ${st}/><path d="m41 34 6 3M59 34l-6 3" ${st}/>${oeil(45, 40, 2)}${oeil(55, 40, 2)}<path d="M45 48q5-5 10 0" fill="none" ${st}/>`,
    () => `<path d="M42 20q-4 30 8 40 12-10 8-40-8-6-16 0z" fill="#f08a2a" ${st}/><path d="M43 32h6M51 42h5" stroke="#b8571a" stroke-width="2.400" stroke-linecap="round"/>${feuille(50, 18, -60, '#57b05e', 15)}${feuille(50, 18, -90)}${feuille(50, 18, -120, '#57b05e', 15)}<path d="M58 34Q74 14 88 20q-2 6-6 8 4 1 4 4-10 12-28 10zM42 34Q26 14 12 20q2 6 6 8-4 1-4 4 10 12 28 10z" fill="#f4f7ff" ${st}/>`,
    () => `<path d="M42 58V28h16v30z" fill="#eef7e2" ${st}/><path d="M42 40Q36 24 26 16M50 32V14M58 40q6-16 16-24" fill="none" stroke="${ENCRE}" stroke-width="10" stroke-linecap="round"/><path d="M42 40Q36 24 26 16M50 32V14M58 40q6-16 16-24" fill="none" stroke="#4fae5a" stroke-width="5" stroke-linecap="round"/><path d="M28 14 50 5l22 9-22 9z" fill="#2b2f55" ${st}/><path d="M70 15v13" stroke="#f2c230" stroke-width="3"/><circle cx="70" cy="30" r="3" fill="#f2c230"/><circle cx="46" cy="42" r="4" fill="#fff" ${st} stroke-width="2"/><circle cx="55" cy="42" r="4" fill="#fff" ${st} stroke-width="2"/>${oeil(46, 42, 1.4)}${oeil(55, 42, 1.4)}<path d="M47 51q3 3 6 0" fill="none" ${st} stroke-width="2"/>`
  ];
  const plante = (i, c = '') => `<svg class="x4p ${c}" viewBox="0 0 100 100" aria-hidden="true">${i < 0 ? `${pot}<path d="M16 62Q18 14 50 10q32 4 34 52-8 7-17 1-9 7-17 0-8 7-17 0-9 6-17-1z" fill="#6a3fb0" ${st}/><path d="M50 10q-8 22-10 50M50 10q10 22 14 50" fill="none" stroke="#4c2a86" stroke-width="2.600"/><text x="50" y="47" text-anchor="middle" font-size="30" font-weight="800" fill="#ffd34d">?</text>` : HAUT[i]() + pot}</svg>`;
  const nomP = i => M.PLANTES[i][0], maj1 = t => t[0].toUpperCase() + t.slice(1), insec = t => t.replace(/ ([!?»…])/g, '\u00a0$1'), dire = t => insec(`«\u00a0${t} »`), annonce = G => G.phrase ? G.phrase.replace('{1}', nomP(G.dit)) : `C’est ${nomP(G.dit)} !`;
  const ASTRES = ['#ff6b5e', '#ffd34d', '#5fd98a', '#5ca8ff', '#c58bff', '#ff9ed2', '#f4f7ff'];
  const etoile = (n, c = '') => `<svg class="x4s ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 1.500 3.200 6.900 7.500.9-5.500 5.200 1.400 7.500L12 18.300 5.400 22l1.400-7.500L1.300 9.300l7.500-.9z" fill="${ASTRES[n]}" stroke="${ENCRE}" stroke-width="1.500"/></svg>`;
  const traits = K => K.l.map(([a, b]) => `<line x1="${K.p[a][0]}" y1="${K.p[a][1]}" x2="${K.p[b][0]}" y2="${K.p[b][1]}"/>`).join('');
  // seq : étoiles à allumer l'une après l'autre ; chaque éclat a son propre retard
  const voute = (k, seq, c = '') => { const K = M.CONSTELLATIONS[k]; return `<div class="x4ciel ${c}"><div class="x4int"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${traits(K)}</svg>${K.p.map(([x, y], i) => `<span style="left:${x}%;top:${y}%;--c:${ASTRES[i]}">${etoile(i)}${(seq || []).map((q, n) => q === i ? `<i style="animation-delay:${1400 + n * M.PASSEQ}ms"></i>` : '').join('')}</span>`).join('')}</div></div>`; };
  const suiteE = l => `<div class="x4suite">${l.map((x, i) => `<span><small>${i + 1}</small>${etoile(x)}</span>`).join('')}</div>`;
  const ZONES = ['Plus petite', 'Entre les deux', 'Plus grande'];
  const serre = (G, tete) => {
    const H = v => v / 14 * 100, bas = [0, G.a, G.b], hau = [G.a, G.b, 14], bon = G.sous === 'montre' ? M.zoneDe(G.a, G.b, G.x) : -1, pousse = G.sous === 'pousse';
    const tg = (n, x, c = '') => `<div class="x4tige ${c}" style="left:${x}%;height:${H(n)}%"><b>${c === 'va' ? '' : n}</b><i></i></div>`;
    return `<div class="x4serre"><div class="x4regle">${Array.from({ length: 13 }, (_, i) => `<span style="bottom:${H(i + 1)}%">${i + 1}</span>`).join('')}</div>${[0, 1, 2].map(z => `<div class="x4zone z${z} ${bon === z ? 'bon' : ''} ${G.cotes[z] ? '' : 'vide'}" style="bottom:${H(bas[z])}%;height:${H(hau[z] - bas[z])}%">${G.cotes[z] && !(G.sous !== 'vif' && tete && G.rep.some(r => r?.m > 0 && r.z === z)) ? `<p><b>+${G.cotes[z]}</b><span>${ZONES[z]}</span></p>` : ''}<div class="tetes">${G.sous !== 'vif' && tete ? G.rep.map((r, p) => r && r.m > 0 && r.z === z ? `<span class="x4mise">${tete(p)}<b>${r.m}</b></span>` : '').join('') : ''}</div></div>`).join('')}${tg(G.a, 30)}${tg(G.b, 62)}${G.sous === 'vif' ? '<div class="x4graine">?</div>' : tg(G.x, 46, pousse ? 'va' : 'neuve')}</div>`;
  };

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
  // Entre deux tiges. o : G, pts, envoi({ z, m })
  let mise = 2;
  function parier(z, o) {
    const { G, pts } = o, L = G.tout ? [...new Set([1, Math.ceil(pts / 4), Math.ceil(pts / 2), pts])] : [1, 2, 3, 4, 5].filter(m => m <= pts), H = [[1, G.a - 1], [G.a + 1, G.b - 1], [G.b + 1, 13]]; let m = L.includes(mise) ? mise : L[Math.min(1, L.length - 1)], fait = false;
    const peint = () => { z.innerHTML = `<p class="x4etape"><b>1</b> Combien de graines ?</p><div class="x4mises n${L.length}">${L.map(v => `<button type="button" data-m="${v}" aria-pressed="${v === m}">${G.tout && v === pts ? `<small>Tout</small>${v}` : v}</button>`).join('')}</div><p class="x4etape"><b>2</b> Où s’arrête la troisième tige ?</p><div class="x4zones">${[2, 1, 0].map(q => G.cotes[q] ? `<button type="button" data-z="${q}" class="z${q}" ${fait ? 'disabled' : ''}><b>${ZONES[q]}</b><small>${H[q][0] === H[q][1] ? `seulement ${H[q][0]}` : `de ${H[q][0]} à ${H[q][1]}`}</small><em>+${m * G.cotes[q]}</em></button>` : '').join('')}</div><button type="button" class="x4passe" data-z="p" ${fait ? 'disabled' : ''}>Ne rien miser</button>`; };
    z.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.dataset.m) { m = mise = +b.dataset.m; Sons.joue('stop'); return peint(); } fait = true; o.envoi(b.dataset.z === 'p' ? { z: 0, m: 0 } : { z: +b.dataset.z, m }); peint(); setTimeout(() => { fait = false; if (z.isConnected) peint(); }, 3000); }); peint();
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

  const E1 = { depart: [0, 0, 0, 0], but: [0, 3, 1, 0], sorts: [2, 0] }, T1 = { a: 3, b: 11, cotes: M.zones(3, 11).map(M.cote), tout: false };
  function monte(el, V, moi, ech, agir) {
    const z = el.querySelector('[data-x4]:not([data-la])'); if (z) {
      z.dataset.la = 1; const G = V.jeu, [k, e] = z.dataset.x4.split('/');
      if (k === 'gestes') gestes(z, e === 'essai' ? { ...E1, s: [], envoi: (s, f) => { if (f) setTimeout(() => Tuto.geste('fin', true), 1300); } } : { ...G, s: G.s[moi], envoi: s => agir('geste', s) });
      if (k === 'tiges') parier(z, e === 'essai' ? { G: T1, pts: 10, envoi: x => Tuto.geste(`m${x.z}/${x.m}`, true) } : { G, pts: G.pts[moi], envoi: x => agir('miser', x) });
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
      menteuse: {
        titre: G => `Pot ${G.n} sur ${G.max}`,
        scene(G) {
          const P = M.PNJ[G.pnj], m = G.sous === 'montre', v = m && G.dit === G.vraie, h = G.vu[G.pnj]; const qui = `<div class="x4qui">${P ? prof(G.pnj, m && G.pnj !== 'fridolin' && G.pnj !== 'gobelins' ? 2 : 0) : sprite(J(G.de).perso, m ? 2 : 0)}<b ${G.de >= 0 ? `style="--c:${coul(G.de)}"` : ''}>${P ? P.nom : nom(G.de)}</b>${P && G.de >= 0 ? `<small>parle pour ${nom(G.de)}</small>` : ''}</div>`;
          if (G.sous === 'annonce') return `<div class="x4parle">${qui}<div class="x4bulle attente">${nom(G.de)} regarde sous le voile…</div>${plante(-1)}</div><p class="dit">Vérité ou bluff ? Préparez-vous à regarder ses yeux.</p>`;
          const cote = (t, w, c) => `<div class="${c} ${m && w === v ? 'bon' : ''}"><b>${t}</b><div class="tetes">${m ? G.rep.map((r, p) => r === w ? tete(p) : '').join('') : ''}</div></div>`;
          return `<div class="x4parle">${qui}<div class="x4bulle"><p>${dire(annonce(G))}</p><small>${M.PLANTES[G.dit][1]}</small></div><div class="x4pot ${m ? 'ouvert' : ''}">${plante(m ? G.vraie : -1)}${m ? `<b>${maj1(nomP(G.vraie))}</b><i class="${v ? 'va' : 'pas2'}">${v ? 'Vérité !' : 'Mensonge !'}</i>` : ''}</div></div><div class="x4votes">${cote('Vérité', true, 'v1')}${cote('Mensonge', false, 'v0')}</div>${P ? `<p class="x4car">${h?.[1] ? `${P.car.replace(/\.$/, '')}. Ce soir : ${h[0]} mensonge${h[0] > 1 ? 's' : ''} sur ${h[1]}.` : P.car}</p>` : ''}`;
        },
        maison: (G, p) => `${G.sous === 'montre' ? p === G.de ? `a trompé ${G.gagne[p]}` : `+${G.gagne[p]}` : p === G.de ? G.sous === 'annonce' ? 'prépare sa phrase…' : 'attend les votes' : G.sous === 'annonce' ? 'observe' : G.rep[p] === null ? 'hésite…' : 'a voté'} · ${G.pts[p]}`, signe: (G, p) => G.sous !== 'montre' && p === G.de ? 2 : 0
      },
      tiges: {
        titre: G => G.tout ? 'Dernière plante : tout est permis' : `Plante ${G.n} sur ${G.max}`,
        scene: G => `${serre(G, tete)}<p class="dit">${G.sous === 'vif' ? 'Où s’arrête la troisième tige\u00a0? En doré, le gain par graine.' : G.sous === 'pousse' ? 'Elle pousse…' : `${G.x} : ${['plus petite', 'entre les deux', 'plus grande'][M.zoneDe(G.a, G.b, G.x)]} !`}</p>`,
        maison: (G, p) => `${G.sous === 'vif' ? G.rep[p] ? 'a misé' : 'réfléchit…' : G.sous === 'pousse' ? G.rep[p]?.m ? `mise ${G.rep[p].m}` : 'ne mise rien' : G.gagne[p] > 0 ? `+${G.gagne[p]}` : G.gagne[p] < 0 ? `−${-G.gagne[p]}` : '0'} · ${G.pts[p]}`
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
      menteuse(G) {
        const p = x.moi, P = M.PNJ[G.pnj], m = G.sous === 'montre', qui = P ? P.nom : nom(G.de);
        if (m) { const v = G.dit === G.vraie, t = p === G.de ? G.gagne[p] ? `${G.gagne[p]} maison${G.gagne[p] > 1 ? 's' : ''} trompée${G.gagne[p] > 1 ? 's' : ''} !` : 'Personne n’est tombé dans le piège' : G.gagne[p] ? 'Bien vu !' : 'Raté…'; return `<h2>${t}</h2><div class="x4seul">${plante(G.vraie)}</div><p class="note">${v ? 'C’était la vérité.' : 'C’était un mensonge.'}</p><p class="gainM">+${G.gagne[p]}</p>`; }
        if (G.sous === 'annonce') return p === G.de ? `<div class="x4mien"><small>Sous le voile, il y a</small>${plante(G.vraie)}<b>${maj1(nomP(G.vraie))}</b></div><p class="note">Choisis ce que tu annonces, puis dis-le à voix haute.</p>${G.opt.map(i => b('annonce', i, `${plante(i)}<span><b>${maj1(nomP(i))}</b><small>${i === G.vraie ? 'la vérité' : 'un mensonge'}</small></span>`, `x4dire ${i === G.vraie ? 'v1' : 'v0'}`)).join('')}` : `<h2>${qui} tient le pot</h2><div class="x4seul">${plante(-1)}</div>${attend('Observe bien son visage.')}`;
        if (p === G.de) return P ? `<h2>${P.nom} parle pour toi</h2>${attend('Les autres votent.')}` : `<h2>Garde ton sérieux</h2><p class="carteM">${dire(annonce(G))}</p>${attend('Les autres votent.')}`;
        return `<p class="carteM"><small>${qui}</small>${dire(annonce(G))}</p>${G.rep[p] === null ? `<h2>Tu y crois ?</h2><div class="x4oui">${b('croire', true, 'Vérité', 'vert')}${b('croire', false, 'Mensonge', 'rouge')}</div>${P ? `<p class="note">${P.car}</p>` : ''}` : `<h2>${G.rep[p] ? 'Tu y crois' : 'Tu n’y crois pas'}</h2>${attend('On attend les autres…')}`}`;
      },
      tiges(G) {
        const p = x.moi, r = G.rep[p], g = `<p class="x4graines"><b>${G.pts[p]}</b> graine${G.pts[p] > 1 ? 's' : ''}</p>`; if (G.sous === 'montre') return `<h2>${G.gagne[p] > 0 ? 'Gagné !' : G.gagne[p] < 0 ? 'Perdu…' : 'Rien misé'}</h2><p class="gainM">${G.gagne[p] < 0 ? `−${-G.gagne[p]}` : `+${G.gagne[p]}`}</p>${g}`;
        if (r || G.sous === 'pousse') return `${g}<h2>${r?.m ? `${r.m} graine${r.m > 1 ? 's' : ''} sur` : 'Tu ne mises rien'}</h2>${r?.m ? `<p class="x4pari z${r.z}">${ZONES[r.z]}</p>` : ''}${attend(G.sous === 'pousse' ? 'Regarde la tige pousser…' : 'On attend les autres…')}`;
        return `${g}<div class="x4t" data-x4="tiges/${x.V.tour}-${G.n}"></div>`;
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
  const ge = o => ({ n: 1, max: 4, ...E1, g: 2, sol: [0, 2], s: [[], [], [], []], ordre: [], pts: zero, gagne: null, sous: 'vif', ...o }), me = o => ({ n: 1, max: 8, de: -1, pnj: 'fridolin', phrase: M.PNJ.fridolin.faux[0], dit: 1, vraie: 6, rep: nul, pts: zero, vu: {}, gagne: null, sous: 'vif', ...o }), ti = o => ({ n: 1, max: 6, ...T1, rep: nul, pts: [10, 10, 10, 10], gagne: null, sous: 'vif', ...o }), se = o => ({ n: 1, max: 6, k: 1, seq: [0, 3, 2], envers: false, rep: nul, pts: zero, gagne: null, sous: 'ecoute', ...o });
  const demos = {
    gestes: () => [
      ['À gauche, ton objet. À droite, le modèle. Il faut qu’ils deviennent exactement pareils.', ge()],
      ['Chaque bouton montre l’objet avant et après. Ici, Gonflette agrandit, mais rend vert.', `<div class="x4face"><div>${chose([0, 0, 0, 0])}</div><div class="x4mil">${fleche}<b>Gonflette</b></div><div>${chose([0, 2, 1, 0])}</div></div>`],
      ['L’ordre compte. Gonflette puis Givre : une grande tasse bleue, comme le modèle !', ge({ sous: 'montre', ordre: [2], gagne: [0, 0, 4, 0] })],
      ['Trois gestes au plus, mais tu peux toujours revenir en arrière. Plus tu trouves vite, plus tu marques.', ge({ s: [[0], [2, 0], [], [0]], ordre: [2] })]],
    menteuse: () => [
      ['Un pot est caché sous un voile. Quelqu’un annonce ce qu’il contient. C’est peut-être faux.', me()],
      ['Chaque personnage a son caractère. Écoute bien sa phrase, puis vote sur ton téléphone.', me({ pnj: 'gobelins', phrase: M.PNJ.gobelins.vrai[1], dit: 9, rep: [null, -1, null, -1] })],
      ['On soulève le voile. Bien deviner rapporte 2 points.', me({ sous: 'montre', rep: [true, false, false, true], gagne: [0, 2, 2, 0], vu: { fridolin: [1, 1] } })],
      ['Quand c’est ton tour, annonce une plante à voix haute, vraie ou fausse. Chaque maison trompée te donne 1 point.', me({ sous: 'montre', pnj: '', phrase: '', de: 0, dit: 5, vraie: 5, rep: [null, false, true, false], gagne: [2, 0, 2, 0] })]],
    tiges: () => [
      ['Deux tiges ont poussé, ici 3 et 11. Une troisième graine attend.', ti()],
      ['Mise 1 à 5 graines sur une zone. Le chiffre doré dit ce que rapporte chaque graine misée.', ti({ rep: [{ z: 1, m: 3 }, null, { z: 0, m: 1 }, null] })],
      ['La plante pousse. Personne ne sait où elle va s’arrêter.', ti({ sous: 'pousse', x: 7, rep: [{ z: 1, m: 3 }, { z: 1, m: 2 }, { z: 0, m: 1 }, { z: 2, m: 2 }] })],
      ['Bonne zone : tu gagnes. Mauvaise zone : tes graines sont perdues. Six plantes, et tout est permis à la dernière.', ti({ sous: 'montre', x: 7, rep: [{ z: 1, m: 3 }, { z: 1, m: 2 }, { z: 0, m: 1 }, { z: 2, m: 2 }], gagne: [3, 2, -1, -2] })]],
    sequence: () => [
      ['Les étoiles s’allument l’une après l’autre sur la télé. Retiens leur ordre.', se()],
      ['Ton téléphone montre la même constellation. Touche les étoiles dans le même ordre.', se({ sous: 'vif', rep: [null, 3, null, 1] })],
      ['1 point par étoile juste, et 2 de plus si tout est juste. À la première erreur, tu t’arrêtes.', se({ sous: 'montre', rep: [3, 3, 2, 1], gagne: [5, 5, 2, 1] })],
      ['La suite s’allonge à chaque manche. Et la dernière se refait à l’envers !', se({ n: 6, envers: true, sous: 'vif' })]]
  };
  const essais = o => { const { g, coach, encore } = o; return {
    gestes: { init: () => ({ f: 0 }), html: e => e.f ? `<div class="x4seul">${chose(E1.but)}</div>${coach('Oui ! Dans l’autre sens, la tasse finit verte : l’ordre compte.', 'bien')}${encore()}` : `${coach('Fais une grande tasse bleue. Touche un sort pour l’essayer.')}<div class="x4g" data-x4="gestes/essai"></div>`, va(e, a) { if (a === 'fin') e.f = 1; } },
    menteuse: { init: () => ({ r: null }), html: e => `<p class="carteM"><small>${M.PNJ.fridolin.nom}</small>${dire(M.PNJ.fridolin.faux[1].replace('{1}', nomP(1)))}</p>${e.r === null ? coach('On dit qu’il bafouille souvent quand il ment. Tu y crois ?') + `<div class="x4oui">${g('1', 'Vérité', 'vert')}${g('0', 'Mensonge', 'rouge')}</div>` : `<div class="x4seul">${plante(6)}</div>${e.r ? coach('Raté : c’était un cactus câlin. Il avait bafouillé !', 'mal') : coach('Bien vu ! C’était un cactus câlin.', 'bien')}${encore()}`}`, va(e, a) { if (a === '0' || a === '1') { e.r = a === '1'; Sons.joue(e.r ? 'faute' : 'juste'); } } },
    tiges: { init: () => ({ r: null }), html: e => e.r === null ? `${coach('Les deux tiges mesurent 3 et 11.')}<div class="x4t" data-x4="tiges/essai"></div>` : (() => { const [z, m] = e.r; return `${serre({ ...T1, sous: 'montre', x: 7, rep: nul })}${!m ? coach('Elle s’arrête à 7. Prudent : tu gardes tes graines.') : z === 1 ? coach(`Elle s’arrête à 7, entre les deux. Tu gagnes ${m} graine${m > 1 ? 's' : ''} !`, 'bien') : coach('Elle s’arrête à 7, entre les deux. Ta mise est perdue.', 'mal')}${encore()}`; })(), va(e, a) { if (a[0] === 'm') { e.r = a.slice(1).split('/').map(Number); Sons.joue(e.r[0] === 1 ? 'juste' : 'faute'); } } },
    sequence: { init: () => ({ r: '' }), html: e => e.r ? coach(e.r === 'bien' ? 'Parfait, trois sur trois. En jeu, la suite s’allonge.' : 'Pas dans cet ordre. Regarde bien la suite avant de toucher.', e.r) + encore() : `${coach('Regarde la suite, puis refais-la.')}<div class="x4q" data-x4="sequence/essai"></div>`, va(e, a) { if (a === 'bien' || a === 'mal') { e.r = a; Sons.joue(a === 'bien' ? 'juste' : 'faute'); } } }
  }; };

  Object.assign(Lot2, {
    tele: x => Object.assign(avant.tele(x), tele(x)), manette: x => Object.assign(avant.manette(x), manette(x)), monte, demos: Object.assign(Lot2.demos, demos), essais: o => ({ ...avant.essais(o), ...essais(o) }),
    BRUIT: Object.assign(Lot2.BRUIT, { mue: 'bulle', pot: 'main', annonce: 'carte', vrai: 'juste', faux: 'surprise', pousse: 'vent', ciel: 'main' })
  });
})();
