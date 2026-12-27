"""Builds GS Sans from Monda (SIL Open Font License).

Changes: tone marks attach to the open vowels and other Ghanaian letters,
proportional figures are the default (tabular stay available as "tnum"),
the character set is trimmed, and the font is renamed.

Run: pip install fonttools brotli && python build.py
"""
from pathlib import Path
from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables import otTables as ot
from fontTools.varLib.instancer import instantiateVariableFont

HERE = Path(__file__).parent
SOURCE = HERE / "src" / "Monda-wght.ttf"
LOWER, UPPER = "ɛɔŋɣʋɩʊɖƒʒ", "ƐƆŊƔƲƖƱƉƑƷ"
CHARS = (
    set(range(0x20, 0x7F)) | set(range(0xA0, 0x180)) | {ord(c) for c in LOWER + UPPER + "ɓƁɗƊƙƘƴƳǝƎẽẼ"}
    | set(range(0x300, 0x305)) | {0x308, 0x30C, 0x323, 0x327, 0x328}
    | {ord(c) for c in "–—‘’‚“”„•…‹›€₵™←↑→↓−×÷≤≥≠"}
)

font = TTFont(SOURCE)
cmap = font.getBestCmap()
ends = [instantiateVariableFont(TTFont(SOURCE), {"wght": w}) for w in (400, 700)]


def centre(glyph):
    boxes = [e["glyf"][glyph] for e in ends]
    return round(sum(b.xMin + b.xMax for b in boxes) / 4)


def add_bases(subtable, y_for):
    """Append mark attachment points, keeping the coverage table in glyph order."""
    records = dict(zip(subtable.BaseCoverage.glyphs, subtable.BaseArray.BaseRecord))
    for char in LOWER + UPPER:
        glyph = cmap.get(ord(char))
        if glyph and glyph not in records:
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
        if "acutecomb" in marks:
            add_bases(subtable, lambda c: 1446 if c in UPPER else 1060)
        elif "dotbelowcomb" in marks:
            add_bases(subtable, lambda c: 0)

for table in font["cmap"].tables:
    if table.isUnicode():
        for code in range(0x30, 0x3A):
            if not table.cmap[code].endswith(".lf"):  # subtables can share one mapping
                table.cmap[code] += ".lf"

options = Options()
options.layout_features = ["kern", "mark", "mkmk", "ccmp", "locl", "tnum", "pnum", "zero", "case", "liga"]
options.name_IDs = ["*"]
options.notdef_outline = True
subsetter = Subsetter(options)
subsetter.populate(unicodes=CHARS)
subsetter.subset(font)

names = font["name"]
for record in list(names.names):
    text = str(record)
    if record.nameID in (7, 11, 12):  # trademark and source vendor links do not describe this version
        names.removeNames(nameID=record.nameID)
    elif record.nameID not in (0, 8, 9, 13, 14) and "Monda" in text:
        new = "GSSans" if record.nameID in (6, 25) else "GS Sans"
        names.setName(text.replace("Monda", new), record.nameID, record.platformID, record.platEncID, record.langID)
names.setName("Version 1.000; derived from Monda 2.200", 5, 3, 1, 0x409)
names.setName("A version of Monda adapted for Ghanaian languages and public services.", 10, 3, 1, 0x409)

(HERE / "dist").mkdir(exist_ok=True)
font.flavor = "woff2"
font.save(HERE / "dist" / "gs-sans.woff2")
(HERE / "dist" / "gs-sans.css").write_text(
    '@font-face {\n  font-family: "GS Sans";\n  src: url("./gs-sans.woff2") format("woff2");\n'
    "  font-weight: 400 700;\n  font-style: normal;\n  font-display: swap;\n}\n", encoding="utf-8", newline="\n")
print("gs-sans.woff2", (HERE / "dist" / "gs-sans.woff2").stat().st_size, "bytes")
