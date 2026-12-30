// PLATEAUX, côté écrans : ce que disent la télé et les téléphones sur le village, le train, le lac et la forêt, leurs règles et leur histoire.
const PlateauxUI = (() => {
  const M = Moteur, { esc } = Avatars, MA = M.MAISONS, s = n => n > 1 ? 's' : '';
  const IMG = { chateau: 'v-plateau', village: 'v-village', train: 'v-train', lac: 'v-lac', foret: 'v-foret' };
  const VOUIVRE = '<svg viewBox="0 0 120 100" aria-hidden="true"><path d="M20 100C10 66 46 66 40 42 36 20 62 8 82 18l28 14-8 8 6 8-30-2c-14 2-8 14-6 26 2 14-6 22-4 28z" fill="#1f7a74"/><path d="M36 100c-4-26 26-30 20-52l8 2c4 18-14 26-10 50z" fill="#bfe8c8"/><path d="M42 34 26 26l16-2-8-14 20 8zM36 54l-16-4 14-8zM28 74l-16-2 12-10z" fill="#f2c46b"/><circle cx="82" cy="27" r="5" fill="#ffe27a"/><circle cx="84" cy="27" r="2.4"/><path d="m68 6 8 7-8 9-8-9z" fill="#ff3a5a"/></svg>', CARPE = '<svg viewBox="0 0 120 100" aria-hidden="true"><path d="M8 24c14 6 22 14 26 24-4 12-12 20-26 28 6-16 6-36 0-52z" fill="#ffe9b0"/><path d="M26 50C40 20 90 18 110 48 92 80 42 80 26 50z" fill="#ffc94a"/><path d="M50 66c18 10 44 4 58-16-18 6-40 12-58 16z" fill="#fff6dc"/><path d="M52 28C60 10 80 10 86 28z" fill="#ffe9b0"/><circle cx="62" cy="42" r="8" fill="#ff8a4a"/><circle cx="94" cy="44" r="5" fill="#fff"/><circle cx="95.500" cy="44" r="2.600"/><path d="M108 52q8 8 2 16M104 56q4 8-4 14" fill="none" stroke="#ffe9b0" stroke-width="2.500"/></svg>', OMBRE = '<svg viewBox="0 0 160 70" aria-hidden="true"><path d="M8 10c10 6 16 14 22 22C54 8 120 4 152 34 122 66 54 62 30 40 22 48 16 56 6 62c6-18 6-36 2-52zM100 12 74 0l4 14zM98 56 70 70l4-16z" fill="#020a1c"/><circle cx="132" cy="28" r="3" fill="#9ff4ff"/><circle cx="132" cy="40" r="3" fill="#9ff4ff"/></svg>';
  const img = n => `<img class="prof" src="img/prof-${n}.webp" alt="">`;

  /* ---------- Toucher une case ---------- */
  const FICHES = {
    invest: ['Commerce', 'En passant devant, tu peux y placer des Batzen. Qui a mis le plus en est propriétaire.'], luge: ['La luge-taxi', 'Arrête-toi : elle te dépose devant le commerce de ton choix.'], ruse: ['La ruse du gobelin', 'Arrête-toi : il prend jusqu’à 10 Batzen dans un placement d’une autre maison, et te les donne.'], tante: ['La grand-tante', 'Arrête-toi : elle place 15 Batzen pour toi, dans un commerce au hasard.'], bout: ['Boutique', 'Elle ouvre au passage. Un achat par visite.'],
    loco: ['La locomotive', 'Le chef de train vend une étoile, puis tu repars du dernier wagon.'], tunnel: ['Tunnel', 'Si tu t’arrêtes ici, sur le toit, tu retournes au dernier wagon.'], sort: ['Le wagon qui saute', 'Arrête-toi : le wagon de tête passe en queue de train, avec ses passagers.'], voleur: ['Le voleur', 'Arrête-toi : devine son wagon parmi trois, et gagne 20 Batzen.'], halte: ['Arrêt en gare', 'Arrête-toi : descendre est risqué, mais une étoile gratuite t’attend une fois sur deux.'],
    ponton: ['Ponton', 'À l’abri des ombres et des abordages. Le phare garde tes étoiles : plus personne ne peut les prendre.'], eau: ['Eau libre', 'Une ombre peut passer par ici.'], tourbillon: ['Le tourbillon', 'Arrête-toi : +8 Batzen, puis il te recrache plus loin.'],
    arbre: ['Le vieil arbre', 'En passant, paie 5 Batzen : il te catapulte à l’étage du dessus.'], marmotte: ['Les marmottes', 'Arrête-toi : elles font rouler des troncs, et tout l’étage retourne en bas.'], ronces: ['Ronces', '−8 Batzen si tu t’y arrêtes.'], sentier: ['Le sentier caché', 'Arrête-toi : il mène à une étoile gratuite.'], secret: ['L’étoile du sentier', 'Gratuite pour qui arrive jusqu’ici.']
  };
  const fiche = (c, V) => { const k = M.typeDe(V, c), q = M.CASES[c]; if (k === 'invest') return [M.PL.COMMERCES[q.k].nom, FICHES.invest[1]]; if (k === 'bout') return [M.comptoir(V, M.boutDe(V, c)).nom, FICHES.bout[1]]; if (k === 'or' || k === 'surprise') return null; if (k === 'vent') return [M.PL.vent, `−${M.VENT} Batzen si tu t’y arrêtes.`]; return FICHES[k]; };

  /* ---------- Télé : les événements ---------- */
  function tele(x) {
    const { pop, annonce, bandeau, attends, tete, coul, nom, gagne, scores, prof } = x, T3 = () => x.T3, W = () => x.T3?.monde, Co = k => M.PL.COMMERCES[k], dit = (p, t) => bandeau(`${tete(p)}<b>${esc(t)}</b>`, coul(p));
    return {
      /* village */
      async sansSou(e) { dit(e.p, 'Plus un Batzen à placer'); await attends(700); bandeau(''); },
      async invest(e) { Sons.joue('or'); dit(e.p, `${e.n} Batzen placés : ${Co(e.k).court}`); await attends(800); },
      async proprio(e) {
        if (e.p < 0) return; const c = Co(e.k); T3()?.suivre(e.p >= 0 && x.V.p >= 0 ? x.V.p : -1); const ch = W()?.change?.(e.k, x.V); if (e.p === e.q && e.n === e.av) return ch;
        const titre = e.p !== e.q ? (e.q >= 0 ? 'Changement de patron !' : 'Nouveau propriétaire !') : e.n > e.av ? 'Le commerce s’agrandit !' : 'Le commerce rétrécit…';
        await Promise.all([ch, pop(tete(e.p), titre, `${c.nom} : ${nom(e.p)}, ${e.n} étoile${s(e.n)}.`, { son: e.n >= e.av || e.p !== e.q ? 'etoile' : 'perte', c: coul(e.p), ms: 2700 })]);
      },
      async compte(e) { e.et.forEach((n, p) => { x.A[p].et = n; }); scores(); W()?.maj?.(x.V); },
      async luge(e) { bandeau(''); Sons.joue('vent'); await pop(img('furrer2'), 'En luge !', `Direction : ${Co(e.k).nom}.`, { ms: 1600 }); },
      async tante(e) { await pop(img('tante0'), 'La grand-tante de l’Oberland', `« Tiens, mon petit. ${e.n} Batzen, bien placés. » ${nom(e.p)} reçoit une part : ${Co(e.k).court}.`, { son: 'objet', c: coul(e.p) }); },
      async ruse(e) { await pop(img('voleur0'), 'La ruse du gobelin', e.q < 0 ? '« Rien à prendre chez les autres. Quelle époque. »' : `Il prend ${e.n} Batzen dans la part de ${nom(e.q)} : ${Co(e.k).court}.`, { son: 'perte', c: coul(e.p) }); },
      async fiche(e) { dit(e.p, `${e.n} Batzen placés : ${Co(e.k).court}`); await attends(1100); },
      async neigeSur(e) { dit(e.q, `${Co(e.k).court} : moins ${e.n} Batzen`); await attends(1300); },
      /* train */
      async wagons(e) { bandeau('<b>Le wagon de tête se détache !</b>'); Sons.joue('vent'); T3()?.suivre(-1); T3()?.poserSacs([]); T3()?.poserPieges([]); await Promise.all([W()?.wagons(e.l), attends(300).then(() => T3()?.placer(e.pos))]); T3()?.poserSacs(e.sacs); T3()?.poserPieges(e.pieges); Sons.joue('stop'); await attends(500); },
      async tunnel(e) { W()?.noir?.(true); await pop(img('chef0'), 'Tunnel !', e.l.length ? `« Baissez la tête ! » Retour au dernier wagon : ${e.l.map(nom).join(', ')}.` : '« Baissez la tête ! » Personne n’était sur les toits.', { son: 'vent', ms: 2600 }); W()?.noir?.(false); },
      async loco(e) { await pop(img('chef0'), e.v ? 'Bon voyage !' : 'Pas assez de Batzen', e.v ? `« Et maintenant, laissez passer les autres. » ${nom(e.p)} repart du dernier wagon.` : `« Prenez au moins un chocolat. » ${nom(e.p)} repart du dernier wagon avec 6 Batzen.`, { ms: 3000, son: 'cours' }); },
      async fouille(e) { const w = M.PL.WAGONS[x.V.wagons[e.ou]].nom; await pop(img('voleur0'), e.ok ? 'Attrapé !' : 'Raté !', `Le voleur se cachait ici : ${w}.`, { son: e.ok ? 'juste' : 'faute', c: coul(e.p), ms: 2800 }); },
      async halte(e) { W()?.arret?.(true); await pop(img('porteur0'), e.ok ? 'À l’heure !' : 'Le train repart sans toi !', e.ok ? `${nom(e.p)} remonte avec une étoile.` : `${nom(e.p)} rattrape de justesse le dernier wagon.`, { son: e.ok ? 'etoile' : 'faute', c: coul(e.p), ms: 3200 }); if (e.ok) { x.A[e.p].et++; scores(); T3()?.eclat(e.p); } W()?.arret?.(false); },
      /* lac */
      async courant(e) { await W()?.courant?.(e.l); },
      async peche(e) { x.A[e.p].et++; x.A[e.p].bord++; W()?.bord?.(e.p, x.A[e.p].bord); scores(); T3()?.pose(e.p, 2); T3()?.eclat(e.p); await W()?.courant?.(e.l); await pop(tete(e.p), 'Une étoile à bord !', e.tombe ? `Le courant la pousse droit dans le filet de ${nom(e.p)}.` : `${nom(e.p)} la pêche au vol.`, { son: 'etoile', c: coul(e.p), ms: 2300 }); T3()?.pose(e.p, 0); },
      async banque(e) { const av = W()?.banque?.(e.p, x.V && M.CASES[x.T3?.ou?.(e.p) ?? -1] ? x.T3.ou(e.p) : x.V.j[e.p].pos, e.n); Sons.joue('or'); await av; x.A[e.p].bord = 0; scores(); Sons.joue('trouve'); dit(e.p, e.n > 1 ? `${e.n} étoiles à l’abri` : 'Une étoile à l’abri'); await attends(1100); },
      async ombres(e) { if (e.plonge) Sons.joue('bulle'); await W()?.ombres?.(e.l, e.plonge); },
      async ombre(e) { const b = e.k === 'bete'; T3()?.suivre(e.p); bandeau(''); Sons.joue(b ? 'vent' : 'surprise'); await W()?.rencontre?.(e.c, e.k, e.n); await pop(`<div class="mystere ombreI ${e.k}">${b ? VOUIVRE : CARPE}</div>`, b ? 'La vouivre !' : 'La carpe de lune !', b ? e.n ? `Elle happe la moitié des Batzen de ${nom(e.p)} : ${e.n}.` : `Elle fouille la barque de ${nom(e.p)}. Rien. Elle soupire.` : `${nom(e.p)} reçoit 10 Batzen et un cadeau.`, { son: b ? 'boum' : 'objet', c: coul(e.p), ms: 2700 }); },
      async tourbillon(e) { Sons.joue('vent'); dit(e.p, 'Dans le tourbillon !'); await attends(700); },
      async abordage(e) { bandeau(''); Sons.joue('des'); const c = (p, n) => `<div class="duelliste ${e.g === p ? 'gagne' : ''}" style="--c:${coul(p)}">${tete(p)}<b>${esc(nom(p))}</b><em>${n}</em></div>`; await annonce(`<div class="duel"><h3>À l’abordage !</h3><div>${c(e.p, e.a)}${c(e.q, e.b)}</div><p>${e.et ? `${esc(nom(e.g))} prend une étoile !` : `${esc(nom(e.g))} prend ${M.DUEL} Batzen.`}</p></div>`, 3600); if (e.et) { const g = e.g, v = g === e.p ? e.q : e.p; x.A[g].et++; x.A[g].bord++; x.A[v].et--; x.A[v].bord--; W()?.bord?.(g, x.A[g].bord); W()?.bord?.(v, x.A[v].bord); scores(); T3()?.eclat(g); Sons.joue('etoile'); } },
      /* forêt */
      async arbre(e) { await pop(img('ent0'), 'Accroche-toi !', '« Je plie, je plie… et je lâche. »', { son: 'vent', ms: 1700, c: coul(e.p) }); },
      async marmotte(e) { W()?.roule?.(); await pop('<div class="mystere">!</div>', 'Des marmottes !', `Elles sifflent, et les troncs roulent. Tout l’étage descend : ${e.l.map(nom).join(', ')}.`, { son: 'boum', ms: 3000, c: coul(e.p) }); },
      async ronces(e) { Sons.joue('faute'); dit(e.p, 'Aïe, des ronces !'); await attends(700); },
      async sentier(e) { await pop(img('hirondelle0'), 'Le sentier caché', `« Par ici. Et pas un mot aux autres. » Une étoile attend ${nom(e.p)} au bout.`, { son: 'surprise', c: coul(e.p) }); },
      async secret(e) { x.A[e.p].et++; scores(); T3()?.pose(e.p, 2); T3()?.eclat(e.p); await pop(tete(e.p), 'L’étoile du sentier !', `${nom(e.p)} la cueille, gratuitement.`, { son: 'etoile', c: coul(e.p) }); T3()?.pose(e.p, 0); }
    };
  }
  // Bandeau pendant une décision
  const attente = (v, nom) => { const q = nom(v.p); return { invest: `${q} place des Batzen ?`, luge: `Où glisse ${q} ?`, voleur: `${q} cherche le voleur`, halte: `${q} descend du train ?`, cap: `Où navigue ${q} ?`, arbre: `${q} grimpe dans l’arbre ?`, classe: `${q} choisit le mini-jeu` }[v.phase]; };
  const PHASES = ['invest', 'luge', 'voleur', 'halte', 'cap', 'arbre'];

  /* ---------- Téléphone ---------- */
  function manette(x) {
    const { b, nom } = x, V = () => x.V, moi = () => x.moi, J = () => x.V.j[x.moi], repos = t => x.repos(t), E = n => `<span class="etN">${Tele.etoile.repeat(n)}</span>`;
    // Ce que donne un placement : qui serait devant ?
    const suite = (k, n) => { const v = V().inv[k], a = v[moi()] + n, m = Math.max(-1, ...v.filter((_, p) => p !== moi())), q = v.findIndex((y, p) => p !== moi() && y === m), pat = V().pat[k]; return pat === moi() ? 'Tu gardes la tête' : m <= 0 || a > m ? 'Tu deviens propriétaire' : `Encore ${m + 1 - a} pour dépasser ${nom(q)}`; };
    const parts = k => { const v = V().inv[k], m = Math.max(1, ...v); return `<div class="partsV">${v.map((n, p) => `<div class="${V().pat[k] === p ? 'patron' : ''}" style="--c:${MA[V().j[p].maison].col};--q:${n / m}"><b>${n}</b><i></i><span>${nom(p)}</span></div>`).join('')}</div>`; };
    return {
      invest() { const v = V(), k = v.k, c = M.PL.COMMERCES[k], t = M.PL.total(v, k); if (v.p !== moi()) return repos(`${nom(v.p)} regarde la vitrine.`); return `<h2>${c.nom}</h2><p class="bourse">Vaut ${Tele.etoile} ${Math.max(1, v.niv[k])} · tu as <b>${J().or}</b> ${Tele.piece}</p>${parts(k)}<div class="misesV">${v.options.map((n, i) => b('investir', n, `<b>${i === v.options.length - 1 ? `Tout : ${n}` : n}</b><small>${suite(k, n)}</small>`, i ? '' : 'or')).join('')}</div>${b('investir', null, 'Ne rien placer', 'haut')}<p class="note">${t < 20 ? `2 étoiles dès 20 Batzen en tout. Il en manque ${20 - t}.` : t < 50 ? `3 étoiles dès 50 Batzen en tout. Il en manque ${50 - t}.` : 'Ce commerce est au plus haut.'}</p>`; },
      luge() { const v = V(); if (v.p !== moi()) return repos(`${nom(v.p)} monte dans la luge.`); return `<h2>Où te dépose la luge ?</h2><p class="bourse">Tu as <b>${J().or}</b> ${Tele.piece}</p><div class="gares">${v.options.map(k => { const q = v.pat[k]; return b('luge', k, `<b>${M.PL.COMMERCES[k].court}</b><small>${E(Math.max(1, v.niv[k]))}</small><small>${q < 0 ? 'libre' : q === moi() ? 'à toi' : `${nom(q)} · ${v.inv[k][q]}`}</small>`, q === moi() ? 'or' : ''); }).join('')}</div>${b('luge', null, 'Rester ici', 'haut')}`; },
      voleur() { const v = V(); if (v.p !== moi()) return repos(`${nom(v.p)} cherche le voleur.`); return `<h2>Où se cache le voleur ?</h2><img class="profM" src="img/prof-voleur0.webp" alt=""><p class="note">Bonne réponse : 20 Batzen. Un seul essai.</p>${v.options.map(w => b('fouiller', w, M.PL.WAGONS[v.wagons[w]].nom, 'large haut')).join('')}`; },
      halte() { const v = V(); if (v.p !== moi()) return repos(`${nom(v.p)} hésite à descendre.`); return `<h2>Le train s’arrête en gare</h2><p>Une étoile brille sur le quai. Tu descends la chercher ?</p>${b('halte', true, `<b>Descendre</b><small>Une chance sur deux : une étoile gratuite. Sinon, retour au dernier wagon.</small>`, 'or haut')}${b('halte', false, 'Rester à bord', 'haut')}`; },
      arbre() { const v = V(), n = M.PL.prixArbre(v); if (v.p !== moi()) return repos(`${nom(v.p)} parle au vieil arbre.`); return `<h2>Le vieil arbre te tend une branche</h2><p class="bourse">Tu as <b>${J().or}</b> ${Tele.piece}</p>${b('arbre', true, `<b>${n ? `Grimper pour ${n} Batzen` : 'Grimper gratuitement'}</b><small>${Tele.etoile} à ${M.DIST[v.vers][v.etoile]}, un étage plus haut</small>`, 'or haut')}${b('arbre', false, `Continuer à pied<small>${Tele.etoile} à ${M.DIST[J().pos][v.etoile]}, encore ${v.reste} pas</small>`, 'haut')}`; },
      cap() {
        const v = V(), a = J().pos, d = c => M.DIST[a][c], ok = new Set(v.options); if (v.p !== moi()) return repos(`${nom(v.p)} tient la barre.`); const l = [], aj = (c, h, or) => { if (ok.has(c) && !l.some(q => q.c === c)) l.push({ c, h, or }); };
const gel = v.nuit === 'gel', OM = gel ? [] : v.ombres; v.etoiles.forEach(e => aj(e.c, `${Tele.etoile} Pêcher l’étoile`, 1)); OM.forEach(o => aj(o.c, `<span>${o.k === 'bete' ? 'La vouivre' : o.k === 'lune' ? 'La carpe de lune' : 'Une ombre'}</span> <small>${o.k === 'bete' ? 'elle prend la moitié des Batzen' : o.k === 'lune' ? '10 Batzen et un cadeau' : 'cadeau ou créature ?'}</small>`)); v.j.forEach((j, p) => { if (p !== moi() && M.CASES[j.pos].type !== 'ponton') aj(j.pos, `<span>Aborder ${nom(p)}</span> <small>${j.bord ? `${j.bord} étoile${s(j.bord)} à bord` : 'rien à bord'}</small>`); }); M.CASES.forEach((k, c) => { if (k.type === 'ponton') aj(c, `<span>${k.bout ? M.PL.bout[k.bout].nom : 'Ponton'}</span> <small>${J().bord ? 'étoiles à l’abri' : 'à l’abri'}</small>`); });
        const pres = f => v.options.filter(f).sort((p, q) => d(p) - d(q))[0]; [[c => v.capsules.includes(c), 'Sac surprise'], [c => M.CASES[c].type === 'surprise', 'Case surprise'], [c => M.CASES[c].type === 'tourbillon', 'Tourbillon : +8 Batzen'], [c => M.CASES[c].type === 'or', `Case dorée : +${M.OR} Batzen`]].forEach(([f, t]) => { const c = pres(f); if (c != null) aj(c, `<span>${t}</span>`); });
        const K = new Map(M.CASES.map((k, c) => [k.r + ',' + k.c, c])), carte = Array.from({ length: M.LIGNES * M.COLS }, (_, i) => { const c = K.get((i / M.COLS | 0) + ',' + i % M.COLS); if (c == null) return '<i class="terre"></i>'; const k = M.CASES[c], q = v.j.findIndex(j => j.pos === c), in_ = v.ombres.some(o => o.c === c) ? '<em class="sil">?</em>' : v.etoiles.some(e => e.c === c) ? Tele.etoile : q >= 0 ? `<u style="background:${MA[v.j[q].maison].col}"></u>` : ''; return `<button class="t-${k.type}" data-a="cap" data-g="${c}" aria-label="Case ${i + 1}" ${ok.has(c) ? '' : 'disabled'}>${in_}</button>`; }).join('');
        return `<h2>${v.etape ? `Encore ${v.reste} case${s(v.reste)}. On continue ?` : `Jusqu’à ${v.reste} case${s(v.reste)}. Cap sur…`}</h2>${v.etape ? b('cap', a, 'S’arrêter ici', 'or haut') : ''}<div class="capsL">${l.slice(0, 8).map(q => b('cap', q.c, `${q.h}<em>${d(q.c)}</em>`, q.or ? 'or' : '')).join('')}</div><div class="carteL" style="--n:${M.COLS}">${carte}</div><p class="note">Touche une case claire. S’il te reste des cases à l’arrivée, tu peux repartir. « ? » : une ombre.</p>${v.etape ? '' : b('cap', a, 'Rester ici')}`;
      }
    };
  }

  /* ---------- Règles et histoire ---------- */
  const REGLES = {
    village: ['Passe devant un commerce pour y placer des Batzen. La maison qui a placé le plus en est propriétaire.', 'Un commerce vaut 1 étoile, puis 2 dès 20 Batzen placés en tout, toutes maisons confondues, et 3 dès 50. On peut donc te le reprendre jusqu’au bout.', 'La luge te dépose où tu veux, la grand-tante place pour toi, et le gobelin pique dans la part des autres.'],
    train: [`Remonte du dernier wagon à la locomotive. Le chef de train y vend une étoile pour ${M.PRIX} Batzen, puis tu repars de l’arrière.`, 'Le couloir a des boutiques. Le toit est plus court, mais gare aux tunnels.', 'Un sort peut envoyer le wagon de tête en queue de train, avec tout le monde dedans.'],
    lac: ['Le dé donne une portée : choisis où aller, puis repars s’il te reste des cases. Passe sur une étoile pour la pêcher. Après chaque bateau, le courant la pousse d’une case, dans le sens de sa flèche.', 'Une étoile à bord peut être volée : arrête-toi sur un autre bateau pour l’aborder, la plus haute au dé en prend une. Un ponton met tes étoiles à l’abri dans son phare.', 'Deux ombres pareilles suivent les bateaux. L’une est la carpe de lune : 10 Batzen et un cadeau. L’autre est la vouivre : elle prend la moitié des Batzen. Après chaque rencontre, elles plongent et se mélangent.'],
    foret: [`Quatre étages, du sous-bois au village suspendu. Passe sur l’étoile avec ${M.PRIX} Batzen pour l’acheter. Elle change ensuite de place.`, 'Pour 5 Batzen, un vieil arbre te catapulte à l’étage du dessus.', 'Les marmottes renvoient tout un étage en bas. Et un sentier caché mène à une étoile gratuite.']
  };
  const regles = () => Object.entries(REGLES).map(([k, l]) => `<h3>${M.PLATEAUX[k].nom}</h3><ul>${l.map(t => `<li>${t}</li>`).join('')}</ul>`).join('');
  const P = (n, pose = 0) => `<img src="img/prof-${n}${pose}.webp" alt="">`, boites = l => `<div class="jetonsR">${l.map(([c, t]) => `<b class="c ${c}">${t}</b>`).join('')}</div>`;
  // Trois ou quatre scènes propres au plateau, à la place de l'histoire du château
  function histoire(k, j, et) {
    const { sprite } = Avatars, eleves = (y, h = 44) => j.map((q, i) => ['m' + i, sprite(q.perso, 2), 17 + i * 22, h, { bas: y, c: 'saute', d: i * 160 }]), g = (n, pose = 0, x = 13, h = 50) => [n, P(n, pose), x, h], vente = (t, b = 46) => ['r', `<div class="venteR">${et}<b>${t}</b></div>`, 60, 26, { bas: b, c: 'saute' }];
    return {
      village: [
        { d: 'village', titre: 'Le village aux étoiles', son: 'manche', t: 'Quelques étoiles ont franchi le mur du château. Elles se sont posées sur les enseignes du village, bien au chaud.' },
        { d: 'place', qui: 'gobelins', a: [g('gobelins', 0, 24, 56), g('furrer', 2, 74, 58)], t: '« Une étoile sur une enseigne appartient au patron. Et le patron, c’est celui qui a mis le plus de Batzen. C’est dans le contrat. Page neuf. »' },
        { d: 'village', qui: 'gobelins', mode: 1, titre2: '1. Placer', a: [g('gobelins'), ['r', boites([['or', '5'], ['or', '10'], ['or', '20']]), 60, 16, { bas: 50, c: 'saute' }]], t: '« Passe devant un commerce, place ce que tu veux. Celui qui a mis le plus prend l’étoile. Tant qu’il reste devant, bien sûr. »' },
        { d: 'village', qui: 'gobelins', mode: 1, titre2: '2. Agrandir', son: 'etoile', a: [g('gobelins'), vente('20 → 2 · 50 → 3')], t: '« Dès 20 Batzen placés en tout, le commerce vaut deux étoiles. Dès 50, trois. Peu importe qui a payé. J’adore cette règle. »' },
        { d: 'village', qui: 'tante', mode: 1, titre2: '3. Les coups de pouce', a: [g('tante'), g('voleur', 0, 60, 40), g('furrer', 2, 84, 46)], t: '« La luge t’emmène où tu veux. Moi, je place 15 Batzen pour toi. Et le petit vert, là, il se sert chez les autres. Méfie-toi de lui, mon petit. »' }
      ],
      train: [
        { d: 'train', titre: 'Le HMS Express', son: 'cloche', t: 'Une poignée d’étoiles a sauté dans le dernier train. Il roule toute la nuit, sans terminus.' },
        { d: 'train', qui: 'chef', a: [g('chef', 0, 28, 60), ...eleves(22, 34).slice(1)], t: '« Billets, s’il vous plaît. Les étoiles ? Dans ma locomotive. Il faudra remonter tout le train. »' },
        { d: 'couloir', qui: 'chef', mode: 1, titre2: '1. Remonter le train', son: 'etoile', a: [g('chef'), vente(`= ${M.PRIX} <i class="piece"></i>`)], t: `« Une étoile, ${M.PRIX} Batzen. Après l’achat, vous repartez du dernier wagon. C’est le règlement, et ça fait du monde dans les couloirs. »` },
        { d: 'couloir', qui: 'chef', mode: 1, titre2: '2. Couloir ou toit', son: 'vent', a: [g('chef'), g('epicerie', 0, 52, 42), g('voleur', 0, 80, 34)], t: '« Dans le couloir, des boutiques, et un voleur à trouver. Sur le toit, c’est plus court. Mais si vous vous arrêtez sous un tunnel, vous repartez de l’arrière. »' },
        { d: 'train', qui: 'chef', mode: 1, titre2: '3. Le wagon qui saute', a: [g('chef'), g('porteur', 0, 62, 42)], t: '« Parfois, le wagon de tête passe en queue, avec ses passagers. Je n’ai jamais compris comment. Je siffle, c’est tout. »' }
      ],
      lac: [
        { d: 'lac', titre: 'La nuit du lac', son: 'manche', t: 'D’autres étoiles sont tombées dans le lac, juste sous le château. Elles flottent. Elles dérivent. Elles sont assez contentes.' },
        { d: 'lac', qui: 'gisler', a: [g('gisler', 0, 26, 58), g('fridolin', 0, 78, 44)], t: '« Prenez chacun une barque. Et ne tapez pas sur la coque. Il y a quelqu’un, là-dessous. »' },
        { d: 'lac', qui: 'gisler', mode: 1, titre2: '1. Pêcher', son: 'etoile', a: [g('gisler'), ['e1', `<div class="venteR">${et}</div>`, 44, 14, { bas: 40, c: 'flotte' }], ['e2', `<div class="venteR">${et}</div>`, 64, 18, { bas: 34, c: 'flotte' }], ['e3', `<div class="venteR">${et}</div>`, 84, 12, { bas: 44, c: 'flotte' }]], t: '« Le dé dit jusqu’où tu peux ramer. Passe sur une étoile, elle est à toi, gratuitement. Après chaque bateau, le courant la pousse d’une case. Suis sa flèche. »' },
        { d: 'lac', qui: 'gisler', mode: 1, titre2: '2. Aborder', son: 'des', a: [g('gisler', 2), ['m0', sprite(j[0].perso, 3), 50, 44, { c: 'saute' }], ['m1', sprite(j[1].perso, 3), 78, 44, { c: 'saute', d: 200 }]], t: '« Une étoile à bord n’est pas une étoile gardée. Arrête-toi sur un autre bateau, et le dé décide. Pour la mettre à l’abri, touche un ponton. »' },
        { d: 'lac', qui: 'gisler', mode: 1, titre2: '3. Les deux ombres', son: 'boum', a: [g('gisler'), ['o1', `<div class="ombreH">${OMBRE}</div>`, 48, 20, { bas: 36, c: 'flotte' }], ['o2', `<div class="ombreH">${OMBRE}</div>`, 78, 20, { bas: 44, c: 'flotte', d: 500 }]], t: '« Il y a deux ombres, là-dessous. L’une est la carpe de lune : elle offre 10 Batzen et un cadeau. L’autre est la vouivre : elle prend la moitié de ta bourse. Et moi non plus, je ne les distingue pas. »' }
      ],
      foret: [
        { d: 'foret', titre: 'La forêt suspendue', son: 'surprise', t: 'Les dernières étoiles se sont prises dans les branches, au-dessus du village du peuple oiseau.' },
        { d: 'oiseau', qui: 'granduc', a: [g('granduc', 0, 28, 62), g('geai', 0, 72, 54)], t: '« Vous montez, vous prenez votre étoile, vous redescendez. Et vous ne réveillez pas les marmottes. »' },
        { d: 'foret', qui: 'hirondelle', mode: 1, titre2: '1. Grimper', son: 'etoile', a: [g('hirondelle'), vente(`= ${M.PRIX} <i class="piece"></i>`)], t: `« Quatre étages, et une étoile quelque part. ${M.PRIX} Batzen, et elle est à toi. Ensuite, elle change de branche. »` },
        { d: 'foret', qui: 'ent', mode: 1, titre2: '2. Les vieux arbres', son: 'vent', a: [g('ent', 0, 14, 60), ['m0', sprite(j[0].perso, 2), 62, 40, { bas: 40, c: 'saute' }]], t: '« Cinq Batzen, et je te lance à l’étage du dessus. Je suis vieux. Je vise encore très bien. »' },
        { d: 'foret', qui: 'hirondelle', mode: 1, titre2: '3. Attention en marchant', son: 'boum', a: [g('hirondelle')], t: '« Les ronces piquent la bourse. Les marmottes envoient tout l’étage en bas. Et si tu trouves le point d’exclamation… chut. »' }
      ]
    }[k];
  }
  const NOMS = { tante: 'La grand-tante de l’Oberland', chef: 'Le chef de train', gisler: 'Professeur Gisler', granduc: 'Le chef Grand-Duc', hirondelle: 'La messagère Hirondelle', ent: 'Un vieil arbre' };

  /* ---------- Choix du plateau ---------- */
  const menu = () => `<h2>Où joue-t-on ce soir ?</h2><div class="plateaux">${Object.entries(M.PLATEAUX).map(([k, p]) => `<button data-pl="${k}"><img src="img/${IMG[k]}.webp" alt=""><span><b>${p.nom}</b><em>${p.but}</em><small>${p.d}</small></span></button>`).join('')}</div>`;
  return { fiche, tele, attente, PHASES, manette, regles, histoire, NOMS, menu };
})();
