"""Garde-robe des PJ : découpe les planches ChatLLM (4 poses sur fond blanc) en jetons calés.

    pip install pillow numpy scipy
    python3 tools/pj_wardrobe.py "/chemin/vers/Nouveaux webp et PNG"

Une planche par PJ et par par-dessus, nommée « Laura socle.png », « Laura pull.png »,
« Delia écharpe Pescolupi.png », « Bjorn écharpe Alpine.png »… (majuscules et accents libres).
Chaque planche contient 4 poses de gauche à droite : face, dos, sort, combat.
Élèves nommés : « Noemie socle.png »… (même format). Figurants : « Figurants 3 face.png » et
« Figurants 3 dos.png », 4 élèves de gauche à droite (voir FIGURANTS pour l'année et la maison).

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
PJS = {'laura': 'Laura', 'delia': 'Delia', 'bjorn': 'Björn', 'mara': 'Mara', 'mattia': 'Mattia', 'jonas': 'Jonas',
       'noemie': 'Noémie Favre', 'luca': 'Luca Bernasconi', 'elif': 'Elif Yilmaz', 'fabian': 'Fabian Meier',
       'ladina': 'Ladina Caflisch', 'kofi': 'Kofi Mensah-Huber', 'anouk': 'Anouk Rochat', 'timo': 'Timo Gasser',
       'sophie': 'Sophie Lehmann', 'jan': 'Jan Hofstetter', 'chiara': 'Chiara Rossi', 'yannick': 'Yannick Dubois',
       'samuel': 'Samuel Kägi'}
# PNJ avec poses : rangés ailleurs que les PJ, taille par défaut et étincelles propres (pas de fiche du Carnet)
EXTRA = {
    'mara': {'group': 'Élèves et rivaux', 'scale': 1.04, 'wand': 'fumee'},
    'mattia': {'group': 'Élèves et rivaux', 'scale': 1.14, 'wand': 'braise'},
    'jonas': {'group': 'Élèves et rivaux', 'scale': 1.08, 'wand': 'or'},
}
# élèves nommés : (taille, étincelles, maison)
for _k, (_s, _w, _h) in {
    'noemie': (0.9, 'eau', 'Schmitelingrrr'), 'luca': (0.98, 'feuille', 'Schmitelingrrr'), 'elif': (1.06, 'feuille', 'Schmitelingrrr'),
    'fabian': (1.0, 'or', 'Zurichatt'), 'ladina': (0.92, 'or', 'Zurichatt'), 'kofi': (1.1, 'or', 'Zurichatt'),
    'anouk': (0.98, 'nacre', 'Pescolupi'), 'timo': (0.9, 'eau', 'Pescolupi'), 'sophie': (1.06, 'nacre', 'Pescolupi'),
    'jan': (1.16, 'eau', 'Barryland'), 'chiara': (1.0, 'braise', 'Barryland'), 'yannick': (0.96, 'braise', 'Barryland'),
    'samuel': (1.14, 'eau', ''),  # Samuel Kägi, 4e année : taille d'un grand élève
}.items():
    EXTRA[_k] = {'group': 'Élèves et rivaux', 'scale': _s, 'wand': _w, 'house': _h}

# Figurants : planches « Figurants N face.png » + « Figurants N dos.png », 4 élèves de gauche à droite, 2 poses.
FIG_POSES = ['face', 'dos']
FIG_YEAR = {'1re': 0.9, '2e': 0.95, '3e': 1.0, '4e': 1.06}  # 4 années : taille par défaut selon l'année
FIGURANTS = {
    1: ('1re', [('Zurichatt', 'chignons'), ('Pescolupi', 'robe trop grande'), ('Barryland', 'queue de cheval'), ('Schmitelingrrr', 'crapaud')]),
    2: ('1re', [('Barryland', 'coupe au bol'), ('Schmitelingrrr', 'lunettes roses'), ('Zurichatt', 'cheveux ras'), ('Pescolupi', 'cheveux blancs')]),
    3: ('2e', [('Pescolupi', 'appareil photo'), ('Barryland', 'mulet'), ('Schmitelingrrr', 'macarons afro'), ('Zurichatt', 'pile de livres')]),
    4: ('2e', [('Zurichatt', 'tresse rousse'), ('Schmitelingrrr', 'cheveux bleus'), ('Barryland', 'foulard'), ('Pescolupi', 'balai')]),
    5: ('3e', [('Schmitelingrrr', 'écharpe'), ('Zurichatt', 'bras plâtré'), ('Pescolupi', 'piercing'), ('Barryland', 'guitare')]),
    6: ('3e', [('Barryland', 'journal'), ('Zurichatt', 'bloc-notes'), ('Schmitelingrrr', 'grand à lunettes'), ('Pescolupi', "boucles d'oreilles")]),
    7: ('4e', [('Pescolupi', 'préfet barbu'), ('Barryland', 'préfète'), ('Zurichatt', 'pilote de balai'), ('Schmitelingrrr', 'fioles')]),
}
# mot-clé du fichier -> (clé du calque, nom affiché, id du par-dessus dans le catalogue)
LAYERS = [
    ('socle', 'socle', 'Robe seule', None),
    ('civil', 'civil', 'Habits civils', None),  # « Laura - civil.png » : avant l'achat des robes (case Civil dans 🎭 Joueurs)
    ('pull', 'pull', 'Pull de ski', 's-tenue-pull-de-ski-01'),
    ('tablier', 'tablier', 'Tablier de fromager', 's-tenue-tablier-de-fromager-01'),
    ('gilet', 'gilet', 'Gilet de banquier', 's-tenue-gilet-de-banquier-01'),
    ('schmitelingrrr', 'echarpe-schmitelingrrr', 'Écharpe Schmitelingrrr', 's-echarpe-schmitelingrrr-01'),
    ('zurichatt', 'echarpe-zurichatt', 'Écharpe Zurichatt', 's-echarpe-zurichatt-01'),
    ('pescolupi', 'echarpe-pescolupi', 'Écharpe Pescolupi', 's-echarpe-pescolupi-01'),
    ('barryland', 'echarpe-barryland', 'Écharpe Barryland', 's-echarpe-barryland-01'),
    ('alpin', 'echarpe-alpes', 'Écharpe des Alpes', 's-echarpe-de-laine-des-alpes-01'),
]
HEADROOM = 1.06  # PJ avec têtes au choix : 6 % de marge en haut (compensée par « scale »)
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
    figs = {}
    heads = {}
    for f in files:
        mf = re.match(r'figurants\s*(\d+)\s*(face|dos)', norm(f))
        if mf:
            figs.setdefault(int(mf.group(1)), {})[mf.group(2)] = os.path.join(src, f); continue
        mh = re.match(r'(\w+)\s+tete\s+(.+)$', norm(os.path.splitext(f)[0]))
        hw = mh and next((k for k in PJS if mh.group(1) == k), None)
        if hw:
            label = re.split(r'(?i)t[êe]te\s+', os.path.splitext(f)[0], maxsplit=1)[-1].strip()
            slug = re.sub(r'[^a-z0-9]+', '', mh.group(2))
            heads.setdefault(hw, {})[slug] = (label[:1].upper() + label[1:], os.path.join(src, f)); continue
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
        write_pj(data, who, split_all, POSES, heads=heads.get(who, {}))

    for n, pair in sorted(figs.items()):
        if n not in FIGURANTS or set(pair) != {'face', 'dos'}:
            print(f'figurants {n} : planche incomplète ou inconnue, ignorée'); continue
        year, studs = FIGURANTS[n]
        face, dos = split(pair['face']), split(pair['dos'])
        hs = [p['bot'] - p['top'] for p in face]; med = sorted(hs)[1:3]; med = sum(med) / 2
        sheet = {'id': f's-pj-fig{n}', 'name': f'Figurants {year} année ({n})', 'group': 'Élèves et rivaux', 'items': []}
        for j, (house, what) in enumerate(studs):
            who = f'fig{n}{"abcd"[j]}'
            PJS[who] = f'Élève {year} · {house} · {what}'
            EXTRA[who] = {'group': 'Élèves et rivaux', 'scale': round(FIG_YEAR[year] * hs[j] / med, 3), 'house': house, 'poses': FIG_POSES}
            sh = write_pj(data, who, {'socle': [face[j], dos[j]]}, FIG_POSES, with_fx=False)
            sheet['items'] += sh[0]['items']
            data['sheets'].remove(sh[0])
        data['sheets'].append(sheet)
        print(f'figurants {n} : ok')

    order = {L[1]: n for n, L in enumerate(LAYERS)}
    keys = list(PJS)
    def sk(s):
        who = s['id'].split('-')[2]
        if who.startswith('fig') and who[3:].isdigit():
            return (len(keys), int(who[3:]), 0)
        return (keys.index(who), 0, order.get(s['id'].split('-', 3)[3], 99))
    data['sheets'].sort(key=sk)
    with open(OUT_JS, 'w', encoding='utf-8') as fh:
        fh.write('// Généré par tools/pj_wardrobe.py : jetons des PJ par par-dessus et par pose, calques robe.\nwindow.HSM_WARDROBE = ')
        json.dump(data, fh, ensure_ascii=False, separators=(',', ':'))
        fh.write(';\n')
    p = os.path.join(ROOT, 'index.html'); s = open(p, encoding='utf-8').read()
    s = re.sub(r'(assets/wardrobe\.js\?v=)\d+', r'\g<1>' + time.strftime('%Y%m%d%H%M'), s)
    open(p, 'w', encoding='utf-8').write(s)


def write_pj(data, who, split_all, poses, with_fx=True, heads=None):
    """Cale toutes les variantes d'un personnage sur son socle et écrit jetons, calques et planche(s)."""
    NP = len(poses)
    sheets = []
    canv = {}
    ref = split_all['socle']
    # échelle de chaque variante, pose par pose, sur la hauteur du socle
    scale = {k: [((ref[i]['bot'] - ref[i]['top']) / max(1, v[i]['bot'] - v[i]['top'])) for i in range(NP)] for k, v in split_all.items()}
    for k in scale:
        scale[k] = [s if abs(s - 1) > 0.03 else 1.0 for s in scale[k]]
    # étendue commune autour du point d'appui (pieds) pour chaque pose
    H = max((v[i]['bot'] - v[i]['top']) * scale[k][i] for k, v in split_all.items() for i in range(NP)) + 6
    if heads:  # place en haut pour les chapeaux et coiffures plus hautes que la tête d'origine
        H *= HEADROOM
    ext = []
    for i in range(NP):
        l = max((v[i]['foot'] - v[i]['x0']) * scale[k][i] for k, v in split_all.items()) + 4
        r = max((v[i]['x1'] - v[i]['foot']) * scale[k][i] for k, v in split_all.items()) + 4
        ext.append((l, r))
    f = TARGET_H / H
    data['pjs'][who] = dict({'name': PJS[who], 'layers': sorted(split_all)}, **EXTRA.get(who, {}))
    if heads:
        data['pjs'][who]['scale'] = round(HEADROOM * data['pjs'][who].get('scale', 1), 3)
    for k, v in split_all.items():
        lname = next(L[2] for L in LAYERS if L[1] == k)
        sheet = {'id': f's-pj-{who}-{k}', 'name': f'{PJS[who]} · {lname}' if who not in EXTRA else PJS[who], 'group': EXTRA.get(who, {}).get('group', 'Personnages joueurs'),
                 'hidden': k != 'socle', 'items': []}
        for i, pose in enumerate(poses):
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
            canv[(k, i)] = c
            sid = f's-pj-{who}-{k}-{pose}'
            rel = f'assets/sprites/personnages-joueurs/garde-robe/{who}-{k}-{pose}.webp'
            canvas.save(os.path.join(ROOT, rel), 'WEBP', quality=88, method=6)
            sheet['items'].append({'id': sid, 'name': f'{PJS[who]} {lname} ({POSE_NAMES[pose]})' if who not in EXTRA else f'{PJS[who]} ({POSE_NAMES[pose]})', 'src': rel, 'w': W, 'h': Ht,
                                   'pj': who, 'layer': k, 'pose': pose})
            mw = max(8, int(round(W * MASK_H / Ht)))
            def place(m):
                full = np.zeros((Ht, W), bool)
                mm = np.array(Image.fromarray((m * 255).astype(np.uint8)).resize((cw, ch), Image.NEAREST)) > 127
                yy, xx = max(0, oy), max(0, ox)
                hh, ww = min(ch, Ht - yy), min(cw, W - xx)
                full[yy:yy + hh, xx:xx + ww] = mm[:hh, :ww]
                return full
            if not with_fx:
                continue
            fx = {'robe': data_url(place(robe), (mw, MASK_H)), 'edge': data_url(place(edge), (mw, MASK_H))}
            if pose in ('sort', 'combat'):
                if p['tip']:
                    tx = (l + (p['tip'][0] - p['foot']) * s) * f / W
                    ty = (Ht - int(round(2 * f)) - (p['bot'] - p['tip'][1]) * s * f) / Ht
                else:
                    tx, ty = 0.95, 0.3
                fx['tip'] = [round(min(1.0, max(0.0, tx)), 3), round(min(1.0, max(0.0, ty)), 3)]
            data['fx'][sid] = fx
        data['sheets'].append(sheet); sheets.append(sheet)
        print(f'{who} {k} : ok')
    if heads:
        data['pjs'][who]['heads'] = []
        for slug, (label, path) in sorted(heads.items()):
            new = split(path)
            hs = {'id': f's-pj-{who}-tete-{slug}', 'name': f'{PJS[who]} · tête {label}', 'group': 'Personnages joueurs', 'hidden': True, 'items': []}
            for i, pose in enumerate(poses):
                base = canv[('socle', i)]
                fn, ft, _ = neck_row(canv[('socle', 0)][:, :, 3] > 0)
                head_h = (fn - ft) if i else None
                head_rgba, erase, neck = head_layer(base, new[i], f, head_h)
                if i == 0:
                    face_head = head_rgba
                hr = head_rgba[:, :, :3].astype(np.int16)
                plain = (hr.max(2) - hr.min(2)) < 18  # col blanc, cravate grise, robe : pas des cheveux
                for k in split_all:
                    c = canv[(k, i)].copy()
                    if k == 'civil':  # poses différentes de la robe : la tête suit la tête d'origine de la planche civile
                        # pour « sort », la tête de face (sur la robe, le bras levé et la baguette touchent la tête)
                        c = transfer_head(c, canv[('socle', 0)], face_head, fn - ft) if pose == 'sort' else transfer_head(c, base, head_rgba, head_h)
                        Image.fromarray(c, 'RGBA').save(os.path.join(ROOT, f'assets/sprites/personnages-joueurs/garde-robe/{who}-{k}-{pose}-h-{slug}.webp'), 'WEBP', quality=88, method=6)
                        hs['items'].append({'id': f's-pj-{who}-{k}-{pose}-h-{slug}', 'name': f'{PJS[who]} tête {label} ({POSE_NAMES[pose]})',
                                            'src': f'assets/sprites/personnages-joueurs/garde-robe/{who}-{k}-{pose}-h-{slug}.webp', 'w': c.shape[1], 'h': c.shape[0],
                                            'pj': who, 'layer': k, 'pose': pose, 'head': slug})
                        continue
                    m = head_rgba[:, :, 3] > 0
                    filled = ndi.binary_fill_holes(m)  # un trou dans la nouvelle tête garde l'ancien pixel
                    if k != 'socle':  # sous le cou, le par-dessus (écharpe, pull…) passe devant le col redessiné
                        own = (np.abs(c.astype(np.int16) - base.astype(np.int16)).sum(2) > 30)
                        own[:neck] = False
                        m &= ~(own & plain)
                        c[erase & ~own & ~filled] = 0
                    else:
                        c[erase & ~filled] = 0
                    c[m] = head_rgba[m]
                    sid = f's-pj-{who}-{k}-{pose}-h-{slug}'
                    rel = f'assets/sprites/personnages-joueurs/garde-robe/{who}-{k}-{pose}-h-{slug}.webp'
                    Image.fromarray(c, 'RGBA').save(os.path.join(ROOT, rel), 'WEBP', quality=88, method=6)
                    hs['items'].append({'id': sid, 'name': f'{PJS[who]} tête {label} ({POSE_NAMES[pose]})', 'src': rel, 'w': c.shape[1], 'h': c.shape[0],
                                        'pj': who, 'layer': k, 'pose': pose, 'head': slug})
            data['pjs'][who]['heads'].append({'id': slug, 'name': label})
            data['sheets'].append(hs)
            print(f'{who} tête {label} : ok')
    return sheets


def head_box(alpha, neck):
    """Boîte (x0, y0, x1) de la tête : plus grosse tache au-dessus du cou."""
    up = alpha.copy(); up[neck:] = False
    lab, n = ndi.label(up)
    if not n:
        return None
    sz = ndi.sum(up, lab, range(1, n + 1)); hd = lab == 1 + int(np.argmax(sz))
    ys, xs = np.nonzero(hd)
    return xs.min(), ys.min(), xs.max()


def transfer_head(civ, base, head_rgba, head_h=None):
    """Colle la tête (calée sur le socle) sur une tenue dont les poses diffèrent : on aligne la tête
    d'origine du socle sur celle de la tenue (haut et centre, même largeur), puis on remplace."""
    ba, ca = base[:, :, 3] > 0, civ[:, :, 3] > 0
    nb, tb, bb = neck_row(ba, head_h); nc, tc, bc = neck_row(ca, head_h)
    sb, sc = head_box(ba, nb), head_box(ca, nc)
    if not sb or not sc:
        return civ
    k = 1.0  # même échelle : les tenues sont calées sur le socle
    Ht, W = civ.shape[:2]
    # on ne garde que la tête et les cheveux : ni baguette à côté, ni morceau de robe sous le cou
    hr = head_rgba.copy(); rgb = hr[:, :, :3].astype(np.int16)
    pad = int(0.15 * (sb[2] - sb[0]))
    keep = np.zeros(hr.shape[:2], bool); keep[:, max(0, sb[0] - pad):sb[2] + pad + 1] = True
    low = np.zeros_like(keep); low[nb:] = True
    # sous le cou, le col blanc et la cravate grise (au milieu) restent ceux de la tenue ; les cheveux sur les côtés passent
    mid = np.zeros_like(keep); cx = (sb[0] + sb[2]) // 2; hw = int(0.3 * (sb[2] - sb[0]))
    mid[:, max(0, cx - hw):cx + hw + 1] = True
    keep &= ~(low & mid & ((rgb.max(2) - rgb.min(2)) < 18))
    hr[~keep] = 0
    im = Image.fromarray(hr, 'RGBA')
    im = im.resize((max(1, int(round(im.width * k))), max(1, int(round(im.height * k)))), Image.NEAREST)
    ox = int(round((sc[0] + sc[2]) / 2 - (sb[0] + sb[2]) / 2 * k)); oy = int(round(sc[1] - sb[1] * k))
    lay = Image.new('RGBA', (W, Ht), (0, 0, 0, 0)); lay.paste(im, (ox, oy), im)
    lay = np.array(lay); lay[:, :, 3] = np.where(lay[:, :, 3] > 110, 255, 0)
    m = lay[:, :, 3] > 0
    old = head_part(civ, nc, tc, bc)
    out = civ.copy()
    er = ndi.binary_dilation(old, iterations=2); er[nc:] = old[nc:]
    c3 = civ[:, :, :3].astype(np.int16)
    skin = (c3[:, :, 0] > 150) & (c3[:, :, 0] > c3[:, :, 1]) & (c3[:, :, 1] > c3[:, :, 2]) & (c3[:, :, 0] - c3[:, :, 2] > 40)
    out[er & ~ndi.binary_fill_holes(m) & ~skin] = 0  # le menton et les mains d'origine restent s'ils dépassent
    out[m] = lay[m]
    return out


def neck_row(alpha, head_h=None):
    """Ligne du cou : la rangée la plus étroite entre la tête et les épaules.
    head_h (hauteur de tête de la pose de face) : pour les poses penchées ou accroupies."""
    ys = np.nonzero(alpha.any(1))[0]; top, bot = ys.min(), ys.max(); h = bot - top
    a, b = int(top + 0.15 * h), int(top + 0.42 * h)
    if head_h:
        a, b = int(top + 0.85 * head_h), int(top + 1.15 * head_h)
    w = alpha[a:b].sum(1)
    return a + int(np.argmin(w)), top, bot


def head_part(rgba, neck, top, bot, ref=None, old=None):
    """Tête (plus grosse tache au-dessus du cou) + cheveux qui descendent plus bas, reliés à la tête.
    Sans ref : cheveux = couleur proche du haut de la tête. Avec ref (socle) : tout ce qui a changé
    ou qui recouvre les anciens cheveux (old), sauf le noir de la robe."""
    al = rgba[:, :, 3] > 0
    up = al.copy(); up[neck:] = False
    lab, n = ndi.label(up)
    if not n:
        return np.zeros_like(al)
    sz = ndi.sum(up, lab, range(1, n + 1)); head = lab == 1 + int(np.argmax(sz))
    ys = np.nonzero(head.any(1))[0]; hy0 = ys.min(); hh = max(1, neck - hy0)
    rgb = rgba[:, :, :3].astype(np.int16)
    zone = head.copy(); zone[int(hy0 + 0.3 * hh):] = False
    hair = np.median(rgb[zone], axis=0) if zone.any() else np.array([80, 60, 50])
    robe = (rgb.max(2) < 75) & ((rgb.max(2) - rgb.min(2)) < 20)
    if ref is not None and zone.any() and robe[zone].mean() > 0.25:
        robe = np.zeros_like(robe)  # cheveux noirs : on se fie seulement à ce qui a changé
    near = al & (np.abs(rgb - hair).sum(2) < 90) & ~robe
    if ref is not None:
        changed = (np.abs(rgb - ref[:, :, :3].astype(np.int16)).sum(2) > 60) | (ref[:, :, 3] == 0)
        if old is not None:
            changed |= old
        near = (near | (al & ~robe)) & changed
    near[:neck] = False; near[int(neck + 0.45 * (bot - top)):] = False
    xs = np.nonzero(head.any(0))[0]; pad = int(0.25 * (xs.max() - xs.min()))
    near[:, :max(0, xs.min() - pad)] = False; near[:, xs.max() + pad:] = False
    both = head | near
    lab, n = ndi.label(both)
    keep = np.unique(lab[head]); keep = keep[keep > 0]
    return np.isin(lab, keep)


def head_layer(base, p, f, head_h=None):
    """Cale la pose « tête » sur le socle (corps sous le cou) et rend (calque tête RGBA, zone à effacer)."""
    Ht, W = base.shape[:2]
    ba = base[:, :, 3] > 0
    neck, top, bot = neck_row(ba, head_h)
    body = ba.copy(); body[:int(neck + 0.06 * (bot - top))] = False
    by, bx = np.nonzero(ba[int(bot - 0.06 * (bot - top)):bot + 1]); bfoot = bx.mean()
    y0, y1, x0, x1 = p['top'], p['bot'] + 1, p['x0'], p['x1'] + 1
    src = np.dstack([p['rgb'][y0:y1, x0:x1], np.where(p['mask'][y0:y1, x0:x1], 255, 0).astype(np.uint8)])
    srcim = Image.fromarray(src, 'RGBA')
    pfoot = p['foot'] - x0

    def place(s, dx, dy, small=1):
        cw, ch = max(1, int(round((x1 - x0) * s / small))), max(1, int(round((y1 - y0) * s / small)))
        im = srcim.resize((cw, ch), Image.NEAREST if small > 1 else Image.LANCZOS)
        out = Image.new('RGBA', (W // small, Ht // small), (0, 0, 0, 0))
        ox = int(round(bfoot / small - pfoot * s / small)) + dx; oy = int(round(bot / small)) + 1 - ch + dy
        out.paste(im, (ox, oy), im)
        return np.array(out)

    sm = 2
    bs = body[::sm, ::sm][:Ht // sm, :W // sm]
    best = (-1, f, 0, 0)
    for s in np.arange(0.86, 1.15, 0.015) * f:
        a = place(s, 0, 0, sm)[:, :, 3] > 110
        for dy in range(-6, 7):
            sh = np.roll(a, dy, 0)
            for dx in range(-10, 11):
                b = np.roll(sh, dx, 1)
                bb = b.copy(); bb[:int((neck + 0.06 * (bot - top)) / sm)] = False
                inter = (bb & bs).sum(); uni = (bb | bs).sum()
                if uni and inter / uni > best[0]:
                    best = (inter / uni, s, dx, dy)
    _, s, dx, dy = best
    new = place(s, dx * sm, dy * sm)
    new[:, :, 3] = np.where(new[:, :, 3] > 110, 255, 0)
    m_old = head_part(base, neck, top, bot)
    m_new = head_part(new, neck, top, bot, ref=base, old=m_old)
    lay = np.zeros_like(new); lay[m_new] = new[m_new]
    erase = ndi.binary_dilation(m_old, iterations=2)
    erase[neck:] = m_old[neck:]
    erase &= ~m_new
    print(f'   calage {best[0]:.2f}')
    return lay, erase, neck


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'nouveautes', 'personnages', 'Garde-robe'))
