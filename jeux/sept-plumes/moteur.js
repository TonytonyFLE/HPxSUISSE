// MOTEUR : règles pures des Sept plumes. Ni affichage, ni minuteur.
// S = état en JSON. Moteur.agir(S, siège, action, arg) = seul point d'entrée. S.ev = événements à animer.
// Jeu coopératif en temps réel : personne n'a de « tour », chacun lève quand il le sent.
const Moteur = (() => {
  const MAX = 50, SEUIL = 13, JUSTES = 4; // plumes de 1 à 50, jet du talent, gestes en mesure pour le bonus
  const FORMULES = {
    court: { nom: 'Échauffement', manches: 2, vies: 3 },
    cours: { nom: 'Le cours', manches: 3, vies: 3 },
    certif: { nom: 'Certification', manches: 4, vies: 3 }
  };
  const M = { alea: Math.random };
  const de = n => Math.floor(M.alea() * n);
  const melange = l => { for (let i = l.length - 1; i > 0; i--) { const j = de(i + 1); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  const entier = (x, a, b) => Number.isInteger(x) && x >= a && x <= b;
  const haut = S => S.pile.length ? S.pile[S.pile.length - 1].c : 0;
  const reste = S => S.j.reduce((n, j) => n + j.nMain, 0);
  const compter = S => S.j.forEach(j => { j.nMain = j.main.length; });

  // joueurs : [{ nom, perso, bot, cid, bonus }]
  function creer(joueurs, opt = {}) {
    const f = FORMULES[opt.formule] || FORMULES.cours;
    const S = { v: 1, n: joueurs.length, formule: FORMULES[opt.formule] ? opt.formule : 'cours', manche: 0, manches: f.manches, vies: f.vies, viesMax: f.vies, silences: 1, votes: [], prets: [], phase: 'pret', motif: 'manche', pile: [], ecart: [], souffle: false, fautes: 0, gagne: null, graine: 1 + de(1e6), opt: { mattia: opt.mattia !== false }, ev: [],
      j: joueurs.map(j => ({ nom: j.nom, perso: j.perso, bot: !!j.bot, cid: j.cid || '', bonus: entier(j.bonus, 0, 9) ? j.bonus : 3, main: [], nMain: 0, talent: 1, justes: 0, rythme: .92 + M.alea() * .16 })) };
    distribuer(S); return S;
  }
  function distribuer(S) {
    S.manche++; S.pile = []; S.ecart = []; S.souffle = false; S.votes = [];
    const p = melange(Array.from({ length: MAX }, (_, i) => i + 1));
    S.j.forEach(j => { j.main = p.splice(0, S.manche).sort((a, b) => a - b); }); compter(S);
    S.ev.push({ t: 'manche', n: S.manche }); attendre(S, 'manche');
  }
  function attendre(S, motif) { S.phase = 'pret'; S.motif = motif; S.prets = S.j.map(() => false); S.votes = []; }
  function finir(S, gagne) { S.phase = 'fin'; S.gagne = gagne; S.ev.push({ t: 'fin', gagne }); }
  function suite(S, motif) {
    if (reste(S)) { if (motif) attendre(S, motif); return; }
    if (S.manche >= S.manches) return finir(S, true);
    S.ev.push({ t: 'reussie', n: S.manche });
    if (S.manche === 2 && S.silences < 2) { S.silences++; S.ev.push({ t: 'cadeau' }); }
    distribuer(S);
  }
  // Mattia souffle : deux élèves échangent une plume au hasard
  function souffler(S) {
    const l = melange(S.j.map((_, i) => i).filter(i => S.j[i].main.length)); if (l.length < 2) return false;
    const [a, b] = l, A = S.j[a].main, B = S.j[b].main, i = de(A.length), k = de(B.length), ca = A[i], cb = B[k];
    A[i] = cb; B[k] = ca; A.sort((x, y) => x - y); B.sort((x, y) => x - y);
    S.souffle = true; S.ev.push({ t: 'souffle', a, b, ca, cb }); attendre(S, 'souffle'); return true;
  }
  function leverUne(S, p, c, juste) {
    const J = S.j[p]; J.main.splice(J.main.indexOf(c), 1); S.pile.push({ c, p }); if (juste) J.justes++;
    const tombe = []; S.j.forEach((j, q) => { while (j.main.length && j.main[0] < c) tombe.push({ c: j.main.shift(), p: q }); });
    tombe.sort((x, y) => x.c - y.c); compter(S); S.votes = [];
    S.ev.push({ t: 'leve', p, c, juste: !!juste });
    if (tombe.length) {
      S.ecart.push(...tombe); S.vies--; S.fautes++; S.ev.push({ t: 'faute', p, c, tombe, vies: S.vies });
      if (S.vies <= 0) return finir(S, false);
      return suite(S, 'erreur');
    }
    if (reste(S) && S.opt.mattia && !S.souffle && S.manche === S.manches && S.manches > 1 && S.pile.length >= S.n - 1) { if (souffler(S)) return; }
    suite(S);
  }
  // Plusieurs gestes presque simultanés : la plume la plus légère passe d'abord, le réseau ne décide de rien.
  M.lever = (S, coups) => {
    if (S.phase !== 'jeu') return false; const vu = {}, l = [];
    for (const { p, juste } of coups) { if (!entier(p, 0, S.n - 1)) continue; const k = vu[p] = (vu[p] ?? -1) + 1, c = S.j[p].main[k]; if (c) l.push({ p, c, juste }); }
    if (!l.length) return false; l.sort((a, b) => a.c - b.c); S.ev = [];
    for (const { p, c, juste } of l) if (S.phase === 'jeu' && S.j[p].main.includes(c)) leverUne(S, p, c, juste);
    return true;
  };

  const A = {
    pret(S, p) { if (S.phase !== 'pret' || S.prets[p]) return false; S.prets[p] = true; if (S.prets.every(Boolean)) { S.phase = 'jeu'; S.ev.push({ t: 'go' }); } return true; },
    // Souffle d'Ammann : si tout le monde est d'accord, chacun pose sa plume la plus légère
    silence(S, p) {
      if (S.phase !== 'jeu' || !S.silences || reste(S) < 2) return false;
      const i = S.votes.indexOf(p); if (i >= 0) { S.votes.splice(i, 1); S.ev.push({ t: 'vote', p, non: true }); return true; }
      S.votes.push(p); S.ev.push({ t: 'vote', p }); if (!S.j.every((j, q) => j.bot || S.votes.includes(q))) return true;
      S.silences--; const pose = []; S.j.forEach((j, q) => { if (j.main.length) pose.push({ c: j.main.shift(), p: q }); }); pose.sort((x, y) => x.c - y.c);
      S.ecart.push(...pose); compter(S); S.ev.push({ t: 'silence', pose }); suite(S, 'silence'); return true;
    },
    // Talent : un jet de 13. Réussi, l'élève sent si sa plume est la plus légère de toutes.
    talent(S, p) {
      const J = S.j[p]; if (S.phase !== 'jeu' || !J.talent || !J.main.length) return false; J.talent--;
      const n = 1 + de(20), ok = n + J.bonus >= SEUIL, bas = Math.min(...S.j.flatMap(j => j.main));
      S.ev.push({ t: 'talent', p, de: n, total: n + J.bonus, ok, c: J.main[0], legere: J.main[0] === bas }); return true;
    }
  };
  M.agir = (S, siege, a, arg) => {
    if (S.phase === 'fin' || !entier(siege, 0, S.n - 1)) return false;
    if (a === 'lever') return M.lever(S, [{ p: siege, juste: !!arg?.juste }]);
    if (!Object.hasOwn(A, a)) return false;
    const avant = S.ev; S.ev = []; if (A[a](S, siege)) return true; S.ev = avant; return false;
  };
  // Ce qu'un siège a le droit de voir (liste vide : écran commun, aucune main)
  M.vue = (S, sieges) => {
    const l = [].concat(sieges), V = JSON.parse(JSON.stringify(S)); V.j.forEach((j, p) => { if (!l.includes(p)) j.main = []; delete j.rythme; });
    V.ev = V.ev.map(e => {
      if (e.t === 'talent' && !l.includes(e.p)) { const { c, legere, ...r } = e; return r; }
      if (e.t === 'souffle') { const r = { ...e }; if (!l.includes(e.a) && !l.includes(e.b)) { delete r.ca; delete r.cb; } return r; }
      return e;
    }); return V;
  };
  // Après une sauvegarde ou une coupure : on se reconcentre avant de continuer.
  M.reprendre = S => { S.ev = []; if (S.phase === 'jeu') attendre(S, 'reprise'); };
  // ORDINATEUR : ne regarde que sa plume et la dernière levée. Rend un délai en ms, à recalculer après chaque geste.
  M.delai = (S, p) => {
    const J = S.j[p]; if (!J.main.length) return null;
    if (S.j.every((j, q) => q === p || !j.nMain)) return 550;
    const e = J.main[0] - haut(S), g = Math.sqrt(-2 * Math.log(1 - M.alea())) * Math.cos(2 * Math.PI * M.alea());
    return Math.max(450, e * 700 * J.rythme + g * 600 * Math.sqrt(e));
  };
  // Métronome d'Ammann : elle change de tempo exprès, compter les battements ne sert à rien.
  M.battement = (graine, i) => { const k = Math.floor(i / 6), x = Math.sin(graine * 12.9898 + k * 78.233) * 43758.5453; return 560 + Math.round((x - Math.floor(x)) * 700); };
  M.bilan = S => { const justes = S.j.reduce((n, j) => n + j.justes, 0); return { justes, etoile: !!S.gagne, points: (S.gagne ? 10 : 0) + (justes >= JUSTES ? 5 : 0), sansFaute: !!S.gagne && !S.fautes }; };
  return Object.assign(M, { MAX, SEUIL, JUSTES, FORMULES, creer, haut, reste });
})();
if (typeof module !== 'undefined') module.exports = Moteur;
