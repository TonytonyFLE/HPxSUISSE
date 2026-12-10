"""Retire les restes de fond blanc des jetons de la garde-robe (élèves, trio, PJ).

    pip install pillow numpy scipy
    python3 tools/clean_white.py            # nettoie assets/sprites/personnages-joueurs/garde-robe
    python3 tools/clean_white.py --dry      # compte seulement, n'écrit rien

Le détourage de pj_wardrobe.py enlève le fond blanc relié au bord de la planche. Il reste des
petites poches blanches coincées entre les mèches de cheveux, très visibles sur fond sombre.
On efface ici, dans le haut du personnage, chaque petite tache d'un blanc pur qui touche le vide
extérieur ou en est tout près (entre deux mèches), puis le liseré gris clair autour. Le col de
chemise et les yeux sont loin du bord, les cheveux blancs sont de grandes zones : pas touchés.
"""
import sys, os, glob
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIR = os.path.join(ROOT, 'assets', 'sprites', 'personnages-joueurs', 'garde-robe')
EIGHT = np.ones((3, 3), bool)


def clean(rgba, near_px=9, pocket_max=200, zone=0.6):
    a = rgba.astype(np.int16)
    rgb, alpha = a[..., :3], a[..., 3]
    # le vide « extérieur » : le transparent relié au bord de l'image (pas les trous déjà percés dans la chemise)
    tl, _ = ndi.label(alpha < 40, structure=EIGHT)
    edge = np.unique(np.concatenate([tl[0], tl[-1], tl[:, 0], tl[:, -1]]))
    ext = np.isin(tl, edge[edge > 0])
    dist = ndi.distance_transform_edt(~ext)
    removed = np.zeros(alpha.shape, bool)
    # seulement le haut du personnage (cheveux, épaules) : en bas, chaussettes et baskets blanches touchent le bord
    ys = np.nonzero((alpha >= 40).any(1))[0]
    top = np.zeros(alpha.shape, bool)
    if len(ys): top[: ys.min() + int((ys.max() - ys.min()) * zone)] = True
    xs = np.nonzero((alpha >= 40).any(0))[0]
    mid, band = ((xs.min() + xs.max()) / 2, (xs.max() - xs.min()) * 0.12) if len(xs) else (0, 0)
    # 1) taches d'un blanc pur (le fond) ; 2) liseré gris très clair autour des taches enlevées.
    #    Les grandes zones claires (cheveux blancs, feuille de papier) ne sont jamais touchées.
    for lo, big in ((240, 600), (200, 150)):
        clear = ext | removed if lo == 240 else removed
        near = top & (alpha >= 40) & ~removed & (rgb.min(2) >= lo) & ((rgb.max(2) - rgb.min(2)) < 18)
        lab, n = ndi.label(near, structure=EIGHT)
        if not n:
            continue
        idx = np.arange(1, n + 1)
        size = ndi.sum(near, lab, idx)
        mind = ndi.minimum(dist, lab, idx)
        touch = np.isin(idx, np.unique(lab[ndi.binary_dilation(clear, structure=EIGHT) & near]))
        cx = np.array(ndi.center_of_mass(near, lab, idx))[:, 1] if n else np.zeros(0)
        side = np.abs(cx - mid) > band  # le col de chemise est au milieu ; les mèches sont sur les côtés
        kill = side & touch & (size <= big)
        if lo == 240:  # petite poche fermée tout près du bord (entre deux mèches)
            kill |= side & (size <= pocket_max) & (mind <= near_px)
        removed |= np.isin(lab, idx[kill])
    out = rgba.copy(); out[removed, 3] = 0
    # pixels à demi transparents presque blancs collés au bord : même traitement
    half = top & (alpha > 0) & (alpha < 40) & (rgb.min(2) >= 200)
    out[half, 3] = 0
    return out, int(removed.sum() + half.sum())


def main(dry):
    total = 0
    for f in sorted(glob.glob(os.path.join(DIR, '*.webp'))):
        im = np.array(Image.open(f).convert('RGBA'))
        out, n = clean(im)
        if n:
            total += n
            if not dry:
                Image.fromarray(out, 'RGBA').save(f, 'WEBP', quality=88, method=6)
        print(f'{os.path.basename(f)}: {n} px')
    print('total', total)


if __name__ == '__main__':
    main('--dry' in sys.argv)
