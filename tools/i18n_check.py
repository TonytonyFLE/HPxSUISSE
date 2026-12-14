#!/usr/bin/env python3
"""Traductions de la table (FR -> EN / DE).

Repère les textes français de l'interface (index.html et app/*.js) et liste ceux
qui n'ont pas encore de traduction dans app/i18n/<langue>.js.

  python3 tools/i18n_check.py            # résumé par langue
  python3 tools/i18n_check.py en         # textes manquants en anglais
  python3 tools/i18n_check.py --all      # tous les textes trouvés (JSON)
  python3 tools/i18n_check.py en --stub  # squelette JSON à compléter
"""
import json, re, sys, html
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LANGS = ['en', 'de']
FR_HINT = re.compile(r"[a-zàâçéèêëîïôûùüÿœæ]", re.I)
TAG = re.compile(r"<[^>]*>")
ATTR = re.compile(r'\b(?:title|placeholder|alt|aria-label|data-tip)\s*=\s*"([^"]*)"')
# morceaux de code ou d'identifiants, jamais affichés tels quels
CODEISH = re.compile(r"^(?:[a-z0-9_.-]+[+:]?|[\w-]+/[\w.+*-]+|use strict|.*\b(?:data-[\w-]+|style|class|disabled title)=.*|.*\b(?:rgba?|saturate|brightness|sepia|grayscale|radial-gradient)\(.*|\w*\[.*|[#.\[][\w\s\[\]=\"'.:#>-]*|\w+\([^)]*\)|[smvc]-[\w-]+|assets/.*|data:.*|https?:.*|\.[a-z]+)$")
SKIP_ATTR_WORDS = re.compile(r"^(?:on|off|true|false|none|auto|hidden|primary|button|text|number|range|checkbox|file|image/\*)$")


def literals(src):
    """Chaînes '…', "…" et `…` d'un fichier JS (les ${…} deviennent {0}, {1}…)."""
    out, i, n = [], 0, len(src)
    while i < n:
        c = src[i]
        if c == '/' and i + 1 < n and src[i + 1] == '/':
            i = src.find('\n', i)
            if i < 0: break
            continue
        if c == '/' and i + 1 < n and src[i + 1] == '*':
            i = src.find('*/', i + 2)
            if i < 0: break
            i += 2
            continue
        if c in '\'"':
            j, buf = i + 1, []
            while j < n and src[j] != c:
                if src[j] == '\\': buf.append(src[j:j + 2]); j += 2; continue
                if src[j] == '\n': break
                buf.append(src[j]); j += 1
            s = ''.join(buf)
            try: s = json.loads('"' + s.replace('"', '\\"').replace("\\'", "'") + '"')
            except Exception: pass
            out.append(s); i = j + 1
            continue
        if c == '`':
            j, buf, k = i + 1, [], 0
            while j < n and src[j] != '`':
                if src[j] == '\\': buf.append(src[j + 1]); j += 2; continue
                if src[j] == '$' and j + 1 < n and src[j + 1] == '{':
                    depth, j = 1, j + 2
                    start = j
                    while j < n and depth:
                        if src[j] == '{': depth += 1
                        elif src[j] == '}': depth -= 1
                        elif src[j] == '`':  # gabarit imbriqué
                            inner_end = src.find('`', j + 1)
                            out.extend(literals(src[j:inner_end + 1]) if inner_end > 0 else [])
                            j = inner_end if inner_end > 0 else j
                        elif src[j] in '\'"':
                            q = src[j]; j += 1
                            while j < n and src[j] != q:
                                j += 2 if src[j] == '\\' else 1
                        j += 1
                    inner = src[start:j - 1]
                    out.extend(x for x in literals(inner))
                    buf.append('\x00')
                    k += 1
                    continue
                buf.append(src[j]); j += 1
            out.append(''.join(buf)); i = j + 1
            continue
        i += 1
    return out


def pieces(s):
    """Textes visibles d'une chaîne qui peut contenir du HTML."""
    res = [html.unescape(a) for a in ATTR.findall(s)]
    for part in TAG.split(s):
        res.append(html.unescape(part))
    return res


def normalize(p):
    k = 0
    def ph(m):
        nonlocal k
        k += 1
        return '{' + str(k - 1) + '}'
    p = re.sub('\x00', ph, p)
    return re.sub(r'\s+', ' ', p).strip()


def keep(p):
    if not p or not FR_HINT.search(p): return False
    if CODEISH.match(p) or SKIP_ATTR_WORDS.match(p): return False
    if re.fullmatch(r"[{}\d\s\W]*", p): return False
    if re.search(r"[;{}]\s*$|=>|\bfunction\b|\breturn\b|\.(?:js|png|webp|jpe?g|json|css)\b", p) and not re.search(r"\s[a-zé]+\s[a-zé]+\s", p): return False
    if re.fullmatch(r"[a-z]+(?:[A-Z][a-z]+)+", p): return False  # camelCase
    if re.fullmatch(r"[a-z0-9_-]+(\s[a-z0-9_-]+)*", p) and not re.search(r"[éèàù]", p) and ' ' not in p: return False
    return True


def found():
    texts = {}
    idx = (ROOT / 'index.html').read_text(encoding='utf-8')
    body = re.sub(r"<script.*?</script>|<head>.*?</head>", "", idx, flags=re.S)
    for p in pieces(body):
        p = normalize(p)
        if keep(p): texts.setdefault(p, set()).add('index.html')
    for f in sorted((ROOT / 'app').glob('*.js')):
        if f.name == 'i18n.js': continue
        for lit in literals(f.read_text(encoding='utf-8')):
            for p in pieces(lit):
                p = normalize(p)
                if keep(p): texts.setdefault(p, set()).add(f.name)
    # Noms de la bibliothèque (décors, personnages, objets) et de la garde-robe des PJ.
    # app/i18n.js traduit « Centaure 2 » ou « Ent (de dos) » à partir de « Centaure », « Ent » et « de dos ».
    for f in ('manifest.js', 'wardrobe.js'):
        src = (ROOT / 'assets' / f)
        if not src.exists(): continue
        for m in re.finditer(r'"(?:name|group|poseNames"\s*:\s*\{[^}]*)"\s*:\s*"([^"]+)"', src.read_text(encoding='utf-8')):
            for p in split_name(m.group(1)):
                if keep(p) or re.search(r'[A-ZÀ-Ý]', p[:1] or ''): texts.setdefault(p, set()).add(f)
    return texts


def split_name(n):
    n = re.sub(r'\s*\(?\d+\)?$', '', n.strip())
    m = re.match(r'^(.+?) \(([^()]+)\)$', n)
    if m: return [re.sub(r'\s*\(?\d+\)?$', '', m.group(1)), m.group(2)]
    return [n] if n else []


def load(lang):
    out = {}
    for f in sorted((ROOT / 'app' / 'i18n').glob(f'{lang}*.js')):
        src = f.read_text(encoding='utf-8')
        a, b = src.find('{', src.find('HSM_i18n.add(')), src.rfind('}')
        body = re.sub(r'^\s*//.*$', '', src[a:b + 1], flags=re.M)  # commentaires // entre les lignes
        body = re.sub(r',(\s*)\}\s*$', r'\1}', body)                  # virgule finale tolérée
        out.update(json.loads(body))
    return out


# ---------- Même logique que app/i18n.js : clés à trous {0} et noms composés ----------
PICTO = re.compile(r'^((?:[\U0001F000-\U0001FAFF\u2190-\u2BFF\u2600-\u27BF])[\uFE0F\u200D]*\s+)(.+)$')


def resolver(d):
    pats = []
    for k, v in d.items():
        if re.search(r'\{\d+\}', k):
            rx = '^' + ''.join('(.*?)' if re.fullmatch(r'\{\d+\}', x) else re.escape(x) for x in re.split(r'(\{\d+\})', k)) + '$'
            pats.append((len(re.sub(r'\{\d+\}', '', k)), re.compile(rx, re.S)))
    pats.sort(key=lambda x: -x[0])
    rev = set(d.values())

    def ok(k, depth=0):
        if depth > 6 or not k: return False
        if k in d: return True
        if k in rev: return True
        for _, rx in pats:
            if rx.match(k): return True
        m = PICTO.match(k)
        if m: return ok(m.group(2), depth + 1)
        m = re.match(r'^(.+?) ×(\d+)$', k)
        if m: return ok(m.group(1), depth + 1)
        m = re.match(r'^(.+?)(\s*\(?\d+\)?)$', k)
        if m: return ok(m.group(1), depth + 1)
        m = re.match(r'^(.+?) \(([^()]+)\)$', k)
        if m: return ok(m.group(1), depth + 1) or ok(m.group(2), depth + 1)
        return False
    return ok


def ignored():
    """Noms propres et termes identiques dans toutes les langues (app/i18n/noms-propres.txt)."""
    f = ROOT / 'app' / 'i18n' / 'noms-propres.txt'
    out = set()
    if f.exists():
        for line in f.read_text(encoding='utf-8').splitlines():
            line = line.strip()
            if line and not line.startswith('#'): out.add(line)
    return out


# Bruit : chemins de fichiers sons, morceaux de code, textes longs à traduire en page entière (voir LISEZMOI).
NOISE = re.compile(r'\.(?:ogg|oga|wav|mp3)$|^[\])}.,:;]|[({]$|^HSM_|^[A-Z]$|^[A-Z]{3,}$|^[a-z]+:|\{n\}|[\U0001F000-\U0001FAFF].*[\U0001F000-\U0001FAFF].*[\U0001F000-\U0001FAFF]')


def main(argv):
    texts = found()
    if '--all' in argv:
        print(json.dumps({k: sorted(v) for k, v in sorted(texts.items())}, ensure_ascii=False, indent=1)); return
    langs = [a for a in argv if a in LANGS] or LANGS
    for lang in langs:
        d = load(lang)
        ok, skip = resolver(d), ignored()
        long_pages = {'session-data.js'}
        missing = {k: v for k, v in texts.items()
                   if not ok(k) and k not in skip and not NOISE.search(k) and not set(v) <= long_pages}
        print(f"{lang}: {len(texts) - len(missing)}/{len(texts)} textes traduits, {len(missing)} manquants", file=sys.stderr)
        if len(langs) == 1 and '--stub' in argv:
            print(json.dumps({k: '' for k in sorted(missing)}, ensure_ascii=False, indent=1))
        elif len(langs) == 1:
            for k in sorted(missing): print(f"  [{', '.join(sorted(missing[k]))}] {k}")


if __name__ == '__main__':
    main(sys.argv[1:])
