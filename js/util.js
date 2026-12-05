/* Shared helpers: DOM, i18n, numbers, time, Jalali calendar. */
(function () {
  const A = (window.App = window.App || {});

  A.$ = (s, r = document) => r.querySelector(s);
  A.$$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  A.esc = (s) =>
    String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  A.clone = (o) => JSON.parse(JSON.stringify(o));
  A.debounce = (f, ms) => {
    let h;
    return (...a) => {
      clearTimeout(h);
      h = setTimeout(() => f(...a), ms);
    };
  };
  A.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  A.getPath = (o, p) => String(p).split('.').reduce((a, k) => (a == null ? a : a[k]), o);
  A.setPath = (o, p, v) => {
    const ks = String(p).split('.');
    const last = ks.pop();
    const t = ks.reduce((a, k) => (a[k] = a[k] && typeof a[k] === 'object' ? a[k] : {}), o);
    t[last] = v;
  };

  /* ---------- language ---------- */
  A.lang = () => (A.engine && A.engine.ctx.lang) || 'fa';
  A.t = (l) => {
    if (l == null) return '';
    if (typeof l !== 'object') return String(l);
    const g = A.lang();
    return l[g] || l.fa || l.en || '';
  };
  const FA = '۰۱۲۳۴۵۶۷۸۹';
  A.num = (v) => {
    const s = String(v);
    return A.lang() === 'fa' ? s.replace(/\d/g, (d) => FA[d]) : s;
  };
  A.pad = (n, w = 2) => String(n).padStart(w, '0');
  /* Temperatures are stored in °C. The display shows °C or °F (setting «unit»). */
  A.isF = () => !!(A.engine && A.engine.ctx.unit === 'f');
  A.cToU = (c) => (A.isF() ? Math.round((c * 9) / 5 + 32) : Math.round(c));
  A.unit = () => (A.isF() ? '°F' : '°C');
  /* number + degree sign, isolated left-to-right so the ° stays after the digits in Persian text */
  A.deg = (v) => '⁦' + A.num(A.cToU(v)) + '°⁩';
  A.kg = (v) => '⁦' + A.num((+v).toFixed(1)) + (A.lang() === 'fa' ? ' کیلو' : ' kg') + '⁩';
  A.hm = (min) => A.num(Math.floor(min / 60) + ':' + A.pad(Math.floor(min % 60)));
  A.mmss = (sec) => {
    sec = Math.max(0, Math.ceil(sec));
    const h = Math.floor(sec / 3600),
      m = Math.floor((sec % 3600) / 60),
      s = sec % 60;
    return A.num(h ? h + ':' + A.pad(m) + ':' + A.pad(s) : A.pad(m) + ':' + A.pad(s));
  };
  A.durText = (min) => {
    if (!min) return A.s('noTimer');
    const h = Math.floor(min / 60),
      m = min % 60;
    const L = A.lang();
    if (L === 'fa') return [h ? A.num(h) + ' ساعت' : '', m ? A.num(m) + ' دقیقه' : ''].filter(Boolean).join(' و ');
    if (L === 'tr') return [h ? h + ' sa' : '', m ? m + ' dk' : ''].filter(Boolean).join(' ');
    return [h ? h + ' h' : '', m ? m + ' min' : ''].filter(Boolean).join(' ');
  };

  /* ---------- display strings (fa / en / tr) ---------- */
  A.STR = {
    noTimer: { fa: 'بدون تایمر', en: 'No timer', tr: 'Zamanlayıcı yok' },
    temp: { fa: 'دما', en: 'Temperature', tr: 'Sıcaklık' },
    time: { fa: 'زمان پخت', en: 'Cooking time', tr: 'Pişirme süresi' },
    delay: { fa: 'شروع با تأخیر', en: 'Delayed start', tr: 'Gecikmeli başlatma' },
    startMode: { fa: 'شروع', en: 'Start', tr: 'Başlat' },
    start: { fa: 'شروع پخت', en: 'Start', tr: 'Başlat' },
    now: { fa: 'فوری', en: 'Now', tr: 'Hemen' },
    preheat: { fa: 'با پیش‌گرم', en: 'Preheat first', tr: 'Ön ısıtma' },
    delayed: { fa: 'با تأخیر', en: 'Delayed', tr: 'Gecikmeli' },
    endsAt: { fa: 'پایان ساعت', en: 'Ends at', tr: 'Bitiş' },
    startsAt: { fa: 'شروع ساعت', en: 'Starts at', tr: 'Başlangıç' },
    preheating: { fa: 'پیش‌گرم', en: 'Preheating', tr: 'Ön ısıtma' },
    cooking: { fa: 'در حال پخت', en: 'Cooking', tr: 'Pişiriliyor' },
    waiting: { fa: 'در انتظار شروع', en: 'Waiting to start', tr: 'Başlamayı bekliyor' },
    target: { fa: 'هدف', en: 'Target', tr: 'Hedef' },
    now2: { fa: 'فعلی', en: 'Now', tr: 'Şimdi' },
    elapsed: { fa: 'گذشته', en: 'Elapsed', tr: 'Geçen' },
    noHeat: { fa: 'بدون حرارت', en: 'No heat', tr: 'Isıtma yok' },
    noCook: { fa: 'پختی در جریان نیست', en: 'Nothing is cooking', tr: 'Pişirme yok' },
    lampOn: { fa: 'چراغ روشن شد', en: 'Light on', tr: 'Lamba açık' },
    lampOff: { fa: 'چراغ خاموش شد', en: 'Light off', tr: 'Lamba kapalı' },
    on: { fa: 'روشن', en: 'On', tr: 'Açık' },
    off: { fa: 'خاموش', en: 'Off', tr: 'Kapalı' },
    preheatDone: { fa: 'فر آماده است؛ غذا را بگذارید', en: 'Oven is ready — put food in', tr: 'Fırın hazır' },
    delayDone: { fa: 'پخت شروع شد', en: 'Cooking started', tr: 'Pişirme başladı' },
    stopped: { fa: 'پخت متوقف شد', en: 'Cooking stopped', tr: 'Pişirme durduruldu' },
    saved: { fa: 'در «برنامه‌های من» ذخیره شد', en: 'Saved to My programs', tr: 'Kaydedildi' },
    stopFirst: { fa: 'اول پخت را متوقف کنید', en: 'Stop cooking first', tr: 'Önce pişirmeyi durdurun' },
    left: { fa: 'باقی‌مانده', en: 'left', tr: 'kaldı' },
    hRotate: { fa: 'چرخش', en: 'Turn', tr: 'Çevir' },
    hSelect: { fa: 'انتخاب', en: 'Select', tr: 'Seç' },
    hOpen: { fa: 'ورود', en: 'Open', tr: 'Aç' },
    hBack: { fa: 'بازگشت', en: 'Back', tr: 'Geri' },
    hAdjust: { fa: 'تنظیم', en: 'Adjust', tr: 'Ayarla' },
    hOk: { fa: 'تأیید', en: 'OK', tr: 'Tamam' },
    hCancel: { fa: 'انصراف', en: 'Cancel', tr: 'İptal' },
    hNext: { fa: 'بعدی', en: 'Next', tr: 'Sonraki' },
    hOptions: { fa: 'گزینه‌ها', en: 'Options', tr: 'Seçenekler' },
    hStop: { fa: 'توقف', en: 'Stop', tr: 'Durdur' },
    hPower: { fa: 'روشن کردن', en: 'Turn on', tr: 'Aç' },
    paused: { fa: 'متوقف موقت', en: 'Paused', tr: 'Duraklatıldı' },
    pause: { fa: 'مکث', en: 'Pause', tr: 'Duraklat' },
    resume: { fa: 'ادامه', en: 'Resume', tr: 'Devam' },
    stop: { fa: 'توقف', en: 'Stop', tr: 'Durdur' },
    doorOpen: { fa: 'درِ فر باز است', en: 'Oven door is open', tr: 'Fırın kapağı açık' },
    doorClosed: { fa: 'در بسته شد · پخت ادامه دارد', en: 'Door closed · cooking resumes', tr: 'Kapak kapandı' },
    water: { fa: 'مخزن آب', en: 'Water tank', tr: 'Su haznesi' },
    waterLow: { fa: 'مخزن آب را پر کنید', en: 'Fill the water tank', tr: 'Su haznesini doldurun' },
    waterFull: { fa: 'مخزن آب پر شد', en: 'Water tank filled', tr: 'Hazne dolu' },
    steam: { fa: 'شدت بخار', en: 'Steam level', tr: 'Buhar seviyesi' },
    steamLow: { fa: 'کم', en: 'Low', tr: 'Düşük' },
    steamMed: { fa: 'متوسط', en: 'Medium', tr: 'Orta' },
    steamHigh: { fa: 'زیاد', en: 'High', tr: 'Yüksek' },
    weight: { fa: 'وزن', en: 'Weight', tr: 'Ağırlık' },
    step: { fa: 'مرحله', en: 'Step', tr: 'Adım' },
    stepDone: { fa: 'مرحله بعد شروع شد', en: 'Next step started', tr: 'Sonraki adım' },
    addStep: { fa: 'افزودن مرحله', en: 'Add step', tr: 'Adım ekle' },
    saveStep: { fa: 'ثبت مرحله', en: 'Save step', tr: 'Adımı kaydet' },
    noSteps: { fa: 'هنوز مرحله‌ای اضافه نشده', en: 'No steps yet', tr: 'Henüz adım yok' },
    stepTime: { fa: 'برای این مرحله زمان تعیین کنید', en: 'Set a time for this step', tr: 'Bu adım için süre girin' },
    maxSteps: { fa: 'حداکثر ۳ مرحله', en: 'Up to 3 steps', tr: 'En fazla 3 adım' },
    ok: { fa: 'تأیید', en: 'OK', tr: 'Tamam' },
    cancel: { fa: 'انصراف', en: 'Cancel', tr: 'İptal' },
    back: { fa: 'بازگشت', en: 'Back', tr: 'Geri' },
    home: { fa: 'خانه', en: 'Home', tr: 'Ana sayfa' },
    favAdd: { fa: 'به علاقه‌مندی‌ها اضافه شد', en: 'Added to favourites', tr: 'Favorilere eklendi' },
    inFav: { fa: 'در مورد علاقه‌ها ✓', en: 'In favourites ✓', tr: 'Favorilerde ✓' },
    favDel: { fa: 'از علاقه‌مندی‌ها برداشته شد', en: 'Removed from favourites', tr: 'Favorilerden çıkarıldı' },
    favFull: { fa: 'جای خالی نیست', en: 'Favourites are full', tr: 'Favoriler dolu' },
    locked: { fa: 'قفل کودک فعال است', en: 'Child lock is on', tr: 'Çocuk kilidi açık' },
    unlockHint: { fa: 'برای باز کردن قفل، ۳ ثانیه نگه دارید', en: 'Hold for 3 seconds to unlock', tr: 'Açmak için 3 sn basılı tutun' },
    unlocked: { fa: 'قفل باز شد', en: 'Unlocked', tr: 'Kilit açıldı' },
    timerDone: { fa: 'زمان تایمر آشپزخانه تمام شد', en: 'Kitchen timer finished', tr: 'Mutfak zamanlayıcısı bitti' },
    timerSet: { fa: 'تایمر آشپزخانه شروع شد', en: 'Kitchen timer started', tr: 'Zamanlayıcı başladı' },
    kTimer: { fa: 'تایمر آشپزخانه', en: 'Kitchen timer', tr: 'Mutfak zamanlayıcısı' },
    turnOn: { fa: 'روشن کردن فر', en: 'Turn the oven on', tr: 'Fırını aç' },
    ovenOff: { fa: 'فر خاموش است', en: 'Oven is off', tr: 'Fırın kapalı' },
    ovenHot: { fa: 'داخل فر داغ است', en: 'Oven is still hot', tr: 'Fırın hâlâ sıcak' },
    kTimer: { fa: 'تایمر آشپزخانه', en: 'Kitchen timer', tr: 'Mutfak zamanlayıcısı' },
    lightOn: { fa: 'چراغ فر روشن', en: 'Oven light on', tr: 'Fırın lambası açık' },
    gMorning: { fa: 'صبح بخیر', en: 'Good morning', tr: 'Günaydın' },
    gNoon: { fa: 'ظهر بخیر', en: 'Good afternoon', tr: 'Tünaydın' },
    gEvening: { fa: 'عصر بخیر', en: 'Good evening', tr: 'İyi akşamlar' },
    gNight: { fa: 'شب بخیر', en: 'Good night', tr: 'İyi geceler' },
    tapToOn: { fa: 'برای روشن کردن فر، دکمه را لمس کنید', en: 'Touch to turn the oven on', tr: 'Açmak için dokunun' },
    brightness: { fa: 'روشنایی', en: 'Brightness', tr: 'Parlaklık' },
    perKg: { fa: 'زمان بر اساس وزن', en: 'Time from weight', tr: 'Ağırlığa göre süre' },
    reset: { fa: 'تنظیمات کارخانه برگشت', en: 'Factory settings restored', tr: 'Fabrika ayarları' },
    current: { fa: 'فعلی', en: 'Now', tr: 'Şimdi' },
    remaining: { fa: 'باقی‌مانده', en: 'Remaining', tr: 'Kalan' },
    cookingFor: { fa: 'زمان سپری‌شده', en: 'Elapsed', tr: 'Geçen' },
    done: { fa: 'پخت تمام شد', en: 'Cooking finished', tr: 'Pişirme bitti' },
    hour: { fa: 'ساعت', en: 'Hour', tr: 'Saat' },
    minute: { fa: 'دقیقه', en: 'Minute', tr: 'Dakika' },
    year: { fa: 'سال', en: 'Year', tr: 'Yıl' },
    month: { fa: 'ماه', en: 'Month', tr: 'Ay' },
    day: { fa: 'روز', en: 'Day', tr: 'Gün' },
  };
  A.s = (k) => A.t(A.STR[k]) || k;

  /* ---------- Jalali (Persian) calendar ---------- */
  const div = (a, b) => ~~(a / b);
  A.g2j = function (gy, gm, gd) {
    const gdm = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
    const gy2 = gm > 2 ? gy + 1 : gy;
    let days = 355666 + 365 * gy + div(gy2 + 3, 4) - div(gy2 + 99, 100) + div(gy2 + 399, 400) + gd + gdm[gm - 1];
    let jy = -1595 + 33 * div(days, 12053);
    days %= 12053;
    jy += 4 * div(days, 1461);
    days %= 1461;
    if (days > 365) {
      jy += div(days - 1, 365);
      days = (days - 1) % 365;
    }
    const jm = days < 186 ? 1 + div(days, 31) : 7 + div(days - 186, 30);
    const jd = 1 + (days < 186 ? days % 31 : (days - 186) % 30);
    return [jy, jm, jd];
  };
  A.j2g = function (jy, jm, jd) {
    jy += 1595;
    let days = -355668 + 365 * jy + div(jy, 33) * 8 + div((jy % 33) + 3, 4) + jd + (jm < 7 ? (jm - 1) * 31 : (jm - 7) * 30 + 186);
    let gy = 400 * div(days, 146097);
    days %= 146097;
    if (days > 36524) {
      gy += 100 * div(--days, 36524);
      days %= 36524;
      if (days >= 365) days++;
    }
    gy += 4 * div(days, 1461);
    days %= 1461;
    if (days > 365) {
      gy += div(days - 1, 365);
      days = (days - 1) % 365;
    }
    let gd = days + 1;
    const ml = [0, 31, (gy % 4 === 0 && gy % 100 !== 0) || gy % 400 === 0 ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    let gm;
    for (gm = 0; gm < 13 && gd > ml[gm]; gm++) gd -= ml[gm];
    return [gy, gm, gd];
  };
  const JM = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
  const WD = {
    fa: ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه'],
    en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    tr: ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'],
  };
  const GM = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  A.now = () => new Date(Date.now() + ((A.engine && A.engine.ctx.clockOffset) || 0));
  A.clockText = (d) => A.num(A.pad(d.getHours()) + ':' + A.pad(d.getMinutes()));
  A.inMinutes = (min) => new Date(A.now().getTime() + min * 60000);
  A.dateText = (d) => {
    const L = A.lang();
    const wd = (WD[L] || WD.en)[d.getDay()];
    if (L === 'fa') {
      const [jy, jm, jd] = A.g2j(d.getFullYear(), d.getMonth() + 1, d.getDate());
      return wd + '، ' + A.num(jd) + ' ' + JM[jm - 1] + ' ' + A.num(jy);
    }
    return wd + ', ' + d.getDate() + ' ' + GM[d.getMonth()] + ' ' + d.getFullYear();
  };
  A.monthName = (cal, m) => (cal === 'j' ? JM[m - 1] : GM[m - 1]);
})();
