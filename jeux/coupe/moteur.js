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
  const PRIX = 20, DEPART = 10, GAINS = [8, 5, 3, 1], OR = 3, VENT = 3, GOUTER = 5, GUIDE = 3, SAC_MAX = 3, DE = 10, VOL_ETOILE = 35, DUEL = 5, TRAIN = 5, GLORIA = 8;
  const DUREES = { 3: 'Essai, 3 tours', 6: 'Courte, 6 tours', 10: 'Normale, 10 tours', 15: 'Longue, 15 tours' };

  /* ---------- Plateau : seize salles que l'on traverse, reliées par des portes ---------- */
  // Chaque salle occupe 5 cases sur 4. Le chemin passe par son centre : c'est la case de la salle (type « porte »).
  const LIGNES = 16, COLS = 20, CASES = [], INDEX = {}, DIR = [[-1, 0], [0, 1], [1, 0], [0, -1]]; // haut, droite, bas, gauche
  const PLACES = Array.from({ length: 16 }, (_, k) => ({ a: k >> 2, b: k % 4, r: (k >> 2) * 4 + 2, c: (k % 4) * 5 + 2 }));
  const MURS = ['1-2', '4-8', '9-10', '7-11']; // passages fermés, pour créer des boucles
  const LIENS = PLACES.flatMap((p, k) => [[p.b < 3 ? k + 1 : -1, 0], [p.a < 3 ? k + 4 : -1, 1]]).map(([y], i) => [i >> 1, y]).filter(([x, y]) => y >= 0 && !MURS.includes(x + '-' + y));
  const caseEn = (r, c) => { const k = r + ',' + c; if (INDEX[k] == null) { INDEX[k] = CASES.length; CASES.push({ r, c, type: 'or' }); } return INDEX[k]; };
  LIENS.forEach(([x, y]) => { const A = PLACES[x], B = PLACES[y]; for (let r = A.r, c = A.c; ; r += Math.sign(B.r - r), c += Math.sign(B.c - c)) { caseEn(r, c); if (r === B.r && c === B.c) break; } });
  const VOISIN = CASES.map(({ r, c }) => DIR.map(([a, b]) => INDEX[(r + a) + ',' + (c + b)] ?? -1));
  PLACES.forEach((p, k) => { p.centre = INDEX[p.r + ',' + p.c]; p.portes = [p.centre]; CASES[p.centre].type = 'porte'; CASES[p.centre].place = k; });
  { let n = 0; CASES.forEach(k => { if (k.type === 'porte') return; n++; k.type = n % 5 === 3 ? 'surprise' : n % 6 === 1 ? 'vent' : 'or'; }); }
  const DEBUT = PLACES[13].centre; // le hall d'entrée, au sud
  const DIST = CASES.map((_, a) => { const d = Array(CASES.length).fill(99), f = [a]; d[a] = 0; while (f.length) { const x = f.shift(); for (const y of VOISIN[x]) if (y >= 0 && d[y] === 99) { d[y] = d[x] + 1; f.push(y); } } return d; });

  const COURS_TXT = 'Salle de cours. Traverse-la, et tout le monde peut s’y retrouver à la cloche. Arrête-toi au centre : +3 Batzen.';
  const SALLES = {
    sorti: { nom: 'Sortilèges', txt: COURS_TXT, jeux: ['plumes', 'code'] }, potions: { nom: 'Potions', txt: COURS_TXT, jeux: ['dose'] }, hist: { nom: 'Histoire de la magie', txt: COURS_TXT, jeux: ['frise', 'proche'] }, vol: { nom: 'Vol sur balai', txt: COURS_TXT, jeux: ['balai'] },
    hall: { nom: 'Hall du concierge', txt: 'Boutique ouverte au passage. Herr Furrer revend les objets confisqués.', vend: ['chamois', 'ricola', 'gloria', 'fondue', 'brume'] }, cour: { nom: 'Cour enneigée', txt: 'Arrête-toi : tu provoques une maison en duel de boules de neige.' }, trophees: { nom: 'Salle des trophées', txt: 'Arrête-toi : 4 Batzen, et 3 de plus par étoile de retard sur la première maison.' }, infirmerie: { nom: 'Infirmerie', txt: 'Arrête-toi : plus de fondue, et une Ricola offerte.' }, observatoire: { nom: 'Observatoire', txt: 'Arrête-toi : l’étoile file se cacher ailleurs.' },
    salle: { nom: 'Grande salle', txt: 'Arrête-toi pour le goûter : +5 Batzen.' }, biblio: { nom: 'Bibliothèque', txt: 'Arrête-toi : un objet gratuit, au hasard.' },
    toilettes: { nom: 'Toilettes hantées', txt: 'Arrête-toi : le fantôme vole des Batzen pour toi, ou une étoile si tu le paies.' }, cuisine: { nom: 'Cuisines', txt: 'Les Batzen perdus dans les courants d’air tombent dans la marmite. Arrête-toi : elle est à toi.' }, gare: { nom: 'Gare du château', txt: 'Arrête-toi : pour 5 Batzen, le train te dépose devant la salle de ton choix.' },
    epicerie: { nom: 'Épicerie magique', txt: 'Boutique ouverte au passage. Des objets pour aller plus vite.', vend: ['rivella', 'chamois', 'ricola', 'passe', 'cor'] }, gobelins: { nom: 'Comptoir des gobelins', txt: 'Boutique ouverte au passage. Des objets pour embêter les autres.', vend: ['gloria', 'fondue', 'huissier', 'brume', 'cloche'] }
  };
  const JEUX = {
    plumes: { nom: 'Les sept plumes', cours: 'sorti', prof: 'ammann', qui: 'Tous ensemble', dit: '« Le vacarme a mélangé mes plumes. Levez-les de la plus légère à la plus lourde. En silence. »', regles: ['Chaque maison voit ses plumes sur son téléphone, numérotées de 1 à 50.', 'Sans vous parler, levez-les de la plus petite à la plus grande.', 'Une plume levée trop tôt éteint une bougie. Moins vous en perdez, plus tout le monde gagne.'] },
    code: { nom: 'Le code des plumes', cours: 'sorti', prof: 'ammann', qui: 'Chacun pour soi', dit: '« Fridolin a claqué mon écrin, et j’ai perdu le code. Quatre plumes, quatre couleurs. Trouvez-le. »', regles: ['Trouvez les quatre plumes de l’écrin, toutes de couleur différente.', 'Point plein : bonne couleur, bonne place. Point vide : bonne couleur, mauvaise place.', 'Huit essais. La première maison qui ouvre l’écrin gagne.'] },
    dose: { nom: 'La dose et le poison', cours: 'potions', prof: 'dufaux', qui: 'Chacun pour soi', dit: '« Vingt et une gouttes, pas une de plus. À vingt-deux, c’est du poison, et je nettoie le plafond. »', regles: ['C’est un vingt-et-un : piochez des cartes pour approcher 21 sans dépasser.', 'Une figure vaut 10, un as vaut 11 ou 1. Au-delà de 21, le chaudron explose : zéro.', 'Trois potions s’additionnent. 21 pile rapporte 5 points de plus. Un seul antidote par maison retire la dernière carte.'] },
    balai: { nom: 'Le frein de la dernière chance', cours: 'vol', prof: 'imboden', qui: 'Chacun pour soi', dit: '« Foncez vers la falaise, et freinez au dernier moment. Après le bord, ce n’est plus du vol, c’est de la chute. »', regles: ['Gardez le doigt appuyé : le balai accélère vers la falaise.', 'Lâchez pour freiner. Le plus près du bord marque le plus.', 'Trois vols : piste claire, brouillard, puis verglas. Après le bord : zéro.'] },
    proche: { nom: 'Au plus proche', cours: 'hist', prof: 'meylan', qui: 'Chacun pour soi', dit: '« Je ne vous demande pas de savoir. Je vous demande de vous tromper avec élégance. »', regles: ['La réponse est toujours un nombre. Tapez votre estimation.', 'La maison la plus proche marque 3 points, puis 2, puis 1.', 'Le nombre exact rapporte 2 points de plus. Cinq questions.'] },
    frise: { nom: 'La frise de Meylan', cours: 'hist', prof: 'meylan', qui: 'Chacun pour soi', dit: '« Le château a bougé, et ma frise est tombée. Les dates, je les ai toutes. L’ordre, c’est votre affaire. »', regles: ['Un événement apparaît sans sa date.', 'Placez-le au bon endroit de la frise.', 'Bonne place : 2 points. Et 1 de plus pour la première bonne réponse.'] }
  };
  // prix en Batzen ; w : chance de le trouver gratuitement (0 : seulement en boutique) ; cible : il faut choisir une maison
  const OBJETS = {
    rivella: { nom: 'Rivella pétillante', eff: 'Avance de 5 cases de plus.', prix: 4, w: 5 },
    chamois: { nom: 'Élan du chamois', eff: 'Lance deux dés au lieu d’un.', prix: 6, w: 5 },
    ricola: { nom: 'Ricola de protection', eff: 'Bloque tout seul le prochain mauvais tour.', prix: 5, w: 4, garde: true },
    passe: { nom: 'Passe-partout', eff: 'Choisis ton nombre de pas, de 1 à 10.', prix: 10, w: 2 },
    cor: { nom: 'Cor des Alpes', eff: 'T’envole droit sur l’étoile. Garde de quoi la payer.', prix: 18, w: 0 },
    gloria: { nom: 'Gloria, plante vorace', eff: 'Pose-la sur ta case. La prochaine maison qui passe te donne 8 Batzen.', prix: 5, w: 4 },
    fondue: { nom: 'Fondue collante', eff: 'Une maison ne fera que 1 à 4 au prochain dé.', prix: 5, w: 4, cible: 'Engluer qui ?' },
    huissier: { nom: 'Huissier gobelin', eff: 'Prend un objet au hasard à une maison.', prix: 6, w: 2, cible: 'Prendre un objet à qui ?' },
    brume: { nom: 'Brume des couloirs', eff: 'Échange ta place avec une autre maison, puis lance le dé.', prix: 9, w: 2, cible: 'Prendre la place de qui ?' },
    cloche: { nom: 'Clochette du fantôme', eff: 'Appelle le fantôme : il vole des Batzen, ou une étoile si tu paies.', prix: 12, w: 0, cible: 'Voler quoi, et à qui ?' }
  };
  // Un événement par tour, dès le deuxième : il vaut jusqu'à la prochaine cloche
  const NUITS = {
    soldes: { qui: 'gobelins0', nom: 'Soldes de minuit', txt: 'Tout est à moitié prix dans les boutiques.' },
    pluie: { qui: 'furrer2', nom: 'Pluie de Batzen', txt: 'Les cases dorées rapportent le double.' },
    timide: { qui: 'fridolin0', nom: 'Étoile timide', txt: 'L’étoile ne coûte que 15 Batzen.' },
    tempete: { qui: 'furrer3', nom: 'Tempête dans les couloirs', txt: 'Les courants d’air coûtent le double.' },
    coup: { qui: 'grison2', nom: 'Un coup de pouce', txt: 'La maison dernière au classement reçoit un objet.' },
    ulrich: { qui: 'ulrich0', nom: 'Le fantôme brade', txt: 'Voler une étoile ne coûte que 25 Batzen.' }
  };
  const SURPRISES = {
    chateau: { nom: 'Le château bouge', txt: 'Deux salles échangent leur place.' },
    foehn: { nom: 'Coup de fœhn', txt: 'Le vent du sud échange deux élèves.' },
    yodel: { nom: 'Concours de yodel', txt: 'Premier prix ! Six Batzen.' },
    amende: { nom: 'La ronde du concierge', txt: '« Et ton billet de sortie ? » Quatre Batzen d’amende, pour la marmite.' },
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
  // Jeu de 52 cartes : chaque couleur est un ingrédient. Carte = couleur * 13 + rang (0 = as, 10 à 12 = valet, dame, roi)
  const ENSEIGNES = [{ s: '♥', nom: 'Rose des Alpes', col: '#c22f3a' }, { s: '♦', nom: 'Cristal de sel', col: '#c22f3a' }, { s: '♣', nom: 'Trèfle de glacier', col: '#1c2a4a' }, { s: '♠', nom: 'Épine noire', col: '#1c2a4a' }], RANGS = ['As', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'V', 'D', 'R'];
  const total21 = l => { let s = 0, a = 0; l.forEach(c => { const n = c % 13 + 1; if (n === 1) a++; s += n === 1 ? 11 : Math.min(10, n); }); while (s > 21 && a) { s -= 10; a--; } return s; };
  // Questions chiffrées : réponse, unité
  const NOMBRES = [
    ['Quelle est l’altitude du Cervin ?', 4478, 'mètres'], ['Quelle est l’altitude de la pointe Dufour, le plus haut sommet de Suisse ?', 4634, 'mètres'], ['Quelle est la longueur du tunnel de base du Gothard ?', 57, 'kilomètres'], ['À quelle altitude se trouve la gare du Jungfraujoch ?', 3454, 'mètres'],
    ['Combien de marches compte l’escalier qui longe le funiculaire du Niesen ?', 11674, 'marches'], ['Quelle est la profondeur maximale du lac Léman ?', 310, 'mètres'], ['À quelle hauteur monte le Jet d’eau de Genève ?', 140, 'mètres'], ['Quelle est la hauteur du barrage de la Grande-Dixence ?', 285, 'mètres'],
    ['Quelle est la hauteur du viaduc de Landwasser ?', 65, 'mètres'], ['Combien de ponts franchit le Glacier Express ?', 291, 'ponts'], ['Combien de tunnels traverse le Glacier Express ?', 91, 'tunnels'], ['Quelle est la superficie de la Suisse ?', 41285, 'km²'],
    ['Combien de cartes y a-t-il dans un jeu de jass ?', 36, 'cartes'], ['Combien de dents a une vache adulte ?', 32, 'dents'], ['Combien de touches a un piano ?', 88, 'touches'],
    ['Combien de cordes a une grande harpe de concert ?', 47, 'cordes'], ['Quelle est la hauteur de la tour Eiffel, antennes comprises ?', 330, 'mètres'], ['Quelle est l’altitude de l’Everest ?', 8849, 'mètres'], ['Combien de vertèbres a une girafe dans le cou ?', 7, 'vertèbres']
  ];
  // Vols : secondes pour atteindre le bord, allure, glissade après le lâcher, part de la piste visible
  const VOLS = [{ nom: 'Piste claire', T: 3.4, p: 1.8, g: 0, vu: 1 }, { nom: 'Brouillard', T: 4, p: 1.8, g: 0, vu: .45 }, { nom: 'Verglas', T: 3.6, p: 1.6, g: .16, vu: 1 }];
  // Position d'arrivée, de 0 à 100 (le bord). Au-delà, c'est la chute.
  const arret = (v, s) => { const x = 100 * (s / v.T) ** v.p, w = 100 * v.p / v.T * (s / v.T) ** (v.p - 1); return x + v.g * w; };

  /* ---------- Outils ---------- */
  const temps = (S, ms) => { S.tid++; S.ms = ms; };
  const salleDe = (S, c) => CASES[c].type === 'porte' ? S.salles[CASES[c].place] : null;
  const prixEtoile = S => S.nuit === 'timide' ? 15 : PRIX, prixVol = S => S.nuit === 'ulrich' ? 25 : VOL_ETOILE, prixObjet = (S, o) => S.nuit === 'soldes' ? Math.ceil(OBJETS[o].prix / 2) : OBJETS[o].prix;
  const objetGratuit = () => { const l = Object.keys(OBJETS).flatMap(k => Array(OBJETS[k].w).fill(k)); return pris(l); };
  const donner = (S, p, o) => { const J = S.j[p]; if (J.objets.length >= SAC_MAX) return payer(S, p, 5, 'sac'); J.objets.push(o); S.ev.push({ t: 'objet', p, o }); };
  // Une Ricola dans le sac bloque un mauvais tour, puis disparaît
  const bloque = (S, q, o) => { const i = S.j[q].objets.indexOf('ricola'); if (i < 0) return false; S.j[q].objets.splice(i, 1); S.ev.push({ t: 'bloque', p: q, o }); return true; };
  const marmite = (S, v) => { S.pot += v; if (v) S.ev.push({ t: 'pot', n: S.pot }); };
  const payer = (S, p, n, motif) => { const J = S.j[p], v = Math.max(-J.or, n); J.or += v; if (v < 0) J.st.perdus -= v; if (v) S.ev.push({ t: 'or', p, n: v, motif }); return v; };
  const classement = S => S.j.map((_, p) => p).sort((a, b) => S.j[b].et - S.j[a].et || S.j[b].or - S.j[a].or || a - b);
  const rang = (S, p) => 1 + S.j.filter(q => q.et > S.j[p].et || (q.et === S.j[p].et && q.or > S.j[p].or)).length;
  // Des valeurs aux rangs, avec égalités : [9, 5, 9, 1] donne [0, 2, 0, 3]
  const rangs = l => l.map(x => l.filter(y => y > x).length);
  // Des sacs surprise flottent dans les couloirs : un objet pour qui passe dessus. Ils reviennent à chaque tour.
  const NSACS = 6;
  function semer(S) { const l = melange(CASES.map((_, c) => c).filter(c => CASES[c].type !== 'porte' && !S.capsules.includes(c) && !S.j.some(j => j.pos === c))), n = NSACS - S.capsules.length; if (n > 0) { S.capsules.push(...l.slice(0, n)); S.ev.push({ t: 'sacs', l: [...S.capsules] }); } }
  function placerEtoile(S) {
    const libre = CASES.map((_, c) => c).filter(c => CASES[c].type !== 'porte' && c !== S.etoile), pres = c => Math.min(...S.j.map(j => DIST[c][j.pos]));
    const bien = libre.filter(c => pres(c) >= 5 && pres(c) <= 10), l = bien.length ? bien : libre.filter(c => pres(c) >= 3); S.etoile = pris(l.length ? l : libre); S.ev.push({ t: 'etoilePlace', c: S.etoile });
  }

  function creer(joueurs, opt = {}) {
    const S = { v: 3, mini: !!opt.mini, urne: [], n: joueurs.length, tour: 0, tours: DUREES[opt.tours] ? +opt.tours : 6, phase: 'tour', p: 0, ordre: [], rangTour: 0, tid: 0, ms: 0, ev: [], etoile: -1, reste: 0, arrives: [], vus: {}, dernier: '', nuit: '', pot: 5, pieges: [], capsules: [], jeu: null, prets: [], options: [],
      salles: ['sorti', 'epicerie', 'gare', 'observatoire', 'biblio', 'salle', 'cour', 'potions', 'toilettes', 'hist', 'cuisine', 'gobelins', 'infirmerie', 'hall', 'vol', 'trophees'],
      j: joueurs.map(j => ({ maison: j.maison, nom: j.nom, perso: j.perso, bot: !!j.bot, cid: j.cid || '', or: DEPART, et: 0, pos: DEBUT, dos: -1, objets: [], colle: false, elan: 0, st: { cours: 0, pas: 0, surprises: 0, perdus: 0, gagnes: 0 } })) };
    S.debut = de(S.n); if (S.mini) { S.j.forEach(j => { j.or = 0; }); programme(S); return S; } placerEtoile(S); manche(S); return S;
  }
  // Mini-jeux seuls : on choisit un jeu après l'autre
  function programme(S) { S.phase = 'programme'; S.jeu = null; S.ev.push({ t: 'programme' }); temps(S, 0); }
  function manche(S) {
    S.tour++; S.arrives = []; S.jeu = null; S.rangTour = 0; S.ordre = S.j.map((_, i) => (S.debut + S.tour - 1 + i) % S.n);
    S.nuit = ''; S.ev.push({ t: 'manche', n: S.tour, dernier: S.tour === S.tours });
    if (S.tour > 1) { if (!S.nuits?.length) S.nuits = melange(Object.keys(NUITS)); S.nuit = S.nuits.pop(); S.ev.push({ t: 'nuit', k: S.nuit }); if (S.nuit === 'coup') donner(S, classement(S)[S.n - 1], objetGratuit()); }
    semer(S); debutTour(S);
  }
  function debutTour(S) { S.p = S.ordre[S.rangTour]; S.phase = 'tour'; S.reste = 0; S.joue = false; S.bonus = 0; S.double = false; S.options = []; temps(S, 0); S.ev.push({ t: 'tour', p: S.p }); }
  function finTour(S) { S.rangTour++; if (S.rangTour < S.n) debutTour(S); else cloche(S); }

  /* ---------- Déplacement ---------- */
  function lancer(S, des, choisi) { const plus = S.bonus || 0; S.bonus = 0; S.reste = des.reduce((a, b) => a + b, 0) + plus; S.ev.push({ t: 'de', p: S.p, des, plus, choisi: !!choisi, total: S.reste }); avancer(S); }
  const vers = (c, k, S) => Math.min(...PLACES[S.salles.indexOf(k)].portes.map(x => DIST[c][x])) + 1;
  function avancer(S) {
    const J = S.j[S.p];
    while (S.reste > 0) {
      const l = VOISIN[J.pos].map((c, d) => ({ c, d })).filter(o => o.c >= 0 && o.c !== J.dos);
      if (l.length > 1) { S.phase = 'choix'; S.options = l.map(o => ({ ...o, etoile: DIST[o.c][S.etoile], epicerie: vers(o.c, 'epicerie', S), gobelins: vers(o.c, 'gobelins', S), hall: vers(o.c, 'hall', S) })); temps(S, 0); return; }
      if (pas(S, l[0].c)) return;
    }
    arriver(S);
  }
  // Un pas. Rend true si une décision interrompt le déplacement.
  function pas(S, c) {
    const J = S.j[S.p]; J.dos = J.pos; J.pos = c; S.reste--; J.st.pas++; S.ev.push({ t: 'pas', p: S.p, c, reste: S.reste });
    const u = S.capsules.indexOf(c); if (u >= 0 && J.objets.length < SAC_MAX) { S.capsules.splice(u, 1); S.ev.push({ t: 'ramasse', p: S.p, c }); donner(S, S.p, objetGratuit()); }
    const k = S.pieges.findIndex(x => x.c === c && x.p !== S.p);
    if (k >= 0) { const q = S.pieges.splice(k, 1)[0].p; S.ev.push({ t: 'croque', p: S.p, q, c }); if (!bloque(S, S.p, 'gloria')) { const v = -payer(S, S.p, -GLORIA, 'gloria'); if (v) payer(S, q, v, 'gloria'); } }
    if (c === S.etoile) { if (J.or >= prixEtoile(S)) { S.phase = 'etoile'; temps(S, 0); return true; } S.ev.push({ t: 'tropCher', p: S.p, manque: prixEtoile(S) - J.or }); }
    // Passer devant une salle de cours suffit pour y inscrire tout le monde
    const s = salleDe(S, c); if (SALLES[s]?.jeux && !S.arrives.some(a => a.salle === s)) { S.arrives.push({ p: S.p, salle: s }); S.ev.push({ t: 'inscrit', p: S.p, salle: s }); }
    return boutique(S);
  }
  // Les boutiques ouvrent au passage, sans s'arrêter dessus
  function boutique(S) {
    const J = S.j[S.p], s = salleDe(S, J.pos), l = SALLES[s]?.vend; if (!l) return false;
    if (J.objets.length >= SAC_MAX || J.or < Math.min(...l.map(o => prixObjet(S, o)))) { S.ev.push({ t: 'vitrine', p: S.p, salle: s, plein: J.objets.length >= SAC_MAX }); return false; }
    S.phase = 'boutique'; S.salle = s; S.options = l.map(o => ({ o, prix: prixObjet(S, o) })); S.ev.push({ t: 'boutique', p: S.p, salle: s }); temps(S, 0); return true;
  }
  function arriver(S) {
    const p = S.p, J = S.j[p], k = CASES[J.pos]; S.phase = 'tour'; S.options = [];
    const l = S.j.map((_, i) => i).filter(i => i !== p && S.j[i].pos === J.pos); if (l.length) duel(S, p, pris(l));
    if (k.type === 'or') payer(S, p, OR * (S.nuit === 'pluie' ? 2 : 1), 'case');
    if (k.type === 'vent') { S.ev.push({ t: 'vent', p }); marmite(S, -payer(S, p, -VENT * (S.nuit === 'tempete' ? 2 : 1), 'case')); }
    if (k.type === 'surprise') surprise(S, p);
    if (k.type !== 'porte' || !entrer(S, p, salleDe(S, J.pos))) finTour(S);
  }
  // Rend true si la salle attend une décision
  function entrer(S, p, salle, train) {
    S.ev.push({ t: 'salle', p, salle, pot: S.pot });
    if (SALLES[salle].jeux) { if (!S.arrives.some(a => a.salle === salle)) S.arrives.push({ p, salle }); payer(S, p, GUIDE, 'guide'); }
    if (salle === 'salle') payer(S, p, GOUTER, 'gouter');
    if (salle === 'biblio') donner(S, p, objetGratuit());
    if (salle === 'cuisine') { const v = S.pot; S.pot = 0; payer(S, p, v, 'pot'); marmite(S, 5); }
    if (salle === 'trophees') payer(S, p, 4 + 3 * (Math.max(...S.j.map(j => j.et)) - S.j[p].et), 'trophees');
    if (salle === 'infirmerie') { S.j[p].colle = false; donner(S, p, 'ricola'); }
    if (salle === 'observatoire') placerEtoile(S);
    if (salle === 'cour') { S.phase = 'cible'; S.motif = 'neige'; S.puis = ''; S.options = S.j.map((_, i) => i).filter(i => i !== p); temps(S, 0); return true; }
    if (salle === 'toilettes' && fantome(S, p)) return true;
    if (salle === 'gare' && !train && S.j[p].or >= TRAIN) { S.phase = 'gare'; S.options = S.salles.filter(s => s !== 'gare'); temps(S, 0); return true; }
    return false;
  }
  function fantome(S, p, puis = '') { const l = S.j.map((_, i) => i).filter(i => i !== p && (S.j[i].or || S.j[i].et)); if (!l.length) return false; S.phase = 'cible'; S.motif = 'fantome'; S.puis = puis; S.options = l; temps(S, 0); return true; }
  // Deux maisons sur la même case : un dé chacune, la plus haute prend 5 Batzen
  function duel(S, p, q) { let a, b; do { a = 1 + de(DE); b = 1 + de(DE); } while (a === b); const g = a > b ? p : q, x = a > b ? q : p; S.ev.push({ t: 'duel', p, q, a, b, g }); const v = -payer(S, x, -DUEL, 'duel'); if (v) payer(S, g, v, 'duel'); }
  function surprise(S, p) {
    const J = S.j[p]; J.st.surprises++; if (!S.sac?.length) S.sac = melange(Object.keys(SURPRISES)); const s = S.sac.pop(), e = { t: 'surprise', p, s }; S.ev.push(e);
    if (s === 'chateau') { const [a, b] = melange(PLACES.map((_, i) => i)); [S.salles[a], S.salles[b]] = [S.salles[b], S.salles[a]]; S.ev.push({ t: 'salles', a, b, salles: [...S.salles] }); }
    if (s === 'foehn') echanger(S, p, pris(S.j.map((_, i) => i).filter(i => i !== p)));
    if (s === 'yodel') payer(S, p, 6, 'surprise');
    if (s === 'amende') marmite(S, -payer(S, p, -4, 'surprise'));
    if (s === 'anniversaire') S.j.forEach((_, i) => { if (i !== p) { const v = -payer(S, i, -2, 'surprise'); if (v) payer(S, p, v, 'surprise'); } });
    if (s === 'bourse') { const m = Math.min(...S.j.map(j => j.or)); S.j.forEach((j, i) => { if (j.or === m) payer(S, i, 8, 'surprise'); }); }
    if (s === 'filante') placerEtoile(S);
    if (s === 'passage') { const l = CASES.map((_, c) => c).filter(c => DIST[c][S.etoile] === 2); J.pos = pris(l); J.dos = -1; S.ev.push({ t: 'vole', l: [{ p, c: J.pos }] }); }
  }
  function echanger(S, a, b) { const A = S.j[a], B = S.j[b]; [A.pos, B.pos] = [B.pos, A.pos]; A.dos = B.dos = -1; S.ev.push({ t: 'vole', l: [{ p: a, c: A.pos }, { p: b, c: B.pos }] }); }

  /* ---------- Cours ---------- */
  // Sans remise : un mini-jeu ne revient que lorsque tous les autres sont passés
  const urne = S => { if (!S.urne.length) S.urne = Object.keys(JEUX); return S.urne; };
  function cloche(S) {
    const u = urne(S), l = [...new Set(S.arrives.map(a => a.salle))].filter(s => SALLES[s].jeux.some(k => u.includes(k))); S.ev.push({ t: 'cloche' });
    if (l.length > 1) { S.phase = 'classe'; S.p = classement(S)[S.n - 1]; S.options = l; temps(S, 0); return; }
    ouvrirCours(S, l[0] || null, l.length ? S.arrives.find(a => a.salle === l[0]).p : -1);
  }
  function ouvrirCours(S, salle, par, voulu) {
    const u = urne(S), l = u.filter(k => !salle || SALLES[salle].jeux.includes(k)), c = l.length > 1 ? l.filter(k => k !== S.dernier) : l, cle = voulu || pris(c); S.urne = u.filter(k => k !== cle);
    S.vus[cle] = (S.vus[cle] || 0) + 1; S.dernier = cle; S.phase = 'regle'; S.jeu = { cle }; S.options = []; S.prets = S.j.map(() => false); temps(S, S.vus[cle] > 1 ? 45000 : 150000); S.ev.push({ t: 'cours', cle, par, horaire: !salle && !voulu });
  }
  function bilan(S, rg, gains) {
    S.jeu.rangs = rg; S.jeu.gains = gains || rg.map(r => GAINS[r]); S.jeu.gains.forEach((g, p) => { S.j[p].or += g; S.j[p].st.cours += g; if (!rg[p] && !gains) S.j[p].st.gagnes++; });
    S.phase = 'bilan'; S.prets = S.j.map(() => false); temps(S, 15000); S.ev.push({ t: 'bilan' });
  }
  function apresBilan(S) {
    if (S.mini) return programme(S); if (S.tour < S.tours) return manche(S);
    S.jeu = null; const l = melange(Object.keys(MENTIONS)).filter(k => Math.max(...S.j.map(MENTIONS[k].v)) > 0).slice(0, 2);
    l.forEach(k => { const v = S.j.map(MENTIONS[k].v), m = Math.max(...v), q = v.flatMap((x, i) => x === m ? [i] : []); q.forEach(i => { S.j[i].et++; }); S.ev.push({ t: 'mention', k, q, v: m }); });
    S.phase = 'fin'; S.podium = classement(S); temps(S, 0); S.ev.push({ t: 'fin', podium: S.podium });
  }

  const JEU = {
    /* Les sept plumes : coopératif, en temps réel */
    plumes: {
      debut(S) { Object.assign(S.jeu, { manche: 0, manches: 2, vies: 3, pile: [], main: [], n: [], chute: null }); JEU.plumes.manche(S); },
      manche(S) { const G = S.jeu; G.main_ = S.j.map(() => 0); G.bat = S.j.some(j => j.bot); const p = melange(Array.from({ length: 50 }, (_, i) => i + 1)); G.manche++; G.pile = []; G.chute = null; G.main = S.j.map(() => p.splice(0, G.manche).sort((a, b) => a - b)); G.n = G.main.map(m => m.length); G.sous = 'pause'; temps(S, 6000); S.ev.push({ t: 'j', k: 'manche' }); },
      temps(S) {
        const G = S.jeu; if (G.sous === 'pause') { G.sous = 'vif'; G.main_ = S.j.map(() => 0); G.chute = null; temps(S, 45000); S.ev.push({ t: 'j', k: 'go' }); return; }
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
          if (G.main[p][0] !== c || G.sous !== 'vif') continue; G.main[p].shift(); G.main_ = S.j.map(() => 0); G.pile.push({ c, p }); S.ev.push({ t: 'j', k: 'leve', p, c }); const t = []; G.main.forEach((m, q) => { while (m.length && m[0] < c) t.push({ c: m.shift(), p: q }); }); G.n = G.main.map(m => m.length);
          if (t.length) { JEU.plumes.faute(S, t.sort((a, b) => a.c - b.c), p); return true; }
        }
        if (!G.main.flat().length) { G.sous = 'reussi'; temps(S, 3500); S.ev.push({ t: 'j', k: 'reussi' }); } else temps(S, 45000); return true;
      },
      // La main sur la plume : l'ordinateur prévient en deux signes : 1 = hésite, 2 = va lever (même langage que le jeu séparé, jeux/sept-plumes)
      A: { lever: (S, p) => JEU.plumes.lever(S, [p]), main(S, p) { const G = S.jeu; if (G.sous !== 'vif' || !G.main[p].length || G.main_[p] > 1) return false; G.main_[p]++; S.ev.push({ t: 'j', k: 'main', p }); return true; } },
      vue(G, p) { G.main = G.main?.map((m, q) => q === p ? m : []); },
      bot(S, p) {
        const G = S.jeu, m = G.main[p]; if (G.sous !== 'vif' || !m.length) return null; const haut = G.pile.at(-1)?.c || 0;
        // Un numéro par battement (850 ms), avec un peu d'hésitation. Deux signes avant de jouer : 5 s, puis 1,8 s.
        const k = `${G.manche}/${G.pile.length}/${G.vies}/${G.main_[p]}`; if (G.main_[p] === 2) return { cle: 'pl' + k, f: () => ({ a: 'lever', ms: 1700 + M.alea() * 400 }) };
        const seul = G.n.every((x, q) => q === p || !x); if (G.main_[p] === 1) return { cle: 'pl' + k, f: () => ({ a: 'main', ms: seul ? 300 : 3000 + M.alea() * 400 }) };
        return { cle: 'pl' + k, f: () => ({ a: 'main', ms: seul ? 200 : Math.max(200, (m[0] - haut) * 850 - 5000 + (M.alea() - .5) * 600) }) };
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

    /* La dose et le poison : un vingt-et-un */
    dose: {
      debut(S) { Object.assign(S.jeu, { manche: 0, manches: 3, total: S.j.map(() => 0), antidote: S.j.map(() => true) }); JEU.dose.manche(S); },
      manche(S) { const G = S.jeu; G.manche++; G.sous = 'vif'; G.sabot = melange(Array.from({ length: 52 }, (_, i) => i)); G.ch = S.j.map(() => { const tire = [G.sabot.pop(), G.sabot.pop()]; return { tire, q: total21(tire), etat: total21(tire) === 21 ? 'pile' : 'va' }; }); temps(S, 45000); S.ev.push({ t: 'j', k: 'manche' }); JEU.dose.suite(S); },
      gain: c => c.etat === 'boum' ? 0 : c.q + (c.q === 21 ? 5 : 0),
      suite(S) { const G = S.jeu; if (G.ch.some(c => ['va', 'trop'].includes(c.etat))) return; G.sous = 'pause'; G.ch.forEach((c, p) => { G.total[p] += JEU.dose.gain(c); }); temps(S, 6000); S.ev.push({ t: 'j', k: 'potions' }); },
      A: {
        piocher(S, p, n) { const G = S.jeu, c = G.ch[p]; if ((Number.isInteger(n) && n !== c.tire.length) || G.sous !== 'vif' || c.etat !== 'va') return false; c.tire.push(G.sabot.pop()); c.q = total21(c.tire); c.etat = c.q > 21 ? (G.antidote[p] ? 'trop' : 'boum') : c.q === 21 ? 'pile' : 'va'; S.ev.push({ t: 'j', k: c.etat === 'boum' ? 'boum' : c.etat === 'trop' ? 'faute' : c.etat === 'pile' ? 'reussi' : 'pioche', p }); JEU.dose.suite(S); return true; },
        antidote(S, p) { const G = S.jeu, c = G.ch[p]; if (G.sous !== 'vif' || c.etat !== 'trop' || !G.antidote[p]) return false; G.antidote[p] = false; G.sabot.unshift(c.tire.pop()); c.q = total21(c.tire); c.etat = 'stop'; S.ev.push({ t: 'j', k: 'stop', p }); JEU.dose.suite(S); return true; },
        stop(S, p) { const c = S.jeu.ch[p]; if (S.jeu.sous !== 'vif' || !['va', 'trop'].includes(c.etat)) return false; const b = c.etat === 'trop'; c.etat = b ? 'boum' : 'stop'; S.ev.push({ t: 'j', k: b ? 'boum' : 'stop', p }); JEU.dose.suite(S); return true; }
      },
      temps(S) { const G = S.jeu; if (G.sous === 'vif') { G.ch.forEach(c => { if (c.etat === 'va') c.etat = 'stop'; if (c.etat === 'trop') c.etat = 'boum'; }); return JEU.dose.suite(S); } if (G.manche < G.manches) return JEU.dose.manche(S); bilan(S, rangs(G.total)); },
      vue(G) { delete G.sabot; },
      bot(S, p) {
        const G = S.jeu, c = G.ch?.[p]; if (G.sous !== 'vif' || !['va', 'trop'].includes(c.etat)) return null;
        return { cle: `do${G.manche}/${c.tire.length}/${c.etat}`, f() { const ms = 1700 + M.alea() * 2000; if (c.etat === 'trop') return { a: G.manche === 3 || total21(c.tire.slice(0, -1)) >= 14 ? 'antidote' : 'stop', ms }; const seuil = (G.antidote[p] ? 17 : 16) + (M.alea() < .3 ? 1 : 0) - (M.alea() < .15 ? 2 : 0); return { a: c.q >= seuil ? 'stop' : 'piocher', arg: undefined, ms }; } };
      }
    },

    /* Le frein de la dernière chance : lâcher juste avant la falaise */
    balai: {
      debut(S) { Object.assign(S.jeu, { manche: 0, manches: VOLS.length, total: S.j.map(() => 0) }); JEU.balai.manche(S); },
      manche(S) { const G = S.jeu; G.manche++; G.t = S.j.map(() => null); G.x = null; G.sous = 'vif'; temps(S, 30000); S.ev.push({ t: 'j', k: 'manche' }); },
      A: { vole(S, p, s) { const G = S.jeu; if (G.sous !== 'vif' || G.t[p] !== null || !Number.isFinite(s) || s < 0) return false; G.t[p] = Math.round(Math.min(s, 9) * 1000) / 1000; S.ev.push({ t: 'j', k: 'rep', p }); if (G.t.every(x => x !== null)) JEU.balai.montre(S); return true; } },
      montre(S) { const G = S.jeu, v = VOLS[G.manche - 1]; G.t = G.t.map(x => x ?? 0); G.x = G.t.map(s => Math.round(Math.min(120, arret(v, s)) * 10) / 10); G.pts = G.x.map(x => x > 100 ? 0 : Math.round(x)); G.pts.forEach((x, p) => { G.total[p] += x; }); G.sous = 'montre'; temps(S, 9000); S.ev.push({ t: 'j', k: 'vols' }); },
      temps(S) { const G = S.jeu; if (G.sous === 'vif') return JEU.balai.montre(S); if (G.manche < G.manches) return JEU.balai.manche(S); bilan(S, rangs(G.total)); },
      vue(G, p) { if (G.sous === 'vif') G.t = G.t?.map((x, q) => q === p || x === null ? x : -1); },
      bot(S, p) { const G = S.jeu; if (G.sous !== 'vif' || G.t[p] !== null) return null; return { cle: 'ba' + G.manche, f() { const v = VOLS[G.manche - 1]; let s = v.T; while (arret(v, s) > 100) s -= .01; return { a: 'vole', arg: Math.max(.3, s - .08 + (M.alea() + M.alea() - 1.25) * (G.manche === 2 ? .75 : .5)), ms: 4500 + M.alea() * 4000 }; } }; }
    },

    /* Au plus proche : estimer un nombre */
    proche: {
      debut(S) { if ((S.nombres?.length || 0) < 5) S.nombres = melange(NOMBRES.map((_, i) => i)); Object.assign(S.jeu, { l: S.nombres.splice(0, 5), n: 0, max: 5, pts: S.j.map(() => 0) }); JEU.proche.carte(S); },
      carte(S) { const G = S.jeu; G.n++; G.q = G.l.shift(); G.question = [NOMBRES[G.q][0], NOMBRES[G.q][2]]; G.rep = S.j.map(() => null); G.juste = null; G.sous = 'vif'; temps(S, 35000); S.ev.push({ t: 'j', k: 'carte' }); },
      A: { estime(S, p, x) { const G = S.jeu; if (G.sous !== 'vif' || G.rep[p] !== null || !entier(x, 0, 999999)) return false; G.rep[p] = x; S.ev.push({ t: 'j', k: 'rep', p }); if (G.rep.every(y => y !== null)) JEU.proche.montre(S); return true; } },
      montre(S) { const G = S.jeu, v = NOMBRES[G.q][1], e = G.rep.map(x => x === null ? 1e9 : Math.abs(x - v)), rg = e.map(x => e.filter(y => y < x).length); G.juste = v; G.gagne = e.map((x, p) => x === 1e9 ? 0 : Math.max(0, 3 - rg[p]) + (x === 0 ? 2 : 0)); G.gagne.forEach((g, p) => { G.pts[p] += g; }); G.sous = 'montre'; temps(S, 8000); S.ev.push({ t: 'j', k: 'montre' }); },
      temps(S) { const G = S.jeu; if (G.sous === 'vif') return JEU.proche.montre(S); if (G.n < G.max) return JEU.proche.carte(S); bilan(S, rangs(G.pts)); },
      vue(G, p) { delete G.l; if (G.sous === 'vif') { delete G.q; G.rep = G.rep?.map((x, q) => q === p || x === null ? x : -1); } },
      bot(S, p) { const G = S.jeu; if (G.sous !== 'vif' || G.rep[p] !== null) return null; return { cle: 'pr' + G.n, f() { const v = NOMBRES[G.q][1], g = Math.sqrt(-2 * Math.log(1 - M.alea())) * Math.cos(6.283 * M.alea()), x = v * Math.exp(g * .35), a = x > 2000 ? 100 : x > 200 ? 10 : 1; return { a: 'estime', arg: Math.max(1, Math.min(999999, Math.round(x / a) * a)), ms: 6000 + M.alea() * 9000 }; } }; }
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
    lancer(S, p) { if (S.phase !== 'tour' || p !== S.p) return false; const J = S.j[p], n = J.colle ? 4 : DE, d = [1 + de(n)]; if (S.double) { d.push(1 + de(n)); S.double = false; } J.colle = false; lancer(S, d); return true; },
    objet(S, p, a) {
      const J = S.j[p], o = a?.o, i = J.objets.indexOf(o), X = Object.hasOwn(OBJETS, o) && OBJETS[o]; if (S.phase !== 'tour' || p !== S.p || i < 0 || S.joue || !X || M.empeche(S, p, o)) return false;
      if (o === 'passe' && !entier(a.n, 1, DE)) return false;
      J.objets.splice(i, 1); S.joue = true; S.ev.push({ t: 'utilise', p, o });
      if (o === 'passe') { J.colle = false; lancer(S, [a.n], true); return true; }
      if (o === 'cor') { J.pos = S.etoile; J.dos = -1; S.reste = 0; S.ev.push({ t: 'vole', l: [{ p, c: J.pos }] }); S.phase = 'etoile'; }
      if (o === 'rivella') S.bonus = 5;
      if (o === 'chamois') S.double = true;
      if (o === 'gloria') { S.pieges = S.pieges.filter(x => x.c !== J.pos); S.pieges.push({ c: J.pos, p }); S.ev.push({ t: 'plante', p, c: J.pos }); }
      if (o === 'cloche') return fantome(S, p, 'tour');
      if (X.cible) { S.phase = 'cible'; S.motif = o; S.options = S.j.map((_, q) => q).filter(q => q !== p && (o !== 'huissier' || S.j[q].objets.length)); }
      temps(S, 0); return true;
    },
    acheter(S, p, o) {
      if (S.phase !== 'boutique' || p !== S.p) return false; const J = S.j[p];
      if (o != null) { const x = S.options.find(x => x.o === o); if (!x || J.or < x.prix || J.objets.length >= SAC_MAX) return false; J.or -= x.prix; J.objets.push(o); S.ev.push({ t: 'achat', p, o, prix: x.prix }); }
      S.phase = 'tour'; S.options = []; avancer(S); return true;
    },
    gare(S, p, s) {
      if (S.phase !== 'gare' || p !== S.p) return false; S.phase = 'tour'; if (s == null) { S.options = []; finTour(S); return true; }
      if (!S.options.includes(s)) { S.phase = 'gare'; return false; } const J = S.j[p]; S.options = []; S.ev.push({ t: 'train', p, salle: s }); payer(S, p, -TRAIN, 'train'); J.pos = PLACES[S.salles.indexOf(s)].centre; J.dos = -1; S.ev.push({ t: 'vole', l: [{ p, c: J.pos }] });
      if (boutique(S)) return true; if (!entrer(S, p, s, true)) finTour(S); return true;
    },
    choix(S, p, c) { if (S.phase !== 'choix' || p !== S.p || !S.options.some(o => o.c === c)) return false; S.phase = 'tour'; S.options = []; if (!pas(S, c)) avancer(S); return true; },
    etoile(S, p, oui) { if (S.phase !== 'etoile' || p !== S.p) return false; S.phase = 'tour'; if (oui) { const J = S.j[p]; const prix = prixEtoile(S); if (J.or < prix) return false; J.or -= prix; J.et++; S.ev.push({ t: 'etoile', p, prix }); placerEtoile(S); } avancer(S); return true; },
    cible(S, p, a) {
      const q = Number.isInteger(a) ? a : a?.q, vol = a?.m === 'et', J = S.j[p]; if (S.phase !== 'cible' || p !== S.p || !S.options.includes(q)) return false; const o = S.motif, B = S.j[q];
      if (vol && (o !== 'fantome' || !B.et || J.or < prixVol(S))) return false; if (o === 'fantome' && !vol && !B.or) return false;
      S.phase = 'tour'; S.options = []; if (o === 'neige') { duel(S, p, q); finTour(S); return true; } const barre = bloque(S, q, o);
      if (!barre && o === 'brume') echanger(S, p, q);
      if (!barre && o === 'fondue') { B.colle = true; S.ev.push({ t: 'colle', p, q }); }
      if (!barre && o === 'huissier') { const x = B.objets.splice(de(B.objets.length), 1)[0]; S.ev.push({ t: 'saisie', p, q, o: x }); J.objets.push(x); }
      if (!barre && vol) { const n = prixVol(S); J.or -= n; B.et--; J.et++; S.ev.push({ t: 'volEtoile', p, q, n }); }
      if (!barre && o === 'fantome' && !vol) { const v = Math.min(B.or, 3 + de(DE)); S.ev.push({ t: 'fantome', p, q, n: v }); payer(S, q, -v, 'fantome'); payer(S, p, v, 'fantome'); }
      if (o === 'fantome' && !S.puis) finTour(S); else temps(S, 0); return true;
    },
    programme(S, p, cle) { if (S.phase !== 'programme' || !(cle === 'hasard' || Object.hasOwn(JEUX, cle))) return false; S.tour++; S.nJeux = (S.nJeux || 0) + 1; ouvrirCours(S, null, -1, cle === 'hasard' ? null : cle); return true; },
    finir(S) { if (S.phase !== 'programme' || !S.nJeux) return false; S.phase = 'fin'; S.podium = classement(S); temps(S, 0); S.ev.push({ t: 'fin', podium: S.podium }); return true; },
    classe(S, p, salle) { if (S.phase !== 'classe' || p !== S.p || !S.options.includes(salle)) return false; ouvrirCours(S, salle, p); return true; },
    pret(S, p) { if (!['regle', 'bilan'].includes(S.phase) || S.prets[p]) return false; S.prets[p] = true; if (S.j.every((j, q) => j.bot || j.abs || S.prets[q])) A.suite(S); return true; },
    suite(S) { if (S.phase === 'regle') { S.phase = 'jeu'; S.ev.push({ t: 'jeu', cle: S.jeu.cle }); JEU[S.jeu.cle].debut(S); } else apresBilan(S); }
  };
  // Pourquoi un objet ne sert à rien maintenant ('' : utilisable). Même texte sur le bouton grisé.
  M.empeche = (S, p, o) => {
    const J = S.j[p], autres = S.j.filter((_, q) => q !== p);
    if (o === 'ricola') return 'Agit tout seul, garde-le.'; if (o === 'cor' && J.or < prixEtoile(S)) return `Il te faut ${prixEtoile(S)} Batzen pour l’étoile.`;
    if (o === 'huissier' && !autres.some(q => q.objets.length)) return 'Personne n’a d’objet.'; if (o === 'cloche' && !autres.some(q => q.or || q.et)) return 'Rien à voler.';
    if (o === 'gloria' && CASES[J.pos].type === 'porte') return 'Pas au centre d’une salle.'; return '';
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
  M.vue = (S, p = -1) => { const V = JSON.parse(JSON.stringify(S)); delete V.sac; delete V.dates; delete V.nombres; delete V.nuits; V.prixEt = prixEtoile(S); V.prixVol = prixVol(S); if (V.phase !== 'regle' && V.jeu) JEU[V.jeu.cle].vue(V.jeu, p); return V; };

  /* ---------- Ordinateur : { cle, f } ; f() rend { a, arg, ms }. Même clé = même décision en cours. ---------- */
  M.bot = (S, p) => {
    if (S.phase === 'jeu') return JEU[S.jeu.cle].bot(S, p);
    if (S.phase === 'fin' || ['regle', 'bilan', 'programme'].includes(S.phase) || p !== S.p) return null;
    const J = S.j[p], cle = `${S.phase}/${S.tid}`;
    if (S.phase === 'tour') return { cle, f() {
      const d = DIST[J.pos][S.etoile], riche = J.or >= prixEtoile(S), a = o => !S.joue && J.objets.includes(o) && !M.empeche(S, p, o), use = (o, n) => ({ a: 'objet', arg: n ? { o, n } : { o }, ms: 900 });
      const menace = S.j.some((q, i) => i !== p && q.or >= prixEtoile(S) && DIST[q.pos][S.etoile] <= 8);
      if (riche && d > 0 && d <= DE && a('passe')) return use('passe', d); if (riche && a('cor')) return use('cor');
      if (riche && a('brume') && S.j.some((q, i) => i !== p && DIST[q.pos][S.etoile] < d - 3)) return use('brume');
      if (a('cloche')) return use('cloche'); if (a('fondue') && (menace || M.alea() < .3)) return use('fondue'); if (a('huissier') && J.objets.length <= SAC_MAX && M.alea() < .5) return use('huissier');
      if (a('chamois') && d > 8 && M.alea() < .7) return use('chamois'); if (a('rivella') && d > 4 && M.alea() < .6) return use('rivella'); if (a('gloria') && M.alea() < .6) return use('gloria');
      return { a: 'lancer', ms: 900 };
    } };
    if (S.phase === 'boutique') return { cle, f() {
      const garde = J.or - (DIST[J.pos][S.etoile] <= 6 ? prixEtoile(S) : 3), l = S.options.filter(x => !J.objets.includes(x.o) && (x.prix <= garde || (x.o === 'cor' && J.or >= x.prix + prixEtoile(S) - 4)));
      return { a: 'acheter', arg: l.length && M.alea() < .92 ? pris(l).o : null, ms: 1600 };
    } };
    if (S.phase === 'gare') return { cle, f() {
      const l = S.options.map(s => ({ s, d: DIST[PLACES[S.salles.indexOf(s)].centre][S.etoile] })).sort((a, b) => a.d - b.d); return { a: 'gare', arg: J.or >= prixEtoile(S) + TRAIN && l[0].d + 3 < DIST[J.pos][S.etoile] ? l[0].s : S.pot >= 14 ? 'cuisine' : null, ms: 1500 };
    } };
    if (S.phase === 'choix') return { cle, f() { const l = [...S.options].sort((a, b) => a.etoile - b.etoile); return { a: 'choix', arg: (J.or >= prixEtoile(S) - 6 || M.alea() < .5 ? l[0] : pris(l)).c, ms: 700 }; } };
    if (S.phase === 'etoile') return { cle, f: () => ({ a: 'etoile', arg: true, ms: 1200 }) };
    if (S.phase === 'cible') return { cle, f() {
      const l = [...S.options], o = S.motif;
      if (o === 'fantome') { const e = l.filter(q => S.j[q].et).sort((a, b) => S.j[b].et - S.j[a].et); if (e.length && J.or >= prixVol(S)) return { a: 'cible', arg: { q: e[0], m: 'et' }, ms: 1300 }; return { a: 'cible', arg: l.filter(q => S.j[q].or).sort((a, b) => S.j[b].or - S.j[a].or)[0], ms: 1200 }; }
      l.sort(o === 'huissier' ? () => M.alea() - .5 : (a, b) => DIST[S.j[a].pos][S.etoile] - DIST[S.j[b].pos][S.etoile]); return { a: 'cible', arg: l[0], ms: 1200 };
    } };
    if (S.phase === 'classe') return { cle, f: () => ({ a: 'classe', arg: pris(S.options), ms: 1500 }) };
    return null;
  };
  return Object.assign(M, { MAISONS, CASES, VOISIN, PLACES, DIST, SALLES, JEUX, OBJETS, NUITS, LIGNES, COLS, DE, SAC_MAX, TRAIN, GLORIA, DUEL, VOL_ETOILE, SURPRISES, MENTIONS, DATES, COULEURS, ENSEIGNES, RANGS, total21, NOMBRES, VOLS, arret, LIENS, PRIX, OR, VENT, DUREES, GAINS, creer, classement, rang });
})();
if (typeof module !== 'undefined') module.exports = Moteur;
