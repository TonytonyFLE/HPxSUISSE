"""Garde-robe des PJ : découpe les planches ChatLLM (4 poses sur fond blanc) en jetons calés.

    pip install pillow numpy scipy
    python3 tools/pj_wardrobe.py "/chemin/vers/Nouveaux webp et PNG"

Une planche par PJ et par par-dessus, nommée « Laura socle.png », « Laura pull.png »,
« Delia écharpe Pescolupi.png », « Bjorn écharpe Alpine.png »… (majuscules et accents libres).
Chaque planche contient 4 poses de gauche à droite : face, dos, sort, combat.

Le script :
- retire le fond blanc et les étincelles détachées (leur position donne la pointe de la baguette) ;
- cale toutes les variantes d'un PJ sur son socle (même échelle, pieds au même endroit),
  pour qu'un changement de par-dessus ne fasse pas sauter le jeton ;
- extrait le « calque robe » (la robe noire) et son bord, pour les effets de finition ;
- écrit les jetons dans assets/sprites/personnages-joueurs/garde-robe/ et assets/wardrobe.js.
"""
import sys, os, re, io, json, base64, unicodedata, time
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, 'assets', 'sprites', 'personnages-joueurs', 'garde-robe')
OUT_JS = os.path.join(ROOT, 'assets', 'wardrobe.js')
POSES = ['face', 'dos', 'sort', 'combat']
POSE_NAMES = {'face': 'de face', 'dos': 'de dos', 'sort': 'sort', 'combat': 'combat'}
PJS = {'laura': 'Laura', 'delia': 'Delia', 'bjorn': 'Björn', 'mara': 'Mara', 'mattia': 'Mattia', 'jonas': 'Jonas'}
# PNJ avec poses : rangés ailleurs que les PJ, taille par défaut et étincelles propres (pas de fiche du Carnet)
EXTRA = {
    'mara': {'group': 'Élèves et rivaux', 'scale': 1.04, 'wand': 'fumee'},
    'mattia': {'group': 'Élèves et rivaux', 'scale': 1.14, 'wand': 'braise'},
    'jonas': {'group': 'Élèves et rivaux', 'scale': 1.08, 'wand': 'or'},
}
# mot-clé du fichier -> (clé du calque, nom affiché, id du par-dessus dans le catalogue)
LAYERS = [
    ('socle', 'socle', 'Robe seule', None),
    ('pull', 'pull', 'Pull de ski', 's-tenue-pull-de-ski-01'),
    ('tablier', 'tablier', 'Tablier de fromager', 's-tenue-tablier-de-fromager-01'),
    ('gilet', 'gilet', 'Gilet de banquier', 's-tenue-gilet-de-banquier-01'),
    ('schmitelingrrr', 'echarpe-schmitelingrrr', 'Écharpe Schmitelingrrr', 's-echarpe-schmitelingrrr-01'),
    ('zurichatt', 'echarpe-zurichatt', 'Écharpe Zurichatt', 's-echarpe-zurichatt-01'),
    ('pescolupi', 'echarpe-pescolupi', 'Écharpe Pescolupi', 's-echarpe-pescolupi-01'),
    ('barryland', 'echarpe-barryland', 'Écharpe Barryland', 's-echarpe-barryland-01'),
    ('alpin', 'echarpe-alpes', 'Écharpe des Alpes', 's-echarpe-de-laine-des-alpes-01'),
]
TARGET_H = 560   # hauteur des jetons (px), pieds en bas
MASK_H = 180     # hauteur des calques robe (data URL)


def norm(s):
    return unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()


def parse(fn):
    n = norm(os.path.splitext(fn)[0])
    who = next((k for k in PJS if n.startswith(k)), None)
    lay = next((L for L in LAYERS if L[0] in n), None)
    return who, lay


def foreground(rgb):
    a = rgb.astype(np.int16)
    white = (a.min(2) >= 238) & ((a.max(2) - a.min(2)) < 14)
    lab, _ = ndi.label(white)
    edge = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
    bg = np.isin(lab, edge[edge > 0])
    # trous blancs purs fermés (entre un bras et le corps)
    holes = (a.min(2) >= 250) & ~bg
    hl, hn = ndi.label(holes)
    if hn:
        sz = ndi.sum(holes, hl, range(1, hn + 1))
        bg |= np.isin(hl, 1 + np.nonzero(sz > 900)[0])
    return ~bg


def split(path):
    rgb = np.array(Image.open(path).convert('RGB'))
    fg = foreground(rgb)
    h, w = fg.shape
    lab, n = ndi.label(ndi.binary_dilation(fg, iterations=2))
    sz = ndi.sum(fg, lab, range(1, n + 1))
    big = [i + 1 for i in np.argsort(-sz)[:4] if sz[i] > 0.01 * h * w]
    if len(big) != 4:
        raise SystemExit(f'{os.path.basename(path)} : {len(big)} poses trouvées au lieu de 4')
    sl = ndi.find_objects(lab)
    big.sort(key=lambda i: sl[i - 1][1].start)
    centers = [(sl[i - 1][1].start + sl[i - 1][1].stop) / 2 for i in big]
    small = [i + 1 for i in range(n) if (i + 1) not in big and sz[i] > 3]
    poses = []
    for k, i in enumerate(big):
        m = (lab == i) & fg
        ys, xs = np.nonzero(m)
        top, bot = ys.min(), ys.max()
        low = ys > bot - 0.06 * (bot - top)
        foot_x = xs[low].mean()
        # étincelles détachées les plus proches : pointe de la baguette
        sp = [j for j in small if np.argmin([abs((sl[j - 1][1].start + sl[j - 1][1].stop) / 2 - c) for c in centers]) == k]
        tip = None
        if sp:
            yy, xx = np.nonzero(np.isin(lab, sp) & fg)
            tip = (float(xx.mean()), float(yy.mean()))
        poses.append(dict(rgb=rgb, mask=m, top=top, bot=bot, foot=foot_x, tip=tip,
                          x0=xs.min(), x1=xs.max()))
    return poses


def robe_masks(rgb, mask):
    a = rgb.astype(np.int16)
    dark = mask & (a.max(2) < 72) & ((a.max(2) - a.min(2)) < 32)
    dark = ndi.binary_opening(dark, iterations=6)
    lab, n = ndi.label(dark)
    if n:
        sz = ndi.sum(dark, lab, range(1, n + 1))
        cy = ndi.center_of_mass(dark, lab, range(1, n + 1))
        h = dark.shape[0]
        keep = [i + 1 for i in range(n) if sz[i] >= 0.15 * sz.max() and (cy[i][0] < 0.72 * h or sz[i] >= 0.5 * sz.max())]
        dark = np.isin(lab, keep)
    edge = dark & ~ndi.binary_erosion(dark, iterations=7)
    return dark, edge


def data_url(m, size):
    im = Image.fromarray((m * 255).astype(np.uint8), 'L').resize(size, Image.BILINEAR).point(lambda v: 1 if v >= 110 else 0)
    pal = im.convert('P'); pal.putpalette([0, 0, 0, 255, 255, 255])
    b = io.BytesIO(); pal.save(b, 'PNG', optimize=True, transparency=0)
    return 'data:image/png;base64,' + base64.b64encode(b.getvalue()).decode()


def main(src):
    files = sorted(f for f in os.listdir(src) if f.lower().endswith(('.png', '.webp', '.jpg', '.jpeg')))
    by = {}
    for f in files:
        who, lay = parse(f)
        if who and lay:
            by.setdefault(who, {})[lay[1]] = os.path.join(src, f)
        else:
            print('ignoré :', f)
    os.makedirs(OUT_DIR, exist_ok=True)
    data = {'poses': POSES, 'poseNames': POSE_NAMES, 'layers': {L[1]: {'name': L[2], 'item': L[3]} for L in LAYERS},
            'pjs': {}, 'fx': {}, 'sheets': []}
    for who, layers in by.items():
        if 'socle' not in layers:
            print(f'{who} : pas de socle, ignoré'); continue
        split_all = {k: split(p) for k, p in layers.items()}
        ref = split_all['socle']
        # échelle de chaque variante, pose par pose, sur la hauteur du socle
        scale = {k: [((ref[i]['bot'] - ref[i]['top']) / max(1, v[i]['bot'] - v[i]['top'])) for i in range(4)] for k, v in split_all.items()}
        for k in scale:
            scale[k] = [s if abs(s - 1) > 0.03 else 1.0 for s in scale[k]]
        # étendue commune autour du point d'appui (pieds) pour chaque pose
        H = max((v[i]['bot'] - v[i]['top']) * scale[k][i] for k, v in split_all.items() for i in range(4)) + 6
        ext = []
        for i in range(4):
            l = max((v[i]['foot'] - v[i]['x0']) * scale[k][i] for k, v in split_all.items()) + 4
            r = max((v[i]['x1'] - v[i]['foot']) * scale[k][i] for k, v in split_all.items()) + 4
            ext.append((l, r))
        f = TARGET_H / H
        data['pjs'][who] = dict({'name': PJS[who], 'layers': sorted(layers)}, **EXTRA.get(who, {}))
        for k, v in split_all.items():
            lname = next(L[2] for L in LAYERS if L[1] == k)
            sheet = {'id': f's-pj-{who}-{k}', 'name': f'{PJS[who]} · {lname}' if who not in EXTRA else PJS[who], 'group': EXTRA.get(who, {}).get('group', 'Personnages joueurs'),
                     'hidden': k != 'socle', 'items': []}
            for i, pose in enumerate(POSES):
                p = v[i]; s = scale[k][i]
                l, r = ext[i]
                W = int(round((l + r) * f)); Ht = TARGET_H
                # recadrage de la pose dans la source, puis mise à l'échelle et calage
                y0 = p['top']; y1 = p['bot'] + 1; x0 = p['x0']; x1 = p['x1'] + 1
                rgba = np.dstack([p['rgb'][y0:y1, x0:x1], np.where(p['mask'][y0:y1, x0:x1], 255, 0).astype(np.uint8)])
                robe, edge = robe_masks(p['rgb'][y0:y1, x0:x1], p['mask'][y0:y1, x0:x1])
                cw, ch = int(round((x1 - x0) * s * f)), int(round((y1 - y0) * s * f))
                ox = int(round((l - (p['foot'] - x0) * s) * f)); oy = Ht - ch - int(round(2 * f))
                canvas = Image.new('RGBA', (W, Ht), (0, 0, 0, 0))
                canvas.alpha_composite(Image.fromarray(rgba, 'RGBA').resize((cw, ch), Image.LANCZOS), (max(0, ox), max(0, oy)))
                c = np.array(canvas); c[:, :, 3] = np.where(c[:, :, 3] > 110, 255, 0); canvas = Image.fromarray(c, 'RGBA')
                sid = f's-pj-{who}-{k}-{pose}'
                rel = f'assets/sprites/personnages-joueurs/garde-robe/{who}-{k}-{pose}.webp'
                canvas.save(os.path.join(ROOT, rel), 'WEBP', quality=88, method=6)
                sheet['items'].append({'id': sid, 'name': f'{PJS[who]} {lname} ({POSE_NAMES[pose]})', 'src': rel, 'w': W, 'h': Ht,
                                       'pj': who, 'layer': k, 'pose': pose})
                mw = max(8, int(round(W * MASK_H / Ht)))
                def place(m):
                    full = np.zeros((Ht, W), bool)
                    mm = np.array(Image.fromarray((m * 255).astype(np.uint8)).resize((cw, ch), Image.NEAREST)) > 127
                    yy, xx = max(0, oy), max(0, ox)
                    hh, ww = min(ch, Ht - yy), min(cw, W - xx)
                    full[yy:yy + hh, xx:xx + ww] = mm[:hh, :ww]
                    return full
                fx = {'robe': data_url(place(robe), (mw, MASK_H)), 'edge': data_url(place(edge), (mw, MASK_H))}
                if pose in ('sort', 'combat'):
                    if p['tip']:
                        tx = (l + (p['tip'][0] - p['foot']) * s) * f / W
                        ty = (Ht - int(round(2 * f)) - (p['bot'] - p['tip'][1]) * s * f) / Ht
                    else:
                        tx, ty = 0.95, 0.3
                    fx['tip'] = [round(min(1.0, max(0.0, tx)), 3), round(min(1.0, max(0.0, ty)), 3)]
                data['fx'][sid] = fx
            data['sheets'].append(sheet)
            print(f'{who} {k} : ok')
    order = {L[1]: n for n, L in enumerate(LAYERS)}
    data['sheets'].sort(key=lambda s: (list(PJS).index(s['id'].split('-')[2]), order[s['id'].split('-', 3)[3]]))
    with open(OUT_JS, 'w', encoding='utf-8') as fh:
        fh.write('// Généré par tools/pj_wardrobe.py : jetons des PJ par par-dessus et par pose, calques robe.\nwindow.HSM_WARDROBE = ')
        json.dump(data, fh, ensure_ascii=False, separators=(',', ':'))
        fh.write(';\n')
    p = os.path.join(ROOT, 'index.html'); s = open(p, encoding='utf-8').read()
    s = re.sub(r'(assets/wardrobe\.js\?v=)\d+', r'\g<1>' + time.strftime('%Y%m%d%H%M'), s)
    open(p, 'w', encoding='utf-8').write(s)


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'nouveautes', 'personnages', 'Garde-robe'))
