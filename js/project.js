/* Default project for the Bingo touch display: cooking modes, programs and the full screen flow (nodes + edges).
   Everything here can be changed live in the editor; it is only the starting point. */
(function () {
  const A = (window.App = window.App || {});
  const L = (fa, en) => ({ fa, en });

  A.defaultProject = function () {
    return A.mirrorX({
      version: 4,
      savedAt: 0,
      meta: { name: 'MIX+ Bingo touch display' },
      settings: { lampOnCook: true, favMax: 12, maxSteps: 3 },
      start: 'standby',
      assets: {},
      saved: [],

      /* Heating modes. relays = which outputs of the power board this mode uses. steam = uses the steam generator. */
      modes: [
        { id: 'conv', name: L('پخت معمولی', 'Conventional'), desc: L('المنت بالا + پایین · کیک، نان، شیرینی', 'Top + bottom · cakes, bread'), relays: ['top', 'bottom'], temp: 180, min: 30, max: 250 },
        { id: 'fan', name: L('هوای داغ', 'Hot air'), desc: L('فن + المنت حلقوی · پخت چند طبقه', 'Fan + ring · multi-level'), relays: ['ring', 'fan'], temp: 170, min: 30, max: 250 },
        { id: 'airfry', name: L('هواپز', 'Air fry'), desc: L('گریل + حلقوی + فن پرقدرت · ترد بدون روغن', 'Grill + ring + strong fan · crispy, no oil'), relays: ['grill', 'ring', 'fan'], temp: 200, min: 150, max: 230, preheat: false },
        { id: 'pizza', name: L('پیتزا', 'Pizza'), desc: L('فن + پایین + حلقوی · کف ترد', 'Fan + bottom + ring · crispy base'), relays: ['bottom', 'ring', 'fan'], temp: 220, min: 50, max: 250 },
        { id: 'grill', name: L('گریل', 'Grill'), desc: L('گریل بالا · برشته کردن رویه', 'Top grill · browning'), relays: ['grill'], temp: 230, min: 50, max: 250 },
        { id: 'grillfan', name: L('گریل با فن', 'Fan grill'), desc: L('گریل + فن · مرغ و گوشت', 'Grill + fan · meat & poultry'), relays: ['grill', 'fan'], temp: 200, min: 50, max: 250 },
        { id: 'steamfan', name: L('بخار + هوای داغ', 'Steam + hot air'), desc: L('بخار + حلقوی + فن · نرم داخل، طلایی بیرون', 'Steam + ring + fan · juicy inside, golden outside'), relays: ['steam', 'ring', 'fan'], temp: 160, min: 100, max: 230, steam: true },
        { id: 'steam', name: L('بخارپز', 'Steam'), desc: L('فقط بخار · سبزیجات، ماهی، برنج', 'Steam only · vegetables, fish, rice'), relays: ['steam'], temp: 100, min: 35, max: 100, steam: true, preheat: false },
        { id: 'bottom', name: L('المنت پایین', 'Bottom heat'), desc: L('فقط پایین · کف کیک و پای', 'Bottom only · pies'), relays: ['bottom'], temp: 160, min: 30, max: 250 },
        { id: 'top', name: L('المنت بالا', 'Top heat'), desc: L('فقط بالا · طلایی کردن رویه', 'Top only · finishing'), relays: ['top'], temp: 180, min: 30, max: 250 },
        { id: 'defrost', name: L('یخ‌زدایی', 'Defrost'), desc: L('فقط فن، بدون حرارت', 'Fan only, no heat'), relays: ['fan'], temp: 0, min: 0, max: 0, heat: false },
      ],

      /* Ready programs, one group per main-menu card. time in minutes (0 = no timer).
         perKg = minutes per kilogram: the time follows the weight the user sets. */
      programs: [
        /* recipes: cat = filter chip of the recipe grid; desc = the story on the cooking setup */
        { id: 'bread', cat: 'bread', group: 'recipe', name: L('نان خانگی', 'Homemade bread'), mode: 'steamfan', temp: 210, time: 30, image: 'rec_bread', steam: 'low', desc: L('پوسته‌ی طلایی و ترد، مغز نرم و پفکی؛ بخار ملایم اول پخت نان را مثل نانوایی بالا می‌آورد.', 'Golden crackling crust, soft airy crumb: a breath of steam lifts it like a bakery loaf.') },
        { id: 'barbari', cat: 'bread', group: 'recipe', name: L('نان بربری', 'Barbari bread'), mode: 'conv', temp: 240, time: 14, image: 'rec_barbari', desc: L('نان کشیده‌ی ایرانی با رویه‌ی رُب و کنجد؛ حرارت بالا و پایین برای شیارهای طلایی و برشته.', 'Long Persian flatbread with a sesame glaze; top and bottom heat for deep golden ridges.') },
        { id: 'baguette', cat: 'bread', group: 'recipe', name: L('باگت', 'Baguette'), mode: 'steamfan', temp: 230, time: 22, image: 'rec_baguette', steam: 'medium', desc: L('باگت فرانسوی با پوسته‌ی شکننده که زیر دست صدا می‌دهد؛ بخار، راز براقی رویه است.', 'French baguette with a shattering crust; steam is the secret of the glossy top.') },
        { id: 'croissant', cat: 'bread', group: 'recipe', name: L('کروسان', 'Croissant'), mode: 'fan', temp: 190, time: 18, image: 'rec_croissant', desc: L('لایه‌لایه، کره‌ای و پوک؛ هوای داغ هر لایه را جدا و طلایی می‌کند.', 'Flaky, buttery layers; hot air puffs and gilds every single one.') },
        { id: 'focaccia', cat: 'bread', group: 'recipe', name: L('فوکاچا', 'Focaccia'), mode: 'conv', temp: 220, time: 22, image: 'rec_focaccia', desc: L('نان ایتالیایی با روغن زیتون، رزماری و گوجه‌گیلاسی؛ کف ترد و داخل اسفنجی.', 'Italian olive-oil bread with rosemary and cherry tomatoes; crisp base, spongy inside.') },

        { id: 'cake', cat: 'sweet', group: 'recipe', name: L('کیک اسفنجی', 'Sponge cake'), mode: 'conv', temp: 175, time: 40, image: 'rec_cake', desc: L('کیک سبک و لطیف که یکنواخت پف می‌کند؛ در فر را تا ۲۵ دقیقه‌ی اول باز نکنید.', 'Light, tender sponge that rises evenly; keep the door closed for the first 25 minutes.') },
        { id: 'cookie', cat: 'sweet', group: 'recipe', name: L('کوکی شکلاتی', 'Chocolate cookies'), mode: 'fan', temp: 170, time: 12, image: 'rec_cookie', desc: L('لبه‌های ترد و مغز نرم با تکه‌های شکلات آب‌شده؛ با فن، دو سینی هم‌زمان.', 'Crisp edges, chewy centres, melting chocolate; two trays at once with the fan.') },
        { id: 'cheesecake', cat: 'sweet', group: 'recipe', name: L('چیزکیک', 'Baked cheesecake'), mode: 'conv', temp: 160, time: 55, image: 'rec_cheesecake', desc: L('بافت مخملی و کرمی بدون ترک؛ حرارت ملایم و آرام، بعد استراحت در فر خاموش.', 'Velvety, creamy and crack-free: gentle heat, then a rest in the switched-off oven.') },
        { id: 'muffin', cat: 'sweet', group: 'recipe', name: L('مافین', 'Muffins'), mode: 'fan', temp: 180, time: 22, image: 'rec_muffin', desc: L('مافین‌های گنبدی با رویه‌ی ترک‌خورده و داخل مرطوب؛ با بلوبری یا شکلات.', 'Tall domed muffins with a crackled top and moist crumb; blueberry or chocolate.') },
        { id: 'brownie', cat: 'sweet', group: 'recipe', name: L('براونی', 'Brownies'), mode: 'conv', temp: 175, time: 25, image: 'rec_brownie', desc: L('شکلاتی و غلیظ با رویه‌ی براق و پوسته‌ای؛ کمی زودتر بیرون بیاورید تا مغزش نرم بماند.', 'Fudgy and rich with a shiny crackle top; take it out a little early for a soft heart.') },
        { id: 'yazdi', cat: 'sweet', group: 'recipe', name: L('کیک یزدی', 'Yazdi cupcakes'), mode: 'conv', temp: 180, time: 20, image: 'rec_yazdi', desc: L('کیک یزدی با عطر هل و گلاب و رویه‌ی پسته؛ کلاهک طلایی و قلب نرم.', 'Persian cupcakes scented with cardamom and rosewater, topped with pistachio.') },
        { id: 'applepie', cat: 'sweet', group: 'recipe', name: L('پای سیب', 'Apple pie'), mode: 'bottom', temp: 190, time: 45, image: 'rec_applepie', desc: L('خمیر کره‌ای و ترد با سیب و دارچین؛ حرارت پایین کف پای را خیس نمی‌گذارد.', 'Buttery crust, cinnamon apples; bottom heat keeps the base crisp, never soggy.') },

        { id: 'chicken', cat: 'meat', group: 'recipe', name: L('مرغ بریان', 'Roast chicken'), mode: 'grillfan', temp: 200, time: 60, image: 'rec_chicken', desc: L('پوست طلایی و ترد، گوشت آب‌دار؛ گریل و فن مرغ را از هر طرف یکنواخت بریان می‌کنند.', 'Crackling golden skin, juicy meat; grill and fan roast it evenly from every side.') },
        { id: 'drumsticks', cat: 'meat', group: 'recipe', name: L('ران مرغ زعفرانی', 'Saffron drumsticks'), mode: 'grillfan', temp: 200, time: 40, image: 'rec_drumsticks', desc: L('ران مرغ با زعفران، لیمو و پیاز؛ رویه‌ی کاراملی و داخل لطیف.', 'Drumsticks in saffron, lemon and onion; caramelised outside, tender inside.') },
        { id: 'kabab', cat: 'meat', group: 'recipe', name: L('کباب تابه‌ای', 'Oven kabab'), mode: 'grill', temp: 240, time: 18, image: 'rec_kabab', desc: L('کباب تابه‌ای ایرانی با گوجه‌ی کبابی؛ گریل داغ برای رنگ و عطر زغالی.', 'Persian pan kabab with charred tomatoes; a fierce grill for colour and smoky aroma.') },
        { id: 'shank', cat: 'meat', group: 'recipe', name: L('ماهیچه', 'Lamb shank'), mode: 'conv', temp: 160, time: 150, image: 'rec_shank', desc: L('پخت آرام و طولانی تا گوشت خودش از استخوان جدا شود؛ با سس پیاز و زعفران.', 'Slow and low until the meat falls off the bone; with a saffron-onion sauce.') },
        { id: 'roastbeef', cat: 'meat', group: 'recipe', name: L('رست‌بیف', 'Roast beef'), mode: 'fan', temp: 190, time: 50, image: 'rec_roastbeef', desc: L('رویه‌ی برشته و مغز صورتی و آب‌دار؛ ۱۰ دقیقه استراحت قبل از برش فراموش نشود.', 'Seared crust, rosy juicy centre; let it rest 10 minutes before slicing.') },
        { id: 'meatballs', cat: 'meat', group: 'recipe', name: L('کوفته‌قلقلی', 'Meatballs'), mode: 'fan', temp: 200, time: 25, image: 'rec_meatballs', desc: L('کوفته‌های کوچک و آب‌دار در سس گوجه؛ بدون سرخ کردن و بدون پاشیدن روغن.', 'Juicy little meatballs in tomato sauce, no frying, no splatter.') },
        { id: 'turkey', cat: 'meat', group: 'recipe', name: L('بوقلمون', 'Roast turkey'), mode: 'fan', temp: 170, time: 180, image: 'rec_turkey', desc: L('بوقلمون کامل برای مهمانی؛ هوای داغ آرام آن را تا استخوان می‌پزد و پوستش را طلایی می‌کند.', 'A whole turkey for the feast: gentle hot air cooks it through and turns the skin golden.') },

        { id: 'fish', cat: 'fish', group: 'recipe', name: L('ماهی شکم‌پر', 'Stuffed fish'), mode: 'fan', temp: 180, time: 25, image: 'rec_fish', desc: L('ماهی کامل با سبزی، لیمو و سیر؛ گوشت سفید و لطیف که پوسته پوسته جدا می‌شود.', 'Whole fish filled with herbs, lemon and garlic; tender white flakes.') },
        { id: 'salmon', cat: 'fish', group: 'recipe', name: L('سالمون', 'Salmon fillet'), mode: 'fan', temp: 190, time: 15, image: 'rec_salmon', desc: L('فیله‌ی سالمون با عسل و لیمو؛ بیرون کاراملی، داخل صورتی و کره‌ای.', 'Honey-lemon salmon: glazed outside, buttery and pink inside.') },
        { id: 'shrimp', cat: 'fish', group: 'recipe', name: L('میگو سیر و کره', 'Garlic shrimp'), mode: 'grill', temp: 220, time: 8, image: 'rec_shrimp', desc: L('میگوهای درشت با سیر، کره و جعفری؛ چند دقیقه زیر گریل، صورتی و آب‌دار.', 'Plump shrimp with garlic butter and parsley; a few minutes under the grill.') },

        { id: 'pizza', cat: 'pasta', group: 'recipe', name: L('پیتزا', 'Pizza'), mode: 'pizza', temp: 220, time: 15, image: 'rec_pizza', desc: L('کف ترد و برشته، پنیر کش‌دار و حباب‌دار؛ حرارت پایین و فن مثل تنور پیتزا.', 'Crisp blistered base and bubbling stretchy cheese, like a pizza oven.') },
        { id: 'lasagna', cat: 'pasta', group: 'recipe', name: L('لازانیا', 'Lasagna'), mode: 'conv', temp: 190, time: 35, image: 'rec_lasagna', desc: L('لایه‌های پاستا، سس گوشت و بشامل با رویه‌ی پنیری طلایی و حباب‌دار.', 'Layers of pasta, ragù and béchamel under a bubbling golden cheese crust.') },
        { id: 'pasta', cat: 'pasta', group: 'recipe', name: L('ماکارونی فری', 'Pasta bake'), mode: 'conv', temp: 200, time: 25, image: 'rec_pasta', desc: L('پنه با سس خامه‌ای و پنیر موزارلا؛ گوشه‌های ترد که همه سرش دعوا می‌کنند.', 'Creamy penne under mozzarella, with the crispy corners everyone fights over.') },
        { id: 'quiche', cat: 'pasta', group: 'recipe', name: L('تارت اسفناج و پنیر', 'Spinach & cheese tart'), mode: 'bottom', temp: 190, time: 35, image: 'rec_quiche', desc: L('تارت ترد با مغز تخم‌مرغ، خامه، اسفناج و پنیر؛ کف برشته و مغز نرم و لطیف.', 'Crisp tart filled with egg, cream, spinach and cheese; golden base, silky filling.') },

        { id: 'veg', cat: 'veg', group: 'recipe', name: L('سبزیجات کبابی', 'Roasted vegetables'), mode: 'grillfan', temp: 210, time: 25, image: 'rec_veg', desc: L('سبزیجات رنگارنگ با لبه‌های کاراملی؛ فقط روغن زیتون، نمک و آویشن.', 'Colourful vegetables with caramelised edges: just olive oil, salt and thyme.') },
        { id: 'potato', cat: 'veg', group: 'recipe', name: L('سیب‌زمینی تنوری', 'Roast potatoes'), mode: 'fan', temp: 210, time: 40, image: 'rec_potato', desc: L('بیرون ترد و طلایی، داخل مثل پوره؛ با رزماری و سیر.', 'Crunchy golden outside, fluffy inside, with rosemary and garlic.') },
        { id: 'tahchin', cat: 'veg', group: 'recipe', name: L('ته‌چین', 'Tahchin'), mode: 'bottom', temp: 190, time: 80, image: 'rec_tahchin', desc: L('ته‌چین زعفرانی با ته‌دیگ طلایی و ترد؛ حرارت پایین، راز ته‌دیگ یکدست است.', 'Saffron rice cake with a golden crunchy tahdig; bottom heat is the secret.') },
        { id: 'kuku', cat: 'veg', group: 'recipe', name: L('کوکو سبزی', 'Kuku sabzi'), mode: 'conv', temp: 180, time: 30, image: 'rec_kuku', desc: L('کوکوی پرسبزی با گردو و زرشک؛ در فر، پف‌دار و بدون روغن اضافه.', 'Herb frittata with walnuts and barberries; fluffy in the oven, no extra oil.') },
        { id: 'gratin', cat: 'veg', group: 'recipe', name: L('گراتن سیب‌زمینی', 'Potato gratin'), mode: 'conv', temp: 180, time: 50, image: 'rec_gratin', desc: L('ورقه‌های نازک سیب‌زمینی در خامه و پنیر؛ آخر کار چند دقیقه گریل برای رویه‌ی طلایی.', 'Thin potato slices in cream and cheese; finish under the grill for a golden top.') },
        { id: 'peppers', cat: 'veg', group: 'recipe', name: L('دلمه فلفل', 'Stuffed peppers'), mode: 'fan', temp: 180, time: 45, image: 'rec_peppers', desc: L('فلفل‌های رنگی پر از برنج، گوشت و سبزی؛ پوست کمی کبابی و داخل آب‌دار.', 'Colourful peppers filled with rice, meat and herbs; lightly charred, juicy inside.') },

        { id: 'af_fries', group: 'airfryer', name: L('سیب‌زمینی سرخ‌کرده', 'French fries'), mode: 'airfry', temp: 200, time: 20, image: 'af_fries', desc: L('ترد و طلایی مثل سرخ‌کن، با یک قاشق روغن؛ وسط پخت یک بار تکان دهید.', 'Crisp and golden like a deep fryer with one spoon of oil; shake once halfway.') },
        { id: 'af_wings', group: 'airfryer', name: L('بال مرغ', 'Chicken wings'), mode: 'airfry', temp: 200, time: 25, image: 'af_wings', desc: L('بال مرغ ترد و آب‌دار با پوست پفکی؛ بعد از پخت با سس دلخواه بپوشانید.', 'Crunchy, juicy wings with blistered skin; toss in your favourite sauce.') },
        { id: 'af_nuggets', group: 'airfryer', name: L('ناگت', 'Nuggets'), mode: 'airfry', temp: 190, time: 15, image: 'af_nuggets', desc: L('ناگت یخ‌زده مستقیم از فریزر؛ بیرون ترد، داخل داغ و نرم.', 'Straight from the freezer: crunchy outside, hot and tender inside.') },
        { id: 'af_veg', group: 'airfryer', name: L('سبزیجات ترد', 'Crispy vegetables'), mode: 'airfry', temp: 190, time: 18, image: 'af_veg', desc: L('کلم بروکلی، کدو و فلفل با لبه‌های برشته؛ سالم، سریع و خوش‌رنگ.', 'Broccoli, courgette and peppers with toasty edges; quick, healthy, vibrant.') },
        { id: 'af_fish', group: 'airfryer', name: L('فیله ماهی', 'Fish fillet'), mode: 'airfry', temp: 190, time: 14, image: 'af_fish', desc: L('فیله‌ی ماهی با پوشش پانکو؛ ترد مثل سوخاری، بدون بوی روغن.', 'Panko-crusted fish fillet, crunchy like fried, with no oil smell.') },
        { id: 'af_pizza', group: 'airfryer', name: L('گرم کردن پیتزا', 'Reheat pizza'), mode: 'airfry', temp: 180, time: 6, image: 'af_pizza', desc: L('پیتزای دیروز دوباره ترد می‌شود؛ پنیر آب می‌شود و کف خیس نمی‌شود.', 'Yesterday’s pizza crisps up again: melted cheese, never a soggy base.') },

        { id: 'st_veg', group: 'steam', name: L('سبزیجات بخارپز', 'Steamed vegetables'), mode: 'steam', temp: 100, time: 15, image: 'st_veg', steam: 'high', desc: L('سبزیجات خوش‌رنگ و ترد با همه‌ی ویتامین‌ها؛ بدون آب‌پز شدن و بی‌مزه شدن.', 'Bright, crisp-tender vegetables that keep every vitamin; no boiling away the taste.') },
        { id: 'st_fish', group: 'steam', name: L('ماهی بخارپز', 'Steamed fish'), mode: 'steam', temp: 90, time: 14, image: 'st_fish', steam: 'medium', desc: L('ماهی لطیف و مرطوب که هرگز خشک نمی‌شود؛ با زنجبیل، لیمو و سبزی.', 'Delicate, moist fish that never dries out; with ginger, lemon and herbs.') },
        { id: 'st_rice', group: 'steam', name: L('برنج', 'Rice'), mode: 'steam', temp: 100, time: 30, image: 'st_rice', steam: 'high', desc: L('برنج دانه‌دانه و قد کشیده بدون ته گرفتن؛ آب و برنج را در سینی بریزید.', 'Fluffy separate grains, never stuck to the pot; rice and water in the tray.') },
        { id: 'st_eggs', group: 'steam', name: L('تخم‌مرغ', 'Eggs'), mode: 'steam', temp: 100, time: 12, image: 'st_eggs', steam: 'high', desc: L('تخم‌مرغ دقیقاً همان‌طور که دوست دارید؛ عسلی یا سفت، بدون ترک خوردن پوست.', 'Eggs exactly how you like them, soft or hard, without cracked shells.') },
        { id: 'st_reheat', group: 'steam', name: L('گرم کردن غذا', 'Reheat'), mode: 'steamfan', temp: 120, time: 12, image: 'st_reheat', steam: 'medium', desc: L('غذای مانده مثل تازه گرم می‌شود؛ بخار رطوبت را برمی‌گرداند و هوای داغ گرما را.', 'Leftovers taste freshly made: steam brings back moisture, hot air the heat.') },
        { id: 'st_dough', group: 'steam', name: L('ورآوردن خمیر', 'Dough proofing'), mode: 'steam', temp: 38, time: 40, image: 'st_dough', steam: 'low', desc: L('گرمای ملایم و مرطوب برای ورآمدن سریع و یکنواخت خمیر نان و پیتزا.', 'Gentle moist warmth for a fast, even rise of bread and pizza dough.') },

        { id: 'df_meat', group: 'defrost', name: L('گوشت قرمز', 'Red meat'), mode: 'defrost', time: 13, perKg: 26, weight: 0.5, image: 'df_meat', desc: L('یخ‌زدایی آرام با گردش هوا، بدون پختن لبه‌ها؛ زمان با وزن تنظیم می‌شود.', 'Gentle air defrosting that never cooks the edges; time follows the weight.') },
        { id: 'df_poultry', group: 'defrost', name: L('مرغ', 'Poultry'), mode: 'defrost', time: 30, perKg: 30, weight: 1, image: 'df_poultry', desc: L('مرغ کامل یا تکه‌ای، یکنواخت و بهداشتی؛ وسط کار برگردانید.', 'Whole or in pieces, evenly and hygienically; turn it over halfway.') },
        { id: 'df_fish', group: 'defrost', name: L('ماهی و میگو', 'Fish & seafood'), mode: 'defrost', time: 9, perKg: 18, weight: 0.5, image: 'df_fish', desc: L('ماهی و میگو بدون از دست دادن بافت لطیف و آب طبیعی‌شان.', 'Fish and seafood keep their delicate texture and natural juices.') },
        { id: 'df_bread', group: 'defrost', name: L('نان', 'Bread'), mode: 'defrost', time: 6, perKg: 12, weight: 0.5, image: 'df_bread', desc: L('نان یخ‌زده مثل تازه نرم می‌شود؛ برای ترد شدن، دو دقیقه هوای داغ بدهید.', 'Frozen bread turns soft as fresh; two minutes of hot air for a crisp crust.') },
        { id: 'df_cake', group: 'defrost', name: L('کیک و شیرینی', 'Cake & pastry'), mode: 'defrost', time: 8, perKg: 16, weight: 0.5, image: 'df_cake', desc: L('کیک و شیرینی بدون آب انداختن و بدون آب شدن خامه.', 'Cakes and pastries thaw without sweating or melting the cream.') },

        { id: 'descale', group: 'service', name: L('رسوب‌زدایی کریستال کلین', 'Crystal Clean descaling'), mode: 'steam', temp: 90, time: 20, image: 'set_descale', steam: 'high', desc: L('رسوب‌های مخزن و مسیر بخار شسته می‌شود تا بخار همیشه تمیز و قوی بماند.', 'Cleans scale from the tank and steam path so the steam stays clean and strong.') },
      ],

      /* Screens (nodes). on = { trigger: { to, action, arg } }.
         Special targets: @back (previous screen), @home, @stay (stay here).
         Touches that every screen understands (unless a screen connects them elsewhere):
         back = ‹ button, home = ⌂ button, lamp = light button, lock = child lock, resume = the small cooking chip. */
      nodes: {
        sleep: { type: 'blank', title: L('صفحه خاموش', 'Screen off'), x: 0, y: 0, on: { wake: { to: 'standby' } } },
        standby: {
          type: 'standby', title: L('آماده‌به‌کار · ساعت', 'Standby · clock'), x: 0, y: 170,
          params: { hint: L('برای روشن کردن فر، دکمه را لمس کنید', 'Touch to turn the oven on') },
          on: { power: { to: 'splash', action: 'power_on' }, timer: { to: 'set_ktimer' } },
        },
        splash: {
          type: 'splash', title: L('لوگوی روشن شدن', 'Power-on logo'), x: 300, y: 120,
          params: { image: 'logo', text: L('Bingo', 'Bingo'), duration: 2.6 },
          on: { timeout: { to: 'home' } },
        },
        set_ktimer: {
          type: 'value', title: L('تایمر آشپزخانه', 'Kitchen timer'), x: 300, y: 330,
          params: { field: 'ktimer', label: L('تایمر آشپزخانه', 'Kitchen timer') },
          on: { ok: { to: '@back', action: 'start_ktimer' }, back: { to: '@back' } },
        },
        home: {
          type: 'menu', title: L('منوی اصلی', 'Main menu'), x: 600, y: 60,
          params: { layout: 'cover', bar: 'home', aspect: '4/3', idle: 300, background: 'home_bg' },
          items: [
            { id: 'recipe', label: L('دستور پخت', 'Recipe'), icon: 'home_recipe', desc: L('مجموعه‌ای از دستورهای پخت انواع غذا، شیرینی و نان.', 'A collection of recipes for dishes, pastry and bread.') },
            { id: 'airfryer', label: L('هواپز', 'Air Fryer'), icon: 'home_airfryer', desc: L('گردش هوای داغ ۳۶۰ درجه برای برشته و ترد کردن غذاها بدون نیاز به روغن.', '360° hot-air circulation for crispy food without oil.') },
            { id: 'steam', label: L('بخارپز', 'Steam Cooking'), icon: 'home_steam', desc: L('پخت غذا با بخار آب برای حفظ طعم و تازگی آن.', 'Cooking with steam to keep flavour and freshness.') },
            { id: 'defrost', label: L('یخ‌زدایی', 'Defrost'), icon: 'home_defrost', desc: L('یخ‌زدایی ملایم و یکنواخت بدون تغییر در بافت مواد غذایی.', 'Gentle, even defrosting that keeps the texture of food.') },
            { id: 'multistep', label: L('پخت چند مرحله‌ای', 'Multi-Step Cooking'), icon: 'home_multistep', desc: L('برنامه‌ریزی متوالی مراحل مختلف پخت.', 'Plan several cooking steps that run one after another.') },
            { id: 'favorite', label: L('تنظیمات مورد علاقه', 'Favorite Preset'), icon: 'home_favorite', desc: L('دسترسی سریع و ذخیره‌سازی برنامه‌های پخت اختصاصی و پرکاربرد شما با یک لمس.', 'Your own most-used programs, one touch away.') },
            { id: 'manual', label: L('حالت پیشرفته دستی', 'Manual Cooking'), icon: 'home_manual', desc: L('کنترل حرفه‌ای و کامل بر دما، المنت‌های بالا، پایین و سرعت فن کانوکشن.', 'Full control of temperature, top and bottom elements and the convection fan.') },
          ],
          on: {
            'item:recipe': { to: 'recipes' },
            'item:airfryer': { to: 'airfryer' },
            'item:steam': { to: 'steam' },
            'item:defrost': { to: 'defrost' },
            'item:multistep': { to: 'multistep' },
            'item:favorite': { to: 'favorites' },
            'item:manual': { to: 'modes' },
            settings: { to: 'settings' },
            timer: { to: 'set_ktimer' },
            power: { to: 'standby', action: 'power_off' },
            idle: { to: 'standby', action: 'power_off' },
          },
        },
        recipes: {
          type: 'menu', title: L('دستور پخت', 'Recipes'), x: 960, y: 0,
          params: {
            layout: 'grid', cols: 4, source: 'programs:recipe', header: L('دستور پخت', 'Recipe'),
            categories: [
              { id: 'bread', label: L('نان', 'Bread') }, { id: 'sweet', label: L('کیک و شیرینی', 'Cakes & sweets') },
              { id: 'meat', label: L('گوشت و مرغ', 'Meat & poultry') }, { id: 'fish', label: L('ماهی و میگو', 'Fish & seafood') },
              { id: 'pasta', label: L('پیتزا و پاستا', 'Pizza & pasta') }, { id: 'veg', label: L('سبزیجات و ایرانی', 'Vegetables & Persian') },
            ],
          },
          on: { pick: { to: 'setup', action: 'select_program' } },
        },
        airfryer: {
          type: 'menu', title: L('هواپز', 'Air fryer'), x: 960, y: 150,
          params: { layout: 'cover', source: 'programs:airfryer', header: L('هواپز', 'Air Fryer'), aspect: '1/1' },
          on: { pick: { to: 'setup', action: 'select_program' } },
        },
        steam: {
          type: 'menu', title: L('بخارپز', 'Steam cooking'), x: 960, y: 300,
          params: { layout: 'cover', source: 'programs:steam', header: L('بخارپز', 'Steam Cooking'), aspect: '1/1' },
          on: { pick: { to: 'setup', action: 'select_program' } },
        },
        defrost: {
          type: 'menu', title: L('یخ‌زدایی', 'Defrost'), x: 960, y: 450,
          params: { layout: 'grid', source: 'programs:defrost', header: L('یخ‌زدایی بر اساس نوع غذا', 'Defrost by food type') },
          on: { pick: { to: 'setup', action: 'select_program' } },
        },
        favorites: {
          type: 'menu', title: L('مورد علاقه‌ها', 'Favourites'), x: 960, y: 600,
          params: { layout: 'grid', source: 'saved', header: L('تنظیمات مورد علاقه', 'Favorite Preset'), empty: L('هنوز برنامه‌ای ذخیره نشده.\nدر صفحه‌ی تنظیم پخت یا پایان پخت، ♡ را بزنید.', 'Nothing saved yet.\nTouch ♡ on the cooking setup or when cooking ends.') },
          on: { pick: { to: 'setup', action: 'select_saved' }, pick_multi: { to: 'multistep' } },
        },
        modes: {
          type: 'menu', title: L('حالت‌های پخت دستی', 'Manual modes'), x: 960, y: 750,
          params: { layout: 'cover', source: 'modes', header: L('حالت پیشرفته دستی', 'Manual Cooking'), aspect: '1/1' },
          on: { pick: { to: 'setup', action: 'select_mode' } },
        },
        multistep: {
          type: 'steps', title: L('پخت چند مرحله‌ای', 'Multi-step cooking'), x: 960, y: 900,
          params: { header: L('پخت چند مرحله‌ای', 'Multi-Step Cooking') },
          on: {
            'item:add': { to: 'step_modes', action: 'new_step' },
            'item:edit': { to: 'step_setup', action: 'edit_step' },
            'item:go': { to: 'running', action: 'start_multi' },
          },
        },
        step_modes: {
          type: 'menu', title: L('حالت مرحله', 'Step mode'), x: 1320, y: 900,
          params: { layout: 'cover', source: 'modes', header: L('حالت این مرحله', 'Mode of this step'), aspect: '1/1' },
          on: { pick: { to: 'step_setup', action: 'select_mode' } },
        },
        step_setup: {
          type: 'setup', title: L('تنظیم مرحله', 'Step setup'), x: 1680, y: 900,
          params: { rows: [{ id: 'temp', field: 'temp' }, { id: 'time', field: 'time' }], goLabel: L('ثبت مرحله', 'Save step'), noFav: true },
          on: { 'item:temp': { to: 'set_temp' }, 'item:time': { to: 'set_time' }, 'item:go': { to: 'multistep', action: 'commit_step' } },
        },
        settings: {
          type: 'menu', title: L('تنظیمات', 'Settings'), x: 960, y: 1080,
          params: { layout: 'list', cols: 2, header: L('تنظیمات', 'Settings') },
          items: [
            { id: 'lang', label: L('زبان', 'Language'), icon: 'set_lang', sub: 'lang' },
            { id: 'clock', label: L('ساعت', 'Clock'), icon: 'set_clock', sub: 'clock' },
            { id: 'hfmt', label: L('نمایش ساعت', 'Clock format'), icon: 'set_clock', sub: 'hfmt' },
            { id: 'date', label: L('تاریخ', 'Date'), icon: 'set_date', sub: 'date' },
            { id: 'bright', label: L('روشنایی صفحه', 'Brightness'), icon: 'set_bright', sub: 'bright' },
            { id: 'sound', label: L('صدا', 'Sound'), icon: 'set_sound', sub: 'volume' },
            { id: 'unit', label: L('واحد دما', 'Temperature unit'), icon: 'set_unit', sub: 'unit' },
            { id: 'lock', label: L('قفل کودک', 'Child lock'), icon: 'set_lock' },
            { id: 'descale', label: L('رسوب‌زدایی کریستال کلین', 'Crystal Clean descaling'), icon: 'set_descale' },
            { id: 'reset', label: L('بازگشت به تنظیمات کارخانه', 'Factory reset'), icon: 'set_reset' },
          ],
          on: {
            'item:lang': { to: 'set_lang' }, 'item:clock': { to: 'set_clock' }, 'item:hfmt': { to: 'set_hfmt' }, 'item:date': { to: 'set_date' },
            'item:bright': { to: 'set_bright' }, 'item:sound': { to: 'set_sound' }, 'item:unit': { to: 'set_unit' },
            'item:lock': { to: '@home', action: 'lock' }, 'item:descale': { to: 'descale_confirm' }, 'item:reset': { to: 'reset_confirm' },
          },
        },
        set_lang: {
          type: 'menu', title: L('زبان', 'Language'), x: 1320, y: 1080,
          params: { layout: 'list', header: L('زبان', 'Language'), checkField: 'lang' },
          items: [{ id: 'fa', label: 'فارسی' }, { id: 'en', label: 'English' }],
          on: { 'item:fa': { to: '@back', action: 'set', arg: 'lang=fa' }, 'item:en': { to: '@back', action: 'set', arg: 'lang=en' } },
        },
        set_hfmt: {
          type: 'menu', title: L('نمایش ساعت', 'Clock format'), x: 1680, y: 1240,
          params: { layout: 'list', header: L('نمایش ساعت', 'Clock format'), checkField: 'hfmt' },
          items: [{ id: '24', label: L('۲۴ ساعته  ·  ۱۸:۳۰', '24-hour  ·  18:30') }, { id: '12', label: L('۱۲ ساعته  ·  ۶:۳۰ ب.ظ', '12-hour  ·  6:30 PM') }],
          on: { 'item:24': { to: '@back', action: 'set', arg: 'hfmt=24' }, 'item:12': { to: '@back', action: 'set', arg: 'hfmt=12' } },
        },
        set_clock: { type: 'value', title: L('تنظیم ساعت', 'Set clock'), x: 1320, y: 1240, params: { init: 'clock', label: L('ساعت', 'Clock') }, on: { ok: { to: '@back', action: 'apply_clock' } } },
        set_date: { type: 'value', title: L('تنظیم تاریخ', 'Set date'), x: 1320, y: 1370, params: { init: 'date', label: L('تاریخ', 'Date') }, on: { ok: { to: '@back', action: 'apply_date' } } },
        set_bright: { type: 'value', title: L('روشنایی صفحه', 'Brightness'), x: 1320, y: 1500, params: { field: 'bright', label: L('روشنایی صفحه', 'Brightness') }, on: { ok: { to: '@back' } } },
        set_sound: {
          type: 'menu', title: L('صدا', 'Sound'), x: 1320, y: 1630,
          params: { layout: 'list', header: L('صدای دکمه‌ها و هشدار', 'Key and alarm sound'), checkField: 'volume' },
          items: [{ id: 'high', label: L('زیاد', 'High') }, { id: 'medium', label: L('متوسط', 'Medium') }, { id: 'low', label: L('کم', 'Low') }, { id: 'off', label: L('بی‌صدا', 'Off') }],
          on: { 'item:high': { to: '@back', action: 'set', arg: 'volume=high' }, 'item:medium': { to: '@back', action: 'set', arg: 'volume=medium' }, 'item:low': { to: '@back', action: 'set', arg: 'volume=low' }, 'item:off': { to: '@back', action: 'set', arg: 'volume=off' } },
        },
        set_unit: {
          type: 'menu', title: L('واحد دما', 'Temperature unit'), x: 1320, y: 1810,
          params: { layout: 'list', header: L('واحد دما', 'Temperature unit'), checkField: 'unit' },
          items: [{ id: 'c', label: L('سلسیوس (°C)', 'Celsius (°C)') }, { id: 'f', label: L('فارنهایت (°F)', 'Fahrenheit (°F)') }],
          on: { 'item:c': { to: '@back', action: 'set', arg: 'unit=c' }, 'item:f': { to: '@back', action: 'set', arg: 'unit=f' } },
        },
        descale_confirm: {
          type: 'confirm', title: L('تأیید رسوب‌زدایی کریستال کلین', 'Confirm Crystal Clean'), x: 1320, y: 1960,
          params: { text: L('رسوب‌زدایی کریستال کلین شروع شود؟\nمخزن را با محلول رسوب‌زدا پر کنید.', 'Start Crystal Clean descaling?\nFill the tank with descaler first.'), yes: L('شروع', 'Start'), no: L('انصراف', 'Cancel'), icon: 'set_descale', tone: 'ok' },
          on: { yes: { to: 'running', action: 'start_program', arg: 'descale' }, no: { to: '@back' } },
        },
        reset_confirm: {
          type: 'confirm', title: L('تأیید بازنشانی', 'Confirm reset'), x: 1320, y: 2110,
          params: { text: L('همه‌ی تنظیمات و مورد علاقه‌ها پاک شود؟', 'Erase all settings and favourites?'), yes: L('پاک شود', 'Erase'), no: L('انصراف', 'Cancel'), icon: 'warn' },
          on: { yes: { to: '@back', action: 'factory_reset' }, no: { to: '@back' } },
        },
        setup: {
          type: 'setup', title: L('تنظیم و شروع پخت', 'Cooking setup'), x: 1320, y: 140,
          params: {
            rows: [
              { id: 'weight', field: 'weight', showIf: 'weight' },
              { id: 'temp', field: 'temp' }, { id: 'time', field: 'time' },
              { id: 'steam', field: 'steam', showIf: 'steam' },
              { id: 'start', field: 'start' },
            ],
          },
          on: {
            'item:weight': { to: 'set_weight' }, 'item:temp': { to: 'set_temp' }, 'item:time': { to: 'set_time' },
            'item:steam': { to: 'set_steam' }, 'item:start': { to: 'set_start' },
            'item:fav': { to: '@stay', action: 'save_program' },
            'item:go': { to: 'running', action: 'start_cooking' },
            need_water: { to: 'water' },
          },
        },
        set_temp: { type: 'value', title: L('تنظیم دما', 'Set temperature'), x: 1680, y: 0, params: { field: 'temp' }, on: { ok: { to: '@back' } } },
        set_time: { type: 'value', title: L('تنظیم زمان', 'Set time'), x: 1680, y: 130, params: { field: 'time' }, on: { ok: { to: '@back' } } },
        set_weight: { type: 'value', title: L('وزن غذا', 'Food weight'), x: 1680, y: 260, params: { field: 'weight' }, on: { ok: { to: '@back' } } },
        set_steam: {
          type: 'menu', title: L('شدت بخار', 'Steam level'), x: 1680, y: 390,
          params: { layout: 'list', header: L('شدت بخار', 'Steam level'), checkField: 'sel.steam' },
          items: [{ id: 'low', label: L('کم · برای نان و خمیر', 'Low · bread, dough'), icon: 'ic_steam' }, { id: 'medium', label: L('متوسط · ماهی و گوشت', 'Medium · fish, meat'), icon: 'ic_steam' }, { id: 'high', label: L('زیاد · سبزیجات و برنج', 'High · vegetables, rice'), icon: 'ic_steam' }],
          on: { 'item:low': { to: '@back', action: 'set', arg: 'sel.steam=low' }, 'item:medium': { to: '@back', action: 'set', arg: 'sel.steam=medium' }, 'item:high': { to: '@back', action: 'set', arg: 'sel.steam=high' } },
        },
        set_start: {
          type: 'menu', title: L('نحوه شروع', 'How to start'), x: 1680, y: 570,
          params: { layout: 'list', header: L('نحوه شروع', 'How to start'), checkField: 'sel.start' },
          items: [
            { id: 'now', label: L('فوری شروع شود', 'Start now'), icon: 'ic_play' },
            { id: 'preheat', label: L('اول پیش‌گرم شود', 'Preheat first'), icon: 'ic_temp' },
            { id: 'delay', label: L('با تأخیر شروع شود', 'Delayed start'), icon: 'ic_delay' },
          ],
          on: {
            'item:now': { to: '@back', action: 'set', arg: 'sel.start=now' },
            'item:preheat': { to: '@back', action: 'set', arg: 'sel.start=preheat' },
            'item:delay': { to: 'set_delay', action: 'set', arg: 'sel.start=delay' },
          },
        },
        set_delay: { type: 'value', title: L('زمان تأخیر', 'Delay'), x: 2040, y: 600, params: { field: 'delay' }, on: { ok: { to: 'setup' } } },
        water: {
          type: 'confirm', title: L('پر کردن مخزن آب', 'Fill water tank'), x: 1680, y: 740,
          params: { text: L('آب مخزن کافی نیست.\nمخزن را پر کنید و «پر شد» را بزنید.', 'Not enough water.\nFill the tank, then touch “Filled”.'), yes: L('پر شد', 'Filled'), no: L('انصراف', 'Cancel'), icon: 'ic_water', tone: 'ok' },
          on: { yes: { to: '@back', action: 'fill_water' }, no: { to: '@back' } },
        },
        running: {
          type: 'running', title: L('در حال پخت', 'Cooking'), x: 2040, y: 120,
          on: { temp: { to: 'set_temp' }, time: { to: 'set_time' }, pause: { to: '@stay', action: 'pause_toggle' }, stop: { to: 'stop_confirm' }, done: { to: 'finished' }, back: { to: '@home' } },
        },
        stop_confirm: {
          type: 'confirm', title: L('تأیید توقف', 'Confirm stop'), x: 2400, y: 60,
          params: { text: L('پخت متوقف شود؟', 'Stop cooking?'), yes: L('توقف', 'Stop'), no: L('ادامه پخت', 'Keep cooking'), icon: 'warn' },
          on: { yes: { to: 'home', action: 'stop_cooking' }, no: { to: '@back' } },
        },
        finished: {
          type: 'menu', title: L('پایان پخت', 'Cooking done'), x: 2400, y: 240,
          params: { layout: 'actions', header: L('نوش جان!', 'Enjoy your meal!'), headerImage: 'chef' },
          items: [
            { id: 'plus5', label: L('۵ دقیقه بیشتر', '+5 minutes'), icon: 'ic_plus' },
            { id: 'save', label: L('افزودن به مورد علاقه', 'Add to favourites'), icon: 'ic_heart' },
            { id: 'home', label: L('منوی اصلی', 'Main menu'), icon: 'ic_home' },
          ],
          on: {
            'item:plus5': { to: 'running', action: 'add_time', arg: '5' },
            'item:save': { to: '@stay', action: 'save_program' },
            'item:home': { to: 'home', action: 'end_cooking' },
            back: { to: 'home', action: 'end_cooking' },
          },
        },
      },
    });
  };

  A.upgrade = function (p) {
    p.settings = Object.assign({ lampOnCook: true, favMax: 12, maxSteps: 3 }, p.settings || {});
    if (!p.saved) p.saved = [];
    return p;
  };

  /* Flow editor is right-to-left: the first screen sits on the right. */
  A.mirrorX = function (p) {
    Object.values(p.nodes).forEach((n) => (n.x = 2760 - (n.x || 0)));
    return p;
  };
})();
