// SCÈNE : montre la copie V, joue les événements, relie les téléphones.
// Temps réel : l'appareil qui calcule (local ou hôte) reçoit les gestes, les trie, puis envoie à chacun sa vue.
{
const $ = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const M = Moteur, PERSOS = ['laura', 'delia', 'bjorn', 'anouk', 'chiara', 'elif', 'fabian', 'jan', 'kofi', 'ladina', 'luca', 'noemie', 'sophie', 'timo', 'yannick'];
const NOMS = { bjorn: 'Björn', noemie: 'Noémie' }, nomP = p => NOMS[p] || p[0].toUpperCase() + p.slice(1), COULEURS = ['#E0483E', '#F2B92E', '#4C8DF6', '#35B36B'];
const sprite = (p, pose = 0) => `<div class="sprite" style="background-image:url(img/p-${PERSOS.includes(p) || p === 'mattia' ? p : 'laura'}.webp);--pose:${pose}"></div>`;
const prof = (pose = 0) => `<div class="ammann" style="--pose:${pose}"></div>`;
const svgPlume = col => `<svg viewBox="0 0 40 96" aria-hidden="true"><path d="M20 3C7 14 2 34 6 54c2 11 8 19 13 24h2c5-6 9-14 11-24 4-20-1-40-12-51z" fill="#fff" stroke="#24120B" stroke-width="2"/><path d="M20 3c-6 5-10 12-12 20l12 4 11-4C29 15 25 8 20 3z" fill="${col}"/><path d="M20 8v86M20 40 8 32M20 54 8 46M20 46l11-8M20 60l10-8" stroke="#b59a6a" stroke-width="2" fill="none"/></svg>`;
const RECUL = 1300, HESITE = 5500, VA = 2000; // ms : signes des camarades de l'ordinateur
const FENETRE = 250, JUSTESSE = 130; // ms : gestes simultanés, tolérance du geste en mesure

let S = null, V = null, mode = 'local', moi = -1; // moi : siège joué ici, ou -1 (écran commun)
let file = [], enBoucle = false, partie = 0, ouvert = false, pause = false, fini = false, neuve = 0, savoir = null, envoye = 0;
let signes = []; // camarades de l'ordinateur : 0 calme, 1 hésite, 2 va lever
let minuteurs = [], tampon = [], minTampon = 0, sieges = [], tic = true;
const garde = { lit(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, met(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
tic = garde.lit('plumes_tic') !== false;
const attends = ms => new Promise(r => setTimeout(r, ms)), ecran = id => ['accueil', 'salon', 'rejoindre', 'jeu'].forEach(x => { $('#' + x).hidden = x !== id; });
let tb; const bulle = (t, ms = 2400) => { const b = $('#bulle'); b.textContent = t; b.classList.add('la'); clearTimeout(tb); tb = setTimeout(() => b.classList.remove('la'), ms); };

/* ---------- Annonces ---------- */
let sauter = null;
const annonce = (html, ms, son, v) => new Promise(r => {
  const a = $('#annonce'), t0 = performance.now(); a.innerHTML = html; a.hidden = false; if (son) Sons.joue(son, v); const b = a.querySelector('.barre'); if (b) b.style.animationDuration = ms + 'ms';
  const fin = force => { if (force !== true && performance.now() - t0 < 350) return; clearTimeout(t); sauter = null; a.hidden = true; a.innerHTML = ''; r(); }, t = setTimeout(() => fin(true), ms); sauter = fin;
});
$('#annonce').onclick = () => sauter?.();
const lecture = t => Math.min(6500, 1300 + t.length * 48);
const pop = (img, titre, txt, o = {}) => { $('#bulle').classList.remove('la'); return annonce(`<div class="pop ${o.bas ? 'annonceBas' : ''}">${img}<h3>${esc(titre)}</h3><p>${esc(txt)}</p><div class="barre"></div></div>`, o.ms || lecture(titre + txt), o.son, o.v); };
const fenetre = html => { $('#boite').innerHTML = html; $('#fenetre').hidden = false; $('#boite').scrollTop = 0; $('#boite button.or, #boite button')?.focus({ preventScroll: true }); gel(); };
const fermer = () => { if ($('#fenetre').hidden) return; $('#fenetre').hidden = true; gel(); };
$('#fenetre').onclick = e => { if (e.target.id === 'fenetre' && !fini) fermer(); };
// Seul contre l'ordinateur : une fenêtre ouverte met le jeu en pause
function gel() { const p = mode === 'local' && !!S && (!$('#fenetre').hidden || !$('#outils').hidden); if (p === pause) return; pause = p; programmer(); }

/* ---------- Table ---------- */
let T3 = null;
function mesurer() { if ($('#jeu').hidden) return; const h = $('#haut').getBoundingClientRect(), p = $('#pupitre').getBoundingClientRect(); T3?.marges(0, 0, h.bottom + 2, innerHeight - p.top + 2); }
addEventListener('resize', () => [0, 200, 700].forEach(t => setTimeout(mesurer, t))); ['#haut', '#pupitre'].forEach(e => new ResizeObserver(mesurer).observe($(e)));
function batir() {
  if (!T3 && typeof Table3D !== 'undefined') T3 = Table3D.make($('#table'));
  $('#jeu').classList.toggle('sans3d', !T3); T3?.marche(true); mesurer(); T3?.nouvelle(V.j.map((j, i) => ({ nom: j.nom, perso: j.perso, col: COULEURS[i] })), moi); T3?.cadre('table'); poserTout();
}
// Remet la table dans l'état de V, sans animation (reprise, reconnexion)
function poserTout() { if (T3) { T3.vider(); T3.total(V.n * V.manche); T3.mains(V.j.map((j, i) => j.nMain + V.pile.filter(x => x.p === i).length)); V.pile.forEach(x => T3.lever(x.p, x.c)); T3.vies(V.vies); T3.mains(V.j.map(j => j.nMain)); } }

/* ---------- Peinture ---------- */
const ici = () => moi >= 0 && V?.j[moi];
function peindreEleves() {
  if (!V) return;
  $('#joueurs').innerHTML = V.j.map((j, q) => { const abs = mode === 'hote' && j.cid && !j.bot && !Reseau.enLigne(j.cid), t = abs ? 'déconnecté' : V.phase === 'pret' ? (V.prets[q] ? 'concentré' : 'se prépare') : V.votes.includes(q) ? 'lève la main' : j.nMain ? `${j.nMain} plume${j.nMain > 1 ? 's' : ''}` : 'a fini'; const g = V.phase === 'jeu' && j.bot && j.nMain ? signes[q] || 0 : -1; return `<div class="eleve ${g > 0 ? 'signe' + g : ''} ${V.phase === 'pret' && V.prets[q] ? 'pret' : ''} ${abs ? 'absent' : ''}" style="--c:${COULEURS[q]}"><div class="tete">${sprite(j.perso)}</div><div><b>${esc(j.nom)}</b><small>${g === 2 ? 'va lever !' : g === 1 ? 'hésite…' : t}</small></div></div>`; }).join('');
}
function peindre() {
  if (!V) return; const haut = M.haut(V);
  $('#etat').innerHTML = `<b>Manche ${V.manche} sur ${V.manches}</b><span class="bougies" role="img" aria-label="${V.vies} bougie${V.vies > 1 ? 's' : ''} allumée${V.vies > 1 ? 's' : ''} sur ${V.viesMax}">${Array.from({ length: V.viesMax }, (_, i) => `<i class="bougie ${i < V.vies ? '' : 'off'}"></i>`).join('')}</span>`;
  peindreEleves();
  $('#niveau').innerHTML = `<span>Dernière plume</span><strong>${haut || '–'}</strong>`;
  if (!T3) $('#plat').innerHTML = V.pile.map(x => `<div class="plume" style="--c:${COULEURS[x.p]}">${svgPlume(COULEURS[x.p])}<span>${x.c}</span></div>`).join('');
  const J = ici(); $('#jeu').classList.toggle('commun', !J); $('#main').hidden = !J || V.phase === 'fin';
  if (J) $('#main').innerHTML = J.main.length ? J.main.map((c, i) => `<div class="plume ${i ? '' : 'premiere'} ${c === neuve ? 'neuve' : ''}">${svgPlume(COULEURS[moi])}<span>${c}</span></div>`).join('') : `<p class="note">Toutes tes plumes sont posées.</p>`;
  peindreActions();
}
const MOTIFS = { manche: ['Regarde tes plumes, puis fais silence.', 'Je me concentre'], erreur: ['On respire, et on reprend ensemble.', 'Je me reconcentre'], silence: ['Une plume de moins chacun.', 'Je me concentre'], souffle: ['Regarde bien tes plumes.', 'Je me reconcentre'], reprise: ['Pause. On reprend quand tout le monde est là.', 'Je me concentre'] };
function peindreActions() {
  const D = $('#actions'), J = ici(), btn = (t, f, c = '', off = false, dans = D) => { const b = document.createElement('button'); b.innerHTML = t; b.className = c; b.disabled = off; b.onclick = f; dans.append(b); return b; }; D.innerHTML = '';
  const dire = t => D.insertAdjacentHTML('beforeend', `<p>${esc(t)}</p>`);
  if (V.phase === 'fin') return dire('Le cours est terminé.');
  const absents = mode === 'hote' ? V.j.map((j, q) => q).filter(q => V.j[q].cid && !V.j[q].bot && !Reseau.enLigne(V.j[q].cid)) : [];
  absents.forEach(q => btn(`L’ordinateur remplace ${esc(V.j[q].nom)}`, () => { S.j[q].bot = true; pousser(); }));
  if (V.phase === 'pret') {
    const [t, b] = MOTIFS[V.motif] || MOTIFS.manche;
    if (!J) return dire(absents.length ? 'En attente du retour de l’élève déconnecté.' : 'Chaque élève se concentre sur son téléphone.');
    if (V.prets[moi]) return dire('Tu es prêt. On attend les autres…'); if (enBoucle) return dire(t);
    dire(t); btn(b, () => agir('pret'), 'or lever'); return;
  }
  if (!J) return dire(V.votes.length ? 'Quelqu’un propose de reprendre son souffle.' : 'Silence. Personne ne parle.');
  if (J.main.length) btn(`Lever ma plume ${J.main[0]}`, lever, 'or lever', !ouvert); else dire('Tu as fini. Reste silencieux…');
  if (savoir && savoir.c === J.main[0]) dire(savoir.t);
  const d = document.createElement('div'); d.className = 'deux'; D.append(d); const vote = V.votes.includes(moi), appel = V.votes.length && !vote;
  btn(vote ? 'Baisser la main' : appel ? 'D’accord, on souffle' : `Reprendre son souffle (${V.silences})`, () => agir('silence'), appel ? 'appel' : '', !ouvert || !V.silences || M.reste(V) < 2, d);
  if (J.main.length) btn(J.talent ? `Talent, d20 + ${J.bonus}` : 'Talent utilisé', () => agir('talent'), '', !ouvert || !J.talent || !J.main.length, d);
}

/* ---------- Métronome ---------- */
let mI = 0, mT = 0, mB = 0, mMs = 1000;
function battre() { clearTimeout(mT); if (!V || $('#jeu').hidden || pause) return; mMs = M.battement(V.graine + V.manche, mI); mB = performance.now(); T3?.battre(mI, mMs); if (tic && V.phase === 'jeu' && ouvert) Sons.joue('tic', mI); mI++; mT = setTimeout(battre, mMs); }
const enMesure = () => { const d = performance.now() - mB; return d <= JUSTESSE || mMs - d <= JUSTESSE; };

/* ---------- Événements ---------- */
async function jouer(N) {
  const nom = q => N.j[q].nom, n = partie, encore = () => n === partie; let montre = false; const voir = () => { V = N; montre = true; if (T3) T3.mains(N.j.map(j => j.nMain)); peindre(); };
  for (const e of N.ev) {
    if (!encore()) return;
    if (e.t === 'leve') {
      Sons.joue('leve', e.c); T3?.lever(e.p, e.c)?.then(() => T3.eclat(-1, e.juste ? '#fff' : COULEURS[e.p])); if (e.juste) { Sons.joue('juste'); bulle(`Geste parfait de ${nom(e.p)}, pile en mesure !`, 1500); }
      V = { ...V, pile: [...V.pile, { c: e.c, p: e.p }], j: V.j.map((j, q) => q === e.p ? { ...j, main: j.main.filter(c => c !== e.c), nMain: Math.max(0, j.nMain - 1) } : j) }; neuve = 0; peindre();
    }
    if (e.t === 'faute') {
      ouvert = false; Sons.joue('faute'); await attends(500); const chute = T3?.reveler(e.tombe); T3?.vies(e.vies); Sons.joue('bougie'); T3?.ammann(3); await chute; if (!encore()) return;
      const l = e.tombe.map(x => `${x.c} (${nom(x.p)})`).join(', '); await pop(prof(3), 'Trop tôt !', `${nom(e.p)} a levé ${e.c}, mais il restait plus léger : ${l}. ${e.vies ? `Il reste ${e.vies} bougie${e.vies > 1 ? 's' : ''}.` : 'La dernière bougie s’éteint.'}`); T3?.ammann(0);
    }
    if (e.t === 'reussie') { ouvert = false; await attends(1000); Sons.joue('manche'); T3?.fete(); T3?.ammann(2); await pop(prof(2), `Manche ${e.n} réussie`, ['', '« Propre. Encore, avec une plume de plus. »', '« Bien. Voyons si vous vous écoutez vraiment. »', '« Très bien. La dernière ne pardonne pas. »'][e.n] || '', { ms: 2800 }); T3?.ammann(0); N.j.forEach((_, q) => T3?.pose(q, 0)); }
    if (e.t === 'cadeau') await pop(prof(0), 'Reprenez votre souffle', 'Ammann vous accorde une pause de plus.', { ms: 2400 });
    if (e.t === 'manche') {
      if (e.n === 1 && !montre) { V = N; peindre(); await pop(prof(0), 'Professeure Ammann', '« Un sort juste vaut dix sorts forts. Levez vos plumes de la plus légère à la plus lourde. Et en silence. »', { ms: 6500 }); }
      neuve = 0; savoir = null; T3?.vider(); T3?.total(N.n * e.n); Sons.joue('pret'); voir(); await annonce(`<div class="gros">Manche ${e.n}</div>`, 1200);
    }
    if (e.t === 'go') { voir(); Sons.joue('go'); await annonce('<div class="gros">Silence…</div>', 1300); ouvert = true; peindre(); }
    if (e.t === 'vote') { voir(); if (!e.non && e.p !== moi && !N.ev.some(x => x.t === 'silence')) bulle(`${nom(e.p)} propose de reprendre son souffle.`); }
    if (e.t === 'silence') { ouvert = false; Sons.joue('silence'); T3?.ammann(2); await Promise.all([T3?.reveler(e.pose, true), pop(prof(2), 'On reprend son souffle', `Chacun pose sa plume la plus légère : ${e.pose.map(x => x.c).join(', ')}.`)]); T3?.ammann(0); }
    if (e.t === 'talent') {
      const N2 = e.legere === undefined; if (N2) { bulle(`${nom(e.p)} tente son talent : ${e.total}, ${e.ok ? 'réussi' : 'raté'}.`); Sons.joue('des'); }
      else { Sons.joue('des'); const D = v => `<div class="pop nu"><svg class="d20" viewBox="0 0 100 100"><path d="M50 3 92 27v46L50 97 8 73V27z" fill="#F2C46B" stroke="#24120B" stroke-width="4"/><path d="M50 3 24 66h52zM24 66 8 27M76 66l16-39M24 66l26 31 26-31" fill="none" stroke="#24120B" stroke-width="2" opacity=".45"/><text x="50" y="62">${v}</text></svg><p>${v === e.de ? `${e.de} + ${e.total - e.de} = ${e.total}. ${e.ok ? 'Réussi !' : 'Il fallait 13.'}` : 'Le dé roule…'}</p></div>`; const a = $('#annonce'), it = setInterval(() => { const t = a.querySelector('text'); if (t) t.textContent = 1 + Math.floor(Math.random() * 20); }, 70); await annonce(D('?'), 750); clearInterval(it); savoir = { c: e.c, t: !e.ok ? 'Tu ne sens rien de particulier.' : e.legere ? 'Ta plume est la plus légère de toutes !' : 'Quelqu’un tient une plume plus légère.' }; await annonce(D(e.de), 1300, e.ok ? 'talent' : ''); }
    }
    if (e.t === 'souffle') {
      ouvert = false; await attends(700); Sons.joue('vent'); bulle('Mattia souffle sur les plumes !', 2600); await (T3?.souffle(e.a, e.b) ?? attends(1500)); if (!encore()) return;
      const m = e.ca !== undefined && (e.a === moi || e.b === moi), perdu = e.a === moi ? e.ca : e.cb, recu = e.a === moi ? e.cb : e.ca; neuve = m ? recu : 0; savoir = null; voir();
      await pop(sprite('mattia', 0), 'Mattia a soufflé', m ? `Ta plume ${perdu} s’envole chez ${nom(e.a === moi ? e.b : e.a)}. Tu reçois la ${recu}.` : `${nom(e.a)} et ${nom(e.b)} ont échangé une plume.`);
    }
    if (e.t === 'fin') { voir(); await finale(N, e.gagne); return; }
  }
  if (encore()) voir();
}
async function finale(N, gagne) {
  ouvert = false; fini = true; const n = partie; if (mode !== 'invite') garde.met('plumes_partie', null); const b = M.bilan(N); await attends(gagne ? 900 : 300); if (n !== partie) return;
  Sons.joue(gagne ? 'final' : 'perdu'); if (gagne) T3?.fete(); T3?.ammann(gagne ? 2 : 0);
  await pop(prof(gagne ? 2 : 0), gagne ? 'Toutes les plumes sont levées' : 'Les bougies sont éteintes', gagne ? '« Voilà ce que j’appelle s’écouter. Lyfta. Retenez ce mot. »' : '« Vous connaissez le geste. Il vous manque la patience. Lyfta, quand même. »', { ms: 5200 }); if (n !== partie) return;
  if (T3) { $('#pupitre').style.visibility = 'hidden'; await T3.compter(i => Sons.joue('compte', i)); if (n !== partie) return; }
  Sons.joue('manque'); await pop(prof(0), 'Il en manque une', 'Ammann recompte ses sept plumes d’argent. Six. Elle ne dit rien, mais elle regarde longtemps vers la place de Mara.', { ms: 6500, bas: true }); if (n !== partie) return; $('#pupitre').style.visibility = ''; T3?.cadre('table');
  fenetre(`<h2>${gagne ? (b.sansFaute ? 'Exercice parfait' : 'Exercice réussi') : 'Exercice raté'}</h2><p>À reporter dans la partie :</p><ul class="bilan"><li><span>Sort appris</span><b>Lévitation « Lyfta ! »</b></li><li><span>Étoile du chapitre</span><b>${b.etoile ? '1 étoile' : 'aucune'}</b></li><li><span>Points de maison${b.justes >= M.JUSTES ? ', dont 5 pour les gestes en mesure' : ''}</span><b>${b.points ? '+' + b.points : '0'}</b></li><li><span>Gestes en mesure (${M.JUSTES} pour le bonus)</span><b>${b.justes}</b></li></ul>${gagne ? '' : '<p>La plume d’un élève reste collée au plafond. Mara s’en souviendra.</p>'}<div class="rang">${mode === 'invite' ? '<p class="note">L’hôte peut relancer le cours.</p>' : '<button id="bEncore" class="or">Rejouer</button>'}<button id="bAcc">Accueil</button></div>`);
  if ($('#bEncore')) $('#bEncore').onclick = () => { fermer(); demarrer(); }; $('#bAcc').onclick = () => { fermer(); quitter(); };
}

/* ---------- Boucle ---------- */
function lever() { if (!ouvert || !ici()?.main.length || performance.now() - envoye < 300) return; envoye = performance.now(); agir('lever', { juste: enMesure() }); }
function agir(a, arg = {}) { if (moi < 0 || !V || V.phase === 'fin') return; if (a !== 'lever') Sons.joue('clic'); if (mode === 'invite') Reseau.envoie({ t: 'action', a, arg }); else recevoir(moi, a, arg); }
function recevoir(p, a, arg = {}) {
  if (!S) return;
  // Les gestes presque simultanés sont réunis puis triés : un réseau lent ne crée pas de faute.
  if (a === 'lever') { if (S.phase !== 'jeu' || pause) return; tampon.push({ p, juste: !!arg.juste }); if (!minTampon) { const n = partie; minTampon = setTimeout(() => { minTampon = 0; const l = tampon; tampon = []; if (n === partie && S && M.lever(S, l)) pousser(); }, FENETRE); } return; }
  if (M.agir(S, p, a, arg)) pousser();
}
function pousser() {
  if (S.phase !== 'fin') garde.met('plumes_partie', { S, mode, code: Reseau.code }); diffuser(); file.push(M.vue(S, moi < 0 ? [] : [moi])); S.ev = []; programmer(true); boucle();
}
function diffuser(qui) { if (mode === 'hote') S.j.forEach((j, q) => { if (j.cid && (!qui || qui === j.cid)) Reseau.a(j.cid, { t: 'etape', moi: q, frais: !!qui, v: M.vue(S, q) }); }); }
// Camarades joués par l'ordinateur : nouveau délai après chaque geste
function programmer() {
  minuteurs.forEach(clearTimeout); minuteurs = []; if (!S || pause || enBoucle || file.length) return;
  if (S.phase === 'pret') { const l = S.j.map((j, q) => q).filter(q => S.j[q].bot && !S.prets[q]); if (l.length) minuteurs.push(setTimeout(() => recevoir(l[0], 'pret'), 420)); return; }
  if (S.phase !== 'jeu') return; const vus = S.expressifs !== false, l = [];
  S.j.forEach((j, q) => {
    let d = j.bot ? M.delai(S, q) : null; if (d == null) return; if (vus) d += RECUL; // même retard pour tous : l'ordre ne change pas
    minuteurs.push(setTimeout(() => recevoir(q, 'lever', { juste: Math.random() < .12 }), d)); if (!vus) return;
    l[q] = d <= VA ? 2 : d <= HESITE ? 1 : 0; [[1, HESITE], [2, VA]].forEach(([n, x]) => { if (d > x) minuteurs.push(setTimeout(() => signer(q, n), d - x)); });
  });
  S.j.forEach((j, q) => signer(q, l[q] || 0));
}
// Le langage du corps d'un camarade : ce que verrait un joueur autour d'une vraie table
function signer(q, n) { if (mode === 'hote' && S) S.j.forEach(j => { if (j.cid && !j.bot) Reseau.a(j.cid, { t: 'signe', q, n }); }); montrerSigne(q, n); }
function montrerSigne(q, n) { const av = signes[q] || 0; signes[q] = n; T3?.signe(q, n); if (av !== n) { if (n === 2) Sons.joue('clic'); peindreEleves(); } }
async function boucle() {
  if (enBoucle) return; enBoucle = true; const n = partie;
  while (file.length) { const N = file.shift(); if (N.frais) { V = N; ouvert = N.phase === 'jeu'; poserTout(); peindre(); } else await jouer(N); if (n !== partie) { enBoucle = false; if (file.length) boucle(); return; } }
  enBoucle = false; peindre(); programmer();
}
function ouvrirTable(N) { partie++; file = []; fini = ouvert = pause = false; neuve = 0; savoir = null; signes = []; tampon = []; clearTimeout(minTampon); minTampon = 0; V = N; $('#pupitre').style.visibility = ''; fermer(); $('#outils').hidden = true; sauter?.(true); ecran('jeu'); batir(); peindre(); mesurer(); mI = 0; battre(); }

/* ---------- Salon ---------- */
function salon(m) {
  mode = m; S = V = null; const l = m === 'hote' ? ['ouvert', 'ouvert', 'ouvert', 'vide'] : ['humain', 'ordi', 'ordi', 'vide'];
  sieges = l.map((type, i) => ({ type, perso: PERSOS[i], nom: '', cid: '', bonus: 3 })); $('#invitation').hidden = m !== 'hote'; $('#titreSalon').textContent = m === 'hote' ? 'Qui suit le cours ?' : 'Qui joue ?'; ecran('salon'); peindreSalon();
}
const pris = (p, q) => sieges.some((s, i) => i !== q && s.type !== 'vide' && s.perso === p);
function peindreSalon() {
  const types = { ...(mode === 'hote' ? { ouvert: 'Sur son téléphone' } : {}), humain: 'Sur cet appareil', ordi: 'Ordinateur', vide: 'Absent' };
  $('#sieges').innerHTML = sieges.map((s, q) => `<div class="siege" data-q="${q}" style="--c:${COULEURS[q]}"><div class="corps">${s.type === 'vide' ? '' : sprite(s.perso, s.cid ? 2 : 0)}</div>${s.type === 'vide' ? '' : s.cid ? `<b>${esc(s.nom || nomP(s.perso))}</b><p class="note">${Reseau.enLigne(s.cid) ? 'Connecté' : 'Déconnecté'}</p>` : `<div class="choix"><button data-d="-1" aria-label="Élève précédent">‹</button><input id="nom${q}" maxlength="14" autocomplete="off" aria-label="Prénom" placeholder="${nomP(s.perso)}" value="${esc(s.nom)}"><button data-d="1" aria-label="Élève suivant">›</button></div>${s.type === 'ouvert' ? '<p class="note">En attente du téléphone…</p>' : ''}`}<select id="type${q}" aria-label="Place ${q + 1}">${Object.entries(types).map(([k, t]) => `<option value="${k}" ${k === s.type ? 'selected' : ''}>${t}</option>`).join('')}</select>${s.type === 'vide' ? '' : `<label class="bonus">Bonus au jet de talent <input type="number" min="0" max="9" value="${s.bonus}"></label>`}</div>`).join('');
  $('#sieges').querySelectorAll('.siege').forEach(e => {
    const q = +e.dataset.q, s = sieges[q], n = e.querySelector('input[id^=nom]'), b = e.querySelector('.bonus input'); if (n) n.oninput = () => { s.nom = n.value.trim(); }; if (b) b.onchange = () => { s.bonus = Math.min(9, Math.max(0, Math.round(+b.value) || 0)); b.value = s.bonus; };
    e.querySelector('select').onchange = x => { if (s.cid) Reseau.a(s.cid, { t: 'refus' }); s.type = x.target.value; s.cid = ''; if (s.type === 'humain') sieges.forEach((z, i) => { if (i !== q && z.type === 'humain') z.type = mode === 'hote' ? 'ouvert' : 'ordi'; }); if (s.type !== 'vide' && pris(s.perso, q)) s.perso = PERSOS.find(p => !pris(p, q)); peindreSalon(); };
    e.querySelectorAll('[data-d]').forEach(x => { x.onclick = () => { let i = PERSOS.indexOf(s.perso); do i = (i + +x.dataset.d + PERSOS.length) % PERSOS.length; while (pris(PERSOS[i], q)); s.perso = PERSOS[i]; peindreSalon(); }; });
  });
  const n = sieges.filter(s => s.type !== 'vide' && (s.type !== 'ouvert' || s.cid)).length; $('#bCommencer').disabled = n < 2; $('#avisSalon').textContent = n < 2 ? 'Il faut au moins deux élèves.' : sieges.some(s => s.type === 'ouvert' && !s.cid) ? 'Les places sans téléphone resteront vides.' : '';
  if (mode === 'hote') sieges.forEach(s => s.cid && Reseau.a(s.cid, { t: 'attente', n }));
}
function demarrer() {
  const l = sieges.filter(s => s.type !== 'vide' && (s.type !== 'ouvert' || s.cid)); if (l.length < 2) return; minuteurs.forEach(clearTimeout);
  S = M.creer(l.map(s => ({ nom: s.nom || nomP(s.perso), perso: s.perso, bot: s.type === 'ordi', cid: s.cid, bonus: s.bonus })), { formule: $('#oFormule').value, mattia: $('#oMattia').checked }); S.debut = true; S.expressifs = $('#oSignes').checked;
  moi = l.findIndex(s => s.type === 'humain'); ouvrirTable(M.vue(S, moi < 0 ? [] : [moi])); pousser(); delete S.debut;
}
function quitter() { partie++; minuteurs.forEach(clearTimeout); clearTimeout(mT); T3?.marche(false); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); S = V = null; file = []; fini = ouvert = pause = false; Reseau.quitter(); sauter?.(true); if (location.search) history.replaceState(null, '', location.pathname); accueil(); }
function accueil() { const g = garde.lit('plumes_partie'); $('#bReprendre').hidden = !(g?.S?.v === 1 && (g.mode === 'local' || Reseau.ok)); $('#infoReseau').hidden = Reseau.ok; $('#bHeberger').disabled = $('#bRejoindre').disabled = !Reseau.ok; ecran('accueil'); }

/* ---------- Hôte ---------- */
async function heberger(code) {
  try { await Reseau.heberger(code); } catch { bulle('Connexion impossible. Vérifie Internet et réessaie.'); Reseau.quitter(); return false; }
  $('#code').textContent = Reseau.code; $('#lien').textContent = Reseau.lien(); const q = qrcode(0, 'M'); q.addData(Reseau.lien()); q.make(); $('#qr').innerHTML = `<img alt="Code QR pour rejoindre" src="${q.createDataURL(6, 0)}">`; return true;
}
Reseau.salon = (cid, info) => {
  if (S) { const J = S.j.find(j => j.cid === cid); if (J && info) { J.bot = false; if (V) V.j[S.j.indexOf(J)].bot = false; diffuser(cid); bulle(J.nom + ' est de retour.'); programmer(); } else if (info) Reseau.a(cid, { t: 'refus', m: 'Le cours a déjà commencé.' }); // Un téléphone coupé en plein silence : on s'arrête, sans pénalité
    if (J && !info && !J.bot && S.phase === 'jeu') { tampon = []; M.reprendre(S); bulle(`${J.nom} a perdu la connexion. On attend.`, 4000); pousser(); }
    if (V) peindre(); return; }
  let s = sieges.find(x => x.cid === cid);
  if (info) {
    if (!s) { const l = sieges.filter(x => x.type === 'ouvert' && !x.cid); s = l.find(x => x.perso === info.perso) || l[0]; if (!s) return Reseau.a(cid, { t: 'refus', m: 'Toutes les places sont prises.' }); s.cid = cid; }
    s.nom = info.nom; const q = sieges.indexOf(s); if (PERSOS.includes(info.perso)) { const o = sieges.find((x, i) => i !== q && x.perso === info.perso); if (!o || !o.cid) { if (o) o.perso = s.perso; s.perso = info.perso; } } Sons.joue('pret');
  }
  peindreSalon();
};
const COUPS = ['pret', 'lever', 'silence', 'talent'];
Reseau.recu = (de, m) => {
  if (mode === 'hote') { if (!S) return; const q = S.j.findIndex(j => j.cid === de); if (m.t === 'action' && q >= 0 && COUPS.includes(m.a) && !S.j[q].bot) recevoir(q, m.a, m.arg && typeof m.arg === 'object' ? m.arg : {}); return; }
  if (mode !== 'invite') return;
  if (m.t === 'attente') $('#rEtat').textContent = `Connecté ! ${m.n} élève${m.n > 1 ? 's' : ''} pour l’instant. Le cours va commencer.`;
  if (m.t === 'refus') { $('#rEtat').textContent = m.m || 'Ta place a été libérée.'; Reseau.quitter(); }
  if (m.t === 'signe' && V && V.j[m.q] && [0, 1, 2].includes(m.n)) montrerSigne(m.q, m.n);
  if (m.t === 'etape' && m.v?.v === 1) { const N = m.v, neuf = !!N.debut; moi = m.moi; if (!V || neuf || fini) { ouvrirTable(N); if (!neuf) N.frais = true; } else if (m.frais) { N.frais = true; file = []; } file.push(N); boucle(); }
};
Reseau.etat = e => { if (mode !== 'invite') return; if (V) bulle(e === 'perdu' ? 'Connexion perdue, nouvel essai…' : 'Connecté.'); else $('#rEtat').textContent = e === 'perdu' ? 'Partie introuvable pour l’instant, nouvel essai…' : 'Connecté.'; };

/* ---------- Invité ---------- */
let rp = 'laura';
function formulaire(code = '') {
  mode = 'invite'; S = V = null; ecran('rejoindre'); $('#rCode').value = code; const o = garde.lit('plumes_moi') || {}; $('#rNom').value = o.nom || ''; rp = PERSOS.includes(o.perso) ? o.perso : 'laura';
  const dess = () => { $('#rPerso').innerHTML = PERSOS.map(p => `<button type="button" class="pastille" data-p="${p}" aria-pressed="${p === rp}" aria-label="${nomP(p)}">${sprite(p)}</button>`).join(''); $('#rPerso').querySelectorAll('button').forEach(b => { b.onclick = () => { rp = b.dataset.p; dess(); }; }); }; dess();
}
$('#fRejoindre').onsubmit = e => { e.preventDefault(); mode = 'invite'; Sons.joue('clic'); const m = { nom: $('#rNom').value.trim() || nomP(rp), perso: rp }; garde.met('plumes_moi', m); $('#rEtat').textContent = 'Connexion…'; Reseau.quitter(); Reseau.rejoindre($('#rCode').value, m); };

/* ---------- Boutons ---------- */
const regles = () => { fenetre(`<h2>Règles du jeu</h2><div class="regles"><p><b>But :</b> ensemble, levez toutes les plumes de la plus légère (1) à la plus lourde (50), sans parler ni faire de signe.</p><h3>Une manche</h3><ol><li>Chacun reçoit des plumes que lui seul peut voir : une à la première manche, deux à la deuxième, et ainsi de suite.</li><li>Quand tout le monde s’est concentré, le silence commence. Il n’y a pas de tour : lève ta plume quand tu sens que c’est à toi.</li><li>Si quelqu’un tenait une plume plus légère, elle tombe et une bougie s’éteint. À la troisième bougie, l’exercice est raté.</li></ol><h3>Pour s’aider</h3><ul><li><b>Reprendre son souffle :</b> si tous sont d’accord, chacun pose sa plume la plus légère.</li><li><b>Talent :</b> une fois par partie, un jet de ${M.SEUIL} pour sentir si ta plume est la plus légère de toutes.</li><li><b>Geste parfait :</b> lève ta plume pile sur un battement du métronome. ${M.JUSTES} gestes en mesure donnent 5 points de maison.</li></ul><h3>Lire les camarades de l’ordinateur</h3><ul><li>Plus leur plume est proche de la dernière levée, plus vite ils jouent.</li><li><b>Hésite :</b> leur plume frémit. <b>Va lever :</b> elle monte et ils sortent leur baguette. Il te reste environ deux secondes pour passer avant.</li></ul><h3>À savoir</h3><ul><li>Ammann change de tempo exprès : compter les battements ne marche pas.</li><li>À la dernière manche, Mattia souffle et deux élèves échangent une plume.</li><li>Au clavier : Espace lève la plume.</li></ul></div><button id="bFermer" class="or">Fermer</button>`); $('#bFermer').onclick = fermer; };
$('#bRegles1').onclick = regles; $('#bRegles2').onclick = () => { $('#outils').hidden = true; if ($('#fenetre').hidden) regles(); };
$('#bLocal').onclick = () => { Sons.joue('clic'); salon('local'); };
$('#bHeberger').onclick = async () => { $('#bHeberger').disabled = true; bulle('Ouverture de la partie…'); S = null; if (await heberger()) salon('hote'); $('#bHeberger').disabled = false; };
$('#bRejoindre').onclick = () => formulaire(); $('#bRetour').onclick = $('#bRetour2').onclick = quitter; $('#bCommencer').onclick = demarrer;
$('#bCopier').onclick = async () => { try { await navigator.clipboard.writeText(Reseau.lien()); bulle('Lien copié.'); } catch { bulle('Copie le lien à la main.'); } };
const menu = () => { $('#bSon').textContent = Sons.muet ? 'Son : coupé' : 'Son : activé'; $('#bTic').textContent = tic ? 'Métronome : audible' : 'Métronome : muet'; $('#bPlein').hidden = !document.documentElement.requestFullscreen; };
$('#cMenu').onclick = () => { menu(); $('#outils').hidden = !$('#outils').hidden; gel(); };
addEventListener('pointerdown', e => { if (!e.target.closest('#outils,#cMenu') && !$('#outils').hidden) { $('#outils').hidden = true; gel(); } });
$('#bSon').onclick = () => { Sons.muet = !Sons.muet; menu(); Sons.joue('clic'); }; $('#bTic').onclick = () => { tic = !tic; garde.met('plumes_tic', tic); menu(); };
$('#bPlein').onclick = () => { const f = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); f?.catch?.(() => bulle('Plein écran refusé ici.')); };
$('#bQuitter').onclick = () => { $('#outils').hidden = true; if (!$('#fenetre').hidden) return; fenetre(`<h2>Quitter le cours ?</h2><p>${mode === 'invite' ? 'Tu pourras revenir avec le même code.' : 'La partie est sauvegardée : tu pourras la reprendre depuis l’accueil.'}</p><div class="rang"><button id="bOui" class="or">Quitter</button><button id="bFermer">Rester</button></div>`); $('#bFermer').onclick = fermer; $('#bOui').onclick = () => { fermer(); quitter(); }; };
$('#bReprendre').onclick = async () => {
  const g = garde.lit('plumes_partie'); if (!g) return; if (g.mode === 'hote') { bulle('Réouverture de la partie…'); S = g.S; mode = 'hote'; if (!await heberger(g.code)) { S = null; return; } }
  S = g.S; mode = g.mode; M.reprendre(S); moi = S.j.findIndex(j => !j.cid && !j.bot); sieges = [0, 1, 2, 3].map(i => { const j = S.j[i]; return j ? { type: j.cid ? 'ouvert' : j.bot ? 'ordi' : 'humain', perso: j.perso, nom: j.nom, cid: j.cid, bonus: j.bonus } : { type: 'vide', perso: PERSOS[i + 8], nom: '', cid: '', bonus: 3 }; });
  const N = M.vue(S, moi < 0 ? [] : [moi]); N.frais = true; ouvrirTable(N); file.push(N); diffuser(); boucle();
};
addEventListener('keydown', e => {
  if (e.repeat || /INPUT|SELECT/.test(e.target.tagName)) return; const ok = [' ', 'Enter'].includes(e.key);
  if (sauter && (ok || e.key === 'Escape')) { e.preventDefault(); return sauter(); }
  if (e.key === 'Escape' && !$('#fenetre').hidden && !fini) return fermer();
  if (e.key === ' ' && !$('#jeu').hidden && $('#fenetre').hidden && V) { e.preventDefault(); if (document.activeElement?.tagName === 'BUTTON') document.activeElement.blur(); if (V.phase === 'jeu') lever(); else if (V.phase === 'pret' && !enBoucle && moi >= 0 && !V.prets[moi]) agir('pret'); }
});
window.plumes = { get vue() { return V; }, get ouvert() { return ouvert; }, get libre() { return !enBoucle; }, get t3() { return T3; } }; // pour les tests : seulement ce que cet appareil peut voir
const inv = new URLSearchParams(location.search).get('join'); accueil(); if (inv && Reseau.ok) formulaire(inv.slice(0, 5).toUpperCase());
}
