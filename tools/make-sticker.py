#!/usr/bin/env python3
"""Turn a transparent-background cutout into a die-cut "sticker" for the site.

Adds a cream border that follows the shape, a thin brown outline (matching the
Cozy UI Pack outline colour) and a soft drop shadow, then trims and exports a
web-sized WebP to public/art/.

Usage:
    python tools/make-sticker.py INPUT.png NAME [--width 1200] [--keep-all]

    NAME          output file name without extension (-> public/art/NAME.webp)
    --width       resize the cropped cutout to this width before adding the border
    --keep-all    keep every separate piece (default keeps only the largest
                  piece, which removes stray specks and half-cut objects)

Setup (once):
    python3 -m venv .venv && .venv/bin/pip install pillow numpy scipy
"""
import argparse
import os

import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as ndi

CREAM = (255, 254, 235, 255)
OUTLINE = (151, 81, 62, 255)
SHADOW = (61, 38, 32, 255)
OUT_DIR = os.path.join(os.path.dirname(__file__), '..', 'public', 'art')


def make_sticker(src: Image.Image, width: int, keep_all: bool,
                 border: int = 16, outline: int = 4) -> Image.Image:
    src = src.convert('RGBA')
    bbox = Image.fromarray((np.array(src)[..., 3] > 40).astype(np.uint8) * 255).getbbox()
    if not bbox:
        raise SystemExit('Image has no opaque pixels: is the background really transparent?')
    im = src.crop(bbox)
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)

    pad = border + outline + 40
    canvas = Image.new('RGBA', (im.width + 2 * pad, im.height + 2 * pad), (0, 0, 0, 0))
    canvas.paste(im, (pad, pad))
    arr = np.array(canvas)
    solid = arr[..., 3] > 40

    if not keep_all:
        lab, n = ndi.label(ndi.binary_closing(solid, iterations=6))
        if n > 1:
            sizes = ndi.sum(np.ones_like(lab), lab, range(1, n + 1))
            solid &= lab == 1 + int(np.argmax(sizes))
    arr[..., 3] = np.where(solid, arr[..., 3], 0)
    canvas = Image.fromarray(arr)

    dist = ndi.distance_transform_edt(~ndi.binary_fill_holes(solid))

    def ring(r: int) -> Image.Image:
        m = (np.clip(r - dist + 0.5, 0, 1) * 255).astype(np.uint8)
        return Image.fromarray(m).filter(ImageFilter.GaussianBlur(0.8))

    outer, inner = ring(border + outline), ring(border)
    size = canvas.size
    out = Image.new('RGBA', size, (0, 0, 0, 0))

    shadow = Image.new('RGBA', size, SHADOW)
    shadow.putalpha(outer.point(lambda v: int(v * 0.35)))
    out.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(10)), (6, 12))
    for colour, mask in ((OUTLINE, outer), (CREAM, inner)):
        layer = Image.new('RGBA', size, colour)
        layer.putalpha(mask)
        out.alpha_composite(layer)
    out.alpha_composite(canvas)
    return out.crop(out.getbbox())


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('input')
    ap.add_argument('name')
    ap.add_argument('--width', type=int, default=1200)
    ap.add_argument('--keep-all', action='store_true')
    args = ap.parse_args()

    sticker = make_sticker(Image.open(args.input), args.width, args.keep_all)
    os.makedirs(OUT_DIR, exist_ok=True)
    path = os.path.normpath(os.path.join(OUT_DIR, args.name + '.webp'))
    sticker.save(path, 'WEBP', quality=82, method=6)
    print(f'{path}  {sticker.size[0]}x{sticker.size[1]}  {os.path.getsize(path) // 1024} KB')


if __name__ == '__main__':
    main()
