"""Build both fonts from docs/MusicalRhythms.ttf:
- MusicalRhythms.ttf/.woff2: ASCII + Private Use Area (U+E000..), in glyphs.js order
- MusicalRhythms-ASCII.ttf: same glyphs, ASCII/Latin-1 only, family renamed so both can be installed together
"""
import json, subprocess
from fontTools.ttLib import TTFont

cats = json.loads(subprocess.check_output(
    ["node", "-e", 'eval(require("fs").readFileSync("docs/glyphs.js","utf8")+";globalThis.C=CATEGORIES");console.log(JSON.stringify(C))'],
    text=True))
f = TTFont("docs/MusicalRhythms.ttf")
base = f.getBestCmap()
keys = [k for c in cats for k, _ in c["glyphs"]]
for i, k in enumerate(keys):
    for t in f["cmap"].tables:
        t.cmap[0xE000 + i] = base[ord(k)]
# Without it browsers measure the "x" glyph (a tall sextuplet), and CSS font-size-adjust shrinks every rhythm. 331 x size-adjust 150% = usual text x-height.
f["OS/2"].sxHeight = 331
f["head"].fontRevision = 4.0
for r in f["name"].names:
    if r.nameID == 5: r.string = "Version 4.0"
f.save("docs/MusicalRhythms.ttf")
f.flavor = "woff2"
f.save("docs/MusicalRhythms.woff2")
print(len(keys), "glyphs ->", hex(0xE000), "..", hex(0xE000 + len(keys) - 1))

for t in f["cmap"].tables:
    t.cmap = {c: g for c, g in t.cmap.items() if c < 0xE000}
for r in f["name"].names:
    if r.nameID in (1, 4, 6):
        r.string = r.toUnicode().replace("Musical Rhythms", "Musical Rhythms ASCII").replace("MusicalRhythms", "MusicalRhythmsASCII")
f.flavor = None
f.save("docs/MusicalRhythms-ASCII.ttf")
