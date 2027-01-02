"""Regenerate the shipped faces and browser-independent advances from Fontsource."""
import json
import re
import shutil
from pathlib import Path
from string import digits, punctuation

from fontTools import subset
from fontTools.ttLib import TTFont
from helsinki import build_helsinki
from madrid import build_madrid
from madrid_tiles import build_tiles

out = Path("fonts")
out.mkdir(exist_ok=True)
Path("src").mkdir(exist_ok=True)
# A second weight of a family takes its own name, because a run picks its face by name.
faces = [
    ("archivo-narrow", 400, "Archivo Narrow Regular"),
    ("archivo-narrow", 700),
    ("arimo", 400),
    ("arimo", 700, "Arimo Bold"),
    ("barlow", 600),
    ("barlow-condensed", 600),
    ("cabin", 400),
    ("cabin", 700, "Cabin Bold"),
    ("cinzel", 600),
    ("dinish", 600),
    ("dinish-condensed", 600),
    ("encode-sans-condensed", 500),
    ("gothic-a1", 700),
    ("libre-baskerville", 700),
    ("noto-naskh-arabic", 700),
    ("noto-sans-sundanese", 600),
    ("noto-serif-devanagari", 700),
    ("oswald", 600),
    ("oswald", 700, "Oswald Bold"),
    ("overpass", 600),
    ("roboto", 800),
    ("roboto-slab", 600),
    ("roboto-slab", 900, "Roboto Slab Black"),
    ("stardos-stencil", 400),
    ("teko", 400, "Teko Regular"),
    ("teko", 600),
    ("tenor-sans", 400),
    ("tinos", 400),
]

# Rows 16–40 of KS X 1001, not the first 2350 codepoints in Unicode order.
hangul = "".join(bytes([a, b]).decode("euc_kr")
                 for a in range(0xB0, 0xC9) for b in range(0xA1, 0xFF))
rows = []
metrics = {}
for slug, weight, *name in faces:
    root = Path("node_modules/@fontsource") / slug
    package = json.loads((root / "package.json").read_text())
    version = package["version"]
    metadata = json.loads((root / "metadata.json").read_text())
    family = metadata["family"]
    license_file = root / "LICENSE"
    notice = license_file.read_text().split("This Font Software is licensed")[0]
    license_id = metadata["license"]["type"]
    if package["license"] != license_id:
        raise ValueError(f"Conflicting package and font licenses: {slug}")
    if license_id == "OFL-1.1" and (not notice.strip() or "SIL OPEN FONT LICENSE" not in license_file.read_text().upper()):
        raise ValueError(f"Missing OFL notice or license: {slug}")
    license_name, suffix = {"OFL-1.1": ("OFL 1.1", "OFL"), "Apache-2.0": ("Apache 2.0", "Apache")}[license_id]
    license_path = out / f"{slug}-{suffix}.txt"
    shutil.copyfile(license_file, license_path)
    korean = slug == "gothic-a1"
    parts = ["korean"] if korean else ["latin", "latin-ext"]
    if slug == "noto-sans-sundanese":
        parts = ["sundanese"]
    if slug == "noto-serif-devanagari":
        parts = ["devanagari"]
    if slug == "barlow":
        parts.append("vietnamese")
    if slug == "noto-naskh-arabic":
        parts = ["arabic"]
    if slug in ("stardos-stencil", "dinish", "dinish-condensed"):
        parts = ["latin"]
    if slug == "overpass":
        parts += ["cyrillic", "cyrillic-ext"]
    for part in parts:
        src = root / "files" / f"{slug}-{part}-{weight}-normal.woff2"
        font = TTFont(src, recalcTimestamp=False)
        records = "\n".join(n.toUnicode() for n in font["name"].names)
        reserved = bool(re.search(r"reserved font name|\bRFN\b", notice + records, re.I))
        if reserved and korean:
            raise ValueError(f"Review reserved names and rename before subsetting: {src}")
        dest = out / src.name
        if korean:
            chars = hangul + digits + punctuation + " "
            options = subset.Options()
            options.hinting = False
            cutter = subset.Subsetter(options)
            cutter.populate(text=chars)
            cutter.subset(font)
            assert set(font.getBestCmap()) == set(map(ord, chars))
            font.save(dest)
        else:
            shutil.copyfile(src, dest)
        cmap = font.getBestCmap()
        units = font["head"].unitsPerEm
        advances = {chr(c): font["hmtx"][g][0] for c, g in sorted(cmap.items())}
        if korean:
            assert {advances.pop(c) for c in hangul} == {1020}
        metrics[dest.name] = [name[0] if name else family, weight, units, "".join(advances), list(advances.values())]
        revision = font["name"].getDebugName(5).split(";")[0]
        source = f"[@fontsource/{slug} {version}](https://www.npmjs.com/package/@fontsource/{slug}/v/{version})"
        change = "KS X 1001 syllables, ASCII digits, space and punctuation; unhinted" if korean else f"{part}, unchanged"
        rfn = "Stardos" if reserved and slug == "stardos-stencil" else "Encode Sans" if reserved and slug == "encode-sans-condensed" else "See license" if reserved else "None"
        rows.append(f"| {family} {weight} | {revision} | {source} | [{license_name}]({license_path}) | {rfn} | {change} | {dest.stat().st_size:,} |")

for name, slug, build in [("helsinki-enamel", "helsinki", build_helsinki), ("madrid-enamel", "madrid", build_madrid),
                          ("madrid-tile", "madrid_tiles", build_tiles)]:
    enamel = out / f"{name}.woff2"
    build(enamel)
    font = TTFont(enamel)
    family = font["name"].getDebugName(1)
    cmap = sorted(font.getBestCmap().items())
    metrics[enamel.name] = [family, 400, font["head"].unitsPerEm,
                            "".join(chr(c) for c, _ in cmap), [font["hmtx"][g][0] for _, g in cmap]]
    rows.append(f"| {family} 400 | 1.000 | [Original outlines](scripts/{slug}.py) | [MIT](LICENSE) | None | Uppercase street lettering | {enamel.stat().st_size:,} |")

transit = out / "DaikonicTransitSans-VF.woff2"
source = "https://github.com/daikonic-org/transit-typeface/tree/e6b207f7d5293cecdfa1f0994ee2da0b1b779454/releases/1.5.12/sans/WOFF2"
rows.append(f"| Daikonic Transit Sans 250–600 | Release 1.5.12 | [Daikonic]({source}) | [OFL 1.1](fonts/DaikonicTransitSans-OFL.txt), [NOTICE](fonts/DaikonicTransitSans-NOTICE.txt) | Railway | upright variable, unchanged | {transit.stat().st_size:,} |")
song = out / "MetroSongTC-Medium.woff2"
source = "https://github.com/hekuo5310/MetroSong/blob/557149fe6073bdefd5ac8997a66ca115c5635016/fonts/MetroSongTC-Medium.ttf"
rows.append(f"| MetroSong TC 600 | 2.003-H1 | [MetroSong]({source}) | [OFL 1.1](fonts/MetroSong-OFL.txt) | None | WOFF2 compression only | {song.stat().st_size:,} |")

Path("FONTS.md").write_text("""# Fonts

Generated by `npm run fonts`. Sizes are WOFF2 bytes. Reserved names were checked in
both the copyright notice above the license and the font's name records.

## Typeface policy

Verify the upstream license for the exact files before bundling. Record the version,
source, copyright notice, license and changes below; ship the license and any required
notices with both the package and demo. Check redistribution, embedding and modification
rights separately. Prefer unchanged OFL files. Before subsetting or converting, check
Reserved Font Names and rename modified fonts where required, including internal names.

A reusable photograph, a municipal recommendation or an installed font is not permission
to distribute a font or trace a modern redraw. If rights are unclear, use an identified
open substitute or independently draw lettering from cleared references and retain its
source and provenance. Label approximations as such; never present them as official fonts.

### Typography review before release

Give new or changed lettering a separate high-effort ("extra hard") visual review.
For uncertain matches or batches, get an independent second read (for example,
Opus 5.6) of the photographs and renders before sharing the proposed font names.
Ask what differs, not whether the proposal looks good. Resolve disagreements
against the source, not by model vote.

1. Record the installation, date and source. Distinguish a same-name photo from
   a related plate or a specification. A dated example is not a current standard.
2. Record the distinctive features of each line and script before selecting a
   face. Render the exact inscription after fonts load. Compare at least three
   candidates (including the existing face when revising) at
   equal visible letter height, checking distinctive glyphs (a, g, l, sharp S,
   digits and punctuation), joins, stroke weight, proportions and terminals.
3. Compare the whole plate at matched blade height and at thumbnail size. Check
   ink margins, baselines, descenders, tracking, word gaps, rules and markers.
   Measure line width relative to cap height and plate aspect ratio where the
   photo allows. Investigate discrepancies above 10% rather than letting the
   plate grow to hide a poor fit. Check short and long edits, actual PNG output
   and local-font fallbacks.
4. Keep a private before/after proof and note remaining differences, including
   anything an oblique or blurry photo cannot establish. Passing fit tests do
   not establish likeness. Fix visible mismatches before publishing.

## Inventory

| Family / weight | Version | Source | License | Reserved font name | Changes | Size |
| --- | --- | --- | --- | --- | --- | ---: |
""" + "\n".join(rows) + "\n")

def js(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"))

Path("src/advances.ts").write_text(
    "// Generated by scripts/fonts.py. Family, weight, units per em, characters, advances.\n"
    "export const metrics: Record<string, [string, number, number, string, number[]]> = {\n"
    + "".join(f"  {js(file)}: {js(row)},\n" for file, row in metrics.items())
    + "}\n" + f"export const syllables = {js(hangul)}\n")
