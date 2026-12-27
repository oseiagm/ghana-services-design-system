# GS Sans

The typeface of the Ghana Services Design System. It is a modified version of [Monda](https://github.com/googlefonts/mondaFont) by Vernon Adams and the Monda Project Authors, under the SIL Open Font License 1.1 (see `OFL.txt`).

What changed from Monda:

- Tone marks sit correctly on ɛ, ɔ, ŋ and other Ghanaian letters.
- ƒ is redrawn as an Ewe letter. Monda draws it as the florin currency sign.
- Full stops, commas and apostrophes are spaced more tightly.
- Proportional figures are the default. Use `font-variant-numeric: tabular-nums` in tables.
- The character set is trimmed to Latin plus Ghanaian letters, to keep the download small.

The built font is committed, so most people never need Python. To rebuild, run `python build.py`.
