# Louchi social preview

`src/app/opengraph-image.png` is the 1200 × 630 Open Graph image. Next.js exposes
the same file to Open Graph and X/Twitter metadata. The adjoining `.alt.txt`
describes the image for nonvisual previews.

Regenerate it from the repository's canonical crossed-swords SVG, Louchi hero
poster, Venture Beyond variable TTFs, and Ubuntu fonts:

```bash
python3 -m venv /tmp/raidguild-og-venv
/tmp/raidguild-og-venv/bin/pip install 'fonttools==4.69.1' 'Pillow==13.0.0' 'CairoSVG==2.9.1'
/tmp/raidguild-og-venv/bin/python scripts/generate-social-preview.py
```

The generator outlines glyphs at Venture Beyond width 125 and weight 900,
including the native Retalic and Italic faces. Text is positioned by measured
ink bounds, so the italic overhang stays inside the left panel. Its Python
packages are only for asset generation; the web app has no extra runtime or
build dependency. Use the current Louchi illustration and reign typography
when revising the card.
