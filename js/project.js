/* Default project for the Bingo touch display: cooking modes, programs and the full screen flow (nodes + edges).
   Everything here can be changed live in the editor; it is only the starting point. */
(function () {
  const A = (window.App = window.App || {});
  const L = (fa, en, tr) => ({ fa, en, tr: tr || en });

  A.defaultProject = function () {
    return A.mirrorX({
      version: 1,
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
        { id: 'pizza', group: 'recipe', name: L('پیتزا', 'Pizza'), mode: 'pizza', temp: 220, time: 15, image: 'rec_pizza' },
        { id: 'cake', group: 'recipe', name: L('کیک', 'Cake', 'Kek'), mode: 'conv', temp: 175, time: 40, image: 'rec_cake' },
        { id: 'chicken', group: 'recipe', name: L('مرغ بریان', 'Roast chicken', 'Tavuk'), mode: 'grillfan', temp: 200, time: 60, image: 'rec_chicken' },
        { id: 'bread', group: 'recipe', name: L('نان', 'Bread', 'Ekmek'), mode: 'steamfan', temp: 210, time: 30, image: 'rec_bread', steam: 'low' },
        { id: 'cookie', group: 'recipe', name: L('کوکی', 'Cookies', 'Kurabiye'), mode: 'fan', temp: 170, time: 12, image: 'rec_cookie' },
        { id: 'fish', group: 'recipe', name: L('ماهی', 'Fish', 'Balık'), mode: 'fan', temp: 180, time: 20, image: 'rec_fish' },
        { id: 'lasagna', group: 'recipe', name: L('لازانیا', 'Lasagna'), mode: 'conv', temp: 190, time: 35, image: 'rec_lasagna' },
        { id: 'veg', group: 'recipe', name: L('سبزیجات کبابی', 'Roasted vegetables', 'Közlenmiş sebze'), mode: 'grillfan', temp: 210, time: 25, image: 'rec_veg' },

        { id: 'af_fries', group: 'airfryer', name: L('سیب‌زمینی سرخ‌کرده', 'French fries', 'Patates kızartması'), mode: 'airfry', temp: 200, time: 20, image: 'af_fries' },
        { id: 'af_wings', group: 'airfryer', name: L('بال مرغ', 'Chicken wings', 'Tavuk kanadı'), mode: 'airfry', temp: 200, time: 25, image: 'af_wings' },
        { id: 'af_nuggets', group: 'airfryer', name: L('ناگت', 'Nuggets', 'Nugget'), mode: 'airfry', temp: 190, time: 15, image: 'af_nuggets' },
        { id: 'af_veg', group: 'airfryer', name: L('سبزیجات ترد', 'Crispy vegetables', 'Çıtır sebze'), mode: 'airfry', temp: 190, time: 18, image: 'af_veg' },
        { id: 'af_fish', group: 'airfryer', name: L('فیله ماهی', 'Fish fillet', 'Balık fileto'), mode: 'airfry', temp: 190, time: 14, image: 'af_fish' },
        { id: 'af_pizza', group: 'airfryer', name: L('گرم کردن پیتزا', 'Reheat pizza', 'Pizza ısıtma'), mode: 'airfry', temp: 180, time: 6, image: 'af_pizza' },

        { id: 'st_veg', group: 'steam', name: L('سبزیجات بخارپز', 'Steamed vegetables', 'Buharda sebze'), mode: 'steam', temp: 100, time: 15, image: 'st_veg', steam: 'high' },
        { id: 'st_fish', group: 'steam', name: L('ماهی بخارپز', 'Steamed fish', 'Buharda balık'), mode: 'steam', temp: 90, time: 14, image: 'st_fish', steam: 'medium' },
        { id: 'st_rice', group: 'steam', name: L('برنج', 'Rice', 'Pirinç'), mode: 'steam', temp: 100, time: 30, image: 'st_rice', steam: 'high' },
        { id: 'st_eggs', group: 'steam', name: L('تخم‌مرغ', 'Eggs', 'Yumurta'), mode: 'steam', temp: 100, time: 12, image: 'st_eggs', steam: 'high' },
        { id: 'st_reheat', group: 'steam', name: L('گرم کردن غذا', 'Reheat', 'Yeniden ısıtma'), mode: 'steamfan', temp: 120, time: 12, image: 'st_reheat', steam: 'medium' },
        { id: 'st_dough', group: 'steam', name: L('ورآوردن خمیر', 'Dough proofing', 'Hamur mayalama'), mode: 'steam', temp: 38, time: 40, image: 'st_dough', steam: 'low' },

        { id: 'df_meat', group: 'defrost', name: L('گوشت قرمز', 'Red meat', 'Kırmızı et'), mode: 'defrost', time: 13, perKg: 26, weight: 0.5, image: 'df_meat' },
        { id: 'df_poultry', group: 'defrost', name: L('مرغ', 'Poultry', 'Tavuk'), mode: 'defrost', time: 30, perKg: 30, weight: 1, image: 'df_poultry' },
        { id: 'df_fish', group: 'defrost', name: L('ماهی و میگو', 'Fish & seafood', 'Balık'), mode: 'defrost', time: 9, perKg: 18, weight: 0.5, image: 'df_fish' },
        { id: 'df_bread', group: 'defrost', name: L('نان', 'Bread', 'Ekmek'), mode: 'defrost', time: 6, perKg: 12, weight: 0.5, image: 'df_bread' },
        { id: 'df_cake', group: 'defrost', name: L('کیک و شیرینی', 'Cake & pastry', 'Kek, pasta'), mode: 'defrost', time: 8, perKg: 16, weight: 0.5, image: 'df_cake' },

        { id: 'descale', group: 'service', name: L('رسوب‌زدایی', 'Descaling', 'Kireç çözme'), mode: 'steam', temp: 90, time: 20, image: 'set_descale', steam: 'high' },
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
          params: { image: 'logo', text: L('', ''), duration: 1.8 },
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
          params: { layout: 'grid', source: 'programs:recipe', header: L('دستور پخت', 'Recipe', 'Tarifler') },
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
