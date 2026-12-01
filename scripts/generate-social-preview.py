"""Regenerate the Louchi Open Graph card from bundled artwork and font sources.

Requires FontTools 4.69+, Pillow 10+, and CairoSVG 2.9+ in the invoking
Python environment. No generator dependencies are needed by the web app.
"""

from __future__ import annotations

import base64
import io
import re
from pathlib import Path

import cairosvg
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "src/app/opengraph-image.png"
INK = "#102d2c"


def font(path: str, axes: dict[str, int] | None = None):
    loaded = TTFont(ROOT / path)
    if axes:
        loaded = instantiateVariableFont(loaded, axes, inplace=True)
    return loaded


def outlined_text(loaded, value: str, x: float, top: float, size: float,
                  max_width: float | None = None, fill: str = INK) -> str:
    glyph_set = loaded.getGlyphSet()
    cmap = loaded.getBestCmap()
    units = loaded["head"].unitsPerEm
    advance = 0
    pieces = []
    bounds = []
    for char in value:
        name = cmap[ord(char)]
        glyph = glyph_set[name]
        pen = SVGPathPen(glyph_set)
        glyph.draw(pen)
        boundary = BoundsPen(glyph_set)
        glyph.draw(boundary)
        if boundary.bounds:
            x0, y0, x1, y1 = boundary.bounds
            bounds.append((advance + x0, y0, advance + x1, y1))
        if pen.getCommands():
            pieces.append(f'<path d="{pen.getCommands()}" transform="translate({advance} 0)"/>')
        advance += loaded["hmtx"][name][0]
    min_x = min(b[0] for b in bounds)
    max_x = max(b[2] for b in bounds)
    max_y = max(b[3] for b in bounds)
    scale = size / units
    if max_width:
        scale = min(scale, max_width / (max_x - min_x))
    # Position by actual ink bounds, including the native italic overhang.
    baseline = top + max_y * scale
    left = x - min_x * scale
    print(f"{value}: ink {((max_x-min_x)*scale):.1f}px, scale {scale:.4f}")
    return (f'<g fill="{fill}" transform="translate({left:.3f} {baseline:.3f}) '
            f'scale({scale:.6f} {-scale:.6f})">{"".join(pieces)}</g>')


def main() -> None:
    retalic = font("typography/venture-beyond/dist/ttf/VentureBeyond-Retalic[wdth,wght].ttf", {"wdth": 125, "wght": 900})
    italic = font("typography/venture-beyond/dist/ttf/VentureBeyond-Italic[wdth,wght].ttf", {"wdth": 125, "wght": 900})
    ubuntu = font("public/fonts/Ubuntu-Variable.ttf", {"wdth": 100, "wght": 500})
    mono = font("public/fonts/UbuntuMono-Regular.ttf")

    hero = Image.open(ROOT / "public/images/neo/hero-light-poster.png").convert("RGB")
    # Keep the floating sphere, spires, and oasis in the narrow editorial crop.
    crop_width = round(hero.height * 470 / 630)
    center = round(hero.width * .68)
    hero = hero.crop((center - crop_width // 2, 0, center + crop_width // 2, hero.height))
    hero = hero.resize((470, 630), Image.Resampling.LANCZOS)
    buffer = io.BytesIO()
    hero.save(buffer, "PNG", optimize=True)
    hero_url = "data:image/png;base64," + base64.b64encode(buffer.getvalue()).decode()

    mark = (ROOT / "public/assets/logos/symbol-black.svg").read_text()
    mark = re.search(r"<svg[^>]*>(.*)</svg>", mark, re.S).group(1)
    mark = re.sub(r"<title>.*?</title>", "", mark)
    artwork = f'''<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#efe9d7"/>
<image x="730" y="0" width="470" height="630" xlink:href="{hero_url}"/>
<rect x="726" y="0" width="4" height="630" fill="#ee3c78"/>
<g transform="translate(56 48) scale(.59)">{mark}</g>
{outlined_text(ubuntu, 'RaidGuild', 140, 66, 39)}
{outlined_text(retalic, 'BRAND', 56, 205, 169 * 1.054, 615)}
{outlined_text(italic, 'ARCHIVE', 56, 370, 169 * 1.054, 615, '#ee3c78')}
{outlined_text(ubuntu, 'A living guide to RaidGuild identity.', 56, 526, 29, 610)}
<rect x="56" y="582" width="35" height="3" fill="#ee3c78"/>
{outlined_text(mono, 'Louchi · Venture Beyond', 105, 574, 21)}
</svg>'''
    # CairoSVG rasterizes the already outlined type; no host font is consulted.
    png = cairosvg.svg2png(bytestring=artwork.encode())
    with Image.open(io.BytesIO(png)) as rendered:
        rendered.save(OUTPUT, "PNG", optimize=True)
    print(f"Wrote {OUTPUT.relative_to(ROOT)} ({OUTPUT.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
