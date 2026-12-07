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
    return [h ? h + ' h' : '', m ? m + ' min' : ''].filter(Boolean).join(' ');
  };

  /* ---------- display strings (fa / en) ---------- */
  A.STR = {
    noTimer: { fa: 'بدون تایمر', en: 'No timer' },
    temp: { fa: 'دما', en: 'Temperature' },
    time: { fa: 'زمان پخت', en: 'Cooking time' },
    delay: { fa: 'شروع با تأخیر', en: 'Delayed start' },
    startMode: { fa: 'شروع', en: 'Start' },
    start: { fa: 'شروع پخت', en: 'Start' },
    now: { fa: 'فوری', en: 'Now' },
    preheat: { fa: 'با پیش‌گرم', en: 'Preheat first' },
    delayed: { fa: 'با تأخیر', en: 'Delayed' },
    endsAt: { fa: 'پایان ساعت', en: 'Ends at' },
    startsAt: { fa: 'شروع ساعت', en: 'Starts at' },
    preheating: { fa: 'پیش‌گرم', en: 'Preheating' },
    cooking: { fa: 'در حال پخت', en: 'Cooking' },
    waiting: { fa: 'در انتظار شروع', en: 'Waiting to start' },
    target: { fa: 'هدف', en: 'Target' },
    now2: { fa: 'فعلی', en: 'Now' },
    elapsed: { fa: 'گذشته', en: 'Elapsed' },
    noHeat: { fa: 'بدون حرارت', en: 'No heat' },
    noCook: { fa: 'پختی در جریان نیست', en: 'Nothing is cooking' },
    lampOn: { fa: 'چراغ روشن شد', en: 'Light on' },
    lampOff: { fa: 'چراغ خاموش شد', en: 'Light off' },
    on: { fa: 'روشن', en: 'On' },
    off: { fa: 'خاموش', en: 'Off' },
    preheatDone: { fa: 'فر آماده است؛ غذا را بگذارید', en: 'Oven is ready — put food in' },
    delayDone: { fa: 'پخت شروع شد', en: 'Cooking started' },
    stopped: { fa: 'پخت متوقف شد', en: 'Cooking stopped' },
    saved: { fa: 'در «برنامه‌های من» ذخیره شد', en: 'Saved to My programs' },
    stopFirst: { fa: 'اول پخت را متوقف کنید', en: 'Stop cooking first' },
    left: { fa: 'باقی‌مانده', en: 'left' },
    hRotate: { fa: 'چرخش', en: 'Turn' },
    hSelect: { fa: 'انتخاب', en: 'Select' },
    hOpen: { fa: 'ورود', en: 'Open' },
    hBack: { fa: 'بازگشت', en: 'Back' },
    hAdjust: { fa: 'تنظیم', en: 'Adjust' },
    hOk: { fa: 'تأیید', en: 'OK' },
    hCancel: { fa: 'انصراف', en: 'Cancel' },
    hNext: { fa: 'بعدی', en: 'Next' },
    hOptions: { fa: 'گزینه‌ها', en: 'Options' },
    hStop: { fa: 'توقف', en: 'Stop' },
    hPower: { fa: 'روشن کردن', en: 'Turn on' },
    paused: { fa: 'متوقف موقت', en: 'Paused' },
    pause: { fa: 'مکث', en: 'Pause' },
    resume: { fa: 'ادامه', en: 'Resume' },
    stop: { fa: 'توقف', en: 'Stop' },
    doorOpen: { fa: 'درِ فر باز است', en: 'Oven door is open' },
    doorClosed: { fa: 'در بسته شد · پخت ادامه دارد', en: 'Door closed · cooking resumes' },
    water: { fa: 'مخزن آب', en: 'Water tank' },
    waterLow: { fa: 'مخزن آب را پر کنید', en: 'Fill the water tank' },
    waterFull: { fa: 'مخزن آب پر شد', en: 'Water tank filled' },
    steam: { fa: 'شدت بخار', en: 'Steam level' },
    steamLow: { fa: 'کم', en: 'Low' },
    steamMed: { fa: 'متوسط', en: 'Medium' },
    steamHigh: { fa: 'زیاد', en: 'High' },
    weight: { fa: 'وزن', en: 'Weight' },
    step: { fa: 'مرحله', en: 'Step' },
    stepDone: { fa: 'مرحله بعد شروع شد', en: 'Next step started' },
    addStep: { fa: 'افزودن مرحله', en: 'Add step' },
    saveStep: { fa: 'ثبت مرحله', en: 'Save step' },
    noSteps: { fa: 'هنوز مرحله‌ای اضافه نشده', en: 'No steps yet' },
    stepTime: { fa: 'برای این مرحله زمان تعیین کنید', en: 'Set a time for this step' },
    maxSteps: { fa: 'حداکثر ۳ مرحله', en: 'Up to 3 steps' },
    ok: { fa: 'تأیید', en: 'OK' },
    cancel: { fa: 'انصراف', en: 'Cancel' },
    back: { fa: 'بازگشت', en: 'Back' },
    home: { fa: 'خانه', en: 'Home' },
    favAdd: { fa: 'به علاقه‌مندی‌ها اضافه شد', en: 'Added to favourites' },
    inFav: { fa: 'در مورد علاقه‌ها ✓', en: 'In favourites ✓' },
    favDel: { fa: 'از علاقه‌مندی‌ها برداشته شد', en: 'Removed from favourites' },
    favFull: { fa: 'جای خالی نیست', en: 'Favourites are full' },
    locked: { fa: 'قفل کودک فعال است', en: 'Child lock is on' },
    unlockHint: { fa: 'برای باز کردن قفل، ۳ ثانیه نگه دارید', en: 'Hold for 3 seconds to unlock' },
    unlocked: { fa: 'قفل باز شد', en: 'Unlocked' },
    timerDone: { fa: 'زمان تایمر آشپزخانه تمام شد', en: 'Kitchen timer finished' },
    timerSet: { fa: 'تایمر آشپزخانه شروع شد', en: 'Kitchen timer started' },
    kTimer: { fa: 'تایمر آشپزخانه', en: 'Kitchen timer' },
    turnOn: { fa: 'روشن کردن فر', en: 'Turn the oven on' },
    ovenOff: { fa: 'فر خاموش است', en: 'Oven is off' },
    ovenHot: { fa: 'داخل فر داغ است', en: 'Oven is still hot' },
    kTimer: { fa: 'تایمر آشپزخانه', en: 'Kitchen timer' },
    lightOn: { fa: 'چراغ فر روشن', en: 'Oven light on' },
    gMorning: { fa: 'صبح بخیر', en: 'Good morning' },
    gNoon: { fa: 'ظهر بخیر', en: 'Good afternoon' },
    gEvening: { fa: 'عصر بخیر', en: 'Good evening' },
    gNight: { fa: 'شب بخیر', en: 'Good night' },
    h24: { fa: '۲۴ ساعته', en: '24-hour' },
    h12: { fa: '۱۲ ساعته', en: '12-hour' },
    sunrise: { fa: 'طلوع', en: 'Sunrise' },
    sunset: { fa: 'غروب', en: 'Sunset' },
    tapToOn: { fa: 'برای روشن کردن فر، دکمه را لمس کنید', en: 'Touch to turn the oven on' },
    brightness: { fa: 'روشنایی', en: 'Brightness' },
    perKg: { fa: 'زمان بر اساس وزن', en: 'Time from weight' },
    reset: { fa: 'تنظیمات کارخانه برگشت', en: 'Factory settings restored' },
    current: { fa: 'فعلی', en: 'Now' },
    remaining: { fa: 'باقی‌مانده', en: 'Remaining' },
    cookingFor: { fa: 'زمان سپری‌شده', en: 'Elapsed' },
    done: { fa: 'پخت تمام شد', en: 'Cooking finished' },
    hour: { fa: 'ساعت', en: 'Hour' },
    minute: { fa: 'دقیقه', en: 'Minute' },
    year: { fa: 'سال', en: 'Year' },
    month: { fa: 'ماه', en: 'Month' },
    day: { fa: 'روز', en: 'Day' },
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
  };
  const GM = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  A.now = () => new Date(Date.now() + ((A.engine && A.engine.ctx.clockOffset) || 0));
  /* 24 h or 12 h (setting «hfmt»). clockParts → { h, m, ap } with ap = ق.ظ / ب.ظ (AM / PM) in 12 h mode. */
  A.h12 = () => !!(A.engine && String(A.engine.ctx.hfmt) === '12');
  A.clockParts = (d) => {
    let h = d.getHours();
    const m = A.pad(d.getMinutes());
    if (!A.h12()) return { h: A.pad(h), m, ap: '' };
    const pm = h >= 12;
    h = h % 12 || 12;
    return { h: String(h), m, ap: A.lang() === 'fa' ? (pm ? 'ب.ظ' : 'ق.ظ') : pm ? 'PM' : 'AM' };
  };
  A.clockText = (d) => { const c = A.clockParts(d); return A.num(c.h + ':' + c.m) + (c.ap ? ' ' + c.ap : ''); };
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
