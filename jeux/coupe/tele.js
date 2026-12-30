// TÉLÉ : ce que tout le monde voit. Reçoit des événements (un par un) et la vue publique V (sans secret).
const Tele = (() => {
  const $ = s => document.querySelector(s), M = Moteur, { esc, sprite, plume } = Avatars, MA = M.MAISONS;
  const attends = ms => new Promise(r => setTimeout(r, ms));
  let T3 = null, T3pl = '', V = null, A = null, vivant = 0, acteur = -1, pot = 0, nuit = ''; // A : scores affichés pendant l'animation
  const maj = (el, h) => { if (el.dataset.h !== h) { el.dataset.h = h; el.innerHTML = h; return true; } };
  const J = p => V.j[p], coul = p => MA[J(p).maison].col, nom = p => J(p).nom, tete = p => `<div class="tete" style="--c:${coul(p)}">${sprite(J(p).perso)}</div>`;
  const carte21 = (c, i = 0) => { const e = M.ENSEIGNES[Math.floor(c / 13)], n = c % 13, f = n > 9 ? ['furrer2', 'dufaux0', 'meylan0'][n - 10] : ''; return `<div class="c21 ${f ? 'fig' : ''}" style="--e:${e.col};--i:${i}" title="${M.RANGS[n]}, ${e.nom}"><b>${n ? M.RANGS[n] : 'A'}<i>${e.s}</i></b>${f ? `<img src="img/prof-${f}.webp" alt="">` : `<span>${n ? e.s : '<u>' + e.s + '</u>'}</span>`}</div>`; };
  const etoile = '<svg class="et" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 1.500 3.200 6.900 7.500.9-5.500 5.200 1.400 7.500L12 18.300 5.400 22l1.400-7.500L1.300 9.300l7.500-.9z"/></svg>', piece = '<i class="piece"></i>';

  /* ---------- Annonces au centre ---------- */
  let sauter = null;
  function annonce(html, ms, son, v) {
    const a = $('#annonce'), n = vivant; if (son) Sons.joue(son, v); a.innerHTML = html; a.hidden = false; const t0 = performance.now();
    return new Promise(r => { const fin = f => { if (!f && performance.now() - t0 < 350) return; clearTimeout(t); sauter = null; if (n === vivant) { a.hidden = true; a.innerHTML = ''; } r(); }, t = setTimeout(() => fin(1), ms); sauter = fin; });
  }
  const lecture = t => Math.min(5200, 1200 + t.length * 42);
  const pop = (img, titre, txt, o = {}) => { const ms = o.ms || lecture(titre + txt); return annonce(`<div class="pop" ${o.c ? `style="--c:${o.c}"` : ''}>${img}<div><h3>${esc(titre)}</h3><p>${esc(txt)}</p></div><i class="barre" style="animation-duration:${ms}ms"></i></div>`, ms, o.son, o.v); };
  const prof = (n, pose = 0) => `<img class="prof" src="img/prof-${n}${pose}.webp" alt="">`;
  const bandeau = (t, c = '') => { const b = $('#bandeau'); b.innerHTML = t; b.style.setProperty('--c', c || 'var(--or2)'); b.classList.toggle('la', !!t); };

  /* ---------- Table et scores ---------- */
  async function ouvrir(v) {
    vivant++; rendu = false; V = v; A = JSON.parse(JSON.stringify(v.j)); fermerCours(); $('#fin').hidden = true; $('#annonce').hidden = true; bandeau('');
    try { await Promise.all(['800 40px "Alegreya Sans"', '700 20px "Alegreya Sans"'].map(f => document.fonts.load(f))); } catch {}
    M.monte(v.plateau); if (T3 && T3pl !== M.plateau) { T3.fin(); T3 = null; } T3pl = M.plateau; if (!T3) T3 = Table3D.make($('#table'), { M, touche: x => toucher(x) }); $('#ecran').classList.toggle('sans3d', !T3);
    T3?.marche(true); T3?.pions(v.j); if (!M.PL) T3?.poserSalles(v.salles); T3?.monde?.maj?.(v); T3?.portee(); T3?.poserPieges(v.pieges); T3?.poserSacs(v.capsules); pot = v.pot; nuit = v.nuit; if (v.etoile >= 0) T3?.poserEtoile(v.etoile); T3?.choix(); T3?.des(false); scores(); marges(); peindre(v);
  }
  function marges() { if (!T3) return; const h = $('#hud').getBoundingClientRect(), e = $('#ecran').getBoundingClientRect(), haut = h.width > e.width * .6; const m = $('#manette').getBoundingClientRect(), fl = $('#jeu').classList.contains('plein') && document.body.classList.contains('m-local') && m.width > 0, bas = fl && e.height > e.width; T3.marges(haut ? 4 : Math.max(0, h.right - e.left) + 4, fl && !bas ? e.right - m.left + 6 : 6, haut ? h.bottom - e.top : 8, bas ? e.bottom - m.top + 6 : 8); }
  addEventListener('resize', () => [0, 300].forEach(t => setTimeout(marges, t)));
  { const o = new ResizeObserver(() => requestAnimationFrame(marges)); ['#ecran', '#manette'].forEach(q => o.observe($(q))); }
  function scores() { $('#hud').hidden = !!V.mini;
    const rg = p => 1 + A.filter(q => q.et > A[p].et || (q.et === A[p].et && q.or > A[p].or)).length;
    $('#tours').innerHTML = `<small>Tour</small> <b>${V.tour}</b><small> sur ${V.tours}</small>${M.PL ? '' : `<span title="Marmite des cuisines"><i class="marm"></i>${pot}</span>`}`; const nu = $('#nuit'); nu.hidden = !nuit; if (nuit) nu.innerHTML = `<b>${esc(M.NUITS[nuit].nom)}</b> ${esc(M.NUITS[nuit].txt)}`;
    maj($('#plaques'), V.j.map((j, p) => `<div class="plaque ${acteur === p ? 'actif' : ''} ${j.abs ? 'absent' : ''}" data-p="${p}" style="--c:${coul(p)}">${tete(p)}<div class="qui"><b>${esc(j.nom)}</b><span class="val">${etoile}<em>${A[p].et}</em>${piece}<em>${A[p].or}</em>${A[p].bord ? `<i class="bordI" title="Étoiles à bord, à mettre à l’abri">${A[p].bord}</i>` : ''}</span></div><span class="rg r${rg(p)}">${rg(p)}<sup>${rg(p) === 1 ? 'er' : 'e'}</sup></span><div class="objs">${A[p].objets.map(o => `<i class="obj o-${o}" title="${M.OBJETS[o].nom}"></i>`).join('')}${V.j[p].colle ? '<i class="obj o-fondue colle" title="Dé englué : 1 à 4"></i>' : ''}</div></div>`).join(''));
  }
  function gagne(p, n, court) {
    A[p].or += n; scores(); const f = document.createElement('b'), pl = document.querySelector(`.plaque[data-p="${p}"]`), e = $('#ecran').getBoundingClientRect(); f.className = n > 0 ? 'plus' : 'moins'; f.textContent = (n > 0 ? '+' : '−') + Math.abs(n);
    if (T3 && $('#cours').hidden) { const [x, y] = T3.ecran(p); f.style.left = x + 'px'; f.style.top = y + 'px'; } else if (pl) { const r = pl.getBoundingClientRect(); f.style.left = r.right - e.left + 'px'; f.style.top = r.top - e.top + 'px'; }
    $('#flotte').append(f); setTimeout(() => f.remove(), 1500); if (!court) Sons.joue(n > 0 ? 'or' : 'perte');
  }

  /* ---------- Événements du château ---------- */
  const E = {
    async manche(e) {
      nuit = ''; T3?.monde?.geler?.(false); scores(); T3?.choix(); T3?.suivre(-1); T3?.actif(-1); await annonce(`<div class="gros"><small>${e.dernier ? 'Dernier tour' : `Tour ${e.n} sur ${V.tours}`}</small>${e.dernier ? 'L’aube approche' : Recit.heure(e.n, V.tours)}</div>`, 1900, 'manche');
      if (e.dernier) return pop(prof('grison', 3), 'La directrice', '« Le jour se lève. Une étoile qui n’est pas rapportée à temps reste au château. Dernier tour. »');
    },
    async nuit(e) { nuit = e.k; T3?.monde?.geler?.(nuit === 'gel'); const n = M.NUITS[e.k]; scores(); await pop(`<img class="prof" src="img/prof-${n.qui}.webp" alt="">`, n.nom, n.txt, { son: 'surprise', ms: 3600 }); },
    async tour(e) { acteur = e.p; scores(); T3?.actif(e.p); T3?.suivre(e.p); T3?.pose(e.p, 0); T3?.des(true, 1, V.j[e.p].colle && V.p === e.p ? 4 : 10); Sons.joue('tour', J(e.p).maison); bandeau(`${tete(e.p)}<b>À ${esc(nom(e.p))} de jouer</b>`, coul(e.p)); await attends(650); },
    async de(e) { bandeau(''); if (T3) { if (!e.choisi) { Sons.joue('des'); await T3.lance(e.des); } else T3.des(false); } await annonce(`<div class="gros de">${e.des.length > 1 || e.plus ? `<small>${e.des.join(' + ')}${e.plus ? ` + ${e.plus} de Rivella` : ''}</small>` : ''}${e.total}</div>`, 750); T3?.des(false); },
    async pas(e) { T3?.choix(); T3?.des(false); Sons.joue('pas', e.reste); compteur(e.p, e.reste); T3?.suivre(e.p); await (T3?.pas(e.p, e.c) ?? attends(200)); if (!T3) plat(); if (!e.reste) compteur(); },
    async or(e) { gagne(e.p, e.n); await attends(['surprise', 'fantome', 'duel', 'gloria'].includes(e.motif) ? 250 : 550); },
    async vent(e) { Sons.joue('vent'); bandeau(`${tete(e.p)}<b>${M.PL ? esc(M.PL.vent) : 'Courant d’air'} !</b>`, coul(e.p)); await attends(500); },
    async salle(e) {
      const s = M.SALLES[e.salle], q = nom(e.p), dit = t => bandeau(`${tete(e.p)}<b>${esc(t)}</b>`, coul(e.p)); Sons.joue(e.salle === 'toilettes' ? 'fantome' : 'entre');
      if (e.salle === 'toilettes') return pop('<img class="prof" src="img/prof-fantome0.webp" alt="">', s.nom, `Le fantôme veut bien voler pour ${q}. Des Batzen, ou même une étoile.`);
      if (e.salle === 'cuisine') return pop('<img class="prof" src="img/prof-cuisine0.webp" alt="">', 'La marmite !', `« Allez, sers-toi ! » ${q} vide la marmite : ${e.pot} Batzen.`);
      if (e.salle === 'gare') return pop('<img class="prof" src="img/prof-gare0.webp" alt="">', s.nom, `« En voiture ! » Pour ${M.TRAIN} Batzen, le train dépose ${q} où il faut.`);
      dit(e.salle === 'trophees' ? 'Prime de la salle des trophées' : e.salle === 'infirmerie' ? `L’infirmière soigne ${q}` : e.salle === 'observatoire' ? 'Le télescope effraie l’étoile !' : e.salle === 'cour' ? `${q} ramasse de la neige` : e.salle === 'salle' ? 'Goûter à la Grande salle' : e.salle === 'biblio' ? `${q} fouille la bibliothèque` : s.jeux ? `${q} arrive en ${s.nom}` : `${q} devant : ${s.nom}`); await attends(550);
    },
    async inscrit(e) { Sons.joue('essai'); bandeau(`${tete(e.p)}<b>Cours possible : ${esc(M.matiere(e.salle))}</b>`, coul(e.p)); await attends(450); },
    async boutique(e) { Sons.joue('entre'); bandeau(`${tete(e.p)}<b>${esc(M.comptoir(V, e.salle).nom)}</b>`, coul(e.p)); await attends(500); },
    async vitrine(e) { bandeau(`${tete(e.p)}<b>${e.plein ? 'Boutique : le sac est déjà plein' : 'Boutique : pas assez de Batzen'}</b>`, coul(e.p)); await attends(900); bandeau(''); },
    async achat(e) { A[e.p].objets.push(e.o); gagne(e.p, -e.prix, 1); etal(); const o = M.OBJETS[e.o]; await pop(`<i class="obj grand o-${e.o}"></i>`, o.nom, `${nom(e.p)} l’achète pour ${e.prix} Batzen.`, { son: 'or', ms: 1900, c: coul(e.p) }); },
    async train(e) { bandeau(''); await pop('<img class="prof" src="img/prof-gare0.webp" alt="">', 'En voiture !', `Direction : ${M.SALLES[e.salle].nom}.`, { son: 'entre', ms: 1700 }); },
    async pot(e) { pot = e.n; scores(); },
    async sacs(e) { T3?.poserSacs(e.l); await attends(250); },
    async ramasse(e) { T3?.poserSacs(V.wagons ? [] : V.capsules); T3?.eclat(e.p, '#d8a8ff'); Sons.joue('surprise'); await attends(350); },
    async plante(e) { T3?.poserPieges(V.pieges); Sons.joue('objet'); await attends(700); },
    async croque(e) { T3?.eclat(e.p, '#8df0a4'); await pop('<i class="obj grand o-gloria"></i>', 'Gloria a faim !', `La plante de ${nom(e.q)} attrape ${nom(e.p)}.`, { son: 'boum', c: coul(e.q), ms: 2300 }); T3?.poserPieges(V.pieges); },
    async bloque(e) { const l = A[e.p].objets; l.splice(l.indexOf('ricola'), 1); scores(); T3?.eclat(e.p, '#ffe26a'); await pop('<i class="obj grand o-ricola"></i>', 'Bien protégé !', `La Ricola de ${nom(e.p)} bloque le mauvais tour.`, { son: 'juste', c: coul(e.p), ms: 2400 }); },
    async colle(e) { V.j[e.q].colle = true; scores(); T3?.eclat(e.q, '#ffd87a'); await pop('<i class="obj grand o-fondue"></i>', 'Ça colle !', `${nom(e.q)} ne fera que 1 à 4 au prochain dé.`, { son: 'bulle', c: coul(e.q), ms: 2300 }); },
    async saisie(e) { const l = A[e.q].objets; l.splice(l.indexOf(e.o), 1); A[e.p].objets.push(e.o); scores(); await pop(`<i class="obj grand o-${e.o}"></i>`, 'Saisi !', `${M.OBJETS[e.o].nom} passe de ${nom(e.q)} à ${nom(e.p)}.`, { son: 'perte', c: coul(e.p), ms: 2500 }); },
    async volEtoile(e) { A[e.p].or -= e.n; A[e.p].et++; A[e.q].et--; scores(); T3?.eclat(e.p); await pop('<img class="prof" src="img/prof-fantome0.webp" alt="">', 'Une étoile volée !', `${nom(e.p)} paie ${e.n} Batzen, et ${nom(e.q)} perd une étoile.`, { son: 'fantome', c: coul(e.p), ms: 4200 }); },
    async duel(e) { bandeau(''); Sons.joue('des'); const c = (p, n) => `<div class="duelliste ${e.g === p ? 'gagne' : ''}" style="--c:${coul(p)}">${tete(p)}<b>${esc(nom(p))}</b><em>${n}</em></div>`; await annonce(`<div class="duel"><h3>${V.salles[M.CASES[V.j[e.p].pos].place] === 'cour' ? 'Boules de neige !' : 'Duel !'}</h3><div>${c(e.p, e.a)}${c(e.q, e.b)}</div><p>${esc(nom(e.g))} prend ${M.DUEL} Batzen.</p></div>`, 3400); },
    async objet(e) { A[e.p].objets.push(e.o); scores(); const o = M.OBJETS[e.o]; await pop(`<i class="obj grand o-${e.o}"></i>`, o.nom, o.eff, { son: 'objet', c: coul(e.p) }); },
    async utilise(e) { const l = A[e.p].objets; l.splice(l.indexOf(e.o), 1); scores(); const o = M.OBJETS[e.o]; await pop(`<i class="obj grand o-${e.o}"></i>`, o.nom, `${nom(e.p)} l’utilise.`, { son: 'objet', ms: 1500, c: coul(e.p) }); if (e.o === 'chamois') T3?.des(true, 2, V.j[e.p].colle ? 4 : 10); else if (e.o !== 'rivella') T3?.des(false); },
    async surprise(e) { const s = M.SURPRISES[e.s]; bandeau(''); await pop('<div class="mystere">?</div>', s.nom, s.txt, { son: 'surprise', c: coul(e.p) }); },
    async salles(e) { Sons.joue('vent'); await (T3?.bougerSalles(e.salles) ?? attends(300)); await attends(400); },
    async vole(e) { Sons.joue('vent'); await (T3?.vole(e.l) ?? attends(300)); },
    async tropCher(e) { bandeau(`${tete(e.p)}<b>L’étoile ! Il manque ${e.manque} Batzen.</b>`, coul(e.p)); Sons.joue('perte'); await attends(1300); bandeau(''); },
    async etoile(e) { A[e.p].or -= e.prix; A[e.p].et++; scores(); T3?.pose(e.p, 2); T3?.eclat(e.p); await pop(tete(e.p), 'Une étoile !', `${nom(e.p)} l’achète pour ${e.prix} Batzen.`, { son: 'etoile', c: coul(e.p) }); T3?.pose(e.p, 0); },
    async etoilePlace(e) { if (V.tour < 1 || premier) { T3?.poserEtoile(e.c); return; } T3?.suivre(-1); await (T3?.volerEtoile(e.c) ?? 0); await attends(700); },
    async fantome(e) { await pop('<img class="prof" src="img/prof-fantome0.webp" alt="">', e.n ? `${e.n} Batzen volés` : 'Rien à voler', `De ${nom(e.q)} vers ${nom(e.p)}.`, { son: 'fantome' }); },
    async cloche() { acteur = -1; scores(); T3?.actif(-1); T3?.choix(); T3?.des(false); T3?.suivre(-1); etal(); bandeau(''); Sons.joue('cloche'); await annonce('<div class="gros"><small>Tout le monde en cours</small>La cloche sonne</div>', 2000); },
    async programme() {},
    async cours(e) { const g = M.JEUX[e.cle]; await annonce(`<div class="gros"><small>${V.mini ? 'Mini-jeux seuls' : e.horaire ? 'L’emploi du temps a parlé' : e.par >= 0 ? `Grâce à ${esc(nom(e.par))}` : ''}</small>${esc(M.matiere(g.cours))}</div>`, 1700, 'cours'); },
    async jeu() { await annonce('<div class="gros">C’est parti !</div>', 900, 'silence'); },
    async mention(e) { T3?.suivre(-1); if (!rendu) { rendu = true; await pop(prof('fridolin'), 'Fridolin, très gêné', '« Euh… il m’en restait deux dans le bonnet. Donnez-les à qui le mérite, moi je file ! »', { son: 'fantome' }); } const m = M.MENTIONS[e.k]; e.q.forEach(p => { A[p].et++; T3?.pose(p, 2); T3?.eclat(p); }); scores(); await pop(prof('grison', 2), m.nom, `${m.txt} : ${e.q.map(nom).join(' et ')}. Une étoile de plus !`, { son: 'etoile', ms: 4600 }); },
    async fin(e) { finale(e.podium); }
  };
  Object.assign(E, PlateauxUI.tele({ pop, annonce, bandeau, attends, tete, coul, nom, gagne, scores, prof, get T3() { return T3; }, get V() { return V; }, get A() { return A; } }));
  let premier = true, rendu = false;
  const compteur = (p, n) => { const f = $('#flotte'); let c = f.querySelector('.reste'); if (!n) return c?.remove(); if (!c) { c = document.createElement('b'); c.className = 'reste'; f.append(c); } c.textContent = n; const pos = () => { if (!c.isConnected || !T3) return; const [x, y] = T3.ecran(p); c.style.left = x + 'px'; c.style.top = y + 'px'; requestAnimationFrame(pos); }; if (!c.dataset.ok) { c.dataset.ok = 1; pos(); } };
  // Joue les événements, puis montre l'état final
  // Ce que vend la boutique, pour que toute la table voie
  function etal(v) { const el = $('#etal'); el.hidden = !v; if (!v) { delete el.dataset.h; return; } const J1 = v.j[v.p]; maj(el, `<img class="prof" src="img/prof-${M.comptoir(v, v.salle).img}0.webp" alt=""><div><h3>${esc(M.comptoir(v, v.salle).nom)}${v.nuit === 'soldes' ? ' <small>moitié prix</small>' : ''}</h3><ul>${v.options.map(({ o, prix }) => `<li class="${J1.or < prix ? 'cher' : ''}"><i class="obj o-${o}"></i><b>${esc(M.OBJETS[o].nom)}</b><em>${prix} ${piece}</em></li>`).join('')}</ul></div>`); }
  // Toucher le plateau : la case ou la salle s'explique. `choisir` rend true si le toucher était un choix de chemin.
  let choisir = () => false, tFiche;
  function toucher({ c, place }) {
    if (!V || $('#cours').hidden === false) return; if (c != null && choisir(c)) return; const f = $('#fiche'), k = M.CASES[c], s = M.PL ? null : k?.type === 'porte' ? V.salles[k.place] : place >= 0 ? V.salles[place] : null, ici = c != null ? V.j.filter(j => j.pos === c).map(j => j.nom) : [];
    let T = s ? [M.SALLES[s].nom, M.SALLES[s].txt] : c == null ? null : c === V.etoile ? ['L’étoile', `Passe dessus avec ${V.prixEt} Batzen pour l’acheter.`] : { or: ['Case dorée', `+${M.OR} Batzen si tu t’y arrêtes.`], vent: ['Courant d’air', `−${M.VENT} Batzen si tu t’y arrêtes. Ils tombent dans la marmite des cuisines.`], surprise: ['Surprise', 'Une carte au hasard, bonne ou mauvaise.'] }[k.type]; const Fp = M.PL && c != null && c !== V.etoile ? PlateauxUI.fiche(c, V) : null; if (Fp) { T = [...Fp]; } const g = V.pieges.find(x => x.c === c); if (T && V.capsules.includes(c)) T[1] += ' Un sac surprise flotte ici : passe dessus pour prendre un objet.';
    if (!T) { f.hidden = true; return; } f.innerHTML = `<b>${esc(T[0])}</b> ${esc(T[1])}${g ? ` <b>Attention :</b> Gloria, posée par ${esc(nom(g.p))}.` : ''}${ici.length ? ` <i>Ici : ${ici.map(esc).join(', ')}.</i>` : ''}`; f.hidden = false; clearTimeout(tFiche); tFiche = setTimeout(() => { f.hidden = true; }, 5500);
  }
  async function jouer(v, ev) {
    const n = vivant; V = v; M.monte(v.plateau); premier = v.tour === 1 && ev.some(e => e.t === 'manche' && e.n === 1);
    if (ev.some(e => ['manche', 'mention', 'fin'].includes(e.t))) fermerCours();
    if (v.phase !== 'boutique') etal(); for (const e of ev) { if (n !== vivant) return; if (e.t === 'j') bruit(e); else if (E[e.t]) await E[e.t](e); }
    if (n === vivant) { A = JSON.parse(JSON.stringify(v.j)); M.monte(v.plateau); peindre(v); }
  }

  /* ---------- Cours : mini-jeux ---------- */
  let ech = 0, tMs = 0;
  function fermerCours() { $('#fiche').hidden = true; Tuto.stop(); $('#cours').hidden = true; delete $('#cScene').dataset.h; $('#cScene').className = ''; T3?.marche(true); }
  function chrono(ms) { tMs = ms; ech = performance.now() + ms; }
  setInterval(() => { if ($('#cours').hidden || !V) return; const c = $('#chrono'); if (!c) return; const r = Math.max(0, Math.ceil((ech - performance.now()) / 1000)), on = V.phase === 'jeu' && ['vif', 'plaide', 'juge', 'fuite', 'traque', 'indice'].includes(V.jeu.sous) && !['plumes', 'malefice'].includes(V.jeu.cle) && tMs; c.hidden = !on; if (on && c.textContent !== String(r)) { c.textContent = r; c.classList.toggle('vite', r <= 10); if (r <= 5 && r > 0) Sons.joue('tic'); } }, 200);
  function bruit(e) {
    const G = V.jeu; if (!G) return; const k = e.k; if (Lot2.BRUIT[k]) return Sons.joue(Lot2.BRUIT[k], e.x);
    if (k === 'leve') Sons.joue('leve', e.c); if (k === 'main') Sons.joue('main'); if (k === 'vols') { Sons.joue('vent'); vols(); } if (k === 'faute' || k === 'boum') Sons.joue(k); if (k === 'go') Sons.joue('silence'); if (k === 'reussi') Sons.joue('trouve'); if (k === 'essai') Sons.joue(e.ok ? 'trouve' : 'essai'); if (k === 'ouvre') Sons.joue('cours'); if (k === 'pioche') Sons.joue('carte'); if (k === 'stop' || k === 'rep') Sons.joue('stop'); if (k === 'carte' || k === 'manche') Sons.joue('carte'); if (k === 'montre' || k === 'potions') Sons.joue('juste');
  }
  const points = (n, tot = 4) => `<span class="pts">${'<i class="plein"></i>'.repeat(n[0])}${'<i class="vide"></i>'.repeat(n[1])}${'<i></i>'.repeat(tot - n[0] - n[1])}</span>`;
  const C = {
    plumes: {
      titre: G => `Manche ${G.manche} sur ${G.manches}`,
      scene(G) {
        const b = `<div class="bougies" aria-label="${G.vies} bougies">${[0, 1, 2].map(i => `<i class="bougie ${i < G.vies ? '' : 'off'}"></i>`).join('')}</div>`, haut = G.pile.at(-1);
        const msg = G.chute ? (G.chute.p < 0 ? 'Personne n’a osé. La plus légère tombe.' : `Trop tôt, ${nom(G.chute.p)} ! Il restait`) + ' ' + G.chute.l.map(x => `${G.chute.p < 0 ? '' : 'le '}${x.c} (${nom(x.p)})`).join(', ') : G.sous === 'pause' ? 'Regardez vos plumes…' : G.sous === 'reussi' ? 'Toutes les plumes sont levées !' : 'Silence.';
        const pouls = G.bat ? `<div class="pouls ${G.sous === 'vif' ? 'la' : ''}"><i></i><span>Un battement, une plume</span></div>` : ''; return `<div class="hautP">${b}${pouls}</div><div class="escalier" style="--n:${Math.max(6, G.pile.length)}">${G.pile.map((x, i) => `<div class="une ${i === G.pile.length - 1 ? 'neuve' : ''}" style="--i:${i}">${plume(coul(x.p))}<b>${x.c}</b></div>`).join('') || '<p class="vide">La table est vide</p>'}</div><p class="dit ${G.chute ? 'mal' : ''}">${haut && !G.chute && G.sous === 'vif' ? `Dernière plume : <b>${haut.c}</b>` : esc(msg)}</p>`;
      },
      maison: (G, p) => !G.n[p] ? 'a fini' : G.sous === 'vif' && G.main_?.[p] ? ['', 'hésite…', 'va lever !'][G.main_[p]] : `${G.n[p]} plume${G.n[p] > 1 ? 's' : ''}`,
      signe: (G, p) => G.sous === 'vif' && G.n[p] ? G.main_?.[p] || 0 : 0
    },
    code: {
      titre: G => G.presse && G.sous === 'vif' ? 'Un écrin est ouvert : dernière minute !' : 'Quatre couleurs, huit essais',
      scene: G => `<div class="ecrin">${[0, 1, 2, 3].map(i => G.secret ? plume(M.COULEURS[G.secret[i]].col) : `<div class="cache">?</div>`).join('')}</div><div class="grilles">${V.j.map((j, p) => `<div class="grille" style="--c:${coul(p)}">${Array.from({ length: 8 }, (_, i) => G.essais[p][i] ? points(G.essais[p][i].n) : '<span class="pts rien"></span>').join('')}</div>`).join('')}</div>`,
      maison: (G, p) => G.trouve.includes(p) ? `ouvert en ${G.essais[p].length} essai${G.essais[p].length > 1 ? 's' : ''}` : G.essais[p].length >= 8 ? 'plus d’essais' : `essai ${G.essais[p].length + 1}`
    },
    dose: {
      titre: G => `Potion ${G.manche} sur ${G.manches} · 21 au plus`,
      scene: G => `<div class="chaudrons">${G.ch.map((c, p) => `<div class="chaudron ${c.etat}" style="--c:${coul(p)};--q:${Math.min(1, c.q / 21)}"><div class="main21">${c.tire.map(carte21).join('')}</div><div class="cuve"><i></i><b>${c.etat === 'boum' ? 'Boum !' : c.q}</b></div><p>${{ va: 'pioche…', trop: 'Trop ! Antidote ?', stop: 's’arrête', boum: 'zéro point', pile: '21 pile ! +5' }[c.etat]}</p></div>`).join('')}</div>`,
      maison: (G, p) => `total ${G.total[p]}${G.antidote[p] ? ' · <i class="fiole" title="Antidote disponible"></i>' : ''}`
    },
    balai: {
      titre: G => `Vol ${G.manche} sur ${G.manches} : ${M.VOLS[G.manche - 1].nom}`,
      scene: G => `<div class="falaise v${G.manche} ${G.x ? 'va' : ''}">${V.j.map((j, p) => `<div class="piste" style="--c:${coul(p)}"><i class="bord"></i><div class="volant" data-p="${p}">${sprite(j.perso)}<i class="balaiI"></i></div>${G.x ? `<b class="note21">${G.x[p] > 100 ? 'Chute !' : G.pts[p]}</b>` : ''}</div>`).join('')}</div>`,
      maison: (G, p) => G.x ? `${G.x[p] > 100 ? 'tombé' : `+${G.pts[p]}`} · ${G.total[p]}` : `${G.t[p] === null ? 'prend son élan' : 'a freiné'} · ${G.total[p]}`
    },
    proche: {
      titre: G => `Question ${G.n} sur ${G.max}`,
      scene(G) { const f = x => x.toLocaleString('fr-CH').replace(/[’']/g, '\u202f'); if (G.sous === 'vif') return `<div class="carte grandeQ">${esc(G.question[0])}<small>Réponse en ${esc(G.question[1])}</small></div>`; const l = V.j.map((_, p) => p).filter(p => G.rep[p] !== null).sort((a, b) => G.rep[a] - G.rep[b]), pl = l.map(p => ({ p, x: G.rep[p] })); let i = pl.findIndex(o => o.x > G.juste); if (i < 0) i = pl.length; pl.splice(i, 0, { p: -1, x: G.juste }); return `<div class="carte vue"><small>${f(G.juste)} ${esc(G.question[1])}</small>${esc(G.question[0])}</div><div class="regleN">${pl.map(o => o.p < 0 ? `<div class="vraiN"><b>${f(o.x)}</b><span>la vérité</span></div>` : `<div class="estN" style="--c:${coul(o.p)}">${tete(o.p)}<b>${f(o.x)}</b><span>${G.gagne[o.p] ? `+${G.gagne[o.p]}` : '0'}</span></div>`).join('')}</div>`; },
      maison: (G, p) => G.sous === 'vif' ? (G.rep[p] !== null ? 'a répondu' : 'réfléchit…') + ` · ${G.pts[p]}` : `+${G.gagne[p]} · ${G.pts[p]}`
    },
    frise: {
      titre: G => `Carte ${G.n} sur ${G.max}`,
      scene(G) { const v = G.sous === 'vif', D = M.DATES; return `<div class="carte ${v ? '' : 'vue'}"><small>${v ? 'Quand était-ce ?' : D[G.carte][0]}</small>${esc(D[G.carte][1])}</div><div class="frise">${G.ligne.map((x, i) => `${v ? `<i class="trou">${i + 1}</i>` : ''}<div class="date ${!v && i === G.mis ? 'neuve' : ''}"><b>${D[x][0]}</b><span>${esc(D[x][1])}</span></div>`).join('')}${v ? `<i class="trou">${G.ligne.length + 1}</i>` : ''}</div>`; },
      maison: (G, p) => G.sous === 'vif' ? (G.rep[p] !== null ? 'a répondu' : 'réfléchit…') + ` · ${G.pts[p]}` : `${G.juste?.[p] ? `+${G.gagne[p]}` : 'raté'} · ${G.pts[p]}`
    }
  };
  Object.assign(C, Lot2.tele({ coul, nom, tete, get V() { return V; } }));
  // Les quatre balais refont leur vol en même temps, puis freinent ou tombent
  function vols() {
    const G = V.jeu, v = M.VOLS[G.manche - 1], t0 = performance.now(), n = vivant, man = G.manche; const pas = () => {
      const l = document.querySelectorAll('#cScene .volant'); if (n !== vivant || !V.jeu || V.jeu.manche !== man || !l.length) return; const s = (performance.now() - t0) / 1000; let fini = true;
      l.forEach(e => { const p = +e.dataset.p, T = G.t[p], x = s < T ? 100 * (s / v.T) ** v.p : Math.min(G.x[p], 100 * (T / v.T) ** v.p + (G.x[p] - 100 * (T / v.T) ** v.p) * Math.min(1, (s - T) / .7)), ch = G.x[p] > 100 && x >= 100 ? Math.min(1, (s - v.T) / .9) : 0; if (s < Math.max(T, v.T) + 1.6) fini = false; e.style.setProperty('--x', Math.min(108, x)); e.style.setProperty('--y', Math.max(0, ch)); });
      if (!fini) requestAnimationFrame(pas); else { document.querySelector('.falaise')?.classList.add('fini'); Sons.joue('juste'); }
    }; requestAnimationFrame(pas);
  }
  // Mini-jeux seuls : le menu
  function programme(v) {
    const c = $('#cours'); c.hidden = false; T3?.marche(false); c.style.backgroundImage = 'linear-gradient(#0d1538cc,#0d1538aa 40%,#0d1538e6),url(img/v-accueil.webp)'; maj($('#cTete'), '<div><small>Mini-jeux seuls</small><h2>À quoi joue-t-on ?</h2></div><p id="cInfo"></p>'); $('#cInfo').textContent = v.nJeux ? `${v.nJeux} jeu${v.nJeux > 1 ? 'x' : ''} joué${v.nJeux > 1 ? 's' : ''}` : 'Choisissez ici ou sur un téléphone'; $('#cScene').className = 's-programme';
    maj($('#cScene'), `<div class="menuJ">${Object.entries(M.JEUX).map(([k, g]) => `<button data-jeu="${k}" style="background-image:linear-gradient(#0d153800 25%,#0d1538f5 78%),url(img/v-${g.fond || g.cours}.webp)">${prof(g.prof)}<b>${esc(g.nom)}</b><small>${g.qui}${v.vus[k] ? ' · déjà joué' : ''}</small></button>`).join('')}</div><div class="rang"><button data-jeu="hasard" class="or">Au hasard, sans répétition</button>${v.nJeux ? '<button data-jeu="finir">Terminer et voir le podium</button>' : ''}</div>`);
    maj($('#cMaisons'), v.j.map((j, p) => `<div class="eleve" style="--c:${coul(p)}">${tete(p)}<div><b>${esc(j.nom)}</b><span>${j.or} point${j.or === 1 ? '' : 's'}</span></div></div>`).join(''));
  }
  function cours(v) {
    const G = v.jeu, g = M.JEUX[G.cle], X = C[G.cle], c = $('#cours'); if (c.hidden) { c.hidden = false; delete $('#cScene').dataset.h; T3?.marche(false); } c.style.backgroundImage = `linear-gradient(#0d1538cc,#0d1538aa 40%,#0d1538e6),url(img/v-${g.fond || g.cours}.webp)`;
    const pret = v.phase === 'regle', bil = v.phase === 'bilan';
    maj($('#cTete'), `<div><small>${esc(M.matiere(g.cours))} · ${g.qui}</small><h2>${esc(g.nom)}</h2></div><p id="cInfo"></p><b id="chrono" hidden></b>`); $('#cInfo').textContent = pret ? 'Regardez, puis essayez sur votre écran' : bil ? 'Résultat' : X.titre(G);
    $('#cScene').className = pret ? 's-regle' : bil ? 's-bilan' : 's-' + G.cle;
    maj($('#cScene'), pret ? `<div class="parole"><p class="cite">${esc(g.dit)}</p>${prof(g.prof, 2)}</div><div class="tutoT"></div>` : bil ? bilan(v, G) : X.scene(G)); if (pret) { const d = $('.tutoT'); if (!d.dataset.va) { d.dataset.va = 1; Tuto.tele(d, G.cle, X); } } else { Tuto.stop(); if (!bil) X.suite?.(G, $('#cScene')); }
    maj($('#cMaisons'), v.j.map((j, p) => `<div class="eleve ${!pret && !bil && X.signe ? ['', 'hesite', 'vaLever'][X.signe(G, p)] : ''} ${pret && (v.prets[p] || j.bot || j.abs) ? 'pret' : ''}" style="--c:${coul(p)}">${tete(p)}<div><b>${esc(j.nom)}</b><span>${pret ? (v.prets[p] || j.bot || j.abs ? 'prêt' : 's’entraîne') : bil ? v.mini ? `${j.or} points` : `${etoile} ${j.et} ${piece} ${j.or}` : X.maison(G, p)}</span></div></div>`).join(''));
  }
  const bilan = (v, G) => { const l = v.j.map((_, p) => p).sort((a, b) => G.rangs[a] - G.rangs[b]); return `<div class="podium">${l.map(p => `<div class="marche rang${G.rangs[p]}" style="--c:${coul(p)}">${sprite(J(p).perso, G.rangs[p] ? 0 : 2)}<b>${esc(nom(p))}</b><span class="gain">+${G.gains[p]} ${piece}</span></div>`).join('')}</div>${G.ensemble ? `<p class="dit">${G.vies ? `Réussi ensemble, avec ${G.vies} bougie${G.vies > 1 ? 's' : ''}` : 'Les bougies sont éteintes. Ammann vous donne quand même deux points.'}</p>` : G.cle === 'code' && !G.trouve.length ? '<p class="dit">Personne n’a ouvert l’écrin. Les essais les plus proches sont classés.</p>' : ''}`; };

  function finale(podium) {
    T3?.suivre(-1); Sons.joue('final'); const f = $('#fin'); f.hidden = false; const g = podium[0], h = MA[J(g).maison];
    f.innerHTML = `<div class="confettis">${Array.from({ length: 60 }, (_, i) => `<i style="left:${(i * 37) % 100}%;background:${MA[i % 4].col};animation-delay:${(i * .13) % 3}s"></i>`).join('')}</div><div class="remise"><img class="banniere" src="img/b-${h.cle}.webp" alt="">${Recit.coupe()}<img class="banniere" src="img/b-${h.cle}.webp" alt=""></div><h2>${esc(nom(g))} gagne ${V.mini ? 'la soirée' : 'la Coupe'} pour ${esc(h.les)} !</h2><p class="mot">${V.mini ? `${V.nJeux} mini-jeu${V.nJeux > 1 ? 'x' : ''}, et toujours pas couchés.` : 'Les étoiles ont retrouvé leur place. Herr Furrer ferme la porte. Deux fois.'}</p><div class="podium">${podium.map((p, i) => `<div class="marche rang${i}" style="--c:${coul(p)}">${sprite(J(p).perso, i ? 0 : 2)}<b>${esc(nom(p))}</b><span class="gain">${V.mini ? `${V.j[p].or} points` : `${etoile} ${V.j[p].et} ${piece} ${V.j[p].or}`}</span></div>`).join('')}</div><div class="rang"><button id="bEncore" class="or">Rejouer</button><button id="bAcc">Accueil</button></div>`;
  }

  /* ---------- État ---------- */
  function peindre(v) {
    V = v; acteur = ['tour', 'choix', 'etoile', 'cible', 'classe', 'boutique', 'gare', ...PlateauxUI.PHASES].includes(v.phase) ? v.p : -1; pot = v.pot; nuit = v.nuit; scores(); etal(v.phase === 'boutique' ? v : null); Sons.pouls(v.phase === 'jeu' && v.jeu.cle === 'plumes' && v.jeu.bat && v.jeu.sous === 'vif'); Sons.ambiance(v.phase === 'jeu' ? (v.jeu.cle === 'plumes' ? 'silence' : 'cours') : 'chateau');
    if (v.phase === 'programme') return programme(v); if (['regle', 'jeu', 'bilan'].includes(v.phase)) return cours(v); fermerCours();
    if (v.phase === 'fin') { if ($('#fin').hidden) finale(v.podium); return; } $('#fin').hidden = true; T3?.placer(v.j.map(j => j.pos)); T3?.monde?.maj?.(v); T3?.portee(v.phase === 'cap' ? v.options : []); T3?.poserPieges(v.pieges); T3?.poserSacs(v.capsules); T3?.actif(v.phase === 'classe' ? -1 : v.p); T3?.choix(v.phase === 'choix' ? v.options : []); if (!T3) plat();
    const q = v.p, dit = (M.PL && PlateauxUI.attente(v, nom)) || { tour: `À ${nom(q)} de jouer`, choix: `Par où passe ${nom(q)} ?`, etoile: `${nom(q)} prend l’étoile ?`, cible: v.motif === 'fantome' ? `Le fantôme attend ${nom(q)}` : v.motif === 'neige' ? `${nom(q)} vise quelqu’un…` : `${nom(q)} : ${M.OBJETS[v.motif]?.cible}`, boutique: `${nom(q)} fait ses achats`, gare: `Où va ${nom(q)} ?`, classe: `${nom(q)}, dans quelle salle va-t-on ?` }[v.phase];
    if (v.phase === 'tour') T3?.des(true, v.double ? 2 : 1, v.j[q].colle ? 4 : 10); else T3?.des(false); if (v.phase !== 'classe') T3?.suivre(q); bandeau(`${tete(q)}<b>${esc(dit)}</b>${['choix', 'cap'].includes(v.phase) ? `<span>${v.reste} pas</span>` : v.phase === 'tour' && v.bonus ? `<span>+${v.bonus}</span>` : ''}`, coul(q));
  }
  // Repli sans WebGL : plan à plat
  function plat() { if (M.PL) { $('#table').innerHTML = `<div class="plan libre">${M.CASES.map((k, c) => { const t = M.typeDe(V, c); return `<i class="t-${t}" style="left:${(k.c + .5) / (M.COLS + .6) * 100}%;top:${(k.r + .5 - (k.y || 0) * (V.wagons ? 0 : .0)) / M.LIGNES * 100}%">${c === V.etoile || V.etoiles?.some(e => e.c === c) ? etoile : V.ombres?.some(e => e.c === c) ? '<b class="omb">?</b>' : { invest: '⌂', bout: '⌂', surprise: '?', ponton: '⚓' }[t] || ''}${V.j.map((j, p) => j.pos === c ? `<u style="background:${coul(p)}"></u>` : '').join('')}</i>`; }).join('')}</div>`; return; } $('#table').innerHTML = `<div class="plan" style="grid-template:repeat(${M.LIGNES},1fr)/repeat(${M.COLS},1fr)">${M.CASES.map((k, c) => `<i class="t-${k.type}" style="grid-area:${k.r + 1}/${k.c + 1}">${c === V.etoile ? etoile : V.capsules.includes(c) ? '<s></s>' : ''}${V.j.map((j, p) => j.pos === c ? `<u style="background:${coul(p)}"></u>` : '').join('')}</i>`).join('')}${V.salles.map((s, i) => `<b style="grid-area:${M.PLACES[i].r - 1}/${M.PLACES[i].c + 2}/span 1/span 2">${esc(M.SALLES[s].nom)}</b>`).join('')}</div>`; }
  return { ouvrir, jouer, peindre, chrono, marges, passer: () => sauter?.(), get attend() { return !!sauter; }, avatars(v) { V = v; T3?.pions(v.j); scores(); }, fermer() { vivant++; T3?.marche(false); etal(); $('#nuit').hidden = true; sauter?.(1); }, points, etoile, piece, carte21, get vue() { return T3?.commandes; }, set choisir(f) { choisir = f; } };
})();
