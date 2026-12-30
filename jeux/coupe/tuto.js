// TUTORIELS : la télé rejoue une petite démonstration avec le vrai affichage du cours,
// et chaque téléphone propose un essai pour rien, qui ne touche pas à la partie.
const Tuto = (() => {
  const M = Moteur, { esc, plume } = Avatars, C = M.COULEURS, D = M.DATES;
  const pl = (l, t = '') => `<div class="rangT">${l.map((x, i) => `<span>${plume(C[x].col)}${t ? `<small>${t[i]}</small>` : ''}</span>`).join('')}</div>`;
  const plG = o => ({ manche: 1, manches: 2, vies: 3, pile: [], chute: null, sous: 'vif', n: [1, 1, 1, 1], ...o });
  const pot = (q, piq, tire, etat = 'va') => ({ q, piq, tire, etat }), doG = ch => ({ manche: 1, manches: 3, sous: 'vif', total: [0, 0, 0, 0], ch });
  const co = l => ({ sous: 'vif', trouve: [], secret: null, essais: l.map(x => x.map(n => ({ n }))) });
  const fr = o => ({ sous: 'vif', ligne: [0, 9], carte: 4, n: 1, max: 6, rep: [null, null, null, null], pts: [0, 0, 0, 0], ...o });
  const S = { // [légende, état fabriqué ou html]
    plumes: () => [
      ['Chacun reçoit une plume numérotée de 1 à 50. Elle ne se voit que sur son téléphone.', `<div class="mainsT">${M.MAISONS.map(m => `<div class="une">${plume(m.col)}<b>?</b></div>`).join('')}</div>`],
      ['La plus petite se lève en premier. Ici, le 7. Personne ne parle, personne ne montre.', plG({ pile: [{ c: 7, p: 2 }] })],
      ['Ta plume est grande ? Attends. Plus le silence dure, plus c’est à toi.', plG({ pile: [{ c: 7, p: 2 }, { c: 19, p: 0 }] })],
      ['Trop tôt ! Le 24 n’était pas encore levé. Une bougie s’éteint.', plG({ vies: 2, pile: [{ c: 7, p: 2 }, { c: 19, p: 0 }, { c: 41, p: 1 }], chute: { p: 1, l: [{ c: 24, p: 3 }] } })],
      ['Deux manches, avec une plume puis deux. Chaque bougie sauvée rapporte à tout le monde.', plG({ sous: 'reussi', pile: [{ c: 7, p: 2 }, { c: 19, p: 0 }, { c: 24, p: 3 }, { c: 41, p: 1 }] })]],
    code: () => [
      ['L’écrin cache quatre plumes, toutes de couleur différente.', `<div class="ecrin">${'<div class="cache">?</div>'.repeat(4)}</div>`],
      ['Sur ton téléphone, propose quatre couleurs dans l’ordre.', `<div class="ecrin">${'<div class="cache">?</div>'.repeat(4)}</div>${pl([0, 2, 4, 5])}`],
      ['Point plein : bonne couleur, bonne place. Point vide : bonne couleur, mauvaise place.', `<div class="ecrin">${[0, 1, 2, 3].map(x => plume(C[x].col)).join('')}</div>${pl([0, 2, 4, 5], ['juste', 'ailleurs', 'absente', 'absente'])}<p class="dit">${Tele.points([1, 1])}</p>`],
      ['Les autres voient tes points, jamais tes couleurs. Tu as huit essais.', co([[[1, 1], [2, 0]], [[0, 2]], [[1, 2], [2, 1], [2, 2]], [[0, 3]]])],
      ['La première maison qui ouvre l’écrin gagne. Les autres ont encore un peu de temps.', { ...co([[[1, 1], [2, 0]], [[0, 2], [1, 2]], [[1, 2], [2, 1], [2, 2], [4, 0]], [[0, 3]]]), secret: [0, 1, 2, 3], trouve: [2] }]],
    dose: () => [
      ['Tout le monde a le même sac. Pioche : chaque ingrédient améliore ta potion.', doG([pot(1, 0, [0]), pot(3, 0, [2]), pot(2, 0, [1]), pot(1, 0, [0])])],
      ['Les ingrédients forts ajoutent aussi du piquant.', doG([pot(4, 2, [0, 4]), pot(5, 1, [2, 3]), pot(6, 3, [1, 5]), pot(3, 1, [0, 3])])],
      [`${M.PIQUANT} piquants, ça tient. Un de plus, et la potion explose : zéro point.`, doG([pot(9, 5, [5]), pot(10, 4, [4]), pot(12, 7, [5]), pot(0, 8, [5], 'boum')])],
      ['Arrête-toi quand tu veux. Une potion modeste vaut mieux qu’un plafond à nettoyer.', doG([pot(9, 5, [5], 'stop'), pot(14, 6, [1], 'stop'), pot(12, 7, [5], 'stop'), pot(0, 8, [5], 'boum')])],
      ['Trois potions s’additionnent. La meilleure somme gagne.', doG([pot(9, 5, [5], 'stop'), pot(14, 6, [1], 'stop'), pot(12, 7, [5], 'stop'), pot(0, 8, [5], 'boum')])]],
    frise: () => [
      ['Un événement apparaît, sans sa date.', fr({})],
      ['Choisis sa place sur la frise : avant, entre ou après les autres.', fr({ rep: [1, null, 1, 2] })],
      ['La date se dévoile, et la carte rejoint la frise. Bonne place : deux points.', fr({ sous: 'montre', ligne: [0, 4, 9], mis: 1, rep: [1, 1, 1, 2], juste: [1, 1, 1, 0], gagne: [3, 2, 2, 0] })],
      ['La première bonne réponse gagne un point de plus. Réfléchis, mais pas trop.', fr({ sous: 'montre', ligne: [0, 4, 9], mis: 1, rep: [1, 1, 1, 2], juste: [1, 1, 1, 0], gagne: [3, 2, 2, 0] })]]
  };
  /* ---------- Démonstration sur la télé ---------- */
  let min = 0; const stop = () => { clearTimeout(min); min = 0; };
  function tele(el, cle, scene) {
    stop(); const L = S[cle](); let i = -1; const pas = () => {
      if (!el.isConnected) return stop(); i = (i + 1) % L.length; const [t, x] = L[i];
      el.innerHTML = `<div class="demo s-${cle}">${typeof x === 'string' ? x : scene(x)}</div><p class="legende"><b>${i + 1}</b><span>${esc(t)}</span></p><div class="pointsR">${L.map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div>`; min = setTimeout(pas, 3000 + t.length * 38);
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
      init: () => ({ sac: [2, 3, 5, 4, 1, 5], q: 0, piq: 0, der: -1, etat: 'va' }), // ordre fixe : la cinquième pioche est encore sûre, la sixième explose
      html: e => `<div class="dose"><p><small>Qualité</small><b>${e.etat === 'boum' ? 0 : e.q}</b></p><p class="${e.piq >= 5 ? 'chaud' : ''}"><small>Piquant, ${M.PIQUANT} au plus</small><b>${e.piq}</b></p></div>${e.etat === 'stop' ? coach(`Bien. Ta potion vaut ${e.q} points${e.piq < 4 ? ', et tu pouvais encore oser un peu' : ', juste avant les ennuis'}.`, 'bien') + encore() : e.etat === 'boum' ? coach('Boum ! Trop de piquant, la potion ne vaut plus rien.', 'mal') + encore() : coach(e.der < 0 ? 'Pioche un premier ingrédient.' : `${esc(M.SAC[e.der][0])} : +${M.SAC[e.der][1]} qualité${M.SAC[e.der][2] ? `, +${M.SAC[e.der][2]} piquant` : ', aucun piquant'}. ${e.piq >= 5 ? 'Ça commence à fumer…' : 'On continue ?'}`) + g('pioche', 'Piocher', 'or haut') + g('stop', `M’arrêter à ${e.q}`, '', e.der < 0)}`,
      va(e, a) { if (a === 'stop') { e.etat = 'stop'; Sons.joue('stop'); } if (a === 'pioche' && e.sac.length) { e.der = e.sac.shift(); const s = M.SAC[e.der]; e.q += s[1]; e.piq += s[2]; if (e.piq > M.PIQUANT) e.etat = 'boum'; Sons.joue(e.etat === 'boum' ? 'boum' : 'bulle', s[1]); } }
    },
    frise: {
      init: () => ({ r: null }),
      html(e) { const L = [['6 h', 'Le réveil au dortoir'], ['12 h', 'La fondue à la Grande salle'], ['21 h', 'Le couvre-feu']], t = i => e.r === null ? g('p' + i, 'Ici', 'trou') : ''; return `<p class="carteM">${e.r !== null ? '<small>16 h</small>' : ''}Le goûter</p>${e.r === null ? coach('Où va cette carte ? Touche le bon emplacement.') : e.r === 2 ? coach('Exact. En vrai, ce sont des dates de l’histoire.', 'bien') + encore() : coach('Pas tout à fait : le goûter est à 16 h, entre midi et 21 h.', 'mal') + encore()}<div class="ligneD">${L.map(([h, x], i) => `${t(i)}<div class="date"><b>${h}</b><span>${x}</span></div>`).join('')}${t(3)}</div>`; },
      va(e, a) { if (a[0] === 'p') { e.r = +a[1]; Sons.joue(e.r === 2 ? 'juste' : 'faute'); } }
    }
  };
  function lance(cle, id) { clearTimeout(tT); E = { cle, id, e: X[cle].init() }; X[cle].depart?.(E.e); }
  return {
    tele, stop, essai(cle, id, f) { redessine = f; if (!E || E.id !== id || E.cle !== cle) lance(cle, id); return `<div class="essai"><p class="pourRien">Essai pour rien</p>${X[cle].html(E.e)}</div>`; },
    geste(a) { if (!E) return; if (a === 'refaire') lance(E.cle, E.id); else X[E.cle].va(E.e, a); }, fini() { clearTimeout(tT); E = null; }
  };
})();
