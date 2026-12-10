"""Intègre les images déposées dans nouveautes/ à la table, sans tout regénérer.

    pip install pillow numpy scipy
    python3 tools/add_new.py            # traite nouveautes/ et met à jour assets/manifest.js
    python3 tools/add_new.py --dry-run  # montre ce qui serait fait

Dossiers de dépôt :
    nouveautes/lieux/        -> décors (onglet Scènes), rangés par lieu selon le nom
    nouveautes/personnages/  -> planches de personnages, découpées en jetons
    nouveautes/objets/       -> planches d'objets, découpées en jetons
    nouveautes/documents/    -> images plein écran (lettres, cartes, affiches…)

Un sous-dossier dont le nom est une catégorie existante (ex. personnages/Staff de l'école/)
force cette catégorie. Les fichiers traités sont retirés de nouveautes/ (les originaux restent
sur l'ordinateur de Tony).
"""
import sys, os, json, re, time
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

sys.path.insert(0, os.path.dirname(__file__))
import build_assets as B  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DROP = os.path.join(ROOT, 'nouveautes')
OUT = os.path.join(ROOT, 'assets')
MANIFEST = os.path.join(OUT, 'manifest.js')
EXTS = ('.png', '.webp', '.jpg', '.jpeg')
DEFAULT_GROUP = {'personnages': 'PNJ divers', 'objets': 'Objets magiques'}


def load_manifest():
    txt = open(MANIFEST, encoding='utf-8').read()
    return json.loads(txt[txt.index('{'):txt.rindex('}') + 1])


def save_manifest(m):
    B.debrand_manifest(m)
    with open(MANIFEST, 'w', encoding='utf-8') as fh:
        fh.write('// Genere par tools/build_assets.py, complete par tools/add_new.py\nwindow.HSM_ASSETS = ')
        json.dump(m, fh, ensure_ascii=False, indent=1)
        fh.write(';\n')


def bump_cache():
    p = os.path.join(ROOT, 'index.html')
    s = open(p, encoding='utf-8').read()
    s = re.sub(r'(assets/manifest\.js\?v=)\d+', r'\g<1>' + time.strftime('%Y%m%d%H%M'), s)
    open(p, 'w', encoding='utf-8').write(s)


def upsert(lst, entry):
    for i, e in enumerate(lst):
        if e['id'] == entry['id']:
            lst[i] = entry
            return 'remplacé'
    lst.append(entry)
    return 'ajouté'


def flatten_doc(im):
    """Image plein écran : retire un fond blanc uni ou un faux damier relié aux bords."""
    if im.mode == 'RGBA':
        return im
    arr = np.array(im)
    border = np.concatenate([arr[:3].reshape(-1, 3), arr[-3:].reshape(-1, 3),
                             arr[:, :3].reshape(-1, 3), arr[:, -3:].reshape(-1, 3)]).astype(int)
    if border.min() >= 240:
        a16 = arr.astype(np.int16)
        cand = (a16.min(2) >= 243) & ((a16.max(2) - a16.min(2)) < 6)
        lab, _ = ndi.label(cand)
        edge = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
        bg = np.isin(lab, edge[edge > 0])
    else:
        bg = B.remove_checker(arr)
    if bg.mean() > 0.03:
        return Image.fromarray(np.dstack([arr, np.where(bg, 0, 255).astype(np.uint8)]), 'RGBA')
    return im


def process(path, kind, forced_group, man, dry):
    name = B.pretty(os.path.basename(path))
    sid = B.slug(name)
    img = Image.open(path)
    img.load()
    if kind == 'lieux':
        g = forced_group or B.map_group(name)
        if g == 'Divers':
            g = 'Nouveaux lieux'
        im = img.convert('RGB')
        if not dry:
            B.save_webp(im, f'{OUT}/maps/{B.slug(g)}/{sid}.webp')
            B.thumb(im, f'{OUT}/thumbs/maps/{B.slug(g)}/{sid}.webp')
        how = upsert(man['maps'], {'id': 'm-' + sid, 'name': name, 'group': g,
                                   'src': f'assets/maps/{B.slug(g)}/{sid}.webp',
                                   'thumb': f'assets/thumbs/maps/{B.slug(g)}/{sid}.webp',
                                   'w': im.width, 'h': im.height})
        return f'décor « {name} » ({g}) {how}'
    if kind == 'documents':
        im = img.convert('RGBA') if img.mode in ('RGBA', 'LA', 'P') else img.convert('RGB')
        im = flatten_doc(im)
        if not dry:
            B.save_webp(im, f'{OUT}/views/{sid}.webp')
            B.thumb(im, f'{OUT}/thumbs/views/{sid}.webp')
        how = upsert(man['views'], {'id': 'v-' + sid, 'name': name, 'src': f'assets/views/{sid}.webp',
                                    'thumb': f'assets/thumbs/views/{sid}.webp', 'w': im.width, 'h': im.height})
        return f'document « {name} » {how}'
    g = forced_group or DEFAULT_GROUP[kind]
    sprites = B.cut_sprites(img)
    if not sprites:
        return f'⚠ rien trouvé à découper dans « {name} »'
    entry = {'id': 's-' + sid, 'name': name, 'group': g, 'items': []}
    for k, sp in enumerate(sprites, 1):
        sp.thumbnail((512, 512), Image.LANCZOS)
        rel = f'assets/sprites/{B.slug(g)}/{sid}-{k:02d}.webp'
        if not dry:
            B.save_webp(sp, os.path.join(ROOT, rel), q=88)
        entry['items'].append({'id': f's-{sid}-{k:02d}', 'name': f'{name} {k}' if len(sprites) > 1 else name,
                               'src': rel, 'w': sp.width, 'h': sp.height})
    how = upsert(man['sprites'], entry)
    return f'planche « {name} » ({g}) : {len(sprites)} jeton(s) {how}'


def main():
    dry = '--dry-run' in sys.argv
    man = load_manifest()
    groups = {s['group'] for s in man['sprites']} | {m['group'] for m in man['maps']}
    done = []
    for kind in ('lieux', 'personnages', 'objets', 'documents'):
        base = os.path.join(DROP, kind)
        for root, _, fs in os.walk(base):
            sub = os.path.relpath(root, base)
            forced = None
            if sub != '.':
                top = sub.split(os.sep)[0]
                forced = next((g for g in groups if B.slug(g) == B.slug(top)), top)
            for f in sorted(fs):
                if not f.lower().endswith(EXTS):
                    continue
                p = os.path.join(root, f)
                print(process(p, kind, forced, man, dry), flush=True)
                done.append(p)
    if not done:
        print('Aucune nouvelle image dans nouveautes/.')
        return
    if not dry:
        save_manifest(man)
        bump_cache()
        for p in done:
            os.remove(p)
    print(f'{len(done)} fichier(s) traité(s).')


if __name__ == '__main__':
    main()
