/* The 9 × 6 cm Bingo touch TFT, shown on its own (no panel around it).
   Mouse = finger: click = touch, drag = swipe, wheel = scroll. Keyboard: arrows, Enter, Esc = back. */
(function () {
  const A = window.App;

  /* ---------- sound (volume follows the «sound» setting) ---------- */
  const SD = (A.sound = { muted: false, ac: null });
  const VOL = { off: 0, low: 0.4, medium: 0.75, high: 1 };
  function ac() {
    if (!SD.ac) { try { SD.ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
    if (SD.ac.state === 'suspended') SD.ac.resume();
    return SD.ac;
  }
  function blip(freq, dur, type, vol, delay) {
    const k = VOL[(A.engine && A.engine.ctx.volume) || 'medium'];
    if (SD.muted || !k) return;
    const a = ac();
    if (!a) return;
    const o = a.createOscillator(), g = a.createGain();
    o.type = type || 'sine';
    o.frequency.value = freq;
    const t0 = a.currentTime + (delay || 0);
    g.gain.setValueAtTime((vol || 0.12) * k, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(a.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.03);
  }
  SD.tick = () => blip(2400, 0.014, 'square', 0.025);
  SD.tap = () => { blip(1250, 0.04, 'sine', 0.09); blip(1900, 0.03, 'sine', 0.04, 0.02); };
  SD.select = () => blip(1480, 0.05, 'sine', 0.07);
  SD.long = () => { blip(660, 0.08, 'sine', 0.13); blip(990, 0.12, 'sine', 0.13, 0.08); };
  SD.beep = (n) => { for (let i = 0; i < (n || 1); i++) blip(1320, 0.12, 'sine', 0.14, i * 0.2); };
  SD.alarm = () => { for (let i = 0; i < 6; i++) blip(i % 2 ? 1560 : 1240, 0.15, 'sine', 0.15, i * 0.22); };

  /* ---------- device ---------- */
  const D = (A.device = { scale: 1 });
  let mount, stage, screen, disp;

  D.init = function (m) {
    mount = m;
    mount.innerHTML = `
      <div class="stage"><div class="pn-screen"><div class="screen"><div id="display"></div></div></div></div>`;
    stage = mount.querySelector('.stage');
    screen = mount.querySelector('.screen');
    disp = mount.querySelector('#display');
    A.screens.init(disp);
    D.skin();
    new ResizeObserver(D.resize).observe(mount);
    addEventListener('resize', D.resize);
    addEventListener('orientationchange', () => setTimeout(D.resize, 250));
    D.resize();
    /* Stop the browser's own gestures (scroll, pull to refresh, back swipe) while a finger is on the screen.
       Lists inside the screen still scroll: they are scrolled by the display itself. */
    mount.addEventListener('touchstart', (e) => {
      if (e.cancelable && document.body.classList.contains('tab-sim') && !e.target.closest('.scroll')) e.preventDefault();
    }, { passive: false });
    if (document.documentElement.classList.contains('kiosk')) initFull();
  };

  /* ---------- phone: full screen ----------
     The «تمام‌صفحه» button shows while the phone is sideways. Android / iPad: real full screen, kept while the phone
     stays sideways and left as soon as it is held upright. iPhone browsers cannot do this for a page, so the button
     explains «Add to Home Screen»: opened from its icon the display runs without any browser bars. */
  const html = document.documentElement;
  const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
  const canFull = () => !!(document.fullscreenEnabled || document.webkitFullscreenEnabled) && !!(html.requestFullscreen || html.webkitRequestFullscreen);
  const standalone = () => !!(navigator.standalone || (window.matchMedia && (matchMedia('(display-mode: fullscreen)').matches || matchMedia('(display-mode: standalone)').matches)));
  const upright = () => innerHeight > innerWidth;
  D.goFull = function () {
    if (fsEl()) return;
    const req = html.requestFullscreen || html.webkitRequestFullscreen;
    try { Promise.resolve(req.call(html, { navigationUI: 'hide' })).catch(() => {}); } catch (e) { /* refused */ }
  };
  D.leaveFull = function () {
    if (!fsEl()) return;
    const ex = document.exitFullscreen || document.webkitExitFullscreen;
    try { Promise.resolve(ex.call(document)).catch(() => {}); } catch (e) { /* already out */ }
  };
  function initFull() {
    const btn = document.getElementById('fsBtn'), sheet = document.getElementById('fsSheet');
    if (!btn) return;
    const sync = () => {
      if (upright()) D.leaveFull(); // held upright: back to the normal page
      html.classList.toggle('fs-on', !!fsEl() || standalone());
      btn.hidden = standalone() || !!fsEl() || upright();
    };
    btn.addEventListener('click', () => {
      if (canFull()) D.goFull();
      else if (sheet) sheet.hidden = false;
    });
    if (sheet) {
      sheet.addEventListener('click', (e) => { if (e.target === sheet || e.target.id === 'fsClose') sheet.hidden = true; });
    }
    ['fullscreenchange', 'webkitfullscreenchange'].forEach((ev) => document.addEventListener(ev, () => { sync(); setTimeout(D.resize, 60); }));
    addEventListener('resize', sync);
    addEventListener('orientationchange', () => setTimeout(sync, 250));
    if (screen.orientation && screen.orientation.addEventListener) screen.orientation.addEventListener('change', () => setTimeout(sync, 100));
    sync();
  }

  /* The browser-tab icon can be replaced in the «تصاویر» tab (key favicon). */
  let skinFav = '';
  D.skin = function () {
    const icon = A.asset('favicon');
    const fav = document.querySelector('link[rel=icon]');
    if (fav && icon !== skinFav) fav.href = skinFav = icon;
  };

  /* Fit the display into the available space. */
  D.resize = function () {
    if (!mount) return;
    const w = mount.clientWidth, h = mount.clientHeight;
    const kiosk = document.documentElement.classList.contains('kiosk');
    const full = kiosk || document.body.classList.contains('full');
    let sw;
    if (kiosk && innerHeight > innerWidth) sw = Math.min(innerWidth - 16, 1280); // phone upright: as wide as the phone
    else if (kiosk) sw = Math.min(innerWidth, (innerHeight * 3) / 2); // sideways: the whole screen
    else sw = full ? Math.min(w, (h * 3) / 2) : Math.max(240, Math.min(w * 0.95, ((h * 0.92) * 3) / 2, 1280));
    if (kiosk) mount.style.height = innerHeight > innerWidth ? sw * 2 / 3 + 'px' : '';
    mount.style.setProperty('--sw', sw + 'px');
    D.scale = sw / 720;
    disp.style.transform = `scale(${D.scale})`;
  };

  D.isOutside = (e) => {
    const r = screen.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
})();
