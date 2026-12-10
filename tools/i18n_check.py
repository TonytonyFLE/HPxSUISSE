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
    return texts


def load(lang):
    out = {}
    for f in sorted((ROOT / 'app' / 'i18n').glob(f'{lang}*.js')):
        src = f.read_text(encoding='utf-8')
        a, b = src.find('{', src.find('HSM_i18n.add(')), src.rfind('}')
        out.update(json.loads(src[a:b + 1]))
    return out


def main(argv):
    texts = found()
    if '--all' in argv:
        print(json.dumps({k: sorted(v) for k, v in sorted(texts.items())}, ensure_ascii=False, indent=1)); return
    langs = [a for a in argv if a in LANGS] or LANGS
    for lang in langs:
        d = load(lang)
        missing = {k: v for k, v in texts.items() if k not in d}
        print(f"{lang}: {len(texts) - len(missing)}/{len(texts)} textes traduits, {len(missing)} manquants", file=sys.stderr)
        if len(langs) == 1 and '--stub' in argv:
            print(json.dumps({k: '' for k in sorted(missing)}, ensure_ascii=False, indent=1))
        elif len(langs) == 1:
            for k in sorted(missing): print(f"  [{', '.join(sorted(missing[k]))}] {k}")


if __name__ == '__main__':
    main(sys.argv[1:])
