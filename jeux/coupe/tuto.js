// TUTORIELS : la télé rejoue une petite démonstration avec le vrai affichage du cours,
// et chaque téléphone propose un essai pour rien, qui ne touche pas à la partie.
const Tuto = (() => {
  const M = Moteur, { esc, plume, sprite } = Avatars, C = M.COULEURS, D = M.DATES;
  const pl = (l, t = '') => `<div class="rangT">${l.map((x, i) => `<span>${plume(C[x].col)}${t ? `<small>${t[i]}</small>` : ''}</span>`).join('')}</div>`;
  const plG = o => ({ manche: 1, manches: 2, vies: 3, pile: [], chute: null, sous: 'vif', n: [1, 1, 1, 1], ...o });
  const pot = (tire, etat = 'va') => ({ tire, q: M.total21(tire), etat }), doG = (ch, a = [1, 1, 1, 1]) => ({ manche: 1, manches: 3, sous: 'vif', total: [0, 0, 0, 0], antidote: a, ch });
  const co = l => ({ sous: 'vif', trouve: [], secret: null, essais: l.map(x => x.map(n => ({ n }))) });
  const vo = (l, x) => ({ manche: 1, manches: 3, sous: x ? 'montre' : 'vif', t: [null, null, null, null], total: [0, 0, 0, 0], demo: l, x: x || null, pts: x?.map(y => y > 100 ? 0 : y) }), pq = { n: 1, max: 5, question: ['Combien d’os compte le squelette d’un adulte ?', 'os'], rep: [null, null, null, null], pts: [0, 0, 0, 0] };
  const fr = o => ({ sous: 'vif', ligne: [0, 9], carte: 4, n: 1, max: 6, rep: [null, null, null, null], pts: [0, 0, 0, 0], ...o });
  const S = { // [légende, état fabriqué ou html]
    plumes: () => [
      ['Chacun reçoit une plume numérotée de 1 à 50. Elle ne se voit que sur son téléphone.', `<div class="mainsT">${M.MAISONS.map(m => `<div class="une">${plume(m.col)}<b>?</b></div>`).join('')}</div>`],
      ['La plus petite se lève en premier. Ici, le 7. Personne ne parle, personne ne montre.', plG({ pile: [{ c: 7, p: 2 }] })],
      ['Ta plume est grande ? Attends. Plus le silence dure, plus c’est à toi.', plG({ pile: [{ c: 7, p: 2 }, { c: 19, p: 0 }] })],
      ['Une maison jouée par l’ordinateur prévient : elle hésite, puis elle va lever. Elle compte une plume par battement.', `<div class="signes grand"><span class="hesite" style="--c:#F2B92E">hésite…</span><span class="vaLever" style="--c:#4C8DF6">va lever !</span></div><div class="pouls la"><i></i><span>Un battement, une plume</span></div>`],
      ['Trop tôt ! Le 24 n’était pas encore levé. Une bougie s’éteint.', plG({ vies: 2, pile: [{ c: 7, p: 2 }, { c: 19, p: 0 }, { c: 41, p: 1 }], chute: { p: 1, l: [{ c: 24, p: 3 }] } })],
      ['Deux manches, avec une plume puis deux. Chaque bougie sauvée rapporte à tout le monde.', plG({ sous: 'reussi', pile: [{ c: 7, p: 2 }, { c: 19, p: 0 }, { c: 24, p: 3 }, { c: 41, p: 1 }] })]],
    code: () => [
      ['L’écrin cache quatre plumes, toutes de couleur différente.', `<div class="ecrin">${'<div class="cache">?</div>'.repeat(4)}</div>`],
      ['Sur ton téléphone, propose quatre couleurs dans l’ordre.', `<div class="ecrin">${'<div class="cache">?</div>'.repeat(4)}</div>${pl([0, 2, 4, 5])}`],
      ['Point plein : bonne couleur, bonne place. Point vide : bonne couleur, mauvaise place.', `<div class="ecrin">${[0, 1, 2, 3].map(x => plume(C[x].col)).join('')}</div>${pl([0, 2, 4, 5], ['juste', 'ailleurs', 'absente', 'absente'])}<p class="dit">${Tele.points([1, 1])}</p>`],
      ['Les autres voient tes points, jamais tes couleurs. Tu as huit essais.', co([[[1, 1], [2, 0]], [[0, 2]], [[1, 2], [2, 1], [2, 2]], [[0, 3]]])],
      ['La première maison qui ouvre l’écrin gagne. Les autres ont encore un peu de temps.', { ...co([[[1, 1], [2, 0]], [[0, 2], [1, 2]], [[1, 2], [2, 1], [2, 2], [4, 0]], [[0, 3]]]), secret: [0, 1, 2, 3], trouve: [2] }]],
    dose: () => [
      ['C’est un vingt-et-un. Deux cartes pour commencer, et leur total dans le chaudron.', doG([pot([6, 21]), pot([3, 17]), pot([32, 12]), pot([44, 5])])],
      ['Le valet, la dame et le roi valent 10. L’as vaut 11, ou 1 si tu dépasses.', doG([pot([10, 21]), pot([0, 17]), pot([32, 12]), pot([0, 5, 48])])],
      ['Pioche pour approcher 21. À 22, c’est du poison : la potion explose.', doG([pot([6, 21, 2]), pot([3, 17, 9], 'stop'), pot([32, 12, 8], 'boum'), pot([44, 5, 1])])],
      ['Un antidote par maison, pour tout le cours : il renvoie la carte de trop.', doG([pot([6, 21, 18], 'trop'), pot([3, 17, 9], 'stop'), pot([32, 12, 8], 'boum'), pot([44, 5, 1], 'stop')], [1, 1, 0, 1])],
      ['21 pile rapporte 5 points de plus. Trois potions s’additionnent.', doG([pot([6, 21, 4], 'pile'), pot([3, 17, 9], 'stop'), pot([32, 12, 8], 'boum'), pot([44, 5, 1], 'stop')])]],
    balai: () => [
      ['Garde le doigt appuyé : ton balai accélère vers la falaise.', vo([20, 35, 28, 40])],
      ['Lâche pour freiner. Le plus près du bord marque le plus.', vo([82, 91, 67, 74], [82, 91, 67, 74])],
      ['Après le bord, c’est la chute : zéro point.', vo([82, 91, 108, 74], [82, 91, 108, 74])],
      ['Deuxième vol, le brouillard cache la fin. Troisième vol, le verglas te fait glisser.', { ...vo([20, 35, 28, 40]), manche: 2 }]],
    proche: () => [
      ['Une question, et la réponse est toujours un nombre.', { ...pq, sous: 'vif' }],
      ['Tape ton estimation. Personne ne la voit avant la fin.', { ...pq, sous: 'vif', rep: [-1, null, -1, null] }],
      ['La plus proche marque 3 points, puis 2, puis 1. Le nombre exact en vaut 2 de plus.', { ...pq, sous: 'montre', juste: 206, rep: [150, 210, 300, 206], gagne: [1, 2, 0, 5] }]],
    frise: () => [
      ['Un événement apparaît, sans sa date.', fr({})],
      ['Choisis sa place sur la frise : avant, entre ou après les autres.', fr({ rep: [1, null, 1, 2] })],
      ['La date se dévoile, et la carte rejoint la frise. Bonne place : deux points.', fr({ sous: 'montre', ligne: [0, 4, 9], mis: 1, rep: [1, 1, 1, 2], juste: [1, 1, 1, 0], gagne: [3, 2, 2, 0] })],
      ['La première bonne réponse gagne un point de plus. Réfléchis, mais pas trop.', fr({ sous: 'montre', ligne: [0, 4, 9], mis: 1, rep: [1, 1, 1, 2], juste: [1, 1, 1, 0], gagne: [3, 2, 2, 0] })]]
  };
  Object.assign(S, Lot2.demos);
  /* ---------- Démonstration sur la télé ---------- */
  let min = 0; const stop = () => { clearTimeout(min); min = 0; };
  function tele(el, cle, X2) {
    stop(); const L = S[cle](); let i = -1; const pas = () => {
      if (!el.isConnected) return stop(); i = (i + 1) % L.length; const [t, x] = L[i];
      el.innerHTML = `<div class="demo s-${cle}">${typeof x === 'string' ? x : X2.scene(x)}</div><p class="legende"><b>${i + 1}</b><span>${esc(t)}</span></p><div class="pointsR">${L.map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div>`; Lot2.demo(el); if (typeof x !== 'string') X2.suite?.(x, el.querySelector('.demo')); if (x.demo) el.querySelectorAll('.volant').forEach((v, p) => { v.style.transition = 'left 1.6s ease-in'; setTimeout(() => { v.style.setProperty('--x', x.demo[p]); v.style.setProperty('--y', x.demo[p] > 100 ? 1 : 0); }, 60); if (x.x) v.closest('.falaise').classList.add('fini'); }); min = setTimeout(pas, 3000 + t.length * 38);
    }; pas();
  }
  /* ---------- Essai sur le téléphone ---------- */
  let E = null, redessine = () => {}, tT = 0;
  const g = (a, txt, c = '', off) => `<button class="${c}" data-l="e:${a}" ${off ? 'disabled' : ''}>${txt}</button>`, coach = (t, c = '') => `<p class="coach ${c}">${t}</p>`, encore = () => g('refaire', 'Recommencer l’essai', 'lien');
  const note = (l, s) => { const p = l.filter((x, i) => x === s[i]).length; return [p, l.filter(x => s.includes(x)).length - p]; };
  const X = {
    plumes: {
      init: () => ({ pile: 12, fin: '' }),
      html: e => `<p class="nb"><small>Dernière plume</small>${e.pile}</p><div class="mainP"><div class="une prem">${plume('#F2C46B')}<b>18</b></div></div>${e.fin === 'bien' ? coach('Parfait : 12, puis 15, puis 18. Tu as laissé passer le 15.', 'bien') + encore() : e.fin === 'tot' ? coach('Trop tôt. Quelqu’un avait encore le 15 : une bougie s’éteint.', 'mal') + encore() : coach(e.pile === 12 ? 'Tu as le 18. Quelqu’un a peut-être une plume entre 12 et 18. Attends un peu…' : 'Le 15 vient de se lever. Plus personne ne bouge. À toi !') + g('lever', 'Lever ma plume 18', 'or haut')}`,
      va(e, a) { if (a === 'lever') { clearTimeout(tT); e.fin = e.pile === 15 ? 'bien' : 'tot'; Sons.joue(e.fin === 'bien' ? 'leve' : 'faute', 18); } },
      depart(e) { tT = setTimeout(() => { if (E?.e === e && !e.fin) { e.pile = 15; redessine(); } }, 5500); }
    },
    code: {
      init: () => ({ s: [2, 0, 5, 1], l: [], n: null }),
      html: e => `<p class="note">Pour l’essai, l’écrin est ouvert :</p><div class="cases petit">${e.s.map(x => `<span>${plume(C[x].col)}</span>`).join('')}</div><p class="note">Ta proposition :</p><div class="cases petit">${[0, 1, 2, 3].map(i => `<span>${e.l[i] != null ? plume(C[e.l[i]].col) : i + 1}</span>`).join('')}</div>${e.n ? `<p class="gainM">${Tele.points(e.n)}</p>` + coach(e.n[0] === 4 ? 'Quatre points pleins : l’écrin s’ouvre !' : `${e.n[0]} bien placée${e.n[0] > 1 ? 's' : ''}, ${e.n[1]} de la bonne couleur mais ailleurs${e.n[0] + e.n[1] < 4 ? `, ${4 - e.n[0] - e.n[1]} absente${4 - e.n[0] - e.n[1] > 1 ? 's' : ''}` : ''}.`, e.n[0] === 4 ? 'bien' : '') + g('refaire', 'Essayer d’autres couleurs', 'lien') : `<div class="couleurs">${C.map((c, i) => g('c' + i, `${plume(c.col)}<small>${c.nom}</small>`, '', e.l.includes(i))).join('')}</div>${coach(e.l.length ? `Encore ${4 - e.l.length} couleur${e.l.length < 3 ? 's' : ''}.` : 'Touche quatre couleurs et regarde les points.')}`}`,
      va(e, a) { if (a[0] === 'c' && e.l.length < 4) { e.l.push(+a.slice(1)); if (e.l.length === 4) { e.n = note(e.l, e.s); Sons.joue(e.n[0] === 4 ? 'trouve' : 'essai'); } } }
    },
    dose: {
      init: () => ({ sac: [16, 8, 30], tire: [5, 40], etat: 'va' }), // ordre fixe : 6 + 2 = 8, puis 12, puis 21, puis trop
      html: e => { const q = M.total21(e.tire); return `<div class="main21">${e.tire.map(Tele.carte21).join('')}</div><p class="q21 ${e.etat}">${e.etat === 'boum' ? 'Boum !' : q}<small>sur 21</small></p>${e.etat === 'stop' ? coach(q === 21 ? '21 pile ! Cinq points de plus.' : `Ta potion vaut ${q}. ${q < 17 ? 'Tu pouvais encore oser.' : 'Bien vu.'}`, 'bien') + encore() : e.etat === 'boum' ? coach('Plus de 21 : la potion explose et ne vaut rien.', 'mal') + encore() : coach(q === 21 ? '21 pile ! Arrête-toi vite.' : q < 12 ? 'Aucune carte ne peut te faire dépasser 21. Pioche !' : 'Une grosse carte te ferait dépasser. Tu oses ?') + g('pioche', 'Piocher une carte', 'or haut') + g('stop', `M’arrêter à ${q}`)}`; },
      va(e, a) { if (a === 'stop') { e.etat = 'stop'; Sons.joue('stop'); } if (a === 'pioche' && e.sac.length) { e.tire.push(e.sac.shift()); if (M.total21(e.tire) > 21) e.etat = 'boum'; Sons.joue(e.etat === 'boum' ? 'boum' : 'carte'); } }
    },
    balai: {
      init: () => ({ t: 0, x: null }),
      html: e => `<div class="falaise petite v1"><div class="piste" style="--c:#F2B92E"><i class="bord"></i><div class="volant" id="essaiVol" style="--x:${e.x ?? 0};--y:${e.x > 100 ? 1 : 0}">${sprite('laura')}<i class="balaiI"></i></div></div></div>${e.x === null ? '<button class="or enorme" data-essai>Garde le doigt appuyé</button>' : coach(e.x > 100 ? 'Trop tard : après le bord, zéro point.' : `${Math.round(e.x)} sur 100. ${e.x > 88 ? 'Quel sang-froid !' : 'Tu peux lâcher plus tard.'}`, e.x > 100 ? 'mal' : 'bien') + encore()}`, va() {}
    },
    proche: {
      init: () => ({ r: null }),
      html: e => `<p class="carteM">Combien de marches a l’escalier de la tour nord ?</p>${e.r === null ? coach('Pour l’essai, choisis une estimation.') + `<div class="six">${[40, 90, 130, 200, 400].map(n => g('r' + n, n)).join('')}</div>` : coach(`Il y en a 142. Tu as dit ${e.r} : ${Math.abs(e.r - 142) < 20 ? 'très proche, trois points !' : 'une autre maison sera peut-être plus proche.'}`, Math.abs(e.r - 142) < 20 ? 'bien' : '') + encore()}`,
      va(e, a) { if (a[0] === 'r') { e.r = +a.slice(1); Sons.joue('juste'); } }
    },
    frise: {
      init: () => ({ r: null }),
      html(e) { const L = [['6 h', 'Le réveil au dortoir'], ['12 h', 'La fondue à la Grande salle'], ['21 h', 'Le couvre-feu']], t = i => e.r === null ? g('p' + i, 'Ici', 'trou') : ''; return `<p class="carteM">${e.r !== null ? '<small>16 h</small>' : ''}Le goûter</p>${e.r === null ? coach('Où va cette carte ? Touche le bon emplacement.') : e.r === 2 ? coach('Exact. En vrai, ce sont des dates de l’histoire.', 'bien') + encore() : coach('Pas tout à fait : le goûter est à 16 h, entre midi et 21 h.', 'mal') + encore()}<div class="ligneD">${L.map(([h, x], i) => `${t(i)}<div class="date"><b>${h}</b><span>${x}</span></div>`).join('')}${t(3)}</div>`; },
      va(e, a) { if (a[0] === 'p') { e.r = +a[1]; Sons.joue(e.r === 2 ? 'juste' : 'faute'); } }
    }
  };
  Object.assign(X, Lot2.essais({ g, coach, encore, redessine: () => redessine(), get E() { return E; } }));
  // Essai du balai : même vol que la piste claire
  let t0 = 0; const bouge = () => { const v = document.querySelector('#essaiVol'), w = M.VOLS[0]; if (!t0 || !v) return; const x = M.arret(w, (performance.now() - t0) / 1000); v.style.setProperty('--x', Math.min(108, x)); if (x > 106) return lache(); requestAnimationFrame(bouge); };
  const lache = () => { if (!t0) return; const s = (performance.now() - t0) / 1000; t0 = 0; if (E?.cle === 'balai') { E.e.x = Math.min(108, M.arret(M.VOLS[0], s)); Sons.joue(E.e.x > 100 ? 'faute' : 'juste'); redessine(); } };
  addEventListener('pointerdown', e => { const x = e.target.closest?.('[data-essai]'); if (x && !t0) { t0 = performance.now(); x.textContent = 'Lâche pour freiner !'; requestAnimationFrame(bouge); } }); ['pointerup', 'pointercancel'].forEach(k => addEventListener(k, lache));
  function lance(cle, id) { clearTimeout(tT); E = { cle, id, e: X[cle].init() }; X[cle].depart?.(E.e); }
  return {
    tele, stop, essai(cle, id, f) { redessine = f; if (!E || E.id !== id || E.cle !== cle) lance(cle, id); return `<div class="essai"><p class="pourRien">Essai pour rien</p>${X[cle].html(E.e)}</div>`; },
    geste(a, seul) { if (!E) return; if (a === 'refaire') lance(E.cle, E.id); else X[E.cle].va(E.e, a); if (seul) redessine(); }, fini() { clearTimeout(tT); E = null; }
  };
})();
