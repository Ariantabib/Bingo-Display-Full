"""Make the light WebP versions of the Bingo main-menu photos (they are full pictures, not cut out).

    image-kit/originals/home/<photo>.jpg|png   original photo (kept on this computer only)
 -> assets/home/<key>.webp                     960 x 720 (4:3) card photo, 1200 x 900 background, 600 px logo

Run:  python image-kit/make_home.py          (needs: pip install pillow)

To replace a card photo, put the new picture in originals/home with the file name listed in HOME below
(or change the name there), run this tool and refresh the page. The size is fitted automatically:
the photo is scaled to fill 4:3 and the overflow is cut equally from both sides.
"""
import os
import sys

from PIL import Image

KIT = os.path.dirname(os.path.abspath(__file__))
SRC, OUT = os.path.join(KIT, 'originals', 'home'), os.path.join(os.path.dirname(KIT), 'assets', 'home')

#  key in the app   source file in originals/home              output file         size
HOME = [
    ('home_recipe', 'Recipe Bingo Display.jpg', 'recipe.webp', (960, 720)),
    ('home_airfryer', 'Air Fryer Bingo Display.jpg', 'airfryer.webp', (960, 720)),
    ('home_steam', 'Steam Cooking Bingo Display.jpg', 'steam.webp', (960, 720)),
    ('home_defrost', 'Defrost Bingo Display.jpg', 'defrost.webp', (960, 720)),
    ('home_multistep', 'Multi Step Cooking.jpg', 'multistep.webp', (960, 720)),
    ('home_favorite', 'Favorite Preset.jpg', 'favorite.webp', (960, 720)),
    ('home_manual', 'Manual Cooking Bingo Display.jpg', 'manual.webp', (960, 720)),
    ('home_bg', 'BackGround.png', 'bg.webp', (1200, 900)),
]
LOGO = ('Mixplus Logo.png', os.path.join(os.path.dirname(KIT), 'assets', 'brand-logo.webp'), 600)


def cover(im, size):
    w, h = size
    k = max(w / im.width, h / im.height)
    im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    x, y = (im.width - w) // 2, (im.height - h) // 2
    return im.crop((x, y, x + w, y + h))


def main():
    os.makedirs(OUT, exist_ok=True)
    for key, src, out, size in HOME:
        path = os.path.join(SRC, src)
        if not os.path.exists(path):
            print('missing   ', src)
            continue
        dst = os.path.join(OUT, out)
        cover(Image.open(path).convert('RGB'), size).save(dst, quality=84, method=6)
        print('%-15s %4d KB' % (key, os.path.getsize(dst) // 1024))
    src, dst, width = LOGO
    if os.path.exists(os.path.join(SRC, src)):
        im = Image.open(os.path.join(SRC, src)).convert('RGBA')
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
        im.save(dst, quality=90, alpha_quality=95, method=6)
        print('%-15s %4d KB' % ('logo', os.path.getsize(dst) // 1024))


if __name__ == '__main__':
    sys.exit(main())
