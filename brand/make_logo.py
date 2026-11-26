"""Generate the Drop Ceilings Unlimited logo files (Infinity Rings concept).

Usage (needs `pip install fonttools` and the two Barlow Condensed TTFs, OFL):
    python brand/make_logo.py path/to/fonts-dir

Writes SVGs to public/brand/. PNG exports are made from these with headless
Chrome (see brand/README.md).
"""
import sys
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

FONT_DIR = Path(sys.argv[1])
OUT = Path(__file__).resolve().parent.parent / "public" / "brand"
OUT.mkdir(parents=True, exist_ok=True)

INK, PAPER, BLUE, RED = "#16202B", "#FFFFFF", "#41B6E6", "#E4002B"
STAR = "0,-10 2.5,-4.33 8.66,-5 5,0 8.66,5 2.5,4.33 0,10 -2.5,4.33 -8.66,5 -5,0 -8.66,-5 -2.5,-4.33"


def mark(ring: str, inner: str, star: str, ox: float = 0, oy: float = 0, uid: str = "m") -> str:
    """Infinity rings mark in a 140x120 box, offset by (ox, oy).
    The rings are cut away around the star with a mask, so it works on any background."""
    return f"""<defs><mask id="{uid}" maskUnits="userSpaceOnUse" x="{ox}" y="{oy}" width="140" height="120">
<rect x="{ox}" y="{oy}" width="140" height="120" fill="#fff"/><circle cx="{ox+70}" cy="{oy+60}" r="16" fill="#000"/></mask></defs>
<g mask="url(#{uid})" fill="none">
<circle cx="{ox+42}" cy="{oy+60}" r="28" stroke="{ring}" stroke-width="9"/>
<circle cx="{ox+98}" cy="{oy+60}" r="28" stroke="{ring}" stroke-width="9"/>
<circle cx="{ox+42}" cy="{oy+60}" r="15" stroke="{inner}" stroke-width="5"/>
<circle cx="{ox+98}" cy="{oy+60}" r="15" stroke="{inner}" stroke-width="5"/>
</g>
<polygon points="{STAR}" transform="translate({ox+70} {oy+60}) scale(1.35)" fill="{star}"/>"""


def text_path(font: TTFont, text: str, cap: float, tracking: float = 0.0):
    """Return (svg path d, width) for `text` scaled so capitals are `cap` units tall,
    baseline at y=0. `tracking` is extra space per letter in em."""
    upm = font["head"].unitsPerEm
    capheight = font["OS/2"].sCapHeight
    s = cap / capheight
    gs = font.getGlyphSet()
    cmap = font.getBestCmap()
    hmtx = font["hmtx"]
    pen = SVGPathPen(gs)
    x = 0.0
    last_adv = 0.0
    for i, ch in enumerate(text):
        name = cmap[ord(ch)]
        tp = TransformPen(pen, (s, 0, 0, -s, x, 0))
        gs[name].draw(tp)
        adv = hmtx[name][0] * s
        last_adv = adv
        x += adv + (tracking * upm * s if i < len(text) - 1 else 0)
    # Trim right side bearing of last glyph for exact optical width
    bp = BoundsPen(gs)
    gs[cmap[ord(text[-1])]].draw(bp)
    rsb = (hmtx[cmap[ord(text[-1])]][0] - bp.bounds[2]) * s
    return pen.getCommands(), x - rsb


def lsb(font: TTFont, ch: str, cap: float) -> float:
    s = cap / font["OS/2"].sCapHeight
    name = font.getBestCmap()[ord(ch)]
    return font["hmtx"][name][1] * s


bold = TTFont(FONT_DIR / "BarlowCondensed-ExtraBold.ttf")
semi = TTFont(FONT_DIR / "BarlowCondensed-SemiBold.ttf")

# ---- Wordmark geometry
CAP1 = 46  # "DROP CEILINGS"
CAP2 = 22  # "UNLIMITED"
TRACK2 = 0.42  # em, matches the concept
GAP = 13
d1, w1 = text_path(bold, "DROP CEILINGS", CAP1)
w1 -= lsb(bold, "D", CAP1)
tracking = TRACK2
d2, _ = text_path(semi, "UNLIMITED", CAP2, tracking)

MARK_W, MARK_H, PAD_GAP = 140, 120, 20
block_h = CAP1 + GAP + CAP2
ty = (MARK_H - block_h) / 2
tx = MARK_W + PAD_GAP
LOGO_W = round(tx + w1 + 2)


def wordmark(color: str) -> str:
    return (
        f'<path transform="translate({tx - lsb(bold, "D", CAP1):.2f} {ty + CAP1:.2f})" d="{d1}" fill="{color}"/>'
        f'<path transform="translate({tx - lsb(semi, "U", CAP2):.2f} {ty + block_h:.2f})" d="{d2}" fill="{color}"/>'
    )


def svg(w, h, body, title="Drop Ceilings Unlimited", extra="", y=0):
    """y/h crop the artwork vertically (the mark's rings only fill y 27-93)."""
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 {y} {w} {h}" width="{w}" height="{h}" role="img" aria-label="{title}">'
        f"<title>{title}</title>{extra}{body}</svg>\n"
    )


variants = {
    "color": (INK, BLUE, RED),          # on white / light backgrounds
    "reversed": (PAPER, BLUE, RED),     # on dark backgrounds
    "mono-black": (INK, INK, INK),      # one-color: stamps, vinyl, fax
    "mono-white": (PAPER, PAPER, PAPER),
}

for name, (ring, inner, star) in variants.items():
    (OUT / f"dcu-mark-{name}.svg").write_text(svg(MARK_W, 70, mark(ring, inner, star), y=25))
    (OUT / f"dcu-logo-{name}.svg").write_text(svg(LOGO_W, 86, mark(ring, inner, star) + wordmark(ring), y=17))

# Square avatar (Google Business Profile, social): mark centered on white.
A = 200
(OUT / "dcu-avatar.svg").write_text(
    svg(A, A, f'<rect width="{A}" height="{A}" fill="{PAPER}"/>' + mark(INK, BLUE, RED, (A - MARK_W) / 2, (A - MARK_H) / 2))
)

# Favicon: follows the browser's light/dark tab color.
fav_style = (
    "<style>.r{stroke:#16202B}@media (prefers-color-scheme:dark){.r{stroke:#FFFFFF}}</style>"
)
fav = mark("currentColor", BLUE, RED).replace('stroke="currentColor"', 'class="r"')
(OUT.parent / "favicon.svg").write_text(
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 25 140 70">{fav_style}{fav}</svg>\n'
)

print(f"logo width {LOGO_W}x{MARK_H}, tracking {tracking:.3f}em")
for p in sorted(OUT.glob("*.svg")):
    print(" ", p.relative_to(OUT.parent.parent))
