/* Default project for the Bingo touch display: cooking modes, programs and the full screen flow (nodes + edges).
   Everything here can be changed live in the editor; it is only the starting point. */
(function () {
  const A = (window.App = window.App || {});
  const L = (fa, en, tr) => ({ fa, en, tr: tr || en });

  A.defaultProject = function () {
    return A.mirrorX({
      version: 2,
      savedAt: 0,
      meta: { name: 'MIX+ Bingo touch display' },
      settings: { lampOnCook: true, favMax: 12, maxSteps: 3 },
      start: 'standby',
      assets: {},
      saved: [],

      /* Heating modes. relays = which outputs of the power board this mode uses. steam = uses the steam generator. */
      modes: [
        { id: 'conv', name: L('پخت معمولی', 'Conventional', 'Üst-alt ısıtma'), desc: L('المنت بالا + پایین · کیک، نان، شیرینی', 'Top + bottom · cakes, bread', 'Üst + alt · kek, ekmek'), relays: ['top', 'bottom'], temp: 180, min: 30, max: 250 },
        { id: 'fan', name: L('هوای داغ', 'Hot air', 'Fanlı'), desc: L('فن + المنت حلقوی · پخت چند طبقه', 'Fan + ring · multi-level', 'Fan + halka · çok katlı'), relays: ['ring', 'fan'], temp: 170, min: 30, max: 250 },
        { id: 'airfry', name: L('هواپز', 'Air fry', 'Air fry'), desc: L('گریل + حلقوی + فن پرقدرت · ترد بدون روغن', 'Grill + ring + strong fan · crispy, no oil', 'Izgara + halka + güçlü fan'), relays: ['grill', 'ring', 'fan'], temp: 200, min: 150, max: 230, preheat: false },
        { id: 'pizza', name: L('پیتزا', 'Pizza', 'Pizza'), desc: L('فن + پایین + حلقوی · کف ترد', 'Fan + bottom + ring · crispy base', 'Fan + alt + halka'), relays: ['bottom', 'ring', 'fan'], temp: 220, min: 50, max: 250 },
        { id: 'grill', name: L('گریل', 'Grill', 'Izgara'), desc: L('گریل بالا · برشته کردن رویه', 'Top grill · browning', 'Üst ızgara · kızartma'), relays: ['grill'], temp: 230, min: 50, max: 250 },
        { id: 'grillfan', name: L('گریل با فن', 'Fan grill', 'Fanlı ızgara'), desc: L('گریل + فن · مرغ و گوشت', 'Grill + fan · meat & poultry', 'Izgara + fan · et, tavuk'), relays: ['grill', 'fan'], temp: 200, min: 50, max: 250 },
        { id: 'steamfan', name: L('بخار + هوای داغ', 'Steam + hot air', 'Buhar + sıcak hava'), desc: L('بخار + حلقوی + فن · نرم داخل، طلایی بیرون', 'Steam + ring + fan · juicy inside, golden outside', 'Buhar + halka + fan'), relays: ['steam', 'ring', 'fan'], temp: 160, min: 100, max: 230, steam: true },
        { id: 'steam', name: L('بخارپز', 'Steam', 'Buhar'), desc: L('فقط بخار · سبزیجات، ماهی، برنج', 'Steam only · vegetables, fish, rice', 'Sadece buhar'), relays: ['steam'], temp: 100, min: 35, max: 100, steam: true, preheat: false },
        { id: 'bottom', name: L('المنت پایین', 'Bottom heat', 'Alt ısıtma'), desc: L('فقط پایین · کف کیک و پای', 'Bottom only · pies', 'Sadece alt · turtalar'), relays: ['bottom'], temp: 160, min: 30, max: 250 },
        { id: 'top', name: L('المنت بالا', 'Top heat', 'Üst ısıtma'), desc: L('فقط بالا · طلایی کردن رویه', 'Top only · finishing', 'Sadece üst'), relays: ['top'], temp: 180, min: 30, max: 250 },
        { id: 'defrost', name: L('یخ‌زدایی', 'Defrost', 'Buz çözme'), desc: L('فقط فن، بدون حرارت', 'Fan only, no heat', 'Sadece fan, ısı yok'), relays: ['fan'], temp: 0, min: 0, max: 0, heat: false },
      ],

      /* Ready programs, one group per main-menu card. time in minutes (0 = no timer).
         perKg = minutes per kilogram: the time follows the weight the user sets. */
      programs: [
        /* recipes: cat = filter chip of the recipe grid; desc = the story on the cooking setup */
        { id: 'bread', cat: 'bread', group: 'recipe', name: L('نان خانگی', 'Homemade bread', 'Ev ekmeği'), mode: 'steamfan', temp: 210, time: 30, image: 'rec_bread', steam: 'low', desc: L('پوسته‌ی طلایی و ترد، مغز نرم و پفکی؛ بخار ملایم اول پخت نان را مثل نانوایی بالا می‌آورد.', 'Golden crackling crust, soft airy crumb: a breath of steam lifts it like a bakery loaf.', 'Altın çıtır kabuk, yumuşak iç: buhar ekmeği fırın gibi kabartır.') },
        { id: 'barbari', cat: 'bread', group: 'recipe', name: L('نان بربری', 'Barbari bread', 'Barbari ekmeği'), mode: 'conv', temp: 240, time: 14, image: 'rec_barbari', desc: L('نان کشیده‌ی ایرانی با رویه‌ی رُب و کنجد؛ حرارت بالا و پایین برای شیارهای طلایی و برشته.', 'Long Persian flatbread with a sesame glaze; top and bottom heat for deep golden ridges.', 'Susamlı uzun İran ekmeği; altın rengi çıtır sırtlar.') },
        { id: 'baguette', cat: 'bread', group: 'recipe', name: L('باگت', 'Baguette', 'Baget'), mode: 'steamfan', temp: 230, time: 22, image: 'rec_baguette', steam: 'medium', desc: L('باگت فرانسوی با پوسته‌ی شکننده که زیر دست صدا می‌دهد؛ بخار، راز براقی رویه است.', 'French baguette with a shattering crust; steam is the secret of the glossy top.', 'Kıtır kabuklu Fransız baget; parlaklığın sırrı buhar.') },
        { id: 'croissant', cat: 'bread', group: 'recipe', name: L('کروسان', 'Croissant', 'Kruvasan'), mode: 'fan', temp: 190, time: 18, image: 'rec_croissant', desc: L('لایه‌لایه، کره‌ای و پوک؛ هوای داغ هر لایه را جدا و طلایی می‌کند.', 'Flaky, buttery layers; hot air puffs and gilds every single one.', 'Kat kat, tereyağlı; sıcak hava her katı kabartır.') },
        { id: 'focaccia', cat: 'bread', group: 'recipe', name: L('فوکاچا', 'Focaccia', 'Focaccia'), mode: 'conv', temp: 220, time: 22, image: 'rec_focaccia', desc: L('نان ایتالیایی با روغن زیتون، رزماری و گوجه‌گیلاسی؛ کف ترد و داخل اسفنجی.', 'Italian olive-oil bread with rosemary and cherry tomatoes; crisp base, spongy inside.', 'Zeytinyağlı, biberiyeli İtalyan ekmeği.') },

        { id: 'cake', cat: 'sweet', group: 'recipe', name: L('کیک اسفنجی', 'Sponge cake', 'Pandispanya'), mode: 'conv', temp: 175, time: 40, image: 'rec_cake', desc: L('کیک سبک و لطیف که یکنواخت پف می‌کند؛ در فر را تا ۲۵ دقیقه‌ی اول باز نکنید.', 'Light, tender sponge that rises evenly; keep the door closed for the first 25 minutes.', 'Hafif ve eşit kabaran kek; ilk 25 dakika kapağı açmayın.') },
        { id: 'cookie', cat: 'sweet', group: 'recipe', name: L('کوکی شکلاتی', 'Chocolate cookies', 'Çikolatalı kurabiye'), mode: 'fan', temp: 170, time: 12, image: 'rec_cookie', desc: L('لبه‌های ترد و مغز نرم با تکه‌های شکلات آب‌شده؛ با فن، دو سینی هم‌زمان.', 'Crisp edges, chewy centres, melting chocolate; two trays at once with the fan.', 'Çıtır kenar, yumuşak iç; fanla iki tepsi birden.') },
        { id: 'cheesecake', cat: 'sweet', group: 'recipe', name: L('چیزکیک', 'Baked cheesecake', 'Cheesecake'), mode: 'conv', temp: 160, time: 55, image: 'rec_cheesecake', desc: L('بافت مخملی و کرمی بدون ترک؛ حرارت ملایم و آرام، بعد استراحت در فر خاموش.', 'Velvety, creamy and crack-free: gentle heat, then a rest in the switched-off oven.', 'Kadife gibi, çatlamayan; düşük ısı ve dinlendirme.') },
        { id: 'muffin', cat: 'sweet', group: 'recipe', name: L('مافین', 'Muffins', 'Muffin'), mode: 'fan', temp: 180, time: 22, image: 'rec_muffin', desc: L('مافین‌های گنبدی با رویه‌ی ترک‌خورده و داخل مرطوب؛ با بلوبری یا شکلات.', 'Tall domed muffins with a crackled top and moist crumb; blueberry or chocolate.', 'Kubbeli, nemli muffin; yaban mersini ya da çikolata.') },
        { id: 'brownie', cat: 'sweet', group: 'recipe', name: L('براونی', 'Brownies', 'Brownie'), mode: 'conv', temp: 175, time: 25, image: 'rec_brownie', desc: L('شکلاتی و غلیظ با رویه‌ی براق و پوسته‌ای؛ کمی زودتر بیرون بیاورید تا مغزش نرم بماند.', 'Fudgy and rich with a shiny crackle top; take it out a little early for a soft heart.', 'Yoğun çikolatalı, parlak kabuklu; içi yumuşak kalsın.') },
        { id: 'yazdi', cat: 'sweet', group: 'recipe', name: L('کیک یزدی', 'Yazdi cupcakes', 'Yazdi keki'), mode: 'conv', temp: 180, time: 20, image: 'rec_yazdi', desc: L('کیک یزدی با عطر هل و گلاب و رویه‌ی پسته؛ کلاهک طلایی و قلب نرم.', 'Persian cupcakes scented with cardamom and rosewater, topped with pistachio.', 'Kakule ve gül suyu kokulu, fıstıklı İran keki.') },
        { id: 'applepie', cat: 'sweet', group: 'recipe', name: L('پای سیب', 'Apple pie', 'Elmalı turta'), mode: 'bottom', temp: 190, time: 45, image: 'rec_applepie', desc: L('خمیر کره‌ای و ترد با سیب و دارچین؛ حرارت پایین کف پای را خیس نمی‌گذارد.', 'Buttery crust, cinnamon apples; bottom heat keeps the base crisp, never soggy.', 'Tereyağlı hamur, tarçınlı elma; alttan ısı tabanı çıtır yapar.') },

        { id: 'chicken', cat: 'meat', group: 'recipe', name: L('مرغ بریان', 'Roast chicken', 'Fırın tavuk'), mode: 'grillfan', temp: 200, time: 60, image: 'rec_chicken', desc: L('پوست طلایی و ترد، گوشت آب‌دار؛ گریل و فن مرغ را از هر طرف یکنواخت بریان می‌کنند.', 'Crackling golden skin, juicy meat; grill and fan roast it evenly from every side.', 'Altın çıtır deri, sulu et; ızgara ve fan her yandan pişirir.') },
        { id: 'drumsticks', cat: 'meat', group: 'recipe', name: L('ران مرغ زعفرانی', 'Saffron drumsticks', 'Safranlı baget'), mode: 'grillfan', temp: 200, time: 40, image: 'rec_drumsticks', desc: L('ران مرغ با زعفران، لیمو و پیاز؛ رویه‌ی کاراملی و داخل لطیف.', 'Drumsticks in saffron, lemon and onion; caramelised outside, tender inside.', 'Safran ve limonlu tavuk but; dışı karamelize.') },
        { id: 'kabab', cat: 'meat', group: 'recipe', name: L('کباب تابه‌ای', 'Oven kabab', 'Fırın kebabı'), mode: 'grill', temp: 240, time: 18, image: 'rec_kabab', desc: L('کباب تابه‌ای ایرانی با گوجه‌ی کبابی؛ گریل داغ برای رنگ و عطر زغالی.', 'Persian pan kabab with charred tomatoes; a fierce grill for colour and smoky aroma.', 'Közlenmiş domatesli İran kebabı; güçlü ızgara.') },
        { id: 'shank', cat: 'meat', group: 'recipe', name: L('ماهیچه', 'Lamb shank', 'Kuzu incik'), mode: 'conv', temp: 160, time: 150, image: 'rec_shank', desc: L('پخت آرام و طولانی تا گوشت خودش از استخوان جدا شود؛ با سس پیاز و زعفران.', 'Slow and low until the meat falls off the bone; with a saffron-onion sauce.', 'Kemikten ayrılana kadar yavaş pişmiş kuzu incik.') },
        { id: 'roastbeef', cat: 'meat', group: 'recipe', name: L('رست‌بیف', 'Roast beef', 'Rosto'), mode: 'fan', temp: 190, time: 50, image: 'rec_roastbeef', desc: L('رویه‌ی برشته و مغز صورتی و آب‌دار؛ ۱۰ دقیقه استراحت قبل از برش فراموش نشود.', 'Seared crust, rosy juicy centre; let it rest 10 minutes before slicing.', 'Dışı kızarmış, içi pembe; dilimlemeden önce dinlendirin.') },
        { id: 'meatballs', cat: 'meat', group: 'recipe', name: L('کوفته‌قلقلی', 'Meatballs', 'Köfte'), mode: 'fan', temp: 200, time: 25, image: 'rec_meatballs', desc: L('کوفته‌های کوچک و آب‌دار در سس گوجه؛ بدون سرخ کردن و بدون پاشیدن روغن.', 'Juicy little meatballs in tomato sauce, no frying, no splatter.', 'Domates soslu sulu köfteler; kızartmadan.') },
        { id: 'turkey', cat: 'meat', group: 'recipe', name: L('بوقلمون', 'Roast turkey', 'Hindi'), mode: 'fan', temp: 170, time: 180, image: 'rec_turkey', desc: L('بوقلمون کامل برای مهمانی؛ هوای داغ آرام آن را تا استخوان می‌پزد و پوستش را طلایی می‌کند.', 'A whole turkey for the feast: gentle hot air cooks it through and turns the skin golden.', 'Sofralık bütün hindi; yavaş sıcak hava ile altın rengi.') },

        { id: 'fish', cat: 'fish', group: 'recipe', name: L('ماهی شکم‌پر', 'Stuffed fish', 'Dolma balık'), mode: 'fan', temp: 180, time: 25, image: 'rec_fish', desc: L('ماهی کامل با سبزی، لیمو و سیر؛ گوشت سفید و لطیف که پوسته پوسته جدا می‌شود.', 'Whole fish filled with herbs, lemon and garlic; tender white flakes.', 'Otlu, limonlu bütün balık; yumuşacık beyaz et.') },
        { id: 'salmon', cat: 'fish', group: 'recipe', name: L('سالمون', 'Salmon fillet', 'Somon'), mode: 'fan', temp: 190, time: 15, image: 'rec_salmon', desc: L('فیله‌ی سالمون با عسل و لیمو؛ بیرون کاراملی، داخل صورتی و کره‌ای.', 'Honey-lemon salmon: glazed outside, buttery and pink inside.', 'Ballı limonlu somon; dışı sırlı, içi pembe.') },
        { id: 'shrimp', cat: 'fish', group: 'recipe', name: L('میگو سیر و کره', 'Garlic shrimp', 'Sarımsaklı karides'), mode: 'grill', temp: 220, time: 8, image: 'rec_shrimp', desc: L('میگوهای درشت با سیر، کره و جعفری؛ چند دقیقه زیر گریل، صورتی و آب‌دار.', 'Plump shrimp with garlic butter and parsley; a few minutes under the grill.', 'Tereyağlı sarımsaklı karides; birkaç dakika ızgara.') },

        { id: 'pizza', cat: 'pasta', group: 'recipe', name: L('پیتزا', 'Pizza', 'Pizza'), mode: 'pizza', temp: 220, time: 15, image: 'rec_pizza', desc: L('کف ترد و برشته، پنیر کش‌دار و حباب‌دار؛ حرارت پایین و فن مثل تنور پیتزا.', 'Crisp blistered base and bubbling stretchy cheese, like a pizza oven.', 'Çıtır taban, uzayan peynir; pizza fırını gibi.') },
        { id: 'lasagna', cat: 'pasta', group: 'recipe', name: L('لازانیا', 'Lasagna', 'Lazanya'), mode: 'conv', temp: 190, time: 35, image: 'rec_lasagna', desc: L('لایه‌های پاستا، سس گوشت و بشامل با رویه‌ی پنیری طلایی و حباب‌دار.', 'Layers of pasta, ragù and béchamel under a bubbling golden cheese crust.', 'Kat kat makarna, kıymalı sos ve beşamel.') },
        { id: 'pasta', cat: 'pasta', group: 'recipe', name: L('ماکارونی فری', 'Pasta bake', 'Fırın makarna'), mode: 'conv', temp: 200, time: 25, image: 'rec_pasta', desc: L('پنه با سس خامه‌ای و پنیر موزارلا؛ گوشه‌های ترد که همه سرش دعوا می‌کنند.', 'Creamy penne under mozzarella, with the crispy corners everyone fights over.', 'Kremalı, mozzarellalı fırın makarna.') },
        { id: 'quiche', cat: 'pasta', group: 'recipe', name: L('کیش', 'Quiche', 'Kiş'), mode: 'bottom', temp: 190, time: 35, image: 'rec_quiche', desc: L('پای فرانسوی با تخم‌مرغ، خامه، اسفناج و پنیر؛ کف ترد و مغز لرزان.', 'French tart of egg, cream, spinach and cheese; crisp base, silky set filling.', 'Yumurta, krema ve ıspanaklı Fransız tartı.') },

        { id: 'veg', cat: 'veg', group: 'recipe', name: L('سبزیجات کبابی', 'Roasted vegetables', 'Közlenmiş sebze'), mode: 'grillfan', temp: 210, time: 25, image: 'rec_veg', desc: L('سبزیجات رنگارنگ با لبه‌های کاراملی؛ فقط روغن زیتون، نمک و آویشن.', 'Colourful vegetables with caramelised edges: just olive oil, salt and thyme.', 'Kenarları karamelize renkli sebzeler.') },
        { id: 'potato', cat: 'veg', group: 'recipe', name: L('سیب‌زمینی تنوری', 'Roast potatoes', 'Fırın patates'), mode: 'fan', temp: 210, time: 40, image: 'rec_potato', desc: L('بیرون ترد و طلایی، داخل مثل پوره؛ با رزماری و سیر.', 'Crunchy golden outside, fluffy inside, with rosemary and garlic.', 'Dışı çıtır, içi pamuk gibi; biberiye ve sarımsak.') },
        { id: 'tahchin', cat: 'veg', group: 'recipe', name: L('ته‌چین', 'Tahchin', 'Tahçin'), mode: 'bottom', temp: 190, time: 80, image: 'rec_tahchin', desc: L('ته‌چین زعفرانی با ته‌دیگ طلایی و ترد؛ حرارت پایین، راز ته‌دیگ یکدست است.', 'Saffron rice cake with a golden crunchy tahdig; bottom heat is the secret.', 'Safranlı pilav keki; altın çıtır tahdig.') },
        { id: 'kuku', cat: 'veg', group: 'recipe', name: L('کوکو سبزی', 'Kuku sabzi', 'Kuku sebzi'), mode: 'conv', temp: 180, time: 30, image: 'rec_kuku', desc: L('کوکوی پرسبزی با گردو و زرشک؛ در فر، پف‌دار و بدون روغن اضافه.', 'Herb frittata with walnuts and barberries; fluffy in the oven, no extra oil.', 'Cevizli, kuşüzümlü otlu omlet.') },
        { id: 'gratin', cat: 'veg', group: 'recipe', name: L('گراتن سیب‌زمینی', 'Potato gratin', 'Patates graten'), mode: 'conv', temp: 180, time: 50, image: 'rec_gratin', desc: L('ورقه‌های نازک سیب‌زمینی در خامه و پنیر؛ آخر کار چند دقیقه گریل برای رویه‌ی طلایی.', 'Thin potato slices in cream and cheese; finish under the grill for a golden top.', 'Kremalı, peynirli ince patates dilimleri.') },
        { id: 'peppers', cat: 'veg', group: 'recipe', name: L('دلمه فلفل', 'Stuffed peppers', 'Biber dolması'), mode: 'fan', temp: 180, time: 45, image: 'rec_peppers', desc: L('فلفل‌های رنگی پر از برنج، گوشت و سبزی؛ پوست کمی کبابی و داخل آب‌دار.', 'Colourful peppers filled with rice, meat and herbs; lightly charred, juicy inside.', 'Pirinçli, kıymalı renkli biber dolması.') },

        { id: 'af_fries', group: 'airfryer', name: L('سیب‌زمینی سرخ‌کرده', 'French fries', 'Patates kızartması'), mode: 'airfry', temp: 200, time: 20, image: 'af_fries', desc: L('ترد و طلایی مثل سرخ‌کن، با یک قاشق روغن؛ وسط پخت یک بار تکان دهید.', 'Crisp and golden like a deep fryer with one spoon of oil; shake once halfway.', 'Bir kaşık yağla fritöz gibi çıtır; yarıda bir kez karıştırın.') },
        { id: 'af_wings', group: 'airfryer', name: L('بال مرغ', 'Chicken wings', 'Tavuk kanadı'), mode: 'airfry', temp: 200, time: 25, image: 'af_wings', desc: L('بال مرغ ترد و آب‌دار با پوست پفکی؛ بعد از پخت با سس دلخواه بپوشانید.', 'Crunchy, juicy wings with blistered skin; toss in your favourite sauce.', 'Çıtır, sulu kanatlar; sevdiğiniz sosla karıştırın.') },
        { id: 'af_nuggets', group: 'airfryer', name: L('ناگت', 'Nuggets', 'Nugget'), mode: 'airfry', temp: 190, time: 15, image: 'af_nuggets', desc: L('ناگت یخ‌زده مستقیم از فریزر؛ بیرون ترد، داخل داغ و نرم.', 'Straight from the freezer: crunchy outside, hot and tender inside.', 'Dondurucudan doğrudan; dışı çıtır, içi yumuşak.') },
        { id: 'af_veg', group: 'airfryer', name: L('سبزیجات ترد', 'Crispy vegetables', 'Çıtır sebze'), mode: 'airfry', temp: 190, time: 18, image: 'af_veg', desc: L('کلم بروکلی، کدو و فلفل با لبه‌های برشته؛ سالم، سریع و خوش‌رنگ.', 'Broccoli, courgette and peppers with toasty edges; quick, healthy, vibrant.', 'Kenarları kızarmış brokoli, kabak ve biber.') },
        { id: 'af_fish', group: 'airfryer', name: L('فیله ماهی', 'Fish fillet', 'Balık fileto'), mode: 'airfry', temp: 190, time: 14, image: 'af_fish', desc: L('فیله‌ی ماهی با پوشش پانکو؛ ترد مثل سوخاری، بدون بوی روغن.', 'Panko-crusted fish fillet, crunchy like fried, with no oil smell.', 'Panko kaplı çıtır balık fileto.') },
        { id: 'af_pizza', group: 'airfryer', name: L('گرم کردن پیتزا', 'Reheat pizza', 'Pizza ısıtma'), mode: 'airfry', temp: 180, time: 6, image: 'af_pizza', desc: L('پیتزای دیروز دوباره ترد می‌شود؛ پنیر آب می‌شود و کف خیس نمی‌شود.', 'Yesterday’s pizza crisps up again: melted cheese, never a soggy base.', 'Dünkü pizza yeniden çıtır; peynir erir.') },

        { id: 'st_veg', group: 'steam', name: L('سبزیجات بخارپز', 'Steamed vegetables', 'Buharda sebze'), mode: 'steam', temp: 100, time: 15, image: 'st_veg', steam: 'high', desc: L('سبزیجات خوش‌رنگ و ترد با همه‌ی ویتامین‌ها؛ بدون آب‌پز شدن و بی‌مزه شدن.', 'Bright, crisp-tender vegetables that keep every vitamin; no boiling away the taste.', 'Vitaminini koruyan canlı renkli sebzeler.') },
        { id: 'st_fish', group: 'steam', name: L('ماهی بخارپز', 'Steamed fish', 'Buharda balık'), mode: 'steam', temp: 90, time: 14, image: 'st_fish', steam: 'medium', desc: L('ماهی لطیف و مرطوب که هرگز خشک نمی‌شود؛ با زنجبیل، لیمو و سبزی.', 'Delicate, moist fish that never dries out; with ginger, lemon and herbs.', 'Asla kurumayan nemli balık; zencefil ve limonla.') },
        { id: 'st_rice', group: 'steam', name: L('برنج', 'Rice', 'Pirinç'), mode: 'steam', temp: 100, time: 30, image: 'st_rice', steam: 'high', desc: L('برنج دانه‌دانه و قد کشیده بدون ته گرفتن؛ آب و برنج را در سینی بریزید.', 'Fluffy separate grains, never stuck to the pot; rice and water in the tray.', 'Tane tane pirinç, asla yapışmaz.') },
        { id: 'st_eggs', group: 'steam', name: L('تخم‌مرغ', 'Eggs', 'Yumurta'), mode: 'steam', temp: 100, time: 12, image: 'st_eggs', steam: 'high', desc: L('تخم‌مرغ دقیقاً همان‌طور که دوست دارید؛ عسلی یا سفت، بدون ترک خوردن پوست.', 'Eggs exactly how you like them, soft or hard, without cracked shells.', 'İstediğiniz kıvamda yumurta, kabuk çatlamaz.') },
        { id: 'st_reheat', group: 'steam', name: L('گرم کردن غذا', 'Reheat', 'Yeniden ısıtma'), mode: 'steamfan', temp: 120, time: 12, image: 'st_reheat', steam: 'medium', desc: L('غذای مانده مثل تازه گرم می‌شود؛ بخار رطوبت را برمی‌گرداند و هوای داغ گرما را.', 'Leftovers taste freshly made: steam brings back moisture, hot air the heat.', 'Artan yemekler taze gibi ısınır.') },
        { id: 'st_dough', group: 'steam', name: L('ورآوردن خمیر', 'Dough proofing', 'Hamur mayalama'), mode: 'steam', temp: 38, time: 40, image: 'st_dough', steam: 'low', desc: L('گرمای ملایم و مرطوب برای ورآمدن سریع و یکنواخت خمیر نان و پیتزا.', 'Gentle moist warmth for a fast, even rise of bread and pizza dough.', 'Hamurun hızlı ve eşit mayalanması için ılık nem.') },

        { id: 'df_meat', group: 'defrost', name: L('گوشت قرمز', 'Red meat', 'Kırmızı et'), mode: 'defrost', time: 13, perKg: 26, weight: 0.5, image: 'df_meat', desc: L('یخ‌زدایی آرام با گردش هوا، بدون پختن لبه‌ها؛ زمان با وزن تنظیم می‌شود.', 'Gentle air defrosting that never cooks the edges; time follows the weight.', 'Kenarları pişirmeden nazik buz çözme.') },
        { id: 'df_poultry', group: 'defrost', name: L('مرغ', 'Poultry', 'Tavuk'), mode: 'defrost', time: 30, perKg: 30, weight: 1, image: 'df_poultry', desc: L('مرغ کامل یا تکه‌ای، یکنواخت و بهداشتی؛ وسط کار برگردانید.', 'Whole or in pieces, evenly and hygienically; turn it over halfway.', 'Bütün ya da parça tavuk, eşit şekilde.') },
        { id: 'df_fish', group: 'defrost', name: L('ماهی و میگو', 'Fish & seafood', 'Balık'), mode: 'defrost', time: 9, perKg: 18, weight: 0.5, image: 'df_fish', desc: L('ماهی و میگو بدون از دست دادن بافت لطیف و آب طبیعی‌شان.', 'Fish and seafood keep their delicate texture and natural juices.', 'Deniz ürünleri dokusunu korur.') },
        { id: 'df_bread', group: 'defrost', name: L('نان', 'Bread', 'Ekmek'), mode: 'defrost', time: 6, perKg: 12, weight: 0.5, image: 'df_bread', desc: L('نان یخ‌زده مثل تازه نرم می‌شود؛ برای ترد شدن، دو دقیقه هوای داغ بدهید.', 'Frozen bread turns soft as fresh; two minutes of hot air for a crisp crust.', 'Donmuş ekmek taze gibi yumuşar.') },
        { id: 'df_cake', group: 'defrost', name: L('کیک و شیرینی', 'Cake & pastry', 'Kek, pasta'), mode: 'defrost', time: 8, perKg: 16, weight: 0.5, image: 'df_cake', desc: L('کیک و شیرینی بدون آب انداختن و بدون آب شدن خامه.', 'Cakes and pastries thaw without sweating or melting the cream.', 'Kek ve pastalar kremayı eritmeden çözülür.') },

        { id: 'descale', group: 'service', name: L('رسوب‌زدایی', 'Descaling', 'Kireç çözme'), mode: 'steam', temp: 90, time: 20, image: 'set_descale', steam: 'high', desc: L('رسوب‌های مخزن و مسیر بخار شسته می‌شود تا بخار همیشه تمیز و قوی بماند.', 'Cleans scale from the tank and steam path so the steam stays clean and strong.', 'Buhar yolunu kireçten temizler.') },
      ],

      /* Screens (nodes). on = { trigger: { to, action, arg } }.
         Special targets: @back (previous screen), @home, @stay (stay here).
         Touches that every screen understands (unless a screen connects them elsewhere):
         back = ‹ button, home = ⌂ button, lamp = light button, lock = child lock, resume = the small cooking chip. */
      nodes: {
        sleep: { type: 'blank', title: L('صفحه خاموش', 'Screen off'), x: 0, y: 0, on: { wake: { to: 'standby' } } },
        standby: {
          type: 'standby', title: L('آماده‌به‌کار · ساعت', 'Standby · clock'), x: 0, y: 170,
          params: { idle: 45, hint: L('برای روشن کردن فر، دکمه را لمس کنید', 'Touch to turn the oven on', 'Fırını açmak için dokunun') },
          on: { power: { to: 'splash', action: 'power_on' }, timer: { to: 'set_ktimer' }, idle: { to: 'sleep' } },
        },
        splash: {
          type: 'splash', title: L('لوگوی روشن شدن', 'Power-on logo'), x: 300, y: 120,
          params: { image: 'logo', text: L('Bingo', 'Bingo'), duration: 2.6 },
          on: { timeout: { to: 'home' } },
        },
        set_ktimer: {
          type: 'value', title: L('تایمر آشپزخانه', 'Kitchen timer'), x: 300, y: 330,
          params: { field: 'ktimer', label: L('تایمر آشپزخانه', 'Kitchen timer', 'Mutfak zamanlayıcısı') },
          on: { ok: { to: '@back', action: 'start_ktimer' }, back: { to: '@back' } },
        },
        home: {
          type: 'menu', title: L('منوی اصلی', 'Main menu'), x: 600, y: 60,
          params: { layout: 'cover', bar: 'home', aspect: '4/3', idle: 300, background: 'home_bg' },
          items: [
            { id: 'recipe', label: L('دستور پخت', 'Recipe', 'Tarifler'), icon: 'home_recipe', desc: L('مجموعه‌ای از دستورهای پخت انواع غذا، شیرینی و نان.', 'A collection of recipes for dishes, pastry and bread.', 'Yemek, pasta ve ekmek tarifleri.') },
            { id: 'airfryer', label: L('هواپز', 'Air Fryer', 'Air Fryer'), icon: 'home_airfryer', desc: L('گردش هوای داغ ۳۶۰ درجه برای برشته و ترد کردن غذاها بدون نیاز به روغن.', '360° hot-air circulation for crispy food without oil.', '360° sıcak hava ile yağsız çıtır yemekler.') },
            { id: 'steam', label: L('بخارپز', 'Steam Cooking', 'Buharda pişirme'), icon: 'home_steam', desc: L('پخت غذا با بخار آب برای حفظ طعم و تازگی آن.', 'Cooking with steam to keep flavour and freshness.', 'Lezzeti ve tazeliği korumak için buhar.') },
            { id: 'defrost', label: L('یخ‌زدایی', 'Defrost', 'Buz çözme'), icon: 'home_defrost', desc: L('یخ‌زدایی ملایم و یکنواخت بدون تغییر در بافت مواد غذایی.', 'Gentle, even defrosting that keeps the texture of food.', 'Dokuyu bozmadan nazik buz çözme.') },
            { id: 'multistep', label: L('پخت چند مرحله‌ای', 'Multi-Step Cooking', 'Çok adımlı pişirme'), icon: 'home_multistep', desc: L('برنامه‌ریزی متوالی مراحل مختلف پخت.', 'Plan several cooking steps that run one after another.', 'Art arda çalışan pişirme adımları.') },
            { id: 'favorite', label: L('تنظیمات مورد علاقه', 'Favorite Preset', 'Favoriler'), icon: 'home_favorite', desc: L('دسترسی سریع و ذخیره‌سازی برنامه‌های پخت اختصاصی و پرکاربرد شما با یک لمس.', 'Your own most-used programs, one touch away.', 'En sık kullandığınız programlar tek dokunuşta.') },
            { id: 'manual', label: L('حالت پیشرفته دستی', 'Manual Cooking', 'Manuel pişirme'), icon: 'home_manual', desc: L('کنترل حرفه‌ای و کامل بر دما، المنت‌های بالا، پایین و سرعت فن کانوکشن.', 'Full control of temperature, top and bottom elements and the convection fan.', 'Sıcaklık, rezistanslar ve fan üzerinde tam kontrol.') },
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
            layout: 'grid', cols: 4, source: 'programs:recipe', header: L('دستور پخت', 'Recipe', 'Tarifler'),
            categories: [
              { id: 'bread', label: L('نان', 'Bread', 'Ekmek') }, { id: 'sweet', label: L('کیک و شیرینی', 'Cakes & sweets', 'Tatlılar') },
              { id: 'meat', label: L('گوشت و مرغ', 'Meat & poultry', 'Et ve tavuk') }, { id: 'fish', label: L('ماهی و میگو', 'Fish & seafood', 'Deniz ürünleri') },
              { id: 'pasta', label: L('پیتزا و پاستا', 'Pizza & pasta', 'Pizza ve makarna') }, { id: 'veg', label: L('سبزیجات و ایرانی', 'Vegetables & Persian', 'Sebze ve İran') },
            ],
          },
          on: { pick: { to: 'setup', action: 'select_program' } },
        },
        airfryer: {
          type: 'menu', title: L('هواپز', 'Air fryer'), x: 960, y: 150,
          params: { layout: 'cover', source: 'programs:airfryer', header: L('هواپز', 'Air Fryer', 'Air Fryer'), aspect: '1/1' },
          on: { pick: { to: 'setup', action: 'select_program' } },
        },
        steam: {
          type: 'menu', title: L('بخارپز', 'Steam cooking'), x: 960, y: 300,
          params: { layout: 'cover', source: 'programs:steam', header: L('بخارپز', 'Steam Cooking', 'Buharda pişirme'), aspect: '1/1' },
          on: { pick: { to: 'setup', action: 'select_program' } },
        },
        defrost: {
          type: 'menu', title: L('یخ‌زدایی', 'Defrost'), x: 960, y: 450,
          params: { layout: 'grid', source: 'programs:defrost', header: L('یخ‌زدایی بر اساس نوع غذا', 'Defrost by food type', 'Yiyeceğe göre buz çözme') },
          on: { pick: { to: 'setup', action: 'select_program' } },
        },
        favorites: {
          type: 'menu', title: L('مورد علاقه‌ها', 'Favourites'), x: 960, y: 600,
          params: { layout: 'grid', source: 'saved', header: L('تنظیمات مورد علاقه', 'Favorite Preset', 'Favoriler'), empty: L('هنوز برنامه‌ای ذخیره نشده.\nدر صفحه‌ی تنظیم پخت یا پایان پخت، ♡ را بزنید.', 'Nothing saved yet.\nTouch ♡ on the cooking setup or when cooking ends.', 'Henüz kayıt yok.') },
          on: { pick: { to: 'setup', action: 'select_saved' }, pick_multi: { to: 'multistep' } },
        },
        modes: {
          type: 'menu', title: L('حالت‌های پخت دستی', 'Manual modes'), x: 960, y: 750,
          params: { layout: 'cover', source: 'modes', header: L('حالت پیشرفته دستی', 'Manual Cooking', 'Manuel pişirme'), aspect: '1/1' },
          on: { pick: { to: 'setup', action: 'select_mode' } },
        },
        multistep: {
          type: 'steps', title: L('پخت چند مرحله‌ای', 'Multi-step cooking'), x: 960, y: 900,
          params: { header: L('پخت چند مرحله‌ای', 'Multi-Step Cooking', 'Çok adımlı pişirme') },
          on: {
            'item:add': { to: 'step_modes', action: 'new_step' },
            'item:edit': { to: 'step_setup', action: 'edit_step' },
            'item:go': { to: 'running', action: 'start_multi' },
          },
        },
        step_modes: {
          type: 'menu', title: L('حالت مرحله', 'Step mode'), x: 1320, y: 900,
          params: { layout: 'cover', source: 'modes', header: L('حالت این مرحله', 'Mode of this step', 'Bu adımın modu'), aspect: '1/1' },
          on: { pick: { to: 'step_setup', action: 'select_mode' } },
        },
        step_setup: {
          type: 'setup', title: L('تنظیم مرحله', 'Step setup'), x: 1680, y: 900,
          params: { rows: [{ id: 'temp', field: 'temp' }, { id: 'time', field: 'time' }], goLabel: L('ثبت مرحله', 'Save step', 'Adımı kaydet'), noFav: true },
          on: { 'item:temp': { to: 'set_temp' }, 'item:time': { to: 'set_time' }, 'item:go': { to: 'multistep', action: 'commit_step' } },
        },
        settings: {
          type: 'menu', title: L('تنظیمات', 'Settings'), x: 960, y: 1080,
          params: { layout: 'list', cols: 2, header: L('تنظیمات', 'Settings', 'Ayarlar') },
          items: [
            { id: 'lang', label: L('زبان', 'Language', 'Dil'), icon: 'set_lang', sub: 'lang' },
            { id: 'clock', label: L('ساعت', 'Clock', 'Saat'), icon: 'set_clock', sub: 'clock' },
            { id: 'date', label: L('تاریخ', 'Date', 'Tarih'), icon: 'set_date', sub: 'date' },
            { id: 'bright', label: L('روشنایی صفحه', 'Brightness', 'Parlaklık'), icon: 'set_bright', sub: 'bright' },
            { id: 'sound', label: L('صدا', 'Sound', 'Ses'), icon: 'set_sound', sub: 'volume' },
            { id: 'unit', label: L('واحد دما', 'Temperature unit', 'Sıcaklık birimi'), icon: 'set_unit', sub: 'unit' },
            { id: 'lock', label: L('قفل کودک', 'Child lock', 'Çocuk kilidi'), icon: 'set_lock' },
            { id: 'descale', label: L('رسوب‌زدایی مخزن بخار', 'Descale steam system', 'Kireç çözme'), icon: 'set_descale' },
            { id: 'reset', label: L('بازگشت به تنظیمات کارخانه', 'Factory reset', 'Fabrika ayarları'), icon: 'set_reset' },
          ],
          on: {
            'item:lang': { to: 'set_lang' }, 'item:clock': { to: 'set_clock' }, 'item:date': { to: 'set_date' },
            'item:bright': { to: 'set_bright' }, 'item:sound': { to: 'set_sound' }, 'item:unit': { to: 'set_unit' },
            'item:lock': { to: '@home', action: 'lock' }, 'item:descale': { to: 'descale_confirm' }, 'item:reset': { to: 'reset_confirm' },
          },
        },
        set_lang: {
          type: 'menu', title: L('زبان', 'Language'), x: 1320, y: 1080,
          params: { layout: 'list', header: L('زبان', 'Language', 'Dil'), checkField: 'lang' },
          items: [{ id: 'fa', label: 'فارسی' }, { id: 'en', label: 'English' }, { id: 'tr', label: 'Türkçe' }],
          on: { 'item:fa': { to: '@back', action: 'set', arg: 'lang=fa' }, 'item:en': { to: '@back', action: 'set', arg: 'lang=en' }, 'item:tr': { to: '@back', action: 'set', arg: 'lang=tr' } },
        },
        set_clock: { type: 'value', title: L('تنظیم ساعت', 'Set clock'), x: 1320, y: 1240, params: { init: 'clock', label: L('ساعت', 'Clock', 'Saat') }, on: { ok: { to: '@back', action: 'apply_clock' } } },
        set_date: { type: 'value', title: L('تنظیم تاریخ', 'Set date'), x: 1320, y: 1370, params: { init: 'date', label: L('تاریخ', 'Date', 'Tarih') }, on: { ok: { to: '@back', action: 'apply_date' } } },
        set_bright: { type: 'value', title: L('روشنایی صفحه', 'Brightness'), x: 1320, y: 1500, params: { field: 'bright', label: L('روشنایی صفحه', 'Brightness', 'Parlaklık') }, on: { ok: { to: '@back' } } },
        set_sound: {
          type: 'menu', title: L('صدا', 'Sound'), x: 1320, y: 1630,
          params: { layout: 'list', header: L('صدای دکمه‌ها و هشدار', 'Key and alarm sound', 'Ses'), checkField: 'volume' },
          items: [{ id: 'high', label: L('زیاد', 'High', 'Yüksek') }, { id: 'medium', label: L('متوسط', 'Medium', 'Orta') }, { id: 'low', label: L('کم', 'Low', 'Düşük') }, { id: 'off', label: L('بی‌صدا', 'Off', 'Kapalı') }],
          on: { 'item:high': { to: '@back', action: 'set', arg: 'volume=high' }, 'item:medium': { to: '@back', action: 'set', arg: 'volume=medium' }, 'item:low': { to: '@back', action: 'set', arg: 'volume=low' }, 'item:off': { to: '@back', action: 'set', arg: 'volume=off' } },
        },
        set_unit: {
          type: 'menu', title: L('واحد دما', 'Temperature unit'), x: 1320, y: 1810,
          params: { layout: 'list', header: L('واحد دما', 'Temperature unit', 'Sıcaklık birimi'), checkField: 'unit' },
          items: [{ id: 'c', label: L('سلسیوس (°C)', 'Celsius (°C)', 'Santigrat (°C)') }, { id: 'f', label: L('فارنهایت (°F)', 'Fahrenheit (°F)', 'Fahrenhayt (°F)') }],
          on: { 'item:c': { to: '@back', action: 'set', arg: 'unit=c' }, 'item:f': { to: '@back', action: 'set', arg: 'unit=f' } },
        },
        descale_confirm: {
          type: 'confirm', title: L('تأیید رسوب‌زدایی', 'Confirm descaling'), x: 1320, y: 1960,
          params: { text: L('رسوب‌زدایی شروع شود؟\nمخزن را با محلول رسوب‌زدا پر کنید.', 'Start descaling?\nFill the tank with descaler first.', 'Kireç çözme başlasın mı?'), yes: L('شروع', 'Start', 'Başlat'), no: L('انصراف', 'Cancel', 'İptal'), icon: 'set_descale', tone: 'ok' },
          on: { yes: { to: 'running', action: 'start_program', arg: 'descale' }, no: { to: '@back' } },
        },
        reset_confirm: {
          type: 'confirm', title: L('تأیید بازنشانی', 'Confirm reset'), x: 1320, y: 2110,
          params: { text: L('همه‌ی تنظیمات و مورد علاقه‌ها پاک شود؟', 'Erase all settings and favourites?', 'Tüm ayarlar silinsin mi?'), yes: L('پاک شود', 'Erase', 'Sil'), no: L('انصراف', 'Cancel', 'İptal'), icon: 'warn' },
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
          params: { layout: 'list', header: L('شدت بخار', 'Steam level', 'Buhar seviyesi'), checkField: 'sel.steam' },
          items: [{ id: 'low', label: L('کم · برای نان و خمیر', 'Low · bread, dough', 'Düşük'), icon: 'ic_steam' }, { id: 'medium', label: L('متوسط · ماهی و گوشت', 'Medium · fish, meat', 'Orta'), icon: 'ic_steam' }, { id: 'high', label: L('زیاد · سبزیجات و برنج', 'High · vegetables, rice', 'Yüksek'), icon: 'ic_steam' }],
          on: { 'item:low': { to: '@back', action: 'set', arg: 'sel.steam=low' }, 'item:medium': { to: '@back', action: 'set', arg: 'sel.steam=medium' }, 'item:high': { to: '@back', action: 'set', arg: 'sel.steam=high' } },
        },
        set_start: {
          type: 'menu', title: L('نحوه شروع', 'How to start'), x: 1680, y: 570,
          params: { layout: 'list', header: L('نحوه شروع', 'How to start', 'Başlatma'), checkField: 'sel.start' },
          items: [
            { id: 'now', label: L('فوری شروع شود', 'Start now', 'Hemen başlat'), icon: 'ic_play' },
            { id: 'preheat', label: L('اول پیش‌گرم شود', 'Preheat first', 'Önce ön ısıtma'), icon: 'ic_temp' },
            { id: 'delay', label: L('با تأخیر شروع شود', 'Delayed start', 'Gecikmeli başlat'), icon: 'ic_delay' },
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
          params: { text: L('آب مخزن کافی نیست.\nمخزن را پر کنید و «پر شد» را بزنید.', 'Not enough water.\nFill the tank, then touch “Filled”.', 'Su yetersiz. Hazneyi doldurun.'), yes: L('پر شد', 'Filled', 'Doldu'), no: L('انصراف', 'Cancel', 'İptal'), icon: 'ic_water', tone: 'ok' },
          on: { yes: { to: '@back', action: 'fill_water' }, no: { to: '@back' } },
        },
        running: {
          type: 'running', title: L('در حال پخت', 'Cooking'), x: 2040, y: 120,
          on: { temp: { to: 'set_temp' }, time: { to: 'set_time' }, pause: { to: '@stay', action: 'pause_toggle' }, stop: { to: 'stop_confirm' }, done: { to: 'finished' }, back: { to: '@home' } },
        },
        stop_confirm: {
          type: 'confirm', title: L('تأیید توقف', 'Confirm stop'), x: 2400, y: 60,
          params: { text: L('پخت متوقف شود؟', 'Stop cooking?', 'Pişirme durdurulsun mu?'), yes: L('توقف', 'Stop', 'Durdur'), no: L('ادامه پخت', 'Keep cooking', 'Devam'), icon: 'warn' },
          on: { yes: { to: 'home', action: 'stop_cooking' }, no: { to: '@back' } },
        },
        finished: {
          type: 'menu', title: L('پایان پخت', 'Cooking done'), x: 2400, y: 240,
          params: { layout: 'actions', header: L('نوش جان!', 'Enjoy your meal!', 'Afiyet olsun!'), headerImage: 'chef' },
          items: [
            { id: 'plus5', label: L('۵ دقیقه بیشتر', '+5 minutes', '+5 dakika'), icon: 'ic_plus' },
            { id: 'save', label: L('افزودن به مورد علاقه', 'Add to favourites', 'Favorilere ekle'), icon: 'ic_heart' },
            { id: 'home', label: L('منوی اصلی', 'Main menu', 'Ana menü'), icon: 'ic_home' },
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
