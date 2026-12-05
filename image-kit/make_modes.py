"""Build every cooking-mode icon from one set of parts, so all modes share exactly the same frame, element sizes
and positions (the AI pictures each have slightly different proportions).

    image-kit/parts/mode_*.png          transparent mode pictures the parts are cut from (rotary set)
    image-kit/originals/modes/*.jpg     the new AI pictures: the steam wisps are cut from mode_steamfan.jpg
 -> image-kit/cutout/mode_<id>.png      1024 px master (+ _base / _blades for modes whose fan turns)
 -> assets/ui/mode_<id>.webp           640 px, and the entries in assets/ui/pictures.js

Run:  python image-kit/make_modes.py          (needs: pip install pillow numpy scipy)
"""
import json
import os
import re
import sys

import numpy as np
from PIL import Image
from scipy import ndimage as nd

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make_images import fan_layers, render, smooth  # noqa: E402

KIT = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(KIT)
PARTS, CUT, WEB = os.path.join(KIT, 'parts'), os.path.join(KIT, 'cutout'), os.path.join(ROOT, 'assets', 'ui')
N = 1024

# Layout of every icon (pixels of the 1024 canvas). The frame of the parts spans 36..987.
TOP_Y, BOTTOM_Y = 226, 814       # centre lines of the top and bottom elements
ELEMENT_W = 560                  # width of the top / bottom zigzag tubes
GRILL_W = 590                    # width of the double grill
RING_D = 300                     # outer diameter of the ring element (without glow)
STEAM_Y, STEAM_H = 728, 104      # centre and height of the three steam wisps
FAN_R = 112                      # radius of the turning part (blades and hub)


def load(name):
    a = np.asarray(Image.open(os.path.join(PARTS, name + '.png')).convert('RGBA')).astype(np.float64) / 255
    return np.dstack([a[..., :3] * a[..., 3:], a[..., 3]])  # premultiplied


def bands(pm):
    """Split a mode picture into frame / top / centre / bottom: every pixel goes to the nearest solid part."""
    solid = pm[..., 3] > 0.3
    lab, n = nd.label(solid)
    _, (iy, ix) = nd.distance_transform_edt(lab == 0, return_indices=True)
    near = lab[iy, ix]
    frame_ids = set(np.unique(np.concatenate([lab[40], lab[-41], lab[:, 40], lab[:, -41]]))) - {0}
    out = {k: np.zeros(n + 1, bool) for k in ('frame', 'top', 'centre', 'bottom')}
    ys = nd.center_of_mass(solid, lab, np.arange(1, n + 1))
    for i, (cy, _) in enumerate(ys, 1):
        k = 'frame' if i in frame_ids else 'top' if cy < 0.37 * N else 'bottom' if cy > 0.63 * N else 'centre'
        out[k][i] = True
    return {k: pm * v[near][..., None] for k, v in out.items()}


def box(pm, t=0.3):
    ys, xs = np.where(pm[..., 3] > t)
    return xs.min(), ys.min(), xs.max() + 1, ys.max() + 1


def place(part, scale, src, dst):
    """Scale the part around point src and move that point to dst."""
    m = np.array([1 / scale, 1 / scale])
    off = np.array(src[::-1]) - m * np.array(dst[::-1])
    out = np.stack([nd.affine_transform(part[..., i], m, offset=off, order=3, mode='constant') for i in range(4)], 2)
    out = np.clip(out, 0, 1)
    out[..., :3] = np.minimum(out[..., :3], out[..., 3:])
    return out


def element(pm, width, y):
    x0, y0, x1, y1 = box(pm)
    return place(pm, width / (x1 - x0), ((x0 + x1) / 2, (y0 + y1) / 2), (N / 2, y))


def centre(pm):
    """Ring (and fan) scaled so the ring's outer diameter is RING_D, centred on the canvas."""
    x0, y0, x1, y1 = box(pm, 0.5)
    return place(pm, RING_D / max(x1 - x0, y1 - y0), ((x0 + x1) / 2, (y0 + y1) / 2), (N / 2, N / 2))


def wisps():
    """The three ice-blue steam wisps of the new combi-steam picture (they stand on black there)."""
    c = np.asarray(Image.open(os.path.join(KIT, 'originals', 'modes', 'mode_steamfan.jpg')).convert('RGB')).astype(np.float64) / 255
    blue = smooth((c[..., 2] - c[..., 0]) * 255, 10, 24)
    y, x = np.indices(c.shape[:2])
    area = (y > 655) & (y < 812) & (x > 330) & (x < 700)
    a = np.clip(c.max(2), 0, 1) * blue * area
    core = nd.binary_opening(a > 0.55, np.ones((5, 5)))
    lab, n = nd.label(core)
    keep = np.isin(lab, 1 + np.argsort(nd.sum_labels(core, lab, np.arange(1, n + 1)))[-3:])
    reach = nd.binary_dilation(keep, iterations=26)
    a = a * reach
    a = np.where(nd.binary_dilation(keep, iterations=2), np.maximum(a, keep * 0.98), a)
    col = np.clip(c / np.maximum(c.max(2, keepdims=True), 1e-3), 0, 1)
    pm = np.dstack([col * a[..., None], a])
    x0, y0, x1, y1 = box(pm, 0.5)
    return place(pm, STEAM_H / (y1 - y0), ((x0 + x1) / 2, (y0 + y1) / 2), (N / 2, STEAM_Y))


def over(*layers):
    out = np.zeros((N, N, 4))
    for l in layers:
        out = l + out * (1 - l[..., 3:])
    return out


def main():
    src = {k: bands(load('mode_' + k)) for k in ('conv', 'fan', 'pizza', 'grill', 'grillfan', 'top', 'bottom', 'defrost')}
    frame = src['defrost']['frame']  # nothing lit near its edge: no orange reflection
    top_off, top_on = element(src['bottom']['top'], ELEMENT_W, TOP_Y), element(src['top']['top'], ELEMENT_W, TOP_Y)
    bot_off, bot_on = element(src['top']['bottom'], ELEMENT_W, BOTTOM_Y), element(src['bottom']['bottom'], ELEMENT_W, BOTTOM_Y)
    grill = element(src['grill']['top'], GRILL_W, TOP_Y)
    c_off, c_ringfan, c_fan, c_defrost = centre(src['top']['centre']), centre(src['fan']['centre']), centre(src['grillfan']['centre']), centre(src['defrost']['centre'])
    steam = wisps()

    modes = {  # top, centre, bottom, extra; True when the fan turns
        'conv': (top_on, c_off, bot_on, None, False),
        'fan': (top_off, c_ringfan, bot_off, None, True),
        'airfry': (top_on, c_ringfan, bot_off, None, True),
        'pizza': (top_off, c_ringfan, bot_on, None, True),
        'grill': (grill, c_off, bot_off, None, False),
        'grillfan': (grill, c_fan, bot_off, None, True),
        'steamfan': (top_off, c_ringfan, bot_off, steam, True),
        'steam': (top_off, c_off, bot_off, steam, False),
        'bottom': (top_off, c_off, bot_on, None, False),
        'top': (top_on, c_off, bot_off, None, False),
        'defrost': (top_off, c_defrost, bot_off, None, True),
    }
    path = os.path.join(WEB, 'pictures.js')
    text = open(path, encoding='utf-8').read()
    pics = json.loads(re.search(r'\.pictures = (\{.*?\});', text, re.S).group(1))
    fans = json.loads(re.search(r'\.fans = (\{.*?\});', text, re.S).group(1))
    webopt = {'quality': 88, 'alpha_quality': 95, 'method': 6}
    for k, (t, c, b, extra, turns) in modes.items():
        key = 'mode_' + k
        pm = over(frame, t, b, c, *([extra] if extra is not None else []))
        render(pm, N, 1, N / 2, N / 2).save(os.path.join(CUT, key + '.png'), optimize=True)
        render(pm, 640, 640 / N, N / 2, N / 2).save(os.path.join(WEB, key + '.webp'), **webopt)
        pics[key] = 'assets/ui/%s.webp' % key
        fans.pop(key, None)
        for old in ('_base', '_blades'):
            for f in (os.path.join(CUT, key + old + '.png'), os.path.join(WEB, key + old + '.webp')):
                if os.path.exists(f):
                    os.remove(f)
        if turns:
            base, blades = fan_layers(pm, FAN_R + 6, FAN_R)
            size = 2 * FAN_R + 4
            for name, layer, side in (('base', base, N), ('blades', blades, size)):
                render(layer, side, 1, N / 2, N / 2).save(os.path.join(CUT, '%s_%s.png' % (key, name)), optimize=True)
                n = round(640 * side / N)
                render(layer, n, n / side, N / 2, N / 2).save(os.path.join(WEB, '%s_%s.webp' % (key, name)), **webopt)
            fans[key] = {'base': 'assets/ui/%s_base.webp' % key, 'blades': 'assets/ui/%s_blades.webp' % key,
                         'x': 50.0, 'y': 50.0, 'size': round(100 * size / N, 3)}
        print(key, 'turning fan' if turns else '')
    head = text[:text.index('(window.App')]
    with open(path, 'w', encoding='utf-8', newline='\n') as f:
        f.write(head + '(window.App = window.App || {}).pictures = ' + json.dumps(dict(sorted(pics.items())), indent=2) + ';\n'
                '/* Pictures with a turning fan: two layers; centre (x, y) and size of the fan in % of the picture. */\n'
                'window.App.fans = ' + json.dumps(dict(sorted(fans.items())), indent=2) + ';\n')


if __name__ == '__main__':
    sys.exit(main())
