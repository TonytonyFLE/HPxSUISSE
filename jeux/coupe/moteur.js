// MOTEUR : règles pures de La Coupe du Hörnli. Ni affichage, ni minuteur.
// S = état en JSON. Moteur.agir(S, siège, action, arg) rend true si le coup est accepté. S.ev = événements à animer.
// Temps : quand S.tid change, l'écran hôte attend S.ms puis appelle agir(S, -1, 'temps').
const Moteur = (() => {
  const M = { alea: Math.random };
  const de = n => Math.floor(M.alea() * n), pris = l => l[de(l.length)];
  const melange = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = de(i + 1); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  const entier = (x, a, b) => Number.isInteger(x) && x >= a && x <= b;

  const MAISONS = [
    { cle: 'sb', nom: 'Barryland', les: 'Barryland', col: '#E0483E' },
    { cle: 'su', nom: 'Zurichatt', les: 'Zurichatt', col: '#F2B92E' },
    { cle: 'lo', nom: 'Pescolupi', les: 'Pescolupi', col: '#4C8DF6' },
    { cle: 'pa', nom: 'Schmitelingrrr', les: 'Schmitelingrrr', col: '#35B36B' }
  ];
  const PRIX = 20, DEPART = 10, GAINS = [8, 5, 3, 1], OR = 3, VENT = 3, GOUTER = 5, GUIDE = 3, SAC_MAX = 3, DE = 10, VOL_ETOILE = 35, DUEL = 5, TRAIN = 5, GLORIA = 8;
  const DUREES = { 3: 'Essai, 3 tours', 6: 'Courte, 6 tours', 10: 'Normale, 10 tours', 15: 'Longue, 15 tours' };

  /* ---------- Plateau : seize salles que l'on traverse, reliées par des portes ---------- */
  // Chaque salle occupe 5 cases sur 4. Le chemin passe par son centre : c'est la case de la salle (type « porte »).
  let CASES = [], VOISIN, DIST, PL, plateau = 'chateau'; const LIGNES = 16, COLS = 20, INDEX = {}, DIR = [[-1, 0], [0, 1], [1, 0], [0, -1]]; // haut, droite, bas, gauche
  const PLACES = Array.from({ length: 16 }, (_, k) => ({ a: k >> 2, b: k % 4, r: (k >> 2) * 4 + 2, c: (k % 4) * 5 + 2 }));
  const MURS = ['1-2', '4-8', '9-10', '7-11']; // passages fermés, pour créer des boucles
  const LIENS = PLACES.flatMap((p, k) => [[p.b < 3 ? k + 1 : -1, 0], [p.a < 3 ? k + 4 : -1, 1]]).map(([y], i) => [i >> 1, y]).filter(([x, y]) => y >= 0 && !MURS.includes(x + '-' + y));
  const caseEn = (r, c) => { const k = r + ',' + c; if (INDEX[k] == null) { INDEX[k] = CASES.length; CASES.push({ r, c, type: 'or' }); } return INDEX[k]; };
  LIENS.forEach(([x, y]) => { const A = PLACES[x], B = PLACES[y]; for (let r = A.r, c = A.c; ; r += Math.sign(B.r - r), c += Math.sign(B.c - c)) { caseEn(r, c); if (r === B.r && c === B.c) break; } });
  VOISIN = CASES.map(({ r, c }) => DIR.map(([a, b]) => INDEX[(r + a) + ',' + (c + b)] ?? -1));
  PLACES.forEach((p, k) => { p.centre = INDEX[p.r + ',' + p.c]; p.portes = [p.centre]; CASES[p.centre].type = 'porte'; CASES[p.centre].place = k; });
  { let n = 0; CASES.forEach(k => { if (k.type === 'porte') return; n++; k.type = n % 5 === 3 ? 'surprise' : n % 6 === 1 ? 'vent' : 'or'; }); }
  const DEBUT = PLACES[13].centre; // le hall d'entrée, au sud
  const mesure = (C, V) => C.map((_, a) => { const d = Array(C.length).fill(99), f = [a]; d[a] = 0; while (f.length) { const x = f.shift(); for (const y of V[x]) if (y >= 0 && d[y] === 99) { d[y] = d[x] + 1; f.push(y); } } return d; });
  DIST = mesure(CASES, VOISIN);

  const COURS_TXT = 'Salle de cours. Traverse-la, et tout le monde peut s’y retrouver à la cloche. Arrête-toi au centre : +3 Batzen.';
  const SALLES = {
    sorti: { nom: 'Sortilèges', txt: COURS_TXT, jeux: ['plumes', 'code'] }, potions: { nom: 'Potions', txt: COURS_TXT, jeux: ['dose', 'placard'] }, hist: { nom: 'Histoire de la magie', txt: COURS_TXT, jeux: ['frise', 'proche'] }, vol: { nom: 'Vol sur balai', txt: COURS_TXT, jeux: ['balai', 'cerceaux'] },
    hall: { nom: 'Hall du concierge', txt: 'Boutique ouverte au passage. Herr Furrer revend les objets confisqués.', vend: ['chamois', 'ricola', 'gloria', 'fondue', 'brume'] }, cour: { nom: 'Cour enneigée', mat: 'Défense contre les forces du mal', jeux: ['malefice', 'ombre'], txt: 'Cours de défense. Arrête-toi : tu provoques une maison en duel de boules de neige.' }, trophees: { nom: 'Salle des trophées', mat: 'Droit magique', jeux: ['clause', 'guichet'], txt: 'Cours de droit magique. Arrête-toi : 4 Batzen, et 3 de plus par étoile de retard sur la première maison.' }, infirmerie: { nom: 'Infirmerie', mat: 'Soins aux créatures magiques', jeux: ['bete', 'portrait'], txt: 'Cours de soins aux créatures. Arrête-toi : plus de fondue, et une Ricola offerte.' }, observatoire: { nom: 'Observatoire', mat: 'Astronomie', jeux: ['telescope', 'sequence'], txt: 'Cours d’astronomie. Arrête-toi : l’étoile file se cacher ailleurs.' },
    salle: { nom: 'Grande salle', mat: 'Botanique', jeux: ['menteuse', 'tiges'], txt: 'Cours de botanique : l’hiver, les plantes dorment ici, au chaud. Arrête-toi pour le goûter : +5 Batzen.' }, biblio: { nom: 'Bibliothèque', mat: 'Métamorphose', jeux: ['etagere', 'gestes'], txt: 'Cours de métamorphose. Arrête-toi : un objet gratuit, au hasard.' },
    toilettes: { nom: 'Toilettes hantées', txt: 'Arrête-toi : le fantôme vole des Batzen pour toi, ou une étoile si tu le paies.' }, cuisine: { nom: 'Cuisines', mat: 'Cuisine magique', jeux: ['deborde', 'caquelon'], txt: 'Cours de cuisine magique. Les Batzen perdus dans les courants d’air tombent dans la marmite. Arrête-toi : elle est à toi.' }, gare: { nom: 'Gare du château', txt: 'Arrête-toi : pour 5 Batzen, le train te dépose devant la salle de ton choix.' },
    epicerie: { nom: 'Épicerie magique', txt: 'Boutique ouverte au passage. Des objets pour aller plus vite.', vend: ['rivella', 'chamois', 'ricola', 'passe', 'cor'] }, gobelins: { nom: 'Comptoir des gobelins', txt: 'Boutique ouverte au passage. Des objets pour embêter les autres.', vend: ['gloria', 'fondue', 'huissier', 'brume', 'cloche'] }
  };
  const JEUX = {
    plumes: { nom: 'Les sept plumes', cours: 'sorti', prof: 'ammann', qui: 'Tous ensemble', dit: '« Le vacarme a mélangé mes plumes. Levez-les de la plus légère à la plus lourde. En silence. »', regles: ['Chaque maison voit ses plumes sur son téléphone, numérotées de 1 à 50.', 'Sans vous parler, levez-les de la plus petite à la plus grande.', 'Une plume levée trop tôt éteint une bougie. Moins vous en perdez, plus tout le monde gagne.'] },
    code: { nom: 'Le code des plumes', cours: 'sorti', prof: 'ammann', qui: 'Chacun pour soi', dit: '« Fridolin a claqué mon écrin, et j’ai perdu le code. Quatre plumes, quatre couleurs. Trouvez-le. »', regles: ['Trouvez les quatre plumes de l’écrin, toutes de couleur différente.', 'Point plein : bonne couleur, bonne place. Point vide : bonne couleur, mauvaise place.', 'Huit essais. La première maison qui ouvre l’écrin gagne.'] },
    dose: { nom: 'La dose et le poison', cours: 'potions', prof: 'dufaux', qui: 'Chacun pour soi', dit: '« Vingt et une gouttes, pas une de plus. À vingt-deux, c’est du poison, et je nettoie le plafond. »', regles: ['C’est un vingt-et-un : piochez des cartes pour approcher 21 sans dépasser.', 'Une figure vaut 10, un as vaut 11 ou 1. Au-delà de 21, le chaudron explose : zéro.', 'Trois potions s’additionnent. 21 pile rapporte 5 points de plus. Un seul antidote par maison retire la dernière carte.'] },
    balai: { nom: 'Le frein de la dernière chance', cours: 'vol', prof: 'imboden', qui: 'Chacun pour soi', dit: '« Foncez vers la falaise, et freinez au dernier moment. Après le bord, ce n’est plus du vol, c’est de la chute. »', regles: ['Gardez le doigt appuyé : le balai accélère vers la falaise.', 'Lâchez pour freiner. Le plus près du bord marque le plus.', 'Trois vols : piste claire, brouillard, puis verglas. Après le bord : zéro.'] },
    proche: { nom: 'Au plus proche', cours: 'hist', prof: 'meylan', qui: 'Chacun pour soi', dit: '« Je ne vous demande pas de savoir. Je vous demande de vous tromper avec élégance. »', regles: ['La réponse est toujours un nombre. Tapez votre estimation.', 'La maison la plus proche marque 3 points, puis 2, puis 1.', 'Le nombre exact rapporte 2 points de plus. Cinq questions.'] },
    frise: { nom: 'La frise de Meylan', cours: 'hist', prof: 'meylan', qui: 'Chacun pour soi', dit: '« Le château a bougé, et ma frise est tombée. Les dates, je les ai toutes. L’ordre, c’est votre affaire. »', regles: ['Un événement apparaît sans sa date.', 'Placez-le au bon endroit de la frise.', 'Bonne place : 2 points. Et 1 de plus pour la première bonne réponse.'] },
    // Deuxième lot. fond : image de la salle de cours ; humains : nombre de vraies personnes pour que le jeu soit tiré au sort
    cerceaux: { nom: 'Le slalom des cerceaux', cours: 'vol', prof: 'imboden', qui: 'Chacun pour soi', dit: '« Monter, descendre, tourner. Le reste, c’est du paysage. Et le paysage, ça fait mal. »', regles: ['Glisse le doigt pour changer de couloir, monter ou descendre.', 'Passe dans les cerceaux : 10 points chacun. Évite les tours et les murs.', 'Tu as trois cœurs. Le parcours est le même pour tous, et il accélère.'] },
    etagere: { nom: 'L’objet a changé', cours: 'biblio', fond: 'meta', prof: 'weibel', qui: 'Chacun pour soi', dit: '« Regardez bien cette étagère. Dans dix secondes, l’un de ces objets vous mentira. »', regles: ['Mémorise les objets de l’étagère.', 'Le rideau tombe, et un seul objet change de forme ou de couleur.', 'Touche-le : 2 points, et 1 de plus pour la première bonne réponse. Un seul essai.'] },
    malefice: { nom: 'Le maléfice brûlant', cours: 'cour', fond: 'defense', prof: 'tscharner', qui: 'Chacun pour soi', dit: '« Un maléfice, ça ne se garde pas. Sauf si on est très courageux. Ou très bête. »', regles: ['Garder le maléfice rapporte des points chaque seconde, de plus en plus.', 'Il explose sans prévenir : tu perds tes points de la manche. Passe-le avant !', 'Une seule fois dans le jeu, ton bouclier le renvoie aussitôt à qui te l’a donné.'] },
    deborde: { nom: 'Ça déborde !', cours: 'cuisine', fond: 'chef', prof: 'lurati', qui: 'Chacun pour soi', dit: '« Un caquelon, c’est comme un ami : on ne le remplit pas à ras bord. »', regles: ['Chacun son tour, choisis un dé et verse le fromage dans le caquelon commun.', 'Celui qui le fait déborder est éliminé, puis on recommence.', 'Une seule fois, ta louche en retire 4 au lieu de verser.'] },
    guichet: { nom: 'Le guichet du greffier', cours: 'trophees', fond: 'droit', prof: 'ducommun', qui: 'Chacun pour soi', dit: '« Le règlement a changé. Depuis quand ? Depuis maintenant. Au suivant ! »', regles: ['Des sorciers présentent leur permis de balai. Accepte ou refuse, le plus vite possible.', 'Toutes les dix secondes, le greffier ajoute une règle. Les anciennes restent valables.', 'Un bon tampon rapporte 1 point. Une erreur en coûte 1 et bloque ton guichet un instant.'] },
    clause: { nom: 'La clause interdite', cours: 'trophees', fond: 'droit', prof: 'ducommun', qui: 'Chacun pour soi, à voix haute', dit: '« Chaque mot compte. Certains coûtent simplement plus cher que d’autres. »', regles: ['Fais deviner le mot de ton téléphone à voix haute, sans jamais dire les trois mots interdits.', 'Un mot trouvé rapporte 1 point à toi et 1 point à la maison qui l’a crié en premier.', 'L’huissier surveille ta carte. Un mot interdit, et il crie « Objection ! » : 1 point de moins pour toi.'] },
    telescope: { nom: 'La constellation perdue', cours: 'observatoire', fond: 'astro', prof: 'ochsner', qui: 'Chacun pour soi', dit: '« Doucement. Cette lunette pèse deux cents kilos, et le ciel n’est pas pressé. »', regles: ['La télé montre une constellation. Elle se cache quelque part dans le ciel.', 'Glisse le doigt pour déplacer la lunette. Elle est lourde et lente.', 'Garde la constellation au centre. La première maison marque 4 points, puis 3, 2 et 1.'] },
    // Troisième lot
    placard: { nom: 'Le placard de Dufaux', cours: 'potions', prof: 'dufaux', qui: 'Chacun pour soi', dit: '« Trois bocaux, huit mains. Je connais la suite, et j’ai déjà sorti le balai. »', regles: ['Trois bocaux sur l’étagère. Choisis-en un en secret.', 'Tu es seul dessus : il est à toi, avec ses points.', 'Vous êtes plusieurs : il se casse, et personne ne marque. La dernière étagère compte double.'] },
    ombre: { nom: 'L’ombre captive', cours: 'cour', fond: 'defense', prof: 'tscharner', qui: 'Deux contre deux', dit: '« Une ombre s’est échappée. Elle ne fait pas de bruit, mais elle laisse toujours une trace. »', regles: ['Une équipe guide l’ombre en secret, l’autre la poursuit avec deux lanternes.', 'À chaque pas, la télé montre si l’ombre a pris un couloir, un escalier ou un passage secret. Elle seule peut prendre les passages.', 'Puis on échange les rôles. L’ombre qui tient le plus longtemps gagne.'] },
    bete: { nom: 'La bête muette', cours: 'infirmerie', fond: 'soins', prof: 'gisler', qui: 'Chacun pour soi, en mimant', humains: 2, dit: '« Une bête ne ment jamais. Elle exagère, parfois. Souvent. Bon, presque toujours. »', regles: ['La télé décrit une situation. Ton téléphone te donne en secret une intensité, de 1 à 5.', 'Chacun mime à son tour la réaction de sa créature, sans dire son chiffre.', 'Range ensuite les autres, de la réaction la plus calme à la plus forte. Bien mimer rapporte aussi.'] },
    portrait: { nom: 'Avis de recherche', cours: 'infirmerie', fond: 'soins', prof: 'gisler', qui: 'Chacun pour soi, en dessinant', dit: '« Quatre créatures en fuite, quatre témoins, et pas un seul qui ait vu la même chose. »', regles: ['Un témoin décrit une créature, rien que pour toi. Dessine son portrait-robot.', 'Chaque portrait passe à la télé. Retrouve le vrai témoignage parmi quatre.', 'Bonne réponse : 2 points. Et 1 point pour l’artiste à chaque fois qu’on le comprend.'] },
    caquelon: { nom: 'Le grand caquelon', cours: 'cuisine', fond: 'chef', prof: 'lurati', qui: 'Deux contre deux, en silence', dit: '« Deux cuisiniers, un caquelon, et pas un mot. C’est ainsi que naissent les grandes fondues. Et les grands divorces. »', regles: ['La télé affiche une recette. Tu as six ingrédients : gardes-en un, le reste passe à ton partenaire.', 'Après trois passages, les six ingrédients gardés à deux vont dans le caquelon. Les restes vont à la chèvre.', 'Chaque ligne de la recette réussie vaut 2 points, et la recette entière 3 de plus. Interdit de parler !'] },
    // Quatrième lot
    gestes: { nom: 'En trois gestes', cours: 'biblio', fond: 'meta', prof: 'weibel', qui: 'Chacun pour soi', dit: '« Une tasse, un sort, une cloche. Trois gestes au plus. Au quatrième, elle vous mord. »', regles: ['Transforme l’objet de départ pour qu’il ressemble exactement au modèle.', 'Chaque bouton montre ce que ton objet va devenir. Trois gestes au plus, et l’ordre compte.', 'Tu peux revenir en arrière quand tu veux. La première maison marque 4 points, puis 3, 2 et 1.'] },
    menteuse: { nom: 'La mensongère', cours: 'salle', fond: 'serre', prof: 'bartschi', qui: 'Chacun pour soi, en bluffant', dit: '« Cette plante-là, ma belle, elle fait mentir tous ceux qui la tiennent. Même les honnêtes. Surtout les honnêtes. »', regles: ['Quelqu’un tient un pot caché et annonce quelle plante est dedans. C’est peut-être faux.', 'Vote en secret : vérité ou mensonge. Bien deviner rapporte 2 points.', 'Quand tu tiens le pot, tu marques 1 point par maison trompée. Même la vérité peut tromper !'] },
    tiges: { nom: 'La tige capricieuse', cours: 'salle', fond: 'serre', prof: 'bartschi', qui: 'Chacun pour soi', dit: '« Doucement avec l’arrosoir. Chacune a son caractère, et celle du fond a déjà cassé deux vitres. »', regles: ['Garde le doigt sur l’arrosoir : ta tige pousse. Lâche pile à la hauteur demandée.', 'Chaque plante a son caractère. L’une accélère, l’autre avance par à-coups, une autre se cache.', 'Un seul essai par plante. Plus tu es près, plus tu marques, et la dernière compte double.'] },
    sequence: { nom: 'La séquence d’étoiles', cours: 'observatoire', fond: 'astro', prof: 'ochsner', qui: 'Chacun pour soi', dit: '« Le ciel se répète depuis quatre milliards d’années. Vous, essayez au moins une fois. »', regles: ['À la télé, les étoiles s’allument l’une après l’autre. Retiens leur ordre.', 'Refais-le sur ton téléphone. À la première erreur, tu t’arrêtes.', '1 point par étoile juste, et 2 de plus si tout est juste. À la fin, il faut la refaire à l’envers !'] }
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
    ulrich: { qui: 'ulrich0', nom: 'Le fantôme brade', txt: 'Voler une étoile ne coûte que 25 Batzen.' },
    foire: { qui: 'tante0', nom: 'Jour de foire', txt: 'Chaque placement compte 3 Batzen de plus.' },
    tunnel: { qui: 'chef0', nom: 'Le long tunnel', txt: 'Baissez la tête ! Qui est sur un toit retourne en queue de train.' },
    gel: { qui: 'furrer3', nom: 'Le lac gèle', txt: 'Les étoiles et les deux ombres sont prises dans la glace. Vous, vous glissez.' },
    faim: { qui: 'gisler2', nom: 'Les ombres s’agitent', txt: 'Elles nagent deux fois plus vite. Un ponton, vite ?' },
    seve: { qui: 'ent0', nom: 'La sève monte', txt: 'Les vieux arbres vous catapultent gratuitement.' }
  };
  const SURPRISES = {
    chateau: { nom: 'Le château bouge', txt: 'Deux salles échangent leur place.' },
    foehn: { nom: 'Coup de fœhn', txt: 'Le vent du sud échange deux élèves.' },
    yodel: { nom: 'Concours de yodel', txt: 'Premier prix ! Six Batzen.' },
    amende: { nom: 'La ronde du concierge', txt: '« Et ton billet de sortie ? » Quatre Batzen d’amende, pour la marmite.' },
    anniversaire: { nom: 'C’est ton anniversaire', txt: 'Chaque maison t’offre deux Batzen.' },
    bourse: { nom: 'La bourse de l’école', txt: 'La maison la moins riche reçoit huit Batzen.' },
    filante: { nom: 'L’étoile file', txt: 'Elle change de couloir.' },
    passage: { nom: 'Passage secret', txt: 'Un tableau pivote. Te voilà tout près de l’étoile.' },
    placement: { nom: 'Un tuyau du facteur', txt: 'Dix Batzen placés pour toi, dans un commerce au hasard.' },
    avalanche: { nom: 'La neige glisse du toit', txt: 'Un commerce ferme pour travaux : son propriétaire y perd 15 Batzen.' },
    aiguillage: { nom: 'Erreur d’aiguillage', txt: 'Le wagon de tête se retrouve en queue, avec ses passagers.' },
    chariot: { nom: 'Le chariot à bonbons', txt: 'Tu sautes dessus. Il te dépose à côté de la maison la plus avancée.' },
    houle: { nom: 'Grosse houle', txt: 'Les étoiles dérivent toutes vers un autre coin du lac.' },
    appat: { nom: 'Un appât bien placé', txt: 'Une ombre refait surface tout près d’un rival bien classé. Laquelle ?' },
    clair: { nom: 'Eau claire', txt: 'La lune perce l’eau : on voit enfin qui est qui, jusqu’à la prochaine plongée.' },
    hirondelle: { nom: 'La messagère hirondelle', txt: 'Elle t’emporte tout près de l’étoile.' },
    champignon: { nom: 'Champignon à ressort', txt: 'Boing ! Un étage plus haut.' }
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

  // Slalom : le même tirage donne le même parcours sur tous les téléphones. t : seconde de passage, c : couloir (0 à 2), h : hauteur (0 à 2).
  const hasard = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const VOL2 = { avant: 4, duree: 36, ms: 42000 };
  const parcours = seed => {
    const r = hasard(seed), n = k => Math.floor(r() * k), l = []; let t = 2.2, der = '';
    while (t < VOL2.duree - 1.5) {
      const p = t / VOL2.duree, o = ['tour', 'tunnel', 'pont', ...(p > .3 ? ['porte', 'porte'] : [])].filter(k => k !== der); let k = r() < .42 && der !== 'anneau' ? 'anneau' : o[n(o.length)]; if (t < 3) k = 'anneau';
      der = k; const x = { t: Math.round(t * 100) / 100, k, c: n(3), h: n(3) }; l.push(x); const e = 1.3 - .5 * p;
      // Un cerceau dans l'ouverture : la bonne trajectoire rapporte
      if (k !== 'anneau' && r() < .5) l.push({ t: x.t + .01, k: 'anneau', c: k === 'porte' ? x.c : k === 'tour' ? (x.c + 1 + n(2)) % 3 : x.c, h: k === 'tunnel' ? 0 : k === 'pont' ? 2 : 1 });
      t += e;
    }
    return l;
  };
  const passe = (o, c, h) => o.k === 'tour' ? c !== o.c : o.k === 'porte' ? c === o.c : o.k === 'tunnel' ? h === 0 : o.k === 'pont' ? h === 2 : c === o.c && h === o.h;
  // L'objet a changé : une forme et une couleur
  const FORMES = ['Fiole', 'Livre', 'Clé', 'Bougie', 'Chapeau', 'Cloche', 'Champignon', 'Couronne', 'Lanterne', 'Tasse', 'Sablier', 'Boule de cristal'], TEINTES = [{ nom: 'rouge', col: '#E0483E' }, { nom: 'jaune', col: '#F2C230' }, { nom: 'vert', col: '#3DB46C' }, { nom: 'bleu', col: '#4C8DF6' }, { nom: 'violet', col: '#A765E0' }];
  // Le guichet : ce qu'on peut voir sur un permis. x : [détail, valeur]
  const SIGNES = [
    { nom: 'un chapeau pointu', x: ['chap', 1] }, { nom: 'un chapeau melon', x: ['chap', 2] }, { nom: 'un bonnet', x: ['chap', 3] }, { nom: 'une barbe', x: ['barbe', 1] }, { nom: 'des lunettes', x: ['lun', 1] },
    { nom: 'un balai rouge', x: ['balai', 0] }, { nom: 'un balai bleu', x: ['balai', 1] }, { nom: 'un balai jaune', x: ['balai', 2] }, { nom: 'un chat', x: ['ani', 1] }, { nom: 'un hibou', x: ['ani', 2] }, { nom: 'une chèvre', x: ['ani', 3] }, { nom: 'un permis sans signature', x: ['sig', 0] }
  ];
  const DECRETS = ['Refuse : {1}', 'Sauf avec : {1}', 'Refuse aussi : {1}', 'Accepte toujours : {1}', 'Jour des contraires : tout est inversé !'], porte = (c, i) => c[SIGNES[i].x[0]] === SIGNES[i].x[1];
  // l : les quatre signes du règlement ; s : dernier décret en vigueur, de 0 à 4. Vrai : on accepte
  const droit = (l, c, s) => { const v = s > 2 && porte(c, l[3]) ? true : s > 1 && porte(c, l[2]) ? false : !(porte(c, l[0]) && !(s > 0 && porte(c, l[1]))); return s > 3 ? !v : v; };
  // Même candidat pour tout le monde au même rang, une fois sur deux à refuser, avec les détails du règlement plus souvent que les autres
  const candidat = (seed, l, i, s) => {
    const h = hasard(seed + i * 7919 + s * 104729), n = k => Math.floor(h() * k), veut = h() < .5; let c;
    for (let k = 0; k < 60; k++) { c = { tete: n(6), chap: n(4), barbe: n(3) ? 0 : 1, lun: n(3) ? 0 : 1, balai: n(3), ani: n(5) % 4, sig: n(6) ? 1 : 0 }; l.slice(0, Math.min(4, s + 1)).forEach(q => { if (h() < .3) c[SIGNES[q].x[0]] = SIGNES[q].x[1]; }); if (droit(l, c, s) === veut) break; } return c;
  };
  // La clause interdite : mot à faire deviner, mots bannis, et parfois trois indices pour l'ordinateur
  const MOTS = [
    ['Fondue', ['Fromage', 'Pain', 'Caquelon'], ['Elle fait des fils.', 'On la mange à plusieurs, avec de longues fourchettes.', 'Perdre son morceau dedans coûte un gage.']],
    ['Fantôme', ['Drap', 'Mort', 'Hanter'], ['On le voit surtout la nuit.', 'Aucune porte ne l’arrête.', 'Il dit « hou ».']],
    ['Dragon', ['Feu', 'Ailes', 'Écailles'], ['Il dort sur son or.', 'Les chevaliers le cherchent, puis le regrettent.', 'Son haleine fait fondre les armures.']],
    ['Montagne', ['Sommet', 'Neige', 'Alpes'], ['La Suisse en a beaucoup.', 'On y monte lentement et on redescend fatigué.', 'Les chamois y habitent.']],
    ['Vache', ['Lait', 'Cloche', 'Animal'], ['Elle mange toute la journée.', 'Elle regarde passer les trains.', 'Elle fait « meuh ».']],
    ['Chocolat', ['Cacao', 'Sucré', 'Noir'], ['Il ne dure jamais longtemps.', 'Il fond dans la poche.', 'Il se casse en carrés.']],
    ['Réveil', ['Matin', 'Sonner', 'Heure'], ['Personne ne l’aime vraiment.', 'Il est posé près du lit.', 'On le frappe pour gagner cinq minutes.']],
    ['Parapluie', ['Pluie', 'Mouillé', 'Ouvrir'], ['On l’oublie dans le bus.', 'Le vent le retourne.', 'Il sert quand le ciel est gris.']],
    ['Miroir', ['Reflet', 'Verre', 'Regarder'], ['Il est souvent dans la salle de bain.', 'Le casser porte malheur.', 'Il te montre ton pire ennemi, ou ton meilleur ami.']],
    ['Escargot', ['Coquille', 'Lent', 'Bave'], ['Il sort quand il pleut.', 'Il a des yeux au bout des cornes.', 'Il porte sa maison sur le dos.']],
    ['Valise', ['Voyage', 'Vêtements', 'Bagage'], ['Elle est toujours trop petite.', 'Il faut s’asseoir dessus pour la fermer.', 'On la perd à l’aéroport.']],
    ['Pirate', ['Bateau', 'Trésor', 'Mer'], ['Il a parfois un perroquet.', 'Son drapeau est noir.', 'Il lui manque un œil, ou une jambe.']],
    ['Vampire', ['Sang', 'Dents', 'Nuit'], ['Il ne bronze jamais.', 'Il dort dans une boîte.', 'Il déteste l’ail.']],
    ['Moustache', ['Poils', 'Nez', 'Barbe'], ['On peut la friser.', 'Elle trempe dans la soupe.', 'Les chats en ont une aussi.']],
    ['Train', ['Gare', 'Rails', 'Wagon'], ['En Suisse, il est à l’heure.', 'On y achète son billet avant.', 'Il aime les tunnels.']],
    ['Dentiste', ['Dents', 'Mal', 'Bouche'], ['On y va sans se presser.', 'On ne peut pas répondre à ses questions.', 'Il faut ouvrir grand.']],
    ['Bonhomme de neige', ['Froid', 'Carotte', 'Hiver'], ['Il ne vit pas longtemps.', 'Il a trois boules et un chapeau.', 'Le soleil est son pire ennemi.']],
    ['Oreiller', ['Lit', 'Tête', 'Dormir'], ['On le retourne pour le côté frais.', 'Il est souvent plein de plumes.', 'On en fait des batailles.']],
    ['Balai', ['Voler', 'Sorcière', 'Poussière']], ['Baguette magique', ['Sort', 'Bois', 'Agiter']], ['Potion', ['Boire', 'Chaudron', 'Mélanger']], ['Chaudron', ['Potion', 'Cuire', 'Noir']], ['Licorne', ['Cheval', 'Corne', 'Arc-en-ciel']], ['Loup-garou', ['Lune', 'Poils', 'Se transformer']],
    ['Chat noir', ['Malheur', 'Animal', 'Sorcière']], ['Hibou', ['Oiseau', 'Nuit', 'Plumes']], ['Squelette', ['Os', 'Mort', 'Corps']], ['Bibliothèque', ['Livres', 'Lire', 'Silence']], ['Cachot', ['Prison', 'Cave', 'Enfermer']], ['Procès', ['Juge', 'Tribunal', 'Coupable']],
    ['Secret', ['Dire', 'Garder', 'Savoir']], ['Tricher', ['Jeu', 'Copier', 'Règles']], ['Retard', ['Heure', 'Attendre', 'Tôt']], ['Vacances', ['École', 'Été', 'Partir']], ['Anniversaire', ['Gâteau', 'Bougies', 'Âge']], ['Ski', ['Neige', 'Piste', 'Descendre']],
    ['Marmotte', ['Dormir', 'Montagne', 'Animal']], ['Raclette', ['Fromage', 'Pommes de terre', 'Fondre']], ['Téléphone', ['Appeler', 'Écran', 'Parler']], ['Ascenseur', ['Monter', 'Escalier', 'Étage']], ['Clown', ['Cirque', 'Nez', 'Rire']], ['Coiffeur', ['Cheveux', 'Couper', 'Ciseaux']],
    ['Camping', ['Tente', 'Dormir', 'Nature']], ['Pizza', ['Italie', 'Fromage', 'Ronde']], ['Zombie', ['Mort', 'Cerveau', 'Film']], ['Gâteau', ['Sucre', 'Four', 'Dessert']], ['Moustique', ['Piquer', 'Insecte', 'Été']], ['Ronfler', ['Dormir', 'Bruit', 'Nuit']]
  ];
  // Constellations inventées : points sur 100, et traits entre les points
  const CONSTELLATIONS = [
    { nom: 'Le Balai', p: [[8, 92], [35, 65], [62, 38], [78, 8], [92, 22], [84, 30]], l: [[0, 1], [1, 2], [2, 3], [2, 4], [2, 5]] },
    { nom: 'La Cloche', p: [[50, 5], [28, 30], [72, 30], [12, 76], [88, 76], [50, 95]], l: [[0, 1], [0, 2], [1, 3], [2, 4], [3, 4], [4, 5], [3, 5]] },
    { nom: 'La Couronne', p: [[8, 25], [18, 80], [82, 80], [92, 25], [68, 50], [50, 12], [32, 50]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0]] },
    { nom: 'Le Sapin', p: [[50, 4], [24, 42], [76, 42], [8, 78], [92, 78], [50, 78], [50, 98]], l: [[0, 1], [0, 2], [1, 3], [2, 4], [3, 4], [5, 6]] },
    { nom: 'La Clé', p: [[20, 12], [38, 30], [20, 46], [4, 30], [64, 56], [90, 82], [78, 94], [76, 44]], l: [[0, 1], [1, 2], [2, 3], [3, 0], [1, 4], [4, 5], [5, 6], [4, 7]] },
    { nom: 'Le Caquelon', p: [[4, 34], [14, 78], [58, 78], [68, 34], [96, 20]], l: [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4]] },
    { nom: 'Le Cor des Alpes', p: [[10, 6], [28, 32], [46, 58], [64, 84], [94, 88], [92, 66]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 3]] },
    { nom: 'L’Edelweiss', p: [[50, 50], [50, 6], [92, 36], [76, 88], [24, 88], [8, 36]], l: [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5]] },
    { nom: 'Le Chamois', p: [[6, 6], [22, 26], [10, 40], [36, 46], [84, 48], [78, 92], [40, 92]], l: [[0, 1], [1, 2], [1, 3], [3, 4], [4, 5], [3, 6]] }
  ];
  const CIELS = [1, 2, 7], PASSEQ = 750; // constellations assez larges pour le doigt, et durée d'une étoile de la séquence
  // Un ciel de 1000 sur 1000 : six constellations autour du centre, d'où part la lunette, et des étoiles ordinaires
  const ciel = seed => {
    const r = hasard(seed), co = [], et = [], mel = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
    const places = mel([0, 1, 2, 3, 5, 6, 7, 8]); mel(CONSTELLATIONS.map((_, i) => i)).slice(0, 6).forEach((k, i) => { const q = places[i]; co.push({ k, x: 175 + (q % 3) * 325 + (r() - .5) * 90, y: 175 + Math.floor(q / 3) * 325 + (r() - .5) * 90 }); });
    while (et.length < 230) { const x = r() * 1000, y = r() * 1000; if (!co.some(c => Math.abs(c.x - x) < 78 && Math.abs(c.y - y) < 78)) et.push([Math.round(x), Math.round(y), .6 + r() * r() * 1.5]); } return { co, et };
  };

  // Le placard : cinq ingrédients, du plus banal au plus rare
  const BOCAUX = [{ nom: 'Racine banale', col: '#a8834f' }, { nom: 'Bave d’escargot', col: '#9fc65a' }, { nom: 'Plume de corbeau', col: '#7f8cc4' }, { nom: 'Écaille de salamandre', col: '#f07a3a' }, { nom: 'Larme de dragon', col: '#e04ac0' }];
  // Le château de l'ombre : salles sur 100 × 62, et liaisons [a, b, type]. c : couloir, e : escalier, p : passage secret
  const REPAIRE = {
    s: [['Tour nord', 11, 10], ['Bibliothèque', 36, 9], ['Observatoire', 63, 9], ['Serre', 89, 11], ['Dortoir', 9, 32], ['Grande salle', 37, 31], ['Hall', 62, 32], ['Cuisines', 90, 33], ['Cachots', 13, 54], ['Cour', 38, 54], ['Trophées', 64, 54], ['Cave à fromage', 88, 55]],
    l: [[0, 1, 'c'], [1, 2, 'c'], [2, 3, 'c'], [5, 6, 'c'], [8, 9, 'c'], [9, 10, 'c'], [10, 11, 'c'], [0, 4, 'e'], [4, 8, 'e'], [1, 5, 'e'], [5, 9, 'e'], [2, 6, 'e'], [3, 7, 'e'], [7, 11, 'e'], [6, 10, 'e'], [4, 1, 'p'], [2, 7, 'p'], [8, 5, 'p'], [6, 11, 'p'], [0, 5, 'p'], [3, 6, 'p']]
  };
  const PAS = { c: 'un couloir', e: 'un escalier', p: 'un passage secret' }, liens = a => REPAIRE.l.flatMap(([x, y, t]) => x === a ? [{ s: y, t }] : y === a ? [{ s: x, t }] : []);
  const suivre = a => liens(a).filter(o => o.t !== 'p'); // seule l'ombre passe par les passages secrets
  const LOIN = REPAIRE.s.map((_, a) => { const d = REPAIRE.s.map(() => 99); d[a] = 0; const f = [a]; while (f.length) { const x = f.shift(); suivre(x).forEach(o => { if (d[o.s] > d[x] + 1) { d[o.s] = d[x] + 1; f.push(o.s); } }); } return d; });
  // La bête muette : douze émotions. bas et haut : les deux bouts de l'échelle ; actes : ce que joue l'ordinateur, de 1 à 5
  const EMOTIONS = [
    { nom: 'Colère', bas: 'Elle s’en fiche', haut: 'Elle brûle la maison', cas: ['Ta créature découvre un chat dans son panier.', 'Quelqu’un a fini la fondue de ta créature.', 'Un élève marche sur la queue de ta créature.'], actes: ['Elle hausse un sourcil et se rendort.', 'Elle soupire très fort.', 'Elle tape de la patte et grogne.', 'Elle renverse sa gamelle et montre les dents.', 'Elle hurle, crache du feu et mord la table.'] },
    { nom: 'Peur', bas: 'Même pas peur', haut: 'Elle s’évanouit', cas: ['Un fantôme sort de l’armoire.', 'Ta créature voit son reflet pour la première fois.', 'C’est l’heure du vétérinaire.'], actes: ['Elle bâille.', 'Elle cligne des yeux, un peu méfiante.', 'Elle recule et se cache derrière ses pattes.', 'Elle tremble de partout et claque des dents.', 'Elle pousse un cri et tombe raide.'] },
    { nom: 'Joie', bas: 'Mouais', haut: 'Elle explose de bonheur', cas: ['Tu rentres après une longue journée.', 'Il neige pour la première fois.', 'On offre un bâton à ta créature.'], actes: ['Elle remue une oreille.', 'Elle sourit poliment.', 'Elle frétille et tape des pattes.', 'Elle saute partout en chantant.', 'Elle court en rond, pleure de joie et embrasse le mur.'] },
    { nom: 'Tristesse', bas: 'Elle a déjà oublié', haut: 'C’est la fin du monde', cas: ['Son jouet préféré est cassé.', 'Tu pars en vacances sans ta créature.', 'Le dernier biscuit est tombé dans le lac.'], actes: ['Elle regarde ailleurs.', 'Elle fait une petite moue.', 'Elle renifle et baisse la tête.', 'Elle pleure dans ses pattes.', 'Elle se roule par terre en sanglotant.'] },
    { nom: 'Jalousie', bas: 'Tant mieux pour eux', haut: 'Elle fait sa valise', cas: ['Tu caresses le chien du voisin.', 'Une autre créature gagne le concours de beauté.', 'Ton balai reçoit plus de câlins que ta créature.'], actes: ['Elle applaudit gentiment.', 'Elle regarde du coin de l’œil.', 'Elle croise les pattes et tourne le dos.', 'Elle se glisse au milieu et pousse tout le monde.', 'Elle jette tes affaires par la fenêtre.'] },
    { nom: 'Dégoût', bas: 'Elle en reprend', haut: 'Elle quitte le pays', cas: ['On sert à ta créature une soupe aux chaussettes.', 'Ta créature trouve un fromage oublié sous le lit.', 'Un gobelin fait un bisou à ta créature.'], actes: ['Elle se lèche les babines.', 'Elle renifle deux fois.', 'Elle plisse le nez et recule.', 'Elle tire la langue et se bouche le nez.', 'Elle se frotte la langue avec un tapis.'] },
    { nom: 'Fierté', bas: 'Ce n’était rien', haut: 'Elle veut sa statue', cas: ['Ta créature a attrapé sa propre queue.', 'Ta créature a gagné un caillou à la tombola.', 'Ta créature a réussi à ouvrir une porte.'], actes: ['Elle hausse les épaules.', 'Elle relève un peu le menton.', 'Elle bombe le torse.', 'Elle salue la foule des deux pattes.', 'Elle défile, envoie des baisers et signe des autographes.'] },
    { nom: 'Coup de foudre', bas: 'Bonjour, bonsoir', haut: 'Elle l’épouse ce soir', cas: ['Ta créature croise la licorne du professeur Gisler.', 'Ta créature goûte sa première raclette.', 'Le facteur gratte la tête de ta créature.'], actes: ['Elle hoche la tête.', 'Elle bat des cils une fois.', 'Elle rougit et se recoiffe.', 'Elle soupire, la patte sur le cœur.', 'Elle tombe à genoux et chante une sérénade.'] },
    { nom: 'Surprise', bas: 'Elle l’avait prévu', haut: 'Elle saute au plafond', cas: ['Un lapin sort de ton chapeau.', 'La marmite dit bonjour à ta créature.', 'Tout le château a préparé une fête pour ta créature.'], actes: ['Elle regarde sa montre.', 'Elle lève un sourcil.', 'Elle sursaute un peu.', 'Elle ouvre grand la bouche et recule.', 'Elle bondit au plafond et y reste.'] },
    { nom: 'Honte', bas: 'Aucune honte', haut: 'Elle change de nom', cas: ['Ta créature a éternué sur la directrice.', 'Ta créature s’est trompée de salle de bain.', 'Son pantalon craque en plein défilé.'], actes: ['Elle sourit et continue.', 'Elle toussote.', 'Elle regarde ses pieds.', 'Elle cache son visage dans ses pattes.', 'Elle rampe vers la sortie sous un tapis.'] },
    { nom: 'Fatigue', bas: 'En pleine forme', haut: 'Elle dort debout', cas: ['Le cours dure depuis trois heures.', 'Ta créature a couru toute la nuit après un nuage.', 'On lit le règlement de l’école à ta créature.'], actes: ['Elle fait des pompes.', 'Elle s’étire.', 'Elle bâille longuement.', 'Elle s’appuie sur son voisin.', 'Elle ronfle, la tête dans la soupe.'] },
    { nom: 'Gourmandise', bas: 'Elle n’a pas faim', haut: 'Elle mange aussi l’assiette', cas: ['Un gâteau refroidit sur la fenêtre.', 'Une meule de fromage roule vers ta créature.', 'Tu ouvres un paquet de chips en cachette.'], actes: ['Elle repousse l’assiette.', 'Elle jette un petit coup d’œil.', 'Elle se lèche les lèvres.', 'Elle bave et tend les deux pattes.', 'Elle avale tout, nappe comprise.'] }
  ];
  // Avis de recherche : une créature est un tirage dans chaque liste
  const TRAITS = [
    ['Un corps rond comme un ballon', 'Un corps long comme une saucisse', 'Un corps carré comme une armoire', 'Un corps en forme de poire', 'Un corps en forme d’étoile'],
    ['Un seul œil, énorme', 'Trois yeux', 'Des yeux au bout de deux tiges', 'Cinq petits yeux', 'Des lunettes de soleil'],
    ['Des cornes de chamois', 'Des oreilles de lapin', 'Un chapeau pointu', 'Un sapin sur la tête', 'Une grande crête'],
    ['Huit pattes', 'Deux pattes à ressort', 'Des roulettes', 'Aucune patte : elle flotte', 'Une seule grosse patte'],
    ['De toutes petites ailes', 'Une queue en tire-bouchon', 'Des piquants partout', 'Des taches', 'Une très longue moustache']
  ];
  const AFFAIRES = ['L’affaire du bretzel volé', 'Panique dans la cave à fromage', 'Le monstre du troisième étage', 'La chose qui a léché le buffet', 'Mystère à la buanderie', 'Le hurleur de minuit', 'L’inconnue du lac', 'Le voleur de pantoufles', 'Il y avait quelqu’un dans mon chaudron', 'La bête qui dit bonjour', 'Terreur au rayon chocolat', 'Elle a mangé mon devoir'];
  // Le portrait que dessine l'ordinateur : traits { c : couleur, p : [x, y, x, y…] } sur 100 × 100, d'une main un peu tremblante
  const croquis = t => {
    const L = [], w = () => (M.alea() - .5) * 2.4, tr = (c, l) => L.push({ c, p: l.flatMap(([x, y]) => [Math.round(Math.max(0, Math.min(100, x + w()))), Math.round(Math.max(0, Math.min(100, y + w())))]) }), rond = (c, x, y, a, b = a, n = 14) => tr(c, Array.from({ length: n + 1 }, (_, i) => [x + a * Math.cos(i / n * 6.283), y + b * Math.sin(i / n * 6.283)]));
    const [corps, yeux, tete, pattes, plus] = t, c = de(5), B = [[24, 22], [36, 13], [23, 21], [23, 24], [25, 24]][corps], [a, b] = B, X = 50, Y = 52, haut = Y - b, bas = Y + b;
    if (corps < 2) rond(c, X, Y, a, b, 20); if (corps === 2) tr(c, [[X - a, haut], [X + a, haut], [X + a, bas], [X - a, bas], [X - a, haut]]); if (corps === 3) tr(c, [[X, haut], [X + 9, haut + 8], [X + 12, Y - 2], [X + a, Y + 12], [X + 15, bas], [X - 15, bas], [X - a, Y + 12], [X - 12, Y - 2], [X - 9, haut + 8], [X, haut]]); if (corps === 4) tr(c, Array.from({ length: 11 }, (_, i) => { const r = i % 2 ? .5 : 1.12; return [X + a * r * Math.sin(i / 10 * 6.283), Y - b * r * Math.cos(i / 10 * 6.283)]; }));
    if (yeux === 0) { rond(0, X, Y - 3, 9); rond(0, X, Y - 3, 3, 3, 8); } if (yeux === 1) [-10, 0, 10].forEach(d => { rond(0, X + d, Y - 4, 4, 4, 9); tr(0, [[X + d, Y - 4], [X + d + 1, Y - 3]]); }); if (yeux === 2) [-1, 1].forEach(d => { tr(0, [[X + d * 7, haut + 5], [X + d * 14, haut - 12]]); rond(0, X + d * 15, haut - 16, 4, 4, 9); }); if (yeux === 3) [-14, -7, 0, 7, 14].forEach(d => rond(0, X + d, Y - 4 + Math.abs(d) / 4, 2, 2, 6)); if (yeux === 4) { [-1, 1].forEach(d => { for (let k = 0; k < 4; k++) tr(0, [[X + d * 2, Y - 7 + k * 2], [X + d * 13, Y - 7 + k * 2]]); }); tr(0, [[X - 18, Y - 8], [X + 18, Y - 8]]); }
    tr(0, [[X - 6, Y + 8], [X, Y + 11], [X + 6, Y + 8]]);
    if (tete === 0) [-1, 1].forEach(d => tr(0, [[X + d * 6, haut + 2], [X + d * 8, haut - 12], [X + d * 14, haut - 14]])); if (tete === 1) [-1, 1].forEach(d => rond(c, X + d * 8, haut - 9, 4, 12)); if (tete === 2) tr(4, [[X - 13, haut + 2], [X, haut - 20], [X + 13, haut + 2], [X - 13, haut + 2]]); if (tete === 3) { tr(2, [[X - 10, haut - 3], [X, haut - 13], [X + 10, haut - 3], [X - 10, haut - 3]]); tr(2, [[X - 7, haut - 11], [X, haut - 21], [X + 7, haut - 11], [X - 7, haut - 11]]); tr(0, [[X, haut - 3], [X, haut + 2]]); } if (tete === 4) tr(1, [[X - 14, haut + 4], [X - 11, haut - 10], [X - 6, haut], [X - 2, haut - 15], [X + 3, haut], [X + 8, haut - 12], [X + 13, haut + 4]]);
    if (pattes === 0) for (let i = 0; i < 8; i++) { const x = X - a * .85 + i * a * 1.7 / 7; tr(0, [[x, bas - 4], [x + (i - 3.5), bas + 14]]); } if (pattes === 1) [-9, 9].forEach(d => tr(0, Array.from({ length: 9 }, (_, i) => [X + d + (i % 2 ? 4 : -4), bas + i * 2.2]))); if (pattes === 2) [-13, 0, 13].forEach(d => rond(0, X + d, bas + 6, 5, 5, 10)); if (pattes === 3) [-1, 0, 1].forEach(d => tr(3, [[X + d * 14 - 5, bas + 13], [X + d * 14, bas + 10], [X + d * 14 + 5, bas + 13]])); if (pattes === 4) { tr(0, [[X - 5, bas], [X - 5, bas + 13], [X - 11, bas + 18], [X + 12, bas + 18], [X + 5, bas + 13], [X + 5, bas]]); }
    if (plus === 0) [-1, 1].forEach(d => tr(3, [[X + d * a, Y], [X + d * (a + 11), Y - 9], [X + d * (a + 10), Y + 1], [X + d * a, Y + 4]])); if (plus === 1) tr(c, Array.from({ length: 22 }, (_, i) => [X + a + i * .9, Y + 8 + 5 * Math.sin(i * 1.1)])); if (plus === 2) for (let i = 0; i < 12; i++) { const q = i / 12 * 6.283; tr(0, [[X + a * Math.cos(q), Y + b * Math.sin(q)], [X + (a + 7) * Math.cos(q), Y + (b + 7) * Math.sin(q)]]); } if (plus === 3) [[-13, 12], [12, 12], [-9, -11], [13, -10], [0, 16]].forEach(([x, y]) => rond(1, X + x, Y + y * b / 22, 3, 3, 7)); if (plus === 4) [-1, 1].forEach(d => tr(0, [[X, Y + 4], [X + d * 14, Y + 1], [X + d * 30, Y + 7], [X + d * 37, Y]]));
    return L;
  };
  // Le grand caquelon : une recette est une liste [ingrédient, règle, nombre]. min : au moins ; pile : exactement ; non : surtout pas
  const VIVRES = ['fromage', 'pain', 'ail', 'poivre', 'champignon', 'pomme'], suit = (r, l) => { const n = l.filter(x => x === r[0]).length; return r[1] === 'min' ? n >= r[2] : r[1] === 'pile' ? n === r[2] : n === 0; };

  // En trois gestes. Objet : [forme, teinte, taille, supplément]. Un sort impose des valeurs ; null : il inverse la taille
  const METAS = { f: [9, 4, 6, 5], x: ['', 'des ailes', 'une moustache'] };
  const SORTS = [
    { nom: 'Gonflette', d: 'grand et vert', v: [null, 2, 1, null] }, { nom: 'Rikiki', d: 'petit et jaune', v: [null, 1, 0, null] }, { nom: 'Givre', d: 'bleu', v: [null, 3, null, null] }, { nom: 'Braise', d: 'rouge, sans rien dessus', v: [null, 0, null, 0] },
    { nom: 'Haute couture', d: 'petit chapeau', v: [1, null, 0, null] }, { nom: 'Goûter', d: 'tasse, sans rien dessus', v: [0, null, null, 0] }, { nom: 'Spores', d: 'grand champignon', v: [2, null, 1, null] }, { nom: 'Plumage', d: 'des ailes, et violet', v: [null, 4, null, 1] },
    { nom: 'Barbier', d: 'une moustache', v: [null, null, null, 2] }, { nom: 'Ding dong', d: 'cloche jaune', v: [3, 1, null, null] }, { nom: 'Contraire', d: 'change la taille', v: null }
  ];
  const mue = (o, k) => { const v = SORTS[k].v; return v ? o.map((x, i) => v[i] ?? x) : [o[0], o[1], 1 - o[2], o[3]]; }, memeObjet = (a, b) => a.every((x, i) => x === b[i]);
  // Une énigme : n sorts, une seule suite possible de g gestes, donc l'ordre compte toujours
  const enigme = (n, g) => {
    for (;;) {
      const o = [de(4), de(5), de(2), de(3)], l = melange(SORTS.map((_, i) => i)).slice(0, n), vus = {}; let f = [{ o, s: [] }]; vus[o] = { n: 1, g: 0 };
      for (let k = 1; k <= g; k++) { f = f.flatMap(x => l.map(q => ({ o: mue(x.o, q), s: [...x.s, q] })).filter(y => !memeObjet(x.o, y.o))); f.forEach(y => { const v = vus[y.o]; if (!v) vus[y.o] = { n: 1, g: k, o: y.o, s: y.s }; else v.n++; }); }
      const c = Object.values(vus).filter(v => v.g === g && v.n === 1); if (c.length) { const v = pris(c); return { depart: o, but: v.o, sorts: l, g, sol: v.s }; }
    }
  };
  // La mensongère : plantes, et personnages qui ont chacun leur façon de mentir. ment : chance de mentir ; trahi : la phrase change quand il ment
  const PLANTES = [
    ['une rhubarbe chauve', 'Elle perd ses feuilles dès qu’on la regarde.'], ['un edelweiss de combat', 'Il donne des coups de pétale.'], ['une ortie chatouilleuse', 'Elle rit avant de piquer.'], ['un géranium espion', 'Il écoute tout depuis le balcon.'], ['une mandragore enrhumée', 'Elle éternue au lieu de hurler.'],
    ['une gentiane insomniaque', 'Elle fleurit à trois heures du matin.'], ['un cactus câlin', 'Il réclame un bisou. Méfie-toi.'], ['un sapin nain vexé', 'Il mesure douze centimètres et ne veut pas en parler.'], ['une carotte volante', 'Elle part vers le sud en octobre.'], ['un poireau diplômé', 'Il a étudié le droit magique à Berne.']
  ];
  const PNJ = {
    furrer: { nom: 'Herr Furrer', car: 'On dit qu’il ne ment presque jamais.', ment: .12, vrai: ['C’est {1}. Point.', 'C’est {1}. J’ai vérifié deux fois.'] },
    gobelins: { nom: 'Le gobelin du Comptoir', car: 'On dit qu’il ment comme il respire.', ment: .82, vrai: ['Parole de gobelin : c’est {1} !', 'C’est {1}, et je ne mens jamais, moi !'] },
    fridolin: { nom: 'Fridolin, le fantôme', car: 'On dit qu’il bafouille souvent quand il ment.', ment: .5, trahi: true, vrai: ['C’est {1}, évidemment.', 'Facile ! C’est {1}.'], faux: ['Euh… attendez… c’est {1} ?', 'C’est… comment dire… oui, voilà, c’est {1}.'] },
    grison: { nom: 'La directrice Grison', car: 'On dit qu’elle parle trop quand elle ment.', ment: .5, trahi: true, vrai: ['C’est {1}.', 'Il me semble que c’est {1}.'], faux: ['C’est {1}. Un cadeau de ma cousine d’Olten, celle qui a deux chats et un vélo.', 'C’est {1}. Je l’ai achetée un mardi, il pleuvait, le vendeur avait un très joli gilet.'] }
  };
  // La tige capricieuse : h(t), hauteur de 0 à 100 après t secondes d'eau ; plus : ce qu'elle pousse encore une fois lâchée ; cache : hauteur où commence le rideau
  const TIGES = [
    { nom: 'La sage', d: 'Elle pousse toujours à la même vitesse.', h: t => 19 * t },
    { nom: 'La pressée', d: 'Elle démarre doucement, puis elle accélère.', h: t => 6 * t + 4.2 * t * t },
    { nom: 'La hoqueteuse', d: 'Elle pousse par petits bonds réguliers.', h: t => { const n = Math.floor(t / .75), f = Math.min(1, (t / .75 - n) / .55); return 13 * (n + f * f * (3 - 2 * f)); } },
    { nom: 'La têtue', d: 'Une fois lâchée, elle pousse encore de 15. Lâche plus tôt !', h: t => 20 * t, plus: 15 },
    { nom: 'La timide', d: 'À partir de 30, elle pousse derrière un rideau. Compte dans ta tête.', h: t => 17 * t, cache: 30 },
    { nom: 'L’invisible', d: 'Elle pousse à la vitesse de la sage, mais tu ne vois rien du tout. Compte double !', h: t => 19 * t, cache: 0, double: true }
  ];
  const hautTige = (k, t) => t <= 0 ? 0 : Math.round(Math.min(100, TIGES[k].h(t) + (TIGES[k].plus || 0)) * 10) / 10, noteTige = (k, but, x) => { const e = Math.abs(x - but), n = x >= 100 ? 0 : e <= 1.5 ? 5 : e <= 4 ? 4 : e <= 8 ? 3 : e <= 13 ? 2 : e <= 20 ? 1 : 0; return n * (TIGES[k].double ? 2 : 1); };

  /* ---------- Outils ---------- */
  const temps = (S, ms) => { S.tid++; S.ms = ms; };
  const typeDe = (S, c) => PL?.type ? PL.type(S, c) : CASES[c].type, SIMPLES = ['or', 'vent', 'surprise', 'eau'];
  const salleDe = (S, c) => CASES[c].type === 'porte' ? S.salles[CASES[c].place] : null;
  // La boutique d'une case : une salle du château, ou un comptoir du plateau
  const boutDe = (S, c) => PL ? (PL.boutDe ? PL.boutDe(S, c) : CASES[c].bout) || null : SALLES[salleDe(S, c)]?.vend ? salleDe(S, c) : null;
  const prixEtoile = S => S.nuit === 'timide' ? 15 : PRIX, prixVol = S => S.nuit === 'ulrich' ? 25 : VOL_ETOILE, prixObjet = (S, o) => S.nuit === 'soldes' ? Math.ceil(OBJETS[o].prix / 2) : OBJETS[o].prix;
  const objetGratuit = () => { const l = Object.keys(OBJETS).flatMap(k => Array(OBJETS[k].w).fill(k)); return pris(l); };
  const donner = (S, p, o) => { const J = S.j[p]; if (J.objets.length >= SAC_MAX) return payer(S, p, 5, 'sac'); J.objets.push(o); S.ev.push({ t: 'objet', p, o }); };
  // Une Ricola dans le sac bloque un mauvais tour, puis disparaît
  const bloque = (S, q, o) => { const i = S.j[q].objets.indexOf('ricola'); if (i < 0) return false; S.j[q].objets.splice(i, 1); S.ev.push({ t: 'bloque', p: q, o }); return true; };
  const marmite = (S, v) => { if (PL) return; S.pot += v; if (v) S.ev.push({ t: 'pot', n: S.pot }); };
  const payer = (S, p, n, motif) => { const J = S.j[p], v = Math.max(-J.or, n); J.or += v; if (v < 0) J.st.perdus -= v; if (v) S.ev.push({ t: 'or', p, n: v, motif }); return v; };
  const classement = S => S.j.map((_, p) => p).sort((a, b) => S.j[b].et - S.j[a].et || S.j[b].or - S.j[a].or || a - b);
  const rang = (S, p) => 1 + S.j.filter(q => q.et > S.j[p].et || (q.et === S.j[p].et && q.or > S.j[p].or)).length;
  // Des valeurs aux rangs, avec égalités : [9, 5, 9, 1] donne [0, 2, 0, 3]
  const rangs = l => l.map(x => l.filter(y => y > x).length);
  // Des sacs surprise flottent dans les couloirs : un objet pour qui passe dessus. Ils reviennent à chaque tour.
  const NSACS = 6;
  function semer(S) { const l = melange(CASES.map((_, c) => c).filter(c => SIMPLES.includes(typeDe(S, c)) && !CASES[c].cache && !S.capsules.includes(c) && !S.j.some(j => j.pos === c))), n = NSACS - S.capsules.length; if (n > 0) { S.capsules.push(...l.slice(0, n)); S.ev.push({ t: 'sacs', l: [...S.capsules] }); } }
  function placerEtoile(S) {
    if (PL && (PL.fixe || !PL.niv)) return;
    const libre = CASES.map((_, c) => c).filter(c => SIMPLES.includes(typeDe(S, c)) && !CASES[c].cache && c !== S.etoile), pres = c => Math.min(...S.j.map(j => DIST[j.pos][c]));
    const bien = libre.filter(c => pres(c) >= 5 && pres(c) <= 10), l = bien.length ? bien : libre.filter(c => pres(c) >= 3); S.etoile = pris(l.length ? l : libre); S.ev.push({ t: 'etoilePlace', c: S.etoile });
  }

  function creer(joueurs, opt = {}) {
    monte(opt.mini ? 'chateau' : opt.plateau);
    const S = { plateau, v: 3, mini: !!opt.mini, urne: [], n: joueurs.length, tour: 0, tours: DUREES[opt.tours] ? +opt.tours : 6, phase: 'tour', p: 0, ordre: [], rangTour: 0, tid: 0, ms: 0, ev: [], etoile: -1, reste: 0, arrives: [], vus: {}, dernier: '', nuit: '', pot: 5, pieges: [], capsules: [], jeu: null, prets: [], options: [],
      salles: ['sorti', 'epicerie', 'gare', 'observatoire', 'biblio', 'salle', 'cour', 'potions', 'toilettes', 'hist', 'cuisine', 'gobelins', 'infirmerie', 'hall', 'vol', 'trophees'],
      j: joueurs.map(j => ({ maison: j.maison, nom: j.nom, perso: j.perso, bot: !!j.bot, cid: j.cid || '', or: DEPART, et: 0, pos: PL ? PL.DEBUT : DEBUT, dos: -1, objets: [], colle: false, elan: 0, st: { cours: 0, pas: 0, surprises: 0, perdus: 0, gagnes: 0 } })) };
    S.debut = de(S.n); if (S.mini) { S.j.forEach(j => { j.or = 0; }); programme(S); return S; } if (PL) { S.salles = []; S.pot = 0; PL.debut(S); } placerEtoile(S); manche(S); return S;
  }
  // Mini-jeux seuls : on choisit un jeu après l'autre
  function programme(S) { S.phase = 'programme'; S.jeu = null; S.ev.push({ t: 'programme' }); temps(S, 0); }
  function manche(S) {
    S.tour++; S.arrives = []; S.jeu = null; S.rangTour = 0; S.ordre = S.j.map((_, i) => (S.debut + S.tour - 1 + i) % S.n);
    S.nuit = ''; S.ev.push({ t: 'manche', n: S.tour, dernier: S.tour === S.tours });
    if (S.tour > 1) { if (!S.nuits?.length) S.nuits = melange(PL ? PL.nuits : NUITS_C); S.nuit = S.nuits.pop(); S.ev.push({ t: 'nuit', k: S.nuit }); if (S.nuit === 'coup') donner(S, classement(S)[S.n - 1], objetGratuit()); }
    PL?.manche?.(S); semer(S); debutTour(S);
  }
  function debutTour(S) { S.p = S.ordre[S.rangTour]; S.phase = 'tour'; S.reste = 0; S.joue = false; S.bonus = 0; S.double = false; S.options = []; temps(S, 0); S.ev.push({ t: 'tour', p: S.p }); }
  function finTour(S) { S.route = null; S.reste = 0; PL?.finTour?.(S); S.rangTour++; if (S.rangTour < S.n) debutTour(S); else cloche(S); }

  /* ---------- Déplacement ---------- */
  function lancer(S, des, choisi) { const plus = S.bonus || 0; S.bonus = 0; S.reste = des.reduce((a, b) => a + b, 0) + plus; S.ev.push({ t: 'de', p: S.p, des, plus, choisi: !!choisi, total: S.reste }); if (PL?.cap) PL.cap(S); else avancer(S); }
  const vers = (c, k, S) => Math.min(...PLACES[S.salles.indexOf(k)].portes.map(x => DIST[c][x])) + 1;
  function avancer(S) {
    const J = S.j[S.p];
    while (S.reste > 0) {
      const l = S.route?.length ? [{ c: S.route.shift() }] : VOISIN[J.pos].map((c, d) => ({ c, d })).filter(o => o.c >= 0 && o.c !== J.dos); if (!l.length) { S.reste = 0; break; }
      if (l.length > 1 && PL) { S.phase = 'choix'; S.options = l.map(({ c }) => { const a = CASES[J.pos], b = CASES[c], x = b.c - a.c, z = b.r - a.r; return { c, d: Math.abs(z) > Math.abs(x) || b.y > a.y + 1 ? z < 0 ? 0 : 2 : x > 0 ? 1 : 3, etoile: S.etoile >= 0 ? DIST[c][S.etoile] : 99, vers: PL.vers?.(S, c) || null, boutique: 1 + Math.min(...CASES.map((_, i) => boutDe(S, i) ? DIST[c][i] : 99)) }; }); temps(S, 0); return; }
      if (l.length > 1) { S.phase = 'choix'; S.options = l.map(o => ({ ...o, etoile: DIST[o.c][S.etoile], epicerie: vers(o.c, 'epicerie', S), gobelins: vers(o.c, 'gobelins', S), hall: vers(o.c, 'hall', S) })); temps(S, 0); return; }
      if (pas(S, l[0].c)) return;
    }
    if (PL?.encore?.(S)) return;
    arriver(S);
  }
  // Un pas. Rend true si une décision interrompt le déplacement.
  function pas(S, c) {
    const J = S.j[S.p]; J.dos = J.pos; J.pos = c; S.reste--; J.st.pas++; S.ev.push({ t: 'pas', p: S.p, c, reste: S.reste });
    const u = S.capsules.indexOf(c); if (u >= 0 && J.objets.length < SAC_MAX) { S.capsules.splice(u, 1); S.ev.push({ t: 'ramasse', p: S.p, c }); donner(S, S.p, objetGratuit()); }
    const k = S.pieges.findIndex(x => x.c === c && x.p !== S.p);
    if (k >= 0) { const q = S.pieges.splice(k, 1)[0].p; S.ev.push({ t: 'croque', p: S.p, q, c }); if (!bloque(S, S.p, 'gloria')) { const v = -payer(S, S.p, -GLORIA, 'gloria'); if (v) payer(S, q, v, 'gloria'); } }
    if (c === S.etoile) { if (J.or >= prixEtoile(S)) { S.phase = 'etoile'; temps(S, 0); return true; } S.ev.push({ t: 'tropCher', p: S.p, manque: prixEtoile(S) - J.or }); }
    if (PL) return PL.pas(S, c) || boutique(S);
    // Passer devant une salle de cours suffit pour y inscrire tout le monde
    const s = salleDe(S, c); if (SALLES[s]?.jeux && !S.arrives.some(a => a.salle === s)) { S.arrives.push({ p: S.p, salle: s }); S.ev.push({ t: 'inscrit', p: S.p, salle: s }); }
    return boutique(S);
  }
  // Les boutiques ouvrent au passage, sans s'arrêter dessus
  function boutique(S) {
    const J = S.j[S.p], s = boutDe(S, J.pos), l = PL ? PL.vend[s] : SALLES[s]?.vend; if (!l) return false;
    if (J.objets.length >= SAC_MAX || J.or < Math.min(...l.map(o => prixObjet(S, o)))) { S.ev.push({ t: 'vitrine', p: S.p, salle: s, plein: J.objets.length >= SAC_MAX }); return false; }
    S.phase = 'boutique'; S.salle = s; S.options = l.map(o => ({ o, prix: prixObjet(S, o) })); S.ev.push({ t: 'boutique', p: S.p, salle: s }); temps(S, 0); return true;
  }
  function arriver(S) {
    const p = S.p, J = S.j[p], k = PL ? { ...CASES[J.pos], type: typeDe(S, J.pos) } : CASES[J.pos]; S.phase = 'tour'; S.options = [];
    const l = S.j.map((_, i) => i).filter(i => i !== p && S.j[i].pos === J.pos); if (l.length) { if (PL?.duel) PL.duel(S, p, l); else if (k.type !== 'loco') duel(S, p, pris(l)); }
    if (k.type === 'or') payer(S, p, OR * (S.nuit === 'pluie' ? 2 : 1), 'case');
    if (k.type === 'vent') { S.ev.push({ t: 'vent', p }); marmite(S, -payer(S, p, -VENT * (S.nuit === 'tempete' ? 2 : 1), 'case')); }
    if (k.type === 'surprise') surprise(S, p);
    if (PL) { if (!PL.arriver(S, p, k)) finTour(S); return; }
    if (k.type !== 'porte' || !entrer(S, p, salleDe(S, J.pos))) finTour(S);
  }
  // Rend true si la salle attend une décision
  function entrer(S, p, salle, train) {
    S.ev.push({ t: 'salle', p, salle, pot: S.pot });
    if (SALLES[salle].jeux) { if (!S.arrives.some(a => a.salle === salle)) S.arrives.push({ p, salle }); if (SALLES[salle].txt === COURS_TXT) payer(S, p, GUIDE, 'guide'); }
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
    const J = S.j[p]; J.st.surprises++; if (!S.sac?.length) S.sac = melange(PL ? PL.surprises : SURPRISES_C); const s = S.sac.pop(), e = { t: 'surprise', p, s }; S.ev.push(e); PL?.surprise(S, p, s);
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
  // Un jeu qui demande plusieurs vraies personnes ne sort pas du chapeau contre l'ordinateur, mais reste au menu
  const urne = S => { const n = S.j.filter(j => !j.bot).length, ok = k => JEUX[k] && (JEUX[k].humains || 0) <= n; if (!S.urne.some(ok)) S.urne = Object.keys(JEUX); return S.urne.filter(ok); };
  function cloche(S) {
    // Loin du château, la maison dernière au classement choisit parmi trois mini-jeux
    if (PL) { const u = urne(S), v = u.filter(k => k !== S.dernier); S.ev.push({ t: 'cloche' }); S.phase = 'classe'; S.p = classement(S)[S.n - 1]; S.options = melange(v.length ? v : u).slice(0, 3); temps(S, 0); return; }
    const u = urne(S), l = [...new Set(S.arrives.map(a => a.salle))].filter(s => SALLES[s].jeux.some(k => u.includes(k))); S.ev.push({ t: 'cloche' });
    if (l.length > 1) { S.phase = 'classe'; S.p = classement(S)[S.n - 1]; S.options = l; temps(S, 0); return; }
    ouvrirCours(S, l[0] || null, l.length ? S.arrives.find(a => a.salle === l[0]).p : -1);
  }
  function ouvrirCours(S, salle, par, voulu) {
    const u = urne(S), l = u.filter(k => !salle || SALLES[salle].jeux.includes(k)), c = l.length > 1 ? l.filter(k => k !== S.dernier) : l, cle = voulu || pris(c); S.urne = S.urne.filter(k => k !== cle);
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
    },

    /* Le slalom des cerceaux : chacun vole sur son téléphone, sur le même parcours. L'hôte reçoit seulement les cerceaux, les cœurs et le temps de vol. */
    cerceaux: {
      debut(S) { Object.assign(S.jeu, { seed: de(1e9), a: S.j.map(() => ({ r: 0, v: 3, t: 0, f: false })), n: 0 }); S.jeu.max = parcours(S.jeu.seed).filter(o => o.k === 'anneau').length; S.jeu.sous = 'vif'; temps(S, VOL2.ms); },
      points: a => a.r * 10 + a.v * 10 + Math.floor(a.t),
      A: { vol(S, p, x) {
        const G = S.jeu, a = G.a[p]; if (G.sous !== 'vif' || a.f || !x || !entier(x.r, a.r, G.max) || !entier(x.v, 0, a.v) || !Number.isFinite(x.t)) return false;
        const perdu = x.v < a.v; a.r = x.r; a.v = x.v; a.t = Math.max(a.t, Math.min(VOL2.duree, x.t)); a.f = !a.v || a.t >= VOL2.duree; S.ev.push({ t: 'j', k: perdu ? 'choc' : 'vole', p }); if (G.a.every(b => b.f)) JEU.cerceaux.montre(S); return true;
      } },
      montre(S) { const G = S.jeu; G.sous = 'montre'; G.pts = G.a.map(JEU.cerceaux.points); S.ev.push({ t: 'j', k: 'montre' }); temps(S, 7000); },
      temps(S) { const G = S.jeu; if (G.sous === 'vif') return JEU.cerceaux.montre(S); bilan(S, rangs(G.pts)); },
      vue() {},
      bot(S, p) { const G = S.jeu, a = G.a[p]; if (G.sous !== 'vif' || a.f) return null; return { cle: 'ce' + a.t, f() { const t = Math.min(VOL2.duree, a.t + 4), n = parcours(G.seed).filter(o => o.k === 'anneau' && o.t > a.t && o.t <= t).length; let r = a.r; for (let i = 0; i < n; i++) if (M.alea() < .68) r++; return { a: 'vol', arg: { r, v: a.v - (M.alea() < .1 + a.t * .006 ? 1 : 0), t }, ms: a.t ? 4000 : 4000 + VOL2.avant * 1000 }; } }; }
    },

    /* L'objet a changé : mémoire, cinq étagères de plus en plus pleines */
    etagere: {
      debut(S) { Object.assign(S.jeu, { n: 0, max: 5, pts: S.j.map(() => 0) }); JEU.etagere.pose(S); },
      pose(S) {
        const G = S.jeu; G.n++; const n = [6, 8, 9, 10, 12][G.n - 1], tous = melange(FORMES.flatMap((_, f) => TEINTES.map((_, c) => [f, c]))); G.l = [];
        while (G.l.length < n) { const o = tous.pop(); if (G.l.filter(x => x[0] === o[0]).length < (n > 9 ? 2 : 1)) G.l.push(o); }
        const i = de(n), [f, c] = G.l[i], pareil = o => G.l.some(x => x[0] === o[0] && x[1] === o[1]); let o; do o = M.alea() < .5 ? [f, de(TEINTES.length)] : [de(FORMES.length), c]; while (pareil(o)); G.q = i; G.apres = o;
        G.rep = S.j.map(() => null); G.ordre = []; G.gagne = null; G.avant = null; G.sous = 'regarde'; temps(S, 4500 + n * 350); S.ev.push({ t: 'j', k: 'carte' });
      },
      A: { touche(S, p, i) { const G = S.jeu; if (G.sous !== 'vif' || G.rep[p] !== null || !entier(i, 0, G.l.length - 1)) return false; G.rep[p] = i; G.ordre.push(p); S.ev.push({ t: 'j', k: 'rep', p }); if (G.rep.every(x => x !== null)) JEU.etagere.montre(S); return true; } },
      montre(S) { const G = S.jeu, un = G.ordre.find(p => G.rep[p] === G.q); G.gagne = G.rep.map((x, p) => x === G.q ? p === un ? 3 : 2 : 0); G.gagne.forEach((g, p) => { G.pts[p] += g; }); G.sous = 'montre'; temps(S, 5000); S.ev.push({ t: 'j', k: 'montre' }); },
      temps(S) {
        const G = S.jeu; if (G.sous === 'regarde') { G.sous = 'rideau'; temps(S, 1800); S.ev.push({ t: 'j', k: 'rideau' }); return; }
        if (G.sous === 'rideau') { G.avant = G.l[G.q]; G.l[G.q] = G.apres; G.sous = 'vif'; temps(S, 15000); S.ev.push({ t: 'j', k: 'go' }); return; }
        if (G.sous === 'vif') return JEU.etagere.montre(S); if (G.n < G.max) return JEU.etagere.pose(S); bilan(S, rangs(G.pts));
      },
      vue(G, p) { if (G.gagne) return; delete G.q; delete G.apres; delete G.avant; if (G.sous === 'vif') G.rep = G.rep?.map((x, q) => q === p || x === null ? x : -1); },
      bot(S, p) { const G = S.jeu; if (G.sous !== 'vif' || G.rep[p] !== null) return null; return { cle: 'et' + G.n, f: () => ({ a: 'touche', arg: M.alea() < .82 - G.n * .06 ? G.q : de(G.l.length), ms: 3200 + M.alea() * 5500 }) }; }
    },

    /* Le maléfice brûlant : le garder rapporte, mais il explose sans prévenir. Un battement par seconde. */
    malefice: {
      debut(S) { Object.assign(S.jeu, { manche: 0, manches: 3, total: S.j.map(() => 0), bouclier: S.j.map(() => true), n: 0 }); JEU.malefice.manche(S, de(S.n)); },
      manche(S, p) { const G = S.jeu; G.manche++; G.tenu = p; G.de = -1; G.depuis = 0; G.age = 0; G.n++; G.sac = S.j.map(() => 0); G.meche = 10 + de(17); G.sous = 'pause'; temps(S, 4000); S.ev.push({ t: 'j', k: 'manche' }); },
      vaut: a => a >= 18 ? 3 : a >= 9 ? 2 : 1,
      A: {
        passer(S, p, q) { const G = S.jeu; if (G.sous !== 'vif' || p !== G.tenu || !G.depuis || !entier(q, 0, S.n - 1) || q === p || q === G.de) return false; G.tenu = q; G.de = p; G.depuis = 0; G.n++; S.ev.push({ t: 'j', k: 'passe', p, q }); return true; },
        bouclier(S, p) { const G = S.jeu; if (G.sous !== 'vif' || p !== G.tenu || G.de < 0 || !G.bouclier[p]) return false; G.bouclier[p] = false; G.tenu = G.de; G.de = p; G.depuis = 0; G.n++; S.ev.push({ t: 'j', k: 'renvoi', p, q: G.tenu }); return true; }
      },
      temps(S) {
        const G = S.jeu; if (G.sous === 'pause') { G.sous = 'vif'; temps(S, 1000); S.ev.push({ t: 'j', k: 'go' }); return; }
        if (G.sous === 'boum') return G.manche < G.manches ? JEU.malefice.manche(S, G.tenu) : bilan(S, rangs(G.total));
        G.sac[G.tenu] += JEU.malefice.vaut(G.age); G.age++; G.depuis++;
        if (G.age >= G.meche) { G.perdu = G.sac[G.tenu]; G.sac[G.tenu] = 0; G.sac.forEach((x, p) => { G.total[p] += x; }); G.sous = 'boum'; temps(S, 5500); S.ev.push({ t: 'j', k: 'boum' }); } else { temps(S, 1000); S.ev.push({ t: 'j', k: 'tic' }); }
      },
      vue(G) { delete G.meche; },
      bot(S, p) {
        const G = S.jeu; if (G.sous !== 'vif' || G.tenu !== p) return null;
        return { cle: `ma${G.manche}/${G.n}`, f() {
          if (G.de >= 0 && G.bouclier[p] && G.age > 9 && M.alea() < .45) return { a: 'bouclier', ms: 700 + M.alea() * 700 };
          const l = S.j.map((_, q) => q).filter(q => q !== p && q !== G.de).sort((a, b) => G.total[b] + G.sac[b] - G.total[a] - G.sac[a]); return { a: 'passer', arg: M.alea() < .5 ? l[0] : pris(l), ms: G.age > 12 ? 1500 + M.alea() * 1200 : 2300 + M.alea() * 3200 };
        } };
      }
    },

    /* Ça déborde ! Chacun son tour verse un dé dans le caquelon commun */
    deborde: {
      debut(S) { Object.assign(S.jeu, { manche: 0, manches: S.n - 1, sortis: [], louche: S.j.map(() => true), tour: de(S.n) }); JEU.deborde.manche(S); },
      manche(S) { const G = S.jeu; G.manche++; G.limite = 18 + de(11); G.verse = 0; G.coup = null; S.ev.push({ t: 'j', k: 'manche' }); JEU.deborde.suivant(S, G.tour); },
      suivant(S, p) { const G = S.jeu; while (G.sortis.includes(p)) p = (p + 1) % S.n; G.tour = p; G.sous = 'vif'; G.n = (G.n || 0) + 1; temps(S, 20000); },
      A: {
        verser(S, p, d) { const G = S.jeu; if (G.sous !== 'vif' || p !== G.tour || ![4, 6, 8].includes(d)) return false; const x = 1 + de(d); G.verse += x; G.coup = { p, d, x }; if (G.verse > G.limite) { G.sortis.push(p); G.sous = 'boum'; temps(S, 5000); S.ev.push({ t: 'j', k: 'boum', p }); } else { G.sous = 'lance'; temps(S, 1700); S.ev.push({ t: 'j', k: 'verse', p, x }); } return true; },
        louche(S, p) { const G = S.jeu; if (G.sous !== 'vif' || p !== G.tour || !G.louche[p]) return false; G.louche[p] = false; const x = Math.min(G.verse, 4); G.verse -= x; G.coup = { p, d: 0, x }; G.sous = 'lance'; temps(S, 1700); S.ev.push({ t: 'j', k: 'louche', p }); return true; }
      },
      temps(S) {
        const G = S.jeu; if (G.sous === 'vif') return JEU.deborde.A.verser(S, G.tour, 4); if (G.sous === 'lance') return JEU.deborde.suivant(S, (G.tour + 1) % S.n);
        if (G.sortis.length < S.n - 1) { G.tour = (G.tour + 1) % S.n; return JEU.deborde.manche(S); } bilan(S, S.j.map((_, p) => { const i = G.sortis.indexOf(p); return i < 0 ? 0 : S.n - 1 - i; }));
      },
      vue() {},
      bot(S, p) { const G = S.jeu; if (G.sous !== 'vif' || p !== G.tour) return null; return { cle: 'de' + G.n, f() { const r = G.limite - G.verse, ms = 1500 + M.alea() * 1300; if (r < 4 && G.louche[p] && M.alea() < .85) return { a: 'louche', ms }; const l = [4, 6, 8].filter(d => d <= r); return { a: 'verser', arg: l.length ? r <= 12 ? l.at(-1) : pris(l) : 4, ms }; } }; }
    },

    /* Le guichet du greffier : tamponner vite, avec un règlement qui grandit. Le téléphone juge ses tampons, l'hôte garde les totaux */
    guichet: {
      debut(S) { const l = [], vu = new Set(); melange(SIGNES.map((_, i) => i)).forEach(i => { const k = SIGNES[i].x[0]; if (l.length < 4 && !vu.has(k) && !(k === 'sig' && l.length % 2)) { vu.add(k); l.push(i); } }); Object.assign(S.jeu, { seed: de(1e9), l, s: 0, max: 5, a: S.j.map(() => ({ ok: 0, non: 0 })), pts: S.j.map(() => 0), sous: 'vif' }); temps(S, 14000); },
      A: { tampon(S, p, x) { const G = S.jeu, a = G.a[p]; if (G.sous !== 'vif' || !entier(x?.ok, a.ok, a.ok + 25) || !entier(x?.non, a.non, a.non + 25)) return false; const faute = x.non > a.non; a.ok = x.ok; a.non = x.non; G.pts[p] = Math.max(0, a.ok - a.non); S.ev.push({ t: 'j', k: faute ? 'refus' : 'tampon', p }); return true; } },
      temps(S) { const G = S.jeu; if (G.sous === 'montre') return bilan(S, rangs(G.pts)); if (G.s < 4) { G.s++; temps(S, 11000); S.ev.push({ t: 'j', k: 'decret' }); return; } G.sous = 'montre'; temps(S, 8000); S.ev.push({ t: 'j', k: 'cloche' }); },
      vue() {},
      bot(S, p) { const G = S.jeu, a = G.a[p]; if (G.sous !== 'vif') return null; return { cle: `gu${a.ok + a.non}`, f() { const n = 1 + de(2); let ok = a.ok, non = a.non; for (let i = 0; i < n; i++) if (M.alea() < .93 - .04 * G.s) ok++; else non++; return { a: 'tampon', arg: { ok, non }, ms: (a.ok + a.non ? 0 : 3000) + n * (1500 + M.alea() * 1100) }; } }; }
    },

    /* La clause interdite : faire deviner un mot sans dire les mots bannis. L'ordinateur, lui, écrit trois indices à la télé */
    clause: {
      debut(S) { const h = S.j.filter(j => !j.bot).length, o = melange(S.j.map((_, p) => p)).filter(p => S.j[p].bot || h !== 1); Object.assign(S.jeu, { ordre: o, n: 0, max: o.length, pts: S.j.map(() => 0) }); JEU.clause.tourne(S); } /* une seule vraie personne : elle devine, elle ne parle pas toute seule */,
      pioche(S, auto) { const ok = i => !auto || MOTS[i][2]; let k = (S.mots || []).findIndex(ok); if (k < 0) { S.mots = melange(MOTS.map((_, i) => i)).filter(i => i !== S.jeu.carte); k = S.mots.findIndex(ok); } return S.mots.splice(k, 1)[0]; },
      tourne(S) {
        const G = S.jeu; G.de = G.ordre[G.n++]; G.faits = []; G.c = 0; G.carte = -1; G.auto = S.j[G.de].bot; const h = S.j.map((_, i) => (G.de + 1 + i) % S.n).filter(q => q !== G.de && !S.j[q].bot); G.hui = !G.auto && h.length > 1 ? h[0] : -1; S.ev.push({ t: 'j', k: 'proces', p: G.de });
        if (G.auto) return JEU.clause.devine(S); G.sous = 'pret'; temps(S, 15000);
      },
      lance(S) { const G = S.jeu; G.carte = JEU.clause.pioche(S); G.sous = 'vif'; temps(S, 40000); S.ev.push({ t: 'j', k: 'go' }); },
      suite(S, k, p) { const G = S.jeu; G.faits.push({ m: G.carte, k, p }); G.c++; G.carte = JEU.clause.pioche(S); S.ev.push({ t: 'j', k: { ok: 'trouve', non: 'faute', passe: 'carte' }[k], p }); return true; },
      devine(S) { const G = S.jeu; G.c++; G.carte = JEU.clause.pioche(S, true); G.opt = melange([G.carte, ...melange(MOTS.map((_, i) => i).filter(i => MOTS[i][2] && i !== G.carte)).slice(0, 3)]); G.ind = 1; G.rep = S.j.map(() => null); G.gagne = -1; G.sous = 'indice'; temps(S, 6500); S.ev.push({ t: 'j', k: 'carte' }); },
      dit(S, p) { const G = S.jeu; G.gagne = p; if (p >= 0) { G.pts[p]++; if (S.j.filter(j => !j.bot).length > 1) G.pts[G.de]++; } G.faits.push({ m: G.carte, k: p < 0 ? 'passe' : 'ok', p }); G.sous = 'dit'; temps(S, 3500); S.ev.push({ t: 'j', k: p < 0 ? 'montre' : 'trouve', p }); },
      A: {
        commence(S, p) { const G = S.jeu; if (G.sous !== 'pret' || p !== G.de) return false; JEU.clause.lance(S); return true; },
        trouve2(S, p, x) { const G = S.jeu, q = x?.[1]; if (G.sous !== 'vif' || p !== G.de || x?.[0] !== G.c || !entier(q, 0, S.n - 1) || q === p || q === G.hui || S.j[q].bot) return false; G.pts[p]++; G.pts[q]++; return JEU.clause.suite(S, 'ok', q); },
        passe2(S, p, c) { const G = S.jeu; if (G.sous !== 'vif' || p !== G.de || c !== G.c) return false; return JEU.clause.suite(S, 'passe', -1); },
        objection(S, p, c) { const G = S.jeu; if (G.sous !== 'vif' || p !== G.hui || c !== G.c || G.faits.filter(f => f.k === 'non').length >= 3) return false; G.pts[p]++; G.pts[G.de] = Math.max(0, G.pts[G.de] - 1); return JEU.clause.suite(S, 'non', p); },
        mot(S, p, i) { const G = S.jeu; if (G.sous !== 'indice' || p === G.de || G.rep[p] !== null || !entier(i, 0, 3)) return false; G.rep[p] = i; if (G.opt[i] === G.carte) JEU.clause.dit(S, p); else { S.ev.push({ t: 'j', k: 'rep', p }); if (G.rep.every((x, q) => q === G.de || x !== null)) JEU.clause.dit(S, -1); } return true; }
      },
      temps(S) {
        const G = S.jeu, X = JEU.clause; if (G.sous === 'pret') return X.lance(S); if (G.sous === 'vif') { G.carte = -1; G.sous = 'montre'; temps(S, 5000); S.ev.push({ t: 'j', k: 'cloche' }); return; }
        if (G.sous === 'indice') { if (G.ind >= 3) return X.dit(S, -1); G.ind++; temps(S, 6500); S.ev.push({ t: 'j', k: 'carte' }); return; } if (G.sous === 'dit' && G.c < 2) return X.devine(S); if (G.n < G.max) return X.tourne(S); bilan(S, rangs(G.pts));
      },
      vue(G, p) { if (G.sous === 'vif' && p !== G.de && p !== G.hui) delete G.carte; if (G.sous === 'indice') { G.lus = MOTS[G.carte][2].slice(0, G.ind); delete G.carte; } delete G.ordre; },
      bot(S, p) { const G = S.jeu; if (G.sous !== 'indice' || p === G.de || G.rep[p] !== null) return null; return { cle: `cl${G.n}/${G.c}/${G.ind}`, f() { const bon = G.opt.indexOf(G.carte), s = M.alea() < [.45, .65, .85][G.ind - 1]; return { a: 'mot', arg: s ? bon : pris([0, 1, 2, 3].filter(i => i !== bon)), ms: M.alea() < [.35, .6, .9][G.ind - 1] ? 2000 + M.alea() * 3800 : 9000 }; } }; }
    },

    /* La constellation perdue : une lunette lourde, un ciel différent à chaque manche */
    telescope: {
      debut(S) { Object.assign(S.jeu, { n: 0, max: 3, pts: S.j.map(() => 0) }); JEU.telescope.ciel(S); },
      ciel(S) { const G = S.jeu; G.n++; G.seed = de(1e9); G.cible = pris(ciel(G.seed).co).k; G.ordre = []; G.gagne = null; G.sous = 'vif'; temps(S, 60000); S.ev.push({ t: 'j', k: 'manche' }); },
      A: { trouve(S, p, k) { const G = S.jeu; if (G.sous !== 'vif' || k !== G.cible || G.ordre.includes(p)) return false; G.ordre.push(p); S.ev.push({ t: 'j', k: 'trouve', p }); if (G.ordre.length === S.n) JEU.telescope.montre(S); else if (G.ordre.length === S.n - 1) temps(S, 15000); return true; } },
      montre(S) { const G = S.jeu; G.gagne = S.j.map((_, p) => { const i = G.ordre.indexOf(p); return i < 0 ? 0 : S.n - i; }); G.gagne.forEach((g, p) => { G.pts[p] += g; }); G.sous = 'montre'; temps(S, 6500); S.ev.push({ t: 'j', k: 'montre' }); },
      temps(S) { const G = S.jeu; if (G.sous === 'vif') return JEU.telescope.montre(S); if (G.n < G.max) return JEU.telescope.ciel(S); bilan(S, rangs(G.pts)); },
      vue() {},
      bot(S, p) { const G = S.jeu; if (G.sous !== 'vif' || G.ordre.includes(p)) return null; return { cle: 'te' + G.n, f: () => ({ a: 'trouve', arg: G.cible, ms: 13000 + M.alea() * 30000 }) }; }
    },

    /* Le placard de Dufaux : trois bocaux, être seul sur le sien */
    placard: {
      debut(S) { Object.assign(S.jeu, { n: 0, max: 6, pts: S.j.map(() => 0) }); JEU.placard.pose(S); },
      pose(S) { const G = S.jeu; G.n++; G.l = melange([0, 1, 2, 3, 4]).slice(0, 3).sort((a, b) => a - b); G.x2 = G.n === G.max ? 2 : 1; G.rep = S.j.map(() => null); G.gagne = null; G.sous = 'vif'; temps(S, 18000); S.ev.push({ t: 'j', k: 'carte' }); },
      A: { bocal(S, p, i) { const G = S.jeu; if (G.sous !== 'vif' || G.rep[p] !== null || !entier(i, 0, 2)) return false; G.rep[p] = i; S.ev.push({ t: 'j', k: 'rep', p }); if (G.rep.every(x => x !== null)) JEU.placard.montre(S); return true; } },
      montre(S) { const G = S.jeu; G.casse = G.l.map((_, i) => G.rep.filter(x => x === i).length > 1); G.gagne = G.rep.map(i => i === null || G.casse[i] ? 0 : (G.l[i] + 1) * G.x2); G.gagne.forEach((g, p) => { G.pts[p] += g; }); G.sous = 'montre'; temps(S, 6000); S.ev.push({ t: 'j', k: G.casse.some(x => x) ? 'casse' : 'montre' }); },
      temps(S) { const G = S.jeu; if (G.sous === 'vif') return JEU.placard.montre(S); if (G.n < G.max) return JEU.placard.pose(S); bilan(S, rangs(G.pts)); },
      vue(G, p) { if (G.sous === 'vif') G.rep = G.rep?.map((x, q) => q === p || x === null ? x : -1); },
      bot(S, p) { const G = S.jeu; if (G.sous !== 'vif' || G.rep[p] !== null) return null; return { cle: 'pl' + G.n, f() { const w = G.l.map(v => (v + 1.6) ** 1.15); let x = M.alea() * w.reduce((a, b) => a + b, 0), i = 0; while (i < 2 && (x -= w[i]) > 0) i++; return { a: 'bocal', arg: i, ms: 2500 + M.alea() * 5000 }; } }; }
    },

    /* L'ombre captive : deux contre deux, deux fuites. poss : salles où l'ombre peut être, d'après les traces */
    ombre: {
      debut(S) { const o = melange(S.j.map((_, p) => p)); Object.assign(S.jeu, { eq: [[o[0], o[1]], [o[2], o[3]]], fuite: -1, score: [0, 0], max: 8 }); JEU.ombre.lache(S); },
      lache(S) { const G = S.jeu; G.fuite++; G.n = 0; G.pas = []; G.lant = S.j.map(() => -1); const h = G.eq[1 - G.fuite], d = melange([0, 3, 5, 6, 8, 11]); G.lant[h[0]] = d[0]; G.lant[h[1]] = d[1]; G.poss = REPAIRE.s.map((_, a) => a).filter(a => h.every(q => LOIN[a][G.lant[q]] >= 2)); G.ombre = pris(G.poss); JEU.ombre.bouge(S); S.ev.push({ t: 'j', k: 'manche' }); },
      libres: G => liens(G.ombre).filter(o => !G.lant.includes(o.s)),
      bouge(S) { const G = S.jeu; G.n++; G.guide = G.eq[G.fuite][(G.n + G.fuite) % 2]; G.vue = false; G.sous = 'fuite'; if (!JEU.ombre.libres(G).length) return JEU.ombre.finit(S, true); temps(S, 15000); },
      chasse(S) { const G = S.jeu; G.choix = S.j.map(() => null); G.sous = 'traque'; temps(S, 20000); S.ev.push({ t: 'j', k: 'trace' }); },
      A: {
        fuir(S, p, a) { const G = S.jeu; if (G.sous !== 'fuite' || p !== G.guide) return false; const o = JEU.ombre.libres(G).find(x => x.s === a); if (!o) return false; G.ombre = a; G.vue = G.n === 4; G.pas.push({ t: o.t, s: G.vue ? a : -1 }); G.poss = G.vue ? [a] : [...new Set(G.poss.flatMap(x => liens(x).filter(y => y.t === o.t).map(y => y.s)))].filter(x => !G.lant.includes(x)); if (G.n === 1) { S.ev.push({ t: 'j', k: 'trace' }); JEU.ombre.bouge(S); } else JEU.ombre.chasse(S); return true; },
        traquer(S, p, a) { const G = S.jeu; if (G.sous !== 'traque' || G.lant[p] < 0 || G.choix[p] !== null || (a !== G.lant[p] && !suivre(G.lant[p]).some(o => o.s === a))) return false; G.choix[p] = a; S.ev.push({ t: 'j', k: 'rep', p }); if (G.eq[1 - G.fuite].every(q => G.choix[q] !== null)) JEU.ombre.va(S); return true; }
      },
      va(S) { const G = S.jeu; G.eq[1 - G.fuite].forEach(q => { G.lant[q] = G.choix[q] ?? G.lant[q]; }); if (G.lant.includes(G.ombre)) return JEU.ombre.finit(S, true); G.poss = G.poss.filter(x => !G.lant.includes(x)); S.ev.push({ t: 'j', k: 'pas' }); if (G.n >= G.max) return JEU.ombre.finit(S, false); JEU.ombre.bouge(S); },
      finit(S, pris) { const G = S.jeu; G.pris = pris; G.score[G.fuite] = pris ? G.n - 1 : G.max; G.sous = 'fin'; temps(S, 7000); S.ev.push({ t: 'j', k: pris ? 'capture' : 'evade' }); },
      temps(S) { const G = S.jeu; if (G.sous === 'fuite') return JEU.ombre.A.fuir(S, G.guide, pris(JEU.ombre.libres(G)).s); if (G.sous === 'traque') return JEU.ombre.va(S); if (!G.fuite) return JEU.ombre.lache(S); bilan(S, rangs(S.j.map((_, p) => G.score[G.eq[0].includes(p) ? 0 : 1]))); },
      vue(G, p) { if (G.sous === 'fin' || !G.eq) return; const a = G.eq[G.fuite].includes(p); if (!a) delete G.ombre; if (G.choix) G.choix = G.choix.map((x, q) => x === null || (p >= 0 && !a) ? x : -1); },
      bot(S, p) {
        const G = S.jeu, h = G.eq?.[1 - G.fuite];
        if (G.sous === 'fuite' && p === G.guide) return { cle: `om${G.fuite}/${G.n}`, f() { const l = JEU.ombre.libres(G).map(o => ({ s: o.s, v: Math.min(2.2, ...h.map(q => LOIN[o.s][G.lant[q]])) * 2 + (G.n !== 4 ? .35 * G.poss.flatMap(x => liens(x).filter(y => y.t === o.t)).length : liens(o.s).length * .5) + M.alea() })).sort((a, b) => b.v - a.v); return { a: 'fuir', arg: l[0].s, ms: 2500 + M.alea() * 3000 }; } };
        if (G.sous === 'traque' && h.includes(p) && G.choix[p] === null) return { cle: `ot${G.fuite}/${G.n}`, f() { const q = h.find(x => x !== p), l = [G.lant[p], ...suivre(G.lant[p]).map(o => o.s)].map(s => ({ s, v: (G.poss.includes(s) ? 2 : 0) - G.poss.reduce((n, x) => n + LOIN[s][x], 0) / G.poss.length - (s === G.choix[q] ? 2 : 0) + M.alea() * 1.1 })).sort((a, b) => b.v - a.v); return { a: 'traquer', arg: l[0].s, ms: 2500 + M.alea() * 4000 }; } }; return null;
      }
    },

    /* La bête muette : chacun mime une intensité secrète, les autres remettent tout le monde dans l'ordre */
    bete: {
      debut(S) { Object.assign(S.jeu, { n: 0, max: 2, pts: S.j.map(() => 0) }); JEU.bete.pose(S); },
      pose(S) { const G = S.jeu; G.n++; if (!S.betes?.length) S.betes = melange(EMOTIONS.map((_, i) => i)); G.e = S.betes.pop(); G.c = de(3); G.niv = melange([1, 2, 3, 4, 5]).slice(0, S.n); G.ordre = melange(S.j.map((_, p) => p)); G.t = -1; G.acte = 0; G.rep = S.j.map(() => null); G.gagne = null; G.sous = 'lis'; temps(S, 10000); S.ev.push({ t: 'j', k: 'carte' }); },
      suivant(S) { const G = S.jeu; G.t++; if (G.t >= S.n) { G.sous = 'vif'; temps(S, 40000); S.ev.push({ t: 'j', k: 'go' }); return; } G.sous = 'plaide'; G.joue = G.ordre[G.t]; G.acte = S.j[G.joue].bot ? G.niv[G.joue] : 0; temps(S, G.acte ? 6500 : 15000); S.ev.push({ t: 'j', k: 'scene', p: G.joue }); },
      A: {
        fini(S, p) { const G = S.jeu; if (G.sous !== 'plaide' || p !== G.joue) return false; JEU.bete.suivant(S); return true; },
        ranger(S, p, l) { const G = S.jeu; if (G.sous !== 'vif' || G.rep[p] || !Array.isArray(l) || l.length !== S.n - 1 || new Set(l).size !== l.length || !l.every(q => entier(q, 0, S.n - 1) && q !== p)) return false; G.rep[p] = l; S.ev.push({ t: 'j', k: 'rep', p }); if (G.rep.every(x => x)) JEU.bete.montre(S); return true; }
      },
      juste: (G, p) => G.niv.map((_, q) => q).filter(q => q !== p).sort((a, b) => G.niv[a] - G.niv[b]),
      montre(S) { const G = S.jeu; G.gagne = S.j.map(() => 0); G.rep.forEach((l, p) => { if (!l) return; const b = JEU.bete.juste(G, p); for (let i = 0; i < l.length; i++) { for (let k = i + 1; k < l.length; k++) if (G.niv[l[i]] < G.niv[l[k]]) G.gagne[p]++; if (l[i] === b[i]) G.gagne[l[i]]++; } }); G.gagne.forEach((g, p) => { G.pts[p] += g; }); G.sous = 'montre'; temps(S, 11000); S.ev.push({ t: 'j', k: 'montre' }); },
      temps(S) { const G = S.jeu; if (['lis', 'plaide'].includes(G.sous)) return JEU.bete.suivant(S); if (G.sous === 'vif') return JEU.bete.montre(S); if (G.n < G.max) return JEU.bete.pose(S); bilan(S, rangs(G.pts)); },
      vue(G, p) { if (G.sous === 'montre' || !G.niv) return; G.niv = G.niv.map((x, q) => q === p ? x : 0); G.rep = G.rep.map((x, q) => x && q !== p ? [] : x); },
      bot(S, p) { const G = S.jeu; if (G.sous !== 'vif' || G.rep[p]) return null; return { cle: 'be' + G.n, f() { const v = G.niv.map(x => x + (M.alea() + M.alea() - 1) * 2.2); return { a: 'ranger', arg: S.j.map((_, q) => q).filter(q => q !== p).sort((a, b) => v[a] - v[b]), ms: 5000 + M.alea() * 7000 }; } }; }
    },

    /* Avis de recherche : dessiner un témoignage, puis retrouver celui des autres */
    portrait: {
      debut(S) {
        const G = S.jeu, tire = () => TRAITS.map(l => de(l.length)); G.t = []; while (G.t.length < S.n) { const x = tire(); if (G.t.every(y => x.filter((v, i) => v === y[i]).length < 3)) G.t.push(x); }
        G.nom = melange(AFFAIRES.map((_, i) => i)).slice(0, S.n); G.d = S.j.map(() => []); G.fini = S.j.map(() => false); G.pts = S.j.map(() => 0); G.n = 0; G.max = S.n; G.ordre = melange(S.j.map((_, p) => p)); G.sous = 'vif'; temps(S, 75000); S.ev.push({ t: 'j', k: 'manche' });
      },
      net: l => Array.isArray(l) && l.length <= 90 && l.reduce((n, x) => n + (x?.p?.length || 0), 0) <= 3600 && l.every(x => entier(x?.c, 0, 5) && Array.isArray(x.p) && x.p.length >= 2 && x.p.length % 2 === 0 && x.p.every(v => entier(v, 0, 100))),
      A: {
        trace(S, p, x) { const G = S.jeu; if (G.sous !== 'vif' || G.fini[p] || !x || !JEU.portrait.net(x.l)) return false; G.d[p] = x.l.map(o => ({ c: o.c, p: o.p })); if (x.f && x.l.length) { G.fini[p] = true; S.ev.push({ t: 'j', k: 'rep', p }); if (G.fini.every(y => y)) JEU.portrait.expose(S); } return true; },
        temoin(S, p, i) { const G = S.jeu; if (G.sous !== 'juge' || p === G.de || G.rep[p] !== null || !entier(i, 0, 3)) return false; G.rep[p] = i; S.ev.push({ t: 'j', k: 'rep', p }); if (G.rep.every((x, q) => q === G.de || x !== null)) JEU.portrait.montre(S); return true; }
      },
      expose(S) {
        const G = S.jeu; G.d = G.d.map((l, p) => l.length ? l : croquis(G.t[p])); G.de = G.ordre[G.n++]; const v = G.t[G.de], O = [v], pareil = (a, b) => a.every((x, i) => x === b[i]);
        for (let k = 0; O.length < 4; k++) { const x = [...v], l = melange([0, 1, 2, 3, 4]).slice(0, k > 60 ? 3 : 2); l.forEach(i => { x[i] = (x[i] + 1 + de(TRAITS[i].length - 1)) % TRAITS[i].length; }); if (!O.some(o => pareil(o, x))) O.push(x); }
        G.opt = melange(O); G.bon = G.opt.indexOf(v); G.rep = S.j.map(() => null); G.gagne = null; G.sous = 'juge'; temps(S, 30000); S.ev.push({ t: 'j', k: 'affiche' });
      },
      montre(S) { const G = S.jeu; G.gagne = S.j.map((_, p) => p === G.de ? G.rep.filter(x => x === G.bon).length : G.rep[p] === G.bon ? 2 : 0); G.gagne.forEach((g, p) => { G.pts[p] += g; }); G.sous = 'montre'; temps(S, 7000); S.ev.push({ t: 'j', k: 'montre' }); },
      temps(S) { const G = S.jeu; if (G.sous === 'vif') return JEU.portrait.expose(S); if (G.sous === 'juge') return JEU.portrait.montre(S); if (G.n < G.max) return JEU.portrait.expose(S); bilan(S, rangs(G.pts)); },
      vue(G, p) { if (!G.t) return; if (G.sous === 'vif') { G.t = G.t.map((x, q) => q === p ? x : null); delete G.d; return; } G.dessin = G.d[G.de]; delete G.d; if (G.sous === 'juge') { delete G.bon; G.t = G.t.map((x, q) => q === p ? x : null); G.rep = G.rep.map((x, q) => q === p || x === null ? x : -1); } },
      bot(S, p) {
        const G = S.jeu; if (G.sous === 'vif' && !G.fini[p]) return { cle: 'po', f: () => ({ a: 'trace', arg: { l: croquis(G.t[p]), f: true }, ms: 14000 + M.alea() * 20000 }) };
        if (G.sous === 'juge' && p !== G.de && G.rep[p] === null) return { cle: 'pj' + G.n, f: () => ({ a: 'temoin', arg: M.alea() < .6 ? G.bon : de(4), ms: 6000 + M.alea() * 9000 }) }; return null;
      }
    },

    /* Le grand caquelon : deux contre deux, garder un ingrédient et passer le reste. Les deux équipes reçoivent les mêmes. */
    caquelon: {
      debut(S) { const o = melange(S.j.map((_, p) => p)); Object.assign(S.jeu, { eq: [[o[0], o[1]], [o[2], o[3]]], n: 0, max: 3, pts: [0, 0] }); JEU.caquelon.sert(S); },
      ami: (G, p) => { const e = G.eq.find(l => l.includes(p)); return e[0] === p ? e[1] : e[0]; },
      sert(S) {
        const G = S.jeu; G.n++; const [a, b, c, d, e, f] = melange([0, 1, 2, 3, 4, 5]); G.recette = G.n === 1 ? [[a, 'min', 3], [b, 'pile', 1], [c, 'non', 0]] : G.n === 2 ? [[a, 'min', 2], [b, 'min', 2], [c, 'non', 0]] : [[a, 'min', 3], [b, 'pile', 2], [c, 'non', 0]];
        const l = melange([a, a, a, a, b, b, b, c, c, d, e, f]); G.main = S.j.map(() => []); G.eq.forEach(t => t.forEach((p, i) => { G.main[p] = l.slice(i * 6, i * 6 + 6); })); G.garde = S.j.map(() => []); G.passe = 0; G.bon = null; JEU.caquelon.tour(S); S.ev.push({ t: 'j', k: 'manche' });
      },
      tour(S) { const G = S.jeu; G.passe++; G.choix = S.j.map(() => null); G.sous = 'vif'; temps(S, G.passe === 1 ? 30000 : 20000); },
      A: { garder(S, p, i) { const G = S.jeu; if (G.sous !== 'vif' || G.choix[p] !== null || !entier(i, 0, G.main[p].length - 1)) return false; G.choix[p] = i; S.ev.push({ t: 'j', k: 'rep', p }); if (G.choix.every(x => x !== null)) JEU.caquelon.passer(S); return true; } },
      passer(S) { const G = S.jeu; S.j.forEach((_, p) => { G.garde[p].push(...G.main[p].splice(G.choix[p] ?? de(G.main[p].length), 1)); }); if (G.passe === 3) return JEU.caquelon.montre(S); const m = G.main; G.main = S.j.map((_, p) => m[JEU.caquelon.ami(G, p)]); S.ev.push({ t: 'j', k: 'passePlat' }); JEU.caquelon.tour(S); },
      montre(S) { const G = S.jeu; G.bon = G.eq.map(e => G.recette.map(r => suit(r, e.flatMap(p => G.garde[p])))); G.gagne = G.bon.map(l => l.filter(x => x).length * 2 + (l.every(x => x) ? 3 : 0)); G.gagne.forEach((g, i) => { G.pts[i] += g; }); G.sous = 'montre'; temps(S, 10000); S.ev.push({ t: 'j', k: 'cuit' }); },
      temps(S) { const G = S.jeu; if (G.sous === 'vif') return JEU.caquelon.passer(S); if (G.n < G.max) return JEU.caquelon.sert(S); bilan(S, rangs(S.j.map((_, p) => G.pts[G.eq[0].includes(p) ? 0 : 1]))); },
      vue(G, p) { if (G.sous !== 'vif') return; G.main = G.main.map((l, q) => q === p ? l : []); G.garde = G.garde.map((l, q) => q === p ? l : l.map(() => -1)); G.choix = G.choix.map((x, q) => q === p || x === null ? x : -1); },
      bot(S, p) {
        const G = S.jeu; if (G.sous !== 'vif' || G.choix[p] !== null) return null; return { cle: `ca${G.n}/${G.passe}`, f() {
          const moi = G.garde[p], lui = G.garde[JEU.caquelon.ami(G, p)], R = G.recette, vu = x => moi.filter(y => y === x).length + (M.alea() < .6 ? lui.filter(y => y === x).length : 0);
          const v = G.main[p].map((x, i) => { const r = R.find(o => o[0] === x); return { i, v: (!r ? 1 : r[1] === 'non' ? -5 : vu(x) < r[2] ? 3 : r[1] === 'min' ? 1.2 : -3) + M.alea() * 1.3 }; }).sort((a, b) => b.v - a.v); return { a: 'garder', arg: v[0].i, ms: 3000 + M.alea() * 5000 };
        } };
      }
    },

    /* En trois gestes : transformer un objet pour qu'il ressemble au modèle. Le téléphone envoie la suite de sorts, l'hôte la rejoue */
    gestes: {
      debut(S) { Object.assign(S.jeu, { n: 0, max: 4, pts: S.j.map(() => 0) }); JEU.gestes.pose(S); },
      pose(S) { const G = S.jeu; G.n++; Object.assign(G, enigme([2, 3, 4, 5][G.n - 1], [2, 2, 3, 3][G.n - 1])); G.s = S.j.map(() => []); G.ordre = []; G.gagne = null; G.sous = 'vif'; temps(S, [45000, 50000, 70000, 80000][G.n - 1]); S.ev.push({ t: 'j', k: 'manche' }); },
      A: { geste(S, p, l) {
        const G = S.jeu; if (G.sous !== 'vif' || G.ordre.includes(p) || !Array.isArray(l) || l.length > 3 || !l.every(k => G.sorts.includes(k))) return false;
        G.s[p] = [...l]; if (!memeObjet(l.reduce(mue, G.depart), G.but)) { S.ev.push({ t: 'j', k: 'mue', p }); return true; }
        G.ordre.push(p); S.ev.push({ t: 'j', k: 'trouve', p }); if (G.ordre.length === S.n) JEU.gestes.montre(S); else if (G.ordre.length === S.n - 1) temps(S, 20000); return true;
      } },
      montre(S) { const G = S.jeu; G.gagne = S.j.map((_, p) => { const i = G.ordre.indexOf(p); return i < 0 ? 0 : S.n - i; }); G.gagne.forEach((g, p) => { G.pts[p] += g; }); G.sous = 'montre'; temps(S, 8000); S.ev.push({ t: 'j', k: 'montre' }); },
      temps(S) { const G = S.jeu; if (G.sous === 'vif') return JEU.gestes.montre(S); if (G.n < G.max) return JEU.gestes.pose(S); bilan(S, rangs(G.pts)); },
      vue(G, p) { if (G.sous !== 'vif') return; delete G.sol; G.s = G.s.map((l, q) => q === p ? l : l.map(() => -1)); },
      bot(S, p) { const G = S.jeu; if (G.sous !== 'vif' || G.ordre.includes(p)) return null; const n = G.s[p].length; return { cle: `ge${G.n}/${n}/${G.s[p]}`, f() { const bon = G.sol.slice(0, n).every((k, i) => k === G.s[p][i]), ms = (n ? 1500 : 6000 + G.n * 2000) + M.alea() * (n ? 3000 : 4000 + G.n * 3000); if (!bon) return { a: 'geste', arg: [], ms: 2500 + M.alea() * 4000 }; return { a: 'geste', arg: [...G.s[p], M.alea() < .87 ? G.sol[n] : pris(G.sorts)].slice(0, 3), ms }; } }; }
    },

    /* La mensongère : quelqu'un annonce une plante cachée, les autres votent. Les maisons de l'ordinateur font parler un personnage */
    menteuse: {
      debut(S) { const a = melange(Object.keys(PNJ)), b = melange(Object.keys(PNJ)), o = melange(S.j.map((_, p) => p)); Object.assign(S.jeu, { l: o.flatMap((p, i) => [[-1, a[i]], [p, S.j[p].bot ? b[i] === a[i] ? b[(i + 1) % 4] : b[i] : '']]), n: 0, max: S.n * 2, pts: S.j.map(() => 0), vu: {} }); JEU.menteuse.tourne(S); },
      tourne(S) {
        const G = S.jeu; if (!S.pots?.length) S.pots = melange(PLANTES.map((_, i) => i)); [G.de, G.pnj] = G.l[G.n++]; G.vraie = S.pots.pop(); G.rep = S.j.map(() => null); G.gagne = null; G.dit = -1; G.phrase = ''; const autres = melange(PLANTES.map((_, i) => i).filter(i => i !== G.vraie));
        G.opt = melange([G.vraie, autres[0], autres[1]]); if (!G.pnj) { G.sous = 'annonce'; temps(S, 25000); S.ev.push({ t: 'j', k: 'pot', p: G.de }); return; }
        const X = PNJ[G.pnj], ment = M.alea() < X.ment; G.dit = ment ? autres[0] : G.vraie; G.phrase = pris(X.trahi && (M.alea() < .82 ? ment : !ment) ? X.faux : X.vrai); JEU.menteuse.ouvre(S);
      },
      ouvre(S) { S.jeu.sous = 'vif'; temps(S, 20000); S.ev.push({ t: 'j', k: 'annonce' }); },
      A: {
        annonce(S, p, i) { const G = S.jeu; if (G.sous !== 'annonce' || p !== G.de || !G.opt.includes(i)) return false; G.dit = i; JEU.menteuse.ouvre(S); return true; },
        croire(S, p, v) { const G = S.jeu; if (G.sous !== 'vif' || p === G.de || G.rep[p] !== null || typeof v !== 'boolean') return false; G.rep[p] = v; S.ev.push({ t: 'j', k: 'rep', p }); if (G.rep.every((x, q) => q === G.de || x !== null)) JEU.menteuse.montre(S); return true; }
      },
      montre(S) { const G = S.jeu, v = G.dit === G.vraie; G.gagne = G.rep.map(x => x === v ? 2 : 0); if (G.de >= 0) G.gagne[G.de] = G.rep.filter(x => x === !v).length; G.gagne.forEach((g, p) => { G.pts[p] += g; }); if (G.pnj) { const h = G.vu[G.pnj] ||= [0, 0]; h[1]++; if (!v) h[0]++; } G.sous = 'montre'; temps(S, 7500); S.ev.push({ t: 'j', k: v ? 'vrai' : 'faux' }); },
      temps(S) { const G = S.jeu; if (G.sous === 'annonce') { G.dit = G.vraie; return JEU.menteuse.ouvre(S); } if (G.sous === 'vif') return JEU.menteuse.montre(S); if (G.n < G.max) return JEU.menteuse.tourne(S); bilan(S, rangs(G.pts)); },
      vue(G, p) { if (G.sous === 'montre') return; delete G.l; if (p < 0 || p !== G.de) { delete G.vraie; delete G.opt; } if (G.rep) G.rep = G.rep.map((x, q) => q === p || x === null ? x : -1); },
      bot(S, p) {
        const G = S.jeu; if (G.sous !== 'vif' || p === G.de || G.rep[p] !== null) return null;
        return { cle: 'me' + G.n, f() { const X = PNJ[G.pnj], c = !X ? .5 : X.trahi ? X.faux.includes(G.phrase) ? .8 : .2 : X.ment; return { a: 'croire', arg: M.alea() < .7 ? M.alea() >= c : M.alea() < .5, ms: 4000 + M.alea() * 7000 }; } };
      }
    },

    /* La tige capricieuse : arroser, puis lâcher à la bonne hauteur. Le téléphone mesure la durée, l'hôte calcule la hauteur */
    tiges: {
      debut(S) { Object.assign(S.jeu, { n: 0, max: TIGES.length, pts: S.j.map(() => 0), ecart: S.j.map(() => 0) }); JEU.tiges.plante(S); },
      plante(S) { const G = S.jeu; G.k = G.n++; G.but = 42 + de(45); G.rep = S.j.map(() => null); G.gagne = null; G.sous = 'vif'; temps(S, 25000); S.ev.push({ t: 'j', k: 'carte' }); },
      A: { arrose(S, p, s) { const G = S.jeu; if (G.sous !== 'vif' || G.rep[p] !== null || !Number.isFinite(s) || s < 0) return false; G.rep[p] = hautTige(G.k, Math.min(s, 30)); S.ev.push({ t: 'j', k: 'rep', p }); if (G.rep.every(r => r !== null)) JEU.tiges.montre(S); return true; } },
      montre(S) { const G = S.jeu; G.gagne = G.rep.map(x => x === null ? 0 : noteTige(G.k, G.but, x)); G.gagne.forEach((g, p) => { G.pts[p] += g; G.ecart[p] += Math.abs((G.rep[p] ?? 0) - G.but); }); G.sous = 'montre'; temps(S, 8500); S.ev.push({ t: 'j', k: 'pousse' }); },
      // À points égaux, le plus petit écart total passe devant
      temps(S) { const G = S.jeu; if (G.sous === 'vif') return JEU.tiges.montre(S); if (G.n < G.max) return JEU.tiges.plante(S); bilan(S, rangs(G.pts.map((x, p) => x - G.ecart[p] / 10000))); },
      vue(G, p) { if (G.sous === 'vif') G.rep = G.rep?.map((r, q) => q === p || r === null ? r : -1); },
      bot(S, p) { const G = S.jeu; if (G.sous !== 'vif' || G.rep[p] !== null) return null; return { cle: 'ti' + G.n, f() { let t = 0; while (t < 20 && hautTige(G.k, t + .02) < G.but) t += .02; const flou = [.35, .3, .4, .5, .9, 1.1][G.k]; return { a: 'arrose', arg: Math.max(.1, t + (M.alea() + M.alea() - 1) * flou), ms: 4000 + M.alea() * 5000 }; } }; }
    },

    /* La séquence d'étoiles : une étoile de plus à chaque manche, et la dernière fois à l'envers */
    sequence: {
      debut(S) { Object.assign(S.jeu, { n: 0, max: 6, pts: S.j.map(() => 0), k: pris(CIELS), toute: [] }); JEU.sequence.joue(S); },
      tire(k, n) { const m = CONSTELLATIONS[k].p.length, l = []; while (l.length < n) { const x = de(m); if (x !== l.at(-1) && !(l.length > 1 && x === l.at(-2) && M.alea() < .7)) l.push(x); } return l; },
      joue(S) { const G = S.jeu; G.n++; G.envers = G.n === G.max; if (G.n === 1) G.toute = JEU.sequence.tire(G.k, 7); if (G.envers) G.toute = JEU.sequence.tire(G.k, 5); G.seq = G.toute.slice(0, G.envers ? 5 : G.n + 2); G.rep = S.j.map(() => null); G.gagne = null; G.sous = 'ecoute'; temps(S, 2600 + G.seq.length * PASSEQ); S.ev.push({ t: 'j', k: 'ciel' }); },
      but: G => G.envers ? [...G.seq].reverse() : G.seq,
      A: { rejoue(S, p, l) { const G = S.jeu; if (G.sous !== 'vif' || G.rep[p] !== null || !Array.isArray(l) || !l.length || l.length > G.seq.length || !l.every(x => entier(x, 0, 9))) return false; const b = JEU.sequence.but(G); let i = 0; while (i < l.length && l[i] === b[i]) i++; G.rep[p] = i; S.ev.push({ t: 'j', k: i === b.length ? 'trouve' : 'refus', p }); if (G.rep.every(x => x !== null)) JEU.sequence.montre(S); return true; } },
      montre(S) { const G = S.jeu; G.gagne = G.rep.map(x => (x || 0) + (x === G.seq.length ? 2 : 0)); G.gagne.forEach((g, p) => { G.pts[p] += g; }); G.sous = 'montre'; temps(S, 5500); S.ev.push({ t: 'j', k: 'montre' }); },
      temps(S) { const G = S.jeu; if (G.sous === 'ecoute') { G.sous = 'vif'; temps(S, 9000 + G.seq.length * 1700); S.ev.push({ t: 'j', k: 'go' }); return; } if (G.sous === 'vif') return JEU.sequence.montre(S); if (G.n < G.max) return JEU.sequence.joue(S); bilan(S, rangs(G.pts)); },
      vue(G) { delete G.toute; },
      bot(S, p) { const G = S.jeu; if (G.sous !== 'vif' || G.rep[p] !== null) return null; return { cle: 'sq' + G.n, f() { const b = JEU.sequence.but(G), r = .985 - G.seq.length * .012 - (G.envers ? .05 : 0), l = []; for (const x of b) { if (M.alea() < r) l.push(x); else { l.push((x + 1) % CONSTELLATIONS[G.k].p.length); break; } } return { a: 'rejoue', arg: l, ms: 2500 + l.length * (700 + M.alea() * 700) }; } }; }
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
    etoile(S, p, oui) { if (S.phase !== 'etoile' || p !== S.p) return false; S.phase = 'tour'; if (oui) { const J = S.j[p]; const prix = prixEtoile(S); if (J.or < prix) return false; J.or -= prix; J.et++; S.ev.push({ t: 'etoile', p, prix }); S.achete = true; placerEtoile(S); } avancer(S); return true; },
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
    classe(S, p, salle) { if (S.phase !== 'classe' || p !== S.p || !S.options.includes(salle)) return false; if (PL) ouvrirCours(S, null, p, salle); else ouvrirCours(S, salle, p); return true; },
    pret(S, p) { if (!['regle', 'bilan'].includes(S.phase) || S.prets[p]) return false; S.prets[p] = true; if (S.j.every((j, q) => j.bot || j.abs || S.prets[q])) A.suite(S); return true; },
    suite(S) { if (S.phase === 'regle') { S.phase = 'jeu'; S.ev.push({ t: 'jeu', cle: S.jeu.cle }); JEU[S.jeu.cle].debut(S); } else apresBilan(S); }
  };
  // Pourquoi un objet ne sert à rien maintenant ('' : utilisable). Même texte sur le bouton grisé.
  M.empeche = (S, p, o) => {
    const J = S.j[p], autres = S.j.filter((_, q) => q !== p);
    if (o === 'ricola') return 'Agit tout seul, garde-le.'; if (o === 'cor' && J.or < prixEtoile(S)) return `Il te faut ${prixEtoile(S)} Batzen pour l’étoile.`;
    if (o === 'huissier' && !autres.some(q => q.objets.length)) return 'Personne n’a d’objet.'; if (o === 'cloche' && !autres.some(q => q.or || q.et)) return 'Rien à voler.';
    if (o === 'gloria' && !SIMPLES.includes(typeDe(S, J.pos))) return PL ? 'Pas sur cette case.' : 'Pas au centre d’une salle.'; return '';
  };
  M.agir = (S, p, a, arg) => {
    monte(S.plateau);
    if (S.phase === 'fin') return false;
    if (p === -1) { if (a !== 'temps' || !S.ms) return false; if (S.phase === 'jeu') JEU[S.jeu.cle].temps(S); else if (['regle', 'bilan'].includes(S.phase)) A.suite(S); else return false; return true; }
    if (!entier(p, 0, S.n - 1)) return false;
    if (S.phase === 'jeu') { const G = JEU[S.jeu.cle].A; return Object.hasOwn(G, a) ? G[a](S, p, arg) : false; }
    PL?.repare?.(S);
    if (PL && Object.hasOwn(PL.A, a)) return PL.A[a](S, p, arg);
    return a !== 'suite' && Object.hasOwn(A, a) ? A[a](S, p, arg) : false;
  };
  M.lever = (S, l) => S.phase === 'jeu' && S.jeu.cle === 'plumes' && JEU.plumes.lever(S, l);
  // Ce qu'un siège a le droit de voir (-1 : la télé, aucun secret)
  M.vue = (S, p = -1) => { monte(S.plateau); PL?.repare?.(S); if (S.jeu?.cotes) { delete S.jeu.cotes; JEU.tiges.debut(S); } const V = JSON.parse(JSON.stringify(S)); delete V.sac; delete V.dates; delete V.nombres; delete V.mots; delete V.betes; delete V.pots; delete V.nuits; delete V.cache; PL?.cacher?.(V); delete V.achete; V.prixEt = prixEtoile(S); V.prixVol = prixVol(S); if (V.phase !== 'regle' && V.jeu) JEU[V.jeu.cle].vue(V.jeu, p); return V; };

  /* ---------- Ordinateur : { cle, f } ; f() rend { a, arg, ms }. Même clé = même décision en cours. ---------- */
  M.bot = (S, p) => {
    monte(S.plateau);
    if (S.phase === 'jeu') return JEU[S.jeu.cle].bot(S, p);
    if (S.phase === 'fin' || ['regle', 'bilan', 'programme'].includes(S.phase) || p !== S.p) return null;
    const J = S.j[p], cle = `${S.phase}/${S.tid}`, B = PL?.bot(S, p, cle); if (B) return B;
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
      l.sort(o === 'huissier' || S.etoile < 0 ? () => M.alea() - .5 : (a, b) => DIST[S.j[a].pos][S.etoile] - DIST[S.j[b].pos][S.etoile]); return { a: 'cible', arg: l[0], ms: 1200 };
    } };
    if (S.phase === 'classe') return { cle, f: () => ({ a: 'classe', arg: pris(S.options), ms: 1500 }) };
    return null;
  };
  /* ---------- Les plateaux : le château, et ceux de plateaux.js ---------- */
  // CASES, VOISIN et DIST suivent la partie en cours : chaque action commence par monter son plateau
  const SURPRISES_C = ['chateau', 'foehn', 'yodel', 'amende', 'anniversaire', 'bourse', 'filante', 'passage'], NUITS_C = ['soldes', 'pluie', 'timide', 'tempete', 'coup', 'ulrich'];
  const fabrique = typeof module !== 'undefined' && typeof require !== 'undefined' ? require('./plateaux.js') : Plateaux;
  const AUTRES = fabrique({ de, pris, melange, entier, alea: () => M.alea(), temps, payer, bloque, donner, cadeau: (S, p) => donner(S, p, objetGratuit()), avancer, finTour, classement, prixEtoile, dist: (a, b) => DIST[a][b], DE, DUEL });
  Object.values(AUTRES).forEach(x => { x.DIST = mesure(x.CASES, x.VOISIN); });
  const CHATEAU = { nom: 'Le château', but: 'Trouver l’étoile', d: 'Seize salles qui bougent, trois boutiques et un fantôme voleur. L’étoile change de place à chaque achat.', CASES, VOISIN, DIST, LIGNES, COLS, DEBUT, vent: 'Courant d’air' };
  const PLATEAUX = { chateau: CHATEAU, ...AUTRES };
  function monte(k) { k = Object.hasOwn(PLATEAUX, k || '') ? k : 'chateau'; if (k === plateau && (k === 'chateau' ? !PL : PL)) return; plateau = k; const P = PLATEAUX[k]; PL = k === 'chateau' ? null : P; CASES = P.CASES; VOISIN = P.VOISIN; DIST = P.DIST; }
  Object.defineProperties(M, Object.fromEntries(Object.entries({ CASES: () => CASES, VOISIN: () => VOISIN, DIST: () => DIST, LIGNES: () => PLATEAUX[plateau].LIGNES, COLS: () => PLATEAUX[plateau].COLS, PL: () => PL, plateau: () => plateau }).map(([k, get]) => [k, { get, enumerable: true }])));
  M.comptoir = (V, s) => PL ? PL.bout[s] : { nom: SALLES[s].nom, img: s };
  return Object.assign(M, { PLATEAUX, monte, typeDe, boutDe, MAISONS, PLACES, SALLES, JEUX, OBJETS, NUITS, DE, SAC_MAX, TRAIN, GLORIA, DUEL, VOL_ETOILE, SURPRISES, MENTIONS, DATES, COULEURS, ENSEIGNES, RANGS, total21, NOMBRES, VOLS, arret, VOL2, parcours, passe, hasard, FORMES, TEINTES, MOTS, SIGNES, DECRETS, droit, candidat, CONSTELLATIONS, BOCAUX, REPAIRE, PAS, liens, suivre, EMOTIONS, TRAITS, AFFAIRES, VIVRES, suit, croquis, ciel, METAS, SORTS, mue, memeObjet, PLANTES, PNJ, TIGES, hautTige, noteTige, CIELS, PASSEQ, matiere: s => SALLES[s].mat || SALLES[s].nom, LIENS, PRIX, OR, VENT, DUREES, GAINS, creer, classement, rang });
})();
if (typeof module !== 'undefined') module.exports = Moteur;
