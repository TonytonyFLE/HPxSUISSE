// LOT 3 : cinq mini-jeux (placard, ombre, bête muette, avis de recherche, grand caquelon). Même forme que lot2.js, auquel ce fichier s'ajoute.
(() => {
  const M = Moteur, { esc, sprite } = Avatars, ENCRE = '#24120b', avant = { ...Lot2, tele: Lot2.tele, manette: Lot2.manette };
  const st = `stroke="${ENCRE}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
  const calme = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Dessins ---------- */
  const DEDANS = [
    c => `<path d="M34 44q-8 10-4 22m4-22q0 12 6 20m-6-20q8 6 14 18" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
    c => `<path d="M20 54q10-6 20 0t20 0v16q0 6-6 6H26q-6 0-6-6z" fill="${c}"/><circle cx="32" cy="64" r="3" fill="#fff8"/><circle cx="46" cy="60" r="4" fill="#fff8"/>`,
    c => `<path d="M26 74Q30 44 54 38q0 24-24 32z" fill="${c}" ${st}/><path d="M27 73 46 48" fill="none" ${st} stroke-width="1.6"/>`,
    c => `<path d="M40 38q18 14 0 36-18-22 0-36z" fill="${c}" ${st}/><path d="M33 54q7 6 14 0M34 62q6 5 12 0" fill="none" stroke="#fff9" stroke-width="2.4"/>`,
    c => `<path d="M40 36q18 24 9 34-9 8-18 0-9-10 9-34z" fill="${c}" ${st}/><path d="M34 60q1 7 7 8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="m60 40 2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#fff"/>`
  ];
  const bocal = (v, casse) => casse ? `<svg class="bocal casse" viewBox="0 0 80 88" aria-hidden="true"><path d="M14 80l6-22 9 10 7-16 9 14 10-12 11 26z" fill="#cfe6ff99" ${st}/><path d="M8 82h64" ${st}/><path d="M24 80q16-10 32 0z" fill="${M.BOCAUX[v].col}"/><path d="M18 40l-6-9M40 34V22M62 40l7-9" stroke="#ffd34d" stroke-width="4" stroke-linecap="round"/></svg>`
    : `<svg class="bocal" viewBox="0 0 80 88" aria-hidden="true"><path d="M20 20h40v8q10 5 10 16v30q0 8-8 8H18q-8 0-8-8V44q0-11 10-16z" fill="#cfe6ff44" ${st}/>${DEDANS[v](M.BOCAUX[v].col)}<path d="M18 9h44v12H18z" fill="#8a5a30" ${st}/><path d="M17 46v24" stroke="#fff9" stroke-width="3" stroke-linecap="round"/></svg>`;
  const VIVRE = [
    `<path d="M6 42 44 14q14 8 14 28z" fill="#ffd45e" ${st}/><path d="M6 42h52v12H6z" fill="#f2b632" ${st}/><circle cx="36" cy="33" r="4" fill="#c98a1c"/><circle cx="24" cy="48" r="3" fill="#c98a1c"/><circle cx="47" cy="47" r="3.500" fill="#c98a1c"/>`,
    `<path d="M8 30q0-14 24-14t24 14q0 7-6 8v14H14V38q-6-1-6-8z" fill="#d9964a" ${st}/><path d="M20 24l5 7M31 22l5 8M42 23l4 7" ${st} stroke="#fff0c8"/>`,
    `<path d="M32 8q2 10 12 18 10 10 5 22-5 8-17 8t-17-8q-5-12 5-22 10-8 12-18z" fill="#fbf3e6" ${st}/><path d="M32 16v38M25 28q-6 12 0 25M39 28q6 12 0 25" fill="none" stroke="#b9a58e" stroke-width="2"/>`,
    `<path d="M22 22h20l4 32q0 5-5 5H23q-5 0-5-5z" fill="#5a4a48" ${st}/><path d="M20 10h24v13H20z" fill="#c9ced9" ${st}/><circle cx="27" cy="16" r="1.800" fill="${ENCRE}"/><circle cx="33" cy="16" r="1.800" fill="${ENCRE}"/><circle cx="38" cy="16" r="1.800" fill="${ENCRE}"/><path d="M27 34h10v8H27z" fill="#f4efe4"/>`,
    `<path d="M25 34h14q0 13 4 21-11 5-22 0 4-8 4-21z" fill="#fff6dc" ${st}/><path d="M7 36Q7 10 32 10t25 26q-25 8-50 0z" fill="#a8683e" ${st}/><path d="M16 26q4-8 12-10" fill="none" stroke="#fff6" stroke-width="4" stroke-linecap="round"/>`,
    `<path d="M32 20q-6-5-14-3Q6 21 9 37q3 18 15 20 4 0 8-2 4 2 8 2 12-2 15-20 3-16-9-20-8-2-14 3z" fill="#d8403a" ${st}/><path d="M32 20q0-8 4-13" fill="none" ${st}/><path d="M36 13q7-8 14-3-6 8-14 3z" fill="#4fae5a" ${st}/>`
  ], NOMV = ['Fromage', 'Pain', 'Ail', 'Poivre', 'Champignon', 'Pomme'];
  const vivre = i => `<svg class="vivre" viewBox="0 0 64 64" role="img" aria-label="${NOMV[i]}">${VIVRE[i]}</svg>`;
  const spectre = `<svg class="spectre" viewBox="0 0 64 64" aria-hidden="true"><path d="M10 58q-3-46 22-50 25 4 22 50-6-7-11 0-6-7-11 0-6-7-11 0-5-7-11 0z" fill="#3a1d6b" stroke="#e3ccff" stroke-width="2.600"/><path d="M20 28l9 5-9 3zM44 28l-9 5 9 3z" fill="#ffe27a"/></svg>`;
  const lampe = `<svg class="lampe" viewBox="0 0 32 40" aria-hidden="true"><path d="M9 10q7-12 14 0" fill="none" stroke="${ENCRE}" stroke-width="3"/><path d="M6 10h20v5H6zM6 32h20v6H6z" fill="#aab2c8" stroke="${ENCRE}" stroke-width="2"/><path d="M8 15h16v17H8z" fill="#ffe27a" stroke="${ENCRE}" stroke-width="2"/></svg>`;
  const chevre = `<svg class="chevre" viewBox="0 0 64 64" aria-hidden="true"><path d="M20 18q-6-12-14-8 2 10 13 13M44 18q6-12 14-8-2 10-13 13" fill="#c9b48e" ${st}/><path d="M17 24q15-14 30 0l-4 24q-11 14-22 0z" fill="#f4efe4" ${st}/><path d="M18 27 5 29q3 8 14 6M46 27l13 2q-3 8-14 6" fill="#f4efe4" ${st}/><circle cx="26" cy="32" r="2.600" fill="${ENCRE}"/><circle cx="38" cy="32" r="2.600" fill="${ENCRE}"/><path d="M27 46q5 4 10 0M30 56l2 7 2-7" fill="none" ${st}/></svg>`;
  const CRAIE = ['#24120b', '#d23a30', '#2f9a55', '#2f6fdc', '#8a4fd0', '#e08a1a'];
  // Une ligne brisée devient une courbe douce
  const trait = p => { if (p.length < 4) return `M${p[0]} ${p[1]}h.1`; let d = `M${p[0]} ${p[1]}`; for (let i = 2; i < p.length - 2; i += 2) d += `Q${p[i]} ${p[i + 1]} ${(p[i] + p[i + 2]) / 2} ${(p[i + 1] + p[i + 3]) / 2}`; return `${d}L${p.at(-2)} ${p.at(-1)}`; };
  const dessin = (l, anime) => { const pas = l.length ? 2.6 / l.length : 0; return `<svg class="dessin ${anime ? 'anime' : ''}" viewBox="0 0 100 100" role="img" aria-label="Portrait-robot">${l.map((o, i) => `<path pathLength="1" d="${trait(o.p)}" style="stroke:${CRAIE[o.c]};--d:${(i * pas).toFixed(2)}s;--l:${pas.toFixed(2)}s"/>`).join('')}</svg>`; };
  const temoin = (t, l) => t ? t.map((v, i) => `<li${l && l.every(o => o[i] === v) ? ' class="egal"' : ''}>${M.TRAITS[i][v]}</li>`).join('') : ''; // les lignes communes aux quatre témoignages sont atténuées
  const echelle = (e, n) => `<div class="echelle"><span>${esc(e.bas)}</span><div>${[1, 2, 3, 4, 5].map(i => `<i class="n${i} ${i === n ? 'moi' : ''}">${i}</i>`).join('')}</div><span>${esc(e.haut)}</span></div>`;
  const EQ = [{ nom: 'Équipe du Soleil', col: '#F2C230', s: '☀' }, { nom: 'Équipe de la Lune', col: '#8FB2FF', s: '☾' }], camp = (G, p) => G.eq[0].includes(p) ? 0 : 1;
  const regle = r => r[1] === 'min' ? `Au moins ${r[2]}` : r[1] === 'pile' ? `Exactement ${r[2]}` : 'Surtout pas';
  const recette = (G, bon) => `<div class="recette">${G.recette.map((r, i) => `<div class="${bon ? bon[i] ? 'oui' : 'non' : r[1] === 'non' ? 'interdit' : ''}">${vivre(r[0])}<b>${regle(r)}</b><small>${NOMV[r[0]]}</small></div>`).join('')}</div>`;
  const plan = (G, noeud) => `<svg viewBox="0 0 100 62" preserveAspectRatio="none" aria-hidden="true">${M.REPAIRE.l.map(([a, b, t]) => { const [, x1, y1] = M.REPAIRE.s[a], [, x2, y2] = M.REPAIRE.s[b]; return t === 'p' ? `<path class="lp" d="M${x1} ${y1}Q${(x1 + x2) / 2 + (y2 - y1) * .13} ${(y1 + y2) / 2 - (x2 - x1) * .1} ${x2} ${y2}"/>` : `${t === 'e' ? `<path class="lf" d="M${x1} ${y1}L${x2} ${y2}"/>` : ''}<path class="l${t}" d="M${x1} ${y1}L${x2} ${y2}"/>`; }).join('')}</svg>${M.REPAIRE.s.map(([n, x, y], i) => noeud(i, n, `left:${x}%;top:${y / 62 * 100}%`)).join('')}`;
  const pasI = t => `<i class="pasI t${t}"></i>`, traces = G => `<div class="traces">${Array.from({ length: G.max }, (_, i) => { const x = G.pas[i]; return `<span class="${x ? 'la' : ''} ${x && x.s >= 0 ? 'vue' : ''}">${x ? pasI(x.t) : i === 3 ? '<em>vue</em>' : i + 1}</span>`; }).join('')}</div>`;
  const legende = '<p class="legO"><span><i class="pasI tc"></i>couloir</span><span><i class="pasI te"></i>escalier</span><span><i class="pasI tp"></i>passage secret</span></p>';

  /* ---------- La feuille à dessin du téléphone ---------- */
  let feuille = { k: '', l: [] };
  function planche(cv, o) {
    const g = cv.getContext('2d'), zone = cv.closest('.atelier'); let cou = 0, cours = null, sale = false, der = 0; const poids = () => feuille.l.reduce((n, x) => n + x.p.length, 0);
    const peint = () => { const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1), T = Math.round(r.width * d); if (!T) return; if (cv.width !== T) cv.width = cv.height = T; g.setTransform(T / 100, 0, 0, T / 100, 0, 0); g.clearRect(0, 0, 100, 100); g.lineCap = g.lineJoin = 'round'; g.lineWidth = 1.9; for (const x of [...feuille.l, ...(cours ? [cours] : [])]) { g.strokeStyle = CRAIE[x.c]; g.stroke(new Path2D(trait(x.p))); } zone.querySelector('[data-z=fini]')?.toggleAttribute('disabled', !feuille.l.length); };
    const pt = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height].map(v => Math.round(Math.max(0, Math.min(1, v)) * 100)); };
    const garde = force => { if (sale && (force || performance.now() - der > 2500)) { sale = false; der = performance.now(); o.envoi(feuille.l, false); } };
    cv.addEventListener('pointerdown', e => { if (feuille.l.length >= 90 || poids() > 3500) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch {} cours = { c: cou, p: pt(e) }; peint(); });
    cv.addEventListener('pointermove', e => { if (!cours) return; for (const v of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { const [x, y] = pt(v), p = cours.p; if (Math.hypot(x - p.at(-2), y - p.at(-1)) >= 1.4 && poids() + p.length < 3590) p.push(x, y); } peint(); });
    const leve = () => { if (!cours) return; feuille.l.push(cours); cours = null; sale = true; peint(); garde(); }; ['pointerup', 'pointercancel'].forEach(k => cv.addEventListener(k, leve));
    zone.addEventListener('click', e => { const z = e.target.closest('[data-z]'); if (!z) return; const k = z.dataset.z; if (k[0] === 'c' && k.length === 2) { cou = +k[1]; zone.querySelectorAll('[data-z^=c]').forEach(q => q.setAttribute('aria-pressed', q === z)); } if (k === 'annule') { feuille.l.pop(); sale = true; peint(); } if (k === 'tout') { feuille.l = []; sale = true; peint(); } if (k === 'fini' && feuille.l.length) { z.disabled = true; o.envoi(feuille.l, true); setTimeout(() => { z.disabled = false; }, 3000); } });
    const t = setInterval(() => { if (!cv.isConnected) return clearInterval(t); garde(); }, 700); new ResizeObserver(peint).observe(cv); peint();
  }
  const atelier = (k, fini = 'J’ai fini') => `<div class="atelier"><div class="papier"><canvas data-k="${k}" aria-label="Feuille à dessin"></canvas></div><div class="craies">${CRAIE.map((c, i) => `<button type="button" data-z="c${i}" style="--c:${c}" aria-label="Couleur ${i + 1}" aria-pressed="${!i}"></button>`).join('')}</div><div class="outilsD"><button type="button" data-z="annule">Annuler</button><button type="button" data-z="tout">Tout effacer</button><button type="button" class="or" data-z="fini">${fini}</button></div></div>`;

  /* ---------- Le guichet du greffier ---------- */
  const PEAU = ['#f2c9a0', '#c98a5b', '#8a5636', '#f6d7bd', '#e0a878', '#6b4128'], CHEV = ['#5a3218', '#1d1713', '#d8a23c', '#b5502a', '#8d8d97', '#2b2230'], BAL = ['#e0483e', '#3f7df0', '#f2c230'], NOMS = ['Gertrude Pfefferli', 'Ueli Nebel', 'Odile Grenier', 'Balthazar Rüebli', 'Sidonie Lune', 'Kaspar Donner', 'Zita Zimmerli', 'Anselme Cornu', 'Vreni Vollmond', 'Oscar Bouillon', 'Hedwig Hornuss', 'Prosper Chaudron'];
  const permis = (c, i = 0) => { const CH = CHEV[(c.tete * 5 + 1) % 6], a = [
    '', `<path d="M150 116q-4-20 2-32l8 8h14l8-8q6 12 2 32z" fill="#2b2633" ${st}/><circle cx="162" cy="100" r="2.500" fill="#ffd34d"/><circle cx="174" cy="100" r="2.500" fill="#ffd34d"/><path d="M184 112q12-2 10-18" fill="none" stroke="#2b2633" stroke-width="5" stroke-linecap="round"/>`,
    `<path d="M150 116q-4-34 18-34t18 34z" fill="#9a6b3f" ${st}/><path d="M152 86l2-9 8 6zM184 86l-2-9-8 6z" fill="#9a6b3f" ${st}/><circle cx="161" cy="95" r="6" fill="#fff" ${st}/><circle cx="175" cy="95" r="6" fill="#fff" ${st}/><circle cx="161" cy="95" r="2" fill="${ENCRE}"/><circle cx="175" cy="95" r="2" fill="${ENCRE}"/><path d="M165 101h6l-3 5z" fill="#f2a83c"/>`,
    `<path d="M152 88q-8-12-14-8 2 10 13 12M184 88q8-12 14-8-2 10-13 12" fill="#c9b48e" ${st}/><path d="M150 94q18-14 36 0l-7 22h-22z" fill="#f7f2e8" ${st}/><circle cx="161" cy="99" r="2.200" fill="${ENCRE}"/><circle cx="175" cy="99" r="2.200" fill="${ENCRE}"/><path d="M164 109q4 3 8 0" fill="none" ${st}/>`][c.ani];
    return `<svg class="permis" viewBox="0 0 220 150" role="img" aria-label="Permis de balai"><rect x="3" y="3" width="214" height="144" fill="#f3e3bd" ${st}/><rect x="3" y="3" width="214" height="17" fill="#7a2f28"/><path d="M12 11h52" stroke="#f3e3bd" stroke-width="3" stroke-dasharray="7 3"/><rect x="12" y="26" width="86" height="92" fill="#a9c6dd" ${st}/>
    <path d="M22 117q0-22 33-22t33 22z" fill="#262b4d" ${st}/>${c.chap === 1 || c.chap === 0 ? `<path d="M34 70q-5-24 21-24t21 24l3 16q-24 8-48 0z" fill="${CH}"/>` : `<path d="M35 62h40l3 22H32z" fill="${CH}"/>`}<ellipse cx="55" cy="74" rx="17" ry="20" fill="${PEAU[c.tete]}" ${st}/>${c.chap === 0 ? `<path d="M37 68q2-20 18-20t18 20q-10-9-18-9t-18 9z" fill="${CH}" ${st}/>` : ''}
    ${c.barbe ? `<path d="M38 77q3 34 17 34t17-34q-5 7-17 7t-17-7z" fill="${CH}" ${st}/>` : ''}<circle cx="48" cy="72" r="2.200" fill="${ENCRE}"/><circle cx="62" cy="72" r="2.200" fill="${ENCRE}"/><path d="M50 ${c.barbe ? 87 : 84}q5 4 10 0" fill="none" stroke="${c.barbe ? '#f6b7a0' : ENCRE}" stroke-width="2.400" stroke-linecap="round"/>
    ${c.lun ? `<circle cx="47" cy="72" r="7.500" fill="#fff8" stroke="${ENCRE}" stroke-width="3"/><circle cx="63" cy="72" r="7.500" fill="#fff8" stroke="${ENCRE}" stroke-width="3"/>` : ''}${['', `<path d="M36 58 57 24l17 34z" fill="#5b3a9a" ${st}/><ellipse cx="55" cy="59" rx="28" ry="5.500" fill="#5b3a9a" ${st}/><path d="M41 52h28" stroke="#ffd34d" stroke-width="4"/>`, `<path d="M38 58q0-24 17-24t17 24z" fill="#33302f" ${st}/><ellipse cx="55" cy="58" rx="25" ry="5" fill="#33302f" ${st}/><path d="M39 53h32" stroke="#b03a30" stroke-width="4"/>`, `<path d="M36 60q0-25 19-25t19 25z" fill="#2f9a6b" ${st}/><path d="M34 55h42v8H34z" fill="#eafff3" ${st}/><circle cx="55" cy="33" r="6" fill="#eafff3" ${st}/>`][c.chap]}
    <text x="106" y="38" font-size="11" font-weight="800" fill="${ENCRE}">${NOMS[i % 12]}</text><path d="M108 52 172 52" stroke="#7a4a22" stroke-width="6" stroke-linecap="round"/><path d="M166 45q24-6 38-2v18q-14 4-38-2z" fill="${BAL[c.balai]}" ${st}/><path d="M178 47l20-1M178 52h22M178 57l20 1" stroke="#0004" stroke-width="2"/>${a}
    <text x="14" y="139" font-size="9" fill="#6b4a30">Signature</text>${c.sig ? '<path d="M62 137c4-12 10-12 9-2s8-8 11-3 4 6 8-1 7 7 11 1 9-8 12-1 7 1 11-3" fill="none" stroke="#1d3a9a" stroke-width="2.600" stroke-linecap="round"/>' : ''}<path d="M58 141h76" stroke="#6b4a30" stroke-width="1.400" stroke-dasharray="3 3"/></svg>`; };
  const decrets = (l, s, neuf = s) => `<ol class="decrets">${M.DECRETS.slice(0, s + 1).map((t, i) => `<li class="dc${i} ${i === neuf ? 'neuf' : ''}">${i < 4 ? t.replace('{1}', M.SIGNES[l[i]].nom) : t}</li>`).join('')}</ol>`;
  let poste = null; // le guichet ouvert sur ce téléphone
  function guichet(z, o) { // o : seed, l, a, s() décret en vigueur, envoi(a), essai
    const j = { z, i: 0, ok: o.a.ok, non: o.a.non, s: -1, c: null, bloque: 0 }; j.i = j.ok + j.non; let sale = false, der = 0;
    const vif = () => poste === j && z.isConnected, envoi = force => { if (sale && (force || performance.now() - der > 900)) { sale = false; der = performance.now(); o.envoi({ ok: j.ok, non: j.non }); } };
    const suivant = () => { j.c = M.candidat(o.seed, o.l, j.i, j.s); const p = z.querySelector('.casier'); p.innerHTML = permis(j.c, o.seed + j.i); p.className = 'casier entre'; z.querySelector('.scoreG').innerHTML = `<b class="va">✓ ${j.ok}</b><b class="pas2">✗ ${j.non}</b>`; };
    j.maj = () => { const s = o.s(); if (s === j.s) return; const premier = j.s < 0; j.s = s; z.querySelector('.reglement').innerHTML = decrets(o.l, s); if (!premier) { navigator.vibrate?.(60); j.bloque = performance.now() + 700; } suivant(); };
    j.juge = v => { if (!j.c || performance.now() < j.bloque || !vif()) return; const bon = M.droit(o.l, j.c, j.s) === v, p = z.querySelector('.casier'); bon ? j.ok++ : j.non++; j.i++; sale = true; p.insertAdjacentHTML('beforeend', `<b class="coup ${v ? 'va' : 'pas2'}">${v ? 'Accepté' : 'Refusé'}</b>`); p.classList.toggle('faux', !bon); Sons.joue(bon ? 'stop' : 'faute'); if (!bon) navigator.vibrate?.(150); const t = bon ? 230 : 1000; j.bloque = performance.now() + t; j.c = null; setTimeout(() => { if (vif()) suivant(); }, t); envoi(false); };
    z.querySelectorAll('[data-v]').forEach(b => b.addEventListener('pointerdown', e => { e.preventDefault(); j.juge(b.dataset.v === '1'); })); z.querySelectorAll('[data-v]').forEach(b => b.addEventListener('click', e => { if (!e.detail) j.juge(b.dataset.v === '1'); }));
    const t = setInterval(() => { if (!vif()) return clearInterval(t); envoi(false); }, 300); poste = j; j.maj(); return j;
  }
  addEventListener('keydown', e => { if (poste?.z.isConnected && ['ArrowLeft', 'ArrowRight'].includes(e.key)) { e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) poste.juge(e.key === 'ArrowRight'); } }, true);
  const bureau = k => `<div class="guichetM" data-guichet="${k}"><div class="reglement"></div><div class="casier"></div><div class="tampons"><button type="button" class="rouge" data-v="0">Refuser</button><button type="button" class="vert" data-v="1">Accepter</button></div><p class="scoreG"></p></div>`;

  // Le classement de la bête muette : on touche les maisons dans l'ordre
  const rangement = (l, nom, coul, perso) => `<div class="rangeB">${l.map(q => `<button type="button" data-r="${q}" style="--c:${coul(q)}"><i></i><span class="tete">${sprite(perso(q))}</span><b>${nom(q)}</b></button>`).join('')}</div>`;
  function range(z, fin) {
    const o = [], bs = [...z.querySelectorAll('[data-r]')], ok = z.parentElement.querySelector('[data-ok]'), maj = () => { bs.forEach(b => { const i = o.indexOf(+b.dataset.r); b.querySelector('i').textContent = i < 0 ? '' : i + 1; b.classList.toggle('mis2', i >= 0); }); ok.disabled = o.length < bs.length; };
    bs.forEach(b => b.addEventListener('click', () => { const q = +b.dataset.r, i = o.indexOf(q); if (i < 0) o.push(q); else o.splice(i, 1); Sons.joue('stop'); maj(); })); ok.addEventListener('click', () => { if (o.length < bs.length) return; ok.disabled = true; fin(o); setTimeout(maj, 3000); }); maj();
  }

  let etage = 0; const suite = (el, V, moi) => { avant.suite(el, V, moi); if (V.phase === 'jeu' && V.jeu.cle === 'guichet') { etage = V.jeu.s; if (poste?.z.isConnected) poste.maj(); } };
  function monte(el, V, moi, ech, agir) {
    const cv = el.querySelector('canvas[data-k$=portrait]'); if (cv && !cv.dataset.la) { cv.dataset.la = 1; const k = cv.dataset.k === 'portrait' ? `${V.tid}/${V.tour}` : 'essai'; if (feuille.k !== k) feuille = { k, l: [] }; planche(cv, { envoi: k === 'essai' ? (l, f) => { if (f) Tuto.geste('fin', true); } : (l, f) => agir('trace', { l, f }) }); }
    const z = el.querySelector('.rangeB'); if (z && !z.dataset.la) { z.dataset.la = 1; range(z, z.closest('.essai') ? o => Tuto.geste('o' + o.join(''), true) : o => agir('ranger', o)); }
    const gu = el.querySelector('[data-guichet]:not([data-la])'); if (gu) { gu.dataset.la = 1; const G = V.jeu; if (gu.dataset.guichet === 'jeu') guichet(gu, { seed: G.seed, l: G.l, a: G.a[moi], s: () => etage, envoi: a => agir('tampon', a) }); else { let s = 0; const z = guichet(gu, { seed: 77, l: [0, 5, 11, 10], a: { ok: 0, non: 0 }, s: () => s, envoi: a => { const n = a.ok + a.non; if (n >= 3 && !s) { s = 1; z.maj(); } if (n >= 7) Tuto.geste(`fin${a.ok}`, true); } }); } }
    avant.monte(el, V, moi, ech, agir);
  }

  /* ---------- La télé ---------- */
  function tele(x) {
    const { coul, nom, tete } = x, J = p => x.V.j[p], equipe = (G, i) => `<span class="eq2" style="--c:${EQ[i].col}">${EQ[i].s} ${EQ[i].nom}</span>`;
    return {
      placard: {
        titre: G => G.x2 > 1 ? 'Dernière étagère : tout compte double' : `Étagère ${G.n} sur ${G.max}`,
        scene: G => { const m = G.sous === 'montre'; return `<div class="placard">${G.l.map((v, i) => `<div class="${m ? G.casse[i] ? 'brise' : G.rep.includes(i) ? 'pris' : '' : ''}">${bocal(v, m && G.casse[i])}<b class="vaut">${(v + 1) * G.x2}</b><small>${M.BOCAUX[v].nom}</small><div class="tetes">${m ? G.rep.map((r, p) => r === i ? tete(p) : '').join('') : ''}</div></div>`).join('')}</div><p class="dit ${m && G.casse.some(c => c) ? 'mal' : ''}">${m ? G.casse.some(c => c) ? 'Crac ! À plusieurs sur un bocal, il se casse.' : 'Chacun repart avec son bocal.' : 'Choisissez un bocal en secret. Seul dessus, il est à vous.'}</p>`; },
        maison: (G, p) => `${G.gagne ? G.gagne[p] ? `+${G.gagne[p]}` : G.rep[p] === null ? 'rien pris' : 'cassé' : G.rep[p] !== null ? 'a choisi' : 'hésite…'} · ${G.pts[p]}`
      },
      ombre: {
        titre: G => `Fuite ${G.fuite + 1} sur 2`,
        scene: G => { const h = G.eq[1 - G.fuite], n = G.fuite; return `<div class="chasse"><div class="coteO"><p>${equipe(G, n)}<small>guide l’ombre</small></p><div class="tetes">${G.eq[n].map(tete).join('')}</div><p>${equipe(G, 1 - n)}<small>tient les lanternes</small></p><div class="tetes">${h.map(tete).join('')}</div><div data-o="traces"></div>${legende}</div><div class="planO">${plan(G, (i, t, s) => `<div class="salleO" data-s="${i}" style="${s}"><span>${t}</span></div>`)}${h.map((p, k) => `<div class="lanterne" data-l="${k}" style="--c:${coul(p)}">${lampe}${tete(p)}</div>`).join('')}<div class="fuyard" hidden>${spectre}</div></div></div><p class="dit" data-o="dit"></p>`; },
        suite(G, el) {
          const z = el.querySelector('.planO'); if (!z) return; const met = (e, s) => { e.style.left = M.REPAIRE.s[s][1] + '%'; e.style.top = M.REPAIRE.s[s][2] / 62 * 100 + '%'; }, h = G.eq[1 - G.fuite], fin = G.sous === 'fin';
          z.querySelectorAll('.lanterne').forEach((e, k) => { met(e, G.lant[h[k]]); e.classList.toggle('deux', k === 1 && G.lant[h[0]] === G.lant[h[1]]); }); z.querySelectorAll('.salleO').forEach(e => e.classList.toggle('peut', !fin && G.poss.includes(+e.dataset.s)));
          const f = z.querySelector('.fuyard'), vu = fin ? G.ombre : G.vue || (G.pas.length && G.pas.at(-1).s >= 0) ? G.pas.at(-1)?.s : -1; f.hidden = !(vu >= 0); if (vu >= 0) met(f, vu); f.classList.toggle('pris', fin && G.pris);
          const t = el.querySelector('[data-o=traces]'), ht = traces(G); if (t.dataset.h !== ht) { t.dataset.h = ht; t.innerHTML = ht; }
          const d = el.querySelector('[data-o=dit]'), tx = fin ? G.pris ? `L’ombre est capturée après ${G.score[G.fuite]} pas !` : 'L’ombre s’est échappée !' : G.sous === 'fuite' ? `${nom(G.guide)} déplace l’ombre en secret…` : `L’ombre a pris ${M.PAS[G.pas.at(-1).t]}. Où est-elle ?`; if (d.dataset.t !== tx) { d.dataset.t = tx; d.innerHTML = tx; } d.classList.toggle('mal', fin && G.pris);
        },
        maison: (G, p) => { const a = G.eq[G.fuite].includes(p), s = `${EQ[camp(G, p)].s} `; return s + (G.sous === 'fin' ? a ? 'ombre' : 'lanterne' : a ? G.sous === 'fuite' && G.guide === p ? 'déplace l’ombre…' : 'guide l’ombre' : G.sous === 'traque' ? G.choix[p] === null ? 'réfléchit…' : 'a choisi' : 'attend'); }, signe: (G, p) => G.sous === 'fuite' && p === G.guide ? 2 : 0
      },
      bete: {
        titre: G => `Situation ${G.n} sur ${G.max}`,
        scene(G) {
          const e = M.EMOTIONS[G.e], q = `<div class="carte sit"><small>${e.nom}</small>${e.cas[G.c]}</div>${echelle(e)}`; if (G.sous === 'lis') return `${q}<p class="dit">Regardez votre chiffre secret sur votre téléphone.</p>`;
          if (G.sous === 'plaide') return `${q}<div class="mime">${sprite(J(G.joue).perso)}<div><b style="--c:${coul(G.joue)}">${nom(G.joue)}</b>${G.acte ? `<blockquote>${e.actes[G.acte - 1]}</blockquote>` : '<p>Sans un mot, et sans montrer son chiffre !</p>'}</div></div>`;
          if (G.sous === 'vif') return `${q}<p class="dit">Rangez les autres, du plus calme au plus fort.</p>`;
          return `${q}<div class="verite">${G.niv.map((n, p) => [n, p]).sort((a, b) => a[0] - b[0]).map(([n, p]) => `<div style="--c:${coul(p)}"><i class="n${n}">${n}</i>${sprite(J(p).perso, n > 3 ? 2 : 0)}<b>${nom(p)}</b><em>+${G.gagne[p]}</em></div>`).join('')}</div>`;
        },
        maison: (G, p) => `${G.sous === 'lis' ? 'lit son chiffre' : G.sous === 'plaide' ? p === G.joue ? 'mime…' : G.ordre.indexOf(p) < G.t ? 'a mimé' : 'attend' : G.sous === 'vif' ? G.rep[p] ? 'a rangé' : 'réfléchit…' : `+${G.gagne[p]}`} · ${G.pts[p]}`, signe: (G, p) => G.sous === 'plaide' && p === G.joue ? 2 : 0
      },
      portrait: {
        titre: G => G.sous === 'vif' ? 'Dessinez votre témoignage' : `Portrait ${G.n} sur ${G.max}`,
        scene(G) {
          if (G.sous === 'vif') return `<div class="chevalets">${x.V.j.map((j, p) => `<div class="${G.fini[p] ? 'fini' : ''}" style="--c:${coul(p)}"><div class="avisR"><small>Avis de recherche</small><span>${G.fini[p] ? '✓' : '?'}</span></div>${sprite(j.perso, G.fini[p] ? 2 : 0)}</div>`).join('')}</div><p class="dit">Chaque téléphone a son témoin. Dessinez ce qu’il décrit.</p>`;
          const m = G.sous === 'montre'; return `<div class="enquete"><div class="avisR grande"><small>Avis de recherche</small>${dessin(G.dessin, !m)}<b>${M.AFFAIRES[G.nom[G.de]]}</b><em>Portrait par ${nom(G.de)}</em></div><div class="temoins">${G.opt.map((o, i) => `<div class="${m ? i === G.bon ? 'bon' : 'faux' : ''}"><i>${'ABCD'[i]}</i><ul>${temoin(o, G.opt)}</ul><div class="tetes">${m ? G.rep.map((r, p) => r === i ? tete(p) : '').join('') : ''}</div></div>`).join('')}</div></div>`;
        },
        maison: (G, p) => `${G.sous === 'vif' ? G.fini[p] ? 'a fini' : 'dessine…' : G.gagne ? G.gagne[p] ? `+${G.gagne[p]}` : p === G.de ? 'incompris' : 'raté' : p === G.de ? 'artiste' : G.rep[p] === null ? 'enquête…' : 'a répondu'} · ${G.pts[p]}`
      },
      caquelon: {
        titre: G => G.sous === 'vif' ? `Recette ${G.n} sur ${G.max} · passage ${G.passe}` : `Recette ${G.n} sur ${G.max}`,
        scene(G) {
          const m = G.sous === 'montre'; return `${recette(G)}<div class="duos">${G.eq.map((e, i) => `<div class="duo ${m && G.bon[i].every(b => b) ? 'parfait' : ''}" style="--c:${EQ[i].col}"><p>${equipe(G, i)}<b>${G.pts[i]}</b></p><div class="tetes">${e.map(tete).join('<span class="fleche">⇄</span>')}</div><div class="marmite">${e.flatMap(p => G.garde[p]).concat(Array(Math.max(0, 6 - e.reduce((n, p) => n + G.garde[p].length, 0))).fill(-2)).map(v => v >= 0 ? vivre(v) : `<i class="${v === -1 ? 'plein' : ''}">${v === -1 ? '?' : ''}</i>`).join('')}</div>${m ? `<div class="verdictC">${G.bon[i].map(b => `<i class="${b ? 'va' : 'va pas2'}">${b ? '✓' : '✗'}</i>`).join('')}<b>+${G.gagne[i]}</b></div>` : ''}</div>`).join('')}</div><p class="dit">${m ? 'La chèvre a mangé les restes.' : 'Gardez un ingrédient, le reste passe à votre partenaire. Chut !'}</p>`;
        },
        maison: (G, p) => `${EQ[camp(G, p)].s} ${G.sous === 'vif' ? G.choix[p] === null ? 'choisit…' : 'a gardé' : `+${G.gagne[camp(G, p)]}`}`
      },
      guichet: {
        titre: G => G.sous === 'montre' ? 'Le guichet ferme' : `Décret ${G.s + 1} sur 5`,
        scene: G => `<div class="greffe"><div><p class="titreG">Règlement du jour</p>${decrets(G.l, G.s, G.sous === 'vif' ? G.s : -1)}</div><div class="files">${x.V.j.map((j, p) => `<div class="file" data-p="${p}" style="--c:${coul(p)}">${sprite(j.perso, 0)}<b>${nom(p)}</b><p></p></div>`).join('')}</div></div>`,
        suite(G, el) { el.querySelectorAll('.file').forEach(f => { const a = G.a[+f.dataset.p], h = `<span class="va">✓ ${a.ok}</span><span class="pas2">✗ ${a.non}</span>`, p = f.querySelector('p'); if (p.dataset.h !== h) { const mal = +(p.dataset.n || 0) < a.non; p.dataset.n = a.non; p.dataset.h = h; p.innerHTML = h; if (!calme.matches) f.animate(mal ? [{ transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'none' }] : [{ transform: 'scale(1.05)' }, { transform: 'none' }], 180); } }); },
        maison: (G, p) => `${G.sous === 'montre' ? 'ferme' : 'tamponne…'} · ${G.pts[p]}`
      },
      clause: {
        titre: G => G.auto ? `Tour ${G.n} sur ${G.max} · mot ${G.c} sur 2` : `Tour ${G.n} sur ${G.max}`,
        scene(G) {
          const faits = `<div class="faitsC">${G.faits.slice(-8).map(f => `<span class="f-${f.k}">${f.k === 'ok' ? tete(f.p) : `<i>${f.k === 'non' ? '✗' : '↷'}</i>`}<b>${M.MOTS[f.m][0]}</b></span>`).join('')}</div>`, ok = G.faits.filter(f => f.k === 'ok').length;
          const parle = t => `<div class="mime parle">${sprite(J(G.de).perso, G.sous === 'montre' ? 2 : 0)}<div><b style="--c:${coul(G.de)}">${nom(G.de)}</b>${t}</div></div>`;
          if (G.auto) return `${parle(`<ol class="indices">${(G.lus || M.MOTS[G.carte][2]).map(i => `<li>${i}</li>`).join('')}</ol>`)}<p class="dit ${G.sous === 'dit' && G.gagne < 0 ? 'mal' : ''}">${G.sous === 'dit' ? `C’était : ${M.MOTS[G.carte][0]}` : 'Trouvez le mot sur votre téléphone. Un seul essai !'}</p>`;
          if (G.sous === 'pret') return `${parle(`<p>Tu vas faire deviner des mots, à voix haute.</p>`)}<p class="dit">${G.hui >= 0 ? `${nom(G.hui)} surveille les mots interdits.` : 'Personne ne surveille : on compte sur ton honnêteté.'}</p>`;
          return `${parle(`<div class="compteC"><b>${ok}</b><span>trouvé${ok > 1 ? 's' : ''}</span></div>`)}${faits}<p class="dit">${G.sous === 'montre' ? 'Temps écoulé !' : 'Criez votre réponse !'}</p>`;
        },
        maison: (G, p) => `${p === G.de ? G.sous === 'pret' ? 'se prépare…' : 'fait deviner' : p === G.hui ? 'huissier' : G.auto ? G.sous === 'dit' ? p === G.gagne ? 'a trouvé !' : 'écoute' : G.rep[p] !== null ? 'a répondu' : 'cherche…' : x.V.j[p].bot ? 'écoute' : 'devine'} · ${G.pts[p]}`, signe: (G, p) => p === G.de ? 2 : 0
      }
    };
  }

  /* ---------- Les téléphones ---------- */
  function manette(x) {
    const { b, attend, nom, coul } = x, perso = q => x.V.j[q].perso, tt = q => `<span class="tete" style="--c:${coul(q)}">${sprite(perso(q))}</span>`, ami = (G, p) => { const e = G.eq[camp(G, p)]; return e[0] === p ? e[1] : e[0]; };
    return {
      placard(G) {
        const r = G.rep[x.moi], m = G.sous === 'montre'; if (m) return `<h2>${G.gagne[x.moi] ? 'Il est à toi !' : r === null ? 'Trop tard' : 'Crac !'}</h2>${r === null ? '' : `<div class="monBocal">${bocal(G.l[r], G.casse[r])}</div>`}<p class="gainM">+${G.gagne[x.moi]}</p>${r !== null && G.casse[r] ? attend('Vous étiez plusieurs sur ce bocal.') : ''}`;
        return `<h2>${r === null ? 'Quel bocal ?' : 'Main tendue…'}</h2><div class="bocauxM">${G.l.map((v, i) => r === null ? b('bocal', i, `${bocal(v)}<b>${(v + 1) * G.x2}</b><small>${M.BOCAUX[v].nom}</small>`) : `<div class="${r === i ? 'mien' : 'loin'}">${bocal(v)}<b>${(v + 1) * G.x2}</b><small>${M.BOCAUX[v].nom}</small></div>`).join('')}</div>${r === null ? '<p class="note">Si quelqu’un choisit le même, il se casse.</p>' : attend('On attend les autres…')}`;
      },
      ombre(G) {
        const p = x.moi, a = G.eq[G.fuite].includes(p), fin = G.sous === 'fin'; if (fin) return `<h2>${G.pris ? a ? 'L’ombre est prise !' : 'Capturée !' : a ? 'Elle s’est échappée !' : 'Elle a filé…'}</h2><p class="gainM">${G.score[G.fuite]} <small>pas</small></p>${attend(G.fuite ? 'La chasse est finie.' : 'On échange les rôles.')}`;
        const joue = a ? G.sous === 'fuite' && G.guide === p : G.sous === 'traque' && G.choix[p] === null, ou = a ? G.ombre : G.lant[p], h = G.eq[1 - G.fuite], but = !joue ? [] : a ? M.liens(ou).filter(o => !G.lant.includes(o.s)) : M.suivre(ou), ch = !a && G.choix && G.choix[p] !== null ? G.choix[p] : -1, l = ami(G, p);
        const carte = `<div class="planO petit ${a ? 'nuit' : ''}">${plan(G, (i, t, s) => { const o = but.find(q => q.s === i), c = `salleO ${G.poss.includes(i) ? 'peut' : ''} ${o ? 'but' : ''} ${ch === i ? 'choisie' : ''}`, d = `<span>${t}</span>${a && i === G.ombre ? spectre : ''}${h.map(q => G.lant[q] === i ? `<em style="--c:${coul(q)}">${lampe}</em>` : '').join('')}${o ? pasI(o.t) : ''}`; return o ? b(a ? 'fuir' : 'traquer', i, d, c).replace('<button ', `<button style="${s}" `) : `<div class="${c}" style="${s}">${d}</div>`; })}</div>`;
        return `<h2>${a ? joue ? 'Déplace l’ombre' : G.sous === 'fuite' ? `${nom(l)} déplace l’ombre` : 'Les lanternes arrivent…' : joue ? 'Où portes-tu ta lanterne ?' : G.sous === 'traque' ? 'Lanterne en route…' : 'L’ombre se déplace…'}</h2>${carte}${!a && joue ? b('traquer', ou, 'Rester ici') : ''}<p class="note">${a ? 'En violet, là où l’équipe adverse te croit.' : 'En violet, là où l’ombre peut être.'} ${G.n < 4 ? 'Elle se montre au 4e pas.' : ''}</p>${traces(G)}`;
      },
      bete(G) {
        const p = x.moi, e = M.EMOTIONS[G.e], c = `<p class="carteM"><small>${e.nom}</small>${e.cas[G.c]}</p>`, n = G.niv[p], moi2 = `<div class="secret n${n}"><small>Ton chiffre secret</small><b>${n}</b></div>${echelle(e, n)}`;
        if (G.sous === 'lis') return `${c}${moi2}${attend('Prépare ta réaction. Garde ton chiffre pour toi.')}`;
        if (G.sous === 'plaide') return p === G.joue ? `<h2>À toi de mimer !</h2>${c}${moi2}${b('fini', null, 'J’ai fini', 'or haut')}` : `${c}${attend(`Regarde bien ${nom(G.joue)}.`)}${G.ordre.indexOf(p) > G.t ? moi2 : ''}`;
        if (G.sous === 'vif') return G.rep[p] ? `${c}${attend('Rangé ! On attend les autres…')}` : `<h2>Du plus calme au plus fort</h2><p class="note">Touche les maisons dans l’ordre. Retouche pour annuler.</p>${rangement(G.niv.map((_, q) => q).filter(q => q !== p), nom, coul, perso)}<button type="button" class="or haut" data-ok disabled>Valider mon ordre</button>`;
        return `<h2>Résultat</h2><p class="gainM">+${G.gagne[p]}</p><div class="listeN">${G.niv.map((v, q) => [v, q]).sort((a, z) => a[0] - z[0]).map(([v, q]) => `<div>${tt(q)}<b>${nom(q)}</b><i class="n${v}">${v}</i></div>`).join('')}</div>`;
      },
      portrait(G) {
        const p = x.moi; if (G.sous === 'vif') return G.fini[p] ? `<h2>Portrait terminé !</h2>${attend('Les autres dessinent encore…')}` : `<div class="depose"><b>${M.AFFAIRES[G.nom[p]]}</b><ul>${temoin(G.t[p])}</ul></div>${atelier('portrait')}`;
        if (G.sous === 'montre') return `<h2>${p === G.de ? G.gagne[p] ? 'On t’a compris !' : 'Personne n’a compris…' : G.gagne[p] ? 'Bien vu !' : 'Raté'}</h2><p class="gainM">+${G.gagne[p]}</p><ul class="depose2">${temoin(G.opt[G.bon])}</ul>`;
        if (p === G.de) return `<h2>C’est ton portrait !</h2><div class="avisR">${dessin(G.dessin)}</div>${attend('Ne dis rien. Un point par bonne réponse.')}`;
        if (G.rep[p] !== null) return `<h2>Témoignage ${'ABCD'[G.rep[p]]}</h2>${attend('On attend les autres…')}`;
        return `<h2>Quel est le vrai témoignage ?</h2><div class="avisR mini">${dessin(G.dessin)}</div>${G.opt.map((o, i) => b('temoin', i, `<i>${'ABCD'[i]}</i><ul>${temoin(o, G.opt)}</ul>`, 'temoinM')).join('')}`;
      },
      caquelon(G) {
        const p = x.moi, i = camp(G, p), l = ami(G, p), g = G.garde[p], eq = `<div class="eqM" style="--c:${EQ[i].col}">${EQ[i].s} <span>Avec ${nom(l)}</span>${tt(l)}</div>`;
        if (G.sous === 'montre') return `<h2>${G.bon[i].every(v => v) ? 'Recette parfaite !' : 'C’est servi'}</h2>${recette(G, G.bon[i])}<p class="gainM">+${G.gagne[i]}</p><div class="gardes">${G.eq[i].flatMap(q => G.garde[q]).map(vivre).join('')}</div>`;
        return `${recette(G)}${eq}${G.choix[p] === null ? `<h2>Garde un ingrédient</h2><div class="mainV n${G.main[p].length}">${G.main[p].map((v, k) => b('garder', k, `${vivre(v)}<small>${NOMV[v]}</small>`)).join('')}</div>` : attend(G.passe < 3 ? `Le reste part chez ${nom(l)}. Chut !` : 'Les restes partent chez la chèvre.')}<div class="gardes"><small>Dans ton tablier</small>${g.map(vivre).join('')}${'<i></i>'.repeat(3 - g.length)}</div>`;
      }
    };
  }
  const carteC = (i, mal) => `<div class="motC"><b>${M.MOTS[i][0]}</b><small>Mots interdits</small>${M.MOTS[i][1].map(v => `<span>${v}</span>`).join('')}</div>`;
  function clauseM(x) {
    const { b, attend, nom, coul } = x; return G => {
      const p = x.moi, tt = q => `<span class="tete" style="--c:${coul(q)}">${sprite(x.V.j[q].perso)}</span>`;
      if (G.auto) { if (G.sous === 'dit') return `<h2>${G.gagne === p ? 'Trouvé !' : 'C’était…'}</h2><p class="carteM">${M.MOTS[G.carte][0]}</p>${G.gagne >= 0 && G.gagne !== p ? attend(`${nom(G.gagne)} a trouvé.`) : ''}`; return G.rep[p] !== null ? `<h2>Raté</h2>${attend('Un seul essai par mot. Regarde la télé.')}` : `<h2>Quel est le mot ?</h2><p class="note">Les indices sont à la télé. Un seul essai !</p>${G.opt.map((m, i) => b('mot', i, M.MOTS[m][0], 'haut')).join('')}`; }
      if (G.sous === 'montre') return `<h2>Temps écoulé !</h2><p class="gainM">${G.pts[p]} <small>points</small></p>`;
      if (G.sous === 'pret') return p === G.de ? `<h2>À toi de parler !</h2><p class="note">Fais deviner le mot sans dire les trois mots interdits, ni un mot de la même famille.</p>${b('commence', null, 'Je commence', 'or haut')}` : p === G.hui ? `<h2>Tu es l’huissier</h2>${attend('Tu verras la même carte. Guette les mots interdits.')}` : `<h2>Prépare ta voix</h2>${attend(`${nom(G.de)} va parler. Crie ta réponse !`)}`;
      if (p === G.de) return `${carteC(G.carte)}<p class="note">Qui a trouvé ?</p><div class="quiC">${x.V.j.map((j, q) => q === p || q === G.hui || j.bot ? '' : b('trouve2', [G.c, q], `${tt(q)}<b>${nom(q)}</b>`, 'large')).join('')}</div>${b('passe2', G.c, G.hui < 0 ? 'Passer, ou mot interdit' : 'Passer ce mot')}`;
      if (p === G.hui) return `${carteC(G.carte)}${b('objection', G.c, 'Objection !', 'haut rouge', G.faits.filter(f => f.k === 'non').length >= 3)}<p class="note">Appuie si ${nom(G.de)} dit un mot interdit.</p>`;
      return `<h2>Écoute ${nom(G.de)}</h2><p class="note">Crie ta réponse, le plus vite possible !</p><div class="grosC">!</div>`;
    };
  }

  /* ---------- Tutoriels ---------- */
  const zero = [0, 0, 0, 0], nul = [null, null, null, null];
  const pla = o => ({ n: 1, max: 6, l: [0, 2, 4], x2: 1, rep: nul, sous: 'vif', gagne: null, pts: zero, ...o }), omb = o => ({ eq: [[0, 1], [2, 3]], fuite: 0, n: 1, max: 8, score: zero, pas: [], lant: [-1, -1, 5, 7], poss: [0, 3, 8, 10], ombre: 8, guide: 0, sous: 'fuite', vue: false, choix: nul, ...o }), bet = o => ({ n: 1, max: 2, e: 0, c: 0, niv: zero, ordre: [0, 1, 2, 3], t: 0, joue: 0, acte: 0, rep: nul, pts: zero, gagne: null, sous: 'lis', ...o });
  const T0 = [0, 1, 1, 1, 0], por = o => ({ n: 1, max: 4, de: 0, nom: [0, 1, 2, 3], fini: [false, false, false, false], rep: nul, pts: zero, gagne: null, sous: 'vif', bon: 1, opt: [[0, 1, 0, 1, 0], T0, [3, 1, 1, 2, 0], [0, 0, 1, 1, 3]], ...o }), caq = o => ({ eq: [[0, 1], [2, 3]], n: 1, max: 3, passe: 1, pts: [0, 0], recette: [[0, 'min', 3], [2, 'pile', 1], [3, 'non', 0]], garde: [[], [], [], []], choix: nul, sous: 'vif', bon: null, gagne: null, ...o });
  let modele; const portraitT = () => modele ||= M.croquis(T0);
  const demos = {
    placard: () => [['Trois bocaux, de la racine banale à la larme de dragon. Plus c’est rare, plus ça rapporte.', pla()], ['Tout le monde choisit en même temps, en secret, sur son téléphone.', pla({ rep: [2, 2, null, 1] })], ['Seul sur un bocal, tu l’emportes. À plusieurs, il se casse et personne ne marque.', pla({ sous: 'montre', rep: [2, 2, 0, 1], casse: [false, false, true], gagne: [0, 0, 1, 3] })], ['Six étagères. La dernière compte double, alors méfie-toi des autres.', pla({ n: 6, x2: 2 })]],
    ombre: () => [['Deux équipes de deux. La première guide l’ombre, chacun son tour, en secret.', omb()], ['La télé montre seulement le chemin pris : couloir, escalier ou passage secret. En violet, les salles possibles.', omb({ sous: 'traque', n: 2, pas: [{ t: 'c', s: -1 }, { t: 'e', s: -1 }], poss: [2, 6] })], ['Les deux lanternes avancent d’une salle. Elles ne connaissent pas les passages secrets.', omb({ sous: 'fuite', n: 3, pas: [{ t: 'c', s: -1 }, { t: 'e', s: -1 }], lant: [-1, -1, 1, 3], poss: [2, 6] })], ['Une lanterne dans la même salle, et l’ombre est prise. Puis on échange. La plus longue fuite gagne.', omb({ sous: 'fin', pris: true, n: 4, score: [3, 0], pas: [{ t: 'c', s: -1 }, { t: 'e', s: -1 }, { t: 'p', s: -1 }], lant: [-1, -1, 2, 3], ombre: 2, poss: [2] })]],
    bete: () => [['La télé décrit une situation. Ton téléphone te donne en secret un chiffre de 1 à 5.', bet()], ['À ton tour, mime la réaction de ta créature. 1, elle s’en fiche. 5, c’est la catastrophe.', bet({ sous: 'plaide', joue: 1, t: 1, acte: 4 })], ['Ensuite, range les autres sur ton téléphone, du plus calme au plus fort.', bet({ sous: 'vif', rep: [null, [], null, null] })], ['Un point pour chaque paire dans le bon ordre, et un point quand on place bien ta créature.', bet({ sous: 'montre', niv: [2, 4, 5, 1], gagne: [5, 4, 6, 3] })]],
    portrait: () => [['Ton téléphone te montre un témoignage bizarre. Tu as 75 secondes pour dessiner la créature.', por()], ['Chaque portrait passe à la télé, avec quatre témoignages qui se ressemblent.', por({ sous: 'juge', dessin: portraitT() })], ['Trouve le vrai sur ton téléphone : 2 points. Regarde bien les pattes et les yeux.', por({ sous: 'juge', dessin: portraitT(), rep: [null, -1, null, -1] })], ['L’artiste gagne 1 point par bonne réponse. Pas besoin d’être doué, il faut être clair.', por({ sous: 'montre', dessin: portraitT(), rep: [null, 1, 1, 3], gagne: [2, 2, 2, 0] })]],
    caquelon: () => [['Deux équipes, une même recette. Ici : au moins trois fromages, un seul ail et surtout pas de poivre.', caq()], ['Garde un ingrédient sur ton téléphone. Le reste de ta main passe à ton partenaire, et tu reçois la sienne.', caq({ choix: [0, null, 0, 0] })], ['Trois passages. Sans parler, devine ce que ton partenaire a déjà gardé.', caq({ passe: 3, garde: [[-1, -1], [-1, -1], [-1, -1], [-1, -1]] })], ['Deux points par ligne réussie, et trois de plus pour la recette parfaite.', caq({ sous: 'montre', passe: 3, garde: [[0, 0, 2], [0, 5, 1], [0, 0, 3], [2, 4, 0]], bon: [[true, true, true], [true, true, false]], gagne: [9, 4], pts: [9, 4] })]]
  };
  const cP = o => ({ tete: 1, chap: 1, barbe: 0, lun: 0, balai: 1, ani: 0, sig: 1, ...o }), tampon = v => `<b class="coup ${v ? 'va' : 'pas2'}">${v ? 'Accepté' : 'Refusé'}</b>`, montreG = (s, c, i, v) => `<div class="demoG">${decrets([0, 5, 11, 10], s)}<div class="casier">${permis(cP(c), i)}${tampon(v)}</div></div>`;
  demos.guichet = () => [
    ['Un permis arrive sur ton téléphone. Regarde le règlement, puis accepte ou refuse.', montreG(0, {}, 1, false)],
    ['Toutes les dix secondes, une règle s’ajoute. Ici, le balai rouge sauve le chapeau pointu.', montreG(1, { balai: 0, tete: 3, barbe: 1 }, 3, true)],
    ['Regarde tout : le chapeau, le balai, l’animal, et même la signature.', montreG(3, { chap: 0, sig: 0, tete: 0, lun: 1, balai: 2 }, 4, false)],
    ['À la fin, tout est inversé. Un bon tampon : 1 point. Une erreur : 1 point de moins, et une seconde perdue.', montreG(4, { chap: 3, ani: 3, tete: 5 }, 7, false)]];
  demos.clause = () => { const cla = o => ({ n: 1, max: 4, de: 0, hui: 1, c: 1, auto: false, faits: [], pts: zero, sous: 'vif', gagne: -1, rep: nul, ...o }); return [
    ['Une personne parle. Son téléphone montre un mot à faire deviner, et trois mots interdits.', `<div class="demoC">${carteC(0)}</div>`],
    ['Les autres crient leur réponse. Un mot trouvé : 1 point pour qui parle, 1 point pour qui trouve.', cla({ c: 3, faits: [{ m: 2, k: 'ok', p: 2 }, { m: 10, k: 'ok', p: 3 }], pts: [2, 0, 1, 1] })],
    ['L’huissier voit la même carte. Un mot interdit, et il crie « Objection ! ». La carte est perdue, avec un point.', cla({ c: 4, faits: [{ m: 2, k: 'ok', p: 2 }, { m: 10, k: 'ok', p: 3 }, { m: 4, k: 'non', p: 1 }], pts: [1, 1, 1, 1] })],
    ['Quand l’ordinateur parle, il écrit des indices à la télé. Réponds sur ton téléphone, un seul essai.', cla({ auto: true, hui: -1, de: 3, sous: 'indice', ind: 2, lus: M.MOTS[9][2].slice(0, 2) })]]; };
  const essais = o => { const { g, coach, encore } = o, P4 = ['laura', 'timo', 'elif', 'kofi'], N4 = ['Laura', 'Timo', 'Elif', 'Kofi'], C4 = ['#e05a4e', '#F2B92E', '#4C8DF6', '#3DB46C'], main0 = [0, 3, 0, 5, 2, 1]; return {
    guichet: { init: () => ({ f: null }), html: e => e.f === null ? bureau('essai') : `<p class="gainM">${e.f} <small>sur 7</small></p>${coach(e.f > 5 ? 'Le greffier approuve. Il ne le montrera pas.' : 'Lis la dernière règle à voix haute, cela aide.', e.f > 5 ? 'bien' : '')}${encore()}`, va(e, a) { if (a.startsWith('fin')) e.f = +a.slice(3); } },
    clause: { init: () => ({ r: '' }), html: e => `${carteC(13)}${!e.r ? coach('Quelle phrase as-tu le droit de dire ?') + g('ok', '« Ma grand-mère la frise, et la soupe y reste. »') + g('non', '« Ce sont des poils sous le nez. »') : e.r === 'ok' ? coach('Exact : aucun mot interdit, et tout le monde a compris.', 'bien') + encore() : coach('Objection ! « Poils » et « nez » sont interdits : un point de moins.', 'mal') + encore()}`, va(e, a) { e.r = a; Sons.joue(a === 'ok' ? 'juste' : 'faute'); } },
    placard: { init: () => ({ r: null, a: 0 }), html: e => `${e.r === null ? coach('Timo joue avec toi. Quel bocal prends-tu ?') : e.r === e.a ? coach('Crac ! Timo voulait le même. Personne ne marque.', 'mal') : coach(`Il est à toi, avec ses points. Timo a pris un autre bocal.`, 'bien')}<div class="bocauxM">${[0, 2, 4].map((v, i) => { const h = `${bocal(v, e.r !== null && e.r === e.a && i === e.r)}<b>${v + 1}</b><small>${M.BOCAUX[v].nom}</small>`; return e.r === null ? g('b' + i, h) : `<div class="${i === e.r ? 'mien' : i === e.a ? 'lui' : 'loin'}">${h}</div>`; }).join('')}</div>${e.r === null ? '' : encore()}`, va(e, a) { if (a[0] !== 'b') return; e.r = +a[1]; e.a = Math.random() < .5 ? 2 : Math.random() < .7 ? 1 : 0; Sons.joue(e.r === e.a ? 'boum' : 'juste'); } },
    ombre: { init: () => ({ s: 0 }), html: e => `${coach(['Ta lanterne est dans la Grande salle. L’ombre a pris un escalier : elle est dans une salle violette.', 'Gagné ! L’ombre était dans la Cour.', 'Raté. Elle était dans la Cour, juste en dessous.'][e.s], ['', 'bien', 'mal'][e.s])}<div class="planO petit">${plan(null, (i, t, s) => { const but = !e.s && M.suivre(5).some(x => x.s === i), c = `salleO ${[2, 9].includes(i) ? 'peut' : ''} ${but ? 'but' : ''}`, d = `<span>${t}</span>${i === (e.s ? e.v : 5) ? `<em>${lampe}</em>` : ''}${e.s && i === 9 ? spectre : ''}`; return but ? g('s' + i, d, c).replace('<button ', `<button style="${s}" `) : `<div class="${c}" style="${s}">${d}</div>`; })}</div>${e.s ? encore() : ''}`, va(e, a) { if (a[0] === 's' && !e.s) { e.v = +a.slice(1); e.s = e.v === 9 ? 1 : 2; Sons.joue(e.s === 1 ? 'trouve' : 'faute'); } } },
    bete: { init: () => ({ r: '' }), html(e) { const E = M.EMOTIONS[1], A = [4, 1, 3]; return `<p class="carteM"><small>${E.nom}</small>${E.cas[0]}</p>${[1, 2, 3].map((q, i) => `<div class="acteE">${`<span class="tete" style="--c:${C4[q]}">${sprite(P4[q])}</span>`}<span>${E.actes[A[i] - 1]}</span></div>`).join('')}${e.r ? coach(e.r === '231' ? 'Parfait ! Elif 1, Kofi 3, Timo 4.' : 'Presque. Le bon ordre : Elif, Kofi, puis Timo.', e.r === '231' ? 'bien' : 'mal') + encore() : coach('Touche-les du plus calme au plus fort.') + rangement([1, 2, 3], q => N4[q], q => C4[q], q => P4[q]) + '<button type="button" class="or" data-ok disabled>Valider mon ordre</button>'}`; }, va(e, a) { if (a[0] === 'o') { e.r = a.slice(1); Sons.joue(e.r === '231' ? 'juste' : 'faute'); } } },
    portrait: { init: () => { if (feuille.k === 'essai') feuille = { k: '', l: [] }; return { f: 0, l: null }; }, html: e => e.f ? `<div class="avisR">${dessin(e.l)}</div>${coach('Voilà ce que verront les autres. Chaque détail compte.', 'bien')}${encore()}` : `<div class="depose"><b>Pour t’échauffer</b><ul><li>${M.TRAITS[0][0]}</li><li>${M.TRAITS[1][1]}</li></ul></div>${atelier('e-portrait', 'Montrer')}`, va(e, a) { if (a === 'fin') { e.f = 1; e.l = feuille.l; Sons.joue('juste'); } } },
    caquelon: { init: () => ({ r: null }), html: e => `${recette({ recette: [[0, 'min', 3], [2, 'pile', 1], [3, 'non', 0]] })}${e.r === null ? coach('Garde un ingrédient utile à la recette.') + `<div class="mainV n6">${main0.map((v, i) => g('v' + i, `${vivre(v)}<small>${NOMV[v]}</small>`)).join('')}</div>` : coach(['Bon choix : il faut au moins trois fromages à vous deux.', 'Ni utile ni dangereux. Un fromage aurait mieux servi.', 'Bien, mais attention : si ton partenaire garde aussi un ail, c’est raté.', 'Aïe ! Un seul poivre, et cette ligne est perdue.'][[0, 1, 2, 3, 1, 1][e.r]], e.r === 3 ? 'mal' : e.r === 0 || e.r === 2 ? 'bien' : '') + encore()}`, va(e, a) { if (a[0] === 'v') { e.r = main0[+a[1]]; Sons.joue(e.r === 3 ? 'faute' : 'juste'); } } }
  }; };

  Object.assign(Lot2, {
    tele: x => Object.assign(avant.tele(x), tele(x)), suite, manette: x => Object.assign(avant.manette(x), manette(x), { clause: clauseM(x), guichet: G => G.sous === 'vif' ? bureau('jeu') : `<h2>Le guichet ferme</h2><p class="gainM">${G.pts[x.moi]} <small>points</small></p><p class="scoreG"><b class="va">✓ ${G.a[x.moi].ok}</b><b class="pas2">✗ ${G.a[x.moi].non}</b></p>` }), monte, demos: Object.assign(Lot2.demos, demos), essais: o => ({ ...avant.essais(o), ...essais(o) }),
    BRUIT: Object.assign(Lot2.BRUIT, { casse: 'boum', trace: 'vent', pas: 'stop', capture: 'trouve', evade: 'vent', scene: 'carte', affiche: 'cloche', passePlat: 'main', cuit: 'bulle', tampon: 'stop', refus: 'faute', decret: 'cloche' })
  });
})();
