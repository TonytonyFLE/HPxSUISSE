// Joue des parties entières avec l'ordinateur, temps accéléré. Usage : node tests/simuler.js 300
const M = require('../moteur.js'), N = +process.argv[2] || 300, T = +process.argv[3] || 6;
const dit = (c, m) => { if (!c) throw new Error(m); };
const nb = {}, st = { ms: 0, etoiles: 0, or: 0, g: [0, 0, 0, 0], siege: [0, 0, 0, 0], jeux: {}, dureeJeu: {}, bougies: [0, 0, 0, 0], boum: 0, pot: 0, code: [], dec: 0, horaire: 0, cours: 0 };
for (let n = 0; n < N; n++) {
  const S = M.creer([0, 1, 2, 3].map(i => ({ maison: i, nom: 'J' + i, perso: 'laura', bot: true })), { tours: T }); let t = 0, act = {}, ech = null, tid = -1, k = 0, t0 = 0;
  const V0 = () => M.vue(S), joues = [];
  while (S.phase !== 'fin') {
    dit(++k < 9000, 'partie sans fin ' + S.phase); let anim = 0;
    for (const e of S.ev) { const c = e.t === 'achat' ? 'achat ' + e.o : ['duel', 'ramasse', 'utilise', 'volEtoile', 'croque', 'bloque', 'train', 'fantome', 'saisie', 'colle', 'vitrine', 'boutique', 'salle'].includes(e.t) ? e.t + (e.t === 'salle' ? ' ' + e.salle : '') : e.t === 'etoile' ? 'étoile achetée' : ''; if (c) nb[c] = (nb[c] || 0) + 1; if (['boutique', 'nuit', 'duel', 'volEtoile', 'croque', 'bloque', 'train', 'saisie', 'colle', 'achat'].includes(e.t)) anim += 2200; if (e.t === 'pas') anim += 330; if (e.t === 'de') anim += 1500; if (['surprise', 'etoile', 'objet', 'fantome'].includes(e.t)) anim += 3200; if (e.t === 'tour') anim += 900; if (['manche', 'cloche'].includes(e.t)) anim += 2000; if (e.t === 'cours') { st.cours++; joues.push(e.cle); if (e.horaire) st.horaire++; } if (e.t === 'jeu') { st.jeux[e.cle] = (st.jeux[e.cle] || 0) + 1; t0 = t; } if (e.t === 'bilan') { const c = S.jeu.cle; (st.dureeJeu[c] ??= []).push(t - t0); if (c === 'plumes') st.bougies[S.jeu.vies]++; if (c === 'code') st.code.push(S.jeu.trouve.length); } if (e.k === 'boum' && S.jeu?.cle === 'dose') st.boum++; if (e.k === 'potions') st.pot += 4; if (e.k === 'vols') { st.vols = (st.vols || 0) + 4; st.chutes = (st.chutes || 0) + S.jeu.x.filter(x => x > 100).length; } }
    t += anim; S.ev = [];
    dit(S.j.every(j => j.or >= 0 && j.et >= 0 && j.objets.length <= 3 && M.CASES[j.pos]), 'état'); if (S.phase === 'jeu' && S.jeu.cle === 'dose') dit(!V0().jeu.sabot, 'sabot visible'); dit(new Set(S.salles).size === 16, 'salles');
    // secrets
    const V = M.vue(S, 0), W = M.vue(S); if (S.phase === 'jeu') { if (S.jeu.cle === 'plumes') { dit(V.jeu.main.slice(1).every(m => !m.length), 'main visible'); dit(W.jeu.main.every(m => !m.length), 'main télé'); } if (S.jeu.cle === 'code' && S.jeu.sous === 'vif') dit(!V.jeu.secret && V.jeu.essais[1].every(e => !e.l), 'code visible'); }
    if (S.tid !== tid) { tid = S.tid; ech = S.ms ? t + (['regle', 'bilan'].includes(S.phase) ? 8000 : S.ms) : null; }
    let mieux = ech === null ? null : { t: ech, p: -1, a: 'temps' };
    S.j.forEach((_, p) => { const b = M.bot(S, p); if (!b) { delete act[p]; return; } if (act[p]?.cle !== b.cle) { const c = b.f(); act[p] = { cle: b.cle, t: t + c.ms, a: c.a, arg: c.arg }; } if (!mieux || act[p].t < mieux.t) mieux = { ...act[p], p }; });
    dit(mieux, 'bloqué en ' + S.phase); t = Math.max(t, mieux.t); const ok = M.agir(S, mieux.p, mieux.a, mieux.arg); dit(ok, `refus ${mieux.a} en ${S.phase}`); if (mieux.p >= 0) delete act[mieux.p];
  }
  const J0 = Object.values(M.JEUX).filter(g => !g.humains).length; for (let i = 0; i < joues.length; i += J0) { const l = joues.slice(i, i + J0); dit(new Set(l).size === l.length, 'mini-jeu répété : ' + joues); }
  const w = S.podium[0]; st.siege[(w - S.debut + 4) % 4]++; st.ms += t; S.j.forEach(j => { st.etoiles += j.et; st.or += j.or; });
}
const moy = l => Math.round(l.reduce((a, b) => a + b, 0) / l.length);
console.log(`${N} parties de ${T} tours sans erreur. Durée moyenne ${(st.ms / N / 60000).toFixed(1)} min (animations estimées)`);
console.log(`Étoiles par partie ${(st.etoiles / N).toFixed(1)}, Batzen restants par maison ${(st.or / N / 4).toFixed(1)}, victoires selon l'ordre de départ ${st.siege}`);
console.log('Cours', st.jeux, 'par emploi du temps', (st.horaire / st.cours * 100 | 0) + ' %', 'durées (s)', Object.fromEntries(Object.entries(st.dureeJeu).map(([k, l]) => [k, moy(l) / 1000 | 0])));
console.log('Bougies restantes aux plumes (0 à 3)', st.bougies, '· explosions', (st.boum / st.pot * 100 | 0) + ' %', 'chutes', (st.chutes / st.vols * 100 | 0) + ' %', '· codes trouvés par partie', (st.code.reduce((a, b) => a + b, 0) / st.code.length).toFixed(1));

console.log('Par partie :', Object.entries(nb).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${(n / N).toFixed(1)}`).join(', '));

// Mini-jeux seuls : tous les jeux passent, un par un puis au hasard
{ const S = M.creer([0, 1, 2, 3].map(i => ({ maison: i, nom: 'J' + i, perso: 'laura', bot: true })), { mini: true }); const l = [...Object.keys(M.JEUX), ...Object.values(M.JEUX).filter(g => !g.humains).map(() => 'hasard')], vus = [];
  for (const c of l) { dit(S.phase === 'programme' && M.agir(S, 0, 'programme', c), 'programme'); vus.push(S.jeu.cle); let k = 0; while (S.phase !== 'programme') { dit(++k < 2500, 'mini sans fin'); let fait = false; for (let p = 0; p < 4 && !fait; p++) { const b = M.bot(S, p); if (b && !(S.jeu?.cle === 'guichet' && k % 20 === 0)) { const x = b.f(); fait = M.agir(S, p, x.a, x.arg); } } { const V = M.vue(S, 0), G = S.jeu, W = { ...V.jeu, ...(V.mots ? { mots: 1 } : {}) }, T = M.vue(S).jeu; if (S.phase === 'jeu') { if (G.cle === 'etagere' && G.sous !== 'montre') dit(!('q' in W) && !W.avant && !W.apres, 'étagère visible'); if (G.cle === 'malefice') dit(!('meche' in W), 'mèche visible'); if (G.cle === 'placard' && G.sous === 'vif') dit(W.rep.slice(1).every(x => x === null || x === -1), 'bocal visible'); if (G.cle === 'ombre' && G.sous !== 'fin') { const a = G.eq[G.fuite].includes(0); dit(a === ('ombre' in W) && !('ombre' in T), 'ombre visible'); if (G.choix) dit(T.choix.every(x => x === null || x === -1), 'lanternes visibles'); }
      if (G.cle === 'bete' && G.sous !== 'montre') dit(W.niv.slice(1).every(x => !x) && T.niv.every(x => !x), 'chiffre visible'); if (G.cle === 'portrait') { if (G.sous === 'vif') dit(!W.d && W.t.slice(1).every(x => !x) && T.t.every(x => !x), 'témoignage visible'); if (G.sous === 'juge') dit(!('bon' in W) && T.t.every(x => !x) && !W.d, 'réponse visible'); }
      if (G.cle === 'caquelon' && G.sous === 'vif') dit(W.main.slice(1).every(l => !l.length) && W.garde.slice(1).flat().every(x => x === -1) && T.garde.flat().every(x => x === -1), 'tablier visible'); if (G.cle === 'clause' && G.sous === 'indice') dit(!('carte' in W) && !('carte' in T) && !('mots' in W), 'mot visible'); } } if (!fait) dit(M.agir(S, -1, 'temps'), 'mini bloqué ' + S.jeu?.cle); } }
  { const h = vus.slice(Object.keys(M.JEUX).length); dit(new Set(h).size === h.length && !h.some(k => M.JEUX[k].humains), 'hasard avec remise ' + h); }; dit(M.agir(S, 0, 'finir') && S.phase === 'fin', 'finir'); console.log('Mini-jeux seuls :', vus.join(', ')); }

// La clause interdite avec trois vraies personnes : carte secrète, points, objection, cartes périmées
{ for (let k = 0; k < 40; k++) { const S = M.creer([0, 1, 2, 3].map(i => ({ maison: i, nom: 'J' + i, perso: 'laura', bot: i === 3 })), { mini: true }); M.agir(S, 0, 'programme', 'clause'); [0, 1, 2].forEach(p => M.agir(S, p, 'pret')); let parle = 0, g = 0; while (S.phase === 'jeu') { dit(++g < 900, 'clause sans fin'); const G = S.jeu;
  if (G.sous === 'pret') { dit(!M.agir(S, (G.de + 1) % 4, 'commence') && M.agir(S, G.de, 'commence'), 'commence'); parle++; continue; }
  if (G.sous === 'vif') { dit(G.hui >= 0 && G.hui !== G.de && !S.j[G.hui].bot, 'huissier'); [-1, 0, 1, 2, 3].forEach(p => dit(('carte' in M.vue(S, p).jeu) === (p === G.de || p === G.hui), 'carte visible')); const q = [0, 1, 2].find(x => x !== G.de && x !== G.hui), a = [...G.pts], c = G.c;
    dit(M.agir(S, G.de, 'trouve2', [c, q]) && G.pts[q] === a[q] + 1 && G.pts[G.de] === a[G.de] + 1, 'points'); dit(!M.agir(S, G.hui, 'objection', c) && !M.agir(S, G.de, 'trouve2', [c, q]) && !M.agir(S, G.de, 'trouve2', [G.c, 3]), 'carte périmée'); dit(M.agir(S, G.hui, 'objection', G.c) && G.pts[G.de] === a[G.de], 'objection'); dit(M.agir(S, G.de, 'passe2', G.c), 'passer'); M.agir(S, -1, 'temps'); continue; }
  const b = M.bot(S, 3); if (!b || Math.random() < .3 || !M.agir(S, 3, b.f().a, b.f().arg)) M.agir(S, -1, 'temps'); } dit(parle === 3 && S.phase === 'bilan', 'tours de parole ' + parle); } console.log('La clause interdite à trois personnes : ok'); }
