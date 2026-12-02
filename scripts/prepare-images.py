#!/usr/bin/env python3
"""Generate ARDEM's responsive image set from the product photographs.

Usage: python3 scripts/prepare-images.py

Reads assets/source/products/<CODE>.jpg (one styled photograph per piece, from
the ARDEM product Drive) and writes AVIF + WebP sizes to public/images, plus
the chapter crops, og.jpg and the grain tile. It also writes
src/content/media-sizes.json, which the site reads for each image's size,
available widths and loading colour.

To add a piece: put its photograph in assets/source/products/ named by its
model code, add it to src/content/catalogue.ts, and run this script.
Crops are fractions of the source, so a same-framing replacement keeps working.
"""
from pathlib import Path
import json
import random
from PIL import Image, ImageStat

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets" / "source" / "products"
OUT = ROOT / "public" / "images"
SIZES = ROOT / "src" / "content" / "media-sizes.json"

AVIF_Q, WEBP_Q = 58, 80

# Chapter crops: key -> (source code, centre x, centre y, width, height) in fractions
CROPS = {
    # Chapter II: the loupe tour frames the crossover halo solitaire a little closer
    "es004005-stage": ("ES004005", 0.50, 0.53, 0.84, 0.50),
    # Chapter III: square frame and two close-ups of the oval emerald
    "es004006-stage": ("ES004006", 0.50, 0.555, 0.84, 0.63),
    "es004006-stone": ("ES004006", 0.48, 0.55, 0.26, 0.195),
    "es004006-side": ("ES004006", 0.37, 0.60, 0.22, 0.165),
}


def widths_for(w: int):
    """Responsive widths, never upscaled; always includes the native width."""
    steps = [480, 800] if w < 1300 else [768, 1152]
    return [s for s in steps if s < w - 40] + [w]


def save_set(im: Image.Image, key: str, widths):
    for w in widths:
        h = round(im.height * w / im.width)
        r = im if w == im.width else im.resize((w, h), Image.LANCZOS)
        r.save(OUT / f"{key}-{w}.avif", quality=AVIF_Q, speed=4)
        r.save(OUT / f"{key}-{w}.webp", quality=WEBP_Q, method=6)


def crop_frac(im, cx, cy, fw, fh):
    W, H = im.size
    w, h = round(fw * W), round(fh * H)
    x = min(max(round(cx * W - w / 2), 0), W - w)
    y = min(max(round(cy * H - h / 2), 0), H - h)
    return im.crop((x, y, x + w, y + h))


def tone(im: Image.Image) -> str:
    r, g, b = (int(v) for v in ImageStat.Stat(im.resize((32, 32))).mean[:3])
    return f"#{r:02x}{g:02x}{b:02x}"


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for old in OUT.glob("*"):
        if old.suffix in (".avif", ".webp"):
            old.unlink()
    sizes = {}
    sources = {p.stem: Image.open(p).convert("RGB") for p in sorted(SRC.glob("*.jpg"))}

    for code, im in sources.items():
        key = code.lower()
        ws = widths_for(im.width)
        save_set(im, key, ws)
        sizes[key] = {"width": im.width, "height": im.height, "widths": ws, "tone": tone(im)}

    for key, (code, cx, cy, fw, fh) in CROPS.items():
        im = crop_frac(sources[code], cx, cy, fw, fh)
        ws = widths_for(im.width) if im.width > 600 else [im.width]
        save_set(im, key, ws)
        sizes[key] = {"width": im.width, "height": im.height, "widths": ws, "tone": tone(im)}

    SIZES.write_text(json.dumps(sizes, indent=2) + "\n")

    # Social preview: the ARDEM-engraved V ring
    hero = sources["GR003002"]
    W, H = hero.size
    ch = round(W * 630 / 1200)
    y = min(max(round(0.56 * H - ch / 2), 0), H - ch)
    hero.crop((0, y, W, y + ch)).resize((1200, 630), Image.LANCZOS).save(ROOT / "public" / "og.jpg", quality=86, optimize=True)

    # Film grain tile: grey + alpha, sparse light and dark specks
    rnd = random.Random(7)
    g = Image.new("LA", (256, 256))
    px = g.load()
    for yy in range(256):
        for xx in range(256):
            if rnd.random() < 0.5:
                px[xx, yy] = (255 if rnd.random() < 0.55 else 0, int(rnd.random() * 46))
    g.save(OUT / "grain.png", optimize=True)

    print(f"{len(sizes)} images →", {k: v["widths"] for k, v in sizes.items()})


if __name__ == "__main__":
    main()
