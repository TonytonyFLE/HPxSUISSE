// MOTEUR : règles pures de La Coupe du Hörnli. Ni affichage, ni minuteur.
// S = état en JSON. Moteur.agir(S, siège, action, arg) rend true si le coup est accepté. S.ev = événements à animer.
// Temps : quand S.tid change, l'écran hôte attend S.ms puis appelle agir(S, -1, 'temps').
const Moteur = (() => {
  const M = { alea: Math.random };
  const de = n => Math.floor(M.alea() * n), pris = l => l[de(l.length)];
  const melange = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = de(i + 1); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  const entier = (x, a, b) => Number.isInteger(x) && x >= a && x <= b;

  const MAISONS = [
    { cle: 'sb', nom: 'Saint-Bernard', les: 'les Saint-Bernard', col: '#E0483E' },
    { cle: 'su', nom: 'Suricate', les: 'les Suricates', col: '#F2B92E' },
    { cle: 'lo', nom: 'Loup', les: 'les Loups', col: '#4C8DF6' },
    { cle: 'pa', nom: 'Papillon', les: 'les Papillons', col: '#35B36B' }
  ];
  const PRIX = 20, DEPART = 10, GAINS = [8, 5, 3, 1], OR = 3, VENT = 3, GOUTER = 5, GUIDE = 3;
  const DUREES = { 3: 'Essai, 3 tours', 6: 'Courte, 6 tours', 10: 'Normale, 10 tours', 15: 'Longue, 15 tours' };

  /* ---------- Plateau : couloirs autour de six salles ---------- */
  const CASES = [], INDEX = {}, DIR = [[-1, 0], [0, 1], [1, 0], [0, -1]]; // haut, droite, bas, gauche
  for (let r = 0; r < 7; r++) for (let c = 0; c < 10; c++) if (r % 3 === 0 || c % 3 === 0) { INDEX[r + ',' + c] = CASES.length; CASES.push({ r, c }); }
  const VOISIN = CASES.map(({ r, c }) => DIR.map(([a, b]) => INDEX[(r + a) + ',' + (c + b)] ?? -1));
  const PLACES = [0, 1, 2, 3, 4, 5].map(k => ({ r: k < 3 ? 1.5 : 4.5, c: 1.5 + (k % 3) * 3 }));
  CASES.forEach(k => { k.type = 'or'; });
  PLACES.forEach((p, k) => { const c = p.c - .5; [[k < 3 ? 0 : 3, c], [k < 3 ? 3 : 6, c + 1]].forEach(([r, x]) => { const q = CASES[INDEX[r + ',' + x]]; q.type = 'porte'; q.place = k; }); });
  const poser = (l, type) => l.forEach(x => { CASES[INDEX[x]].type = type; });
  poser(['1,3', '2,9', '4,0', '5,6', '0,5', '6,7', '2,0'], 'surprise');
  poser(['1,0', '2,6', '4,3', '5,9', '0,8', '6,4'], 'vent');
  const DEBUT = INDEX['3,3'];
  const DIST = CASES.map((_, a) => { const d = Array(CASES.length).fill(99), f = [a]; d[a] = 0; while (f.length) { const x = f.shift(); for (const y of VOISIN[x]) if (y >= 0 && d[y] === 99) { d[y] = d[x] + 1; f.push(y); } } return d; });

  const SALLES = {
    sorti: { nom: 'Sortilèges', jeux: ['plumes', 'code'] }, potions: { nom: 'Potions', jeux: ['dose'] }, hist: { nom: 'Histoire de la magie', jeux: ['frise'] },
    salle: { nom: 'Grande salle' }, biblio: { nom: 'Bibliothèque' }, toilettes: { nom: 'Toilettes hantées' }
  };
  const JEUX = {
    plumes: { nom: 'Les sept plumes', cours: 'sorti', prof: 'ammann', qui: 'Tous ensemble', dit: '« Le vacarme a mélangé mes plumes. Levez-les de la plus légère à la plus lourde. En silence. »', regles: ['Chaque maison voit ses plumes sur son téléphone, numérotées de 1 à 50.', 'Sans vous parler, levez-les de la plus petite à la plus grande.', 'Une plume levée trop tôt éteint une bougie. Moins vous en perdez, plus tout le monde gagne.'] },
    code: { nom: 'Le code des plumes', cours: 'sorti', prof: 'ammann', qui: 'Chacun pour soi', dit: '« Fridolin a claqué mon écrin, et j’ai perdu le code. Quatre plumes, quatre couleurs. Trouvez-le. »', regles: ['Trouvez les quatre plumes de l’écrin, toutes de couleur différente.', 'Point plein : bonne couleur, bonne place. Point vide : bonne couleur, mauvaise place.', 'Huit essais. La première maison qui ouvre l’écrin gagne.'] },
    dose: { nom: 'La dose et le poison', cours: 'potions', prof: 'dufaux', qui: 'Chacun pour soi', dit: '« Il me faut une potion pour calmer ces étoiles. Une goutte de trop, et je nettoie le plafond. »', regles: ['Piochez des ingrédients dans votre sac : chacun améliore la potion.', 'Au-delà de 7 piquants, le chaudron explose et la potion ne vaut rien.', 'Arrêtez-vous quand vous voulez. Trois potions, on additionne.'] },
    frise: { nom: 'La frise de Meylan', cours: 'hist', prof: 'meylan', qui: 'Chacun pour soi', dit: '« Le château a bougé, et ma frise est tombée. Les dates, je les ai toutes. L’ordre, c’est votre affaire. »', regles: ['Un événement apparaît sans sa date.', 'Placez-le au bon endroit de la frise.', 'Bonne place : 2 points. Et 1 de plus pour la première bonne réponse.'] }
  };
  const OBJETS = {
    chamois: { nom: 'Élan du chamois', eff: 'Lance deux dés au lieu d’un.' },
    passe: { nom: 'Passe-partout', eff: 'Choisis ton nombre de pas, de 1 à 6.' },
    brume: { nom: 'Brume des couloirs', eff: 'Échange ta place avec une autre maison, puis lance le dé.' }
  };
  const SURPRISES = {
    chateau: { nom: 'Le château bouge', txt: 'Deux salles échangent leur place.' },
    foehn: { nom: 'Coup de fœhn', txt: 'Le vent du sud échange deux élèves.' },
    yodel: { nom: 'Concours de yodel', txt: 'Premier prix ! Six Batzen.' },
    amende: { nom: 'La ronde du concierge', txt: '« Et ton billet de sortie ? » Quatre Batzen d’amende.' },
    anniversaire: { nom: 'C’est ton anniversaire', txt: 'Chaque maison t’offre deux Batzen.' },
    bourse: { nom: 'La bourse de l’école', txt: 'La maison la moins riche reçoit huit Batzen.' },
    filante: { nom: 'L’étoile file', txt: 'Elle change de couloir.' },
    passage: { nom: 'Passage secret', txt: 'Un tableau pivote. Te voilà tout près de l’étoile.' }
  };
  const MENTIONS = {
    eleve: { nom: 'Mention du meilleur élève', txt: 'Le plus de Batzen gagnés en cours', v: j => j.st.cours },
    marcheur: { nom: 'Mention du marcheur', txt: 'Le plus de pas dans les couloirs', v: j => j.st.pas },
    curieux: { nom: 'Mention du curieux', txt: 'Le plus de cases surprise', v: j => j.st.surprises },
    malchance: { nom: 'Mention de la malchance', txt: 'Le plus de Batzen perdus', v: j => j.st.perdus }
  };
  // Dates réelles, sauf la fondue de 1983, qui vient du scénario.
  const DATES = [
    [1291, 'Le pacte entre Uri, Schwytz et Unterwald'], [1315, 'La bataille de Morgarten'], [1386, 'La bataille de Sempach'], [1476, 'La bataille de Morat'], [1492, 'Christophe Colomb arrive en Amérique'],
    [1515, 'La bataille de Marignan'], [1602, 'L’Escalade de Genève'], [1789, 'La prise de la Bastille'], [1804, 'Schiller fait jouer son « Guillaume Tell »'], [1848, 'La Suisse adopte sa Constitution fédérale'],
    [1863, 'La Croix-Rouge naît à Genève'], [1865, 'Première ascension du Cervin'], [1880, 'Parution de « Heidi »'], [1882, 'Le premier tunnel ferroviaire du Gothard ouvre'], [1896, 'Premiers Jeux olympiques modernes, à Athènes'],
    [1908, 'Le Toblerone est inventé à Berne'], [1912, 'Le train arrive au Jungfraujoch'], [1954, 'La Suisse accueille la Coupe du monde de football'], [1969, 'Premiers pas sur la Lune'], [1971, 'Les Suissesses obtiennent le droit de vote fédéral'],
    [1979, 'Le Jura devient un canton'], [1983, 'Le grand Concours de Fondue du Hörnli'], [1989, 'Le Web est imaginé au CERN'], [2002, 'La Suisse entre à l’ONU'], [2016, 'Le tunnel de base du Gothard ouvre']
  ];
  const COULEURS = [{ nom: 'Rouge', col: '#E0483E' }, { nom: 'Jaune', col: '#F2C230' }, { nom: 'Vert', col: '#3DB46C' }, { nom: 'Bleu', col: '#4C8DF6' }, { nom: 'Violet', col: '#A765E0' }, { nom: 'Blanc', col: '#F4EFE4' }];
  // Ingrédients : nom, qualité, piquant, nombre dans le sac
  const SAC = [['Gentiane', 1, 0, 3], ['Edelweiss séché', 2, 0, 2], ['Miel de glacier', 3, 0, 1], ['Poivre qui chante', 2, 1, 4], ['Piment de Sion', 3, 2, 2], ['Moutarde de dragon', 4, 3, 1]], PIQUANT = 7;

  /* ---------- Outils ---------- */
  const temps = (S, ms) => { S.tid++; S.ms = ms; };
  const salleDe = (S, c) => CASES[c].type === 'porte' ? S.salles[CASES[c].place] : null;
  const payer = (S, p, n, motif) => { const J = S.j[p], v = Math.max(-J.or, n); J.or += v; if (v < 0) J.st.perdus -= v; if (v) S.ev.push({ t: 'or', p, n: v, motif }); return v; };
  const classement = S => S.j.map((_, p) => p).sort((a, b) => S.j[b].et - S.j[a].et || S.j[b].or - S.j[a].or || a - b);
  const rang = (S, p) => 1 + S.j.filter(q => q.et > S.j[p].et || (q.et === S.j[p].et && q.or > S.j[p].or)).length;
  // Des valeurs aux rangs, avec égalités : [9, 5, 9, 1] donne [0, 2, 0, 3]
  const rangs = l => l.map(x => l.filter(y => y > x).length);
  function placerEtoile(S) {
    const libre = CASES.map((_, c) => c).filter(c => CASES[c].type !== 'porte' && c !== S.etoile), pres = c => Math.min(...S.j.map(j => DIST[c][j.pos]));
    const bien = libre.filter(c => pres(c) >= 4), l = bien.length ? bien : libre.filter(c => pres(c) >= 2); S.etoile = pris(l.length ? l : libre); S.ev.push({ t: 'etoilePlace', c: S.etoile });
  }

  function creer(joueurs, opt = {}) {
    const S = { v: 1, n: joueurs.length, tour: 0, tours: DUREES[opt.tours] ? +opt.tours : 6, phase: 'tour', p: 0, ordre: [], rangTour: 0, tid: 0, ms: 0, ev: [], etoile: -1, reste: 0, arrives: [], vus: {}, dernier: '', jeu: null, prets: [], options: [],
      salles: ['sorti', 'salle', 'potions', 'biblio', 'hist', 'toilettes'],
      j: joueurs.map(j => ({ maison: j.maison, nom: j.nom, perso: j.perso, bot: !!j.bot, cid: j.cid || '', or: DEPART, et: 0, pos: DEBUT, dos: -1, objets: [], st: { cours: 0, pas: 0, surprises: 0, perdus: 0, gagnes: 0 } })) };
    S.debut = de(S.n); placerEtoile(S); manche(S); return S;
  }
  function manche(S) {
    S.tour++; S.arrives = []; S.jeu = null; S.rangTour = 0; S.ordre = S.j.map((_, i) => (S.debut + S.tour - 1 + i) % S.n);
    S.ev.push({ t: 'manche', n: S.tour, dernier: S.tour === S.tours }); debutTour(S);
  }
  function debutTour(S) { S.p = S.ordre[S.rangTour]; S.phase = 'tour'; S.reste = 0; S.joue = false; S.options = []; temps(S, 0); S.ev.push({ t: 'tour', p: S.p }); }
  function finTour(S) { S.rangTour++; if (S.rangTour < S.n) debutTour(S); else cloche(S); }

  /* ---------- Déplacement ---------- */
  function lancer(S, des, choisi) { S.reste = des.reduce((a, b) => a + b, 0); S.ev.push({ t: 'de', p: S.p, des, choisi: !!choisi, total: S.reste }); avancer(S); }
  function avancer(S) {
    const J = S.j[S.p];
    while (S.reste > 0) {
      const l = VOISIN[J.pos].map((c, d) => ({ c, d })).filter(o => o.c >= 0 && o.c !== J.dos);
      if (l.length > 1) { S.phase = 'choix'; S.options = l.map(o => ({ ...o, etoile: DIST[o.c][S.etoile] })); temps(S, 0); return; }
      if (pas(S, l[0].c)) return;
    }
    arriver(S);
  }
  // Un pas. Rend true si une décision interrompt le déplacement.
  function pas(S, c) {
    const J = S.j[S.p]; J.dos = J.pos; J.pos = c; S.reste--; J.st.pas++; S.ev.push({ t: 'pas', p: S.p, c, reste: S.reste });
    if (c === S.etoile) { if (J.or >= PRIX) { S.phase = 'etoile'; temps(S, 0); return true; } S.ev.push({ t: 'tropCher', p: S.p, manque: PRIX - J.or }); }
    return false;
  }
  function arriver(S) {
    const p = S.p, J = S.j[p], k = CASES[J.pos], salle = salleDe(S, J.pos); S.phase = 'tour'; S.options = [];
    if (k.type === 'or') payer(S, p, OR, 'case');
    if (k.type === 'vent') { S.ev.push({ t: 'vent', p }); payer(S, p, -VENT, 'case'); }
    if (k.type === 'surprise') surprise(S, p);
    if (salle) {
      S.ev.push({ t: 'salle', p, salle });
      if (SALLES[salle].jeux) { S.arrives.push({ p, salle }); payer(S, p, GUIDE, 'guide'); }
      if (salle === 'salle') payer(S, p, GOUTER, 'gouter');
      if (salle === 'biblio') { if (J.objets.length < 2) { const o = pris(Object.keys(OBJETS)); J.objets.push(o); S.ev.push({ t: 'objet', p, o }); } else payer(S, p, 5, 'livre'); }
      if (salle === 'toilettes') { const l = S.j.map((_, i) => i).filter(i => i !== p && S.j[i].or > 0); if (l.length) { S.phase = 'cible'; S.motif = 'fantome'; S.options = l; temps(S, 0); return; } }
    }
    finTour(S);
  }
  function surprise(S, p) {
    const J = S.j[p]; J.st.surprises++; if (!S.sac?.length) S.sac = melange(Object.keys(SURPRISES)); const s = S.sac.pop(), e = { t: 'surprise', p, s }; S.ev.push(e);
    if (s === 'chateau') { const [a, b] = melange([0, 1, 2, 3, 4, 5]); [S.salles[a], S.salles[b]] = [S.salles[b], S.salles[a]]; S.ev.push({ t: 'salles', a, b, salles: [...S.salles] }); }
    if (s === 'foehn') echanger(S, p, pris(S.j.map((_, i) => i).filter(i => i !== p)));
    if (s === 'yodel') payer(S, p, 6, 'surprise');
    if (s === 'amende') payer(S, p, -4, 'surprise');
    if (s === 'anniversaire') S.j.forEach((_, i) => { if (i !== p) { const v = -payer(S, i, -2, 'surprise'); if (v) payer(S, p, v, 'surprise'); } });
    if (s === 'bourse') { const m = Math.min(...S.j.map(j => j.or)); S.j.forEach((j, i) => { if (j.or === m) payer(S, i, 8, 'surprise'); }); }
    if (s === 'filante') placerEtoile(S);
    if (s === 'passage') { const l = CASES.map((_, c) => c).filter(c => DIST[c][S.etoile] === 2); J.pos = pris(l); J.dos = -1; S.ev.push({ t: 'vole', l: [{ p, c: J.pos }] }); }
  }
  function echanger(S, a, b) { const A = S.j[a], B = S.j[b]; [A.pos, B.pos] = [B.pos, A.pos]; A.dos = B.dos = -1; S.ev.push({ t: 'vole', l: [{ p: a, c: A.pos }, { p: b, c: B.pos }] }); }

  /* ---------- Cours ---------- */
  function cloche(S) {
    const l = [...new Set(S.arrives.map(a => a.salle))]; S.ev.push({ t: 'cloche' });
    if (l.length > 1) { S.phase = 'classe'; S.p = classement(S)[S.n - 1]; S.options = l; temps(S, 0); return; }
    ouvrirCours(S, l[0] || null, l.length ? S.arrives[0].p : -1);
  }
  function ouvrirCours(S, salle, par) {
    const l = salle ? SALLES[salle].jeux : Object.keys(JEUX), min = Math.min(...l.map(k => S.vus[k] || 0)); let c = l.filter(k => (S.vus[k] || 0) === min); if (c.length > 1) c = c.filter(k => k !== S.dernier);
    if (!salle) { const autre = l.filter(k => k !== S.dernier); c = c.filter(k => k !== S.dernier); if (!c.length) c = autre; }
    const cle = pris(c); S.vus[cle] = (S.vus[cle] || 0) + 1; S.dernier = cle; S.phase = 'regle'; S.jeu = { cle }; S.options = []; S.prets = S.j.map(() => false); temps(S, S.vus[cle] > 1 ? 45000 : 150000); S.ev.push({ t: 'cours', cle, par, horaire: !salle });
  }
  function bilan(S, rg, gains) {
    S.jeu.rangs = rg; S.jeu.gains = gains || rg.map(r => GAINS[r]); S.jeu.gains.forEach((g, p) => { S.j[p].or += g; S.j[p].st.cours += g; if (!rg[p] && !gains) S.j[p].st.gagnes++; });
    S.phase = 'bilan'; S.prets = S.j.map(() => false); temps(S, 15000); S.ev.push({ t: 'bilan' });
  }
  function apresBilan(S) {
    if (S.tour < S.tours) return manche(S);
    S.jeu = null; const l = melange(Object.keys(MENTIONS)).filter(k => Math.max(...S.j.map(MENTIONS[k].v)) > 0).slice(0, 2);
    l.forEach(k => { const v = S.j.map(MENTIONS[k].v), m = Math.max(...v), q = v.flatMap((x, i) => x === m ? [i] : []); q.forEach(i => { S.j[i].et++; }); S.ev.push({ t: 'mention', k, q, v: m }); });
    S.phase = 'fin'; S.podium = classement(S); temps(S, 0); S.ev.push({ t: 'fin', podium: S.podium });
  }

  const JEU = {
    /* Les sept plumes : coopératif, en temps réel */
    plumes: {
      debut(S) { Object.assign(S.jeu, { manche: 0, manches: 2, vies: 3, pile: [], main: [], n: [], chute: null }); JEU.plumes.manche(S); },
      manche(S) { const G = S.jeu, p = melange(Array.from({ length: 50 }, (_, i) => i + 1)); G.manche++; G.pile = []; G.chute = null; G.main = S.j.map(() => p.splice(0, G.manche).sort((a, b) => a - b)); G.n = G.main.map(m => m.length); G.sous = 'pause'; temps(S, 6000); S.ev.push({ t: 'j', k: 'manche' }); },
      temps(S) {
        const G = S.jeu; if (G.sous === 'pause') { G.sous = 'vif'; G.chute = null; temps(S, 45000); S.ev.push({ t: 'j', k: 'go' }); return; }
        if (G.sous === 'reussi') return G.manche < G.manches ? JEU.plumes.manche(S) : JEU.plumes.fin(S);
        if (G.sous === 'rate') return JEU.plumes.fin(S);
        // Personne n'ose : la plume la plus légère tombe
        const c = Math.min(...G.main.flat()), p = G.main.findIndex(m => m[0] === c); G.main[p].shift(); JEU.plumes.faute(S, [{ c, p }], -1);
      },
      fin(S) { const g = S.jeu.vies ? 2 + S.jeu.vies : 2; S.jeu.ensemble = true; bilan(S, S.j.map(() => 0), S.j.map(() => g)); },
      faute(S, l, p) { const G = S.jeu; G.vies--; G.chute = { l, p }; G.n = G.main.map(m => m.length); S.ev.push({ t: 'j', k: 'faute' }); if (!G.vies) { G.sous = 'rate'; temps(S, 4500); } else if (!G.main.flat().length) { G.sous = 'reussi'; temps(S, 4500); } else { G.sous = 'pause'; temps(S, 5000); } },
      // Gestes presque simultanés : triés, pour qu'un réseau lent ne crée pas de faute
      lever(S, qui) {
        const G = S.jeu; if (G.sous !== 'vif') return false; const l = [...new Set(qui)].filter(p => G.main[p]?.length).map(p => ({ p, c: G.main[p][0] })).sort((a, b) => a.c - b.c); if (!l.length) return false;
        for (const { p, c } of l) {
          if (G.main[p][0] !== c || G.sous !== 'vif') continue; G.main[p].shift(); G.pile.push({ c, p }); S.ev.push({ t: 'j', k: 'leve', p, c }); const t = []; G.main.forEach((m, q) => { while (m.length && m[0] < c) t.push({ c: m.shift(), p: q }); }); G.n = G.main.map(m => m.length);
          if (t.length) { JEU.plumes.faute(S, t.sort((a, b) => a.c - b.c), p); return true; }
        }
        if (!G.main.flat().length) { G.sous = 'reussi'; temps(S, 3500); S.ev.push({ t: 'j', k: 'reussi' }); } else temps(S, 45000); return true;
      },
      A: { lever: (S, p) => JEU.plumes.lever(S, [p]) },
      vue(G, p) { G.main = G.main?.map((m, q) => q === p ? m : []); },
      bot(S, p) {
        const G = S.jeu, m = G.main[p]; if (G.sous !== 'vif' || !m.length) return null; const haut = G.pile.at(-1)?.c || 0;
        return { cle: `pl${G.manche}/${G.pile.length}/${G.vies}`, f() { const e = m[0] - haut; if (G.n.every((x, q) => q === p || !x)) return { a: 'lever', ms: 700 }; const g = Math.sqrt(-2 * Math.log(1 - M.alea())) * Math.cos(6.283 * M.alea()); return { a: 'lever', ms: Math.max(500, e * 750 + g * 600 * Math.sqrt(e)) }; } };
      }
    },

    /* Le code des plumes : quatre couleurs différentes parmi six */
    code: {
      debut(S) { Object.assign(S.jeu, { secret: melange([0, 1, 2, 3, 4, 5]).slice(0, 4), essais: S.j.map(() => []), trouve: [] }); S.jeu.sous = 'vif'; temps(S, 180000); },
      note: (a, b) => { const bien = a.filter((x, i) => b[i] === x).length; return [bien, a.filter(x => b.includes(x)).length - bien]; },
      A: { essai(S, p, l) {
        const G = S.jeu; if (G.sous !== 'vif' || !Array.isArray(l) || l.length !== 4 || new Set(l).size !== 4 || !l.every(x => entier(x, 0, 5)) || G.essais[p].length >= 8 || G.trouve.includes(p)) return false;
        const n = JEU.code.note(l, G.secret); G.essais[p].push({ l: [...l], n }); S.ev.push({ t: 'j', k: 'essai', p, ok: n[0] === 4 });
        if (n[0] === 4) { G.trouve.push(p); if (G.trouve.length === 1) { temps(S, 60000); G.presse = true; } }
        if (S.j.every((_, q) => G.trouve.includes(q) || G.essais[q].length >= 8)) JEU.code.clore(S); return true;
      } },
      clore(S) { S.jeu.sous = 'fin'; S.ev.push({ t: 'j', k: 'ouvre' }); temps(S, 5000); },
      temps(S) { const G = S.jeu; if (G.sous === 'vif') return JEU.code.clore(S); bilan(S, rangs(S.j.map((_, p) => { const i = G.trouve.indexOf(p); return i >= 0 ? 1000 - i : Math.max(0, ...G.essais[p].map(e => e.n[0] * 10 + e.n[1])); }))); },
      vue(G, p) { if (G.sous !== 'fin' && !G.rangs) delete G.secret; G.essais = G.essais?.map((l, q) => q === p ? l : l.map(e => ({ n: e.n }))); },
      bot(S, p) {
        const G = S.jeu, E = G.essais[p]; if (G.sous !== 'vif' || G.trouve.includes(p) || E.length >= 8) return null;
        return { cle: 'co' + E.length, f() { let l; for (let i = 0; i < 4000; i++) { l = melange([0, 1, 2, 3, 4, 5]).slice(0, 4); if (E.every(e => String(JEU.code.note(l, e.l)) === String(e.n))) break; } return { a: 'essai', arg: l, ms: 15000 + M.alea() * 14000 }; } };
      }
    },

    /* La dose et le poison : s'arrêter à temps */
    dose: {
      debut(S) { Object.assign(S.jeu, { manche: 0, manches: 3, total: S.j.map(() => 0) }); JEU.dose.manche(S); },
      manche(S) { const G = S.jeu; G.manche++; G.sous = 'vif'; G.ch = S.j.map(() => ({ sac: melange(SAC.flatMap((x, i) => Array(x[3]).fill(i))), tire: [], q: 0, piq: 0, etat: 'va' })); temps(S, 45000); S.ev.push({ t: 'j', k: 'manche' }); },
      suite(S) { const G = S.jeu; if (G.ch.some(c => c.etat === 'va')) return; G.sous = 'pause'; G.ch.forEach((c, p) => { G.total[p] += c.etat === 'boum' ? 0 : c.q; }); temps(S, 5000); S.ev.push({ t: 'j', k: 'potions' }); },
      A: {
        piocher(S, p, n) { const c = S.jeu.ch[p]; if ((Number.isInteger(n) && n !== c.tire.length) || S.jeu.sous !== 'vif' || c.etat !== 'va' || !c.sac.length) return false; const i = c.sac.pop(); c.tire.push(i); c.q += SAC[i][1]; c.piq += SAC[i][2]; if (c.piq > PIQUANT) c.etat = 'boum'; else if (!c.sac.length) c.etat = 'stop'; S.ev.push({ t: 'j', k: c.etat === 'boum' ? 'boum' : 'pioche', p, i }); JEU.dose.suite(S); return true; },
        stop(S, p) { const c = S.jeu.ch[p]; if (S.jeu.sous !== 'vif' || c.etat !== 'va' || !c.tire.length) return false; c.etat = 'stop'; S.ev.push({ t: 'j', k: 'stop', p }); JEU.dose.suite(S); return true; }
      },
      temps(S) { const G = S.jeu; if (G.sous === 'vif') { G.ch.forEach(c => { if (c.etat === 'va') c.etat = 'stop'; }); return JEU.dose.suite(S); } if (G.manche < G.manches) return JEU.dose.manche(S); bilan(S, rangs(G.total)); },
      vue(G) { G.ch?.forEach(c => { c.sac = [...c.sac].sort(); }); },
      risque(c) { return c.sac.filter(i => c.piq + SAC[i][2] > PIQUANT).length / Math.max(1, c.sac.length); },
      bot(S, p) { const c = S.jeu.ch?.[p]; if (S.jeu.sous !== 'vif' || c.etat !== 'va') return null; return { cle: `do${S.jeu.manche}/${c.tire.length}`, f: () => ({ a: c.tire.length && JEU.dose.risque(c) > .16 + M.alea() * .2 ? 'stop' : 'piocher', ms: 1400 + M.alea() * 2200 }) }; }
    },

    /* La frise de Meylan : tous répondent en même temps */
    frise: {
      debut(S) { if ((S.dates?.length || 0) < 7) S.dates = melange(DATES.map((_, i) => i)); const l = S.dates.splice(0, 7); Object.assign(S.jeu, { ligne: [l[0]], reste: l.slice(1), n: 0, max: 6, pts: S.j.map(() => 0) }); JEU.frise.carte(S); },
      carte(S) { const G = S.jeu; G.n++; G.carte = G.reste.shift(); G.rep = S.j.map(() => null); G.ordre = []; G.sous = 'vif'; G.juste = null; temps(S, 25000); S.ev.push({ t: 'j', k: 'carte' }); },
      bon: (G, i) => (i === 0 || DATES[G.ligne[i - 1]][0] <= DATES[G.carte][0]) && (i === G.ligne.length || DATES[G.carte][0] <= DATES[G.ligne[i]][0]),
      A: { place(S, p, i) { const G = S.jeu; if (G.sous !== 'vif' || !entier(i, 0, G.ligne.length) || G.rep[p] !== null) return false; G.rep[p] = i; G.ordre.push(p); S.ev.push({ t: 'j', k: 'rep', p }); if (G.rep.every(r => r !== null)) JEU.frise.montre(S); return true; } },
      montre(S) { const G = S.jeu; G.juste = G.rep.map(r => r !== null && JEU.frise.bon(G, r)); G.vite = G.ordre.find(p => G.juste[p]) ?? -1; G.gagne = G.juste.map((j, p) => (j ? 2 : 0) + (p === G.vite ? 1 : 0)); G.gagne.forEach((g, p) => { G.pts[p] += g; }); let i = 0; while (!JEU.frise.bon(G, i)) i++; G.ligne.splice(i, 0, G.carte); G.mis = i; G.sous = 'montre'; temps(S, 6000); S.ev.push({ t: 'j', k: 'montre' }); },
      temps(S) { const G = S.jeu; if (G.sous === 'vif') return JEU.frise.montre(S); if (G.reste.length) return JEU.frise.carte(S); bilan(S, rangs(G.pts)); },
      vue(G, p) { delete G.reste; if (G.sous === 'vif') G.rep = G.rep?.map((r, q) => q === p ? r : r === null ? null : -1); },
      bot(S, p) { const G = S.jeu; if (G.sous !== 'vif' || G.rep[p] !== null) return null; return { cle: 'fr' + G.n, f() { const l = Array.from({ length: G.ligne.length + 1 }, (_, i) => i), b = l.filter(i => JEU.frise.bon(G, i)); return { a: 'place', arg: M.alea() < .55 ? pris(b) : pris(l), ms: 5000 + M.alea() * 9000 }; } }; }
    }
  };

  /* ---------- Actions ---------- */
  const A = {
    lancer(S, p) { if (S.phase !== 'tour' || p !== S.p) return false; const d = [1 + de(6)]; if (S.double) { d.push(1 + de(6)); S.double = false; } lancer(S, d); return true; },
    objet(S, p, a) {
      const J = S.j[p], o = a?.o, i = J.objets.indexOf(o); if (S.phase !== 'tour' || p !== S.p || i < 0 || S.joue) return false;
      if (o === 'passe') { if (!entier(a.n, 1, 6)) return false; J.objets.splice(i, 1); S.joue = true; S.ev.push({ t: 'utilise', p, o }); lancer(S, [a.n], true); return true; }
      J.objets.splice(i, 1); S.joue = true; S.ev.push({ t: 'utilise', p, o });
      if (o === 'chamois') { S.double = true; temps(S, 0); }
      if (o === 'brume') { S.phase = 'cible'; S.motif = 'brume'; S.options = S.j.map((_, q) => q).filter(q => q !== p); temps(S, 0); }
      return true;
    },
    choix(S, p, c) { if (S.phase !== 'choix' || p !== S.p || !S.options.some(o => o.c === c)) return false; S.phase = 'tour'; S.options = []; if (!pas(S, c)) avancer(S); return true; },
    etoile(S, p, oui) { if (S.phase !== 'etoile' || p !== S.p) return false; S.phase = 'tour'; if (oui) { const J = S.j[p]; J.or -= PRIX; J.et++; S.ev.push({ t: 'etoile', p }); placerEtoile(S); } avancer(S); return true; },
    cible(S, p, q) {
      if (S.phase !== 'cible' || p !== S.p || !S.options.includes(q)) return false; S.phase = 'tour'; S.options = [];
      if (S.motif === 'brume') { echanger(S, p, q); temps(S, 0); return true; }
      const v = Math.min(S.j[q].or, 3 + de(6)); S.ev.push({ t: 'fantome', p, q, n: v }); payer(S, q, -v, 'fantome'); payer(S, p, v, 'fantome'); finTour(S); return true;
    },
    classe(S, p, salle) { if (S.phase !== 'classe' || p !== S.p || !S.options.includes(salle)) return false; ouvrirCours(S, salle, p); return true; },
    pret(S, p) { if (!['regle', 'bilan'].includes(S.phase) || S.prets[p]) return false; S.prets[p] = true; if (S.j.every((j, q) => j.bot || j.abs || S.prets[q])) A.suite(S); return true; },
    suite(S) { if (S.phase === 'regle') { S.phase = 'jeu'; S.ev.push({ t: 'jeu', cle: S.jeu.cle }); JEU[S.jeu.cle].debut(S); } else apresBilan(S); }
  };
  M.agir = (S, p, a, arg) => {
    if (S.phase === 'fin') return false;
    if (p === -1) { if (a !== 'temps' || !S.ms) return false; if (S.phase === 'jeu') JEU[S.jeu.cle].temps(S); else if (['regle', 'bilan'].includes(S.phase)) A.suite(S); else return false; return true; }
    if (!entier(p, 0, S.n - 1)) return false;
    if (S.phase === 'jeu') { const G = JEU[S.jeu.cle].A; return Object.hasOwn(G, a) ? G[a](S, p, arg) : false; }
    return a !== 'suite' && Object.hasOwn(A, a) ? A[a](S, p, arg) : false;
  };
  M.lever = (S, l) => S.phase === 'jeu' && S.jeu.cle === 'plumes' && JEU.plumes.lever(S, l);
  // Ce qu'un siège a le droit de voir (-1 : la télé, aucun secret)
  M.vue = (S, p = -1) => { const V = JSON.parse(JSON.stringify(S)); delete V.sac; delete V.dates; if (V.phase !== 'regle' && V.jeu) JEU[V.jeu.cle].vue(V.jeu, p); return V; };

  /* ---------- Ordinateur : { cle, f } ; f() rend { a, arg, ms }. Même clé = même décision en cours. ---------- */
  M.bot = (S, p) => {
    if (S.phase === 'jeu') return JEU[S.jeu.cle].bot(S, p);
    if (S.phase === 'fin' || ['regle', 'bilan'].includes(S.phase) || p !== S.p) return null;
    const J = S.j[p], cle = `${S.phase}/${S.tid}`;
    if (S.phase === 'tour') return { cle, f() {
      const d = DIST[J.pos][S.etoile], riche = J.or >= PRIX;
      if (!S.joue && J.objets.includes('passe') && riche && d > 0 && d <= 6) return { a: 'objet', arg: { o: 'passe', n: d }, ms: 900 };
      if (!S.joue && J.objets.includes('chamois') && d > 4 && M.alea() < .6) return { a: 'objet', arg: { o: 'chamois' }, ms: 900 };
      if (!S.joue && J.objets.includes('brume') && riche && S.j.some((q, i) => i !== p && DIST[q.pos][S.etoile] < d - 3)) return { a: 'objet', arg: { o: 'brume' }, ms: 900 };
      return { a: 'lancer', ms: 900 };
    } };
    if (S.phase === 'choix') return { cle, f() { const l = [...S.options].sort((a, b) => a.etoile - b.etoile); return { a: 'choix', arg: (J.or >= PRIX - 6 || M.alea() < .5 ? l[0] : pris(l)).c, ms: 700 }; } };
    if (S.phase === 'etoile') return { cle, f: () => ({ a: 'etoile', arg: true, ms: 1200 }) };
    if (S.phase === 'cible') return { cle, f() { const l = [...S.options]; if (S.motif === 'brume') l.sort((a, b) => DIST[S.j[a].pos][S.etoile] - DIST[S.j[b].pos][S.etoile]); else l.sort((a, b) => S.j[b].or - S.j[a].or); return { a: 'cible', arg: l[0], ms: 1200 }; } };
    if (S.phase === 'classe') return { cle, f: () => ({ a: 'classe', arg: pris(S.options), ms: 1500 }) };
    return null;
  };
  return Object.assign(M, { MAISONS, CASES, VOISIN, PLACES, DIST, SALLES, JEUX, OBJETS, SURPRISES, MENTIONS, DATES, COULEURS, SAC, PIQUANT, PRIX, OR, VENT, DUREES, GAINS, creer, classement, rang });
})();
if (typeof module !== 'undefined') module.exports = Moteur;
