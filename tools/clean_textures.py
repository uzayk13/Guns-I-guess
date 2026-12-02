"""Remove trademark text/logos from the CGTrader Glock textures and export web maps.

Owner rule: generic pistol, no trademark logos/text. The source normal map embosses
brand text on slide, frame, magazine and floorplate; we inpaint those rectangles in
every map (low-frequency fill from the surroundings + grain transplanted from a
clean neighbouring patch), then export:
  assets/glock/web/base.jpg    sRGB base colour
  assets/glock/web/normal.jpg  tangent-space normal (OpenGL, +Y)
  assets/glock/web/orm.jpg     R=1 (AO), G=roughness, B=metalness  (three.js layout)
Usage:  python3 tools/clean_textures.py
"""
import os
import numpy as np
from PIL import Image, ImageFilter

ROOT = os.path.join(os.path.dirname(__file__), '..', 'assets', 'glock')
SRC = os.path.join(ROOT, 'Textures')
OUT = os.path.join(ROOT, 'web')

# (x0, y0, x1, y1, donor_dx, donor_dy) in 2048px texture coords
REGIONS = [
    (50, 85, 165, 185, 0, 0),          # floorplate stamp
    (468, 333, 592, 472, 0, 150),      # mag side logo + small text
    (52, 342, 112, 422, 0, 150),       # mag caliber text
    (945, 188, 1034, 242, 0, 62),      # mag spine mirrored logo
    (812, 415, 864, 730, -80, 0),      # mag side brand + model text
    (312, 876, 500, 940, 988, 224),    # frame "made in" text (grain from flat slide panel)
    (224, 948, 266, 1006, 0, 0),       # frame logo
    (250, 1318, 300, 1348, 0, 0),      # grip logo (left)
    (955, 1890, 1004, 1922, 0, 0),     # grip logo (right)
    (776, 1040, 836, 1138, 60, 0),     # frame brand logo
    (120, 1664, 174, 1692, 0, 30),     # frame caliber text
    (1222, 928, 1278, 1390, -42, 0),   # slide brand + model + caliber
    (192, 1958, 262, 2048, 70, 0),     # slide underside logo
]


def inpaint(a, regions):
    a = a.astype(np.float32)
    h, w = a.shape[:2]
    mask = np.ones((h, w), np.float32)
    for x0, y0, x1, y1, *_ in regions:
        mask[y0:y1, x0:x1] = 0
    # normalized convolution (masked blur) at decreasing radii -> smooth fill
    def box1(img, r, axis):
        c = np.cumsum(np.pad(img, [(r + 1, r) if i == axis else (0, 0) for i in range(img.ndim)], mode='edge'), axis=axis)
        hi = np.take(c, range(2 * r + 1, c.shape[axis]), axis=axis)
        lo = np.take(c, range(0, c.shape[axis] - 2 * r - 1), axis=axis)
        return (hi - lo) / (2 * r + 1)

    def blur(img, r):  # 3x box blur ~ gaussian(sigma≈r)
        r = max(1, int(r * 0.9))
        for _ in range(3):
            img = box1(box1(img, r, 0), r, 1)
        return img
    m3 = mask[..., None] if a.ndim == 3 else mask
    low = None
    for r in (60, 30, 14):
        num = blur(a * m3, r)
        den = blur(mask, r)
        den = den[..., None] if a.ndim == 3 else den
        est = num / np.maximum(den, 1e-4)
        low = est if low is None else np.where((den > 0.05), est, low)
    hp = a - blur(a, 4)
    out = a.copy()
    for x0, y0, x1, y1, dx, dy in regions:
        x1, y1 = min(x1, w), min(y1, h)
        fill = low[y0:y1, x0:x1]
        if dx or dy:
            sx0, sy0 = max(0, x0 + dx), max(0, y0 + dy)
            g = hp[sy0:sy0 + (y1 - y0), sx0:sx0 + (x1 - x0)]
            if g.shape == fill.shape:
                fill = fill + g
        else:  # grain from directly above (or below) the region
            sy0 = y0 - (y1 - y0) if y0 - (y1 - y0) >= 0 else y1
            g = hp[sy0:sy0 + (y1 - y0), x0:x1]
            if g.shape == fill.shape:
                fill = fill + g
        # feather the border 3px
        f = np.ones((y1 - y0, x1 - x0), np.float32)
        for i in range(3):
            v = (i + 1) / 4
            f[i, :] = np.minimum(f[i, :], v); f[-1 - i, :] = np.minimum(f[-1 - i, :], v)
            f[:, i] = np.minimum(f[:, i], v); f[:, -1 - i] = np.minimum(f[:, -1 - i], v)
        if a.ndim == 3:
            f = f[..., None]
        out[y0:y1, x0:x1] = out[y0:y1, x0:x1] * (1 - f) + fill * f
    return np.clip(out, 0, 255).astype(np.uint8)


def load(name, mode):
    return np.asarray(Image.open(os.path.join(SRC, 'Glock17_' + name + '.png')).convert(mode))


def main():
    os.makedirs(OUT, exist_ok=True)
    base = inpaint(load('BaseColor', 'RGB'), REGIONS)
    Image.fromarray(base).save(os.path.join(OUT, 'base.jpg'), quality=90)
    nrm = inpaint(load('Normal', 'RGB'), REGIONS)
    Image.fromarray(nrm).save(os.path.join(OUT, 'normal.jpg'), quality=93)
    rough = inpaint(load('Roughness', 'L'), REGIONS)
    metal = inpaint(load('Metalness', 'L'), REGIONS)
    orm = np.stack([np.full_like(rough, 255), rough, metal], -1)
    Image.fromarray(orm).save(os.path.join(OUT, 'orm.jpg'), quality=90)
    for f in sorted(os.listdir(OUT)):
        print(f, os.path.getsize(os.path.join(OUT, f)) // 1024, 'KB')


if __name__ == '__main__':
    main()
