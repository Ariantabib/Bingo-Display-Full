# پرامت‌های ساخت تصاویر MIX+ Bingo

> **وضعیت (۱۴ آذر):** عکس کارت «دستور پخت» و ۲۲ غذا ساخته و نهایی شدند. فقط **ماکارونی فری** (`rec_pasta`) و **کیش** (`rec_quiche`) مانده‌اند.

**۳۴ تصویر قبلی همه ساخته و نهایی شده‌اند.** پرامت‌هایشان برای مرجع در پایین همین فایل (بخش [تصاویر ساخته‌شده](#done)) جمع شده‌اند.

حالا منوی دستور پخت ۳۲ غذا در ۶ دسته دارد. برای **۲۵ تصویر تازه** پرامت کامل اینجاست: عکس اصلی کارت «دستور پخت» در منوی اصلی (بدون نوشته‌ی MIX+ Recipe) و عکس ۲۴ غذای جدید. هر پرامت همه‌چیز را در خودش دارد و سبکش دقیقاً همان سبک عکس‌های فعلی دستور پخت است (همان زاویه، نور و پس‌زمینه‌ی مشکی).

> **فعلاً** هر جا عکس غذای جدید هنوز ساخته نشده، شبیه‌ساز به‌جایش عکس مشابهی نشان می‌دهد (ستون «الان به‌جایش»). همین‌که عکس جدید را در `image-kit/new` بگذارید، جایگزین می‌شود.

## روش کار
1. پرامت هر تصویر را از داخل کادرش کپی کنید و در **Nano Banana** (Gemini) بچسبانید. پرامت‌ها انگلیسی‌اند، چون مدل‌های عکس انگلیسی را دقیق‌تر می‌فهمند.
2. برای یکدست ماندن سبک، یکی از عکس‌های فعلی دستور پخت (مثلاً `image-kit/cutout/rec_lasagna.png` یا `rec_cake.png`) را به‌عنوان مرجع ضمیمه کنید (اختیاری). برای عکس کارت منوی اصلی، عکس فعلی `assets/home/recipe.webp` را ضمیمه کنید.
3. عکس غذاها را **مربع (1:1)** و حداقل 1024×1024 بسازید؛ عکس کارت منوی اصلی **۴:۳** است. اگر ابزار گفت پرامت طولانی است، اول بخش `QUALITY` را حذف کنید.
4. عکس را **دقیقاً با همان نامی** که بالای هر پرامت نوشته شده در پوشه‌ی **`image-kit/new`** ذخیره کنید (مثلاً `rec_tahchin.png`). پسوند باید `.png` یا `.jpg` با حروف کوچک باشد.
5. شبیه‌ساز را **روی کامپیوتر خودتان** با `F5` تازه کنید. عکس جدید خودکار جای قبلی می‌نشیند.
6. برای سایت آنلاین، عکس باید نهایی شود (بخش [نهایی کردن عکس‌ها](#final)).

ساده‌ترین راه: همه‌ی عکس‌ها را (حتی با هر نامی) در `image-kit/new` بگذارید و به Claude بگویید «عکس‌ها رو نهایی کن و پوش کن».

## پوشه‌ها
| پوشه | محتوا |
|---|---|
| `new` | **عکس‌های جدید را اینجا بگذارید** (پیش‌نمایش روی کامپیوتر خودتان) |
| `originals` | عکس اصلیِ عکس‌های نهایی‌شده (فقط روی کامپیوتر شما، در GitHub نیست) |
| `originals/home` | عکس‌های اصلی منوی اصلی بینگو و لوگو |
| `cutout` | PNG نهایی با پس‌زمینه‌ی شفاف، 1024×1024 |
| `../assets/ui` | نسخه‌ی سبک WebP که برنامه و سایت نشان می‌دهند |
| `../assets/home` | عکس‌های منوی اصلی (4:3) |

<a id="final"></a>

## نهایی کردن عکس‌ها
ابزار `make_images.py` پس‌زمینه‌ی مشکی را شفاف می‌کند، نور و هاله‌ها را نیمه‌شفاف نگه می‌دارد، اندازه‌ی همه را یکدست می‌کند و PNG و WebP می‌سازد:
1. عکس را با نام درست (مثلاً `rec_tahchin.jpg`) از `new` به `originals` منتقل کنید.
2. در پوشه‌ی پروژه این دستور را اجرا کنید:

```powershell
python image-kit/make_images.py
```

3. برای عوض کردن عکس‌های **منوی اصلی**، عکس جدید را با همان نام قبلی در `originals/home` بگذارید و این را اجرا کنید (اندازه خودکار 4:3 می‌شود):

```powershell
python image-kit/make_home.py
```

4. شماره‌ی `?v=` را در `index.html` عوض کنید، بعد کامیت و پوش کنید.

## نکته‌ها
- **نام فایل:** ویندوز معمولاً پسوند را پنهان می‌کند. اگر پسوند را نمی‌بینید، موقع تغییر نام فقط بنویسید `rec_tahchin`، وگرنه نام فایل `rec_tahchin.png.png` می‌شود. اگر پسوند `.jpeg` شد، آن را به `.jpg` تغییر دهید.
- **پس‌زمینه:** باید مشکی خالص باشد، چون ابزار نهایی‌سازی مشکی را شفاف می‌کند. خاکستریِ واضح را با [پرامت‌های اصلاح](#fix) درست کنید.
- **اولویت:** اگر قبلاً عکسی را از تب «تصاویر» گذاشته‌اید، همان نشان داده می‌شود. برای دیدن عکس پوشه‌ی `new`، در آن تب «بازگشت به دمو» را بزنید.
- **نمایشگر بینگو:** صفحه‌ی 9×6 سانتی TFT تمام‌رنگی و لمسی است و تصاویر روی کارت‌های تیره نشان داده می‌شوند؛ پس‌زمینه‌ی مشکی بعد از نهایی شدن کاملاً شفاف می‌شود.


## فهرست

**کارت منوی اصلی:** [دستور پخت (4:3)](#p-home-recipe)

**نان:** [نان بربری](#p-rec-barbari) · [باگت](#p-rec-baguette) · [کروسان](#p-rec-croissant) · [فوکاچا](#p-rec-focaccia)

**کیک و شیرینی:** [چیزکیک](#p-rec-cheesecake) · [مافین](#p-rec-muffin) · [براونی](#p-rec-brownie) · [کیک یزدی](#p-rec-yazdi) · [پای سیب](#p-rec-applepie)

**گوشت و مرغ:** [ران مرغ زعفرانی](#p-rec-drumsticks) · [کباب تابه‌ای](#p-rec-kabab) · [ماهیچه](#p-rec-shank) · [رست‌بیف](#p-rec-roastbeef) · [کوفته‌قلقلی](#p-rec-meatballs) · [بوقلمون](#p-rec-turkey)

**ماهی و میگو:** [سالمون](#p-rec-salmon) · [میگو سیر و کره](#p-rec-shrimp)

**پیتزا و پاستا:** [ماکارونی فری](#p-rec-pasta) · [کیش](#p-rec-quiche)

**سبزیجات و ایرانی:** [سیب‌زمینی تنوری](#p-rec-potato) · [ته‌چین](#p-rec-tahchin) · [کوکو سبزی](#p-rec-kuku) · [گراتن سیب‌زمینی](#p-rec-gratin) · [دلمه فلفل](#p-rec-peppers)

---

<a id="p-home-recipe"></a>

## ۱. کارت «دستور پخت» در منوی اصلی

- **نام فایل:** `home_recipe.png` (یا `home_recipe.jpg`) در `image-kit/new`، مثل بقیه. برای نهایی شدن به Claude بگویید (عکس با نام `Recipe Bingo Display.jpg` در `originals/home` جایگزین و با `make_home.py` به ۴:۳ تبدیل می‌شود).
- **محل نمایش:** کارت بزرگ وسط منوی اصلی (۳۴۴ × ۲۵۸ پیکسل)
- **عوض می‌شود:** عکس فعلی که نوشته‌ی «MIX+ Recipe» دارد

```text
Create one ultra-realistic, cinematic 4:3 hero photograph for the "Recipes" card of the main menu of a luxury built-in oven's touch display.

If a reference image is attached (the current recipe card), keep its mood, colours, camera and composition, but remove the glowing scroll with the text completely and use the centre piece described below instead.

SCENE:
A dark, elegant studio scene in deep navy-black (#05080D to #0B1220), like the other cards of the same menu: a glossy black surface in the lower third with soft mirror reflections, and a few faint bokeh specks of cold blue light high in the background.

SUBJECT:
- In the front, a gentle arc of six small transparent glass baking trays with thin glowing ice-blue edges (#9FE7FF), each holding one freshly cooked dish: a golden loaf of bread, a roast chicken, a pizza, a salmon fillet with vegetables, golden croissants and colourful roasted vegetables. The food is ultra-realistic, golden and appetising.
- Above the trays, in the centre, a floating, glowing line icon drawn with light: an open recipe book with a chef's hat rising from its pages, made of smooth ice-blue neon strokes with a soft cyan glow (#00FFE9), like a hologram. It contains no letters, no writing and no symbols on its pages, only a few clean horizontal light lines that suggest text.
- Thin, soft wisps of white steam rise from the hot dishes.

LIGHT:
Cool cyan and ice-blue rim light from behind, warm soft light on the food so it looks golden and delicious, strong contrast, very clean.

COMPOSITION:
4:3 landscape. The glowing book icon sits in the upper middle; the arc of trays fills the lower-middle two thirds of the width; generous dark space on the left and right so the card reads well when small. Everything sharp.

AVOID:
Any text, letters, words, numbers, logos, brand names, "MIX+", "Recipe" or any writing anywhere; scrolls or paper; hands or people; clutter; cartoon or illustration style; washed-out or grey blacks; blur, noise, watermark.

FORMAT:
4:3 landscape (for example 1600 x 1200 px), opaque.
```

<a id="p-rec-barbari"></a>

## ۲. نان بربری

- **نام فایل:** `rec_barbari.png` (یا `rec_barbari.jpg`)
- **دسته:** نان
- **محل نمایش:** شبکه‌ی دستور پخت (۱۱۲ پیکسل)، تنظیم پخت (۱۹۶)، حین پخت (۸۴)
- **الان به‌جایش:** `rec_bread`

```text
Create one ultra-realistic studio food photograph: a Persian barbari flatbread.

If a reference image is attached, use it only for the style, the camera angle, the light and the size in the frame (it is another picture of the same series); draw the dish described below.

SUBJECT:
One long oval barbari flatbread, about three times longer than it is wide, lying diagonally from lower left to upper right.
- Deep golden-brown glazed top with 6 parallel lengthwise grooves pressed into it, the ridges between them slightly darker and crisp.
- Evenly sprinkled with white and black sesame seeds; the cut-free ends are rounded and puffed.
Colours: deep gold and caramel brown with tiny cream and black seed dots.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of the recipe menu look like one photo series by the same photographer (same angle, same light, same black background, same size in the frame).

CAMERA:
Three-quarter front view from about 35 degrees above, 100 mm lens, food perfectly centred and level. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 112 x 112 px in the recipe grid, 196 x 196 px on the cooking setup and only 84 x 84 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-baguette"></a>

## ۳. باگت

- **نام فایل:** `rec_baguette.png` (یا `rec_baguette.jpg`)
- **دسته:** نان
- **محل نمایش:** شبکه‌ی دستور پخت (۱۱۲ پیکسل)، تنظیم پخت (۱۹۶)، حین پخت (۸۴)
- **الان به‌جایش:** `df_bread`

```text
Create one ultra-realistic studio food photograph: a French baguette.

If a reference image is attached, use it only for the style, the camera angle, the light and the size in the frame (it is another picture of the same series); draw the dish described below.

SUBJECT:
One whole crusty French baguette lying diagonally from lower left to upper right, plus one thick diagonal slice leaning against its front.
- Deep golden, shiny, crackled crust with 5 open diagonal score marks (ears) along the top.
- The slice shows an airy, open, creamy-white crumb with irregular holes.
Colours: deep gold and amber crust, creamy white crumb.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of the recipe menu look like one photo series by the same photographer (same angle, same light, same black background, same size in the frame).

CAMERA:
Three-quarter front view from about 35 degrees above, 100 mm lens, food perfectly centred and level. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 112 x 112 px in the recipe grid, 196 x 196 px on the cooking setup and only 84 x 84 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-croissant"></a>

## ۴. کروسان

- **نام فایل:** `rec_croissant.png` (یا `rec_croissant.jpg`)
- **دسته:** نان
- **محل نمایش:** شبکه‌ی دستور پخت (۱۱۲ پیکسل)، تنظیم پخت (۱۹۶)، حین پخت (۸۴)
- **الان به‌جایش:** `df_cake`

```text
Create one ultra-realistic studio food photograph: two butter croissants.

If a reference image is attached, use it only for the style, the camera angle, the light and the size in the frame (it is another picture of the same series); draw the dish described below.

SUBJECT:
Two plump butter croissants, one in front slightly overlapping the other behind it, both in the classic crescent shape.
- Glossy, deeply golden, egg-washed surface with clearly visible spiral layers and flaky ridges.
- The front croissant is torn open at one end, showing the light honeycomb of buttery layers inside.
Colours: glossy gold and honey brown, pale butter-yellow inside.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of the recipe menu look like one photo series by the same photographer (same angle, same light, same black background, same size in the frame).

CAMERA:
Three-quarter front view from about 35 degrees above, 100 mm lens, food perfectly centred and level. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 112 x 112 px in the recipe grid, 196 x 196 px on the cooking setup and only 84 x 84 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-focaccia"></a>

## ۵. فوکاچا

- **نام فایل:** `rec_focaccia.png` (یا `rec_focaccia.jpg`)
- **دسته:** نان
- **محل نمایش:** شبکه‌ی دستور پخت (۱۱۲ پیکسل)، تنظیم پخت (۱۹۶)، حین پخت (۸۴)
- **الان به‌جایش:** `rec_bread`

```text
Create one ultra-realistic studio food photograph: a square piece of focaccia.

If a reference image is attached, use it only for the style, the camera angle, the light and the size in the frame (it is another picture of the same series); draw the dish described below.

SUBJECT:
One thick square piece of Italian focaccia, about 4 cm high, seen with its front edge facing the camera.
- Golden, dimpled top glistening with olive oil, with 4 halved red cherry tomatoes, a few small sprigs of green rosemary and coarse sea-salt flakes.
- The cut front side shows a soft, airy, open crumb.
Colours: golden, with red tomato and green rosemary accents.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of the recipe menu look like one photo series by the same photographer (same angle, same light, same black background, same size in the frame).

CAMERA:
Three-quarter front view from about 35 degrees above, 100 mm lens, food perfectly centred and level. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 112 x 112 px in the recipe grid, 196 x 196 px on the cooking setup and only 84 x 84 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-cheesecake"></a>

## ۶. چیزکیک

- **نام فایل:** `rec_cheesecake.png` (یا `rec_cheesecake.jpg`)
- **دسته:** کیک و شیرینی
- **محل نمایش:** شبکه‌ی دستور پخت (۱۱۲ پیکسل)، تنظیم پخت (۱۹۶)، حین پخت (۸۴)
- **الان به‌جایش:** `rec_cake`

```text
Create one ultra-realistic studio food photograph: a slice of baked cheesecake.

If a reference image is attached, use it only for the style, the camera angle, the light and the size in the frame (it is another picture of the same series); draw the dish described below.

SUBJECT:
One tall triangular slice of New York baked cheesecake, its pointed tip towards the front left.
- Smooth, creamy, ivory filling with a lightly golden top and a thin, even golden biscuit base.
- A neat layer of glossy red mixed-berry sauce on top with 3 fresh raspberries and 2 blueberries; a little sauce runs down the back edge.
Colours: ivory and cream, golden base, deep berry red.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of the recipe menu look like one photo series by the same photographer (same angle, same light, same black background, same size in the frame).

CAMERA:
Three-quarter front view from about 35 degrees above, 100 mm lens, food perfectly centred and level. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 112 x 112 px in the recipe grid, 196 x 196 px on the cooking setup and only 84 x 84 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-muffin"></a>

## ۷. مافین

- **نام فایل:** `rec_muffin.png` (یا `rec_muffin.jpg`)
- **دسته:** کیک و شیرینی
- **محل نمایش:** شبکه‌ی دستور پخت (۱۱۲ پیکسل)، تنظیم پخت (۱۹۶)، حین پخت (۸۴)
- **الان به‌جایش:** `rec_cookie`

```text
Create one ultra-realistic studio food photograph: two blueberry muffins.

If a reference image is attached, use it only for the style, the camera angle, the light and the size in the frame (it is another picture of the same series); draw the dish described below.

SUBJECT:
Two tall blueberry muffins side by side, the front one slightly lower and closer, both in plain white pleated paper cases.
- High golden domes with a cracked sugary top and a few juicy blueberries bursting through the surface.
- Light sprinkle of coarse sugar crystals on top.
Colours: golden brown dome, deep blue-purple berries, white paper.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of the recipe menu look like one photo series by the same photographer (same angle, same light, same black background, same size in the frame).

CAMERA:
Three-quarter front view from about 35 degrees above, 100 mm lens, food perfectly centred and level. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 112 x 112 px in the recipe grid, 196 x 196 px on the cooking setup and only 84 x 84 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-brownie"></a>

## ۸. براونی

- **نام فایل:** `rec_brownie.png` (یا `rec_brownie.jpg`)
- **دسته:** کیک و شیرینی
- **محل نمایش:** شبکه‌ی دستور پخت (۱۱۲ پیکسل)، تنظیم پخت (۱۹۶)، حین پخت (۸۴)
- **الان به‌جایش:** `rec_cake`

```text
Create one ultra-realistic studio food photograph: a stack of chocolate brownies.

If a reference image is attached, use it only for the style, the camera angle, the light and the size in the frame (it is another picture of the same series); draw the dish described below.

SUBJECT:
A neat stack of three thick square fudgy chocolate brownies, slightly offset from each other.
- Shiny, paper-thin crackled top on each square; the cut sides show a dense, moist, fudgy interior with a few chunks of chocolate.
- A light dusting of cocoa on the top square.
Colours: deep dark chocolate brown with a glossy sheen.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of the recipe menu look like one photo series by the same photographer (same angle, same light, same black background, same size in the frame).

CAMERA:
Three-quarter front view from about 35 degrees above, 100 mm lens, food perfectly centred and level. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 112 x 112 px in the recipe grid, 196 x 196 px on the cooking setup and only 84 x 84 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-yazdi"></a>

## ۹. کیک یزدی

- **نام فایل:** `rec_yazdi.png` (یا `rec_yazdi.jpg`)
- **دسته:** کیک و شیرینی
- **محل نمایش:** شبکه‌ی دستور پخت (۱۱۲ پیکسل)، تنظیم پخت (۱۹۶)، حین پخت (۸۴)
- **الان به‌جایش:** `df_cake`

```text
Create one ultra-realistic studio food photograph: three Persian Yazdi cupcakes.

If a reference image is attached, use it only for the style, the camera angle, the light and the size in the frame (it is another picture of the same series); draw the dish described below.

SUBJECT:
Three Persian cake-e Yazdi cupcakes arranged in a small triangle, two in front and one behind, each in a plain white pleated paper cup.
- Each has a tall, domed, cracked golden top that rises well above its cup.
- Sprinkled with finely chopped bright green pistachios and a few tiny dried rose petals.
Colours: warm gold, bright pistachio green, a touch of rose pink.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of the recipe menu look like one photo series by the same photographer (same angle, same light, same black background, same size in the frame).

CAMERA:
Three-quarter front view from about 35 degrees above, 100 mm lens, food perfectly centred and level. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 112 x 112 px in the recipe grid, 196 x 196 px on the cooking setup and only 84 x 84 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-applepie"></a>

## ۱۰. پای سیب

- **نام فایل:** `rec_applepie.png` (یا `rec_applepie.jpg`)
- **دسته:** کیک و شیرینی
- **محل نمایش:** شبکه‌ی دستور پخت (۱۱۲ پیکسل)، تنظیم پخت (۱۹۶)، حین پخت (۸۴)
- **الان به‌جایش:** `df_cake`

```text
Create one ultra-realistic studio food photograph: an apple pie with a lattice top.

If a reference image is attached, use it only for the style, the camera angle, the light and the size in the frame (it is another picture of the same series); draw the dish described below.

SUBJECT:
One whole round apple pie with a woven lattice top, with one wedge removed at the front so the filling is visible.
- Golden, flaky, buttery crust with a crimped edge and a light sparkle of coarse sugar on the lattice.
- The open cut shows thick, glossy slices of cinnamon-spiced apple filling.
Colours: golden crust, amber caramel apples.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of the recipe menu look like one photo series by the same photographer (same angle, same light, same black background, same size in the frame).

CAMERA:
Three-quarter front view from about 35 degrees above, 100 mm lens, food perfectly centred and level. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 112 x 112 px in the recipe grid, 196 x 196 px on the cooking setup and only 84 x 84 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. The only object allowed is its own plain light-metal pie tin, mostly hidden under the crust edge. There is no plate under it, no board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-drumsticks"></a>

## ۱۱. ران مرغ زعفرانی

- **نام فایل:** `rec_drumsticks.png` (یا `rec_drumsticks.jpg`)
- **دسته:** گوشت و مرغ
- **محل نمایش:** شبکه‌ی دستور پخت (۱۱۲ پیکسل)، تنظیم پخت (۱۹۶)، حین پخت (۸۴)
- **الان به‌جایش:** `af_wings`

```text
Create one ultra-realistic studio food photograph: saffron roasted chicken drumsticks.

If a reference image is attached, use it only for the style, the camera angle, the light and the size in the frame (it is another picture of the same series); draw the dish described below.

SUBJECT:
Four roasted chicken drumsticks arranged in a neat fan, the bone ends pointing up and outward.
- Crisp, deeply golden saffron-yellow and amber skin with caramelised edges and a light glaze.
- A few thin rings of soft roasted onion and two small lemon wedges tucked at the base.
Colours: saffron gold, amber and caramel, touches of lemon yellow.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of the recipe menu look like one photo series by the same photographer (same angle, same light, same black background, same size in the frame).

CAMERA:
Three-quarter front view from about 35 degrees above, 100 mm lens, food perfectly centred and level. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 112 x 112 px in the recipe grid, 196 x 196 px on the cooking setup and only 84 x 84 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-kabab"></a>

## ۱۲. کباب تابه‌ای

- **نام فایل:** `rec_kabab.png` (یا `rec_kabab.jpg`)
- **دسته:** گوشت و مرغ
- **محل نمایش:** شبکه‌ی دستور پخت (۱۱۲ پیکسل)، تنظیم پخت (۱۹۶)، حین پخت (۸۴)
- **الان به‌جایش:** `df_meat`

```text
Create one ultra-realistic studio food photograph: Persian oven pan kabab.

If a reference image is attached, use it only for the style, the camera angle, the light and the size in the frame (it is another picture of the same series); draw the dish described below.

SUBJECT:
One round, flat Persian kabab tabe-i (seasoned minced-meat kabab, about 2 cm thick) cut into 4 wedges that stay together, with two whole charred tomatoes at the back.
- The meat surface is browned and slightly charred at the edges, brushed with saffron butter, with fine knife lines in a criss-cross pattern.
- The tomatoes have blistered, blackened, glossy skins.
Colours: rich browns with saffron gold and deep tomato red.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of the recipe menu look like one photo series by the same photographer (same angle, same light, same black background, same size in the frame).

CAMERA:
Three-quarter front view from about 35 degrees above, 100 mm lens, food perfectly centred and level. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 112 x 112 px in the recipe grid, 196 x 196 px on the cooking setup and only 84 x 84 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-shank"></a>

## ۱۳. ماهیچه

- **نام فایل:** `rec_shank.png` (یا `rec_shank.jpg`)
- **دسته:** گوشت و مرغ
- **محل نمایش:** شبکه‌ی دستور پخت (۱۱۲ پیکسل)، تنظیم پخت (۱۹۶)، حین پخت (۸۴)
- **الان به‌جایش:** `df_meat`

```text
Create one ultra-realistic studio food photograph: a braised lamb shank.

If a reference image is attached, use it only for the style, the camera angle, the light and the size in the frame (it is another picture of the same series); draw the dish described below.

SUBJECT:
One whole slow-cooked lamb shank standing upright, the clean white bone end pointing up and slightly to the right.
- The meat is glossy, dark caramel brown and so tender that it starts to pull away from the bone.
- Covered with a thin shiny saffron-onion glaze, with a few soft golden onion slices at its base.
Colours: deep caramel brown, saffron gold, ivory bone.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of the recipe menu look like one photo series by the same photographer (same angle, same light, same black background, same size in the frame).

CAMERA:
Three-quarter front view from about 35 degrees above, 100 mm lens, food perfectly centred and level. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 112 x 112 px in the recipe grid, 196 x 196 px on the cooking setup and only 84 x 84 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-roastbeef"></a>

## ۱۴. رست‌بیف

- **نام فایل:** `rec_roastbeef.png` (یا `rec_roastbeef.jpg`)
- **دسته:** گوشت و مرغ
- **محل نمایش:** شبکه‌ی دستور پخت (۱۱۲ پیکسل)، تنظیم پخت (۱۹۶)، حین پخت (۸۴)
- **الان به‌جایش:** `df_meat`

```text
Create one ultra-realistic studio food photograph: a roast beef joint, partly sliced.

If a reference image is attached, use it only for the style, the camera angle, the light and the size in the frame (it is another picture of the same series); draw the dish described below.

SUBJECT:
One roast beef joint, its front third cut into 3 thick slices that lean forward like fallen dominoes.
- A dark, peppery, well-seared crust all around.
- The slices show a juicy, evenly rosy-pink centre with a thin brown edge.
Colours: dark brown crust, rosy pink interior.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of the recipe menu look like one photo series by the same photographer (same angle, same light, same black background, same size in the frame).

CAMERA:
Three-quarter front view from about 35 degrees above, 100 mm lens, food perfectly centred and level. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 112 x 112 px in the recipe grid, 196 x 196 px on the cooking setup and only 84 x 84 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-meatballs"></a>

## ۱۵. کوفته‌قلقلی

- **نام فایل:** `rec_meatballs.png` (یا `rec_meatballs.jpg`)
- **دسته:** گوشت و مرغ
- **محل نمایش:** شبکه‌ی دستور پخت (۱۱۲ پیکسل)، تنظیم پخت (۱۹۶)، حین پخت (۸۴)
- **الان به‌جایش:** `af_nuggets`

```text
Create one ultra-realistic studio food photograph: oven-baked meatballs in tomato sauce.

If a reference image is attached, use it only for the style, the camera angle, the light and the size in the frame (it is another picture of the same series); draw the dish described below.

SUBJECT:
About 9 round, glossy, oven-browned meatballs nestled in a thick, rich red tomato sauce.
- Each meatball is the size of a walnut, browned on top, with a few small basil leaves and a little grated parmesan.
- The sauce is thick and glossy, never watery.
Colours: rich red, browned meat, small touches of green.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of the recipe menu look like one photo series by the same photographer (same angle, same light, same black background, same size in the frame).

CAMERA:
Three-quarter front view from about 35 degrees above, 100 mm lens, food perfectly centred and level. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 112 x 112 px in the recipe grid, 196 x 196 px on the cooking setup and only 84 x 84 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. The only object allowed is one small, round, shallow white ceramic baking dish that holds the meatballs and the sauce. There is no plate under it, no board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-turkey"></a>

## ۱۶. بوقلمون

- **نام فایل:** `rec_turkey.png` (یا `rec_turkey.jpg`)
- **دسته:** گوشت و مرغ
- **محل نمایش:** شبکه‌ی دستور پخت (۱۱۲ پیکسل)، تنظیم پخت (۱۹۶)، حین پخت (۸۴)
- **الان به‌جایش:** `df_poultry`

```text
Create one ultra-realistic studio food photograph: a whole roast turkey.

If a reference image is attached, use it only for the style, the camera angle, the light and the size in the frame (it is another picture of the same series); draw the dish described below.

SUBJECT:
One whole roast turkey, breast up, legs towards the camera, with the leg ends tied with a little kitchen string.
- Evenly lacquered, deep golden-brown, crisp skin with a glossy sheen.
- A few small sprigs of rosemary and thyme and three small orange halves tucked around its base.
Colours: deep golden brown, small green and orange accents.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of the recipe menu look like one photo series by the same photographer (same angle, same light, same black background, same size in the frame).

CAMERA:
Three-quarter front view from about 35 degrees above, 100 mm lens, food perfectly centred and level. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 112 x 112 px in the recipe grid, 196 x 196 px on the cooking setup and only 84 x 84 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-salmon"></a>

## ۱۷. سالمون

- **نام فایل:** `rec_salmon.png` (یا `rec_salmon.jpg`)
- **دسته:** ماهی و میگو
- **محل نمایش:** شبکه‌ی دستور پخت (۱۱۲ پیکسل)، تنظیم پخت (۱۹۶)، حین پخت (۸۴)
- **الان به‌جایش:** `af_fish`

```text
Create one ultra-realistic studio food photograph: a honey-glazed salmon fillet.

If a reference image is attached, use it only for the style, the camera angle, the light and the size in the frame (it is another picture of the same series); draw the dish described below.

SUBJECT:
One thick rectangular salmon fillet, skin side down, lying diagonally.
- The top is glazed with honey and lightly caramelised, with a sprinkle of sesame seeds and thin spring-onion rings.
- One thin lemon slice on top; the side shows moist, flaky, coral-pink flesh with white lines.
Colours: coral pink and amber glaze, lemon yellow and fresh green accents.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of the recipe menu look like one photo series by the same photographer (same angle, same light, same black background, same size in the frame).

CAMERA:
Three-quarter front view from about 35 degrees above, 100 mm lens, food perfectly centred and level. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 112 x 112 px in the recipe grid, 196 x 196 px on the cooking setup and only 84 x 84 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-shrimp"></a>

## ۱۸. میگو سیر و کره

- **نام فایل:** `rec_shrimp.png` (یا `rec_shrimp.jpg`)
- **دسته:** ماهی و میگو
- **محل نمایش:** شبکه‌ی دستور پخت (۱۱۲ پیکسل)، تنظیم پخت (۱۹۶)، حین پخت (۸۴)
- **الان به‌جایش:** `df_fish`

```text
Create one ultra-realistic studio food photograph: garlic-butter grilled shrimp.

If a reference image is attached, use it only for the style, the camera angle, the light and the size in the frame (it is another picture of the same series); draw the dish described below.

SUBJECT:
About 8 large peeled shrimp with tails on, arranged in a neat curved pile.
- Pink-orange, glossy with garlic butter, lightly grill-marked, with small flecks of chopped parsley and garlic.
- Two small lemon wedges at the side.
Colours: pink-orange, golden butter shine, green flecks.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of the recipe menu look like one photo series by the same photographer (same angle, same light, same black background, same size in the frame).

CAMERA:
Three-quarter front view from about 35 degrees above, 100 mm lens, food perfectly centred and level. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 112 x 112 px in the recipe grid, 196 x 196 px on the cooking setup and only 84 x 84 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-pasta"></a>

## ۱۹. ماکارونی فری

- **نام فایل:** `rec_pasta.png` (یا `rec_pasta.jpg`)
- **دسته:** پیتزا و پاستا
- **محل نمایش:** شبکه‌ی دستور پخت (۱۱۲ پیکسل)، تنظیم پخت (۱۹۶)، حین پخت (۸۴)
- **الان به‌جایش:** `rec_lasagna`

```text
Create one ultra-realistic studio food photograph: a baked penne pasta gratin.

If a reference image is attached, use it only for the style, the camera angle, the light and the size in the frame (it is another picture of the same series); draw the dish described below.

SUBJECT:
Creamy baked penne pasta with a bubbling, golden, browned mozzarella crust and a few crispy browned pasta tips sticking out.
- A spoonful has been lifted out at the front so the creamy tomato-cream sauce and the tubes of penne are visible inside.
- A few small fresh basil leaves on top.
Colours: golden cheese, creamy orange-red sauce, green basil.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of the recipe menu look like one photo series by the same photographer (same angle, same light, same black background, same size in the frame).

CAMERA:
Three-quarter front view from about 35 degrees above, 100 mm lens, food perfectly centred and level. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 112 x 112 px in the recipe grid, 196 x 196 px on the cooking setup and only 84 x 84 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. The only object allowed is one small, oval, white ceramic baking dish that holds the pasta. There is no plate under it, no board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-quiche"></a>

## ۲۰. کیش

- **نام فایل:** `rec_quiche.png` (یا `rec_quiche.jpg`)
- **دسته:** پیتزا و پاستا
- **محل نمایش:** شبکه‌ی دستور پخت (۱۱۲ پیکسل)، تنظیم پخت (۱۹۶)، حین پخت (۸۴)
- **الان به‌جایش:** `af_pizza`

```text
Create one ultra-realistic studio food photograph: a spinach and cheese quiche.

If a reference image is attached, use it only for the style, the camera angle, the light and the size in the frame (it is another picture of the same series); draw the dish described below.

SUBJECT:
One whole round quiche with a fluted golden pastry edge, with one wedge removed at the front.
- Smooth, set, lightly golden egg-and-cream filling with dark green spinach and small golden spots of melted cheese on top.
- The open cut shows the silky filling and the crisp pastry base.
Colours: golden pastry, creamy yellow filling, deep green spinach.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of the recipe menu look like one photo series by the same photographer (same angle, same light, same black background, same size in the frame).

CAMERA:
Three-quarter front view from about 35 degrees above, 100 mm lens, food perfectly centred and level. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 112 x 112 px in the recipe grid, 196 x 196 px on the cooking setup and only 84 x 84 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-potato"></a>

## ۲۱. سیب‌زمینی تنوری

- **نام فایل:** `rec_potato.png` (یا `rec_potato.jpg`)
- **دسته:** سبزیجات و ایرانی
- **محل نمایش:** شبکه‌ی دستور پخت (۱۱۲ پیکسل)، تنظیم پخت (۱۹۶)، حین پخت (۸۴)
- **الان به‌جایش:** `af_fries`

```text
Create one ultra-realistic studio food photograph: crispy roast potatoes.

If a reference image is attached, use it only for the style, the camera angle, the light and the size in the frame (it is another picture of the same series); draw the dish described below.

SUBJECT:
A neat rounded pile of about 10 roast baby potato halves, cut sides showing.
- Deep golden, crunchy, slightly crackled edges, fluffy inside, glistening with olive oil.
- A few small rosemary sprigs, two roasted garlic cloves and flakes of sea salt.
Colours: deep gold and amber, green rosemary accents.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of the recipe menu look like one photo series by the same photographer (same angle, same light, same black background, same size in the frame).

CAMERA:
Three-quarter front view from about 35 degrees above, 100 mm lens, food perfectly centred and level. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 112 x 112 px in the recipe grid, 196 x 196 px on the cooking setup and only 84 x 84 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-tahchin"></a>

## ۲۲. ته‌چین

- **نام فایل:** `rec_tahchin.png` (یا `rec_tahchin.jpg`)
- **دسته:** سبزیجات و ایرانی
- **محل نمایش:** شبکه‌ی دستور پخت (۱۱۲ پیکسل)، تنظیم پخت (۱۹۶)، حین پخت (۸۴)
- **الان به‌جایش:** `st_rice`

```text
Create one ultra-realistic studio food photograph: Persian tahchin (saffron rice cake).

If a reference image is attached, use it only for the style, the camera angle, the light and the size in the frame (it is another picture of the same series); draw the dish described below.

SUBJECT:
One round Persian tahchin turned out like a cake, about 7 cm high, with one wedge cut and slightly pulled forward.
- A perfectly even, glossy, deep golden-orange crunchy crust (tahdig) on top and around the sides.
- The cut shows saffron-yellow rice with a layer of tender chicken in the middle; red barberries and slivered pistachios sprinkled on top.
Colours: saffron gold and orange, ruby barberries, green pistachio.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of the recipe menu look like one photo series by the same photographer (same angle, same light, same black background, same size in the frame).

CAMERA:
Three-quarter front view from about 35 degrees above, 100 mm lens, food perfectly centred and level. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 112 x 112 px in the recipe grid, 196 x 196 px on the cooking setup and only 84 x 84 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-kuku"></a>

## ۲۳. کوکو سبزی

- **نام فایل:** `rec_kuku.png` (یا `rec_kuku.jpg`)
- **دسته:** سبزیجات و ایرانی
- **محل نمایش:** شبکه‌ی دستور پخت (۱۱۲ پیکسل)، تنظیم پخت (۱۹۶)، حین پخت (۸۴)
- **الان به‌جایش:** `af_veg`

```text
Create one ultra-realistic studio food photograph: Persian kuku sabzi (herb frittata).

If a reference image is attached, use it only for the style, the camera angle, the light and the size in the frame (it is another picture of the same series); draw the dish described below.

SUBJECT:
One thick round Persian kuku sabzi (herb frittata), about 4 cm high, with one wedge cut and slightly pulled forward.
- Browned, lightly crisp top and sides.
- The cut shows a dense, deep green interior packed with chopped herbs, with pieces of walnut and red barberries; a few walnut halves and barberries on top.
Colours: deep herb green, toasted brown, ruby red accents.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of the recipe menu look like one photo series by the same photographer (same angle, same light, same black background, same size in the frame).

CAMERA:
Three-quarter front view from about 35 degrees above, 100 mm lens, food perfectly centred and level. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 112 x 112 px in the recipe grid, 196 x 196 px on the cooking setup and only 84 x 84 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-gratin"></a>

## ۲۴. گراتن سیب‌زمینی

- **نام فایل:** `rec_gratin.png` (یا `rec_gratin.jpg`)
- **دسته:** سبزیجات و ایرانی
- **محل نمایش:** شبکه‌ی دستور پخت (۱۱۲ پیکسل)، تنظیم پخت (۱۹۶)، حین پخت (۸۴)
- **الان به‌جایش:** `rec_lasagna`

```text
Create one ultra-realistic studio food photograph: a potato gratin portion.

If a reference image is attached, use it only for the style, the camera angle, the light and the size in the frame (it is another picture of the same series); draw the dish described below.

SUBJECT:
One neat square portion of potato gratin dauphinois, seen with its cut front side facing the camera, like a slice of layered cake.
- Many thin layers of tender potato slices bound with cream, clearly visible on the cut side.
- A bubbling, golden-brown crust of melted cheese on top with a few thyme leaves.
Colours: golden brown top, creamy ivory layers.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of the recipe menu look like one photo series by the same photographer (same angle, same light, same black background, same size in the frame).

CAMERA:
Three-quarter front view from about 35 degrees above, 100 mm lens, food perfectly centred and level. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 112 x 112 px in the recipe grid, 196 x 196 px on the cooking setup and only 84 x 84 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-peppers"></a>

## ۲۵. دلمه فلفل

- **نام فایل:** `rec_peppers.png` (یا `rec_peppers.jpg`)
- **دسته:** سبزیجات و ایرانی
- **محل نمایش:** شبکه‌ی دستور پخت (۱۱۲ پیکسل)، تنظیم پخت (۱۹۶)، حین پخت (۸۴)
- **الان به‌جایش:** `st_veg`

```text
Create one ultra-realistic studio food photograph: three stuffed bell peppers.

If a reference image is attached, use it only for the style, the camera angle, the light and the size in the frame (it is another picture of the same series); draw the dish described below.

SUBJECT:
Three roasted stuffed bell peppers in a small triangle: red at the back, yellow front left, green front right; each has its stem cap set slightly askew on top.
- Skins lightly blistered and charred in spots, glossy.
- The open top of each shows a filling of rice, minced meat and herbs with a little melted cheese.
Colours: bright red, yellow and green, with golden filling.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of the recipe menu look like one photo series by the same photographer (same angle, same light, same black background, same size in the frame).

CAMERA:
Three-quarter front view from about 35 degrees above, 100 mm lens, food perfectly centred and level. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 112 x 112 px in the recipe grid, 196 x 196 px on the cooking setup and only 84 x 84 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

---

<a id="done"></a>

# تصاویر ساخته‌شده

این ۳۴ تصویر ساخته و نهایی شده‌اند. پرامت‌هایشان فقط برای وقتی است که بخواهید یکی را دوباره بسازید.

<details><summary>نمایش پرامت‌های ۳۴ تصویر قبلی</summary>

<a id="p-mode-airfry"></a>

## ۱. هواپز

- **نام فایل:** `mode_airfry.png` (یا `mode_airfry.jpg`)
- **محل نمایش:** حالت‌های پخت دستی (۲۰۰ پیکسل)، تنظیم پخت (۱۹۰)، حین پخت (۸۰)
- **الان به‌جایش:** آیکون کدی فعلی

```text
Create one oven cooking-mode icon: air fry (grill + ring element + strong fan, crispy food without oil).

If a reference image is attached, keep its exact layout, proportions and part positions, and redraw it in the style described below.

FIXED OVEN TEMPLATE (identical in all cooking-mode icons of this set: same size, position, proportions, camera and light; only the state of the parts changes):
- FRAME: an oven cavity seen exactly from the front, drawn as one rounded square. Its outer width and height are 76% of the image, the corner radius is 23% of the frame's own width, and the frame is a smooth rounded tube, 4.5% of the image width thick, in satin warm-white ceramic #EEF1F5. The inside of the frame is pure black #000000: no back wall, no racks, no food, no door, no handle, no buttons, no feet.
- TOP ELEMENT: one horizontal zigzag heating tube with 4 even peaks, 50% of the image width, centred, at 29% of the image height measured from the top.
- BOTTOM ELEMENT: the same zigzag tube, 50% of the image width, centred, at 72% of the image height.
- RING ELEMENT: one perfect circular tube exactly in the centre of the image, 27% of the image width in diameter.
- FAN: a small fan inside the ring element: 4 identical curved blades around a round hub, with a clear gap between the blades and the ring.
Never move, resize, add or remove parts, except where this prompt explicitly replaces or adds one.

STATE OF EACH PART IN THIS PICTURE (follow exactly):
- TOP ELEMENT: ON as a grill: exactly as the template, glowing orange.
- BOTTOM ELEMENT: OFF (dark graphite, still visible)
- RING ELEMENT: ON (glowing orange circle)
- FAN: ON (bright light teal), drawn slightly larger and bolder than in the other mode icons: the 4 blades are wider and fill the ring a little more, with the same clear gap to the ring. It must read as the strongest fan of the set.
- STEAM: none.

The orange top element and the orange ring glow, and the bold light-teal fan is lit in the centre. Only the bottom element stays dark graphite.

ON / OFF APPEARANCE (for every part, unless its state above gives different values):
- A heating part that is ON is an emissive orange tube #FF8A3D with a bright amber core #FFC078 and a small, soft, controlled orange glow around it (glow radius at most 4% of the image width). It is about 3.5% of the image width thick and clearly the brightest thing in the picture.
- The fan when ON is bright light teal #5FD8CC with a very faint teal glow. Teal means moving air, so the fan is never orange.
- Steam when ON is drawn as exactly three short, vertical, gently S-shaped solid tubes with round ends in pale ice blue #BFE9FF with a very faint cool glow, about 3% of the image width thick. Ice blue means water vapour, so steam is never orange or teal.
- A part that is OFF is still visible but quiet: matte dark graphite #3A3F46, about 2.5% of the image width thick, with no glow, no highlights and no orange or teal on it. The fan keeps the same shape when it is OFF and is only dark graphite.

STYLE:
Premium, minimal 3D pictogram for the full-colour touch display of a luxury built-in oven: smooth rounded tubes with a very shallow depth and satin surfaces. Precise, technical and elegant, and as easy to read as a symbol.

CAMERA AND LIGHTING:
Perfectly frontal orthographic view with no tilt, no rotation and no perspective. The frame and the elements are straight, centred and evenly aligned. Soft, even light from the upper left on the white frame and a thin clean highlight along its edge. The frame stays neutral white: only a barely visible trace of orange may touch its inner edge next to a lit part.

QUALITY:
Clean physically based render, razor-sharp edges, perfect anti-aliasing. It is shown at about 200 x 200 px in the menu and at 80 x 80 px while cooking; at 80 px the user must still see at a glance which parts are lit.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. The only light allowed outside the subject is the small soft glow described above; it must fade fully to #000000 well before the edges of the image. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 76% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; flames, fire, smoke, realistic cloudy steam, air-flow lines, arrows, food, oven racks, oven door, handles, knobs, more or fewer than 4 fan blades, lighting up any part listed as OFF, hiding any part listed as OFF; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-mode-steam"></a>

## ۲. بخارپز

- **نام فایل:** `mode_steam.png` (یا `mode_steam.jpg`)
- **محل نمایش:** حالت‌های پخت دستی (۲۰۰)، تنظیم پخت (۱۹۰)، حین پخت (۸۰)
- **الان به‌جایش:** آیکون کدی فعلی (فر با بخار)

```text
Create one oven cooking-mode icon: steam cooking (steam only, no heating elements).

If a reference image is attached, keep its exact layout, proportions and part positions, and redraw it in the style described below.

FIXED OVEN TEMPLATE (identical in all cooking-mode icons of this set: same size, position, proportions, camera and light; only the state of the parts changes):
- FRAME: an oven cavity seen exactly from the front, drawn as one rounded square. Its outer width and height are 76% of the image, the corner radius is 23% of the frame's own width, and the frame is a smooth rounded tube, 4.5% of the image width thick, in satin warm-white ceramic #EEF1F5. The inside of the frame is pure black #000000: no back wall, no racks, no food, no door, no handle, no buttons, no feet.
- TOP ELEMENT: one horizontal zigzag heating tube with 4 even peaks, 50% of the image width, centred, at 29% of the image height measured from the top.
- BOTTOM ELEMENT: the same zigzag tube, 50% of the image width, centred, at 72% of the image height.
- RING ELEMENT: one perfect circular tube exactly in the centre of the image, 27% of the image width in diameter.
- FAN: a small fan inside the ring element: 4 identical curved blades around a round hub, with a clear gap between the blades and the ring.
Never move, resize, add or remove parts, except where this prompt explicitly replaces or adds one.

STATE OF EACH PART IN THIS PICTURE (follow exactly):
- TOP ELEMENT: OFF (dark graphite, still visible)
- BOTTOM ELEMENT: OFF (dark graphite, still visible)
- RING ELEMENT: OFF (dark graphite, still visible)
- FAN: OFF (dark graphite, still visible)
- STEAM (added part): ON. Exactly three ice-blue steam tubes, evenly spaced, rising vertically from just above the bottom element to just below the ring element. The middle one is 18% of the image height tall, the two outer ones are 15% tall. A small ice-blue water drop, 6% of the image width tall, sits centred directly above the bottom element, under the middle steam tube, with a clear black gap between them.

Every heating part and the fan stay dark graphite. The only coloured parts are the three ice-blue steam tubes and the small ice-blue drop.

ON / OFF APPEARANCE (for every part, unless its state above gives different values):
- A heating part that is ON is an emissive orange tube #FF8A3D with a bright amber core #FFC078 and a small, soft, controlled orange glow around it (glow radius at most 4% of the image width). It is about 3.5% of the image width thick and clearly the brightest thing in the picture.
- The fan when ON is bright light teal #5FD8CC with a very faint teal glow. Teal means moving air, so the fan is never orange.
- Steam when ON is drawn as exactly three short, vertical, gently S-shaped solid tubes with round ends in pale ice blue #BFE9FF with a very faint cool glow, about 3% of the image width thick. Ice blue means water vapour, so steam is never orange or teal.
- A part that is OFF is still visible but quiet: matte dark graphite #3A3F46, about 2.5% of the image width thick, with no glow, no highlights and no orange or teal on it. The fan keeps the same shape when it is OFF and is only dark graphite.

STYLE:
Premium, minimal 3D pictogram for the full-colour touch display of a luxury built-in oven: smooth rounded tubes with a very shallow depth and satin surfaces. Precise, technical and elegant, and as easy to read as a symbol.

CAMERA AND LIGHTING:
Perfectly frontal orthographic view with no tilt, no rotation and no perspective. The frame and the elements are straight, centred and evenly aligned. Soft, even light from the upper left on the white frame and a thin clean highlight along its edge. The frame stays neutral white: only a barely visible trace of orange may touch its inner edge next to a lit part.

QUALITY:
Clean physically based render, razor-sharp edges, perfect anti-aliasing. It is shown at about 200 x 200 px in the menu and at 80 x 80 px while cooking; at 80 px the user must still see at a glance which parts are lit.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. The only light allowed outside the subject is the small soft glow described above; it must fade fully to #000000 well before the edges of the image. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 76% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; flames, fire, smoke, realistic cloudy steam, air-flow lines, arrows, food, oven racks, oven door, handles, knobs, more or fewer than 4 fan blades, lighting up any part listed as OFF, hiding any part listed as OFF; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-mode-steamfan"></a>

## ۳. بخار + هوای داغ

- **نام فایل:** `mode_steamfan.png` (یا `mode_steamfan.jpg`)
- **محل نمایش:** حالت‌های پخت دستی (۲۰۰)، تنظیم پخت (۱۹۰)، حین پخت (۸۰)
- **الان به‌جایش:** آیکون کدی فعلی (فر با بخار)

```text
Create one oven cooking-mode icon: combi steam (steam + ring element + fan).

If a reference image is attached, keep its exact layout, proportions and part positions, and redraw it in the style described below.

FIXED OVEN TEMPLATE (identical in all cooking-mode icons of this set: same size, position, proportions, camera and light; only the state of the parts changes):
- FRAME: an oven cavity seen exactly from the front, drawn as one rounded square. Its outer width and height are 76% of the image, the corner radius is 23% of the frame's own width, and the frame is a smooth rounded tube, 4.5% of the image width thick, in satin warm-white ceramic #EEF1F5. The inside of the frame is pure black #000000: no back wall, no racks, no food, no door, no handle, no buttons, no feet.
- TOP ELEMENT: one horizontal zigzag heating tube with 4 even peaks, 50% of the image width, centred, at 29% of the image height measured from the top.
- BOTTOM ELEMENT: the same zigzag tube, 50% of the image width, centred, at 72% of the image height.
- RING ELEMENT: one perfect circular tube exactly in the centre of the image, 27% of the image width in diameter.
- FAN: a small fan inside the ring element: 4 identical curved blades around a round hub, with a clear gap between the blades and the ring.
Never move, resize, add or remove parts, except where this prompt explicitly replaces or adds one.

STATE OF EACH PART IN THIS PICTURE (follow exactly):
- TOP ELEMENT: OFF (dark graphite, still visible)
- BOTTOM ELEMENT: OFF (dark graphite, still visible)
- RING ELEMENT: ON (glowing orange circle)
- FAN: ON (bright light teal)
- STEAM (added part): ON. Exactly three short ice-blue steam tubes, evenly spaced, 12% of the image height tall, in the free space between the ring element and the bottom element, with a clear black gap to both.

The orange ring glows around the light-teal fan, and three ice-blue steam tubes rise below it. The top and bottom elements stay dark graphite.

ON / OFF APPEARANCE (for every part, unless its state above gives different values):
- A heating part that is ON is an emissive orange tube #FF8A3D with a bright amber core #FFC078 and a small, soft, controlled orange glow around it (glow radius at most 4% of the image width). It is about 3.5% of the image width thick and clearly the brightest thing in the picture.
- The fan when ON is bright light teal #5FD8CC with a very faint teal glow. Teal means moving air, so the fan is never orange.
- Steam when ON is drawn as exactly three short, vertical, gently S-shaped solid tubes with round ends in pale ice blue #BFE9FF with a very faint cool glow, about 3% of the image width thick. Ice blue means water vapour, so steam is never orange or teal.
- A part that is OFF is still visible but quiet: matte dark graphite #3A3F46, about 2.5% of the image width thick, with no glow, no highlights and no orange or teal on it. The fan keeps the same shape when it is OFF and is only dark graphite.

STYLE:
Premium, minimal 3D pictogram for the full-colour touch display of a luxury built-in oven: smooth rounded tubes with a very shallow depth and satin surfaces. Precise, technical and elegant, and as easy to read as a symbol.

CAMERA AND LIGHTING:
Perfectly frontal orthographic view with no tilt, no rotation and no perspective. The frame and the elements are straight, centred and evenly aligned. Soft, even light from the upper left on the white frame and a thin clean highlight along its edge. The frame stays neutral white: only a barely visible trace of orange may touch its inner edge next to a lit part.

QUALITY:
Clean physically based render, razor-sharp edges, perfect anti-aliasing. It is shown at about 200 x 200 px in the menu and at 80 x 80 px while cooking; at 80 px the user must still see at a glance which parts are lit.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. The only light allowed outside the subject is the small soft glow described above; it must fade fully to #000000 well before the edges of the image. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 76% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; flames, fire, smoke, realistic cloudy steam, air-flow lines, arrows, food, oven racks, oven door, handles, knobs, more or fewer than 4 fan blades, lighting up any part listed as OFF, hiding any part listed as OFF; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

---

# هواپز (Air Fryer)

عکس واقعی و اشتهابرانگیز غذا، از همان سری عکس‌های دستور پخت روتاری: طلایی و ترد، بدون ظاهر روغنی.

<a id="p-af-fries"></a>

## ۴. سیب‌زمینی سرخ‌کرده

- **نام فایل:** `af_fries.png` (یا `af_fries.jpg`)
- **محل نمایش:** منوی هواپز (۲۰۰ پیکسل)، تنظیم پخت (۱۹۰)، حین پخت (۸۰)
- **الان به‌جایش:** `rec_veg` (عکس روتاری)

```text
Create one ultra-realistic studio food photograph: a portion of crispy air-fried French fries.

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One loose, neat pile of about 25 thick-cut golden French fries, stacked in a low, rounded mound, seen from the top.
- Each fry is straight, evenly golden brown, crisp on the outside with slightly darker tips, and clearly separated from its neighbours.
- A light sprinkle of sea-salt flakes and a few tiny flakes of parsley on top.
Colours: rich gold and light brown, with tiny touches of green.

STYLE:
Ultra-realistic, high-end studio food photograph for the air-fryer menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. The food is visibly crispy and golden, cooked with hot air and almost no oil, never greasy or deep-fried looking. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of this menu and of the recipe menu look like one photo series by the same photographer.

CAMERA:
Exact top-down view (90 degrees, flat lay), 90 mm macro lens, food perfectly centred and parallel to the camera. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 200 x 200 px in the menu and only 80 x 80 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging or plastic bags; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-af-wings"></a>

## ۵. بال مرغ

- **نام فایل:** `af_wings.png` (یا `af_wings.jpg`)
- **محل نمایش:** منوی هواپز (۲۰۰)، تنظیم پخت (۱۹۰)، حین پخت (۸۰)
- **الان به‌جایش:** `rec_chicken` (عکس روتاری)

```text
Create one ultra-realistic studio food photograph: crispy air-fried chicken wings.

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
Exactly 6 chicken wings (drumettes and flats) arranged in a neat rounded cluster.
- The skin is deep golden brown, crackling-crisp and lightly blistered, with a thin glossy paprika glaze.
- A sprinkle of finely chopped green spring onion and a few sesame seeds on top.
Colours: deep gold, warm amber-red and fresh green.

STYLE:
Ultra-realistic, high-end studio food photograph for the air-fryer menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. The food is visibly crispy and golden, cooked with hot air and almost no oil, never greasy or deep-fried looking. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of this menu and of the recipe menu look like one photo series by the same photographer.

CAMERA:
Exact top-down view (90 degrees, flat lay), 90 mm macro lens, food perfectly centred and parallel to the camera. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 200 x 200 px in the menu and only 80 x 80 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging or plastic bags; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-af-nuggets"></a>

## ۶. ناگت

- **نام فایل:** `af_nuggets.png` (یا `af_nuggets.jpg`)
- **محل نمایش:** منوی هواپز (۲۰۰)، تنظیم پخت (۱۹۰)، حین پخت (۸۰)
- **الان به‌جایش:** `rec_chicken` (عکس روتاری)

```text
Create one ultra-realistic studio food photograph: golden chicken nuggets.

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
Exactly 9 chicken nuggets in a neat, slightly overlapping round arrangement.
- Each nugget has a rounded, slightly irregular shape and a crunchy golden breadcrumb coating with visible crumbs.
- One nugget in front is broken open to show the tender white chicken inside.
Colours: bright gold and creamy white.

STYLE:
Ultra-realistic, high-end studio food photograph for the air-fryer menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. The food is visibly crispy and golden, cooked with hot air and almost no oil, never greasy or deep-fried looking. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of this menu and of the recipe menu look like one photo series by the same photographer.

CAMERA:
Exact top-down view (90 degrees, flat lay), 90 mm macro lens, food perfectly centred and parallel to the camera. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 200 x 200 px in the menu and only 80 x 80 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging or plastic bags; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-af-veg"></a>

## ۷. سبزیجات ترد

- **نام فایل:** `af_veg.png` (یا `af_veg.jpg`)
- **محل نمایش:** منوی هواپز (۲۰۰)، تنظیم پخت (۱۹۰)، حین پخت (۸۰)
- **الان به‌جایش:** `rec_veg` (عکس روتاری)

```text
Create one ultra-realistic studio food photograph: crispy air-fried vegetables.

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
A neat, rounded cluster of air-fried vegetables with crisp, lightly charred edges: broccoli florets, slices of courgette, red and yellow bell pepper strips, cauliflower florets and a few red onion petals.
- The pieces are large, clearly separated and lightly browned at the edges, with a few flakes of salt and black pepper.
Colours: fresh green, red, yellow, cream and light gold.

STYLE:
Ultra-realistic, high-end studio food photograph for the air-fryer menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. The food is visibly crispy and golden, cooked with hot air and almost no oil, never greasy or deep-fried looking. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of this menu and of the recipe menu look like one photo series by the same photographer.

CAMERA:
Exact top-down view (90 degrees, flat lay), 90 mm macro lens, food perfectly centred and parallel to the camera. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 200 x 200 px in the menu and only 80 x 80 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging or plastic bags; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-af-fish"></a>

## ۸. فیله ماهی

- **نام فایل:** `af_fish.png` (یا `af_fish.jpg`)
- **محل نمایش:** منوی هواپز (۲۰۰)، تنظیم پخت (۱۹۰)، حین پخت (۸۰)
- **الان به‌جایش:** `rec_fish` (عکس روتاری)

```text
Create one ultra-realistic studio food photograph: two crispy breaded fish fillets.

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
Two rectangular white-fish fillets with rounded ends, lying side by side at a slight angle.
- A crunchy, golden panko crust with visible crumbs covers each fillet; one fillet is cut in the middle to show the flaky, moist white fish inside.
- One fresh lemon wedge and a small sprig of dill next to the fillets, touching them.
Colours: golden yellow, white, lemon yellow and fresh green.

STYLE:
Ultra-realistic, high-end studio food photograph for the air-fryer menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. The food is visibly crispy and golden, cooked with hot air and almost no oil, never greasy or deep-fried looking. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of this menu and of the recipe menu look like one photo series by the same photographer.

CAMERA:
Exact top-down view (90 degrees, flat lay), 90 mm macro lens, food perfectly centred and parallel to the camera. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 200 x 200 px in the menu and only 80 x 80 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging or plastic bags; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-af-pizza"></a>

## ۹. گرم کردن پیتزا

- **نام فایل:** `af_pizza.png` (یا `af_pizza.jpg`)
- **محل نمایش:** منوی هواپز (۲۰۰)، تنظیم پخت (۱۹۰)، حین پخت (۸۰)
- **الان به‌جایش:** `rec_pizza` (عکس روتاری)

```text
Create one ultra-realistic studio food photograph: two reheated pizza slices.

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
Two triangular slices of pepperoni pizza lying side by side with their tips pointing up, as if just reheated.
- The crust is crisp and golden again, the mozzarella is freshly re-melted and bubbling with soft golden spots, and the pepperoni is slightly curled and crisp at the edges.
- A fresh basil leaf on each slice.
Colours: warm gold, deep red, creamy white and fresh green.

STYLE:
Ultra-realistic, high-end studio food photograph for the air-fryer menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. The food is visibly crispy and golden, cooked with hot air and almost no oil, never greasy or deep-fried looking. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of this menu and of the recipe menu look like one photo series by the same photographer.

CAMERA:
Exact top-down view (90 degrees, flat lay), 90 mm macro lens, food perfectly centred and parallel to the camera. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 200 x 200 px in the menu and only 80 x 80 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging or plastic bags; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

---

# بخارپز (Steam)

عکس واقعی غذای بخارپز: مرطوب، تازه و خوش‌رنگ، بدون برشته شدن. بخار را عمداً نشان نمی‌دهیم تا پس‌زمینه مشکی خالص بماند.

<a id="p-st-veg"></a>

## ۱۰. سبزیجات بخارپز

- **نام فایل:** `st_veg.png` (یا `st_veg.jpg`)
- **محل نمایش:** منوی بخارپز (۲۰۰ پیکسل)، تنظیم پخت (۱۹۰)، حین پخت (۸۰)
- **الان به‌جایش:** `rec_veg` (عکس روتاری)

```text
Create one ultra-realistic studio food photograph: a portion of steamed vegetables.

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
A neat, rounded cluster of freshly steamed vegetables: bright green broccoli florets, orange carrot rounds, green beans, yellow baby corn and a few sugar snap peas.
- Every piece is vivid, tender and glistening with tiny water droplets, and the pieces are large and clearly separated.
Colours: vivid green, bright orange and soft yellow.

STYLE:
Ultra-realistic, high-end studio food photograph for the steam-cooking menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. The food looks gently steamed: moist, tender and fresh, with bright natural colours and a light natural sheen, never browned or fried. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of this menu and of the recipe menu look like one photo series by the same photographer.

CAMERA:
Exact top-down view (90 degrees, flat lay), 90 mm macro lens, food perfectly centred and parallel to the camera. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 200 x 200 px in the menu and only 80 x 80 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging or plastic bags; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-st-fish"></a>

## ۱۱. ماهی بخارپز

- **نام فایل:** `st_fish.png` (یا `st_fish.jpg`)
- **محل نمایش:** منوی بخارپز (۲۰۰)، تنظیم پخت (۱۹۰)، حین پخت (۸۰)
- **الان به‌جایش:** `rec_fish` (عکس روتاری)

```text
Create one ultra-realistic studio food photograph: a steamed salmon fillet.

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One thick, rectangular salmon fillet, gently steamed: moist, flaky, pale-coral flesh with soft white lines, no browning and no skin on top.
- Two thin lemon slices and a small sprig of dill lie on top of it, and three thin spring-onion strips cross it diagonally.
Colours: soft coral pink, lemon yellow and fresh green.

STYLE:
Ultra-realistic, high-end studio food photograph for the steam-cooking menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. The food looks gently steamed: moist, tender and fresh, with bright natural colours and a light natural sheen, never browned or fried. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of this menu and of the recipe menu look like one photo series by the same photographer.

CAMERA:
Exact top-down view (90 degrees, flat lay), 90 mm macro lens, food perfectly centred and parallel to the camera. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 200 x 200 px in the menu and only 80 x 80 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging or plastic bags; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-st-rice"></a>

## ۱۲. برنج

- **نام فایل:** `st_rice.png` (یا `st_rice.jpg`)
- **محل نمایش:** منوی بخارپز (۲۰۰)، تنظیم پخت (۱۹۰)، حین پخت (۸۰)
- **الان به‌جایش:** `pr_keepwarm` (عکس روتاری)

```text
Create one ultra-realistic studio food photograph: a bowl of fluffy steamed white rice.

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One round, shallow white porcelain bowl filled with a soft dome of fluffy, long-grain steamed white rice. Every grain is separate, glossy and perfectly cooked.
- A few saffron-gold grains on the top of the dome (Persian style), and nothing else.
Colours: bright white, soft cream and a touch of saffron gold.

STYLE:
Ultra-realistic, high-end studio food photograph for the steam-cooking menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. The food looks gently steamed: moist, tender and fresh, with bright natural colours and a light natural sheen, never browned or fried. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of this menu and of the recipe menu look like one photo series by the same photographer.

CAMERA:
Three-quarter view from about 35 degrees above, 90 mm macro lens, food perfectly centred. Focus-stacked so the whole subject is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 200 x 200 px in the menu and only 80 x 80 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. The rice sits in one simple round white porcelain bowl, which is part of the subject. Nothing else: no board, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging or plastic bags; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-st-eggs"></a>

## ۱۳. تخم‌مرغ

- **نام فایل:** `st_eggs.png` (یا `st_eggs.jpg`)
- **محل نمایش:** منوی بخارپز (۲۰۰)، تنظیم پخت (۱۹۰)، حین پخت (۸۰)
- **الان به‌جایش:** `pr_keepwarm` (عکس روتاری)

```text
Create one ultra-realistic studio food photograph: steamed eggs.

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
Three steamed eggs in a small group: two whole eggs in light-brown shells, and one egg cut in half lengthwise in front of them, showing a firm white and a bright, soft-set golden-orange yolk.
- A few tiny flakes of sea salt and black pepper on the cut yolk.
Colours: warm light brown, clean white and golden orange.

STYLE:
Ultra-realistic, high-end studio food photograph for the steam-cooking menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. The food looks gently steamed: moist, tender and fresh, with bright natural colours and a light natural sheen, never browned or fried. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of this menu and of the recipe menu look like one photo series by the same photographer.

CAMERA:
Three-quarter view from about 35 degrees above, 90 mm macro lens, food perfectly centred. Focus-stacked so the whole subject is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 200 x 200 px in the menu and only 80 x 80 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging or plastic bags; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-st-reheat"></a>

## ۱۴. گرم کردن غذا

- **نام فایل:** `st_reheat.png` (یا `st_reheat.jpg`)
- **محل نمایش:** منوی بخارپز (۲۰۰)، تنظیم پخت (۱۹۰)، حین پخت (۸۰)
- **الان به‌جایش:** `pr_keepwarm` (عکس روتاری)

```text
Create one ultra-realistic studio food photograph: a freshly reheated plate of food.

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One round, white porcelain plate with a neat, freshly reheated home-style meal: a dome of fluffy white rice, a portion of tender chicken stew in a glossy golden-brown sauce, and a few bright steamed green beans and carrot slices.
- Everything looks moist and freshly cooked, never dried out.
Colours: white, golden brown, green and orange.

STYLE:
Ultra-realistic, high-end studio food photograph for the steam-cooking menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. The food looks gently steamed: moist, tender and fresh, with bright natural colours and a light natural sheen, never browned or fried. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of this menu and of the recipe menu look like one photo series by the same photographer.

CAMERA:
Three-quarter view from about 35 degrees above, 90 mm macro lens, food perfectly centred. Focus-stacked so the whole subject is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 200 x 200 px in the menu and only 80 x 80 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. The food sits on one simple round white porcelain plate, which is part of the subject. Nothing else: no board, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging or plastic bags; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-st-dough"></a>

## ۱۵. ورآوردن خمیر

- **نام فایل:** `st_dough.png` (یا `st_dough.jpg`)
- **محل نمایش:** منوی بخارپز (۲۰۰)، تنظیم پخت (۱۹۰)، حین پخت (۸۰)
- **الان به‌جایش:** `pr_dough` (عکس روتاری)

```text
Create one ultra-realistic studio food photograph: a ball of risen bread dough.

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One large, smooth, round ball of raw bread dough that has risen beautifully: domed, soft and airy, with a light dusting of flour and a shallow cross cut on top that has opened slightly.
- Its surface is smooth and slightly satin, pale cream in colour.
Colours: pale cream and white flour.

STYLE:
Ultra-realistic, high-end studio food photograph for the steam-cooking menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. The food looks gently steamed: moist, tender and fresh, with bright natural colours and a light natural sheen, never browned or fried. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All pictures of this menu and of the recipe menu look like one photo series by the same photographer.

CAMERA:
Three-quarter view from about 35 degrees above, 90 mm macro lens, food perfectly centred. Focus-stacked so the whole subject is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 200 x 200 px in the menu and only 80 x 80 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging or plastic bags; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

---

# یخ‌زدایی (Defrost)

عکس واقعی غذای خام و یخ‌زده: یک لایه‌ی برفک سفید و ظریف روی غذا، ولی رنگ و شکلش واضح بماند. نور کمی سرد است تا حس یخ بدهد.

<a id="p-df-meat"></a>

## ۱۶. گوشت قرمز

- **نام فایل:** `df_meat.png` (یا `df_meat.jpg`)
- **محل نمایش:** منوی یخ‌زدایی (۲۰۰ پیکسل)، تنظیم پخت (۱۹۰)، حین پخت (۸۰)
- **الان به‌جایش:** `pr_defrost` (عکس روتاری)

```text
Create one ultra-realistic studio food photograph: a frozen raw beef steak.

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One thick raw beef steak (rib-eye shape) lying flat, deep red with fine white marbling, completely frozen.
- A fine, even layer of white frost crystals covers the top and the edges; a few small ice crystals sparkle on it, but the red meat and the marbling stay clearly visible.
Colours: deep red, white marbling and icy white frost.

STYLE:
Ultra-realistic, high-end studio food photograph for the defrost menu of a luxury built-in oven. It must look like a real photograph of raw, deep-frozen food, not an illustration, not plastic and not CGI. The food is clearly frozen: a fine, even layer of white frost crystals covers the surface and the edges, with a few small ice crystals, while the colour and the shape of the food stay clearly visible under the frost. It looks clean, fresh and high quality, never dirty, freezer-burnt or wrapped. All pictures of this menu look like one photo series by the same photographer.

CAMERA:
Exact top-down view (90 degrees, flat lay), 90 mm macro lens, food perfectly centred and parallel to the camera. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large cool-neutral softbox from the upper left (about 10 o'clock, 6000 K) that makes the frost crystals sparkle softly, a soft frontal fill so no side of the food sinks into black, and a thin cool rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas. Natural colours with a slightly cool, icy feel.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 200 x 200 px in the menu and only 80 x 80 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging or plastic bags; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-df-poultry"></a>

## ۱۷. مرغ

- **نام فایل:** `df_poultry.png` (یا `df_poultry.jpg`)
- **محل نمایش:** منوی یخ‌زدایی (۲۰۰)، تنظیم پخت (۱۹۰)، حین پخت (۸۰)
- **الان به‌جایش:** `rec_chicken` (عکس روتاری)

```text
Create one ultra-realistic studio food photograph: a frozen raw whole chicken.

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One whole raw chicken, trussed, lying breast up, completely frozen.
- Pale pink-cream skin covered with a fine, even layer of white frost crystals, with a few small ice crystals on the breast and drumsticks; the shape of the chicken stays clearly recognisable.
Colours: pale pink-cream and icy white frost.

STYLE:
Ultra-realistic, high-end studio food photograph for the defrost menu of a luxury built-in oven. It must look like a real photograph of raw, deep-frozen food, not an illustration, not plastic and not CGI. The food is clearly frozen: a fine, even layer of white frost crystals covers the surface and the edges, with a few small ice crystals, while the colour and the shape of the food stay clearly visible under the frost. It looks clean, fresh and high quality, never dirty, freezer-burnt or wrapped. All pictures of this menu look like one photo series by the same photographer.

CAMERA:
Three-quarter view from about 35 degrees above, 90 mm macro lens, food perfectly centred. Focus-stacked so the whole subject is sharp from front to back (no blurred areas).

LIGHTING:
Large cool-neutral softbox from the upper left (about 10 o'clock, 6000 K) that makes the frost crystals sparkle softly, a soft frontal fill so no side of the food sinks into black, and a thin cool rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas. Natural colours with a slightly cool, icy feel.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 200 x 200 px in the menu and only 80 x 80 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging or plastic bags; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-df-fish"></a>

## ۱۸. ماهی و میگو

- **نام فایل:** `df_fish.png` (یا `df_fish.jpg`)
- **محل نمایش:** منوی یخ‌زدایی (۲۰۰)، تنظیم پخت (۱۹۰)، حین پخت (۸۰)
- **الان به‌جایش:** `rec_fish` (عکس روتاری)

```text
Create one ultra-realistic studio food photograph: frozen raw fish and prawns.

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One frozen raw salmon fillet lying diagonally, with exactly 4 frozen raw prawns (grey-blue, shell on, curled) arranged next to it in a neat group.
- Everything is covered with a fine, even layer of white frost crystals and a few small ice crystals; the orange salmon flesh and the prawn shapes stay clearly visible.
Colours: coral orange, grey-blue and icy white frost.

STYLE:
Ultra-realistic, high-end studio food photograph for the defrost menu of a luxury built-in oven. It must look like a real photograph of raw, deep-frozen food, not an illustration, not plastic and not CGI. The food is clearly frozen: a fine, even layer of white frost crystals covers the surface and the edges, with a few small ice crystals, while the colour and the shape of the food stay clearly visible under the frost. It looks clean, fresh and high quality, never dirty, freezer-burnt or wrapped. All pictures of this menu look like one photo series by the same photographer.

CAMERA:
Exact top-down view (90 degrees, flat lay), 90 mm macro lens, food perfectly centred and parallel to the camera. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large cool-neutral softbox from the upper left (about 10 o'clock, 6000 K) that makes the frost crystals sparkle softly, a soft frontal fill so no side of the food sinks into black, and a thin cool rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas. Natural colours with a slightly cool, icy feel.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 200 x 200 px in the menu and only 80 x 80 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging or plastic bags; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-df-bread"></a>

## ۱۹. نان

- **نام فایل:** `df_bread.png` (یا `df_bread.jpg`)
- **محل نمایش:** منوی یخ‌زدایی (۲۰۰)، تنظیم پخت (۱۹۰)، حین پخت (۸۰)
- **الان به‌جایش:** `rec_bread` (عکس روتاری)

```text
Create one ultra-realistic studio food photograph: a frozen loaf of bread.

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One round, golden-brown artisan bread loaf with a scored top, frozen.
- A fine, even layer of white frost crystals dusts the crust and the scoring, with a few small ice crystals; the golden crust stays clearly visible beneath.
Colours: golden brown and icy white frost.

STYLE:
Ultra-realistic, high-end studio food photograph for the defrost menu of a luxury built-in oven. It must look like a real photograph of raw, deep-frozen food, not an illustration, not plastic and not CGI. The food is clearly frozen: a fine, even layer of white frost crystals covers the surface and the edges, with a few small ice crystals, while the colour and the shape of the food stay clearly visible under the frost. It looks clean, fresh and high quality, never dirty, freezer-burnt or wrapped. All pictures of this menu look like one photo series by the same photographer.

CAMERA:
Three-quarter view from about 35 degrees above, 90 mm macro lens, food perfectly centred. Focus-stacked so the whole subject is sharp from front to back (no blurred areas).

LIGHTING:
Large cool-neutral softbox from the upper left (about 10 o'clock, 6000 K) that makes the frost crystals sparkle softly, a soft frontal fill so no side of the food sinks into black, and a thin cool rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas. Natural colours with a slightly cool, icy feel.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 200 x 200 px in the menu and only 80 x 80 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging or plastic bags; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-df-cake"></a>

## ۲۰. کیک و شیرینی

- **نام فایل:** `df_cake.png` (یا `df_cake.jpg`)
- **محل نمایش:** منوی یخ‌زدایی (۲۰۰)، تنظیم پخت (۱۹۰)، حین پخت (۸۰)
- **الان به‌جایش:** `rec_cake` (عکس روتاری)

```text
Create one ultra-realistic studio food photograph: a frozen slice of cake and frozen pastries.

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One triangular slice of layered sponge cake with cream filling standing upright, with two small frozen croissants next to it in a neat group.
- Everything is covered with a fine, even layer of white frost crystals and a few small ice crystals; the cake layers and the golden croissants stay clearly visible.
Colours: soft gold, cream white and icy white frost.

STYLE:
Ultra-realistic, high-end studio food photograph for the defrost menu of a luxury built-in oven. It must look like a real photograph of raw, deep-frozen food, not an illustration, not plastic and not CGI. The food is clearly frozen: a fine, even layer of white frost crystals covers the surface and the edges, with a few small ice crystals, while the colour and the shape of the food stay clearly visible under the frost. It looks clean, fresh and high quality, never dirty, freezer-burnt or wrapped. All pictures of this menu look like one photo series by the same photographer.

CAMERA:
Three-quarter view from about 35 degrees above, 90 mm macro lens, food perfectly centred. Focus-stacked so the whole subject is sharp from front to back (no blurred areas).

LIGHTING:
Large cool-neutral softbox from the upper left (about 10 o'clock, 6000 K) that makes the frost crystals sparkle softly, a soft frontal fill so no side of the food sinks into black, and a thin cool rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas. Natural colours with a slightly cool, icy feel.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture, crisp clean edge between the food and the black. It is shown at about 200 x 200 px in the menu and only 80 x 80 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam or vapour, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, badly burnt food, crumbs or herbs scattered around the food, packaging or plastic bags; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

---

# آیکون‌های تنظیمات

پیکتوگرام‌های تخت و ساده، مثل آیکون‌های ریز روتاری. در فهرست تنظیمات حدود ۳۲ پیکسل نشان داده می‌شوند، پس باید خیلی ساده باشند. سه تای اول (زبان، ساعت، تاریخ) همان پرامت‌های روتاری‌اند؛ اگر برای روتاری ساختید، همان عکس‌ها را اینجا هم بگذارید.

<a id="p-set-lang"></a>

## ۲۱. زبان

- **نام فایل:** `set_lang.png` (یا `set_lang.jpg`)
- **محل نمایش:** تنظیمات، ۳۲ پیکسل
- **الان به‌جایش:** آیکون کدی فعلی

```text
Create one bold, minimal interface pictogram: a globe, meaning "language".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One simple globe made only of lines, perfectly symmetrical left-right and top-bottom.
- One large white circle as the outline of the globe.
- One white vertical ellipse in its centre that touches the circle exactly at the top and bottom. Its width is about 42% of the circle's width.
- Two straight horizontal teal lines that cross the globe, one above the centre and one below it at equal distances. They end exactly at the inside edge of the circle. The lines are meant to cross the ellipse.
All spaces between the lines stay open and black. No continents, no stand, no speech bubble, no letters and no flags.

STYLE:
Bold minimalist pictogram from the interface of a luxury built-in oven. Pure flat 2D vector look, straight front view, no perspective, no 3D, no bevel, no texture and no lighting effects. It is displayed extremely small (28 x 28 px), so simplicity matters more than detail: only the few shapes listed in the subject section, nothing else.

LINE AND SHAPE RULES (the subject section wins if it says something different):
- All lines have one single uniform thickness of about 6 to 7% of the image width, with fully round caps and smooth round joins.
- Every gap between two separate shapes is at least as wide as one line, so nothing merges when the icon is scaled down.
- Geometry is mathematically clean: true circles, straight lines, exact symmetry where described, optically centred.
- Solid, fully opaque, evenly filled colours: no gradients, no outlines around the lines, no glow, no shadow.

COLOURS (use only these):
- White #EEF1F5 for the circle and the ellipse
- Brand teal #0FA99C for the two horizontal lines

QUALITY:
Looks like a professionally drawn vector icon exported to a bitmap: razor-sharp edges, perfect anti-aliasing, high contrast against the black.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; 3D effects, gradients, shadows, thin hairlines, sketchy or hand-drawn lines, decorative extras; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-set-clock"></a>

## ۲۲. ساعت

- **نام فایل:** `set_clock.png` (یا `set_clock.jpg`)
- **محل نمایش:** تنظیمات، ۳۲ پیکسل
- **الان به‌جایش:** آیکون کدی فعلی

```text
Create one bold, minimal interface pictogram: a wall clock, meaning "set the clock".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One simple round clock.
- One large, perfect white circle as the outline, with a pure black inside.
- Two teal hands that join smoothly in the exact centre. The long hand points straight up (12 o'clock) and reaches about 60% of the inner radius. The shorter hand points right and slightly down (4 o'clock) and reaches about 45% of the inner radius.
No numbers, no hour marks, no second hand, no extra centre dot, no bells, no buttons and no feet, so it cannot be mistaken for an alarm clock or a stopwatch.

STYLE:
Bold minimalist pictogram from the interface of a luxury built-in oven. Pure flat 2D vector look, straight front view, no perspective, no 3D, no bevel, no texture and no lighting effects. It is displayed extremely small (28 x 28 px), so simplicity matters more than detail: only the few shapes listed in the subject section, nothing else.

LINE AND SHAPE RULES (the subject section wins if it says something different):
- All lines have one single uniform thickness of about 8 to 9% of the image width, with fully round caps and smooth round joins.
- Every gap between two separate shapes is at least as wide as one line, so nothing merges when the icon is scaled down.
- Geometry is mathematically clean: true circles, straight lines, exact symmetry where described, optically centred.
- Solid, fully opaque, evenly filled colours: no gradients, no outlines around the lines, no glow, no shadow.

COLOURS (use only these):
- White #EEF1F5 for the circle
- Brand teal #0FA99C for both hands

QUALITY:
Looks like a professionally drawn vector icon exported to a bitmap: razor-sharp edges, perfect anti-aliasing, high contrast against the black.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; 3D effects, gradients, shadows, thin hairlines, sketchy or hand-drawn lines, decorative extras; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-set-date"></a>

## ۲۳. تاریخ

- **نام فایل:** `set_date.png` (یا `set_date.jpg`)
- **محل نمایش:** تنظیمات، ۳۲ پیکسل
- **الان به‌جایش:** آیکون کدی فعلی

```text
Create one bold, minimal interface pictogram: a calendar page, meaning "set the date".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One simple calendar page seen straight from the front.
- Page: one white outlined square with rounded corners (corner radius about 16% of its width) and a pure black inside.
- Header: one straight white horizontal line across the full width of the page, about one third of the way down, joined to both sides.
- Binding: exactly two short vertical white lines with round ends that cross the top edge of the page, placed symmetrically at about 28% and 72% of its width. Their lower ends do not touch the header line.
- Day: below the header line, exactly one solid teal rounded square, centred in the remaining area. Its width is about 26% of the page width, and there is clear black space all around it.
No numbers, no letters, no grid and no other day squares.

STYLE:
Bold minimalist pictogram from the interface of a luxury built-in oven. Pure flat 2D vector look, straight front view, no perspective, no 3D, no bevel, no texture and no lighting effects. It is displayed extremely small (28 x 28 px), so simplicity matters more than detail: only the few shapes listed in the subject section, nothing else.

LINE AND SHAPE RULES (the subject section wins if it says something different):
- All lines have one single uniform thickness of about 7 to 8% of the image width, with fully round caps and smooth round joins.
- Every gap between two separate shapes is at least as wide as one line, so nothing merges when the icon is scaled down.
- Geometry is mathematically clean: true circles, straight lines, exact symmetry where described, optically centred.
- Solid, fully opaque, evenly filled colours: no gradients, no outlines around the lines, no glow, no shadow.

COLOURS (use only these):
- White #EEF1F5 for the page, header line and binding
- Brand teal #0FA99C for the single day square

QUALITY:
Looks like a professionally drawn vector icon exported to a bitmap: razor-sharp edges, perfect anti-aliasing, high contrast against the black.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; 3D effects, gradients, shadows, thin hairlines, sketchy or hand-drawn lines, decorative extras; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-set-bright"></a>

## ۲۴. روشنایی صفحه

- **نام فایل:** `set_bright.png` (یا `set_bright.jpg`)
- **محل نمایش:** تنظیمات، ۳۲ پیکسل
- **الان به‌جایش:** آیکون کدی فعلی

```text
Create one bold, minimal interface pictogram: a sun, meaning "screen brightness".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One simple sun.
- One solid teal filled circle in the exact centre, about 34% of the image width.
- Exactly 8 short white straight rays with round caps around it, evenly spaced every 45 degrees, starting with one pointing straight up. Every ray has the same length (about 12% of the image width) and the same clear gap to the circle.
No face, no glow, no extra rays.

STYLE:
Bold minimalist pictogram from the interface of a luxury built-in oven. Pure flat 2D vector look, straight front view, no perspective, no 3D, no bevel, no texture and no lighting effects. It is displayed very small (about 32 x 32 px), so simplicity matters more than detail: only the few shapes listed in the subject section, nothing else.

LINE AND SHAPE RULES (the subject section wins if it says something different):
- All lines have one single uniform thickness of about 8 to 9% of the image width, with fully round caps and smooth round joins.
- Every gap between two separate shapes is at least as wide as one line, so nothing merges when the icon is scaled down.
- Geometry is mathematically clean: true circles, straight lines, exact symmetry where described, optically centred.
- Solid, fully opaque, evenly filled colours: no gradients, no outlines around the lines, no glow, no shadow.

COLOURS (use only these):
- Brand teal #0FA99C for the centre circle
- White #EEF1F5 for the 8 rays

QUALITY:
Looks like a professionally drawn vector icon exported to a bitmap: razor-sharp edges, perfect anti-aliasing, high contrast against the black.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; 3D effects, gradients, shadows, thin hairlines, sketchy or hand-drawn lines, decorative extras; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-set-sound"></a>

## ۲۵. صدا

- **نام فایل:** `set_sound.png` (یا `set_sound.jpg`)
- **محل نمایش:** تنظیمات، ۳۲ پیکسل
- **الان به‌جایش:** آیکون کدی فعلی

```text
Create one bold, minimal interface pictogram: a loudspeaker, meaning "sound volume".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One simple loudspeaker seen from the side, pointing right.
- On the left: one solid white speaker shape: a small rounded square joined to a wider cone that opens to the right.
- On the right: exactly two teal curved sound-wave arcs, centred on the speaker's axis, the second one larger than the first, with an even clear gap between the speaker and the arcs and between the two arcs.
No musical notes, no extra waves, no slash.

STYLE:
Bold minimalist pictogram from the interface of a luxury built-in oven. Pure flat 2D vector look, straight front view, no perspective, no 3D, no bevel, no texture and no lighting effects. It is displayed very small (about 32 x 32 px), so simplicity matters more than detail: only the few shapes listed in the subject section, nothing else.

LINE AND SHAPE RULES (the subject section wins if it says something different):
- All lines have one single uniform thickness of about 8 to 9% of the image width, with fully round caps and smooth round joins.
- Every gap between two separate shapes is at least as wide as one line, so nothing merges when the icon is scaled down.
- Geometry is mathematically clean: true circles, straight lines, exact symmetry where described, optically centred.
- Solid, fully opaque, evenly filled colours: no gradients, no outlines around the lines, no glow, no shadow.

COLOURS (use only these):
- White #EEF1F5 for the speaker
- Brand teal #0FA99C for the two sound waves

QUALITY:
Looks like a professionally drawn vector icon exported to a bitmap: razor-sharp edges, perfect anti-aliasing, high contrast against the black.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; 3D effects, gradients, shadows, thin hairlines, sketchy or hand-drawn lines, decorative extras; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-set-unit"></a>

## ۲۶. واحد دما

- **نام فایل:** `set_unit.png` (یا `set_unit.jpg`)
- **محل نمایش:** تنظیمات، ۳۲ پیکسل
- **الان به‌جایش:** آیکون کدی فعلی

```text
Create one bold, minimal interface pictogram: a thermometer with a small arrow pair, meaning "temperature unit".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One simple thermometer standing upright, slightly left of centre, with a small two-way arrow on its right.
- Thermometer: one white rounded vertical tube outline ending at the bottom in a round bulb outline. Inside it, a solid teal fill in the bulb and up to the middle of the tube.
- Two-way arrow: on the right of the thermometer, two short white horizontal arrows stacked above each other, the upper one pointing right and the lower one pointing left, with a clear gap between them.
No numbers, no letters (no C or F), no scale marks.

STYLE:
Bold minimalist pictogram from the interface of a luxury built-in oven. Pure flat 2D vector look, straight front view, no perspective, no 3D, no bevel, no texture and no lighting effects. It is displayed very small (about 32 x 32 px), so simplicity matters more than detail: only the few shapes listed in the subject section, nothing else.

LINE AND SHAPE RULES (the subject section wins if it says something different):
- All lines have one single uniform thickness of about 8 to 9% of the image width, with fully round caps and smooth round joins.
- Every gap between two separate shapes is at least as wide as one line, so nothing merges when the icon is scaled down.
- Geometry is mathematically clean: true circles, straight lines, exact symmetry where described, optically centred.
- Solid, fully opaque, evenly filled colours: no gradients, no outlines around the lines, no glow, no shadow.

COLOURS (use only these):
- White #EEF1F5 for the thermometer outline and the arrows
- Brand teal #0FA99C for the fill inside the thermometer

QUALITY:
Looks like a professionally drawn vector icon exported to a bitmap: razor-sharp edges, perfect anti-aliasing, high contrast against the black.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; 3D effects, gradients, shadows, thin hairlines, sketchy or hand-drawn lines, decorative extras; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-set-lock"></a>

## ۲۷. قفل کودک

- **نام فایل:** `set_lock.png` (یا `set_lock.jpg`)
- **محل نمایش:** تنظیمات، ۳۲ پیکسل
- **الان به‌جایش:** آیکون کدی فعلی

```text
Create one bold, minimal interface pictogram: a closed padlock, meaning "child lock".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One simple closed padlock, perfectly symmetric.
- Body: one solid teal rounded rectangle, a little wider than tall, in the lower 55% of the icon.
- Shackle: one thick white upside-down U above the body, both legs entering the top of the body, centred.
- Keyhole: one small black circle with a short black slot below it, centred on the body (cut out of the teal).
No key, no extra marks.

STYLE:
Bold minimalist pictogram from the interface of a luxury built-in oven. Pure flat 2D vector look, straight front view, no perspective, no 3D, no bevel, no texture and no lighting effects. It is displayed very small (about 32 x 32 px), so simplicity matters more than detail: only the few shapes listed in the subject section, nothing else.

LINE AND SHAPE RULES (the subject section wins if it says something different):
- All lines have one single uniform thickness of about 8 to 9% of the image width, with fully round caps and smooth round joins.
- Every gap between two separate shapes is at least as wide as one line, so nothing merges when the icon is scaled down.
- Geometry is mathematically clean: true circles, straight lines, exact symmetry where described, optically centred.
- Solid, fully opaque, evenly filled colours: no gradients, no outlines around the lines, no glow, no shadow.

COLOURS (use only these):
- Brand teal #0FA99C for the body
- White #EEF1F5 for the shackle
- Black #000000 only for the keyhole cut-out

QUALITY:
Looks like a professionally drawn vector icon exported to a bitmap: razor-sharp edges, perfect anti-aliasing, high contrast against the black.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; 3D effects, gradients, shadows, thin hairlines, sketchy or hand-drawn lines, decorative extras; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-set-descale"></a>

## ۲۸. رسوب‌زدایی

- **نام فایل:** `set_descale.png` (یا `set_descale.jpg`)
- **محل نمایش:** تنظیمات (۳۲ پیکسل)، صفحه‌ی تأیید رسوب‌زدایی (۱۰۰)
- **الان به‌جایش:** آیکون کدی فعلی

```text
Create one bold, minimal interface pictogram: a water drop with a sparkle, meaning "descale the steam system".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One large water drop with a small sparkle beside it.
- Drop: one white drop outline (round bottom, pointed top), centred slightly left, with a pure black inside. Inside the drop, one short teal curved line along its lower-left inner side, as a reflection.
- Sparkle: one solid teal four-pointed star in the upper-right area, outside the drop, with a clear gap to it, about 22% of the image width.
No bubbles, no extra drops, no tap.

STYLE:
Bold minimalist pictogram from the interface of a luxury built-in oven. Pure flat 2D vector look, straight front view, no perspective, no 3D, no bevel, no texture and no lighting effects. It is displayed very small (about 32 x 32 px), so simplicity matters more than detail: only the few shapes listed in the subject section, nothing else.

LINE AND SHAPE RULES (the subject section wins if it says something different):
- All lines have one single uniform thickness of about 8 to 9% of the image width, with fully round caps and smooth round joins.
- Every gap between two separate shapes is at least as wide as one line, so nothing merges when the icon is scaled down.
- Geometry is mathematically clean: true circles, straight lines, exact symmetry where described, optically centred.
- Solid, fully opaque, evenly filled colours: no gradients, no outlines around the lines, no glow, no shadow.

COLOURS (use only these):
- White #EEF1F5 for the drop outline
- Brand teal #0FA99C for the reflection line and the sparkle

QUALITY:
Looks like a professionally drawn vector icon exported to a bitmap: razor-sharp edges, perfect anti-aliasing, high contrast against the black.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; 3D effects, gradients, shadows, thin hairlines, sketchy or hand-drawn lines, decorative extras; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-set-reset"></a>

## ۲۹. بازنشانی کارخانه

- **نام فایل:** `set_reset.png` (یا `set_reset.jpg`)
- **محل نمایش:** تنظیمات، ۳۲ پیکسل
- **الان به‌جایش:** آیکون کدی فعلی

```text
Create one bold, minimal interface pictogram: a circular arrow, meaning "factory reset".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One simple circular arrow, turning anticlockwise.
- One white arc covering about 300 degrees of a circle, with the opening at the top right.
- At its upper end, one solid teal arrowhead pointing anticlockwise along the circle.
- In the exact centre of the circle, one small solid teal dot.
No numbers, no clock hands, no second arrow.

STYLE:
Bold minimalist pictogram from the interface of a luxury built-in oven. Pure flat 2D vector look, straight front view, no perspective, no 3D, no bevel, no texture and no lighting effects. It is displayed very small (about 32 x 32 px), so simplicity matters more than detail: only the few shapes listed in the subject section, nothing else.

LINE AND SHAPE RULES (the subject section wins if it says something different):
- All lines have one single uniform thickness of about 8 to 9% of the image width, with fully round caps and smooth round joins.
- Every gap between two separate shapes is at least as wide as one line, so nothing merges when the icon is scaled down.
- Geometry is mathematically clean: true circles, straight lines, exact symmetry where described, optically centred.
- Solid, fully opaque, evenly filled colours: no gradients, no outlines around the lines, no glow, no shadow.

COLOURS (use only these):
- White #EEF1F5 for the arc
- Brand teal #0FA99C for the arrowhead and the centre dot

QUALITY:
Looks like a professionally drawn vector icon exported to a bitmap: razor-sharp edges, perfect anti-aliasing, high contrast against the black.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; 3D effects, gradients, shadows, thin hairlines, sketchy or hand-drawn lines, decorative extras; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

---

# آیکون‌های کوچک

آیکون‌های دکمه‌ها و پنجره‌ها. «بخار» و «آب» سه‌بعدی و هم‌خانواده‌ی آیکون‌های دما و زمان روتاری‌اند. «شروع فوری» و «شروع با تأخیر» همان پرامت‌های روتاری را دارند.

<a id="p-ic-steam"></a>

## ۳۰. میزان بخار

- **نام فایل:** `ic_steam.png` (یا `ic_steam.jpg`)
- **محل نمایش:** دکمه‌ی میزان بخار در تنظیم پخت، صفحه‌ی بخار (۱۰۰ پیکسل)
- **الان به‌جایش:** آیکون کدی فعلی

```text
Create one premium 3D interface icon: three rising steam wisps, meaning "steam level".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
Exactly three vertical, gently S-shaped steam wisps standing side by side, the middle one slightly taller, evenly spaced and left-right balanced.
- Each wisp is one thick, smooth, solid tube with rounded ends in glossy pale ice-blue enamel #BFE9FF, shading to #7FC4E6 on its sides, with a very faint cool glow (at most 3% of the image width).
- Below them, one thick horizontal white ceramic bar with rounded ends, slightly wider than the three wisps together, separated from them by a clear black gap.
The wisps are solid sculpted shapes, not real steam, smoke or clouds.

STYLE:
Premium 3D icon for the full-colour touch display of a luxury built-in oven. Calm, modern, expensive and minimal, like the icon set of a high-end European appliance brand. Sculpted from a few thick, simple volumes with generous rounded bevels (like precision-cast ceramic). Every part is chunky: unless the subject section says otherwise, no part is thinner than 5% of the image width.

MATERIALS AND COLOURS (use only these unless the subject section names another colour):
- Main body: satin warm-white ceramic, #EEF1F5, shading softly to cool light grey #AEB6BF on the sides that turn away from the light. It must never go darker than #7C858F on the outline, so the shape stays clearly readable on black.
- Accent: smooth polished teal enamel, #0FA99C, with lighter teal #5FD8CC on its highlights. Teal is the brand colour and is used only on the parts named in the subject section.

CAMERA:
Straight front view, 100 mm lens, almost orthographic, level and not rotated, tilted down by about 5 degrees so only a thin sliver of the top faces is visible. No dramatic perspective. All icons of this set share this camera.

LIGHTING:
One very large softbox from the upper left, a weaker soft fill from the right, and a thin crisp neutral rim light that runs around the complete outline, so every edge separates from the black. Soft, controlled highlights; no harsh hot spots and no reflections of a studio or room.

QUALITY:
Physically based render, clean smooth surfaces, razor-sharp silhouette, perfect anti-aliasing, crisp focus everywhere (no depth of field). It is shown at about 100 to 150 px on the device, so it must be recognised in less than one second at that size.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. The only light allowed outside the subject is the small soft glow described above; it must fade fully to #000000 well before the edges of the image. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; thin or fragile details, busy textures, scratches, chrome mirror reflections, black or dark outer surfaces; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-ic-water"></a>

## ۳۱. مخزن آب

- **نام فایل:** `ic_water.png` (یا `ic_water.jpg`)
- **محل نمایش:** پنجره‌ی «مخزن آب را پر کنید» (۱۰۰ پیکسل)
- **الان به‌جایش:** آیکون کدی فعلی

```text
Create one premium 3D interface icon: a water tank with a drop, meaning "fill the water tank".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One small rounded water tank seen from the front, with a big water drop above it.
- Tank: one chunky rounded rectangle in white ceramic, a little wider than tall, in the lower 55% of the icon. Its front is a window showing glossy teal water #0FA99C filling the lower 60%, with a gently wavy surface line.
- Drop: one large glossy teal drop (round bottom, pointed top) centred above the tank, separated from it by a clear black gap, falling into it.
No tap, no pipes, no text, no scale marks.

STYLE:
Premium 3D icon for the full-colour touch display of a luxury built-in oven. Calm, modern, expensive and minimal, like the icon set of a high-end European appliance brand. Sculpted from a few thick, simple volumes with generous rounded bevels (like precision-cast ceramic). Every part is chunky: unless the subject section says otherwise, no part is thinner than 5% of the image width.

MATERIALS AND COLOURS (use only these unless the subject section names another colour):
- Main body: satin warm-white ceramic, #EEF1F5, shading softly to cool light grey #AEB6BF on the sides that turn away from the light. It must never go darker than #7C858F on the outline, so the shape stays clearly readable on black.
- Accent: smooth polished teal enamel, #0FA99C, with lighter teal #5FD8CC on its highlights. Teal is the brand colour and is used only on the parts named in the subject section.

CAMERA:
Straight front view, 100 mm lens, almost orthographic, level and not rotated, tilted down by about 5 degrees so only a thin sliver of the top faces is visible. No dramatic perspective. All icons of this set share this camera.

LIGHTING:
One very large softbox from the upper left, a weaker soft fill from the right, and a thin crisp neutral rim light that runs around the complete outline, so every edge separates from the black. Soft, controlled highlights; no harsh hot spots and no reflections of a studio or room.

QUALITY:
Physically based render, clean smooth surfaces, razor-sharp silhouette, perfect anti-aliasing, crisp focus everywhere (no depth of field). It is shown at about 100 to 150 px on the device, so it must be recognised in less than one second at that size.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; thin or fragile details, busy textures, scratches, chrome mirror reflections, black or dark outer surfaces; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-ic-heart"></a>

## ۳۲. افزودن به مورد علاقه

- **نام فایل:** `ic_heart.png` (یا `ic_heart.jpg`)
- **محل نمایش:** صفحه‌ی پایان پخت، دکمه‌ی «افزودن به مورد علاقه» (۷۰ پیکسل)
- **الان به‌جایش:** آیکون کدی فعلی

```text
Create one premium 3D interface icon: a heart, meaning "add to favourites".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One single chunky, perfectly symmetric heart in glossy teal enamel #0FA99C with lighter teal #5FD8CC highlights, sculpted with generous rounded bevels, slightly puffy like a soft cushion.
- One small white ceramic plus sign (+) in a small round white badge at the heart's lower right, overlapping its edge slightly, with a thin black gap around the badge.
Nothing else.

STYLE:
Premium 3D icon for the full-colour touch display of a luxury built-in oven. Calm, modern, expensive and minimal, like the icon set of a high-end European appliance brand. Sculpted from a few thick, simple volumes with generous rounded bevels (like precision-cast ceramic). Every part is chunky: unless the subject section says otherwise, no part is thinner than 5% of the image width.

MATERIALS AND COLOURS (use only these unless the subject section names another colour):
- Main body: satin warm-white ceramic, #EEF1F5, shading softly to cool light grey #AEB6BF on the sides that turn away from the light. It must never go darker than #7C858F on the outline, so the shape stays clearly readable on black.
- Accent: smooth polished teal enamel, #0FA99C, with lighter teal #5FD8CC on its highlights. Teal is the brand colour and is used only on the parts named in the subject section.

CAMERA:
Straight front view, 100 mm lens, almost orthographic, level and not rotated, tilted down by about 5 degrees so only a thin sliver of the top faces is visible. No dramatic perspective. All icons of this set share this camera.

LIGHTING:
One very large softbox from the upper left, a weaker soft fill from the right, and a thin crisp neutral rim light that runs around the complete outline, so every edge separates from the black. Soft, controlled highlights; no harsh hot spots and no reflections of a studio or room.

QUALITY:
Physically based render, clean smooth surfaces, razor-sharp silhouette, perfect anti-aliasing, crisp focus everywhere (no depth of field). It is shown at about 100 to 150 px on the device, so it must be recognised in less than one second at that size.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; thin or fragile details, busy textures, scratches, chrome mirror reflections, black or dark outer surfaces; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-ic-play"></a>

## ۳۳. شروع فوری

- **نام فایل:** `ic_play.png` (یا `ic_play.jpg`)
- **محل نمایش:** زمان شروع، صفحه‌ی انتخاب «همین حالا» (۷۰ پیکسل)
- **الان به‌جایش:** آیکون کدی فعلی

```text
Create one bold, minimal interface pictogram: a play triangle, meaning "start now".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One single play triangle pointing exactly to the right.
- Shape: an equilateral triangle with three strongly rounded corners and a perfectly vertical left side. It is symmetrical above and below the horizontal axis.
- Fill: completely solid.
- Position: shifted very slightly to the right so that it looks optically centred.
No circle or button around it, no outline, no second triangle and no motion lines.

STYLE:
Bold minimalist pictogram from the interface of a luxury built-in oven. Pure flat 2D vector look, straight front view, no perspective, no 3D, no bevel, no texture and no lighting effects. It is displayed extremely small (28 x 28 px), so simplicity matters more than detail: only the few shapes listed in the subject section, nothing else.

LINE AND SHAPE RULES (the subject section wins if it says something different):
- All lines have one single uniform thickness of about 8 to 9% of the image width, with fully round caps and smooth round joins.
- Every gap between two separate shapes is at least as wide as one line, so nothing merges when the icon is scaled down.
- Geometry is mathematically clean: true circles, straight lines, exact symmetry where described, optically centred.
- Solid, fully opaque, evenly filled colours: no gradients, no outlines around the lines, no glow, no shadow.

COLOURS (use only these):
- Brand teal #0FA99C for the whole triangle

QUALITY:
Looks like a professionally drawn vector icon exported to a bitmap: razor-sharp edges, perfect anti-aliasing, high contrast against the black.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 68% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; 3D effects, gradients, shadows, thin hairlines, sketchy or hand-drawn lines, decorative extras; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-ic-delay"></a>

## ۳۴. شروع با تأخیر

- **نام فایل:** `ic_delay.png` (یا `ic_delay.jpg`)
- **محل نمایش:** زمان شروع، صفحه‌ی انتخاب «با تأخیر» (۷۰ پیکسل)
- **الان به‌جایش:** آیکون کدی فعلی

```text
Create one bold, minimal interface pictogram: a clock with a dashed outline, meaning "delayed start".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One simple round clock whose outline is dashed, to show waiting.
- Outline: one large, perfect circle made of exactly 8 identical, thick, curved white dashes with round ends. They are spaced evenly and symmetrically, with one gap exactly at the top. Each visible black gap, measured between the round ends, is about as wide as one line.
- Hands: two teal hands join smoothly in the exact centre. The long hand points straight up and reaches about 50% of the circle's radius. The shorter hand points right and slightly down (4 o'clock) and reaches about 40% of the radius.
The inside of the circle is otherwise pure black. No numbers, no hour marks, no arrow and no hourglass.

STYLE:
Bold minimalist pictogram from the interface of a luxury built-in oven. Pure flat 2D vector look, straight front view, no perspective, no 3D, no bevel, no texture and no lighting effects. It is displayed extremely small (28 x 28 px), so simplicity matters more than detail: only the few shapes listed in the subject section, nothing else.

LINE AND SHAPE RULES (the subject section wins if it says something different):
- All lines have one single uniform thickness of about 8 to 9% of the image width, with fully round caps and smooth round joins.
- Every gap between two separate shapes is at least as wide as one line, so nothing merges when the icon is scaled down.
- Geometry is mathematically clean: true circles, straight lines, exact symmetry where described, optically centred.
- Solid, fully opaque, evenly filled colours: no gradients, no outlines around the lines, no glow, no shadow.

COLOURS (use only these):
- White #EEF1F5 for the 8 dashes
- Brand teal #0FA99C for both hands

QUALITY:
Looks like a professionally drawn vector icon exported to a bitmap: razor-sharp edges, perfect anti-aliasing, high contrast against the black.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; 3D effects, gradients, shadows, thin hairlines, sketchy or hand-drawn lines, decorative extras; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

</details>

---

<a id="fix"></a>

# پرامت‌های اصلاح

اگر عکسی تقریباً خوب بود ولی یک ایراد داشت، همان عکس را به ابزار بدهید و پرامت مناسب را بفرستید.

## پس‌زمینه کاملاً مشکی نیست

```text
Keep this image exactly as it is (same subject, same shape, same colours, same lighting, same position and size) and change only the background: make every background pixel pure solid black #000000 (RGB 0, 0, 0), from edge to edge, with no gradient, no vignette, no grey, no floor, no shadow, no reflection and no glow on the background. The four corners and all four edges must be pure #000000.
```

## تصویر خیلی کوچک است، بریده شده یا وسط نیست

```text
Keep this subject exactly as it is (same shape, same colours, same lighting) and only change its framing: perfectly centred in a square 1:1 image, filling about 80% of the width or height (whichever is larger), with clear pure black #000000 margins on every side. Nothing may touch or be cut off by the edges.
```

## جزئیات زیاد است و در اندازه‌ی کوچک خوانا نیست

```text
Simplify this image for a very small display: keep the same idea, the same colours and the same style, but remove every small detail, thin line and texture that would not be visible at 64 x 64 px. Make every remaining part thicker and bolder, with clear gaps between parts. Keep the pure black #000000 background.
```

## سبک با بقیه‌ی عکس‌های همان گروه فرق دارد

```text
Redraw this subject so that it matches the attached reference image in style: the same materials, colours, lighting, camera angle, line thickness and amount of detail. Keep the subject and its meaning from this prompt, and keep the pure black #000000 background and the square 1:1 format.
```
(عکس یکی از تصاویر خوب همان گروه را از `assets/ui` یا `image-kit/cutout` به‌عنوان مرجع ضمیمه کنید.)

## غذای یخ‌زده شبیه غذای پخته شده است

```text
Keep this food exactly as it is (same food, same shape, same position) but make it clearly raw and deep-frozen: cover its surface and edges with a fine, even layer of white frost crystals and a few small sparkling ice crystals, while the colour and the shape of the food stay clearly visible. Cool, neutral light. Keep the pure black #000000 background.
```
