"""Builds GS Sans from Inter (SIL Open Font License).

Changes: tone marks attach to every Ghanaian letter, the weight range is
limited to 400-700, the character set is trimmed, and the font is renamed.

Run: pip install fonttools brotli && python build.py
"""
from pathlib import Path
from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables import otTables as ot
from fontTools.varLib.instancer import instantiateVariableFont

HERE = Path(__file__).parent
LOWER, UPPER = "ɛɔŋɣʋɩʊɖƒʒ", "ƐƆŊƔƲƖƱƉƑƷ"
CHARS = (
    set(range(0x20, 0x7F)) | set(range(0xA0, 0x100)) | {ord(c) for c in "ĀāĒēĪīŌōŪūĨĩŨũŃńǸǹŒœŠšŽžŸ"} | {ord(c) for c in LOWER + UPPER + "ɓƁɗƊƙƘƴƳǝƎẽẼ"}
    | set(range(0x300, 0x305)) | {0x308, 0x30C, 0x323, 0x327, 0x328}
    | {ord(c) for c in "–—‘’‚“”„•…‹›€₵™←↑→↓−×÷≤≥≠"}
)

font = instantiateVariableFont(TTFont(HERE / "src" / "Inter-opsz-wght.ttf"), {"wght": (400, 400, 700)})
cmap = font.getBestCmap()
acute, dot_below = cmap[0x301], cmap[0x323]


def centre(glyph):
    box = font["glyf"][glyph]
    return round((box.xMin + box.xMax) / 2)


def add_bases(subtable, y_for):
    """Append mark attachment points, keeping the coverage table in glyph order."""
    records = dict(zip(subtable.BaseCoverage.glyphs, subtable.BaseArray.BaseRecord))
    for char in LOWER + UPPER:
        glyph = cmap.get(ord(char))
        if glyph and (glyph not in records or char == "Ɔ"):  # Inter puts the marks for Ɔ at its foot
            anchor = ot.Anchor()
            anchor.Format, anchor.XCoordinate, anchor.YCoordinate = 1, centre(glyph), y_for(char)
            record = ot.BaseRecord()
            record.BaseAnchor = [anchor]
            records[glyph] = record
    order = sorted(records, key=font.getGlyphID)
    subtable.BaseCoverage.glyphs = order
    subtable.BaseArray.BaseRecord = [records[g] for g in order]
    subtable.BaseArray.BaseCount = len(order)


for lookup in font["GPOS"].table.LookupList.Lookup:
    for subtable in lookup.SubTable:
        subtable = getattr(subtable, "ExtSubTable", subtable)
        if subtable.LookupType != 4:
            continue
        marks = subtable.MarkCoverage.glyphs
        if acute in marks:
            add_bases(subtable, lambda c: 1490 if c in UPPER else 1510 if c == "ƒ" else 1118)
        elif dot_below in marks:
            add_bases(subtable, lambda c: 0)

for name in font.getGlyphOrder():  # the subsetter expects an entry for every glyph
    if name not in font["gvar"].variations:
        font["gvar"].variations[name] = []

options = Options()
options.layout_features = ["kern", "mark", "mkmk", "ccmp", "locl", "calt", "case", "tnum", "zero", "ss02"]
options.name_IDs = ["*"]
options.notdef_outline = True
subsetter = Subsetter(options)
subsetter.populate(unicodes=CHARS)
subsetter.subset(font)

names = font["name"]
for record in list(names.names):
    text = str(record)
    if record.nameID == 7:
        names.removeNames(nameID=7)
    elif record.nameID not in (0, 8, 9, 11, 12, 13, 14) and "Inter" in text:
        new = "GSSans" if record.nameID in (6, 25) else "GS Sans"
        names.setName(text.replace("Inter", new), record.nameID, record.platformID, record.platEncID, record.langID)
names.setName("A version of Inter adapted for Ghanaian languages.", 10, 3, 1, 0x409)

(HERE / "dist").mkdir(exist_ok=True)
font.flavor = "woff2"
font.save(HERE / "dist" / "gs-sans.woff2")
(HERE / "dist" / "gs-sans.css").write_text(
    '@font-face {\n  font-family: "GS Sans";\n  src: url("./gs-sans.woff2") format("woff2");\n'
    "  font-weight: 400 700;\n  font-style: normal;\n  font-display: swap;\n}\n", encoding="utf-8", newline="\n")
print("gs-sans.woff2", (HERE / "dist" / "gs-sans.woff2").stat().st_size, "bytes")
