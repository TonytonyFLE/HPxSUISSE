// MANETTE : l'écran du téléphone. Se redessine à partir de la vue V de son siège ; envoie des actions.
const Manette = (() => {
  const M = Moteur, { esc, sprite, plume } = Avatars, MA = M.MAISONS, el = () => document.querySelector('#manette');
  let V = null, moi = -1, agir = () => {}, attente = false, ech = 0, sel = [], carteN = '', dernier = '', objet = '';
  const FL = ['M12 3 4 12h5v9h6v-9h5z', 'M21 12 12 4v5H3v6h9v5z', 'M12 21l8-9h-5V3H9v9H4z', 'M3 12l9 8v-5h9V9h-9V4z'], SENS = ['en haut', 'à droite', 'en bas', 'à gauche'];
  const b = (a, arg, txt, c = '', off = false) => `<button class="${c}" data-a="${a}" data-g='${JSON.stringify(arg ?? null)}' ${off || attente ? 'disabled' : ''}>${txt}</button>`;
  const attend = t => `<p class="attend">${t}</p>`, nom = p => esc(V.j[p].nom), J = () => V.j[moi];
  const maison = p => `<span class="ligneM" style="--c:${MA[V.j[p].maison].col}"><span class="tete">${sprite(V.j[p].perso)}</span><b>${nom(p)}</b><em>${Tele.piece}${V.j[p].or}</em></span>`;

  const P = {
    tour() {
      if (V.p !== moi) return P.repos(`À ${nom(V.p)} de jouer. Regarde la télé.`); const o = J().objets, libre = !V.joue;
      if (objet === 'passe' && o.includes('passe')) return `<h2>Combien de pas ?</h2><div class="six">${[1, 2, 3, 4, 5, 6].map(n => b('objet', { o: 'passe', n }, n, 'or')).join('')}</div><button data-l="non" class="lien">Garder l’objet</button>`;
      return `<h2>À toi de jouer !</h2>${b('lancer', null, `<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="8" y="8" width="84" height="84" rx="16"/><circle cx="30" cy="30" r="9"/><circle cx="70" cy="30" r="9"/><circle cx="50" cy="50" r="9"/><circle cx="30" cy="70" r="9"/><circle cx="70" cy="70" r="9"/></svg>${V.double ? 'Lancer les deux dés' : 'Lancer le dé'}`, 'or enorme')}${o.length && libre ? `<h3>Ou d’abord un objet</h3>${o.map(k => k === 'passe' ? `<button class="objet" data-l="passe" ${attente ? 'disabled' : ''}><i class="obj o-passe"></i><span><b>${M.OBJETS[k].nom}</b>${M.OBJETS[k].eff}</span></button>` : b('objet', { o: k }, `<i class="obj o-${k}"></i><span><b>${M.OBJETS[k].nom}</b>${M.OBJETS[k].eff}</span>`, 'objet')).join('')}` : ''}`;
    },
    choix() { if (V.p !== moi) return P.repos(`${nom(V.p)} choisit son chemin.`); const min = Math.min(...V.options.map(o => o.etoile)); return `<h2>Encore ${V.reste} pas. Par où ?</h2><div class="croix">${V.options.map(o => b('choix', o.c, `<svg viewBox="0 0 24 24" role="img" aria-label="${SENS[o.d]}"><path d="${FL[o.d]}"/></svg><span>${Tele.etoile} à ${o.etoile + 1}</span>`, `d${o.d} ${o.etoile === min ? 'or' : ''}`)).join('')}</div><p class="note">En doré, le chemin le plus court vers l’étoile.</p>`; },
    etoile() { return V.p !== moi ? P.repos(`${nom(V.p)} a trouvé l’étoile !`) : `<h2>Tu as trouvé l’étoile !</h2><div class="grandeEt">${Tele.etoile}</div>${b('etoile', true, `L’acheter pour ${M.PRIX} Batzen`, 'or haut')}${b('etoile', false, 'Passer sans l’acheter')}<p class="note">Tu as ${J().or} Batzen.</p>`; },
    cible() { return V.p !== moi ? P.repos(V.motif === 'brume' ? `${nom(V.p)} choisit avec qui échanger.` : `Le fantôme écoute ${nom(V.p)}…`) : `<h2>${V.motif === 'brume' ? 'Prendre la place de qui ?' : 'Voler les Batzen de qui ?'}</h2>${V.options.map(q => b('cible', q, maison(q), 'large')).join('')}`; },
    classe() { return V.p !== moi ? P.repos(`${nom(V.p)} choisit le cours.`) : `<h2>Dernière au classement, ta maison choisit le cours</h2>${V.options.map(s => b('classe', s, M.SALLES[s].nom, 'large haut')).join('')}`; },
    regle() { const g = M.JEUX[V.jeu.cle]; return `<h2>${g.nom}</h2>${Tuto.essai(V.jeu.cle, V.tour, peindre)}${V.prets[moi] ? attend('Prêt. On attend les autres…') : b('pret', null, 'Je suis prêt', 'or haut')}<details class="regles"><summary>Les règles en trois phrases</summary><ol>${g.regles.map(r => `<li>${esc(r)}</li>`).join('')}</ol></details>`; },
    bilan() { const G = V.jeu, r = G.rangs[moi]; return `<h2>${G.ensemble ? (G.vies ? 'Réussi ensemble !' : 'Raté, mais ensemble') : r ? `${r + 1}e place` : 'Première place !'}</h2><p class="gainM">+${G.gains[moi]} ${Tele.piece}</p>${V.prets[moi] ? attend('On attend les autres…') : b('pret', null, 'Continuer', 'or haut')}`; },
    fin() { const r = V.podium.indexOf(moi); return `<h2>${r ? `${r + 1}e place` : 'La Coupe est à toi !'}</h2><div class="perso">${sprite(J().perso, r ? 0 : 2)}</div><p class="gainM">${Tele.etoile} ${J().et} · ${J().or} ${Tele.piece}</p>${b('rejouer', null, 'Rejouer', 'or')}`; },
    repos: t => `<div class="perso">${sprite(J().perso)}</div>${attend(t)}`,
    jeu() { return JX[V.jeu.cle](V.jeu); }
  };
  const JX = {
    plumes(G) {
      const m = G.main[moi], h = G.pile.at(-1)?.c; if (!m.length) return attend(G.sous === 'pause' ? 'Regarde la télé.' : 'Tu as fini. Reste silencieux…') + `<p class="nb">${h ?? ''}</p>`;
      return `<p class="nb"><small>Dernière plume</small>${h ?? '–'}</p><div class="mainP">${m.map((c, i) => `<div class="une ${i ? '' : 'prem'}">${plume(MA[J().maison].col)}<b>${c}</b></div>`).join('')}</div>${G.sous === 'vif' ? b('lever', null, `Lever ma plume ${m[0]}`, 'or enorme') : `<p class="attend">${G.sous === 'pause' ? 'Regarde bien tes plumes. Le silence arrive…' : 'Regarde la télé.'}</p>`}`;
    },
    code(G) {
      const E = G.essais[moi], fini = G.trouve.includes(moi), C = M.COULEURS, hist = `<div class="hist">${[...E].reverse().map(e => `<div>${e.l.map(x => plume(C[x].col)).join('')}${Tele.points(e.n)}</div>`).join('')}</div>`;
      if (G.sous !== 'vif' || fini || E.length >= 8) return `<h2>${fini ? 'Écrin ouvert !' : G.sous !== 'vif' ? 'Voici le code' : 'Plus d’essais'}</h2>${G.secret ? `<div class="cases">${G.secret.map(x => `<span>${plume(C[x].col)}</span>`).join('')}</div>` : ''}${hist}`;
      return `<div class="cases">${[0, 1, 2, 3].map(i => `<button data-l="ote${i}" aria-label="Place ${i + 1}">${sel[i] != null ? plume(C[sel[i]].col) + `<small>${C[sel[i]].nom}</small>` : i + 1}</button>`).join('')}</div><div class="couleurs">${C.map((c, i) => `<button data-l="col${i}" ${sel.includes(i) ? 'disabled' : ''}>${plume(c.col)}<small>${c.nom}</small></button>`).join('')}</div>${b('essai', sel, `Essayer (${8 - E.length} restant${E.length < 7 ? 's' : ''})`, 'or haut', sel.filter(x => x != null).length < 4)}${hist}`;
    },
    dose(G) {
      const c = G.ch[moi], reste = M.SAC.map((x, i) => [x, c.sac.filter(y => y === i).length]);
      return `<p class="potion">Potion ${G.manche} sur ${G.manches} · total ${G.total[moi]}</p><div class="dose"><p><small>Qualité</small><b>${c.etat === 'boum' ? 0 : c.q}</b></p><p class="${c.piq >= 5 ? 'chaud' : ''}"><small>Piquant, 7 au plus</small><b>${c.piq}</b></p></div>${c.tire.length ? `<p class="tire">${esc(M.SAC[c.tire.at(-1)][0])} : +${M.SAC[c.tire.at(-1)][1]}${M.SAC[c.tire.at(-1)][2] ? `, piquant ${M.SAC[c.tire.at(-1)][2]}` : ''}</p>` : '<p class="tire">Ton chaudron est vide.</p>'}${c.etat === 'va' && G.sous === 'vif' ? b('piocher', c.tire.length, 'Piocher un ingrédient', 'or enorme') + b('stop', null, `M’arrêter à ${c.q}`, 'haut', !c.tire.length) : attend(c.etat === 'boum' ? 'Ton chaudron a explosé.' : `Tu t’arrêtes à ${c.q}. On attend les autres…`)}<table class="sac"><caption>Encore dans ton sac</caption>${reste.map(([x, n]) => `<tr class="${n ? '' : 'zero'}"><td>${n} ×</td><td>${esc(x[0])}</td><td>+${x[1]}</td><td>${x[2] ? '<i class="pq"></i>'.repeat(x[2]) : ''}</td></tr>`).join('')}</table>`;
    },
    frise(G) {
      const D = M.DATES, r = G.rep[moi]; if (G.sous !== 'vif') return `<h2>${G.juste[moi] ? `Bien vu ! +${G.gagne[moi]}` : 'Raté'}</h2><p class="carteM"><small>${D[G.carte][0]}</small>${esc(D[G.carte][1])}</p>`;
      const trou = i => r === null ? b('place', i, 'Ici', 'trou') : r === i ? '<p class="mis">Ta réponse</p>' : ''; return `<p class="carteM">${esc(D[G.carte][1])}</p><p class="note">${r === null ? 'Du plus ancien au plus récent. C’était quand ?' : 'Réponse donnée. On attend les autres…'}</p><div class="ligneD">${G.ligne.map((x, i) => `${trou(i)}<div class="date"><b>${D[x][0]}</b><span>${esc(D[x][1])}</span></div>`).join('')}${trou(G.ligne.length)}</div>`;
    }
  };
  function peindre() {
    if (!V || moi < 0) return; const h = J(), k = V.phase === 'jeu' ? `${V.jeu.cle}${V.tour}/${V.jeu.essais?.[moi].length}` : V.phase; if (k !== carteN) { carteN = k; sel = []; objet = ''; }
    const m = MA[h.maison], actif = V.p === moi && ['tour', 'choix', 'etoile', 'cible', 'classe'].includes(V.phase);
    const html = `<header style="--c:${m.col}"><span class="tete">${sprite(h.perso)}</span><div><b>${esc(h.nom)}</b><small>${m.nom} · ${M.rang(V, moi)}${M.rang(V, moi) === 1 ? 'er' : 'e'}</small></div><p>${Tele.etoile}<em>${h.et}</em>${Tele.piece}<em>${h.or}</em></p></header><i id="mTemps" hidden></i><div class="corps ${actif ? 'actif' : ''} m-${V.phase === 'jeu' ? V.jeu.cle : V.phase}">${P[V.phase]()}</div>`;
    if (html === dernier) return; const c0 = el().querySelector('.corps'), y = c0?.scrollTop, cl = c0?.className; dernier = html; el().innerHTML = html; const c = el().querySelector('.corps'); if (c.className === cl) c.scrollTop = y; if (actif && !attente && cl && !cl.includes('actif')) navigator.vibrate?.(60);
  }
  setInterval(() => { const t = el()?.querySelector('#mTemps'); if (!t || !V) return; const r = (ech - performance.now()) / 1000, on = V.phase === 'jeu' && V.jeu.sous === 'vif' && V.jeu.cle !== 'plumes' && V.ms; t.hidden = !on; if (on) { t.style.setProperty('--r', Math.max(0, Math.min(1, r * 1000 / V.ms))); t.classList.toggle('vite', r < 10); } }, 200);
  addEventListener('click', e => {
    const x = e.target.closest('#manette button'); if (!x || x.disabled) return; const l = x.dataset.l;
    if (l) { if (l.startsWith('e:')) Tuto.geste(l.slice(2)); if (l === 'passe') objet = 'passe'; if (l === 'non') objet = ''; if (l.startsWith('ote')) { const i = +l.slice(3); sel[i] = null; } if (/^col\d/.test(l)) { let i = 0; while (i < 4 && sel[i] != null) i++; if (i < 4) sel[i] = +l.slice(3); } sel = Array.from(sel, v => v ?? null); return peindre(); }
    if (x.dataset.a === 'recit') return agir('recit', JSON.parse(x.dataset.g)); if (x.dataset.a) { attente = true; peindre(); setTimeout(() => { if (attente) { attente = false; peindre(); } }, 3500); agir(x.dataset.a, JSON.parse(x.dataset.g) ?? undefined); }
  });
  return {
    etat(v, p, reste) { V = v; moi = p; attente = false; ech = performance.now() + (reste || 0); peindre(); },
    brancher(f) { agir = f; }, recit() { V = null; dernier = ''; el().innerHTML = `<div class="corps"><h2>L’histoire commence</h2>${attend('Regarde la télé.')}<button class="or haut" data-a="recit" data-g='"suite"'>Suivant</button><button data-a="recit" data-g='"passer"'>Passer l’histoire</button></div>`; }, vider() { V = null; moi = -1; dernier = ''; el().innerHTML = ''; }, get V() { return V; }
  };
})();
