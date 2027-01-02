"""Build a font from capitals drawn as SVG paths on a 100-unit cap, y down."""
from unicodedata import normalize

from fontTools.fontBuilder import FontBuilder
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.svgLib.path import parse_path


def build_font(dest, family, letters, marks, bearing, descent):
    """Letters map to (width, outline); marks map the accented letters to a shape centred on x = 0."""
    glyphs, widths, cmap = {}, {}, {}
    for ch in [None, *letters, *"".join(marks)]:
        name = f"uni{ord(ch):04X}" if ch else ".notdef"
        if ch:
            cmap[ord(ch)] = name
        width, outline = letters[normalize("NFD", ch or " ")[0]]
        pen = TTGlyphPen(None)
        curves = Cu2QuPen(pen, max_err=0.5)

        # Add the side bearing; invert the drawing's downward y-axis.
        def draw(data, offset):
            parse_path(data, TransformPen(curves, (10, 0, 0, -10, bearing * 10 + offset, 1000)))

        draw(outline, 0)
        for chars, mark in marks.items():
            if ch and ch in chars:
                draw(mark, width * 5)
        glyphs[name] = pen.glyph()
        glyphs[name].recalcBounds(None)
        widths[name] = ((width + 2 * bearing) * 10, glyphs[name].xMin)

    fb = FontBuilder(1400, isTTF=True)
    fb.setupGlyphOrder(list(glyphs))
    fb.setupCharacterMap(cmap)
    fb.setupGlyf(glyphs)
    fb.setupHorizontalMetrics(widths)
    fb.setupHorizontalHeader(ascent=1250, descent=-descent)
    fb.setupNameTable({"familyName": family, "styleName": "Regular",
                       "fullName": f"{family} Regular", "psName": f"{family.replace(' ', '')}-Regular",
                       "version": "Version 1.000", "licenseDescription": "MIT License"})
    fb.setupOS2(sCapHeight=1000, sTypoAscender=1250, sTypoDescender=-descent,
                usWinAscent=1250, usWinDescent=descent)
    fb.setupPost()
    fb.font["head"].created = fb.font["head"].modified = 3850070400
    fb.font.recalcTimestamp = False
    fb.font.flavor = "woff2"
    fb.save(dest)
