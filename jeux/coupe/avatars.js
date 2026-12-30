// AVATARS : tous les socles du projet. Chaque maison choisit librement, deux maisons peuvent prendre le même.
// Planche p-<clé>.webp : 4 poses de 300 x 250 (face, dos, baguette, duel).
const Avatars = (() => {
  const nommes = { laura: 'Laura', delia: 'Delia', bjorn: 'Björn', anouk: 'Anouk', chiara: 'Chiara', elif: 'Elif', fabian: 'Fabian', jan: 'Jan', kofi: 'Kofi', ladina: 'Ladina', luca: 'Luca', mattia: 'Mattia', noemie: 'Noémie', samuel: 'Samuel', sophie: 'Sophie', timo: 'Timo', yannick: 'Yannick' };
  const civils = { 'laura-civil': 'Laura', 'delia-civil': 'Delia', 'bjorn-civil': 'Björn' };
  const figurants = [1, 2, 3, 4, 5, 6, 7].flatMap(i => [...'abcd'].map(l => `f${i}${l}`));
  const liste = [...Object.keys(nommes), ...Object.keys(civils), ...figurants];
  const groupes = [['Élèves', Object.keys(nommes)], ['Tenue civile', Object.keys(civils)], ['Figurants', figurants]];
  const nom = k => nommes[k] || civils[k] || 'Élève';
  const esc = s => String(s ?? '').replace(/ (?=[:;?!»])/g, '\u00a0').replace(/« /g, '«\u00a0').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'); // espaces insécables à la française
  const sprite = (k, pose = 0) => `<div class="sprite" style="background-image:url(img/p-${liste.includes(k) ? k : 'laura'}.webp);--pose:${pose}"></div>`;
  const plume = (col, txt = '') => `<svg class="pl" viewBox="0 0 40 96" aria-hidden="true"><path d="M20 3C7 14 2 34 6 54c2 11 8 19 13 24h2c5-6 9-14 11-24 4-20-1-40-12-51z" fill="${col}" stroke="#24120B" stroke-width="2.5"/><path d="M20 8v86M20 40 9 32M20 56 9 48M20 48l10-8M20 63l9-8" stroke="#24120B" stroke-opacity=".5" stroke-width="2" fill="none"/>${txt}</svg>`;
  return { liste, groupes, nommes: Object.keys(nommes), nom, esc, sprite, plume };
})();
