/* Pièces en pixel art (assets/ui/monnaie) : piles de Batzen de la bourse et médaille de Delia qui tourne.
   - stack(n) : la somme rendue en piles de 50, 10, 5, 2 et 1 Batzen (le moins de pièces possible),
     une pile par valeur, de la plus grosse à la plus petite. Au-delà de MAX pièces, la pile s'arrête
     de monter et le nombre exact reste écrit dessous.
   - medalStack(n, max) : les médailles du médaillier empilées comme les Batzen (places libres en ombre).
   - medal(on, spin) : une médaille du médaillier (pile = clé UMS, face = visage du gobelin) ;
     spin = elle tourne doucement sur elle-même, pile puis face.
   - flip(pile) : la médaille lancée (fenêtre du dé), qui tourne puis retombe sur le résultat.
   Utilisé par le Carnet (MJ), l'inventaire et la fiche du téléphone. */
(() => {
const DIR = 'assets/ui/monnaie/';
const VALUES = [50, 10, 5, 2, 1];
const MAX = 12; // pièces dessinées par pile, au plus

function split(n) {
  let r = Math.max(0, Math.floor(+n || 0));
  return VALUES.map(v => { const k = Math.floor(r / v); r -= k * v; return [v, k]; }).filter(([, k]) => k > 0);
}

function stack(n, cls = '') {
  const piles = split(n);
  if (!piles.length) return `<span class="bz-stacks bz-empty ${cls}" title="Bourse vide"><span class="bz-col" style="--k:1"><img src="${DIR}batzen-1.webp" alt=""></span><small>vide</small></span>`;
  return `<span class="bz-stacks ${cls}" title="${piles.map(([v, k]) => `${k} × ${v}`).join(' + ')} = ${Math.floor(+n)} Batzen">${piles.map(([v, k]) => {
    const shown = Math.min(k, MAX);
    return `<span class="bz-pile"><span class="bz-col" style="--k:${shown}">${Array.from({ length: shown }, (_, i) => `<img src="${DIR}batzen-${v}.webp" alt="" style="--i:${i}">`).join('')}</span><small>${k} × ${v}</small></span>`;
  }).join('')}</span>`;
}

const faces = `<i class="md-side md-pile" style="background-image:url(${DIR}medaille-pile.webp)"></i><i class="md-side md-face" style="background-image:url(${DIR}medaille-face.webp)"></i><i class="md-edge"></i>`;

function medal(on, spin) {
  return `<span class="md3 ${on ? 'on' : 'off'}${on && spin ? ' spin' : ''}"><span class="md-turn">${faces}</span></span>`;
}

/* Médaillier : les médailles gagnées empilées, les places libres en ombre (max au plus). */
function medalStack(n, max = 3) {
  const k = Math.max(0, Math.min(max, +n || 0));
  return `<span class="bz-stacks md-stack" title="${k}/${max} médaille${k > 1 ? 's' : ''}"><span class="bz-pile"><span class="bz-col" style="--k:${max}">${Array.from({ length: max }, (_, i) => `<img src="${DIR}medaille-tranche.webp" alt="" class="${i < k ? '' : 'ghost'}" style="--i:${i}">`).join('')}</span></span></span>`;
}

function flip(pile) {
  return `<span class="md3 md-flip ${pile ? 'to-pile' : 'to-face'}"><span class="md-turn">${faces}</span></span>`;
}

window.HSM_coins = { stack, medal, medalStack, flip, split, DIR };
})();
