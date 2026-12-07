/* Screen templates rendered inside the 9 × 6 cm Bingo TFT (logical canvas 720 × 480 px, landscape, full-colour touch).
   Interaction: touch = select, swipe = browse, ‹ = back, ⌂ = home. Every touch that leaves a screen is a flow trigger
   (data-tr="…" in the markup), so the flow editor can connect it anywhere.
   Each template returns a view: { el, bar, tick(dt), key(k), enter() }. */
(function () {
  const A = window.App, E = A.engine, ctx = E.ctx;
  const t = A.t, s = A.s, num = A.num, esc = A.esc;
  const S = (A.screens = { types: {} });
  const W = 720, H = 480, BAR = 56;
  let disp, layer, barEl, toastEl, lockEl, dimEl, enterDir = 'fwd', toastTimer, barKey = '';

  const div = (cls, html) => {
    const d = document.createElement('div');
    d.className = cls;
    if (html != null) d.innerHTML = html;
    return d;
  };
  const img = (key, cls) => `<img class="${cls || ''}" src="${A.asset(key)}" alt="" draggable="false" decoding="async">`;
  /* Same as img(), but when the fan of this mode picture is on, its blades are a separate layer that turns. */
  const pic = (key, cls) => {
    const f = A.fanOf(key);
    if (!f) return img(key, cls);
    return `<span class="fanpic ${cls || ''}"><img src="${f.base}" alt="" draggable="false"><img class="blades" src="${f.blades}" alt="" draggable="false"
      style="width:${f.size}%;height:${f.size}%;left:${f.x - f.size / 2}%;top:${f.y - f.size / 2}%"></span>`;
  };
  const rtl = () => A.lang() === 'fa';

  /* Small line icons (24 grid, currentColor) for buttons and the status bar. */
  const I = {
    back: '<path d="M15 5l-7 7 7 7"/>',
    home: '<path d="M4 11.5L12 4.5l8 7M6.5 10v9.5h11V10"/><path d="M10 19.5v-5h4v5"/>',
    lamp: '<path d="M12 3a6 6 0 0 1 3.6 10.8V16H8.4v-2.2A6 6 0 0 1 12 3z"/><path d="M9.5 19h5M10.5 21.5h3"/>',
    timer: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5V9.5M9.5 2.8h5M12 2.8V6M18.2 6.6l1.3-1.3"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7"/><path d="M12 14.5v2.2"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    power: '<path d="M12 3v8M6.4 6.6a8 8 0 1 0 11.2 0"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10C19.5 15.4 12 20 12 20z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    play: '<path d="M8 5.5l11 6.5-11 6.5z" fill="currentColor"/>',
    pause: '<path d="M8.5 5.5v13M15.5 5.5v13"/>',
    stop: '<rect x="6.5" y="6.5" width="11" height="11" rx="2" fill="currentColor"/>',
    temp: '<path d="M10 4.5a2 2 0 0 1 4 0v9.3a4 4 0 1 1-4 0z"/><path d="M12 9.5v7"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    drop: '<path d="M12 3.5C9 8 6.5 11 6.5 14a5.5 5.5 0 0 0 11 0c0-3-2.5-6-5.5-10.5z"/>',
    door: '<rect x="4.5" y="3.5" width="15" height="17" rx="2"/><path d="M8 8h8M8 16.5h8"/>',
    chev: '<path d="M9 5l7 7-7 7"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    hot: '<path d="M8 20c-2-3 2-5 0-8M12 20c-2-3 2-5 0-8M16 20c-2-3 2-5 0-8M5 6h14"/>',
  };
  const ico = (k, cls) => `<svg class="ico ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true">${I[k] || ''}</svg>`;
  S.ico = ico;
  const MINI_FAN = '<svg class="mini-fan" viewBox="-12 -12 24 24" fill="currentColor">' +
    [0, 90, 180, 270].map((a) => `<path d="M0 0C-5 -3 -5.5 -10 -.5 -11.5C3 -12 5 -9.5 4.5 -8C2.5 -6.5 1.5 -4 0 0Z" transform="rotate(${a})"/>`).join('') + '<circle r="2.6"/></svg>';

  /* A title like the Bingo main menu: English | local name (Persian in mint). */
  function duo(label, opt) {
    const en = label && typeof label === 'object' ? label.en : '';
    const loc = t(label);
    if (A.lang() === 'en' || !en || en === loc) return `<span class="t-loc only">${esc(loc)}</span>`;
    return `<span class="duo"><span class="t-en" lang="en" dir="ltr">${esc(en)}</span><span class="t-sep" aria-hidden="true">|</span><span class="t-loc">${esc(loc)}</span></span>`;
  }
  S.duo = duo;
  /* Titles in the status bar: in Persian only the Persian name (the English one is for the main-menu cards). */
  const head = (label) => (A.lang() === 'fa' ? `<span class="t-loc only">${esc(t(label))}</span>` : duo(label));
  const bump = (el) => { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); };

  /* ================= frame ================= */
  S.init = function (el) {
    disp = el;
    disp.innerHTML = '<div class="layer"></div><div class="bar"></div><div class="dtoast"></div><div class="lockov"></div><div class="dimov"></div>';
    layer = disp.querySelector('.layer');
    barEl = disp.querySelector('.bar');
    toastEl = disp.querySelector('.dtoast');
    lockEl = disp.querySelector('.lockov');
    dimEl = disp.querySelector('.dimov');
    bindTouch();
    bindLock();
  };

  S.mount = function (node, dir) {
    enterDir = dir;
    const old = A.$$('.scr:not(.leave)', layer);
    const make = S.types[node.type] || S.types._unknown;
    let v;
    try { v = make(node); } catch (err) { console.error(err); v = S.types._error(node, err); }
    v.node = node;
    E.view = v;
    v.el.classList.add('scr', 'scr-' + node.type);
    if (dir !== 'none') v.el.classList.add(dir === 'back' ? 'enter-back' : 'enter-fwd');
    else if (old.length) v.el.classList.add('still'); // same screen drawn again: no entrance animations
    layer.appendChild(v.el);
    old.forEach((o) => {
      if (dir === 'none') o.remove();
      else { o.classList.add('leave'); setTimeout(() => o.remove(), 260); }
    });
    disp.setAttribute('dir', rtl() ? 'rtl' : 'ltr');
    disp.setAttribute('lang', A.lang());
    barKey = null;
    if (v.enter) v.enter();
    S.tick(0);
  };

  S.toast = function (msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.remove('show'); void toastEl.offsetWidth;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  };

  /* ---------- status bar ---------- */
  function barMode(v) {
    if (!v || !v.node) return 'none';
    if (v.bar) return v.bar;
    const p = v.node.params || {};
    return p.bar || 'sub';
  }
  /* The programme that is running (name + what it is doing), shown on every other screen. */
  function cookChip() {
    const c = ctx.cook;
    if (!c || !c.active) return '';
    let txt, cls = '';
    if (c.paused || ctx.door) { txt = s('paused'); cls = ' wait'; }
    else if (c.phase === 'delay') { txt = A.mmss(c.delayLeft); cls = ' wait'; }
    else if (c.phase === 'preheat') { txt = s('preheating'); cls = ' heat'; }
    else txt = c.total ? A.mmss(c.total - c.elapsed) : A.mmss(c.elapsed);
    const name = ctx.sel ? t(ctx.sel.name) : '';
    return `<button class="chip-cook${cls}" data-tr="resume"><i></i><span class="cc-n">${esc(name)}</span><b>${txt}</b></button>`;
  }
  const ktChip = () => (ctx.ktimer ? `<button class="chip-kt" data-tr="timer">${ico('timer')}${A.mmss(ctx.ktimer.left)}</button>` : '');
  /* Buttons of the status bar: clear 3D pictures (power stays a glowing line icon). */
  const lampBtn = () => `<button class="bb lamp${ctx.lamp ? ' lit' : ''}" data-tr="lamp" aria-label="lamp">${img(ctx.lamp ? 'home_lamp_on' : 'home_lamp_off')}</button>`;
  const picBtn = (tr, key) => `<button class="bb" data-tr="${tr}" aria-label="${tr}">${img(key)}</button>`;
  const clockCap = (mid) => { const c = A.clockParts(A.now()); return `<div class="bar-clock${mid ? ' mid' : ''}">${num(c.h)}<b>:</b>${num(c.m)}${c.ap ? `<small>${c.ap}</small>` : ''}</div>`; };
  function renderBar() {
    const v = E.view;
    const mode = barMode(v);
    const onRun = v && v.node && v.node.type === 'running';
    let html = '';
    if (mode === 'home') {
      const chips = ktChip() + cookChip();
      html = `${clockCap()}<div class="bar-end">${chips}
        ${lampBtn()}${picBtn('timer', 'ic_time')}${picBtn('settings', 'home_settings')}
        <button class="bb pw" data-tr="power" aria-label="power">${ico('power')}</button></div>`;
    } else if (mode === 'sub') {
      const p = (v.node && v.node.params) || {};
      const title = v.title != null ? v.title : p.header ? head(p.header) : esc(t(v.node.title));
      html = `<button class="bb back" data-tr="back" aria-label="back">${ico('back')}</button><div class="bar-title">${title}</div>
        <div class="bar-end">${ktChip()}${onRun ? '' : cookChip()}${lampBtn()}${picBtn('home', 'ic_home')}${clockCap()}</div>`;
    }
    if (html !== barKey) {
      barEl.innerHTML = html;
      barKey = html;
      barEl.className = 'bar bar-' + mode;
    }
  }

  let stAcc = 0;
  S.tick = function (dt) {
    stAcc += dt;
    if (dt && stAcc < 0.25) return;
    stAcc = 0;
    renderBar();
    const lk = !!ctx.locked && !!E.view && !!E.view.node && !/^(blank|standby|splash)$/.test(E.view.node.type);
    if (lk && !lockEl.classList.contains('on')) S.lockText();
    lockEl.classList.toggle('on', lk);
    dimEl.style.opacity = ((100 - (ctx.bright || 100)) / 100 * 0.75).toFixed(3);
    disp.classList.toggle('door-open', !!ctx.door);
  };

  /* ---------- touch: one handler for every [data-tr] / [data-act] in the display ----------
     A touch fires on release when the finger did not travel (so swiping a list never selects).
     data-repeat = fires again and again while held (+ / − buttons). */
  let tp = null;
  function bindTouch() {
    disp.addEventListener('pointerdown', (e) => {
      E.activity();
      if (ctx.locked && lockEl.classList.contains('on')) return;
      const el = e.target.closest('[data-tr],[data-act]');
      if (!el || !disp.contains(el) || el.closest('.leave')) return;
      tp = { el, id: e.pointerId, x: e.clientX, y: e.clientY, rep: 0 };
      el.classList.add('down');
      if (el.dataset.repeat != null) {
        fire(el);
        tp.fired = true;
        tp.rep = setTimeout(function again() { if (!tp || tp.el !== el) return; fire(el, true); tp.rep = setTimeout(again, 90); }, 420);
      }
    });
    const move = (e) => {
      if (!tp || tp.id !== e.pointerId) return;
      if (Math.hypot(e.clientX - tp.x, e.clientY - tp.y) > (e.pointerType === 'touch' ? 18 : 10)) cancel();
    };
    const cancel = () => { if (!tp) return; tp.el.classList.remove('down'); clearTimeout(tp.rep); tp = null; };
    disp.addEventListener('pointermove', move);
    disp.addEventListener('pointerup', (e) => {
      if (!tp || tp.id !== e.pointerId) return;
      const el = tp.el, done = tp.fired;
      cancel();
      if (!done && document.contains(el)) fire(el);
    });
    disp.addEventListener('pointercancel', cancel);
    disp.addEventListener('contextmenu', (e) => e.preventDefault());
  }
  function fire(el, quiet) {
    if (el.classList.contains('off')) { bump(el); return; }
    if (!quiet) A.sound.tap();
    else A.sound.tick();
    if (el.dataset.act) { if (E.view && E.view.act) E.view.act(el.dataset.act, el); return; }
    if (el.dataset.tr === 'back') { if (!S.back()) bump(el); return; }
    let payload;
    if (el.dataset.payload) { try { payload = JSON.parse(el.dataset.payload); } catch (err) { payload = el.dataset.payload; } }
    if (!E.trigger(el.dataset.tr, payload)) bump(el);
  }
  S.fire = fire;

  /* ---------- child lock: everything is covered; hold 3 s to unlock ---------- */
  function bindLock() {
    lockEl.innerHTML = `<div class="lk-card"><div class="lk-ring"><svg class="lk-prog" viewBox="0 0 100 100"><circle class="tr" cx="50" cy="50" r="46"/><circle class="pg" cx="50" cy="50" r="46"/></svg>${img('set_lock')}</div>
      <div class="lk-t"></div><div class="lk-s"></div></div>`;
    const ring = lockEl.querySelector('.pg');
    let t0 = 0, raf = 0;
    const stop = () => { cancelAnimationFrame(raf); t0 = 0; ring.style.strokeDashoffset = 289; lockEl.classList.remove('holding'); };
    lockEl.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      lockEl.querySelector('.lk-t').textContent = s('locked');
      lockEl.querySelector('.lk-s').textContent = s('unlockHint');
      t0 = performance.now();
      lockEl.classList.add('holding');
      const loop = () => {
        const f = Math.min(1, (performance.now() - t0) / 3000);
        ring.style.strokeDashoffset = 289 * (1 - f);
        if (f >= 1) { stop(); ctx.locked = false; A.sound.long(); S.toast(s('unlocked')); S.tick(0); return; }
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => lockEl.addEventListener(ev, stop));
  }
  S.lockText = () => { lockEl.querySelector('.lk-t').textContent = s('locked'); lockEl.querySelector('.lk-s').textContent = s('unlockHint'); };

  /* ================= blank (screen off) ================= */
  S.types.blank = function () {
    const el = div('');
    el.addEventListener('pointerdown', () => E.trigger('wake'));
    return { el, bar: 'none', key() { E.trigger('wake'); } };
  };

  /* ================= splash ================= */
  S.types.splash = function (node) {
    const p = node.params || {};
    const logo = A.asset(p.image || 'logo');
    const el = div('', `<div class="sp-aura"></div><div class="sp-logo" style="--logo:url('${logo}')"><img src="${logo}" alt="" draggable="false"></div>
      <div class="sp-line"></div><div class="sp-name">${esc(t(p.text) || 'Bingo')}</div><div class="sp-dots"><i></i><i></i><i></i></div>`);
    let tt = 0, done = false;
    const fire = () => { if (!done) { done = true; E.trigger('timeout'); } };
    el.addEventListener('pointerup', fire);
    return { el, bar: 'none', tick(dt) { tt += dt; if (tt >= (+p.duration || 2.4)) fire(); }, key: fire };
  };

  /* ================= standby (oven off): the screensaver clock =================
     Left / right swipe on the clock (or a touch on its dots) changes between five clock faces; the choice is kept. */
  const SUN = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/><path d="M17 3.5v3M15.5 5h3"/></svg>';
  const pt = (r, deg) => { const a = (deg * Math.PI) / 180; return [+(r * Math.sin(a)).toFixed(2), +(-r * Math.cos(a)).toFixed(2)]; };
  const ln = (r0, r1, deg, cls) => { const [x1, y1] = pt(r0, deg), [x2, y2] = pt(r1, deg); return `<line class="${cls || ''}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; };
  const dayParts = (d) => { // { wd, date, short, day } split from the long date text
    const full = A.dateText(d), cut = full.search(/[،,]/);
    const date = cut > 0 ? full.slice(cut + 1).trim() : '';
    const fa = A.lang() === 'fa';
    const day = fa ? A.g2j(d.getFullYear(), d.getMonth() + 1, d.getDate())[2] : d.getDate();
    return { wd: cut > 0 ? full.slice(0, cut) : full, date, short: date.replace(/\s*\S+$/, ''), day: num(day) };
  };
  const FACES = [
    { id: 'orbit', name: { fa: 'مدار نور', en: 'Orbit' } },
    { id: 'classic', name: { fa: 'کلاسیک', en: 'Classic' } },
    { id: 'flip', name: { fa: 'ورقی', en: 'Flip' } },
    { id: 'rings', name: { fa: 'حلقه‌ها', en: 'Rings' } },
    { id: 'sky', name: { fa: 'آسمان', en: 'Sky' } },
  ];
  const FACE = {};

  /* 1 · Orbit: glass disc, 60 ticks that light up with the seconds, a comet of light around the edge. */
  FACE.orbit = function () {
    let ticks = '';
    for (let i = 0; i < 60; i++) ticks += ln(i % 5 ? 145 : 139, 156, i * 6, i % 5 ? '' : 'b');
    const el = div('face f-orbit', `<div class="sd-trail"></div><svg class="sd-ring" viewBox="-170 -170 340 340"><circle class="sd-orbit" r="164"/><g class="sd-ticks">${ticks}</g>
      <g class="sd-hand"><circle class="sd-dot" cx="0" cy="-164" r="5"/></g></svg><div class="sd-face"><div class="sb-time"></div><div class="sd-sub"></div></div>`);
    const T = el.querySelector('.sb-time'), sub = el.querySelector('.sd-sub'), hand = el.querySelector('.sd-hand'), trail = el.querySelector('.sd-trail'), lines = A.$$('.sd-ticks line', el);
    let key = '', last = -1;
    return {
      el,
      draw(d, sec) {
        hand.setAttribute('transform', `rotate(${(sec * 6).toFixed(2)})`);
        trail.style.setProperty('--a', (sec * 6).toFixed(2) + 'deg');
        const si = Math.floor(sec);
        if (si !== last) { last = si; lines.forEach((l, i) => l.classList.toggle('on', i <= si)); }
        const c = A.clockParts(d), k = c.h + c.m + c.ap + d.getDate() + A.lang();
        if (k === key) return;
        key = k;
        T.innerHTML = `${num(c.h)}<b>:</b>${num(c.m)}`;
        const dp = dayParts(d);
        sub.textContent = c.ap ? c.ap + '  ·  ' + dp.short : dp.short;
      },
    };
  };

  /* 2 · Classic: a watch dial with numerals, luminous hands and a sweeping second hand. */
  FACE.classic = function () {
    let marks = '';
    for (let i = 0; i < 60; i++) {
      if (i % 15 === 0) continue;
      marks += i % 5 ? ln(148, 155, i * 6, 'mn') : ln(137, 155, i * 6, 'hr');
    }
    const nums = [12, 3, 6, 9].map((n, i) => { const [x, y] = pt(119, i * 90); return `<text x="${x}" y="${y}" class="nm">${num(n)}</text>`; }).join('');
    const el = div('face f-classic', `<svg viewBox="-178 -178 356 356">
      <defs><radialGradient id="clDial" cx="40%" cy="28%" r="80%"><stop offset="0" stop-color="#1f3533"/><stop offset=".55" stop-color="#0b1514"/><stop offset="1" stop-color="#030707"/></radialGradient>
        <linearGradient id="clBezel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset=".5" stop-color="#7ffff3" stop-opacity=".12"/><stop offset="1" stop-color="#ffffff" stop-opacity=".3"/></linearGradient>
        <linearGradient id="clGloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".13"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
        <linearGradient id="clHand" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfd9d8"/><stop offset=".5" stop-color="#ffffff"/><stop offset=".5" stop-color="#9aa8a7"/><stop offset="1" stop-color="#e9f0ef"/></linearGradient></defs>
      <circle r="174" class="cl-out"/><circle r="166" fill="url(#clDial)" stroke="url(#clBezel)" stroke-width="2.5"/>
      <circle r="112" class="cl-chap"/><g class="cl-marks">${marks}</g><g class="cl-q">${ln(143, 156, 0, 'q')}${ln(143, 156, 90, 'q')}${ln(143, 156, 180, 'q')}${ln(143, 156, 270, 'q')}</g>${nums.replace(/<text/g, '<text dy=".35em"')}
      <image href="${A.asset('logo')}" x="-34" y="-74" width="68" height="26" class="cl-logo"/>
      <g class="cl-win"><rect x="-26" y="46" width="52" height="28" rx="7"/><text x="0" y="60" dy=".36em" class="cl-day"></text></g>
      <g class="cl-h"><path d="M-6 16 L-4 -70 L0 -82 L4 -70 L6 16 Z" fill="url(#clHand)"/><path d="M-1.6 -18 L-1.6 -68 L0 -73 L1.6 -68 L1.6 -18 Z" class="lume"/></g>
      <g class="cl-m"><path d="M-4.6 18 L-2.8 -124 L0 -136 L2.8 -124 L4.6 18 Z" fill="url(#clHand)"/><path d="M-1.2 -24 L-1.2 -120 L0 -126 L1.2 -120 L1.2 -24 Z" class="lume"/></g>
      <g class="cl-s"><line x1="0" y1="30" x2="0" y2="-150" class="sl"/><circle cy="30" r="5" class="sw"/><circle cy="-150" r="2.6" class="st"/></g>
      <circle r="8" class="cap"/><circle r="3.2" class="cap2"/><path d="M-150 -40 A158 158 0 0 1 150 -40 Q0 -10 -150 -40 Z" class="cl-gloss"/></svg>`);
    const hH = el.querySelector('.cl-h'), mH = el.querySelector('.cl-m'), sH = el.querySelector('.cl-s'), dayEl = el.querySelector('.cl-day');
    let dk = '';
    return {
      el,
      draw(d, sec) {
        const m = d.getMinutes() + sec / 60, h = (d.getHours() % 12) + m / 60;
        hH.setAttribute('transform', `rotate(${(h * 30).toFixed(2)})`);
        mH.setAttribute('transform', `rotate(${(m * 6).toFixed(2)})`);
        sH.setAttribute('transform', `rotate(${(sec * 6).toFixed(2)})`);
        const k = dayParts(d).day;
        if (k !== dk) { dk = k; dayEl.textContent = k; }
      },
    };
  };

  /* 3 · Flip: two split-flap cards (hours, minutes) that fold over when the time changes. */
  FACE.flip = function () {
    const card = (k) => `<div class="fl-card" data-k="${k}"><div class="fl-half up"><span></span></div><div class="fl-half dn"><span></span></div>
      <div class="fl-flap up"><span></span></div><div class="fl-flap dn"><span></span></div><i class="fl-pin l"></i><i class="fl-pin r"></i></div>`;
    const el = div('face f-flip', `<div class="fl-row">${card('h')}<div class="fl-sep"><i></i><i></i></div>${card('m')}</div>
      <div class="fl-meta"><span class="fl-ap"></span><span class="fl-date"></span></div><div class="fl-sec"><i></i></div>`);
    const cards = A.$$('.fl-card', el).map((c) => ({ c, v: null, sp: A.$$('span', c), tm: 0 }));
    const ap = el.querySelector('.fl-ap'), dateEl = el.querySelector('.fl-date'), secBar = el.querySelector('.fl-sec i');
    const setCard = (o, v) => {
      if (o.v === v) return;
      const [up, dn, fu, fd] = o.sp;
      if (o.v == null || !el.classList.contains('on')) { up.textContent = dn.textContent = fu.textContent = fd.textContent = v; o.v = v; return; }
      fu.textContent = o.v; dn.textContent = o.v; // old value: falling top flap and the lower half until the flap lands
      up.textContent = v; fd.textContent = v;
      o.c.classList.remove('go'); void o.c.offsetWidth; o.c.classList.add('go');
      clearTimeout(o.tm);
      o.tm = setTimeout(() => { dn.textContent = v; o.c.classList.remove('go'); }, 640);
      o.v = v;
    };
    let mk = '';
    return {
      el,
      draw(d, sec) {
        const c = A.clockParts(d);
        setCard(cards[0], num(c.h));
        setCard(cards[1], num(c.m));
        secBar.style.transform = `scaleX(${(sec / 60).toFixed(4)})`;
        const dp = dayParts(d), k = c.ap + dp.date;
        if (k !== mk) { mk = k; ap.textContent = c.ap; ap.hidden = !c.ap; dateEl.textContent = dp.wd + '  ·  ' + dp.short; }
      },
      reset() { cards.forEach((o) => (o.v = null)); },
    };
  };

  /* 4 · Rings: hours (amber), minutes (ice blue) and seconds (mint) as three glowing arcs. */
  FACE.rings = function () {
    const ring = (r, w, cls) => `<g class="rg ${cls}"><circle r="${r}" class="tr" stroke-width="${w}"/><circle r="${r}" class="vl" stroke-width="${w}" pathLength="100" stroke-dasharray="0 100" transform="rotate(-90)"/>
      <circle r="${w / 2 - 1.5}" class="tip" cx="0" cy="${-r}"/></g>`;
    let ticks = '';
    for (let i = 0; i < 12; i++) ticks += ln(i % 3 ? 82 : 78, 88, i * 30, i % 3 ? '' : 'b');
    const el = div('face f-rings', `<svg viewBox="-178 -178 356 356">${ring(160, 13, 's')}${ring(134, 15, 'm')}${ring(106, 17, 'h')}<g class="rg-t">${ticks}</g></svg>
      <div class="rg-mid"><div class="rg-time"></div><div class="rg-sub"></div></div>`);
    const R = ['s', 'm', 'h'].map((k) => ({ v: el.querySelector(`.rg.${k} .vl`), tip: el.querySelector(`.rg.${k} .tip`) }));
    const T = el.querySelector('.rg-time'), sub = el.querySelector('.rg-sub');
    const set = (o, f) => { o.v.setAttribute('stroke-dasharray', `${(f * 100).toFixed(3)} 100`); o.tip.setAttribute('transform', `rotate(${(f * 360).toFixed(2)})`); };
    let key = '';
    return {
      el,
      draw(d, sec) {
        const m = d.getMinutes() + sec / 60, h = (d.getHours() % 12) + m / 60;
        set(R[0], sec / 60); set(R[1], m / 60); set(R[2], h / 12);
        const c = A.clockParts(d), k = c.h + c.m + c.ap + d.getDate() + A.lang();
        if (k === key) return;
        key = k;
        T.innerHTML = `${num(c.h)}<b>:</b>${num(c.m)}`;
        const dp = dayParts(d);
        sub.textContent = c.ap ? c.ap + '  ·  ' + dp.short : dp.wd;
      },
    };
  };

  /* 5 · Sky: the sun (or the moon at night) travels over the horizon; the sky colour follows the hour. */
  FACE.sky = function () {
    let seed = 3;
    const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    const stars = Array.from({ length: 22 }, () => { const a = rnd() * 180, r = 30 + rnd() * 112, [x, y] = pt(r, a - 90); return `<circle cx="${x}" cy="${(y + 40).toFixed(1)}" r="${(0.6 + rnd() * 1.2).toFixed(1)}" style="--w:${(rnd() * 4).toFixed(1)}s"/>`; }).join('');
    const el = div('face f-sky', `<svg viewBox="-178 -132 356 200">
      <defs><linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="s1"/><stop offset="1" class="s2"/></linearGradient>
        <radialGradient id="sunG"><stop offset="0" stop-color="#fff7d6"/><stop offset=".45" stop-color="#ffd36b"/><stop offset="1" stop-color="#ff9a3d"/></radialGradient>
        <radialGradient id="moonG" cx="35%" cy="35%"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#bcc3ff"/></radialGradient>
        <radialGradient id="haloG"><stop offset="0" class="h1"/><stop offset="1" class="h2" stop-opacity="0"/></radialGradient>
        <clipPath id="skyC"><path d="M-150 40 A150 150 0 0 1 150 40 Z"/></clipPath></defs>
      <path d="M-150 40 A150 150 0 0 1 150 40 Z" fill="url(#skyG)" class="sky"/><g class="stars" clip-path="url(#skyC)">${stars}</g>
      <path d="M-150 40 A150 150 0 0 1 150 40" class="trk" pathLength="100"/><path d="M-150 40 A150 150 0 0 1 150 40" class="prg" pathLength="100" stroke-dasharray="0 100"/>
      <line x1="-172" y1="40" x2="172" y2="40" class="hz"/><circle cx="-150" cy="40" r="3.5" class="end"/><circle cx="150" cy="40" r="3.5" class="end"/>
      <g class="body"><circle r="34" fill="url(#haloG)"/><g class="sun"><circle r="14" fill="url(#sunG)"/></g>
        <g class="moon"><path d="M6 -13 A14 14 0 1 0 6 13 A10.5 10.5 0 1 1 6 -13 Z" fill="url(#moonG)"/></g></g></svg>
      <div class="sk-ends"><span class="a"></span><span class="b"></span></div><div class="sk-time"></div><div class="sk-sub"></div>`);
    const body = el.querySelector('.body'), prg = el.querySelector('.prg'), T = el.querySelector('.sk-time'), sub = el.querySelector('.sk-sub');
    const endA = el.querySelector('.sk-ends .a'), endB = el.querySelector('.sk-ends .b');
    let key = '';
    return {
      el,
      draw(d, sec) {
        const hr = d.getHours() + d.getMinutes() / 60 + sec / 3600, day = hr >= 6 && hr < 18;
        const f = day ? (hr - 6) / 12 : ((hr - 18 + 24) % 24) / 12;
        const x = -150 * Math.cos(f * Math.PI), y = 40 - 150 * Math.sin(f * Math.PI);
        body.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
        prg.setAttribute('stroke-dasharray', `${(f * 100).toFixed(3)} 100`);
        const ph = !day ? 'night' : hr < 8 ? 'dawn' : hr >= 16.5 ? 'dusk' : 'noon';
        if (!el.classList.contains(ph)) { el.classList.remove('night', 'dawn', 'dusk', 'noon'); el.classList.add(ph); }
        const c = A.clockParts(d), k = c.h + c.m + c.ap + day + A.lang() + d.getDate();
        if (k === key) return;
        key = k;
        T.innerHTML = `${num(c.h)}<b>:</b>${num(c.m)}${c.ap ? `<small>${c.ap}</small>` : ''}`;
        const at = (h) => A.clockText(new Date(2000, 0, 1, h, 0));
        endA.textContent = (day ? s('sunrise') : s('sunset')) + ' ' + at(day ? 6 : 18);
        endB.textContent = (day ? s('sunset') : s('sunrise')) + ' ' + at(day ? 18 : 6);
        sub.textContent = dayParts(d).short;
      },
    };
  };

  S.types.standby = function () {
    let seed = 7;
    const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    const dust = Array.from({ length: 18 }, () => `<i style="left:${(rnd() * 100).toFixed(1)}%;--s:${(1.5 + rnd() * 2.5).toFixed(1)}px;--d:${(14 + rnd() * 16).toFixed(1)}s;--w:${(-rnd() * 30).toFixed(1)}s;--x:${((rnd() - 0.5) * 60).toFixed(0)}px"></i>`).join('');
    const faces = FACES.map((f) => FACE[f.id]());
    const n = faces.length;
    const el = div('', `<div class="sb-bg" style="background-image:url('${A.asset('home_bg')}')"></div><div class="sb-shade"></div>
      <div class="sb-orb o1"></div><div class="sb-orb o2"></div><div class="sb-orb o3"></div><div class="sb-dust">${dust}</div>
      <div class="sb-stage"><div class="sb-faces"></div><div class="sb-fname"></div><div class="sb-dots">${FACES.map((f, i) => `<i data-i="${i}"></i>`).join('')}</div></div>
      <div class="sb-info">
        <img class="sb-logo" src="${A.asset('logo')}" alt="MIX+" draggable="false">
        <div class="sb-greet"><span class="gi"></span><span class="gt"></span></div>
        <div class="sb-wday"></div><div class="sb-date"></div>
        <div class="sb-line"></div>
        <div class="sb-stat"></div>
        <div class="sb-acts">
          <button class="sb-chip sb-timer" data-tr="timer" aria-label="timer">${img('ic_time')}</button>
          <button class="sb-power" data-tr="power" aria-label="power"><span class="pw-ic"><span class="sb-ring"></span><span class="sb-ring r2"></span>${ico('power')}</span><span class="pw-t">${esc(s('turnOn'))}</span></button>
          <button class="sb-chip sb-lamp" data-tr="lamp" aria-label="lamp"><img alt="" draggable="false"></button>
        </div>
      </div>`);
    const q = (c) => el.querySelector(c);
    const box = q('.sb-faces'), stage = q('.sb-stage'), fname = q('.sb-fname'), dots = A.$$('.sb-dots i', el);
    faces.forEach((f) => box.appendChild(f.el));
    const wday = q('.sb-wday'), date = q('.sb-date'), greet = q('.sb-greet'), stat = q('.sb-stat');
    const lamp = q('.sb-lamp'), lampImg = lamp.querySelector('img');
    let cur = A.clamp(Math.round(+ctx.face) || 0, 0, n - 1), prev = -1, prevUntil = 0, nameT = 0;
    faces[cur].el.classList.add('on');
    dots[cur].classList.add('on');

    const showName = () => {
      fname.textContent = t(FACES[cur].name);
      fname.classList.remove('show'); void fname.offsetWidth; fname.classList.add('show');
      clearTimeout(nameT);
      nameT = setTimeout(() => fname.classList.remove('show'), 1500);
    };
    /* sign +1: the new face comes in from the end side (right in left-to-right) */
    const show = (i, sign) => {
      i = ((i % n) + n) % n;
      const old = faces[cur];
      if (i === cur) { old.el.style.transform = old.el.style.opacity = ''; return; }
      const nw = faces[i];
      old.el.style.setProperty('--fx', -sign * 90 + 'px');
      old.el.style.transform = old.el.style.opacity = '';
      old.el.classList.remove('on');
      nw.el.style.transition = 'none';
      nw.el.style.setProperty('--fx', sign * 90 + 'px');
      void nw.el.offsetWidth;
      nw.el.style.transition = '';
      if (nw.reset) nw.reset();
      nw.el.classList.add('on');
      prev = cur; prevUntil = performance.now() + 700;
      cur = i;
      ctx.face = i;
      dots.forEach((x, j) => x.classList.toggle('on', j === i));
      A.sound.tick();
      showName();
      sweep();
    };
    const dirS = () => (rtl() ? -1 : 1);
    let sd = null;
    stage.addEventListener('pointerdown', (e) => {
      if (sd || !e.isPrimary || (e.button !== undefined && e.button > 0)) return;
      sd = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), moved: false, dot: e.target.closest('.sb-dots i') };
      try { stage.setPointerCapture(e.pointerId); } catch (err) { /* optional */ }
    });
    stage.addEventListener('pointermove', (e) => {
      if (!sd || sd.id !== e.pointerId) return;
      const sc = (A.device && A.device.scale) || 1, dx = (e.clientX - sd.x) / sc;
      if (!sd.moved && Math.abs(dx) > (e.pointerType === 'touch' ? 10 : 6)) { sd.moved = true; faces[cur].el.style.transition = 'none'; }
      if (sd.moved) {
        const f = faces[cur].el;
        f.style.transform = `translateX(${(dx * 0.55).toFixed(1)}px) scale(${(1 - Math.min(0.1, Math.abs(dx) / 1600)).toFixed(3)})`;
        f.style.opacity = (1 - Math.min(0.65, Math.abs(dx) / 320)).toFixed(3);
      }
    });
    const end = (e, cancelled) => {
      if (!sd || sd.id !== e.pointerId) return;
      const g = sd, sc = (A.device && A.device.scale) || 1, dx = (e.clientX - g.x) / sc, fast = Math.abs(dx) / Math.max(1, performance.now() - g.t) > 0.35;
      sd = null;
      faces[cur].el.style.transition = '';
      if (g.moved && !cancelled && (Math.abs(dx) > 70 || (Math.abs(dx) > 24 && fast))) { const sg = dx < 0 ? 1 : -1; show(cur + sg * dirS(), sg); }
      else if (!g.moved && g.dot && !cancelled) { const i = +g.dot.dataset.i; if (i !== cur) show(i, (i > cur ? 1 : -1) * dirS()); }
      else { faces[cur].el.style.transform = faces[cur].el.style.opacity = ''; }
    };
    stage.addEventListener('pointerup', (e) => end(e, false));
    stage.addEventListener('pointercancel', (e) => end(e, true));

    const greeting = (h) => (h >= 5 && h < 12 ? ['gMorning', SUN] : h < 15 && h >= 12 ? ['gNoon', SUN] : h >= 15 && h < 19 ? ['gEvening', SUN] : ['gNight', MOON]);
    let key = '', statKey = '';
    const draw = () => {
      const d = A.now(), h = d.getHours(), dp = dayParts(d);
      const tk = dp.wd + dp.date + h;
      if (tk !== key) {
        key = tk;
        wday.textContent = dp.wd;
        date.textContent = dp.date;
        const [g, icon] = greeting(h);
        greet.querySelector('.gt').textContent = s(g);
        greet.querySelector('.gi').innerHTML = icon;
        el.classList.toggle('night', icon === MOON);
      }
      const hot = ctx.ovenTemp > 50;
      const st = (hot ? `<span class="hot">${ico('hot')}${esc(s('ovenHot'))}<b>${A.deg(ctx.ovenTemp)}</b></span>` : `<span>${ico('power')}${esc(s('ovenOff'))}</span>`) +
        (ctx.ktimer ? `<span class="kt">${ico('timer')}${esc(s('kTimer'))}<b>${A.mmss(ctx.ktimer.left)}</b></span>` : '');
      if (st !== statKey) { statKey = st; stat.innerHTML = st; }
      lamp.classList.toggle('lit', ctx.lamp);
      el.classList.toggle('kt-on', !!ctx.ktimer);
      const ls = A.asset(ctx.lamp ? 'home_lamp_on' : 'home_lamp_off');
      if (lampImg.getAttribute('src') !== ls) lampImg.src = ls;
    };
    const sweep = () => { // every frame: only the face on screen (and the one leaving) moves
      const d = A.now(), sec = d.getSeconds() + d.getMilliseconds() / 1000;
      faces[cur].draw(d, sec);
      if (prev >= 0) { if (performance.now() < prevUntil) faces[prev].draw(d, sec); else prev = -1; }
    };
    let acc = 1;
    draw(); sweep();
    return {
      el, bar: 'none',
      tick(dt) { sweep(); acc += dt; if (acc > 0.25) { acc = 0; draw(); } },
      key(k) {
        if (k === 'enter') E.trigger('power');
        else if (k === 'left' || k === 'right') { const sg = k === 'right' ? 1 : -1; show(cur + sg * dirS(), sg); }
      },
    };
  };

  /* ================= menus ================= */
  function cond(c) {
    if (c === 'cooking') return E.cooking();
    if (c === '!cooking') return !E.cooking();
    return true;
  }
  function progDesc(pr) {
    const m = E.mode(pr.mode);
    const parts = [];
    if (pr.steps) return pr.steps.map((x) => t(E.mode(x.mode).name)).join(' › ');
    if (pr.perKg) parts.push(A.kg(pr.weight || 0.5));
    if (m.heat !== false && (pr.temp || m.temp)) parts.push(A.deg(pr.temp || m.temp));
    parts.push(A.durText(+pr.time || 0));
    return parts.join('  ·  ');
  }
  S.menuItems = function (node) {
    const p = node.params || {};
    let arr = (node.items || []).filter((it) => !it.showIf || cond(it.showIf)).map((it) => Object.assign({}, it, { kind: 'static' }));
    const src = p.source, P = A.project;
    const fromProg = (pr) => ({ id: pr.id, label: pr.name, desc: pr.desc, meta: progDesc(pr), cat: pr.cat, icon: pr.image || 'mode_' + pr.mode, kind: 'src', payload: { id: pr.id } });
    if (src === 'modes') arr = arr.concat(P.modes.map((m) => ({ id: m.id, label: m.name, desc: m.desc, meta: A.deg(m.temp), icon: 'mode_' + m.id, kind: 'src', payload: { id: m.id } })));
    else if (src && src.indexOf('programs:') === 0) arr = arr.concat(P.programs.filter((x) => x.group === src.split(':')[1]).map(fromProg));
    else if (src === 'saved') arr = arr.concat((P.saved || []).map(fromProg));
    return arr;
  };
  /* Right-hand value of a settings row. */
  function itemValue(it) {
    switch (it.sub) {
      case 'lang': return { fa: 'فارسی', en: 'English' }[ctx.lang];
      case 'hfmt': return A.h12() ? s('h12') : s('h24');
      case 'clock': return A.clockText(A.now());
      case 'date': return A.dateText(A.now()).replace(/^[^،,]+[،,]\s*/, '');
      case 'bright': return A.num(ctx.bright) + '%';
      case 'volume': return s({ high: 'steamHigh', medium: 'steamMed', low: 'steamLow', off: 'off' }[ctx.volume] || 'on');
      case 'unit': return A.unit();
      case 'lamp': return ctx.lamp ? s('on') : s('off');
    }
    return '';
  }
  function select(node, it) {
    const k = 'item:' + it.id;
    if (node.on && node.on[k]) E.trigger(k, it.payload || it);
    else if (it.kind === 'src') E.trigger('pick', it.payload);
    else E.trigger('press', it);
  }

  S.types.menu = function (node) {
    const p = node.params || {};
    const items = S.menuItems(node);
    const layout = p.layout || 'list';
    const make = LAYOUTS[layout] || LAYOUTS.list;
    if (!items.length && layout !== 'actions') {
      const el = div('', `<div class="cv-bg plain"></div><div class="m-emptywrap">${img(p.headerImage || 'pr_saved', 'empty-img')}<div class="m-empty">${esc(t(p.empty) || '—').replace(/\n/g, '<br>')}</div></div>`);
      return { el };
    }
    return make(node, p, items);
  };

  const LAYOUTS = {};

  /* ---- cover: the Bingo main-menu design. 3D carousel of cards, title above, description below. ---- */
  LAYOUTS.cover = function (node, p, items) {
    const n = items.length;
    const sq = p.aspect === '1/1';
    const bg = p.background ? `<div class="cv-bg" style="background-image:url('${A.asset(p.background)}')"></div>` : '<div class="cv-bg plain"></div>';
    const el = div('cover' + (sq ? ' sq' : ''), `${bg}<div class="cv-stage"><div class="cv-track">${items.map((it, i) => `
      <div class="cv-card" data-i="${i}"><div class="cv-title">${duo(it.label)}</div>
        <div class="cv-inner">${sq ? `<span class="cv-glow"></span>${pic(it.icon, 'cv-pic')}` : img(it.icon, 'cv-img')}</div></div>`).join('')}</div></div>
      <div class="cv-desc"></div><div class="cv-dots">${n > 1 ? items.map((_, i) => `<i data-act="dot" data-i="${i}"></i>`).join('') : ''}</div>`);
    const stage = el.querySelector('.cv-stage'), cards = A.$$('.cv-card', el), descEl = el.querySelector('.cv-desc'), dots = A.$$('.cv-dots i', el);
    const wrapI = (v) => ((v % n) + n) % n;
    const dist = (from, to) => wrapI(to - from + n / 2) - n / 2;
    let focus = enterDir === 'back' || enterDir === 'none' ? E.mem[E.cur] || 0 : 0;
    if (focus >= n) focus = 0;
    let current = focus, target = focus, active = -1, frame = 0, prevT = 0, drag = null, lastSound = focus;
    const cardW = sq ? 252 : 392, cardH = sq ? 252 : 294;
    el.style.setProperty('--cw', cardW + 'px');
    el.style.setProperty('--ch', cardH + 'px');
    const dirS = () => (rtl() ? -1 : 1);
    function render() {
      const sel = wrapI(Math.round(current));
      const spread = sq ? 222 : 206;
      cards.forEach((c, i) => {
        const d = n > 1 ? dist(current, i) : 0, a = Math.abs(d), sg = Math.sign(d);
        const x = dirS() * sg * (Math.min(a, 1) * spread + Math.max(0, a - 1) * (sq ? 120 : 80));
        const sc = Math.max(0.6, 1 - a * (sq ? 0.2 : 0.13));
        // flat cards (no rotation): side cards are only smaller and darker, never distorted
        c.style.transform = `translate(-50%,-50%) translateX(${x.toFixed(1)}px) scale(${sc.toFixed(3)})`;
        c.style.opacity = a > 2.6 ? 0 : Math.max(0.18, 1 - a * (sq ? 0.42 : 0.26)).toFixed(3);
        c.style.zIndex = Math.round(100 - a * 20);
        c.style.filter = `brightness(${Math.max(0.45, 1 - a * 0.2).toFixed(2)})`;
        c.classList.toggle('on', i === sel);
      });
      if (sel !== active) {
        active = sel;
        E.mem[E.cur] = sel;
        const it = items[sel];
        descEl.innerHTML = esc(it.desc ? t(it.desc) : '') + (it.meta && sq ? `<br><em>${esc(it.meta)}</em>` : '');
        descEl.classList.remove('swap'); void descEl.offsetWidth; descEl.classList.add('swap');
        dots.forEach((d, i) => d.classList.toggle('on', i === sel));
      }
      const r = Math.round(current);
      if (r !== lastSound) { lastSound = r; A.sound.tick(); }
    }
    function animate(time) {
      frame = 0;
      const el2 = prevT ? Math.min(40, time - prevT) : 16.7;
      prevT = time;
      if (!drag) {
        current += (target - current) * (1 - Math.exp(-el2 / 85));
        if (Math.abs(target - current) < 0.001) current = target;
      }
      render();
      if (!drag && current !== target) frame = requestAnimationFrame(animate);
      else { prevT = 0; if (!drag) { current = n ? wrapI(current) : 0; target = current; lastSound = Math.round(current); } }
    }
    const req = () => { if (!frame) frame = requestAnimationFrame(animate); };
    const goTo = (i) => { target = Math.round(target) + dist(wrapI(Math.round(target)), i); req(); };
    const step = (d) => { target = Math.round(target) + d; req(); };

    stage.addEventListener('pointerdown', (e) => {
      if (drag || !e.isPrimary || (e.button !== undefined && e.button > 0)) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, lastX: e.clientX, time: performance.now(), v: 0, start: current, moved: false, card: e.target.closest('.cv-card') };
      target = current;
      try { stage.setPointerCapture(e.pointerId); } catch (err) { /* optional */ }
    });
    stage.addEventListener('pointermove', (e) => {
      if (!drag || drag.id !== e.pointerId) return;
      const sc = (A.device && A.device.scale) || 1;
      const now = performance.now(), dx = (e.clientX - drag.x) / sc;
      if (now - drag.time > 0) drag.v = ((e.clientX - drag.lastX) / sc) / (now - drag.time);
      drag.lastX = e.clientX; drag.time = now;
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > (e.pointerType === 'touch' ? 10 : 6)) drag.moved = true;
      if (drag.moved && n > 1) { current = drag.start - (dirS() * dx) / (sq ? 190 : 200); target = current; req(); }
    });
    const end = (e, cancelled) => {
      if (!drag || drag.id !== e.pointerId) return;
      const g = drag, now = performance.now();
      drag = null;
      if (cancelled) target = Math.round(current);
      else if (g.moved) {
        const v = now - g.time < 100 ? g.v : 0;
        target = Math.round(current);
        if (Math.abs(v) > 0.3) target = Math.round(current - dirS() * Math.sign(v) * 0.55);
      } else if (g.card) {
        const i = +g.card.dataset.i;
        if (i === wrapI(Math.round(current))) { A.sound.tap(); g.card.classList.add('pick'); setTimeout(() => select(node, items[i]), 120); }
        else { A.sound.tap(); goTo(i); }
      }
      req();
    };
    stage.addEventListener('pointerup', (e) => end(e, false));
    stage.addEventListener('pointercancel', (e) => end(e, true));
    let wAcc = 0, wLast = 0, wStep = 0;
    stage.addEventListener('wheel', (e) => {
      e.preventDefault();
      const now = performance.now();
      const raw = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (now - wLast > 150) wAcc = 0;
      wLast = now; wAcc += raw;
      if (Math.abs(wAcc) >= 30 && now - wStep > 260) { step(Math.sign(wAcc)); wStep = now; wAcc = 0; }
    }, { passive: false });
    render();
    return {
      el,
      act(name, b) { if (name === 'dot') goTo(+b.dataset.i); },
      key(k) {
        if (k === 'left' || k === 'right') step((k === 'right' ? 1 : -1) * dirS());
        else if (k === 'enter') select(node, items[wrapI(Math.round(target))]);
      },
    };
  };

  /* Mouse: drag a scrolling area like a finger (touch scrolls natively). A drag never counts as a touch. */
  function dragScroll(box, axis) {
    let d = null;
    box.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button) return;
      d = { x: e.clientX, y: e.clientY, l: box.scrollLeft, t: box.scrollTop, moved: false };
    });
    box.addEventListener('pointermove', (e) => {
      if (!d) return;
      const sc = (A.device && A.device.scale) || 1, dx = (e.clientX - d.x) / sc, dy = (e.clientY - d.y) / sc;
      if (!d.moved && Math.hypot(dx, dy) > 8) { d.moved = true; box.classList.add('dragging'); }
      if (d.moved) { if (axis === 'x') box.scrollLeft = d.l - dx; else box.scrollTop = d.t - dy; }
    });
    const end = () => { if (d && d.moved) box.classList.remove('dragging'); d = null; };
    box.addEventListener('pointerup', end);
    box.addEventListener('pointerleave', end);
    box.addEventListener('pointercancel', end);
  }
  S.dragScroll = dragScroll;

  /* ---- grid: touch tiles (recipes, defrost, favourites). Scrolls up/down when there are many.
     params.categories = [{ id, label }]: a row of filter chips (programs carry cat). ---- */
  LAYOUTS.grid = function (node, p, items) {
    const cats = Array.isArray(p.categories) && p.categories.length ? [{ id: '', label: { fa: 'همه', en: 'All' } }].concat(p.categories) : null;
    const cols = +p.cols || (items.length <= 3 ? items.length : items.length <= 8 ? Math.ceil(items.length / 2) : 4);
    const count = (id) => items.filter((it) => !id || it.cat === id).length;
    const tilesHtml = `<div class="grid-wrap"><div class="tiles" style="--cols:${cols}">${items.map((it, i) =>
      `<button class="tile" data-act="pick" data-i="${i}" style="--i:${i}"><span class="tl-pic"><span class="cv-glow"></span>${pic(it.icon)}</span><span class="tl-name">${esc(t(it.label))}</span><span class="tl-desc">${esc(it.meta || (it.desc ? t(it.desc) : ''))}</span></button>`).join('')}</div></div>`;
    const el = div(cats ? 'has-cats' : '', '<div class="cv-bg plain"></div>' + (cats ? `<div class="cats scroll">${cats.filter((c) => !c.id || count(c.id)).map((c) =>
      `<button class="cat" data-act="cat" data-c="${esc(c.id)}">${esc(t(c.label))}</button>`).join('')}</div>` : '') + tilesHtml);
    const wrap = el.querySelector('.grid-wrap');
    const tiles = A.$$('.tile', el);
    const memCat = E.cur + ':cat';
    let cat = cats ? E.mem[memCat] || '' : '';
    let focus = E.mem[E.cur] || 0;
    if (focus >= items.length) focus = 0;
    const visible = () => tiles.filter((x) => !x.classList.contains('hide'));
    const fit = () => { // scroll only when the tiles do not fit; fade the edges while scrolling
      const n = visible().length, rows = Math.ceil(n / cols);
      const over = rows * 178 + (rows - 1) * 12 + 34 > wrap.clientHeight + 2;
      wrap.classList.toggle('scroll', over);
      wrap.classList.toggle('fade-y', over);
    };
    const applyCat = (animate) => {
      let k = 0;
      tiles.forEach((x, i) => {
        const show = !cat || items[i].cat === cat;
        x.classList.toggle('hide', !show);
        if (show) {
          x.style.setProperty('--i', k++);
          if (animate) { x.style.animation = 'none'; void x.offsetWidth; x.style.animation = ''; }
        }
      });
      A.$$('.cat', el).forEach((c) => c.classList.toggle('on', c.dataset.c === cat));
      wrap.scrollTop = 0;
      fit();
    };
    const draw = () => tiles.forEach((x, i) => x.classList.toggle('kf', i === focus && el.classList.contains('keys')));
    dragScroll(wrap, 'y');
    if (cats) dragScroll(el.querySelector('.cats'), 'x');
    if (cats && cat && items[focus] && items[focus].cat !== cat) cat = '';
    applyCat(false);
    return {
      el,
      enter() {
        fit();
        const on = el.querySelector('.cat.on');
        if (on) on.scrollIntoView({ inline: 'center', block: 'nearest' });
        if (tiles[focus] && wrap.classList.contains('scroll') && focus >= cols) wrap.scrollTop = Math.max(0, tiles[focus].offsetTop - wrap.clientHeight / 2 + 89);
      },
      act(name, b) {
        if (name === 'cat') {
          if (cat === b.dataset.c) return;
          cat = b.dataset.c; E.mem[memCat] = cat; applyCat(true);
          b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
          return;
        }
        focus = +b.dataset.i; E.mem[E.cur] = focus; select(node, items[focus]);
      },
      key(k) {
        el.classList.add('keys');
        const vis = visible().map((x) => +x.dataset.i);
        let j = Math.max(0, vis.indexOf(focus));
        const d = { left: rtl() ? 1 : -1, right: rtl() ? -1 : 1, up: -cols, down: cols }[k];
        if (d) { j = A.clamp(j + d, 0, vis.length - 1); focus = vis[j]; tiles[focus].scrollIntoView({ block: 'nearest' }); }
        else if (k === 'enter') return select(node, items[focus]);
        E.mem[E.cur] = focus;
        draw();
      },
    };
  };

  /* ---- list: settings rows (two columns on this wide screen) and choice lists with a check mark ---- */
  LAYOUTS.list = function (node, p, items) {
    const cols = +p.cols || 1;
    const isChecked = (it) => p.checkField && String(A.getPath(ctx, p.checkField)) === String(it.value != null ? it.value : it.id);
    const el = div('', '<div class="cv-bg plain"></div>');
    const wrap = div('list-wrap' + (cols > 1 ? ' two' : '') + (p.checkField ? ' choice' : ''));
    el.appendChild(wrap);
    wrap.innerHTML = `<div class="rows" style="--cols:${cols}">${items.map((it, i) =>
      `<button class="row${isChecked(it) ? ' checked' : ''}" data-act="pick" data-i="${i}" style="--i:${i}">${it.icon ? `<span class="rw-ic">${img(it.icon)}</span>` : ''}<span class="rw-l">${esc(t(it.label))}</span>
        <span class="rw-v">${esc(itemValue(it) || '')}</span>${p.checkField ? `<span class="rw-chk">${ico('check')}</span>` : `<span class="rw-chev">${ico('chev')}</span>`}</button>`).join('')}</div>`;
    if (items.length > (cols > 1 ? 10 : 5)) { wrap.classList.add('scroll', 'fade-y'); dragScroll(wrap, 'y'); }
    const rows = A.$$('.row', el);
    let focus = Math.max(0, items.findIndex(isChecked));
    if (!p.checkField) focus = E.mem[E.cur] || 0;
    return {
      el,
      act(name, b) { focus = +b.dataset.i; E.mem[E.cur] = focus; select(node, items[focus]); },
      key(k) {
        wrap.classList.add('keys');
        const d = { up: -cols, down: cols, left: rtl() ? 1 : -1, right: rtl() ? -1 : 1 }[k];
        if (d) focus = A.clamp(focus + (cols > 1 ? d : Math.sign(d) * (k === 'up' || k === 'down' ? 1 : 0)), 0, items.length - 1);
        else if (k === 'enter') return select(node, items[focus]);
        rows.forEach((r, i) => r.classList.toggle('kf', i === focus));
        rows[focus].scrollIntoView({ block: 'nearest' });
      },
      tick() { rows.forEach((r, i) => { const v = r.querySelector('.rw-v'); const x = itemValue(items[i]) || ''; if (v.textContent !== x) v.textContent = x; }); },
    };
  };

  /* ---- actions: big picture + message + a row of large buttons (cooking finished) ---- */
  LAYOUTS.actions = function (node, p, items) {
    const sel = ctx.sel;
    const el = div('acts', `<div class="cv-bg plain"></div>${p.headerImage ? img(p.headerImage, 'ac-hero') : ''}<div class="ac-head">${esc(t(p.header))}</div>
      <div class="ac-sub">${sel ? esc(t(sel.name)) + ' · ' : ''}${esc(s('done'))}</div>
      <div class="ac-btns">${items.map((it, i) => `<button class="ac-b${i === items.length - 1 ? ' main' : ''}${it.id === 'save' && E.favIndex() >= 0 ? ' on' : ''}" data-act="pick" data-i="${i}" style="--i:${i}">${img(it.icon)}<span>${esc(it.id === 'save' && E.favIndex() >= 0 ? s('inFav') : t(it.label))}</span></button>`).join('')}</div>`);
    let focus = items.length - 1;
    return {
      el, bar: 'sub', title: '',
      act(name, b) { select(node, items[+b.dataset.i]); },
      key(k) {
        if (k === 'enter') return select(node, items[focus]);
        if (k === 'left' || k === 'right') focus = A.clamp(focus + (k === 'right' ? 1 : -1) * (rtl() ? -1 : 1), 0, items.length - 1);
        A.$$('.ac-b', el).forEach((b, i) => b.classList.toggle('kf', i === focus));
      },
    };
  };

  /* ================= setup: picture + parameter tiles + START ================= */
  const FIELD_PIC = { temp: 'ic_temp', time: 'ic_time', start: 'ic_delay', steam: 'ic_steam', weight: 'ic_weight', delay: 'ic_delay' };
  const FIELD_TONE = { temp: 'heat', steam: 'steam' };
  let favMemo = null; // the heart pops only when it was just switched
  S.types.setup = function (node) {
    const sel = E.ensureSel();
    const p = node.params || {};
    const m = E.mode(sel.mode);
    const show = (r) => {
      if (r.field === 'temp' && m.heat === false) return false;
      if (r.showIf === 'steam') return !!m.steam;
      if (r.showIf === 'weight') return !!sel.perKg;
      return true;
    };
    const rows = (p.rows || []).filter(show);
    const lab = { temp: s('temp'), time: s('time'), start: s('startMode'), steam: s('steam'), weight: s('weight') };
    const val = (f) => {
      if (f === 'temp') return A.deg(sel.temp);
      if (f === 'time') return sel.time ? A.durText(sel.time) : s('noTimer');
      if (f === 'start') return sel.start === 'delay' ? s('delayed') + ' · ' + A.hm(sel.delay) : s(sel.start === 'preheat' ? 'preheat' : 'now');
      if (f === 'steam') return s({ low: 'steamLow', medium: 'steamMed', high: 'steamHigh' }[sel.steam] || 'steamMed');
      if (f === 'weight') return A.kg(sel.weight || 0.5);
      return esc(A.getPath(ctx, f));
    };
    const fav = !p.noFav && E.favIndex() >= 0;
    const pop = !p.noFav && favMemo && favMemo.src === sel.src && favMemo.on !== fav;
    favMemo = { src: sel.src, on: fav };
    const desc = sel.desc ? t(sel.desc) : t(m.desc);
    const sub = sel.kind === 'mode' || t(m.name) === t(sel.name) ? '' : t(m.name);
    const elems = (m.relays || []).map((k) => `<i class="el-${k}">${esc(t(RELAY_LABEL[k]) || k)}</i>`).join('');
    const el = div('', `<div class="cv-bg plain"></div>
      <div class="su-side"><div class="su-pic"><span class="cv-glow"></span>${pic(sel.image, 'su-img')}</div>
        <div class="su-name">${esc(t(sel.name))}</div>${sub ? `<div class="su-mode">${esc(sub)}</div>` : ''}<div class="su-desc">${esc(desc)}</div>
        <div class="su-elems">${elems}</div>
        ${p.noFav ? '' : `<button class="su-fav${fav ? ' on' : ''}${pop ? ' popped' : ''}" data-tr="item:fav" aria-label="favourite">${ico('heart')}</button>`}</div>
      <div class="su-tiles n${rows.length}">${rows.map((r, i) => `<button class="su-t" data-tr="item:${esc(r.id)}" style="--i:${i}"><span class="ti ${FIELD_TONE[r.field] || ''}">${img(FIELD_PIC[r.field] || 'ic_play')}</span>
        <div><span>${esc(t(r.label) || lab[r.field] || r.field)}</span><b>${val(r.field)}</b></div></button>`).join('')}</div>
      <button class="go-btn su-go" data-tr="item:go">${ico('play')}<span>${esc(t(p.goLabel) || s('start'))}</span></button>`);
    if (pop) el.querySelector('.su-fav').addEventListener('animationend', (e) => e.target.closest('.su-fav').classList.remove('popped'), { once: true });
    return {
      el,
      title: head(sel.name),
      key(k) {
        const bs = A.$$('[data-tr]', el);
        let f = bs.findIndex((b) => b.classList.contains('kf'));
        if (k === 'enter') { if (f < 0) f = bs.length - 1; return S.fire(bs[f]); }
        const d = k === 'down' || k === (rtl() ? 'left' : 'right') ? 1 : k === 'up' || k === (rtl() ? 'right' : 'left') ? -1 : 0;
        f = f < 0 ? bs.length - 1 : (f + d + bs.length) % bs.length;
        bs.forEach((b, i) => b.classList.toggle('kf', i === f));
      },
    };
  };

  /* ================= value: big number, drag ruler, − / +, presets, OK ================= */
  const TICK = 16;
  S.types.value = function (node) {
    E.ensureSel();
    const p = node.params || {};
    if (p.init === 'clock' || p.init === 'date') return drumView(node);
    const key = p.field || 'temp';
    const F = E.fields[key] || E.fields.temp;
    const orig = F.get();
    const min = F.min(), max = F.max(), st = F.step;
    const steps = Math.round((max - min) / st);
    const idxOf = (v) => Math.round((v - min) / st);
    const valOf = (i) => +(min + A.clamp(i, 0, steps) * st).toFixed(2);
    let v = A.clamp(orig, min, max);
    const disabled = F.disabled && F.disabled();
    const unit = F.unit ? F.unit() : '';
    // ruler: one tick per step, a label every "big" units
    const bigEvery = Math.max(1, Math.round((F.big || st * 5) / st));
    let ticks = '';
    for (let i = 0; i <= steps; i++) {
      const big = i % bigEvery === 0;
      ticks += `<i class="${big ? 'b' : ''}" style="left:${i * TICK}px">${big ? `<em>${F.fmt(valOf(i))}</em>` : ''}</i>`;
    }
    const chips = F.chips ? F.chips() : [];
    const el = div(F.heat ? 'heat' : '', `<div class="cv-bg plain"></div>
      <button class="vb-pm minus" data-act="minus" data-repeat aria-label="minus">${ico('minus')}</button>
      <div class="vb-big"></div><div class="vb-sub"></div>
      <button class="vb-pm plus" data-act="plus" data-repeat aria-label="plus">${ico('plus')}</button>
      <div class="ruler"><div class="ru-strip" style="width:${steps * TICK}px">${ticks}</div><div class="ru-mark"></div></div>
      <div class="vb-chips">${chips.map((c, i) => `<button class="chip" data-act="chip" data-v="${c}" style="--i:${i}">${F.fmt(c)}${unit && key !== 'time' ? `<small>${esc(unit)}</small>` : ''}</button>`).join('')}</div>
      <button class="go-btn vb-ok" data-tr="ok">${ico('check')}<span>${esc(s('ok'))}</span></button>`);
    const big = el.querySelector('.vb-big'), sub = el.querySelector('.vb-sub'), strip = el.querySelector('.ru-strip'), ruler = el.querySelector('.ruler');
    const chipEls = A.$$('.chip', el);
    let pos = idxOf(v), anim = 0, goal = v, gliding = false;
    const place = (i) => { strip.style.transform = `translateX(${(-i * TICK).toFixed(1)}px)`; };
    const draw = () => {
      big.innerHTML = disabled ? `<small>${esc(s('noHeat'))}</small>` : `${F.fmt(v)}${unit ? `<span>${esc(unit)}</span>` : ''}`;
      sub.textContent = F.sub ? F.sub(v) : '';
      chipEls.forEach((c) => c.classList.toggle('on', +c.dataset.v === v));
      el.classList.toggle('at-min', v <= min);
      el.classList.toggle('at-max', v >= max);
    };
    const setV = (nv, fromRuler) => {
      nv = A.clamp(+(+nv).toFixed(2), min, max);
      if (nv === v) return false;
      v = nv; F.set(v);
      if (!gliding) goal = v;
      if (!fromRuler) { cancelAnimationFrame(anim); pos = idxOf(v); place(pos); }
      draw();
      return true;
    };
    /* Animated change (presets, − / +, keys): the ruler glides to the new value and the number counts along. */
    const glideTo = (nv) => {
      nv = A.clamp(+(+nv).toFixed(2), min, max);
      if (nv === v && Math.abs(pos - idxOf(nv)) < 0.01) return false;
      cancelAnimationFrame(anim);
      gliding = true; goal = nv;
      const from = pos, to = idxOf(nv), dist = Math.abs(to - from);
      const dur = A.clamp(180 + Math.sqrt(dist) * 70, 200, 760);
      const t0 = performance.now();
      let lastTick = 0;
      const ease = (x) => 1 - Math.pow(1 - x, 4);
      const stepF = (now) => {
        const k = Math.min(1, (now - t0) / dur);
        pos = from + (to - from) * ease(k);
        place(pos);
        if (setV(valOf(Math.round(pos)), true) && now - lastTick > 45) { lastTick = now; A.sound.tick(); }
        if (k < 1) anim = requestAnimationFrame(stepF);
        else { pos = to; place(pos); setV(nv, true); gliding = false; }
      };
      anim = requestAnimationFrame(stepF);
      return true;
    };
    if (disabled) el.classList.add('disabled');
    place(pos); draw();
    // ruler drag with momentum
    let drag = null;
    ruler.addEventListener('pointerdown', (e) => {
      if (disabled) return;
      cancelAnimationFrame(anim); gliding = false;
      drag = { id: e.pointerId, x: e.clientX, p0: pos, t: performance.now(), lx: e.clientX, vel: 0 };
      ruler.classList.add('dragging');
      try { ruler.setPointerCapture(e.pointerId); } catch (err) { /* optional */ }
    });
    ruler.addEventListener('pointermove', (e) => {
      if (!drag || drag.id !== e.pointerId) return;
      const sc = (A.device && A.device.scale) || 1, now = performance.now();
      if (now - drag.t > 0) drag.vel = ((e.clientX - drag.lx) / sc) / (now - drag.t);
      drag.t = now; drag.lx = e.clientX;
      pos = A.clamp(drag.p0 - (e.clientX - drag.x) / sc / TICK, 0, steps);
      place(pos);
      if (setV(valOf(Math.round(pos)), true)) A.sound.tick();
    });
    const endDrag = (e) => {
      if (!drag || drag.id !== e.pointerId) return;
      let vel = performance.now() - drag.t < 90 ? -drag.vel / TICK * 16 : 0; // steps per frame
      drag = null;
      ruler.classList.remove('dragging');
      const glide = () => {
        if (Math.abs(vel) < 0.05) { pos = Math.round(pos); place(pos); setV(valOf(pos), true); return; }
        pos = A.clamp(pos + vel, 0, steps); vel *= 0.92;
        if (pos === 0 || pos === steps) vel = 0;
        place(pos);
        if (setV(valOf(Math.round(pos)), true)) A.sound.tick();
        anim = requestAnimationFrame(glide);
      };
      glide();
    };
    ruler.addEventListener('pointerup', endDrag);
    ruler.addEventListener('pointercancel', endDrag);
    ruler.addEventListener('wheel', (e) => { e.preventDefault(); if (!disabled) glideTo(goal + Math.sign(e.deltaY || e.deltaX) * st); }, { passive: false });
    const nudge = (d) => {
      if (disabled || !glideTo(goal + d * st)) bump(el.querySelector(d > 0 ? '.plus' : '.minus'));
      else { big.classList.remove('tick'); void big.offsetWidth; big.classList.add('tick'); }
    };
    return {
      el,
      title: esc(t(p.label) || s(F.label)),
      act(name, b) {
        if (name === 'minus') nudge(-1);
        else if (name === 'plus') nudge(1);
        else if (name === 'chip') glideTo(+b.dataset.v);
      },
      key(k) {
        if (k === 'right' || k === 'up') nudge(1);
        else if (k === 'left' || k === 'down') nudge(-1);
        else if (k === 'enter') E.trigger('ok');
      },
      back() { F.set(orig); }, // ‹ = cancel: the old value comes back
    };
  };

  /* Clock (h:m) and date (d m y, Jalali in Persian): scrolling drums like a phone. */
  function drumView(node) {
    const p = node.params || {};
    const d = A.now();
    let cols;
    if (p.init === 'clock') {
      cols = [
        { k: 'h', label: s('hour'), v: d.getHours(), min: 0, max: 23 },
        { k: 'm', label: s('minute'), v: d.getMinutes(), min: 0, max: 59 },
      ];
    } else {
      const fa = A.lang() === 'fa';
      const [y, m, dd] = fa ? A.g2j(d.getFullYear(), d.getMonth() + 1, d.getDate()) : [d.getFullYear(), d.getMonth() + 1, d.getDate()];
      cols = [
        { k: 'd', label: s('day'), v: dd, min: 1, max: 31 },
        { k: 'm', label: s('month'), v: m, min: 1, max: 12, name: fa ? 'j' : 'g', wide: true },
        { k: 'y', label: s('year'), v: y, min: fa ? 1400 : 2020, max: fa ? 1430 : 2050 },
      ];
    }
    const RH = 54;
    const fmt = (c, v) => (c.name ? A.monthName(c.name, v) : num(c.k === 'y' ? v : A.pad(v)));
    const cardW = cols.reduce((a, c) => a + (c.wide ? 170 : 120), 0) + (cols.length - 1) * 18 + (p.init === 'clock' ? 40 : 0) + 64;
    const el = div('', `<div class="cv-bg plain"></div><div class="dr-card" style="width:${cardW}px"></div><div class="drums${p.init === 'clock' ? ' clock' : ''}"><div class="dr-band" style="width:${cardW - 28}px"></div>${cols.map((c, ci) => `
      <div class="drum${c.wide ? ' wide' : ''}" data-c="${ci}"><div class="dr-lab">${esc(c.label)}</div><div class="dr-win"><div class="dr-strip">${
        Array.from({ length: c.max - c.min + 1 }, (_, i) => `<i>${fmt(c, c.min + i)}</i>`).join('')}</div></div></div>${p.init === 'clock' && ci === 0 ? '<b class="dr-colon">:</b>' : ''}`).join('')}</div>
      <button class="go-btn vb-ok" data-tr="ok">${ico('check')}<span>${esc(s('ok'))}</span></button>`);
    const drums = A.$$('.drum', el);
    if (p.init === 'clock') el.querySelector('.drums').setAttribute('dir', 'ltr');
    cols.forEach((c, ci) => {
      const win = drums[ci].querySelector('.dr-win'), strip = drums[ci].querySelector('.dr-strip'), cells = A.$$('i', strip);
      let pos = c.v - c.min, drag = null, anim = 0;
      const n = c.max - c.min;
      const place = () => {
        strip.style.transform = `translateY(${(RH * 2 - pos * RH).toFixed(1)}px)`;
        const r = Math.round(pos);
        cells.forEach((x, i) => { const a = Math.abs(i - pos); x.style.opacity = a > 2.6 ? 0 : (1 - a * 0.33).toFixed(2); x.classList.toggle('on', i === r); });
        if (c.min + r !== c.v) { c.v = c.min + r; A.sound.tick(); }
      };
      place();
      win.addEventListener('pointerdown', (e) => {
        cancelAnimationFrame(anim);
        drag = { id: e.pointerId, y: e.clientY, p0: pos, t: performance.now(), ly: e.clientY, vel: 0 };
        try { win.setPointerCapture(e.pointerId); } catch (err) { /* optional */ }
      });
      win.addEventListener('pointermove', (e) => {
        if (!drag || drag.id !== e.pointerId) return;
        const sc = (A.device && A.device.scale) || 1, now = performance.now();
        if (now - drag.t > 0) drag.vel = ((e.clientY - drag.ly) / sc) / (now - drag.t);
        drag.t = now; drag.ly = e.clientY;
        pos = A.clamp(drag.p0 - (e.clientY - drag.y) / sc / RH, 0, n);
        place();
      });
      const end = (e) => {
        if (!drag || drag.id !== e.pointerId) return;
        const moved = Math.abs(e.clientY - drag.y) > 6;
        let vel = performance.now() - drag.t < 90 ? -drag.vel / RH * 16 : 0;
        drag = null;
        if (!moved) { // a touch on a row above / below the band glides to it
          const r = win.getBoundingClientRect(), sc = (A.device && A.device.scale) || 1;
          const from = pos, to = A.clamp(Math.round(pos + Math.round(((e.clientY - r.top) / sc - RH * 2.5) / RH)), 0, n), t0 = performance.now();
          const tw = (now) => { const k = Math.min(1, (now - t0) / 260); pos = from + (to - from) * (1 - Math.pow(1 - k, 3)); place(); if (k < 1) anim = requestAnimationFrame(tw); };
          anim = requestAnimationFrame(tw);
          return;
        }
        const glide = () => {
          if (Math.abs(vel) < 0.04) { pos = Math.round(pos); place(); return; }
          pos = A.clamp(pos + vel, 0, n); vel *= 0.9; place();
          anim = requestAnimationFrame(glide);
        };
        glide();
      };
      win.addEventListener('pointerup', end);
      win.addEventListener('pointercancel', end);
      win.addEventListener('wheel', (e) => { e.preventDefault(); pos = A.clamp(Math.round(pos) + Math.sign(e.deltaY), 0, n); place(); }, { passive: false });
      c.nudge = (dd) => { pos = A.clamp(Math.round(pos) + dd, 0, n); place(); };
    });
    let kc = 0;
    const save = () => {
      const o = {};
      cols.forEach((c) => (o[c.k] = c.v));
      if (p.init === 'clock') ctx._clock = o;
      else ctx._date = { cal: A.lang() === 'fa' ? 'j' : 'g', y: o.y, m: o.m, d: o.d };
    };
    // the OK touch saves first, then follows its edge
    el.querySelector('.vb-ok').addEventListener('pointerdown', save, true);
    return {
      el,
      title: esc(t(p.label)),
      key(k) {
        if (k === 'up' || k === 'down') cols[kc].nudge(k === 'down' ? 1 : -1);
        else if (k === 'left' || k === 'right') kc = A.clamp(kc + (k === 'right' ? 1 : -1), 0, cols.length - 1);
        else if (k === 'enter') { save(); E.trigger('ok'); }
        drums.forEach((x, i) => x.classList.toggle('kf', i === kc));
      },
    };
  }

  /* ================= steps: multi-step program builder ================= */
  S.types.steps = function (node) {
    const P = A.project, M = ctx.multi;
    const max = +P.settings.maxSteps || 3;
    const total = M.steps.reduce((a, x) => a + (+x.time || 0), 0);
    const card = (st, i) => {
      const m = E.mode(st.mode);
      return `<div class="st-card" data-tr="item:edit" data-payload='{"index":${i}}' style="--i:${i}"><b class="st-n">${num(i + 1)}</b>
        <button class="st-del" data-act="del" data-i="${i}" aria-label="delete">${ico('close')}</button>
        <span class="st-pic"><span class="cv-glow"></span>${pic('mode_' + st.mode)}</span><span class="st-name">${esc(t(m.name))}</span>
        <span class="st-val">${m.heat === false ? esc(s('noHeat')) : A.deg(st.temp)} · ${A.durText(st.time)}</span></div>`;
    };
    const parts = M.steps.map(card);
    if (M.steps.length < max) parts.push(`<div class="st-card add" data-tr="item:add" style="--i:${M.steps.length}">${ico('plus')}<span>${esc(s('addStep'))}</span><small>${esc(s('step'))} ${num(M.steps.length + 1)}</small></div>`);
    const el = div('', `<div class="cv-bg plain"></div><div class="st-row">${parts.join(`<span class="st-arrow">${ico('chev')}</span>`)}</div>
      <div class="st-foot"><span class="st-total">${M.steps.length ? ico('clock') + A.durText(total) : esc(s('noSteps'))}</span><span class="st-max">${esc(s('maxSteps'))}</span></div>
      <button class="go-btn st-go${M.steps.length ? '' : ' off'}" data-tr="item:go">${ico('play')}<span>${esc(s('start'))}</span></button>`);
    return {
      el,
      act(name, b) {
        if (name === 'del') { M.steps.splice(+b.dataset.i, 1); E.refresh(); }
      },
      key(k) {
        const bs = A.$$('[data-tr]', el);
        let f = bs.findIndex((b) => b.classList.contains('kf'));
        if (k === 'enter') return f >= 0 && S.fire(bs[f]);
        f = (f + ((k === 'right') !== rtl() ? 1 : -1) + bs.length) % bs.length;
        bs.forEach((b, i) => b.classList.toggle('kf', i === f));
      },
    };
  };

  /* ================= running: cooking dashboard ================= */
  const RR = 136, RC = 2 * Math.PI * RR;
  const RELAY_LABEL = {
    top: { fa: 'بالا', en: 'Top' }, bottom: { fa: 'پایین', en: 'Bottom' }, grill: { fa: 'گریل', en: 'Grill' },
    ring: { fa: 'حلقوی', en: 'Ring' }, fan: { fa: 'فن', en: 'Fan' }, turnspit: { fa: 'سیخ', en: 'Spit' },
    steam: { fa: 'بخار', en: 'Steam' }, lamp: { fa: 'چراغ', en: 'Light' },
  };
  S.RELAY_LABEL = RELAY_LABEL;
  S.types.running = function () {
    const el = div('', `<div class="cv-bg plain"></div>
      <div class="rn-ring"><svg viewBox="0 0 320 320"><circle class="rr-track" cx="160" cy="160" r="${RR}"/>
        <circle class="rr-val" cx="160" cy="160" r="${RR}" style="stroke-dasharray:0 ${RC}"/><circle class="rr-dot" cx="160" cy="24" r="8"/></svg>
        <div class="rn-phase"></div><div class="rn-big"></div><div class="rn-sub"></div></div>
      <div class="rn-side">
        <div class="rn-head"><span class="rn-pic"></span><div><div class="rn-name"></div><div class="rn-step"></div></div></div>
        <div class="rn-temp"><div class="rn-now"></div><div class="rn-target"></div><div class="rn-bar"><i></i></div></div>
        <div class="rn-elems"></div>
        <div class="rn-btns">
          <button class="rb" data-tr="temp">${img('ic_temp')}<span>${esc(s('temp'))}</span></button>
          <button class="rb" data-tr="time">${img('ic_time')}<span>${esc(s('time'))}</span></button>
          <button class="rb rb-pause" data-tr="pause">${img('ic_pause')}<span>${esc(s('pause'))}</span></button>
          <button class="rb rb-stop" data-tr="stop">${img('ic_stop')}<span>${esc(s('stop'))}</span></button>
        </div>
      </div><div class="rn-door">${ico('door')}<span>${esc(s('doorOpen'))}</span></div>`);
    const q = (c) => el.querySelector(c);
    const ring = q('.rr-val'), dot = q('.rr-dot'), phase = q('.rn-phase'), big = q('.rn-big'), sub = q('.rn-sub');
    const picEl = q('.rn-pic'), name = q('.rn-name'), stepEl = q('.rn-step'), nowEl = q('.rn-now'), tgt = q('.rn-target'), bar = q('.rn-bar i'), elems = q('.rn-elems');
    const pauseB = q('.rb-pause');
    let acc = 1, elemKey = '', picKey = '', pauseKey = '';
    const draw = () => {
      const c = ctx.cook;
      if (!c) { phase.textContent = s('noCook'); big.textContent = '—'; sub.textContent = ''; return; }
      const sel = E.ensureSel();
      const m = E.mode(c.mode);
      if (picKey !== sel.image) { picKey = sel.image; picEl.innerHTML = pic(sel.image); }
      name.textContent = t(sel.name);
      stepEl.textContent = c.steps ? s('step') + ' ' + num(c.stepIdx + 1) + ' / ' + num(c.steps.length) + ' · ' + t(m.name) : sel.kind === 'mode' ? t(m.desc) : t(m.name);
      let ratio = 0, cls = '';
      if (c.phase === 'delay') {
        phase.textContent = s('waiting');
        big.textContent = A.mmss(c.delayLeft);
        sub.textContent = s('startsAt') + ' ' + A.clockText(new Date(A.now().getTime() + c.delayLeft * 1000));
        ratio = 1 - c.delayLeft / Math.max(1, c.delayTotal); cls = 'dim';
      } else if (c.phase === 'preheat') {
        phase.textContent = s('preheating');
        big.innerHTML = num(A.cToU(ctx.ovenTemp)) + '<span>°</span>';
        sub.textContent = s('target') + ' ' + A.deg(sel.temp);
        ratio = (ctx.ovenTemp - c.startTemp) / Math.max(1, sel.temp - c.startTemp); cls = 'heat';
      } else if (c.phase === 'cook') {
        phase.textContent = c.total ? s('remaining') : s('cookingFor');
        if (c.total) { big.textContent = A.mmss(c.total - c.elapsed); ratio = c.elapsed / c.total; }
        else { big.textContent = A.mmss(c.elapsed); ratio = 1; cls = 'spin'; }
        sub.textContent = c.total ? s('endsAt') + ' ' + A.clockText(new Date(A.now().getTime() + (c.total - c.elapsed) * 1000)) : '';
      } else { big.textContent = A.mmss(0); ratio = 1; }
      if (c.paused || ctx.door) { cls += ' paused'; phase.textContent = ctx.door ? s('doorOpen') : s('paused'); }
      ratio = A.clamp(ratio, 0, 1);
      ring.style.strokeDasharray = `${RC * ratio} ${RC}`;
      const a = (ratio * 360 - 90) * Math.PI / 180;
      dot.setAttribute('cx', (160 + RR * Math.cos(a)).toFixed(1));
      dot.setAttribute('cy', (160 + RR * Math.sin(a)).toFixed(1));
      el.classList.remove('dim', 'heat', 'spin', 'paused');
      cls.split(' ').filter(Boolean).forEach((x) => el.classList.add(x));

      // temperature
      const heat = m.heat !== false;
      el.classList.toggle('no-heat', !heat);
      nowEl.innerHTML = `<small>${esc(s('current'))}</small>${A.deg(ctx.ovenTemp)}`;
      tgt.innerHTML = heat ? `<small>${esc(s('target'))}</small>${A.deg(sel.temp)}` : `<small></small>${esc(s('noHeat'))}`;
      bar.style.width = (heat ? A.clamp((ctx.ovenTemp - 20) / Math.max(1, sel.temp - 20), 0, 1) * 100 : 0) + '%';

      // elements of this mode (+ light and water tank)
      const r = E.relays();
      el.classList.toggle('fan-on', !!r.fan);
      const keys = (m.relays || []).concat(['lamp']);
      const key = keys.join() + (m.steam ? '|w' : '');
      if (key !== elemKey) {
        elemKey = key;
        elems.innerHTML = keys.map((k) => {
          const kind = k === 'fan' || k === 'turnspit' ? 'air' : k === 'lamp' ? 'lamp' : k === 'steam' ? 'steam' : 'heat';
          return `<i class="${kind}" data-k="${k}">${k === 'fan' ? MINI_FAN : k === 'steam' ? ico('drop') : k === 'lamp' ? ico('lamp') : '<b></b>'}${esc(t(RELAY_LABEL[k]) || k)}</i>`;
        }).join('') + (m.steam ? `<i class="tank"><span class="tk"><em></em></span>${esc(s('water'))}</i>` : '');
      }
      A.$$('i[data-k]', elems).forEach((x) => x.classList.toggle('on', !!r[x.dataset.k]));
      const tk = elems.querySelector('.tk em');
      if (tk) { tk.style.height = ctx.water + '%'; tk.parentNode.classList.toggle('low', ctx.water < 20); }
      const pk = c.paused ? 'r' : 'p';
      if (pk !== pauseKey) { pauseKey = pk; pauseB.innerHTML = img(c.paused ? 'ic_play' : 'ic_pause') + `<span>${esc(s(c.paused ? 'resume' : 'pause'))}</span>`; }
    };
    return {
      el,
      title: ctx.sel ? head(ctx.sel.name) : '',
      enter() { if (ctx.cook) ctx.cook.runNode = E.cur; draw(); },
      tick(dt) { acc += dt; if (acc > 0.2) { acc = 0; draw(); } },
      key(k) { if (k === 'enter') E.trigger('pause'); },
    };
  };

  /* ================= confirm (dialog) ================= */
  S.types.confirm = function (node) {
    const p = node.params || {};
    const el = div('', `<div class="cv-bg plain"></div><div class="cf-card${p.tone === 'ok' ? ' ok' : ''}">${p.icon ? img(p.icon, 'cf-img') : ''}
      <div class="cf-text">${esc(t(p.text) || '?').replace(/\n/g, '<br>')}</div>
      <div class="cf-btns"><button class="cf-b cf-no" data-tr="no">${esc(t(p.no) || s('cancel'))}</button><button class="cf-b cf-yes" data-tr="yes">${esc(t(p.yes) || s('ok'))}</button></div></div>`);
    return {
      el, bar: 'none',
      key(k) {
        if (k === 'enter') E.trigger('no');
      },
    };
  };

  S.types._unknown = function (node) {
    return { el: div('scr-msg', `<div>${esc(node.type)}?</div>`) };
  };
  S.types._error = function (node, err) {
    return { el: div('scr-msg', `<div>⚠<br><small>${esc(err.message)}</small></div>`) };
  };

  /* Back (‹, Esc): a value screen restores its old value first. */
  S.back = function () {
    if (E.view && E.view.back) E.view.back();
    return E.trigger('back');
  };
})();
