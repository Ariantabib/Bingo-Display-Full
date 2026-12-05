/* The oven's control panel: black glass with the 9 × 6 cm touch TFT set into it.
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
      <div class="stage">
        <div class="panel">
          <div class="pn-trim"></div>
          <div class="pn-screen"><div class="screen"><div id="display"></div></div><div class="glass"></div></div>
          <img class="pn-logo" src="assets/brand-logo.webp" alt="">
          <span class="pn-led"></span>
        </div>
      </div>`;
    stage = mount.querySelector('.stage');
    screen = mount.querySelector('.screen');
    disp = mount.querySelector('#display');
    A.screens.init(disp);
    D.skin();
    new ResizeObserver(D.resize).observe(mount);
    D.resize();
    /* Stop the browser's own gestures (scroll, pull to refresh, back swipe) while a finger is on the screen.
       Lists inside the screen still scroll: they are scrolled by the display itself. */
    mount.addEventListener('touchstart', (e) => {
      if (e.cancelable && document.body.classList.contains('tab-sim') && !e.target.closest('.scroll')) e.preventDefault();
    }, { passive: false });
  };

  /* The browser-tab icon can be replaced in the «تصاویر» tab (key favicon). */
  let skinFav = '';
  D.skin = function () {
    const icon = A.asset('favicon');
    const fav = document.querySelector('link[rel=icon]');
    if (fav && icon !== skinFav) fav.href = skinFav = icon;
  };

  /* Fit the panel (or, in full screen, the bare screen) into the available space. */
  D.resize = function () {
    if (!mount) return;
    const w = mount.clientWidth, h = mount.clientHeight;
    const full = document.body.classList.contains('full');
    let sw; // screen width in CSS px
    if (full) sw = Math.min(w, (h * 3) / 2);
    else {
      const bare = h < 420 || w < 560; // phones: drop most of the glass, the screen gets the room
      mount.classList.toggle('bare', bare);
      const pw = bare ? 1.06 : 1.32, ph = bare ? 0.7 : 0.94; // panel size relative to the screen width
      sw = Math.max(240, Math.min((w * 0.96) / pw, (h * 0.94) / ph, 1100));
    }
    mount.style.setProperty('--sw', sw + 'px');
    D.scale = sw / 720;
    disp.style.transform = `scale(${D.scale})`;
  };

  D.isOutside = (e) => {
    const r = screen.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
})();
