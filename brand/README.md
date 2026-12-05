# Drop Ceilings Unlimited brand files

**Logo: Infinity Rings.** Two tiered ring soffits form an infinity sign ("Unlimited"),
with the six-pointed Chicago star where they meet. Colors come from the Chicago flag.

All final files are in [`public/brand/`](../public/brand/) (also served at
`https://dropceilingsunlimited.com/brand/...`).

| File | Use it for |
|---|---|
| `dcu-logo-color.svg` / `.png` | Default. White or light backgrounds: website, invoices, business cards |
| `dcu-logo-reversed.svg` / `.png` | Dark backgrounds: truck doors, dark shirts, footer |
| `dcu-logo-mono-black.svg` / `.png` | One-color printing: stamps, vinyl cuts, embroidery, faxes |
| `dcu-logo-mono-white.svg` | One-color on dark (white vinyl, screen print) |
| `dcu-mark-*.svg` / `.png` | The rings + star alone, when there's no room for the name |
| `dcu-avatar.svg` / `.png` | Square profile picture: Google Business Profile, Facebook, Yelp |

SVG is the master format. Send SVG (or PDF converted from it) to sign, vinyl and print shops.

## Colors

| Name | Hex | Notes |
|---|---|---|
| Flag Blue | `#41B6E6` | Inner rings, secondary accent |
| Star Red | `#E4002B` | Star, buttons |
| Steel Ink | `#16202B` | Outer rings, text |
| White | `#FFFFFF` | |

## Type

Barlow Condensed (free, SIL Open Font License): ExtraBold for "DROP CEILINGS",
SemiBold with 0.42em letter-spacing for "UNLIMITED". The logo files already have the
text converted to outlines, so the font doesn't need to be installed to use them.

## Rules

- Keep clear space around the logo at least the height of the star.
- Don't stretch, recolor, rotate or add effects (shadows, outlines) to the logo.
- Minimum size: full logo 120px / 1 inch wide; mark alone 24px / 0.25 inch wide.

## Regenerating

`brand/make_logo.py` builds every SVG from one definition. It needs `fonttools` and the
Barlow Condensed ExtraBold + SemiBold TTFs:

```bash
python brand/make_logo.py path/to/barlow-fonts/
```

PNGs were exported from the SVGs with headless Chrome at 3× (logo), 8× (mark) and 800px (avatar).
