// TÉLÉ : ce que tout le monde voit. Reçoit des événements (un par un) et la vue publique V (sans secret).
const Tele = (() => {
  const $ = s => document.querySelector(s), M = Moteur, { esc, sprite, plume } = Avatars, MA = M.MAISONS;
  const attends = ms => new Promise(r => setTimeout(r, ms));
  let T3 = null, V = null, A = null, vivant = 0, acteur = -1; // A : scores affichés pendant l'animation
  const maj = (el, h) => { if (el.dataset.h !== h) { el.dataset.h = h; el.innerHTML = h; return true; } };
  const J = p => V.j[p], coul = p => MA[J(p).maison].col, nom = p => J(p).nom, tete = p => `<div class="tete" style="--c:${coul(p)}">${sprite(J(p).perso)}</div>`;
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
    if (!T3) T3 = Table3D.make($('#table'), { M }); $('#ecran').classList.toggle('sans3d', !T3);
    T3?.marche(true); T3?.pions(v.j); T3?.poserSalles(v.salles); T3?.poserEtoile(v.etoile); T3?.choix(); T3?.des(false); scores(); marges(); peindre(v);
  }
  function marges() { if (!T3) return; const h = $('#hud').getBoundingClientRect(), e = $('#ecran').getBoundingClientRect(), haut = h.width > e.width * .6; T3.marges(haut ? 4 : h.right - e.left + 4, 6, haut ? h.bottom - e.top : 8, 8); }
  addEventListener('resize', () => [0, 300].forEach(t => setTimeout(marges, t)));
  function scores() {
    const rg = p => 1 + A.filter(q => q.et > A[p].et || (q.et === A[p].et && q.or > A[p].or)).length;
    $('#tours').innerHTML = `<small>Tour</small> <b>${V.tour}</b><small> sur ${V.tours}</small>`;
    maj($('#plaques'), V.j.map((j, p) => `<div class="plaque ${acteur === p ? 'actif' : ''} ${j.abs ? 'absent' : ''}" data-p="${p}" style="--c:${coul(p)}">${tete(p)}<div class="qui"><b>${esc(j.nom)}</b><span class="val">${etoile}<em>${A[p].et}</em>${piece}<em>${A[p].or}</em></span></div><span class="rg r${rg(p)}">${rg(p)}<sup>${rg(p) === 1 ? 'er' : 'e'}</sup></span><div class="objs">${A[p].objets.map(o => `<i class="obj o-${o}" title="${M.OBJETS[o].nom}"></i>`).join('')}</div></div>`).join(''));
  }
  function gagne(p, n, court) {
    A[p].or += n; scores(); const f = document.createElement('b'), pl = document.querySelector(`.plaque[data-p="${p}"]`), e = $('#ecran').getBoundingClientRect(); f.className = n > 0 ? 'plus' : 'moins'; f.textContent = (n > 0 ? '+' : '−') + Math.abs(n);
    if (T3 && $('#cours').hidden) { const [x, y] = T3.ecran(p); f.style.left = x + 'px'; f.style.top = y + 'px'; } else if (pl) { const r = pl.getBoundingClientRect(); f.style.left = r.right - e.left + 'px'; f.style.top = r.top - e.top + 'px'; }
    $('#flotte').append(f); setTimeout(() => f.remove(), 1500); if (!court) Sons.joue(n > 0 ? 'or' : 'perte');
  }

  /* ---------- Événements du château ---------- */
  const E = {
    async manche(e) {
      scores(); T3?.choix(); T3?.suivre(-1); T3?.actif(-1); await annonce(`<div class="gros"><small>${e.dernier ? 'Dernier tour' : `Tour ${e.n} sur ${V.tours}`}</small>${e.dernier ? 'L’aube approche' : Recit.heure(e.n, V.tours)}</div>`, 1900, 'manche');
      if (e.dernier) return pop(prof('grison', 3), 'La directrice', '« Le jour se lève. Une étoile qui n’est pas rapportée à temps reste au château. Dernier tour. »');
      if (e.n > 1) { const [i, n, d] = Recit.chronique(e.n); await pop(`<img class="prof" src="img/prof-${i}.webp" alt="">`, n, d); }
    },
    async tour(e) { acteur = e.p; scores(); T3?.actif(e.p); T3?.suivre(e.p); T3?.pose(e.p, 0); T3?.des(true, 1); Sons.joue('tour', J(e.p).maison); bandeau(`${tete(e.p)}<b>À ${esc(nom(e.p))} de jouer</b>`, coul(e.p)); await attends(650); },
    async de(e) { bandeau(''); if (T3) { if (!e.choisi) { Sons.joue('des'); await T3.lance(e.des); } else T3.des(false); } await annonce(`<div class="gros de">${e.des.length > 1 ? `<small>${e.des.join(' + ')}</small>` : ''}${e.total}</div>`, 750); T3?.des(false); },
    async pas(e) { T3?.choix(); T3?.des(false); Sons.joue('pas', e.reste); compteur(e.p, e.reste); T3?.suivre(e.p); await (T3?.pas(e.p, e.c) ?? attends(200)); if (!T3) plat(); if (!e.reste) compteur(); },
    async or(e) { gagne(e.p, e.n); await attends(e.motif === 'surprise' || e.motif === 'fantome' ? 250 : 550); },
    async vent(e) { Sons.joue('vent'); bandeau(`${tete(e.p)}<b>Courant d’air !</b>`, coul(e.p)); await attends(500); },
    async salle(e) { const s = M.SALLES[e.salle]; if (s.jeux) { Sons.joue('entre'); bandeau(`${tete(e.p)}<b>${esc(nom(e.p))} arrive en ${esc(s.nom)}</b>`, coul(e.p)); await attends(500); } else if (e.salle === 'salle') { bandeau(`${tete(e.p)}<b>Goûter à la Grande salle</b>`, coul(e.p)); await attends(300); } else if (e.salle === 'toilettes') { Sons.joue('fantome'); await pop('<img class="prof" src="img/prof-fantome0.webp" alt="">', 'Les toilettes hantées', `Le fantôme veut bien voler des Batzen pour ${nom(e.p)}. À qui ?`); } else bandeau(`${tete(e.p)}<b>${esc(nom(e.p))} fouille la bibliothèque</b>`, coul(e.p)); },
    async objet(e) { A[e.p].objets.push(e.o); scores(); const o = M.OBJETS[e.o]; await pop(`<i class="obj grand o-${e.o}"></i>`, o.nom, o.eff, { son: 'objet', c: coul(e.p) }); },
    async utilise(e) { const l = A[e.p].objets; l.splice(l.indexOf(e.o), 1); scores(); const o = M.OBJETS[e.o]; await pop(`<i class="obj grand o-${e.o}"></i>`, o.nom, `${nom(e.p)} l’utilise.`, { son: 'objet', ms: 1500, c: coul(e.p) }); if (e.o === 'chamois') T3?.des(true, 2); else T3?.des(false); },
    async surprise(e) { const s = M.SURPRISES[e.s]; bandeau(''); await pop('<div class="mystere">?</div>', s.nom, s.txt, { son: 'surprise', c: coul(e.p) }); },
    async salles(e) { Sons.joue('vent'); await (T3?.bougerSalles(e.salles) ?? attends(300)); await attends(400); },
    async vole(e) { Sons.joue('vent'); await (T3?.vole(e.l) ?? attends(300)); },
    async tropCher(e) { bandeau(`${tete(e.p)}<b>L’étoile ! Il manque ${e.manque} Batzen.</b>`, coul(e.p)); Sons.joue('perte'); await attends(1300); bandeau(''); },
    async etoile(e) { A[e.p].or -= M.PRIX; A[e.p].et++; scores(); T3?.pose(e.p, 2); T3?.eclat(e.p); await pop(tete(e.p), 'Une étoile !', `${nom(e.p)} l’achète pour ${M.PRIX} Batzen.`, { son: 'etoile', c: coul(e.p) }); T3?.pose(e.p, 0); },
    async etoilePlace(e) { if (V.tour < 1 || premier) { T3?.poserEtoile(e.c); return; } T3?.suivre(-1); await (T3?.volerEtoile(e.c) ?? 0); await attends(700); },
    async fantome(e) { await pop('<img class="prof" src="img/prof-fantome0.webp" alt="">', e.n ? `${e.n} Batzen volés` : 'Rien à voler', `De ${nom(e.q)} vers ${nom(e.p)}.`, { son: 'fantome' }); },
    async cloche() { acteur = -1; scores(); T3?.actif(-1); T3?.choix(); T3?.des(false); T3?.suivre(-1); bandeau(''); Sons.joue('cloche'); await annonce('<div class="gros"><small>Tout le monde en cours</small>La cloche sonne</div>', 2000); },
    async cours(e) { const g = M.JEUX[e.cle]; await annonce(`<div class="gros"><small>${e.horaire ? 'L’emploi du temps a parlé' : e.par >= 0 ? `Grâce à ${esc(nom(e.par))}` : ''}</small>${esc(M.SALLES[g.cours].nom)}</div>`, 1700, 'cours'); },
    async jeu() { await annonce('<div class="gros">C’est parti !</div>', 900, 'silence'); },
    async mention(e) { T3?.suivre(-1); if (!rendu) { rendu = true; await pop(prof('fridolin'), 'Fridolin, très gêné', '« Euh… il m’en restait deux dans le bonnet. Donnez-les à qui le mérite, moi je file ! »', { son: 'fantome' }); } const m = M.MENTIONS[e.k]; e.q.forEach(p => { A[p].et++; T3?.pose(p, 2); T3?.eclat(p); }); scores(); await pop(prof('grison', 2), m.nom, `${m.txt} : ${e.q.map(nom).join(' et ')}. Une étoile de plus !`, { son: 'etoile', ms: 4600 }); },
    async fin(e) { finale(e.podium); }
  };
  let premier = true, rendu = false;
  const compteur = (p, n) => { const f = $('#flotte'); let c = f.querySelector('.reste'); if (!n) return c?.remove(); if (!c) { c = document.createElement('b'); c.className = 'reste'; f.append(c); } c.textContent = n; const pos = () => { if (!c.isConnected || !T3) return; const [x, y] = T3.ecran(p); c.style.left = x + 'px'; c.style.top = y + 'px'; requestAnimationFrame(pos); }; if (!c.dataset.ok) { c.dataset.ok = 1; pos(); } };
  // Joue les événements, puis montre l'état final
  async function jouer(v, ev) {
    const n = vivant; V = v; premier = v.tour === 1 && ev.some(e => e.t === 'manche' && e.n === 1);
    if (ev.some(e => ['manche', 'mention', 'fin'].includes(e.t))) fermerCours();
    for (const e of ev) { if (n !== vivant) return; if (e.t === 'j') bruit(e); else if (E[e.t]) await E[e.t](e); }
    if (n === vivant) { A = JSON.parse(JSON.stringify(v.j)); peindre(v); }
  }

  /* ---------- Cours : mini-jeux ---------- */
  let ech = 0, tMs = 0;
  function fermerCours() { Tuto.stop(); $('#cours').hidden = true; delete $('#cScene').dataset.h; $('#cScene').className = ''; T3?.marche(true); }
  function chrono(ms) { tMs = ms; ech = performance.now() + ms; }
  setInterval(() => { if ($('#cours').hidden || !V) return; const c = $('#chrono'); if (!c) return; const r = Math.max(0, Math.ceil((ech - performance.now()) / 1000)), on = V.phase === 'jeu' && ['vif'].includes(V.jeu.sous) && V.jeu.cle !== 'plumes' && tMs; c.hidden = !on; if (on && c.textContent !== String(r)) { c.textContent = r; c.classList.toggle('vite', r <= 10); if (r <= 5 && r > 0) Sons.joue('tic'); } }, 200);
  function bruit(e) {
    const G = V.jeu; if (!G) return; const k = e.k;
    if (k === 'leve') Sons.joue('leve', e.c); if (k === 'faute' || k === 'boum') Sons.joue(k); if (k === 'go') Sons.joue('silence'); if (k === 'reussi') Sons.joue('trouve'); if (k === 'essai') Sons.joue(e.ok ? 'trouve' : 'essai'); if (k === 'ouvre') Sons.joue('cours'); if (k === 'pioche') Sons.joue('bulle', M.SAC[e.i][1]); if (k === 'stop' || k === 'rep') Sons.joue('stop'); if (k === 'carte' || k === 'manche') Sons.joue('carte'); if (k === 'montre' || k === 'potions') Sons.joue('juste');
  }
  const points = (n, tot = 4) => `<span class="pts">${'<i class="plein"></i>'.repeat(n[0])}${'<i class="vide"></i>'.repeat(n[1])}${'<i></i>'.repeat(tot - n[0] - n[1])}</span>`;
  const C = {
    plumes: {
      titre: G => `Manche ${G.manche} sur ${G.manches}`,
      scene(G) {
        const b = `<div class="bougies" aria-label="${G.vies} bougies">${[0, 1, 2].map(i => `<i class="bougie ${i < G.vies ? '' : 'off'}"></i>`).join('')}</div>`, haut = G.pile.at(-1);
        const msg = G.chute ? (G.chute.p < 0 ? 'Personne n’a osé. La plus légère tombe.' : `Trop tôt, ${nom(G.chute.p)} ! Il restait`) + ' ' + G.chute.l.map(x => `${G.chute.p < 0 ? '' : 'le '}${x.c} (${nom(x.p)})`).join(', ') : G.sous === 'pause' ? 'Regardez vos plumes…' : G.sous === 'reussi' ? 'Toutes les plumes sont levées !' : 'Silence.';
        return `${b}<div class="escalier" style="--n:${Math.max(6, G.pile.length)}">${G.pile.map((x, i) => `<div class="une ${i === G.pile.length - 1 ? 'neuve' : ''}" style="--i:${i}">${plume(coul(x.p))}<b>${x.c}</b></div>`).join('') || '<p class="vide">La table est vide</p>'}</div><p class="dit ${G.chute ? 'mal' : ''}">${haut && !G.chute && G.sous === 'vif' ? `Dernière plume : <b>${haut.c}</b>` : esc(msg)}</p>`;
      },
      maison: (G, p) => G.n[p] ? `${G.n[p]} plume${G.n[p] > 1 ? 's' : ''}` : 'a fini'
    },
    code: {
      titre: G => G.presse && G.sous === 'vif' ? 'Un écrin est ouvert : dernière minute !' : 'Quatre couleurs, huit essais',
      scene: G => `<div class="ecrin">${[0, 1, 2, 3].map(i => G.secret ? plume(M.COULEURS[G.secret[i]].col) : `<div class="cache">?</div>`).join('')}</div><div class="grilles">${V.j.map((j, p) => `<div class="grille" style="--c:${coul(p)}">${Array.from({ length: 8 }, (_, i) => G.essais[p][i] ? points(G.essais[p][i].n) : '<span class="pts rien"></span>').join('')}</div>`).join('')}</div>`,
      maison: (G, p) => G.trouve.includes(p) ? `ouvert en ${G.essais[p].length} essai${G.essais[p].length > 1 ? 's' : ''}` : G.essais[p].length >= 8 ? 'plus d’essais' : `essai ${G.essais[p].length + 1}`
    },
    dose: {
      titre: G => `Potion ${G.manche} sur ${G.manches}`,
      scene: G => `<div class="chaudrons">${G.ch.map((c, p) => `<div class="chaudron ${c.etat}" style="--c:${coul(p)};--q:${Math.min(1, c.q / 22)}"><div class="bulles"><b>${c.etat === 'boum' ? 'Boum !' : c.q}</b></div><div class="cuve"><i></i></div><div class="piq" aria-label="Piquant ${c.piq} sur 7">${Array.from({ length: 7 }, (_, i) => `<i class="${i < c.piq ? 'on' : ''}"></i>`).join('')}</div><p>${c.tire.length ? esc(M.SAC[c.tire.at(-1)][0]) : '&nbsp;'}</p></div>`).join('')}</div>`,
      maison: (G, p) => `${({ va: 'pioche…', stop: 's’arrête', boum: 'explosé' })[G.ch[p].etat]} · total ${G.total[p]}`
    },
    frise: {
      titre: G => `Carte ${G.n} sur ${G.max}`,
      scene(G) { const v = G.sous === 'vif', D = M.DATES; return `<div class="carte ${v ? '' : 'vue'}"><small>${v ? 'Quand était-ce ?' : D[G.carte][0]}</small>${esc(D[G.carte][1])}</div><div class="frise">${G.ligne.map((x, i) => `${v ? `<i class="trou">${i + 1}</i>` : ''}<div class="date ${!v && i === G.mis ? 'neuve' : ''}"><b>${D[x][0]}</b><span>${esc(D[x][1])}</span></div>`).join('')}${v ? `<i class="trou">${G.ligne.length + 1}</i>` : ''}</div>`; },
      maison: (G, p) => G.sous === 'vif' ? (G.rep[p] !== null ? 'a répondu' : 'réfléchit…') + ` · ${G.pts[p]}` : `${G.juste?.[p] ? `+${G.gagne[p]}` : 'raté'} · ${G.pts[p]}`
    }
  };
  function cours(v) {
    const G = v.jeu, g = M.JEUX[G.cle], X = C[G.cle], c = $('#cours'); if (c.hidden) { c.hidden = false; delete $('#cScene').dataset.h; T3?.marche(false); } c.style.backgroundImage = `linear-gradient(#0d1538cc,#0d1538aa 40%,#0d1538e6),url(img/v-${g.cours}.webp)`;
    const pret = v.phase === 'regle', bil = v.phase === 'bilan';
    maj($('#cTete'), `<div><small>${esc(M.SALLES[g.cours].nom)} · ${g.qui}</small><h2>${esc(g.nom)}</h2></div><p id="cInfo"></p><b id="chrono" hidden></b>`); $('#cInfo').textContent = pret ? 'Regardez, puis essayez sur votre écran' : bil ? 'Résultat' : X.titre(G);
    $('#cScene').className = pret ? 's-regle' : bil ? 's-bilan' : 's-' + G.cle;
    maj($('#cScene'), pret ? `<div class="parole"><p class="cite">${esc(g.dit)}</p>${prof(g.prof, 2)}</div><div class="tutoT"></div>` : bil ? bilan(v, G) : X.scene(G)); if (pret) { const d = $('.tutoT'); if (!d.dataset.va) { d.dataset.va = 1; Tuto.tele(d, G.cle, X.scene); } } else Tuto.stop();
    maj($('#cMaisons'), v.j.map((j, p) => `<div class="eleve ${pret && (v.prets[p] || j.bot || j.abs) ? 'pret' : ''}" style="--c:${coul(p)}">${tete(p)}<div><b>${esc(j.nom)}</b><span>${pret ? (v.prets[p] || j.bot || j.abs ? 'prêt' : 's’entraîne') : bil ? `${etoile} ${j.et} ${piece} ${j.or}` : X.maison(G, p)}</span></div></div>`).join(''));
  }
  const bilan = (v, G) => { const l = v.j.map((_, p) => p).sort((a, b) => G.rangs[a] - G.rangs[b]); return `<div class="podium">${l.map(p => `<div class="marche rang${G.rangs[p]}" style="--c:${coul(p)}">${sprite(J(p).perso, G.rangs[p] ? 0 : 2)}<b>${esc(nom(p))}</b><span class="gain">+${G.gains[p]} ${piece}</span></div>`).join('')}</div>${G.ensemble ? `<p class="dit">${G.vies ? `Réussi ensemble, avec ${G.vies} bougie${G.vies > 1 ? 's' : ''}` : 'Les bougies sont éteintes. Ammann vous donne quand même deux Batzen.'}</p>` : G.cle === 'code' && !G.trouve.length ? '<p class="dit">Personne n’a ouvert l’écrin. Les essais les plus proches sont classés.</p>' : ''}`; };

  function finale(podium) {
    T3?.suivre(-1); Sons.joue('final'); const f = $('#fin'); f.hidden = false; const g = podium[0], h = MA[J(g).maison];
    f.innerHTML = `<div class="confettis">${Array.from({ length: 60 }, (_, i) => `<i style="left:${(i * 37) % 100}%;background:${MA[i % 4].col};animation-delay:${(i * .13) % 3}s"></i>`).join('')}</div><div class="remise"><img class="banniere" src="img/b-${h.cle}.webp" alt="">${Recit.coupe()}<img class="banniere" src="img/b-${h.cle}.webp" alt=""></div><h2>${esc(nom(g))} gagne la Coupe pour ${esc(h.les)} !</h2><p class="mot">Les étoiles ont retrouvé leur place. Herr Furrer ferme la porte. Deux fois.</p><div class="podium">${podium.map((p, i) => `<div class="marche rang${i}" style="--c:${coul(p)}">${sprite(J(p).perso, i ? 0 : 2)}<b>${esc(nom(p))}</b><span class="gain">${etoile} ${V.j[p].et} ${piece} ${V.j[p].or}</span></div>`).join('')}</div><div class="rang"><button id="bEncore" class="or">Rejouer</button><button id="bAcc">Accueil</button></div>`;
  }

  /* ---------- État ---------- */
  function peindre(v) {
    V = v; acteur = ['tour', 'choix', 'etoile', 'cible', 'classe'].includes(v.phase) ? v.p : -1; scores();
    if (['regle', 'jeu', 'bilan'].includes(v.phase)) return cours(v); fermerCours();
    if (v.phase === 'fin') { if ($('#fin').hidden) finale(v.podium); return; } $('#fin').hidden = true; T3?.placer(v.j.map(j => j.pos)); T3?.actif(v.phase === 'classe' ? -1 : v.p); T3?.choix(v.phase === 'choix' ? v.options : []); if (!T3) plat();
    const q = v.p, dit = { tour: `À ${nom(q)} de jouer`, choix: `Par où passe ${nom(q)} ?`, etoile: `${nom(q)} prend l’étoile ?`, cible: v.motif === 'brume' ? `Avec qui ${nom(q)} échange sa place ?` : `Le fantôme attend ${nom(q)}`, classe: `${nom(q)}, dans quelle salle va-t-on ?` }[v.phase];
    if (v.phase === 'tour') T3?.des(true, v.double ? 2 : 1); else T3?.des(false); if (v.phase !== 'classe') T3?.suivre(q); bandeau(`${tete(q)}<b>${esc(dit)}</b>${v.phase === 'choix' ? `<span>${v.reste} pas</span>` : ''}`, coul(q));
  }
  // Repli sans WebGL : plan à plat
  function plat() { $('#table').innerHTML = `<div class="plan">${M.CASES.map((k, c) => `<i class="t-${k.type}" style="grid-area:${k.r + 1}/${k.c + 1}">${c === V.etoile ? etoile : ''}${V.j.map((j, p) => j.pos === c ? `<u style="background:${coul(p)}"></u>` : '').join('')}</i>`).join('')}${V.salles.map((s, i) => `<b style="grid-area:${M.PLACES[i].r + .5}/${M.PLACES[i].c + .5}/span 2/span 2">${esc(M.SALLES[s].nom)}</b>`).join('')}</div>`; }
  return { ouvrir, jouer, peindre, chrono, marges, passer: () => sauter?.(), get attend() { return !!sauter; }, avatars(v) { V = v; T3?.pions(v.j); scores(); }, fermer() { vivant++; T3?.marche(false); sauter?.(1); }, points, etoile, piece };
})();
