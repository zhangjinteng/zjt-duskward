#!/usr/bin/env python3
"""Apply exact-string Chinese translations to index.html and JS bundles.

Only whole string literals / whole HTML text nodes matching zh_map.json keys
are replaced, so code identifiers, paths, storage keys and GLSL stay intact.
"""
import glob
import html
import json
import os
import re
import shutil

BACKUP = "/tmp/duskward_orig"
ROOT = os.path.dirname(os.path.abspath(__file__))
MAP = json.load(open(os.path.join(ROOT, "zh_map.json"), encoding="utf8"))
# Longest keys first to avoid ambiguity
KEYS = sorted(MAP, key=len, reverse=True)
LIT = re.compile(r'(["\'])((?:\\.|(?!\1)[^\\\n])*)\1')
TEXT = re.compile(r'(>)([^<>]+)(<)')
HITS = set()


def apply_js(src):
    count = [0]

    def repl(m):
        q, body = m.group(1), m.group(2)
        if body in MAP:
            count[0] += 1
            HITS.add(body)
            return q + MAP[body] + q
        return m.group(0)

    return LIT.sub(repl, src), count[0]


ATTR = re.compile(r'\b(aria-label|placeholder|title|alt)=("|\')([^"\']*)\2')
ATTR_NAMES = {"aria-label", "placeholder", "title", "alt"}


def apply_html(src):
    count = [0]

    def repl(m):
        a, text, b = m.group(1), m.group(2), m.group(3)
        stripped = text.strip()
        s = html.unescape(stripped)
        if s in MAP:
            count[0] += 1
            HITS.add(s)
            lead = text[:len(text) - len(text.lstrip())]
            trail = text[len(text.rstrip()):]
            return a + lead + MAP[s] + trail + b
        return m.group(0)

    def repl_attr(m):
        name, q, val = m.group(1), m.group(2), m.group(3)
        s = html.unescape(val)
        if s in MAP:
            count[0] += 1
            HITS.add(s)
            return f'{name}={q}{MAP[s]}{q}'
        return m.group(0)

    src = TEXT.sub(repl, src)
    src = ATTR.sub(repl_attr, src)
    return src, count[0]


def main():
    total = 0
    files = [os.path.join(ROOT, "index.html")] + sorted(glob.glob(os.path.join(ROOT, "play", "*.js")))
    for path in files:
        src = open(path, encoding="utf8").read()
        new, n = apply_html(src) if path.endswith(".html") else apply_js(src)
        if n:
            rel = os.path.relpath(path, ROOT)
            bak = os.path.join(BACKUP, rel)
            if not os.path.exists(bak):
                os.makedirs(os.path.dirname(bak), exist_ok=True)
                shutil.copyfile(path, bak)
            open(path, "w", encoding="utf8").write(new)
            total += n
            print(f"  {rel:42s} {n:4d} replacements")
    print(f"Total replacements: {total}, dictionary entries: {len(MAP)}, matched keys: {len(HITS)}")
    missing = [k for k in MAP if k not in HITS]
    if missing:
        print("Unmatched keys:", len(missing))
        for k in missing[:30]:
            print("  ?", k)


if __name__ == "__main__":
    main()
