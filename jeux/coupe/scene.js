// SCÈNE : relie tout. L'écran hôte (télé, ou appareil seul) calcule la partie, joue les événements,
// tient les minuteurs et l'ordinateur, puis envoie à chaque téléphone la vue de son siège.
{
const $ = s => document.querySelector(s), M = Moteur, MA = M.MAISONS, { esc, sprite } = Avatars;
const FENETRE = 250, OUBLI = 50000; // ms : gestes simultanés ; joueur absent d'esprit, l'ordinateur joue son tour
let S = null, mode = '', moi = -1, partie = 0, file = [], enBoucle = false;
let sieges = [null, null, null, null], tours = 6, tid = -1, minT = 0, echeance = 0, coups = {}, tampon = [], minTampon = 0, coupures = {}, veille = null;
const garde = { lit(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, met(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const ecran = id => ['accueil', 'salon', 'rejoindre', 'jeu'].forEach(x => { $('#' + x).hidden = x !== id; });
const setMode = m => { mode = m; document.body.className = m ? 'm-' + m : ''; };
let tb; const bulle = (t, ms = 2600) => { const b = $('#bulle'); b.textContent = t; b.classList.add('la'); clearTimeout(tb); tb = setTimeout(() => b.classList.remove('la'), ms); };
const fenetre = h => { $('#boite').innerHTML = h; $('#fenetre').hidden = false; $('#boite button')?.focus({ preventScroll: true }); }, fermer = () => { $('#fenetre').hidden = true; };
$('#fenetre').onclick = e => { if (e.target.id === 'fenetre') fermer(); };
// Garder l'écran allumé, télé comme téléphones
async function eveil() { try { if (!veille && document.visibilityState === 'visible') { veille = await navigator.wakeLock?.request('screen') || null; veille?.addEventListener('release', () => { veille = null; }); } } catch {} }
addEventListener('visibilitychange', () => { if (mode) eveil(); }); addEventListener('pointerdown', () => { if (mode) eveil(); });

/* ---------- Profil : maison, prénom, avatar ---------- */
const profil = Object.assign({ maison: 0, nom: '', perso: 'laura' }, garde.lit('coupe_moi')); if (!Avatars.liste.includes(profil.perso)) profil.perso = 'laura'; if (!MA[profil.maison]) profil.maison = 0; profil.nom = String(profil.nom || '').slice(0, 14);
const durees = () => Object.entries(M.DUREES).map(([k, t]) => `<option value="${k}" ${+k === tours ? 'selected' : ''}>${t}</option>`).join('');
function dessinerProfil({ prises = [], change, bouton, note = '', duree }) {
  const el = $('#manette'); Manette.vider(); el.innerHTML = `<div class="corps profil">${Langue.choix()}<h2>Ta maison</h2><div class="choixM">${MA.map((m, i) => `<button data-m="${i}" aria-pressed="${i === profil.maison}" ${prises[i] ? 'disabled' : ''} style="--c:${m.col}"><img src="img/b-${m.cle}.webp" alt=""><b>${m.nom}</b><small>${prises[i] ? esc(prises[i]) : ''}</small></button>`).join('')}</div><label for="pNom">Ton prénom, ou le nom de l’équipe</label><input id="pNom" maxlength="14" autocomplete="off" placeholder="${esc(Avatars.nom(profil.perso))}" value="${esc(profil.nom)}"><h2>Ton avatar</h2>${Avatars.groupes.map(([t, l]) => `<h3>${t}</h3><div class="galerie">${l.map(k => `<button data-k="${k}" aria-pressed="${k === profil.perso}" aria-label="${esc(Avatars.nom(k))}">${sprite(k)}</button>`).join('')}</div>`).join('')}</div><footer>${duree ? `<label class="dureeP">Durée <select id="oTours2">${durees()}</select></label>` : ''}<p class="note">${note}</p><button id="pOk" class="or haut">${bouton.txt}</button></footer>`;
  if (duree) { $('#oTours2').value = tours; $('#oTours2').onchange = e => { tours = $('#oTours').value = +e.target.value; }; }
  const envoie = () => { garde.met('coupe_moi', profil); change?.(); };
  el.querySelectorAll('[data-m]').forEach(b => { b.onclick = () => { profil.maison = +b.dataset.m; el.querySelectorAll('[data-m]').forEach(x => x.setAttribute('aria-pressed', x === b)); envoie(); }; });
  el.querySelectorAll('[data-k]').forEach(b => { b.onclick = () => { profil.perso = b.dataset.k; el.querySelectorAll('[data-k]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#pNom').placeholder = Avatars.nom(profil.perso); envoie(); }; });
  let t; $('#pNom').oninput = e => { profil.nom = e.target.value.trim(); clearTimeout(t); t = setTimeout(envoie, 350); }; $('#pOk').onclick = bouton.f;
}
const monNom = p => p.nom || (Avatars.nommes.includes(p.perso) || p.perso.endsWith('-civil') ? Avatars.nom(p.perso) : MA[p.maison].nom);

/* ---------- Partie : hôte ou seul ---------- */
let mini = false, plateau = 'chateau';
function lancerPartie(suite) {
  const libres = Avatars.nommes.filter(k => !sieges.some(s => s?.perso === k)).sort(() => Math.random() - .5);
  S = M.creer(MA.map((_, i) => { const s = sieges[i]; if (s) return { maison: i, nom: monNom({ ...s, maison: i }), perso: s.perso, cid: s.cid }; const k = libres.pop(); return { maison: i, nom: Avatars.nom(k), perso: k, bot: true }; }), { tours, mini, plateau });
  demarrer(!suite && !mini);
}
async function demarrer(histoire) {
  partie++; const n = partie; file = []; enBoucle = true; tid = -1; clearTimeout(minT); oublierCoups(); fermer(); ecran('jeu'); $('#outils').hidden = true; $('#bCode').hidden = mode !== 'hote'; const v0 = M.vue(S), ev = S.ev; S.ev = [];
  if (mode === 'local') Manette.vider();
  if (histoire) { S.j.forEach(j => { if (j.cid) Reseau.a(j.cid, { t: 'recit' }); }); await Recit.jouer(Recit.histoire(v0.j, v0.plateau)); if (n !== partie) return; }
  await Tele.ouvrir(v0); if (n !== partie) return; enBoucle = false; pousser(ev);
}
const oublierCoups = () => { Object.values(coups).forEach(c => clearTimeout(c.t)); coups = {}; };
function pousser(ev = S.ev) {
  S.ev = []; file.push({ ev, v: M.vue(S) }); garde.met('coupe_partie', S.phase === 'fin' ? null : { S: { ...S, ev: [] }, mode, code: Reseau.code, moi }); boucle();
}
async function boucle() {
  if (enBoucle) return; enBoucle = true; const n = partie;
  while (file.length) {
    const { ev, v } = file.shift(); armer(); const cours = v.phase === 'jeu' && ev.every(e => e.t === 'j'); if (cours) diffuser(); // en cours, les téléphones suivent sans attendre
    await Tele.jouer(v, ev); if (n !== partie) return;
  }
  enBoucle = false; armer(true); diffuser(); programmer();
}
// Le minuteur part quand la télé a fini de montrer ce qui précède
function armer(fini) {
  if (S.tid === tid || (!fini && S.phase !== 'jeu')) return; tid = S.tid; clearTimeout(minT); echeance = performance.now() + S.ms; Tele.chrono(S.ms); if (!S.ms) return;
  const n = partie, t = tid; minT = setTimeout(() => { if (n === partie && S && S.tid === t && M.agir(S, -1, 'temps')) pousser(); }, S.ms);
}
function diffuser(cid) {
  const reste = Math.max(0, echeance - performance.now()); if (mode === 'local') Manette.etat(M.vue(S, moi), moi, reste);
  if (mode === 'hote') S.j.forEach((j, p) => { if (j.cid && (!cid || cid === j.cid)) Reseau.a(j.cid, { t: 'etat', p, v: M.vue(S, p), reste }); });
}
// Coups de l'ordinateur : une décision en cours garde son délai tant que sa clé ne change pas
function programmer() {
  if (!S || enBoucle) return; S.j.forEach((j, p) => {
    const auto = j.bot || j.abs, b = M.bot(S, p); if (!b || (!auto && (mode === 'local' || ['jeu', 'regle', 'bilan'].includes(S.phase)))) { clearTimeout(coups[p]?.t); delete coups[p]; return; }
    const cle = (auto ? 'o' : 'i') + b.cle; if (coups[p]?.cle === cle) return; clearTimeout(coups[p]?.t); const c = b.f(), n = partie;
    const va = () => { if (n !== partie || coups[p]?.cle !== cle) return; if (enBoucle) { coups[p].t = setTimeout(va, 120); return; } delete coups[p]; recevoir(p, c.a, c.arg, true); if (!auto) bulle(`L’ordinateur joue pour ${j.nom}.`); };
    coups[p] = { cle, t: setTimeout(va, auto ? c.ms : OUBLI) };
  });
}
function recevoir(p, a, arg, ordi) {
  if (Recit.actif) return; if (!S || (enBoucle && S.phase !== 'jeu')) return ordi ? programmer() : diffuser(S?.j[p]?.cid);
  // Plumes levées presque ensemble : réunies puis triées, un réseau lent ne crée pas de faute
  if (a === 'lever') { if (S.phase !== 'jeu') return; tampon.push(p); if (!minTampon) { const n = partie; minTampon = setTimeout(() => { minTampon = 0; const l = tampon; tampon = []; if (n === partie && S && M.lever(S, l)) pousser(); else programmer(); }, FENETRE); } return; }
  if (M.agir(S, p, a, arg)) pousser(); else { diffuser(S.j[p].cid); programmer(); }
}
Manette.brancher((a, arg) => { if (a === 'rejouer') return mode === 'invite' ? Reseau.envoie({ t: 'rejouer' }) : lancerPartie(1); if (a === 'recit') return Reseau.envoie({ t: 'recit', g: arg }); if (a !== 'vol' && a !== 'trace' && a !== 'tampon' && a !== 'vire') Sons.joue('clic'); if (mode === 'invite') Reseau.envoie({ t: 'action', a, arg }); else recevoir(moi, a, arg); });
$('#fin').onclick = e => { if (e.target.id === 'bEncore') lancerPartie(1); if (e.target.id === 'bAcc') quitter(); };

/* ---------- Seul ---------- */
function essayer() { setMode('local'); $('#tele').hidden = true; ecran('jeu'); dessinerProfil({ duree: !mini, bouton: { txt: mini ? 'Choisir un mini-jeu' : 'Commencer la partie', f() { Sons.joue('entre'); $('#tele').hidden = false; sieges = [null, null, null, null]; sieges[profil.maison] = { ...profil, cid: '' }; moi = profil.maison; lancerPartie(); } }, note: 'L’ordinateur joue les trois autres maisons.' }); }

/* ---------- Télé : salon ---------- */
async function heberger(code) {
  try { await Reseau.heberger(code); } catch { Reseau.quitter(); bulle('Connexion impossible. Vérifie Internet et réessaie.', 4000); return false; }
  const q = qrcode(0, 'M'); q.addData(Reseau.lien()); q.make(); $('#qr').innerHTML = `<img alt="Code QR pour rejoindre" src="${q.createDataURL(8, 0)}">`; $('#code').textContent = Reseau.code; $('#lien').textContent = Reseau.lien(); return true;
}
function salon() { S = null; $('#oTours').closest('label').hidden = mini; setMode('hote'); $('#tele').hidden = false; ecran('salon'); peindreSalon(); }
const prises = sauf => S ? S.j.map(j => j.bot || j.cid === sauf ? null : j.nom) : sieges.map((s, i) => s && s.cid !== sauf ? monNom({ ...s, maison: i }) : null);
function peindreSalon() {
  $('#maisons').innerHTML = MA.map((m, i) => { const s = sieges[i]; return `<div class="maison ${s ? '' : 'libre'}" style="--c:${m.col}"><img src="img/b-${m.cle}.webp" alt="">${s ? sprite(s.perso, 2) : ''}<h3>${s ? esc(monNom({ ...s, maison: i })) : m.nom}</h3><p class="note">${s ? (Reseau.enLigne(s.cid) ? m.nom : 'Déconnecté') : 'Libre, sinon l’ordinateur'}</p></div>`; }).join('');
  const n = sieges.filter(Boolean).length; $('#bCommencer').disabled = !n; $('#avisSalon').textContent = n ? `${n} maison${n > 1 ? 's' : ''} sur 4. L’ordinateur joue les autres.` : 'En attente d’un premier téléphone…';
  sieges.forEach(s => { if (s) Reseau.a(s.cid, { t: 'salon', l: Langue.l, prises: prises(s.cid), maison: sieges.indexOf(s) }); });
}
const net = m => ({ nom: String(m.nom || '').trim().slice(0, 14), perso: Avatars.liste.includes(m.perso) ? m.perso : 'laura', maison: MA[m.maison] ? +m.maison : 0 });
// Un téléphone arrive (info) ou disparaît (null)
Reseau.salon = (cid, info) => {
  clearTimeout(coupures[cid]);
  if (S) {
    const p = S.j.findIndex(j => j.cid === cid);
    if (p < 0) { if (info) Reseau.a(cid, S.j.some(j => j.bot) ? { t: 'salon', l: Langue.l, prises: prises(cid), maison: S.j.findIndex(j => j.bot), tard: true } : { t: 'refus', m: 'Les quatre maisons jouent déjà.' }); return; }
    const J = S.j[p]; if (info) { if (J.abs) { J.abs = false; bulle(`${J.nom} est de retour.`); majAbs(); } Recit.actif ? Reseau.a(cid, { t: 'recit' }) : diffuser(cid); }
    else { const n = partie; coupures[cid] = setTimeout(() => { if (n !== partie || !S || Reseau.enLigne(cid)) return; J.abs = true; bulle(`${J.nom} a perdu la connexion. L’ordinateur joue en attendant.`, 4500); majAbs(); if (['regle', 'bilan'].includes(S.phase) && S.j.every((j, q) => j.bot || j.abs || S.prets[q])) { M.agir(S, -1, 'temps'); pousser(); } }, 7000); }
    return;
  }
  if (mode !== 'hote') return; let i = sieges.findIndex(s => s?.cid === cid);
  if (info) { const o = net(info); if (i < 0) { i = sieges[o.maison] ? sieges.findIndex(s => !s) : o.maison; if (i < 0) return Reseau.a(cid, { t: 'refus', m: 'Les quatre maisons sont prises.' }); sieges[i] = { ...o, cid }; Sons.joue('entre'); } }
  else if (i >= 0) { const s = sieges[i]; coupures[cid] = setTimeout(() => { if (!S && !Reseau.enLigne(cid) && sieges.includes(s)) { sieges[sieges.indexOf(s)] = null; peindreSalon(); } }, 20000); }
  peindreSalon();
};
/* ---------- Vue du plateau : boutons, clavier, téléphone ---------- */
let penche = 0;
function vuePlein(on = !$('#jeu').classList.contains('plein')) { $('#jeu').classList.toggle('plein', on); if (on && !document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {}); if (!on && document.fullscreenElement) document.exitFullscreen().catch(() => {}); [0, 250, 700].forEach(t => setTimeout(Tele.marges, t)); }
function voirLibre(on) { $('#libre').hidden = !on; document.querySelectorAll('#vues [data-v=observer]').forEach(b => b.setAttribute('aria-pressed', on)); }
$('#libre').onclick = e => { const b = e.target.closest('button'); if (b) { bougerVue('observer'); b.blur(); } };
function bougerVue(v) {
  if (v === 'plein') return vuePlein(); const c = Tele.vue; if (!c) return bulle('La vue en relief n’est pas disponible sur cet appareil.');
  if (v === 'observer') { const on = c.libre(); voirLibre(on); return; }
  if (v === 'vue') bulle(c.vue() === 'plateau' ? 'Plateau entier' : 'La vue suit le pion', 1500); voirLibre(c.mode === 'libre'); if (v === 'plus') c.zoom(.8); if (v === 'moins') c.zoom(1.25); if (v === 'tourne') c.tourne(Math.PI / 4); { const F = { gauche: [1, 0], droite: [-1, 0], haut: [0, 1], bas: [0, -1] }[v]; if (F) c.mode === 'libre' ? c.glisse(F[0] * 90, F[1] * 90) : c.tourne(-F[0] * .2, F[1] * .12); }
  if (v === 'incline') { c.tourne(0, [-.3, .75, -.45][penche]); penche = (penche + 1) % 3; } if (v === 'recentre') { penche = 0; c.recentre(); }
}
$('#vues').onclick = e => { const b = e.target.closest('button'); if (b) { bougerVue(b.dataset.v); b.blur(); } };
addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) vuePlein(false); });
Tele.choisir = c => { if (mode !== 'local' || !['choix', 'cap'].includes(S?.phase) || S.p !== moi || enBoucle || !S.options.some(o => (o.c ?? o) === c)) return false; recevoir(moi, S.phase, c); return true; };
Manette.camera(null);
const majAbs = () => { if (!enBoucle) { const v = M.vue(S); Tele.peindre(v); diffuser(); programmer(); } };
Reseau.recu = (de, m) => {
  if (mode === 'invite') return invite(m); if (mode !== 'hote') return;
  if (m.t === 'profil') {
    const o = net(m); if (S) { const J = S.j[o.maison]; if (m.pret && J.bot && !S.j.some(j => j.cid === de)) { Object.assign(J, { bot: false, abs: false, cid: de, perso: o.perso, nom: monNom(o) }); bulle(`${J.nom} rejoint ${MA[o.maison].les}.`); Tele.avatars(M.vue(S)); majAbs(); diffuser(de); } else if (m.pret) Reseau.a(de, { t: 'salon', prises: prises(de), maison: S.j.findIndex(j => j.bot), tard: true }); return; }
    const i = sieges.findIndex(s => s?.cid === de); if (i < 0) return; const s = sieges[i]; Object.assign(s, { nom: o.nom, perso: o.perso }); if (o.maison !== i && !sieges[o.maison]) { sieges[o.maison] = s; sieges[i] = null; } peindreSalon(); if (m.pret) lancerPartie(); return;
  }
  if (m.t === 'rejouer') { if (S?.phase === 'fin' && !enBoucle) lancerPartie(1); return; }
  if (m.t === 'recit') { if (S?.j.some(j => j.cid === de)) m.g === 'passer' ? Recit.passer() : m.g === 'avant' ? Recit.avant() : Recit.suite(true); return; }
  if (m.t === 'cam' && S && S.j[S.p]?.cid === de && Tele.vue) { if (m.v) { if (['vue', 'plus', 'moins', 'observer'].includes(m.v)) bougerVue(m.v); } else { const f = (x, k) => Number.isFinite(x) ? Math.max(-k, Math.min(k, x)) : 0; Tele.vue.mode === 'libre' ? Tele.vue.glisse(f(m.x, 200) * 2.4, f(m.y, 200) * 2.4) : Tele.vue.tourne(f(m.x, 200) * .009, f(m.y, 200) * .006); if (m.z > .3 && m.z < 3) Tele.vue.zoom(m.z); } return; }
  if (m.t === 'action' && S) { const p = S.j.findIndex(j => j.cid === de); if (p >= 0) recevoir(p, String(m.a), m.arg); }
};

/* ---------- Téléphone ---------- */
let etatNet = '', rompu = false;
function rejoindre(code) { setMode('invite'); Sons.ambiance(''); Manette.camera(g => Reseau.envoie({ t: 'cam', ...g })); $('#tele').hidden = true; Manette.vider(); ecran('rejoindre'); $('#rCode').value = code || ''; if (code) connecter(); }
function connecter() { const c = $('#rCode').value.trim(); if (!c) return; $('#rEtat').textContent = 'Connexion…'; Reseau.quitter(); Reseau.rejoindre(c, { ...profil }); try { history.replaceState(null, '', location.pathname + '?join=' + Reseau.code); } catch {} }
function invite(m) {
  if (m.t === 'refus') { $('#rEtat').textContent = m.m || 'Place refusée.'; ecran('rejoindre'); Reseau.quitter(); return; }
  if (m.t === 'salon') {
    Langue.propose(m.l);
    const nouveau = $('#jeu').hidden || !$('#pOk'); if (!m.tard || m.prises[profil.maison]) profil.maison = m.maison; ecran('jeu');
    const cle = JSON.stringify([m.prises, m.maison, !!m.tard]); if (!nouveau && cle === etatNet) return; etatNet = cle; const y = $('#manette .corps')?.scrollTop || 0, foc = document.activeElement?.id === 'pNom', dit = pret => Reseau.envoie({ t: 'profil', ...profil, pret });
    dessinerProfil({ prises: m.prises, change: m.tard ? null : () => dit(false), bouton: { txt: m.tard ? 'Entrer dans la partie' : 'Tout le monde est là, lancer !', f: () => dit(true) }, note: m.tard ? 'La partie a commencé. Tu prends la place de l’ordinateur.' : 'Ton choix s’affiche sur la télé.' }); if (!nouveau) { $('#manette .corps').scrollTop = y; if (foc) { const i = $('#pNom'); i.focus(); i.setSelectionRange(99, 99); } }
  }
  if (m.t === 'recit') { etatNet = ''; ecran('jeu'); Manette.recit(); }
  if (m.t === 'etat' && m.v?.v === 3) { etatNet = ''; ecran('jeu'); Manette.etat(m.v, m.p, m.reste); }
}
Reseau.etat = e => { if (mode !== 'invite') return; if (e === 'perdu') { if ($('#jeu').hidden) $('#rEtat').textContent = 'Partie introuvable pour l’instant, nouvel essai…'; else bulle('Connexion perdue, nouvel essai…', 4000); rompu = true; } else if (rompu) { rompu = false; bulle('De retour dans la partie.'); } };
$('#fCode').onsubmit = e => { e.preventDefault(); Sons.joue('clic'); connecter(); };

/* ---------- Boutons ---------- */
function regles() { fenetre(`<h2>Règles du jeu</h2><div class="reglesJ"><p><b>But :</b> avoir le plus d’étoiles quand la dernière cloche a sonné. À égalité, les Batzen décident.</p><h3>Un tour</h3><ol><li>Chaque maison lance un dé de 1 à 10 et avance de salle en salle. Avant de lancer, elle peut utiliser un objet de son sac. Aux croisements, elle choisit son chemin.</li><li>Quand tout le monde a joué, la cloche sonne. Le cours a lieu dans une salle qu’une maison a traversée, sinon l’emploi du temps décide.</li><li>Tout le monde joue le mini-jeu sur son téléphone. Il rapporte ${M.GAINS.join(', ')} Batzen selon la place.</li></ol><h3>L’étoile</h3><p>Passe sur sa case avec ${M.PRIX} Batzen pour l’acheter. Elle file ensuite ailleurs. Deux mentions surprises donnent encore une étoile à la fin.</p><h3>Les boutiques</h3><p>L’Épicerie magique, le Comptoir des gobelins et le Hall du concierge ouvrent au passage. Des sacs surprise flottent aussi au-dessus du tapis : passe dessus pour les prendre. Un achat par visite, ${M.SAC_MAX} objets au plus dans le sac.</p><ul class="cata">${Object.entries(M.OBJETS).map(([k, o]) => `<li><i class="obj o-${k}"></i><span><b>${o.nom}</b>, ${o.prix} Batzen. ${o.eff}</span></li>`).join('')}</ul><h3>Entre maisons</h3><p>Si tu t’arrêtes sur la case d’une autre maison, c’est le duel : un dé chacun, la plus haute prend ${M.DUEL} Batzen. Le fantôme peut même voler une étoile, pour ${M.VOL_ETOILE} Batzen. Dès le deuxième tour, un événement change une règle jusqu’à la cloche.</p><h3>Les cases</h3><ul><li><b class="c or">+${M.OR}</b> des Batzen</li><li><b class="c vent">−${M.VENT}</b> un courant d’air</li><li><b class="c surprise">?</b> une surprise</li>${['salle', 'biblio', 'cuisine', 'gare', 'toilettes', 'cour', 'trophees', 'infirmerie', 'observatoire'].map(k => `<li><b class="c porte">⌂</b> <b>${M.SALLES[k].nom}</b>. ${M.SALLES[k].txt}</li>`).join('')}</ul><h2>Les autres plateaux</h2><p>Mêmes dés, mêmes objets, mêmes mini-jeux. Seule change la façon de gagner des étoiles. La maison dernière au classement choisit le mini-jeu parmi trois.</p>${PlateauxUI.regles()}<h3>Bouger la vue</h3><p>Glisse pour tourner et incliner, pince ou utilise la molette pour zoomer, deux doigts ou clic droit pour glisser. Touche une case pour savoir ce qu’elle fait.</p><h3>Musique</h3><p class="note">${Sons.MORCEAUX.map(m => `« ${m.nom} », ${m.de} (${m.licence}).`).map(t => `<span>${t}</span> `).join('')}<span>Niveau sonore ajusté.</span></p></div><button class="or" id="bFermer">Fermer</button>`); $('#bFermer').onclick = fermer; }
function quitter() { Recit.passer(); partie++; S = null; moi = -1; file = []; enBoucle = false; clearTimeout(minT); oublierCoups(); sieges = [null, null, null, null]; Tele.fermer(); Manette.vider(); Reseau.quitter(); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); try { if (location.search) history.replaceState(null, '', location.pathname); } catch {} setMode(''); vuePlein(false); Manette.camera(null); accueil(); }
// Une partie gardée avant le remplacement de La mensongère reprend avec Les lierres rivaux
const gardee = () => { const g = garde.lit('coupe_partie'); return g && JSON.parse(JSON.stringify(g).replaceAll('"menteuse"', '"lierres"')); };
function accueil() { const g = gardee(); $('#bReprendre').hidden = !(g?.S?.v === 3 && (!g.S.jeu || Moteur.JEUX[g.S.jeu.cle]) && (g.mode === 'local' || Reseau.ok)); $('#infoReseau').hidden = Reseau.ok; $('#bHeberger').disabled = $('#bRejoindre').disabled = !Reseau.ok; ecran('accueil'); Sons.ambiance('chateau'); }
$('#oTours').innerHTML = durees(); $('#oTours').onchange = e => { tours = +e.target.value; };
$('#bRegles1').onclick = regles; $('#bHistoire').onclick = async () => { Sons.joue('clic'); const k = [...Avatars.nommes].sort(() => Math.random() - .5); await Recit.jouer(Recit.histoire([0, 1, 2, 3].map(i => ({ perso: k[i] })))); }; $('#bRegles2').onclick = () => { $('#outils').hidden = true; regles(); }; $('#bMini').onclick = () => { Sons.joue('clic'); fenetre(`<h2>Mini-jeux seuls</h2><p>Sans plateau : vous choisissez un cours après l’autre, et les points s’additionnent.</p><div class="rang"><button id="bM1" class="or">Seul, sur cet appareil</button><button id="bM2" ${Reseau.ok ? '' : 'disabled'}>Télé et téléphones</button></div>${Reseau.ok ? '' : '<p class="note">Les téléphones fonctionnent depuis la version mise en ligne sur GitHub Pages.</p>'}`); $('#bM1').onclick = () => { fermer(); mini = true; essayer(); }; $('#bM2').onclick = async () => { fermer(); mini = true; bulle('Ouverture de la partie…'); if (await heberger()) salon(); }; };
$('#cScene').addEventListener('click', e => { const k = e.target.closest('[data-jeu]')?.dataset.jeu; if (!k || S?.phase !== 'programme') return; Sons.joue('clic'); const p = mode === 'local' ? moi : S.j.findIndex(j => !j.bot); recevoir(Math.max(0, p), k === 'finir' ? 'finir' : 'programme', k); });
// Le plateau se choisit avant tout le reste
const choisirPlateau = f => { fenetre(PlateauxUI.menu()); $('#boite').querySelectorAll('[data-pl]').forEach(b => { b.onclick = () => { Sons.joue('clic'); plateau = b.dataset.pl; fermer(); f(); }; }); };
$('#bLocal').onclick = () => { mini = false; Sons.joue('clic'); choisirPlateau(essayer); };
$('#bHeberger').onclick = () => { mini = false; Sons.joue('clic'); choisirPlateau(ouvrirTele); };
const ouvrirTele = async () => { $('#bHeberger').disabled = true; bulle('Ouverture de la partie…'); if (await heberger()) salon(); $('#bHeberger').disabled = !Reseau.ok; };
$('#bRejoindre').onclick = () => rejoindre(''); $('#bRetour').onclick = $('#bRetour2').onclick = quitter; $('#bCommencer').onclick = () => { Sons.joue('clic'); lancerPartie(); };
$('#bReprendre').onclick = async () => { const g = gardee(); if (!g) return; S = g.S; if (g.mode === 'hote') { bulle('Réouverture de la partie…'); if (!await heberger(g.code)) { S = null; return; } } setMode(g.mode); $('#tele').hidden = false; moi = g.moi; tours = S.tours; plateau = S.plateau || 'chateau'; mini = !!S.mini; S.ev = []; S.j.forEach(j => { if (j.cid) j.abs = false; }); demarrer(); };
const menu = () => { $('#bSon').textContent = Sons.muet ? 'Son : coupé' : 'Son : activé'; $('#bMus').textContent = Sons.musique ? 'Musique : activée' : 'Musique : coupée'; $('#bMorceau').hidden = !Sons.musique; $('#bPlein').hidden = !document.documentElement.requestFullscreen; };
$('#cMenu').onclick = () => { menu(); $('#outils').hidden = !$('#outils').hidden; }; addEventListener('pointerdown', e => { if (!e.target.closest('#outils,#cMenu')) $('#outils').hidden = true; });
$('#bMus').onclick = () => { Sons.musique = !Sons.musique; menu(); }; $('#bMorceau').onclick = () => { const m = Sons.suivant(); bulle(`« ${m.nom} », ${m.de}`, 3000); };
$('#bSon').onclick = () => { Sons.muet = !Sons.muet; menu(); Sons.joue('clic'); }; $('#bPlein').onclick = () => { const f = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); f?.catch?.(() => bulle('Plein écran refusé ici.')); $('#outils').hidden = true; };
$('#bCode').onclick = () => { $('#outils').hidden = true; fenetre(`<h2>Rejoindre la partie</h2><div class="qrG">${$('#qr').innerHTML}</div><p class="codeG">${esc(Reseau.code)}</p><button class="or" id="bFermer">Fermer</button>`); $('#bFermer').onclick = fermer; };
$('#bQuitter').onclick = () => { $('#outils').hidden = true; fenetre('<h2>Quitter la partie ?</h2><p>Elle est sauvegardée : tu pourras la reprendre depuis l’accueil.</p><div class="rang"><button id="bOui" class="or">Quitter</button><button id="bFermer">Rester</button></div>'); $('#bFermer').onclick = fermer; $('#bOui').onclick = () => { fermer(); quitter(); }; };
$('#annonce').onclick = () => Tele.passer(); addEventListener('keydown', e => { if (Recit.actif) { if ([' ', 'Enter', 'ArrowRight'].includes(e.key) && !e.repeat) { e.preventDefault(); Recit.suite(); } if (e.key === 'ArrowLeft' && !e.repeat) Recit.avant(); if (e.key === 'Escape') Recit.passer(); return; } if (/INPUT|SELECT/.test(e.target.tagName) || (e.repeat && !/^Arrow|[-+=]/.test(e.key)) || (e.target.tagName === 'BUTTON' && [' ', 'Enter'].includes(e.key))) return; if ([' ', 'Enter'].includes(e.key) && Tele.attend) { e.preventDefault(); Tele.passer(); } if (e.key === 'Escape') fermer(); const K = { f: 'plein', v: 'vue', o: 'observer', O: 'observer', '+': 'plus', '=': 'plus', '-': 'moins', ArrowLeft: 'gauche', ArrowRight: 'droite', ArrowUp: 'haut', ArrowDown: 'bas', 0: 'recentre' }[e.key]; if (K && S && !e.metaKey && !e.ctrlKey && mode !== 'invite') { e.preventDefault(); bougerVue(K); } });
window.Coupe = { get S() { return S; }, get occupe() { return enBoucle; } }; // pour les essais automatiques
const jn = new URLSearchParams(location.search).get('join'); Langue.debut(); accueil(); if (jn && Reseau.ok) rejoindre(jn.slice(0, 5));
}
