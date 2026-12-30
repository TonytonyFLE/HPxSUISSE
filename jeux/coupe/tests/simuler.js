// Joue des parties entières avec l'ordinateur, temps accéléré. Usage : node tests/simuler.js 300
const M = require('../moteur.js'), N = +process.argv[2] || 300, T = +process.argv[3] || 6;
const dit = (c, m) => { if (!c) throw new Error(m); };
const st = { ms: 0, etoiles: 0, or: 0, g: [0, 0, 0, 0], siege: [0, 0, 0, 0], jeux: {}, dureeJeu: {}, bougies: [0, 0, 0, 0], boum: 0, pot: 0, code: [], dec: 0, horaire: 0, cours: 0 };
for (let n = 0; n < N; n++) {
  const S = M.creer([0, 1, 2, 3].map(i => ({ maison: i, nom: 'J' + i, perso: 'laura', bot: true })), { tours: T }); let t = 0, act = {}, ech = null, tid = -1, k = 0, t0 = 0;
  while (S.phase !== 'fin') {
    dit(++k < 9000, 'partie sans fin ' + S.phase); let anim = 0;
    for (const e of S.ev) { if (e.t === 'pas') anim += 330; if (e.t === 'de') anim += 1500; if (['surprise', 'etoile', 'objet', 'fantome'].includes(e.t)) anim += 3200; if (e.t === 'tour') anim += 900; if (['manche', 'cloche'].includes(e.t)) anim += 2000; if (e.t === 'cours') { st.cours++; if (e.horaire) st.horaire++; } if (e.t === 'jeu') { st.jeux[e.cle] = (st.jeux[e.cle] || 0) + 1; t0 = t; } if (e.t === 'bilan') { const c = S.jeu.cle; (st.dureeJeu[c] ??= []).push(t - t0); if (c === 'plumes') st.bougies[S.jeu.vies]++; if (c === 'code') st.code.push(S.jeu.trouve.length); } if (e.k === 'boum') st.boum++; if (e.k === 'potions') st.pot += 4; }
    t += anim; S.ev = [];
    dit(S.j.every(j => j.or >= 0 && j.et >= 0 && j.objets.length <= 2 && M.CASES[j.pos]), 'état'); dit(new Set(S.salles).size === 6, 'salles');
    // secrets
    const V = M.vue(S, 0), W = M.vue(S); if (S.phase === 'jeu') { if (S.jeu.cle === 'plumes') { dit(V.jeu.main.slice(1).every(m => !m.length), 'main visible'); dit(W.jeu.main.every(m => !m.length), 'main télé'); } if (S.jeu.cle === 'code' && S.jeu.sous === 'vif') dit(!V.jeu.secret && V.jeu.essais[1].every(e => !e.l), 'code visible'); }
    if (S.tid !== tid) { tid = S.tid; ech = S.ms ? t + (['regle', 'bilan'].includes(S.phase) ? 8000 : S.ms) : null; }
    let mieux = ech === null ? null : { t: ech, p: -1, a: 'temps' };
    S.j.forEach((_, p) => { const b = M.bot(S, p); if (!b) { delete act[p]; return; } if (act[p]?.cle !== b.cle) { const c = b.f(); act[p] = { cle: b.cle, t: t + c.ms, a: c.a, arg: c.arg }; } if (!mieux || act[p].t < mieux.t) mieux = { ...act[p], p }; });
    dit(mieux, 'bloqué en ' + S.phase); t = Math.max(t, mieux.t); const ok = M.agir(S, mieux.p, mieux.a, mieux.arg); dit(ok, `refus ${mieux.a} en ${S.phase}`); if (mieux.p >= 0) delete act[mieux.p];
  }
  const w = S.podium[0]; st.siege[(w - S.debut + 4) % 4]++; st.ms += t; S.j.forEach(j => { st.etoiles += j.et; st.or += j.or; });
}
const moy = l => Math.round(l.reduce((a, b) => a + b, 0) / l.length);
console.log(`${N} parties de ${T} tours sans erreur. Durée moyenne ${(st.ms / N / 60000).toFixed(1)} min (animations estimées)`);
console.log(`Étoiles par partie ${(st.etoiles / N).toFixed(1)}, Batzen restants par maison ${(st.or / N / 4).toFixed(1)}, victoires selon l'ordre de départ ${st.siege}`);
console.log('Cours', st.jeux, 'par emploi du temps', (st.horaire / st.cours * 100 | 0) + ' %', 'durées (s)', Object.fromEntries(Object.entries(st.dureeJeu).map(([k, l]) => [k, moy(l) / 1000 | 0])));
console.log('Bougies restantes aux plumes (0 à 3)', st.bougies, '· explosions', (st.boum / st.pot * 100 | 0) + ' %', '· codes trouvés par partie', (st.code.reduce((a, b) => a + b, 0) / st.code.length).toFixed(1));
