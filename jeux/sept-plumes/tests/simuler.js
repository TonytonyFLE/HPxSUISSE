// node tests/simuler.js [parties] : parties entre ordinateurs, règles et secrets vérifiés à chaque coup.
const M = require('../moteur.js'), N = +process.argv[2] || 400; let bad = 0; const non = m => { bad++; if (bad < 6) console.log('ERREUR', m); };
function verif(S) {
  const c = [...S.j.flatMap(j => j.main), ...S.pile.map(x => x.c), ...S.ecart.map(x => x.c)];
  if (S.phase !== 'fin' && (c.length !== S.n * S.manche || new Set(c).size !== c.length)) non('cartes ' + c.length);
  for (let i = 1; i < S.pile.length; i++) if (S.pile[i].c <= S.pile[i - 1].c) non('pile non croissante');
  if (S.j.some(j => j.main.some(x => x < M.haut(S)))) non('plume oubliée sous la pile');
  if (S.j.some(j => j.nMain !== j.main.length)) non('nMain');
  for (const siege of [[], [0]]) { const V = M.vue(S, siege); V.j.forEach((j, p) => { if (!siege.includes(p) && (j.main.length || 'rythme' in j)) non('main visible'); }); V.ev.forEach(e => { if (e.t === 'talent' && !siege.includes(e.p) && 'legere' in e) non('talent visible'); if (e.t === 'souffle' && !siege.includes(e.a) && !siege.includes(e.b) && 'ca' in e) non('souffle visible'); }); }
}
for (const formule of Object.keys(M.FORMULES)) for (const n of [2, 3, 4]) {
  let g = 0, f = 0, tps = [], sfl = 0;
  for (let k = 0; k < N; k++) {
    const S = M.creer(Array.from({ length: n }, (_, i) => ({ nom: 'E' + i, perso: 'laura', bot: true })), { formule }); let t = 0, gardeFou = 0; verif(S);
    while (S.phase !== 'fin' && gardeFou++ < 999) {
      if (S.phase === 'pret') { for (let p = 0; p < n; p++) if (!M.agir(S, p, 'pret')) non('pret'); t += 6000; continue; }
      if (k % 3 === 0 && M.alea() < .04) { const ok = M.agir(S, 0, 'silence'); verif(S); if (ok) continue; }
      if (k % 4 === 0 && S.j[1].talent && S.j[1].nMain) { if (!M.agir(S, 1, 'talent')) non('talent'); verif(S); }
      const d = S.j.map((_, p) => [M.delai(S, p), p]).filter(x => x[0] != null).sort((a, b) => a[0] - b[0]); t += d[0][0];
      const pris = d.filter(x => x[0] - d[0][0] < 250).map(x => ({ p: x[1] })); if (!M.lever(S, pris)) non('lever'); if (S.ev.some(e => e.t === 'souffle')) sfl++; verif(S);
    }
    if (S.phase !== 'fin') non('partie sans fin'); if (M.agir(S, 0, 'pret')) non('action après la fin'); g += S.gagne; f += S.fautes; tps.push(t);
  }
  tps.sort((a, b) => a - b); console.log(formule, n + ' joueurs', 'réussite', Math.round(g / N * 100) + ' %', 'fautes', (f / N).toFixed(2), 'souffles', sfl, 'durée médiane', Math.round(tps[N >> 1] / 1000) + ' s');
}
console.log(bad ? bad + ' erreurs' : 'aucune erreur'); process.exit(bad ? 1 : 0);
