# GS Sans

The typeface of the Ghana Services Design System. It is a modified version of [Inter](https://github.com/rsms/inter) by Rasmus Andersson and the Inter Project Authors, under the SIL Open Font License 1.1 (see `OFL.txt`).

What changed from Inter:

- Tone marks sit correctly on ɔ, ɣ, ʋ, ƒ and the other Ghanaian letters that Inter leaves out.
- The weight range is 400 to 700, and the character set is trimmed to Latin plus Ghanaian letters, to keep the download small.

For numbers people must copy exactly, use `font-feature-settings: "ss02"`. It makes capital I, small l, 1 and 0 easy to tell apart. In tables, use `font-variant-numeric: tabular-nums`.

The built font is committed, so most people never need Python. To rebuild, run `python build.py`.
