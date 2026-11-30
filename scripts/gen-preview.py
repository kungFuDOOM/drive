# Draws the DriveGP brand assets into public/: og-image.png (1200x630), favicon.svg,
# favicon-16.png, favicon-32.png and apple-touch-icon.png (180x180).
# Usage (needs Pillow): python3 scripts/gen-preview.py [render.png] [outdir]
# The lettering is the in-game logo font (Silkscreen). The backdrop comes from scripts/capture-preview.py.
import os
import sys
from PIL import Image, ImageDraw, ImageEnhance, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "scripts", "preview-render.jpg")
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(ROOT, "public")
FONT = ImageFont.truetype(os.path.join(ROOT, "src", "fonts", "Silkscreen-Regular.ttf"), 8)  # 8px = 1 font pixel

# Same colours as .logo-mark in src/front.css
GOLD, RED, PLATE, WHITE, BLACK = "#ffe14a", "#e8472a", "#140e0a", "#ffffff", "#000000"


def glyph(char):
    """One letter as (width, height, lit cells) on the font's own pixel grid."""
    im = Image.new("L", (24, 24), 0)
    d = ImageDraw.Draw(im)
    d.fontmode = "1"
    d.text((4, 4), char, font=FONT, fill=255)
    left, _, right, bottom = im.getbbox()
    top = d.textbbox((4, 4), "H", font=FONT)[1]  # cap line, so "-" and "." keep their height
    cells = [(x - left, y - top) for y in range(top, bottom) for x in range(left, right) if im.getpixel((x, y))]
    return right - left, bottom - top, cells


def text_width(text, cell, gap):
    """Ink width in pixels; gap is the space between letters, a space is 3 cells wide."""
    return sum(3 * cell if c == " " else glyph(c)[0] * cell + gap for c in text) - gap


def draw_text(d, x, y, text, cell, gap, colors):
    """colors is one colour, or one per letter. Every font pixel is a hard-edged square."""
    for i, char in enumerate(text):
        if char == " ":
            x += 3 * cell
            continue
        width, _, cells = glyph(char)
        fill = colors if isinstance(colors, str) else colors[i]
        for cx, cy in cells:
            d.rectangle([x + cx * cell, y + cy * cell, x + (cx + 1) * cell - 1, y + (cy + 1) * cell - 1], fill=fill)
        x += width * cell + gap


def box(d, x, y, w, h, fill):
    d.rectangle([x, y, x + w - 1, y + h - 1], fill=fill)


# --- emblem: a "GP" plate as a list of (x, y, w, h, colour) rectangles on a square pixel grid
def emblem(grid):
    big = grid == 32
    border, cell, gap = (2, 3, 2) if big else (1, 1, 1)
    rects = [(0, 0, grid, grid, WHITE), (border, border, grid - 2 * border, grid - 2 * border, PLATE)]
    x = (grid - text_width("GP", cell, gap)) // 2
    y = 5 if big else 4
    for char, color in (("G", GOLD), ("P", RED)):
        width, _, cells = glyph(char)
        rects += [(x + cx * cell, y + cy * cell, cell, cell, color) for cx, cy in cells]
        x += width * cell + gap
    # checkered flag strip under the letters
    size, x0, y0, cols = (3, 4, 22, 8) if big else (1, 3, 11, 10)
    rects += [(x0 + c * size, y0 + r * size, size, size, WHITE)
              for r in range(2) for c in range(cols) if (r + c) % 2 == 0]
    return rects


def emblem_png(grid, scale=1):
    im = Image.new("RGB", (grid * scale, grid * scale))
    d = ImageDraw.Draw(im)
    for x, y, w, h, color in emblem(grid):
        box(d, x * scale, y * scale, w * scale, h * scale, color)
    return im


def emblem_svg():
    body = "".join(f'  <rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{c}"/>\n' for x, y, w, h, c in emblem(32))
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" shape-rendering="crispEdges">\n'
            f'{body}</svg>\n')


def touch_icon():
    # the 32px emblem at 5x, inset so iOS corner rounding does not cut the border, with the logo's red drop
    im = Image.new("RGB", (180, 180), PLATE)
    box(ImageDraw.Draw(im), 15, 15, 160, 160, RED)
    im.paste(emblem_png(32, 5), (8, 8))
    return im


# --- social preview
def og_image():
    W, H = 1200, 630
    base = Image.open(SRC).convert("RGB").resize((W, H), Image.LANCZOS)
    base = ImageEnhance.Brightness(base).enhance(0.78).convert("RGBA")
    # darker behind the title and the address, clear over the car
    shade = Image.new("RGBA", (1, H))
    stops = [(0, 190), (250, 150), (330, 0), (500, 0), (H - 1, 170)]
    for (y0, a0), (y1, a1) in zip(stops, stops[1:]):
        for y in range(y0, y1 + 1):
            shade.putpixel((0, y), (7, 6, 18, round(a0 + (a1 - a0) * (y - y0) / (y1 - y0))))
    im = Image.alpha_composite(base, shade.resize((W, H))).convert("RGB")
    d = ImageDraw.Draw(im)

    # wordmark plate: white border, red then black hard shadows
    word, cell = "DRIVEGP", 20
    tw, th = text_width(word, cell, cell), 5 * cell
    border, pad_x, pad_y, drop = 10, 34, 24, 12
    pw, ph = tw + 2 * (pad_x + border), th + 2 * (pad_y + border)
    px, py = (W - pw - drop) // 2, 36
    box(d, px + 2 * drop, py + 2 * drop, pw, ph, BLACK)
    box(d, px + drop, py + drop, pw, ph, RED)
    box(d, px, py, pw, ph, WHITE)
    box(d, px + border, py + border, pw - 2 * border, ph - 2 * border, PLATE)
    draw_text(d, px + border + pad_x, py + border + pad_y, word, cell, cell, [GOLD] * 5 + [RED] * 2)

    tag, cell = "ARCADE OPEN-WHEEL RACING", 5
    x, y = (W - text_width(tag, cell, cell)) // 2, py + ph + 2 * drop + 18
    assert x >= 40, "tagline too wide"
    draw_text(d, x + 3, y + 3, tag, cell, cell, BLACK)
    draw_text(d, x, y, tag, cell, cell, "#d7ecff")

    url, cell = "drivegp.xyz".upper(), 5  # Silkscreen has capitals only
    uw = text_width(url, cell, cell)
    x, y = (W - uw) // 2, 562
    box(d, x - 17, y - 11, uw + 40, 25 + 28, BLACK)
    box(d, x - 22, y - 16, uw + 40, 25 + 28, PLATE)
    draw_text(d, x - 2, y - 2, url, cell, cell, GOLD)
    return im


def main():
    os.makedirs(OUT, exist_ok=True)
    path = lambda name: os.path.join(OUT, name)
    # rounding to every 3rd level keeps the PNG small without dither speckle; flat logo colours shift by 1 at most
    og_image().point(lambda v: min(255, (v + 1) // 3 * 3)).save(path("og-image.png"), optimize=True)
    with open(path("favicon.svg"), "w", newline="\n") as f:
        f.write(emblem_svg())
    emblem_png(16).save(path("favicon-16.png"), optimize=True)
    emblem_png(32).save(path("favicon-32.png"), optimize=True)
    touch_icon().save(path("apple-touch-icon.png"), optimize=True)


if __name__ == "__main__":
    main()
