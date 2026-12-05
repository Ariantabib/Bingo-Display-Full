"""Cut AI pictures out of their black background and prepare them for the simulator.

    image-kit/originals/<key>.jpg|png   source picture on pure black, or an already transparent PNG that was
                                        edited by hand (used as it is). Kept on this computer only
 -> image-kit/cutout/<key>.png          1024 px master, real transparency
 -> assets/ui/<key>.webp                640 px light version, used by the app
 -> assets/ui/pictures.js               list of the pictures the app loads, and the position of every turning fan

Run:  python image-kit/make_images.py          (needs: pip install pillow numpy scipy)

Because the background is known to be black, every pixel is  seen = alpha * colour.  So the transparency of
edges and of glowing light is calculated instead of guessed, and black fringes are removed from the colours.
"""
import json
import os
import re
import sys

import numpy as np
from PIL import Image
from scipy import ndimage as nd

KIT = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(KIT)
SRC, CUT, WEB = os.path.join(KIT, 'originals'), os.path.join(KIT, 'cutout'), os.path.join(ROOT, 'assets', 'ui')

GLOW = {'home_resume', 'pr_keepwarm', 'chef', 'mode_airfry', 'mode_steam', 'mode_steamfan', 'mode_conv', 'mode_fan', 'mode_pizza', 'mode_grill', 'mode_grillfan', 'mode_spit',
        'mode_bottom', 'mode_top', 'mode_defrost'}     # orange / teal light around the subject stays as soft light
FAN = {'mode_fan': (33, 165, 160), 'mode_pizza': (23, 124, 119), 'mode_grillfan': (33, 148, 147), 'mode_defrost': (24, 132, 131)}
# ^ glowing fan in the image centre: (radius of its hub, radius in which only hub and blades are solid (the rest is
#   light), radius of the part that turns in the app).  It is also saved as two layers: <key>_base and <key>_blades
LIGHT = {'ic_steam'}                                  # glowing subject on black: alpha is simply its brightness
TRIM = {'pr_dough': 95}                               # remove a thin drawn outline around a bright subject
NO_HOLES = {'home_cook', 'ic_temp'}                    # the black window / tube belongs to the subject
PAIR = ('home_lamp_off', 'home_lamp_on')               # transparent PNGs on the same canvas; the first is fitted to the second
BASE_TOP = 748                                         # first row of the bulb's white base, below the glass
DARK = 12                                              # background including JPEG noise (0-255)


def disk(r):
    y, x = np.ogrid[-r:r + 1, -r:r + 1]
    return x * x + y * y <= r * r


def smooth(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def background(dark, key):
    """Black connected to the image border, plus real holes (gear centre, open frames...) but not dark details."""
    lab, _ = nd.label(dark)
    edge = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
    bg = np.isin(lab, edge[edge > 0])
    if key not in NO_HOLES:
        inner, n = nd.label(nd.binary_opening(dark & ~bg, disk(5)))
        if n:
            size = nd.sum_labels(np.ones_like(inner), inner, np.arange(1, n + 1))
            holes = np.isin(inner, 1 + np.where(size > 500)[0])
            bg |= nd.binary_propagation(holes, mask=dark)
    return bg


def cut(path, key):
    img = Image.open(path)
    if img.mode == 'RGBA' and img.getextrema()[3][0] == 0:
        px = np.asarray(img).astype(np.float64) / 255
        return np.dstack([px[..., :3] * px[..., 3:], px[..., 3]])
    c = np.asarray(img.convert('RGB')).astype(np.float64) / 255
    m = c.max(2) * 255
    if key in LIGHT:
        soft = np.stack([nd.gaussian_filter(c[..., i], 0.8) for i in range(3)], 2)
        a = smooth(soft.max(2) * 255, 8, 200) * 0.25 + np.clip((soft.max(2) * 255 - 8) / 140, 0, 1) * 0.75
        a = np.where(background(nd.gaussian_filter(m, 0.7) <= DARK, key), 0, a)
        col = np.clip(c / np.maximum(c.max(2, keepdims=True), 1e-3), 0, 1) * np.clip(c.max(2, keepdims=True) / np.maximum(a[..., None], 1e-3), 0, 1)
        return np.dstack([col * a[..., None], a])
    solid = ~background(nd.gaussian_filter(m, 0.7) <= DARK, key)
    if key in GLOW:
        sat = (c.max(2) - c.min(2)) / np.maximum(c.max(2), 1e-6)
        warm = (c[..., 0] >= c[..., 1]) & (c[..., 1] >= c[..., 2] - 0.02)
        if key.startswith('mode_'):  # dark grey parts with coloured reflections are solid; only pure colour is light
            teal = (c[..., 1] > c[..., 0]) & (c[..., 2] > c[..., 0])
            pure = (warm & (sat > (0.45 if key == 'mode_spit' else 0.5 if 'grill' in key else 0.6))) | (teal & (sat > 0.4))  # amber is paler than orange
            grey = nd.binary_opening(solid & ~pure & (m > 28), disk(2))
            grey |= nd.binary_dilation(grey, disk(4)) & solid & ~pure & (m < 60)  # keep the shaded edges
            lit = grey | (solid & (m >= 236))
            if key in FAN:
                y, x = np.indices(m.shape)
                r = np.hypot(x - (m.shape[1] - 1) / 2, y - (m.shape[0] - 1) / 2)
                lit = np.where(r < FAN[key][1], (teal & (m > 185)) | (r < FAN[key][0]), lit)
            lit = nd.binary_opening(lit, disk(2))
        else:
            lit = nd.binary_opening(solid & ~(warm & (sat > 0.35) & (m < 236)), disk(2))
        # drop neutral specks inside the light; keep only real parts
        lab, n = nd.label(lit)
        size = nd.sum_labels(np.ones_like(lab), lab, np.arange(1, n + 1))
        solid = np.isin(lab, 1 + np.where(size > 600)[0])

    if key in TRIM:
        body = nd.binary_opening(solid & (m > TRIM[key]), disk(5))
        solid &= nd.binary_fill_holes(nd.binary_closing(np.pad(body, 20), disk(7)))[20:-20, 20:-20]

    # Hard edges: compare each edge pixel with the clean colour just inside the subject.
    core = nd.binary_erosion(solid, disk(2))
    weight = nd.gaussian_filter(core.astype(float), 1.2)
    inside = np.stack([nd.gaussian_filter(c[..., i] * core, 1.2) for i in range(3)], 2) / np.maximum(weight, 1e-6)[..., None]
    dist, (iy, ix) = nd.distance_transform_edt(~core, return_indices=True)
    near = inside[iy, ix]
    match = np.clip((c * near).sum(2) / np.maximum((near * near).sum(2), 1e-6), 0, 1)
    alpha = np.where(core, 1.0, np.where(dist <= 5, match * smooth(m, 6, 22), 0.0))
    thin = solid & ~nd.binary_dilation(core, disk(4))  # stems, string, fins: too thin to have a core
    alpha = np.where(thin, np.maximum(alpha, smooth(m, 10, 60)), alpha)
    mix = smooth(alpha, 0.35, 0.85)[..., None]
    colour = mix * np.clip(c / np.maximum(alpha, 0.05)[..., None], 0, 1) + (1 - mix) * near
    colour = np.where(thin[..., None], np.clip(c / np.maximum(alpha, 0.25)[..., None], 0, 1), colour)

    if key in GLOW:  # light: alpha is its brightness, the colour is the pure light colour
        soft = np.stack([nd.gaussian_filter(c[..., i], 1.0) for i in range(3)], 2)
        strong = smooth(m, 90, 180)[..., None]
        light = strong * c + (1 - strong) * soft  # smooth only the faint part, it has JPEG noise
        a = np.clip((light.max(2) * 255 - 7) / 248, 0, 1)
        pure = np.clip(light / np.maximum(light.max(2), 1e-3)[..., None], 0, 1)
        use = a > alpha
        colour = np.where(use[..., None], np.where(a[..., None] > 0.9, c / np.maximum(a, 0.9)[..., None], pure), colour)
        alpha = np.maximum(alpha, a)
    return np.dstack([np.clip(colour, 0, 1) * alpha[..., None], alpha])  # premultiplied


def fan_layers(pm, inner, radius):
    """(picture without the fan, fan with its glow), softly divided.  What stays behind near
    the fan is made equal all around, so no still shadow of the blades' glow remains while they turn."""
    y, x = np.indices(pm.shape[:2])
    r = np.hypot(x - (pm.shape[1] - 1) / 2, y - (pm.shape[0] - 1) / 2)
    part = (1 - smooth(r, radius - 12, radius))[..., None]
    ring = np.maximum(r, 1).astype(int)
    count = np.bincount(ring.ravel())
    even = np.stack([np.interp(r, np.arange(len(count)) + 0.5, np.bincount(ring.ravel(), pm[..., i].ravel()) / np.maximum(count, 1)) for i in range(4)], 2)
    near = (1 - smooth(r, inner - 5, inner))[..., None]
    return (near * even + (1 - near) * pm) * (1 - part), pm * part


def bbox(a, t):
    ys, xs = np.where(a > t)
    return xs.min(), ys.min(), xs.max() + 1, ys.max() + 1


def render(pm, n, scale, cx, cy):
    """Place the picture so that point (cx, cy) is the centre of an n x n image. Resizes premultiplied (no fringes)."""
    half = n / scale / 2
    box = (cx - half, cy - half, cx + half, cy + half)
    pad = int(max(0, -min(box), max(box[2] - pm.shape[1], box[3] - pm.shape[0]))) + 2
    big = np.pad(pm, ((pad, pad), (pad, pad), (0, 0)))
    box = tuple(v + pad for v in box)
    out = np.stack([np.asarray(Image.fromarray(big[..., i].astype(np.float32)).resize((n, n), Image.LANCZOS, box)) for i in range(4)], 2)
    out = np.clip(out, 0, 1)
    a = out[..., 3]
    a = np.where(a < 0.006, 0, a)
    rgb = np.clip(out[..., :3] / np.maximum(a, 1e-4)[..., None], 0, 1)
    rgb[a == 0] = 0
    return Image.fromarray((np.dstack([rgb, a]) * 255 + 0.5).astype(np.uint8))


def framing(pm):
    """Same visual size for every picture (wide ones may be longer), as large as possible, glow never cut off.
    Returns (size of the square to show, centre x, centre y)."""
    x0, y0, x1, y1 = bbox(pm[..., 3], 0.5)
    w, h, cx, cy = x1 - x0, y1 - y0, (x0 + x1) / 2, (y0 + y1) / 2
    side = max(max(w, h) / 0.985, (w * h) ** 0.5 / 0.93)
    gx0, gy0, gx1, gy1 = bbox(pm[..., 3], 0.012)
    side = max(side, 2 * max(cx - gx0, gx1 - cx, cy - gy0, gy1 - cy) + 4)
    return side, cx, cy


def outline(pm, rays, guess, reach):
    """Distance along each ray where the picture's bright rim ends (steepest fall of blue: the rim is white, the
    glow around a lit bulb is yellow), measured between guess - reach and guess + reach."""
    blue = nd.gaussian_filter(pm[..., 2], 0.7)
    out = []
    for (x, y, dx, dy), g, w in zip(rays, guess, reach):
        t = np.arange(g - w, g + w, 0.1)
        fall = np.maximum(-np.gradient(nd.map_coordinates(blue, [y + dy * t, x + dx * t], order=1)), 0)
        near = np.abs(t - t[fall.argmax()]) < 1.5
        out.append((t * fall)[near].sum() / max(fall[near].sum(), 1e-9))
    return np.array(out)


def bulb_rays(pm):
    """Rays that cover the glass: a fan above its widest row, horizontal lines below it (left, then right)."""
    glass = pm[:BASE_TOP, :, 3] > 0.5
    rows = np.where(glass.any(1))[0]
    left, right = glass[rows].argmax(1), glass.shape[1] - 1 - glass[rows, ::-1].argmax(1)
    top, cx = rows[0], (left + right)[np.argmax(right - left)] / 2
    cy = int(rows[np.where(right - left == (right - left).max())[0]].mean())
    fan = np.radians(np.arange(180, 361))
    up = [(cx, cy, np.cos(a), np.sin(a)) for a in fan]
    down = np.arange(cy + 1, BASE_TOP - 2)
    first = np.array([np.where(nd.map_coordinates(pm[..., 3], [y + dy * np.arange(0, 400), x + dx * np.arange(0, 400)], order=1) > 0.5)[0].max()
                      for x, y, dx, dy in up], float)
    half = np.array([(right[y - top] - left[y - top]) / 2 for y in down], float)
    return cx, cy, up, down, first, half


def fit_pair(off, on):
    """Move and bend the unlit bulb so that its outline lies exactly on the lit one.  The base is moved by whole
    pixels (nothing gets blurred); the glass is stretched a little along each ray."""
    a, b = off[BASE_TOP + 4:, :, 3], on[BASE_TOP + 4:, :, 3]
    move = min(((dx, dy) for dx in range(-12, 13) for dy in range(-12, 13)), key=lambda d: np.abs(np.roll(a, d[::-1], (0, 1)) - b).sum())
    base = np.roll(off, move[::-1], (0, 1))

    cx, cy, up, down, r_up, r_down = bulb_rays(off)
    # One smooth curve around the whole glass: up the left side, over the top, down the right side.
    n, d = len(up), len(down)
    rays = [(cx, y, -1, 0) for y in down[::-1]] + up + [(cx, y, 1, 0) for y in down]
    guess = np.r_[r_down[::-1], r_up, r_down]
    reach = np.r_[np.where(down > 620, 22.0, 8.0)[::-1], np.full(n, 8.0), np.where(down > 620, 22.0, 8.0)]
    diff = outline(on, rays, guess, reach) - outline(off, rays, guess, np.full(len(guess), 6.0))
    px = np.r_[0, np.cumsum(np.r_[np.ones(d), np.full(n - 1, np.radians(1) * r_up.mean()), np.ones(d)])]  # distance along it
    even = np.arange(0, px[-1])
    diff = nd.median_filter(np.interp(even, px, diff), 25, mode='nearest')
    diff = nd.gaussian_filter1d(diff, 8, mode='nearest')
    k = 1 + np.interp(px, even, diff) / guess
    k_left, k_up, k_right = k[:d][::-1], k[d:d + n], k[d + n:]

    h, w = off.shape[:2]
    y, x = np.mgrid[:h, :w].astype(float)
    angle = np.degrees(np.arctan2(y - cy, x - cx)) % 360
    k = np.where(y <= cy, np.interp(angle, np.arange(180, 361), k_up),
                 np.where(x < cx, np.interp(y, down, k_left), np.interp(y, down, k_right)))
    sy = np.where(y <= cy, cy + (y - cy) / k, y)
    sx = cx + (x - cx) / k
    glass = np.stack([nd.map_coordinates(off[..., i], [np.minimum(sy, BASE_TOP - 1), sx], order=3, prefilter=True) for i in range(4)], 2)
    out = np.where((y < BASE_TOP + move[1])[..., None], np.clip(glass, 0, 1), base)
    out[..., :3] = np.minimum(out[..., :3], out[..., 3:])
    print('lamp: base moved by', move, 'px, glass outline changed by up to %.1f px' % np.abs((np.r_[k_left, k_right] - 1) * np.r_[r_down, r_down]).max())
    return out


def existing():
    """The list as it is now: pictures that have no original here (taken from the rotary kit, the home photos of
    make_home.py) must stay in it."""
    path = os.path.join(WEB, 'pictures.js')
    if not os.path.exists(path):
        return {}, {}
    text = open(path, encoding='utf-8').read()
    pics = re.search(r'\.pictures = (\{.*?\});', text, re.S)
    fans = re.search(r'\.fans = (\{.*?\});', text, re.S)
    return (json.loads(pics.group(1)) if pics else {}), (json.loads(fans.group(1)) if fans else {})


def main():
    for d in (CUT, WEB):
        os.makedirs(d, exist_ok=True)
    src = {os.path.splitext(f)[0]: os.path.join(SRC, f) for f in sorted(os.listdir(SRC)) if f.lower().endswith(('.jpg', '.jpeg', '.png', '.webp'))}
    cuts = {k: cut(p, k) for k, p in src.items()}
    frames = {k: framing(pm) for k, pm in cuts.items()}

    if all(k in cuts for k in PAIR):
        cuts[PAIR[0]] = fit_pair(*(cuts[k] for k in PAIR))
        x0, y0, x1, y1 = bbox(np.maximum(cuts[PAIR[0]][..., 3], cuts[PAIR[1]][..., 3]), 0.012)
        for k in PAIR:  # one shared frame
            frames[k] = (max(x1 - x0, y1 - y0) / 0.985, (x0 + x1) / 2, (y0 + y1) / 2)

    pictures, fans = existing()
    for k in cuts:
        fans.pop(k, None)
    for k, pm in cuts.items():
        side, cx, cy = frames[k]
        render(pm, 1024, 1024 / side, cx, cy).save(os.path.join(CUT, k + '.png'), optimize=True)
        web = os.path.join(WEB, k + '.webp')
        render(pm, 640, 640 / side, cx, cy).save(web, quality=86, alpha_quality=95, method=6)
        pictures[k] = 'assets/ui/%s.webp' % k
        print('%-16s %4d KB webp   %5d KB png' % (k, os.path.getsize(web) // 1024, os.path.getsize(os.path.join(CUT, k + '.png')) // 1024))
        if k in FAN:
            base, blades = fan_layers(pm, *FAN[k][1:])
            mid, size = pm.shape[0] / 2, 2 * FAN[k][2] + 4
            for name, layer, args in (('base', base, (side, cx, cy)), ('blades', blades, (size, mid, mid))):
                for n, path, opt in ((1024, os.path.join(CUT, '%s_%s.png' % (k, name)), {'optimize': True}),
                                     (640, os.path.join(WEB, '%s_%s.webp' % (k, name)), {'quality': 86, 'alpha_quality': 95, 'method': 6})):
                    n = round(n * args[0] / side)
                    render(layer, n, n / args[0], *args[1:]).save(path, **opt)
            at = lambda v, c: round(100 * ((v - c) / side + 0.5), 3)
            fans[k] = {'base': 'assets/ui/%s_base.webp' % k, 'blades': 'assets/ui/%s_blades.webp' % k,
                       'x': at(mid, cx), 'y': at(mid, cy), 'size': round(100 * size / side, 3)}
    with open(os.path.join(WEB, 'pictures.js'), 'w', encoding='utf-8', newline='\n') as f:
        f.write('/* home_* = the Bingo main-menu photos (4:3, made by image-kit/make_home.py). The rest is made by image-kit/make_images.py: transparent pictures that replace the demo icons (dark theme). */\n'
                '(window.App = window.App || {}).pictures = ' + json.dumps(pictures, indent=2) + ';\n'
                '/* Pictures with a turning fan: two layers; centre (x, y) and size of the fan in % of the picture. */\n'
                'window.App.fans = ' + json.dumps(fans, indent=2) + ';\n')
    print(len(pictures), 'pictures,', sum(os.path.getsize(os.path.join(ROOT, v)) for v in pictures.values() if os.path.exists(os.path.join(ROOT, v))) // 1024, 'KB webp in total')


if __name__ == '__main__':
    sys.exit(main())
