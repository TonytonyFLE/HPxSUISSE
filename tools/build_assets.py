"""Convertit les images du dossier RPG HP X Suisse en assets pour la table HSM.
- maps : WebP qualite 82 + vignette
- planches de sprites : fond damier retire, decoupe automatique en sprites PNG->WebP transparents
Usage : python3 build_assets.py SRC_DIR OUT_DIR
"""
import sys, os, re, json, unicodedata
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

SRC, OUT = (sys.argv[1], sys.argv[2]) if __name__ == '__main__' else (None, None)

def slug(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode()
    s = re.sub(r'[^a-zA-Z0-9]+', '-', s).strip('-').lower()
    return s or 'x'

# Pas de vraies marques dans le jeu : mêmes remplacements que BRANDS dans app/app.js.
BRANDS = [
    (r'\bSwatch', 'Swotch', re.I), (r'\bUBS\b', 'UMS', re.I), (r'\bBCM\b', 'BCG', 0),
    (r'\bPost ?Finance\b', 'PostFinancium', re.I), (r'\bOrell F[üu]ssli\b', 'Orell Füsslium', re.I),
    (r'\bTupperwares? magiques?\b', 'Tuppermagie', re.I), (r'\bTupperwares?\b', 'Tuppermagie', re.I),
    (r'\bRivella\b', 'Rivellum', re.I), (r'\bRicola\b', 'Ricolum', re.I), (r'\bAromat\b', 'Aromagik', re.I),
    (r'\bCFF\b', 'CFZ', 0), (r'\bSBB\b', 'CFZ', 0), (r'\b(balai )?Mini Cooper\b', 'Minibrum', re.I),
    (r'\bbalai Mini\b', 'Minibrum', re.I), (r'\b(balai )?Ferrari\b', 'Scopa Ferraria', re.I),
    (r'\b(balai )?Tesla\b', 'CyberBroom Teslum', re.I), (r'\bPorsche\b', 'Porschum', re.I),
    (r'\bJaguar\b', 'Jaguarus', re.I), (r'\bHerbie\b', 'Coccinelle', re.I), (r'\bRolex', 'Rolax', re.I),
    (r'\bBanque Cantonale de Gringotts?\b', 'Banque Cantonale Gobeline', re.I), (r'\bGringotts?\b', 'BCG', re.I),
    (r'\bDiagon ?alley\b', 'Schräggässli', re.I), (r'\bChemin de Traverse\b', 'Schräggässli', re.I),
    (r'\bOvomaltine\b', 'Ovomagic', re.I), (r'\bRagusa\b', 'Raguzette', re.I), (r'\bEmmi\b', 'Emmagie', 0), (r'\bCremo\b', 'Crémorium', 0),
    (r'\bGruy[eè]re\b', 'Grimoyère', re.I), (r'\bEmmentale?r?\b', 'Enchantal', re.I), (r'\bAppenzeller\b', 'Appenzauber', re.I),
    (r"\bT[eê]te de Moine\b", 'Tête de Mage', re.I), (r"\bVacherin (du )?Mont[- ]d'Or\b", 'Vacherin du Mont-Sortilège', re.I), (r'\bSbrinz\b', 'Brinzelor', re.I),
    (r'\bK[äa]rcher', 'Kärchum', re.I), (r'\bPrimark\b', 'la grande friperie', re.I), (r'\bH ?& ?M\b', 'la boutique de mode', 0),
]


def debrand(t):
    for pat, by, fl in BRANDS:
        t = re.sub(pat, by, t, flags=fl)
    return t


def debrand_manifest(man):
    """Remplace les marques dans les noms et catégories affichés (les id et chemins ne changent pas)."""
    for kind in ('maps', 'views', 'sprites'):
        for e in man.get(kind, []):
            for k in ('name', 'group'):
                if isinstance(e.get(k), str):
                    e[k] = debrand(e[k])
            for it in e.get('items', []):
                if isinstance(it.get('name'), str):
                    it['name'] = debrand(it['name'])
    return man


def pretty(name):
    n = os.path.splitext(name)[0]
    n = n.replace('-removebg-preview', '').replace('_', ' ').strip()
    n = re.sub(r'\s+', ' ', n)
    return n[:1].upper() + n[1:]

MAP_GROUPS = [
    ('GP de balais', ['circuit']),
    ('Chez les PJ', ['maison']),
    ('Bâle et banques', ['meeting point', 'quartiers des banques', 'ubs', 'postfinance', 'gringott', 'coffre']),
    ('Lörrach', ['diagonalley', 'brot & zauber', 'broom broom', 'boutiques', 'orell']),
    ('Gare et train', ['gare', 'quai']),
    ('Salles communes', ['salle commune']),
    ('Académie : halls et couloirs', ['hub', 'great hall']),
    ('Salles de cours', ['potion', 'sortil', 'défense', 'métamorphose', 'histoire', 'droit', 'infirmerie',
                         'cuisine magique', 'soins aux', 'cours de vol', 'darmes']),
    ('Académie : extérieurs', ['académie cour', 'serre']),
    ('Donjon', ['chateau', 'château', 'salle fermée', 'trésor']),
    ('Forêt', ['forêt', 'fotêt', 'cabane']),
    ('Lac', ['lac']),
    ('Village alpin', ['village', 'auberge', 'église', 'bonbons', 'épicerie', 'fromagerie', 'tailleur']),
]
VIEWS = {  # images plein ecran (documents, vues d'objets)
    'Cours histoire de la magie/Fresque Helvetia.png', 'Sac magique/intérieur sac.png',
    'Tupperware/tupperware magique intérieur.png', 'Stickers/album à sticker.webp',
    'Personnages/Profs/vieil photo groupe profs.webp', 'Blason Porkribs.webp', 'Blason Porkribs 3.webp',
    'écran de personnage/écran persos crystal cards.png', 'Maps/Porte salle fermée chateau.png',
}
VIEWS_KEEP_BG = {'Blason Porkribs.webp', 'Blason Porkribs 3.webp'}  # vraie scène en fond : ne rien détourer
SPRITE_GROUPS = [
    ('Personnages joueurs', ['Personnages/Personages joueurs', 'Personnages/00']),
    ('Élèves et rivaux', ['Personnages/élèves']),
    ('Staff de l\'école', ['Personnages/Profs']),
    ('Créatures de la forêt', ['Personnages/Persos forêt']),
    ('PNJ divers', ['Personnages/']),
    ('Animagus et animaux', ['Animagus/']),
    ('Blasons des cours', ['Blasons cours/']),
    ('Objets magiques', ['Items/', 'Baguettes magiques/', 'Balais/', 'Sac magique/', 'Cours histoire de la magie/']),
    ('Tupperware', ['Tupperware/']),
    ('Stickers', ['Stickers/']),
    ('Tenues', ['Tenues/']),
    ('Décor', ['Maps/', 'écran de personnage/']),
]

def map_group(name):
    low = name.lower()
    for g, keys in MAP_GROUPS:
        if any(k in low for k in keys):
            return g
    return 'Divers'

def sprite_group(rel):
    for g, prefixes in SPRITE_GROUPS:
        if any(rel.startswith(p) for p in prefixes):
            return g
    return 'Divers'

def save_webp(im, path, q=82, lossless=False):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    im.save(path, 'WEBP', quality=q, method=6, lossless=lossless)

def thumb(im, path, size=(320, 180)):
    t = im.copy(); t.thumbnail(size, Image.LANCZOS); save_webp(t, path, q=75)

def remove_checker(rgb):
    """Retourne un masque bool du fond (damier ou fond clair uni) relie aux bords."""
    a = rgb.astype(np.int16)
    h, w, _ = a.shape
    border = np.concatenate([a[:3].reshape(-1, 3), a[-3:].reshape(-1, 3), a[:, :3].reshape(-1, 3), a[:, -3:].reshape(-1, 3)])
    q = (border // 12)
    keys, counts = np.unique(q[:, 0] * 10000 + q[:, 1] * 100 + q[:, 2], return_counts=True)
    order = np.argsort(-counts)
    palette, covered = [], 0
    for i in order:
        k = keys[i]; sel = (q[:, 0] * 10000 + q[:, 1] * 100 + q[:, 2]) == k
        palette.append(border[sel].mean(0)); covered += counts[i]
        if covered > 0.85 * len(border) or len(palette) >= 6:
            break
    pal = np.array(palette)
    d = np.min(np.linalg.norm(a[:, :, None, :] - pal[None, None], axis=3), axis=2)
    sat = a.max(2) - a.min(2)
    cand = (d < 24) & (sat < 36)
    lab, n = ndi.label(cand)
    edge = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
    bg = np.isin(lab, edge[edge > 0])
    # trous fermes (entre bras et corps) : composantes de damier bicolore assez grandes
    sizes = ndi.sum(cand, lab, index=np.arange(n + 1))
    if len(pal) >= 2:
        nearest = np.argmin(np.linalg.norm(a[:, :, None, :] - pal[None, None], axis=3), axis=2)
        for l in np.where(sizes > 150)[0]:
            if l == 0 or l in edge:
                continue
            m = lab == l
            hist = np.bincount(nearest[m], minlength=len(pal)) / m.sum()
            if (hist > 0.2).sum() >= 2:
                bg |= m
    # petit nettoyage du liseré
    bg = ndi.binary_closing(bg, iterations=1) | bg
    return bg

def cut_sprites(img, min_frac=0.0025, pad=4):
    """Decoupe une planche en sprites RGBA."""
    if img.mode == 'RGBA' and np.array(img)[:, :, 3].min() < 250:
        rgba = np.array(img)
        fg = rgba[:, :, 3] > 20
    else:
        rgb = np.array(img.convert('RGB'))
        bg = remove_checker(rgb)
        rgba = np.dstack([rgb, np.where(bg, 0, 255).astype(np.uint8)])
        fg = ~bg
    h, w = fg.shape
    grown = ndi.binary_dilation(fg, iterations=max(4, w // 220))
    lab, n = ndi.label(grown)
    out = []
    objs = ndi.find_objects(lab)
    for i, sl in enumerate(objs):
        if sl is None:
            continue
        ys, xs = sl
        region = (lab[sl] == i + 1) & fg[sl]
        if region.sum() < min_frac * h * w:
            continue
        y0, y1 = max(0, ys.start - pad), min(h, ys.stop + pad)
        x0, x1 = max(0, xs.start - pad), min(w, xs.stop + pad)
        crop = rgba[y0:y1, x0:x1].copy()
        keep = (lab[y0:y1, x0:x1] == i + 1)
        crop[:, :, 3] = np.where(keep, crop[:, :, 3], 0)
        out.append(((y0 + y1) / 2, (x0 + x1) / 2, y1 - y0, Image.fromarray(crop, 'RGBA')))
    if not out:
        return []
    # ordre de lecture : lignes puis colonnes
    out.sort(key=lambda t: t[0])
    rows, cur = [], [out[0]]
    for t in out[1:]:
        if abs(t[0] - cur[-1][0]) < 0.35 * max(t[2], cur[-1][2]):
            cur.append(t)
        else:
            rows.append(cur); cur = [t]
    rows.append(cur)
    res = []
    for r in rows:
        res += [t[3] for t in sorted(r, key=lambda t: t[1])]
    return res

def main():
    manifest = {'maps': [], 'sprites': [], 'views': []}
    files = []
    for root, _, fs in os.walk(SRC):
        for f in fs:
            if f.lower().endswith(('.png', '.webp', '.jpg', '.jpeg')):
                files.append(os.path.relpath(os.path.join(root, f), SRC))
    files.sort()
    seen = set()
    for rel in files:
        base = pretty(os.path.basename(rel))
        img = Image.open(os.path.join(SRC, rel))
        img.load()
        if rel in VIEWS:
            sid = slug(base)
            im = img.convert('RGBA') if img.mode in ('RGBA', 'LA', 'P') else img.convert('RGB')
            if im.mode == 'RGB' and rel not in VIEWS_KEEP_BG:  # faux damier « transparent » incrusté : on le retire
                arr = np.array(im)
                border = np.concatenate([arr[:3].reshape(-1, 3), arr[-3:].reshape(-1, 3), arr[:, :3].reshape(-1, 3), arr[:, -3:].reshape(-1, 3)]).astype(int)
                if border.min() >= 240:  # fond blanc uni (pas de damier) : détourage serré
                    a16 = arr.astype(np.int16)
                    cand = (a16.min(2) >= 243) & ((a16.max(2) - a16.min(2)) < 6)
                    lab, _ = ndi.label(cand)
                    edge = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
                    bg = np.isin(lab, edge[edge > 0])
                else:
                    bg = remove_checker(arr)
                if bg.mean() > 0.03:
                    rgba = np.dstack([np.array(im), np.where(bg, 0, 255).astype(np.uint8)])
                    im = Image.fromarray(rgba, 'RGBA')
            save_webp(im, f'{OUT}/views/{sid}.webp')
            thumb(im, f'{OUT}/thumbs/views/{sid}.webp')
            manifest['views'].append({'id': 'v-' + sid, 'name': base, 'src': f'assets/views/{sid}.webp',
                                      'thumb': f'assets/thumbs/views/{sid}.webp', 'w': im.width, 'h': im.height})
            continue
        if rel.startswith('Maps/') and 'removebg' not in rel:
            g = map_group(base)
            key = (g, base.lower())
            if key in seen:
                continue
            seen.add(key)
            sid = slug(base)
            im = img.convert('RGB')
            save_webp(im, f'{OUT}/maps/{slug(g)}/{sid}.webp')
            thumb(im, f'{OUT}/thumbs/maps/{slug(g)}/{sid}.webp')
            manifest['maps'].append({'id': 'm-' + sid, 'name': base, 'group': g,
                                     'src': f'assets/maps/{slug(g)}/{sid}.webp',
                                     'thumb': f'assets/thumbs/maps/{slug(g)}/{sid}.webp', 'w': im.width, 'h': im.height})
            continue
        g = sprite_group(rel)
        sheet = slug(base)
        sprites = cut_sprites(img)
        if not sprites:
            continue
        sheet_entry = {'id': 's-' + sheet, 'name': base, 'group': g, 'items': []}
        for k, sp in enumerate(sprites, 1):
            sp.thumbnail((512, 512), Image.LANCZOS)
            path = f'{OUT}/sprites/{slug(g)}/{sheet}-{k:02d}.webp'
            save_webp(sp, path, q=88)
            sheet_entry['items'].append({'id': f's-{sheet}-{k:02d}', 'name': f'{base} {k}' if len(sprites) > 1 else base,
                                         'src': f'assets/sprites/{slug(g)}/{sheet}-{k:02d}.webp', 'w': sp.width, 'h': sp.height})
        manifest['sprites'].append(sheet_entry)
        print(f'{rel}: {len(sprites)} sprites', flush=True)
    with open(f'{OUT}/manifest.js', 'w', encoding='utf-8') as fh:
        fh.write('// Genere par tools/build_assets.py\nwindow.HSM_ASSETS = ')
        json.dump(debrand_manifest(manifest), fh, ensure_ascii=False, indent=1)
        fh.write(';\n')
    print('maps', len(manifest['maps']), 'views', len(manifest['views']),
          'sheets', len(manifest['sprites']), 'sprites', sum(len(s['items']) for s in manifest['sprites']))

if __name__ == '__main__':
    main()
