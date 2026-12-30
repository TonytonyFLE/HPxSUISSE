// PLATEAUX : les quatre plateaux en plus du château. Données (cases, chemins) et règles propres à chacun.
// Même langage que moteur.js : pas d'affichage, pas de minuteur. K : les outils que prête le moteur.
// Un plateau peut définir : debut, manche, cap (déplacement libre), pas (au passage ; true = décision), arriver (à l'arrêt ; true = la suite est prise en charge),
// duel, finTour, A (actions), bot, vers (texte d'un chemin).
const Plateaux = K => {
  const { de, pris, melange, entier } = K;
  // Un chemin se dessine en tirant des traits sur une grille ; chaque trait ajoute ses cases et leur sens de marche
  function carte(traits, types, hauteur = () => 0) {
    const CASES = [], INDEX = {}, VOISIN = [], en = (r, c) => { const k = r + ',' + c; if (INDEX[k] == null) { INDEX[k] = CASES.length; CASES.push({ r, c, y: hauteur(r, c), type: '' }); VOISIN.push([]); } return INDEX[k]; };
    traits.forEach(t => t.slice(1).forEach(([r2, c2, saut], i) => { let [r, c] = t[i], a = en(r, c); if (saut) { VOISIN[a].push(en(r2, c2)); return; } while (r !== r2 || c !== c2) { r += Math.sign(r2 - r); c += Math.sign(c2 - c); const b = en(r, c); if (!VOISIN[a].includes(b)) VOISIN[a].push(b); a = b; } }));
    Object.entries(types).forEach(([k, l]) => l.forEach(([r, c, o]) => { Object.assign(CASES[INDEX[r + ',' + c]], { type: k }, o); }));
    let n = 0; CASES.forEach(k => { if (k.type) return; n++; k.type = n % 5 === 3 ? 'surprise' : n % 6 === 1 ? 'vent' : 'or'; }); return { CASES, VOISIN, en };
  }
  const PL = {};

  /* ---------- Le village alpin : investir ---------- */
  {
    const COMMERCES = [
      { nom: 'L’auberge du Bouquetin', court: 'Auberge', col: '#C8382C' }, { nom: 'La fromagerie', court: 'Fromagerie', col: '#E9B23A' }, { nom: 'Le café du belvédère', court: 'Belvédère', col: '#4C8DF6' }, { nom: 'L’atelier de balais', court: 'Balais', col: '#8a5a2c' },
      { nom: 'La boulangerie', court: 'Boulangerie', col: '#D98A4A' }, { nom: 'Le tailleur magique', court: 'Tailleur', col: '#7E4BC4' }, { nom: 'La confiserie', court: 'Confiserie', col: '#E070A0' }
    ];
    const G = carte([[[0, 0], [0, 14], [9, 14], [9, 0], [0, 0]], [[5, 14], [5, 0]], [[0, 7], [5, 7]], [[5, 7], [9, 7]]], {
      invest: [[0, 3, { k: 0 }], [0, 11, { k: 1 }], [3, 14, { k: 2 }], [5, 10, { k: 3 }], [9, 11, { k: 4 }], [9, 3, { k: 5 }], [5, 3, { k: 6 }]],
      bout: [[3, 0, { bout: 'epicerie' }], [7, 14, { bout: 'gobelins' }]], luge: [[0, 1], [9, 5], [5, 12]], ruse: [[0, 9], [7, 0], [9, 13]], tante: [[3, 7], [5, 5]], or: [[9, 7]]
    });
    const ou = k => G.CASES.findIndex(x => x.type === 'invest' && x.k === k), total = (S, k) => S.inv[k].reduce((a, b) => a + b, 0), niveau = (S, k) => { const t = total(S, k); return t >= 50 ? 3 : t >= 20 ? 2 : 1; };
    // Qui possède quoi : à égalité, l'ancien propriétaire garde. Les étoiles se recomptent à chaque mouvement d'argent
    function compte(S) {
      S.inv.forEach((v, k) => { const m = Math.max(...v), a = S.pat[k], q = !m ? -1 : a >= 0 && v[a] === m ? a : v.indexOf(m), n = q < 0 ? 0 : niveau(S, k); if (q !== a || n !== S.niv[k]) { S.pat[k] = q; const av = S.niv[k]; S.niv[k] = n; S.ev.push({ t: 'proprio', k, p: q, q: a, n, av }); } });
      S.j.forEach((j, p) => { j.et = S.pat.reduce((s, q, k) => s + (q === p ? S.niv[k] : 0), 0); }); S.ev.push({ t: 'compte', et: S.j.map(j => j.et), inv: S.inv.map(v => [...v]) });
    }
    const placer = (S, p, k, n) => { S.inv[k][p] += n; compte(S); };
    const perd = (S, k, q, n) => { const v = Math.min(n, S.inv[k][q]); S.inv[k][q] -= v; compte(S); return v; };
    PL.village = {
      nom: 'Le village alpin', but: 'Investir dans les commerces', d: 'Place tes Batzen dans les commerces. Qui a mis le plus en est propriétaire, et chacun vaut de 1 à 3 étoiles.', LIGNES: 10, COLS: 15, bord: 2.6, ...G, DEBUT: G.en(9, 7), COMMERCES,
      vend: { epicerie: ['rivella', 'chamois', 'ricola', 'passe'], gobelins: ['gloria', 'fondue', 'huissier', 'brume'] }, bout: { epicerie: { nom: 'Épicerie du village', img: 'epicerie' }, gobelins: { nom: 'Guichet des gobelins', img: 'gobelins' } },
      nuits: ['soldes', 'pluie', 'tempete', 'coup', 'foire'], surprises: ['yodel', 'anniversaire', 'bourse', 'foehn', 'placement', 'avalanche'], vent: 'Verglas', niveau, total, ou,
      debut(S) { S.inv = COMMERCES.map(() => S.j.map(() => 0)); S.pat = COMMERCES.map(() => -1); S.niv = COMMERCES.map(() => 0); },
      ouvre(S, k) { const J = S.j[S.p]; if (!J.or) { S.ev.push({ t: 'sansSou', p: S.p, k }); return false; } S.phase = 'invest'; S.k = k; S.options = [5, 10, 20].filter(n => n < J.or); S.options.push(J.or); K.temps(S, 0); return true; },
      pas: (S, c) => G.CASES[c].type === 'invest' && PL.village.ouvre(S, G.CASES[c].k),
      arriver(S, p, k) {
        if (k.type === 'luge') { S.phase = 'luge'; S.options = COMMERCES.map((_, i) => i); K.temps(S, 0); return true; }
        if (k.type === 'tante') { const i = de(7), n = 15; S.ev.push({ t: 'tante', p, k: i, n }); placer(S, p, i, n); }
        if (k.type === 'ruse') {
          const l = COMMERCES.flatMap((_, i) => S.inv[i].flatMap((v, q) => q !== p && v > 0 ? [{ i, q, v }] : [])); if (!l.length) S.ev.push({ t: 'ruse', p, q: -1 });
          else { const x = pris(l); S.ev.push({ t: 'ruse', p, q: x.q, k: x.i, n: Math.min(10, x.v) }); if (!K.bloque(S, x.q, 'ruse')) K.payer(S, p, perd(S, x.i, x.q, 10), 'ruse'); }
        }
        return false;
      },
      surprise(S, p, s) {
        if (s === 'placement') { const i = de(7); placer(S, p, i, 10); S.ev.push({ t: 'fiche', p, k: i, n: 10 }); }
        if (s === 'avalanche') { const l = S.pat.flatMap((q, k) => q >= 0 ? [k] : []); if (l.length) { const k = pris(l), q = S.pat[k]; S.ev.push({ t: 'neigeSur', k, q, n: Math.min(15, S.inv[k][q]) }); perd(S, k, q, 15); } }
      },
      A: {
        investir(S, p, n) { if (S.phase !== 'invest' || p !== S.p || (n != null && !S.options.includes(n))) return false; const k = S.k; S.phase = 'tour'; S.options = []; if (n) { const plus = S.nuit === 'foire' ? 3 : 0; K.payer(S, p, -n, 'invest'); S.ev.push({ t: 'invest', p, k, n: n + plus }); placer(S, p, k, n + plus); } K.avancer(S); return true; },
        luge(S, p, k) { if (S.phase !== 'luge' || p !== S.p || !(k == null || S.options.includes(k))) return false; S.phase = 'tour'; S.options = []; if (k == null) { K.finTour(S); return true; } const J = S.j[p]; J.pos = ou(k); J.dos = -1; S.reste = 0; S.ev.push({ t: 'luge', p, k }, { t: 'vole', l: [{ p, c: J.pos }] }); if (!PL.village.ouvre(S, k)) K.finTour(S); return true; }
      },
      // Le commerce le plus proche sur ce chemin
      vers(S, c) { let x = c, n = 1; while (G.CASES[x].type !== 'invest' && n < 30) { x = G.VOISIN[x][0]; n++; } return { nom: COMMERCES[G.CASES[x].k].court, n }; },
      bot(S, p, cle) {
        const J = S.j[p], envie = k => { const v = S.inv[k], m = Math.max(0, ...v.filter((_, q) => q !== p)), manque = m + 1 - v[p]; return { manque, val: (manque > 0 ? Math.max(1, S.niv[k]) : .3) / Math.max(5, manque) * 10 + M() * .5 }; }, M = () => K.alea();
        if (S.phase === 'invest') return { cle, f() { const { manque } = envie(S.k), l = S.options, tard = S.tour >= S.tours - 1, t = total(S, S.k); let n; if (manque > J.or) n = tard ? null : l[0] <= J.or / 2 && M() < .3 ? l[0] : null; else if (manque > 0) n = l.find(x => x >= manque + (M() < .5 ? 3 : 0)) ?? l.at(-1); else n = tard || (t < 20 && t + 10 >= 20) || (t < 50 && t + J.or >= 50) ? l.at(tard ? -1 : Math.min(1, l.length - 1)) : M() < .35 ? l[0] : null; return { a: 'investir', arg: n ?? null, ms: 1700 }; } };
        if (S.phase === 'luge') return { cle, f() { const l = S.options.map(k => ({ k, v: envie(k).manque > J.or ? 0 : envie(k).val })).sort((a, b) => b.v - a.v); return { a: 'luge', arg: l[0].k, ms: 1500 }; } };
        if (S.phase === 'choix') return { cle, f: () => ({ a: 'choix', arg: pris(S.options).c, ms: 800 }) };
      }
    };
  }

  /* ---------- Le HMS Express : remonter le train ---------- */
  {
    const N = 5, L = 7, LG = 5.6; // cinq wagons ; sept cases chacun : l'entrée, quatre dans le couloir, deux sur le toit
    const WAGONS = {
      bagages: { nom: 'Fourgon à bagages', col: '#7a5a3a', t: ['or', 'or', 'voleur', 'vent', 'or', 'or', 'surprise'] }, restaurant: { nom: 'Wagon-restaurant', col: '#8c1f30', bout: 'epicerie', t: ['or', 'surprise', 'bout', 'or', 'vent', 'or', 'tunnel'] },
      couchettes: { nom: 'Wagon-couchettes', col: '#1b3a7e', t: ['or', 'vent', 'sort', 'or', 'surprise', 'tunnel', 'or'] }, salon: { nom: 'Wagon-salon', col: '#5a2a7e', bout: 'gobelins', t: ['or', 'or', 'bout', 'surprise', 'vent', 'or', 'tunnel'] }, compartiments: { nom: 'Compartiments', col: '#1f6a45', t: ['or', 'surprise', 'sort', 'halte', 'or', 'vent', 'or'] }
    };
    const CASES = [], VOISIN = []; for (let s = 0; s < N; s++) { const x = s * LG, b = s * L; for (let i = 0; i < 5; i++) CASES.push({ r: 2.7, c: x + i * 1.12, y: 0, s, i, type: 'or' }); CASES.push({ r: .8, c: x + 1.3, y: 1.75, s, i: 5, type: 'or' }, { r: .8, c: x + 3.5, y: 1.75, s, i: 6, type: 'or' }); const n = b + L; VOISIN.push([b + 1, b + 5], [b + 2], [b + 3], [b + 4], [n], [b + 6], [n]); }
    CASES.push({ r: 2.7, c: N * LG + .5, y: 0, s: N, i: 0, type: 'loco' }); VOISIN.push([]); const LOCO = N * L;
    const toit = c => c < LOCO && c % L > 4, slot = c => c / L | 0;
    // Le wagon de tête passe en queue, avec tout ce qu'il contient ; les autres avancent d'un cran
    function accroche(S, p) { const f = c => c === LOCO ? c : (c + L) % LOCO; S.wagons.unshift(S.wagons.pop()); S.j.forEach(j => { j.pos = f(j.pos); j.dos = -1; }); S.capsules = S.capsules.map(f); S.pieges.forEach(x => { x.c = f(x.c); }); S.ev.push({ t: 'wagons', p, l: [...S.wagons], pos: S.j.map(j => j.pos), sacs: [...S.capsules], pieges: S.pieges.map(x => ({ ...x })) }); }
    const queue = (S, l) => { l.forEach(p => { S.j[p].pos = 0; S.j[p].dos = -1; }); if (l.length) S.ev.push({ t: 'vole', l: l.map(p => ({ p, c: 0 })) }); };
    const surToit = S => S.j.flatMap((j, p) => toit(j.pos) ? [p] : []);
    PL.train = {
      nom: 'Le HMS Express', but: 'Remonter le train', d: 'Du dernier wagon à la locomotive, par les couloirs ou par les toits. Le chef de train y vend les étoiles.', LIGNES: 4.6, COLS: N * LG + 2.8, bord: .8, CASES, VOISIN, DEBUT: 0, WAGONS, LOCO, L, LG, toit,
      vend: { epicerie: ['rivella', 'chamois', 'ricola', 'passe'], gobelins: ['gloria', 'fondue', 'huissier', 'brume', 'cloche'] }, bout: { epicerie: { nom: 'Wagon-restaurant', img: 'epicerie' }, gobelins: { nom: 'Wagon-salon des gobelins', img: 'gobelins' } },
      nuits: ['soldes', 'pluie', 'timide', 'tempete', 'coup', 'ulrich', 'tunnel'], surprises: ['yodel', 'anniversaire', 'bourse', 'foehn', 'aiguillage', 'chariot'], vent: 'Contrôle des billets',
      type: (S, c) => c === LOCO ? 'loco' : WAGONS[S.wagons[slot(c)]].t[c % L], boutDe: (S, c) => c === LOCO ? null : WAGONS[S.wagons[slot(c)]].t[c % L] === 'bout' ? WAGONS[S.wagons[slot(c)]].bout : null,
      debut(S) { S.wagons = melange(Object.keys(WAGONS)); S.etoile = LOCO; S.achete = false; }, fixe: true,
      manche(S) { if (S.nuit === 'tunnel') { const l = surToit(S); S.ev.push({ t: 'tunnel', l }); queue(S, l); } },
      pas(S, c) { if (c === LOCO) S.reste = 0; return false; },
      arriver(S, p, k) {
        if (k.type === 'loco') { const v = S.achete; S.achete = false; S.ev.push({ t: 'loco', p, v }); if (!v) K.payer(S, p, 6, 'loco'); queue(S, [p]); }
        if (k.type === 'tunnel') { S.ev.push({ t: 'tunnel', l: [p] }); if (!K.bloque(S, p, 'tunnel')) queue(S, [p]); }
        if (k.type === 'sort') accroche(S, p);
        if (k.type === 'voleur') { S.phase = 'voleur'; S.options = melange([0, 1, 2, 3, 4]).slice(0, 3).sort(); S.cache = pris(S.options); K.temps(S, 0); return true; }
        if (k.type === 'halte') { S.phase = 'halte'; S.options = [true, false]; K.temps(S, 0); return true; }
        return false;
      },
      surprise(S, p, s) { if (s === 'aiguillage') accroche(S, p); if (s === 'chariot') { const l = S.j.map((_, i) => i).filter(i => i !== p && S.j[i].pos !== LOCO), m = Math.max(...S.j.map(j => j.pos)); if (S.j[p].pos < m && m < LOCO) { S.j[p].pos = m; S.j[p].dos = -1; S.ev.push({ t: 'vole', l: [{ p, c: m }] }); } else if (l.length) K.payer(S, p, 6, 'surprise'); } },
      A: {
        fouiller(S, p, w) { if (S.phase !== 'voleur' || p !== S.p || !S.options.includes(w)) return false; const ok = w === S.cache; S.phase = 'tour'; S.options = []; S.ev.push({ t: 'fouille', p, ok, w, ou: S.cache }); delete S.cache; if (ok) K.payer(S, p, 20, 'voleur'); K.finTour(S); return true; },
        halte(S, p, oui) { if (S.phase !== 'halte' || p !== S.p || typeof oui !== 'boolean') return false; S.phase = 'tour'; S.options = []; if (oui) { const n = 1 + de(K.DE), ok = n >= 6; S.ev.push({ t: 'halte', p, n, ok }); if (ok) S.j[p].et++; else queue(S, [p]); } K.finTour(S); return true; }
      },
      vers: (S, c) => ({ nom: toit(c) ? 'Par le toit' : 'Par le couloir', n: K.dist(c, LOCO) + 1 }),
      bot(S, p, cle) {
        if (S.phase === 'voleur') return { cle, f: () => ({ a: 'fouiller', arg: pris(S.options), ms: 1900 }) };
        if (S.phase === 'halte') return { cle, f: () => ({ a: 'halte', arg: S.j[p].pos < 3 * L || K.alea() < .45, ms: 1900 }) };
        if (S.phase === 'choix') return { cle, f() { const riche = S.j[p].or >= K.prixEtoile(S) - 4; return { a: 'choix', arg: (S.options.find(o => toit(o.c) === (K.alea() < (riche ? .7 : .25))) || S.options[0]).c, ms: 800 }; } };
      }
    };
  }

  /* ---------- Le lac : pêcher les étoiles ---------- */
  {
    const D = ['##.........##', '#E.........G#', '......#......', '.....~~~.....', '..#..~~~..#..', '.....~~~.....', '......#......', '#P.........P#', '##....P....##'], CASES = [], INDEX = {};
    D.forEach((l, r) => [...l].forEach((x, c) => { if (x === '#') return; INDEX[r + ',' + c] = CASES.length; CASES.push({ r, c, y: 0, type: x === '~' ? 'tourbillon' : 'EGP'.includes(x) ? 'ponton' : 'eau', bout: { E: 'epicerie', G: 'gobelins' }[x] }); }));
    const VOISIN = CASES.map(({ r, c }) => [[-1, 0], [0, 1], [1, 0], [0, -1]].map(([a, b]) => INDEX[(r + a) + ',' + (c + b)] ?? -1));
    { let n = 0; CASES.forEach(k => { if (k.type !== 'eau') return; n++; if (n % 5 === 2) k.type = 'or'; if (n % 9 === 4) k.type = 'surprise'; }); }
    const eaux = CASES.map((_, c) => c).filter(c => CASES[c].type !== 'ponton'), abri = c => CASES[c].type === 'ponton', NMAX = 3, gele = S => S.nuit === 'gel';
    const naitre = S => { const l = eaux.filter(c => CASES[c].type !== 'tourbillon' && !S.etoiles.some(e => e.c === c) && S.j.every(j => K.dist(j.pos, c) > 3)); const c = pris(l.length ? l : eaux); return { c, d: pris([0, 1, 2, 3].filter(d => VOISIN[c][d] >= 0)) }; };
    const annonce = S => S.ev.push({ t: 'courant', l: S.etoiles.map(e => ({ ...e })) });
    const peche = (S, p, c, tombe) => { const i = S.etoiles.findIndex(e => e.c === c); if (i < 0) return; S.etoiles.splice(i, 1); S.j[p].et++; S.j[p].bord++; S.ev.push({ t: 'peche', p, c, tombe: !!tombe, l: S.etoiles.map(e => ({ ...e })) }); };
    const banque = (S, p) => { const J = S.j[p]; if (!abri(J.pos) || !J.bord) return; S.ev.push({ t: 'banque', p, n: J.bord }); J.bord = 0; };
    // Tous les trajets possibles depuis une case : on contourne les ombres si la portée le permet, au plus court, et par une étoile à longueur égale
    function trajets(S, a) {
      const omb = new Set(gele(S) ? [] : S.ombres.map(x => x.c)), et = new Set(S.etoiles.map(e => e.c)), prix = x => 10 + (omb.has(x) ? 1000 : 0) - (et.has(x) ? 1 : 0), N = Math.min(24, S.reste), L = [new Map([[a, { v: 0, d: -1 }]])];
      for (let n = 1; n <= N; n++) { const m = new Map(); L[n - 1].forEach((q, x) => VOISIN[x].forEach(y => { if (y < 0) return; const v = q.v + prix(y), w = m.get(y); if (!w || v < w.v) m.set(y, { v, d: x }); })); L.push(m); }
      return b => { if (b === a) return []; let k = -1; L.forEach((m, n) => { if (m.has(b) && (k < 0 || m.get(b).v < L[k].get(b).v)) k = n; }); const l = []; let x = b; for (let n = k; n > 0; n--) { l.unshift(x); x = L[n].get(x).d; } return l; };
    }
    // Deux ombres identiques : une bête et un bonus. Après chaque rencontre, elles plongent et échangent peut-être leurs places
    const loinDe = (S, m) => { const l = eaux.filter(c => CASES[c].type !== 'tourbillon' && S.j.every(j => K.dist(j.pos, c) >= m)); return l.length ? l : eaux; };
    function plonger(S) { const a = pris(loinDe(S, 4)), l = loinDe(S, 3).filter(c => K.dist(a, c) >= 4), b = pris(l.length ? l : eaux.filter(c => c !== a)); S.clair = false; S.ombres = melange([{ c: a, k: 'bete' }, { c: b, k: 'lune' }]); }
    const montre = (S, plonge) => S.ev.push({ t: 'ombres', l: S.ombres.map(x => S.clair ? { ...x } : { c: x.c }), plonge: !!plonge });
    function rencontre(S, p, i) {
      const { k, c } = S.ombres[i], J = S.j[p], n = k === 'bete' ? Math.ceil(J.or / 2) : 10; S.ev.push({ t: 'ombre', p, k, c, n });
      if (k === 'lune') { K.payer(S, p, 10, 'lune'); if (J.objets.length < 3) K.cadeau(S, p); } else if (!K.bloque(S, p, 'bete') && n) K.payer(S, p, -n, 'bete');
      plonger(S); montre(S, true);
    }
    PL.lac = {
      nom: 'Le lac aux étoiles', but: 'Pêcher et aborder', d: 'Chacun a son bateau. Les étoiles dérivent : pêche-les, ou prends celles des autres à l’abordage. Et gare aux deux ombres !', LIGNES: 9, COLS: 13, bord: 1.6, CASES, VOISIN, DEBUT: INDEX['8,6'], gele, NMAX,
      vend: { epicerie: ['rivella', 'chamois', 'ricola', 'passe'], gobelins: ['gloria', 'fondue', 'huissier', 'brume'] }, bout: { epicerie: { nom: 'Ponton de l’épicerie', img: 'epicerie' }, gobelins: { nom: 'Ponton des gobelins', img: 'gobelins' } },
      nuits: ['soldes', 'pluie', 'coup', 'gel', 'faim'], surprises: ['yodel', 'anniversaire', 'bourse', 'foehn', 'houle', 'appat', 'clair'], vent: 'Courant d’air',
      debut(S) { S.j.forEach(j => { j.bord = 0; }); S.etoiles = []; for (let i = 0; i < 2; i++) S.etoiles.push(naitre(S)); S.marge = 0; plonger(S); },
      // Le secret des ombres reste chez l'hôte ; une partie commencée avec le silure continue
      cacher(V) { if (V.ombres && !V.clair) V.ombres = V.ombres.map(({ c }) => ({ c })); }, repare(S) { if (S.ombres || !S.etoiles) return; delete S.silure; S.marge = 0; if (S.nuit === 'silure') S.nuit = 'faim'; if (S.nuits) S.nuits = S.nuits.map(x => x === 'silure' ? 'faim' : x); plonger(S); },
      manche(S) { if (S.tour > 1 && S.etoiles.length < NMAX) { S.etoiles.push(naitre(S)); annonce(S); } },
      // Le dé donne une portée : on touche la case où l'on veut aller
      cap(S) { const a = S.j[S.p].pos; S.phase = 'cap'; S.options = CASES.map((_, c) => c).filter(c => c !== a && K.dist(a, c) <= S.reste); S.options.push(a); K.temps(S, 0); },
      pas(S, c) { peche(S, S.p, c); const i = gele(S) ? -1 : S.ombres.findIndex(x => x.c === c); if (i >= 0) rencontre(S, S.p, i); banque(S, S.p); return false; },
      // S'il reste de la portée à l'arrivée, on peut repartir vers une autre case
      encore(S) { const n = S.marge || 0; S.marge = 0; if (!n) return false; S.reste = n; S.etape = true; PL.lac.cap(S); return true; },
      duel(S, p, l) {
        if (abri(S.j[p].pos)) return; const q = l.sort((a, b) => S.j[b].bord - S.j[a].bord)[0]; let a, b; do { a = 1 + de(K.DE); b = 1 + de(K.DE); } while (a === b);
        const g = a > b ? p : q, x = a > b ? q : p, et = S.j[x].bord > 0; S.ev.push({ t: 'abordage', p, q, a, b, g, et }); if (et) { S.j[x].bord--; S.j[x].et--; S.j[g].bord++; S.j[g].et++; } else { const v = -K.payer(S, x, -K.DUEL, 'duel'); if (v) K.payer(S, g, v, 'duel'); }
      },
      arriver(S, p, k) {
        if (k.type === 'tourbillon') { const J = S.j[p], a = J.pos; K.payer(S, p, 8, 'tourbillon'); const c = pris(eaux.filter(x => CASES[x].type !== 'tourbillon' && K.dist(a, x) >= 2 && K.dist(a, x) <= 4 && !S.j.some(j => j.pos === x))); J.pos = c; J.dos = -1; S.ev.push({ t: 'tourbillon', p }, { t: 'vole', l: [{ p, c }] }); peche(S, p, c, true); }
        return false;
      },
      // Après chaque bateau, le courant pousse les étoiles d'une case et les ombres s'approchent
      finTour(S) {
        if (gele(S)) return; let bouge = false;
        S.etoiles.forEach(e => { let v = VOISIN[e.c][e.d]; if (v < 0 || abri(v) || S.etoiles.some(x => x !== e && x.c === v)) { const l = [0, 1, 2, 3].filter(d => { const y = VOISIN[e.c][d]; return y >= 0 && !abri(y) && !S.etoiles.some(x => x !== e && x.c === y); }); if (!l.length) return; e.d = pris(l); v = VOISIN[e.c][e.d]; } e.c = v; bouge = true; }); if (bouge) annonce(S);
        S.j.forEach((j, p) => peche(S, p, j.pos, true));
        // Les deux ombres suivent chacune la barque la plus proche, de la même façon : rien ne les trahit
        for (let i = 0; i < (S.nuit === 'faim' ? 2 : 1); i++) {
          const pris2 = []; S.ombres.forEach(x => { const l = S.j.map((j, p) => ({ p, c: j.pos })).filter(q => !abri(q.c)).sort((a, b) => K.dist(x.c, a.c) - K.dist(x.c, b.c)), but = l.find(q => !pris2.includes(q.p)) || l[0]; if (!but) return; pris2.push(but.p); const v = VOISIN[x.c].filter(y => y >= 0 && !abri(y) && !S.ombres.some(o => o !== x && o.c === y)).sort((a, b) => K.dist(a, but.c) - K.dist(b, but.c))[0]; if (x.c !== but.c && v != null) x.c = v; });
          montre(S); const k = S.ombres.findIndex(x => S.j.some(j => j.pos === x.c && !abri(j.pos))); if (k >= 0) { rencontre(S, S.j.findIndex(j => j.pos === S.ombres[k].c), k); break; }
        }
      },
      surprise(S, p, s) {
        if (s === 'houle') { S.etoiles = S.etoiles.map(() => naitre(S)); annonce(S); }
if (s === 'clair') { S.clair = true; montre(S); }
        if (s === 'appat') { const l = K.classement(S).filter(q => q !== p && !abri(S.j[q].pos)); if (l.length) { const c = S.j[l[0]].pos, x = pris(S.ombres), v = eaux.filter(y => K.dist(y, c) === 2 && !S.ombres.some(o => o.c === y)); if (v.length) x.c = pris(v); S.ombres = melange(S.ombres); montre(S, true); } }
      },
      A: { cap(S, p, c) { if (S.phase !== 'cap' || p !== S.p || !S.options.includes(c)) return false; const a = S.j[p].pos; S.phase = 'tour'; S.options = []; S.route = trajets(S, a)(c); S.marge = c === a ? 0 : S.reste - S.route.length; S.etape = false; S.reste = S.route.length; if (c === a) banque(S, p); K.avancer(S); return true; } },
      bot(S, p, cle) {
        if (S.phase !== 'cap') return; return { cle, f() {
          const J = S.j[p], T = trajets(S, J.pos), note = c => { let v = K.alea() * 1.2; const r = T(c), k = CASES[c]; if (c === J.pos && S.etape) v += 2; if (!gele(S) && r.some(x => S.ombres.some(o => o.c === x))) v += S.clair ? (S.ombres.find(o => r.includes(o.c)).k === 'lune' ? 9 : -9) : 5 - J.or / 3; if (r.some(x => S.etoiles.some(e => e.c === x))) v += 12; if (abri(c)) v += J.bord * 5; if (k.bout && J.or > 8 && J.objets.length < 2) v += 2.5; const q = S.j.filter((j, i) => i !== p && j.pos === c); if (q.length && !abri(c)) v += q.some(j => j.bord) ? 5 - J.bord * 2 : 1 - J.bord * 4; if (k.type === 'or') v += 3; if (k.type === 'surprise') v += 2; if (k.type === 'tourbillon') v += 4; if (!abri(c) && !gele(S) && S.ombres.some(o => K.dist(o.c, c) <= 1)) v += 2 - J.or / 6; v -= Math.min(9, ...S.etoiles.map(e => K.dist(c, e.c))) * .5; return v; };
          return { a: 'cap', arg: S.options.map(c => ({ c, v: note(c) })).sort((a, b) => b.v - a.v)[0].c, ms: 1400 };
        } };
      }
    };
  }

  /* ---------- La forêt : grimper ---------- */
  {
    const NIV = r => r >= 10 ? 0 : r >= 7 ? (10 - r) / 3 : r >= 4 ? 1 + (7 - r) / 3 : 2 + (4 - r) / 3, H = 1.15;
    const G = carte([
      [[10, 1], [10, 13], [7, 13], [7, 1], [4, 1], [4, 13], [1, 13], [1, 1], [10, 1, true]], [[10, 5], [7, 5]], [[7, 9], [4, 9]], [[4, 6], [7, 6]], [[1, 7], [4, 7]], [[8, 16], [6, 16], [5, 16], [10, 2, true]]
    ], {
      arbre: [[10, 9, { vers: [7, 11] }], [7, 3, { vers: [4, 3] }], [4, 11, { vers: [1, 11] }]], marmotte: [[7, 8], [4, 4], [1, 5]], ronces: [[10, 7], [7, 12], [4, 8], [1, 9]], sentier: [[4, 12]], secret: [[5, 16]], bout: [[1, 10, { bout: 'epicerie' }], [7, 10, { bout: 'gobelins' }]], or: [[10, 2], [10, 1], [8, 16], [7, 16], [6, 16]]
    }, r => NIV(r) * H);
    const { CASES, VOISIN, en } = G; [[8, 16], [7, 16], [6, 16], [5, 16]].forEach(([r, c]) => { CASES[en(r, c)].y = 1.2; CASES[en(r, c)].cache = true; });
    const niv = c => { const r = CASES[c].r; return CASES[c].cache ? -1 : r === 10 ? 0 : r === 7 ? 1 : r === 4 ? 2 : r === 1 ? 3 : -1; }, BAS = en(10, 2);
    PL.foret = {
      nom: 'La forêt suspendue', but: 'Grimper jusqu’au village', d: 'Quatre étages, du sous-bois au village du peuple oiseau. L’étoile change de place à chaque achat, et des marmottes te renvoient en bas.', LIGNES: 12, COLS: 18, bord: .6, CASES, VOISIN, DEBUT: BAS, H,
      vend: { epicerie: ['rivella', 'chamois', 'ricola', 'passe', 'cor'], gobelins: ['gloria', 'fondue', 'huissier', 'brume', 'cloche'] }, bout: { epicerie: { nom: 'Marché suspendu', img: 'geai' }, gobelins: { nom: 'Souche des gobelins', img: 'gobelins' } },
      nuits: ['soldes', 'pluie', 'timide', 'tempete', 'coup', 'ulrich', 'seve'], surprises: ['yodel', 'anniversaire', 'bourse', 'foehn', 'filante', 'hirondelle', 'champignon'], vent: 'Orties', niv,
      debut() {}, prixArbre: S => S.nuit === 'seve' ? 0 : 5,
      pas(S, c) {
        const J = S.j[S.p], k = CASES[c];
        if (k.type === 'secret') { S.reste = 0; return false; }
        if (k.type === 'arbre' && J.or >= PL.foret.prixArbre(S)) { S.phase = 'arbre'; S.options = [true, false]; S.vers = en(...k.vers); K.temps(S, 0); return true; } return false;
      },
      arriver(S, p, k) {
        const J = S.j[p], tombe = l => { l.forEach(q => { S.j[q].pos = BAS; S.j[q].dos = -1; }); S.ev.push({ t: 'vole', l: l.map(q => ({ p: q, c: BAS })) }); };
        if (k.type === 'marmotte') { const n = niv(J.pos), l = S.j.flatMap((j, q) => niv(j.pos) === n ? [q] : []); S.ev.push({ t: 'marmotte', p, l }); const f = l.filter(q => !K.bloque(S, q, 'marmotte')); if (f.length) tombe(f); }
        if (k.type === 'ronces') { S.ev.push({ t: 'ronces', p }); if (!K.bloque(S, p, 'ronces')) K.payer(S, p, -8, 'ronces'); }
        if (k.type === 'sentier') { J.pos = en(8, 16); J.dos = -1; S.ev.push({ t: 'sentier', p }, { t: 'vole', l: [{ p, c: J.pos }] }); }
        if (k.type === 'secret') { J.et++; S.ev.push({ t: 'secret', p }); tombe([p]); } return false;
      },
      surprise(S, p, s) {
        if (s === 'hirondelle') { const l = CASES.map((_, c) => c).filter(c => K.dist(c, S.etoile) === 2 && !CASES[c].cache); if (l.length) { S.j[p].pos = pris(l); S.j[p].dos = -1; S.ev.push({ t: 'vole', l: [{ p, c: S.j[p].pos }] }); } }
        if (s === 'champignon') { const n = niv(S.j[p].pos), c = en(n >= 3 || n < 0 ? 1 : 10 - 3 * (n + 1), 7); if (S.j[p].pos !== c) { S.j[p].pos = c; S.j[p].dos = -1; S.ev.push({ t: 'vole', l: [{ p, c }] }); } }
      },
      A: { arbre(S, p, oui) { if (S.phase !== 'arbre' || p !== S.p || typeof oui !== 'boolean') return false; S.phase = 'tour'; S.options = []; if (oui) { const J = S.j[p], n = PL.foret.prixArbre(S); if (n) K.payer(S, p, -n, 'arbre'); J.pos = S.vers; J.dos = -1; S.ev.push({ t: 'arbre', p }, { t: 'vole', l: [{ p, c: J.pos }] }); } K.avancer(S); return true; } },
      bot(S, p, cle) {
        const J = S.j[p]; if (S.phase === 'arbre') return { cle, f() { const g = K.dist(J.pos, S.etoile) - K.dist(S.vers, S.etoile); return { a: 'arbre', arg: g > 2 && J.or - PL.foret.prixArbre(S) >= K.prixEtoile(S) - 5, ms: 1500 }; } };
      }
    };
  }
  return PL;
};
if (typeof module !== 'undefined') module.exports = Plateaux;
