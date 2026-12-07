/* App wiring: load/save project, tabs, keyboard, side panel, main loop. */
(function () {
  const A = window.App, E = A.engine;
  const STORE = 'mixplus-bingo-project-v1';
  let undo = [], lastSnap = '';

  /* ---------- project load / save ---------- */
  function loadInitial() {
    let local = null;
    try { local = JSON.parse(localStorage.getItem(STORE) || 'null'); } catch (e) { local = null; }
    const file = window.SAVED_PROJECT && window.SAVED_PROJECT.nodes ? window.SAVED_PROJECT : null;
    const fresh = A.defaultProject();
    const ok = (p) => p && p.nodes && (p.version || 1) >= fresh.version;
    if (ok(local) && (!ok(file) || (local.savedAt || 0) >= (file.savedAt || 0))) return local;
    if (ok(file)) return A.clone(file);
    // older saved projects start from the new default, but keep the user's favourites and own pictures
    const old = local || file;
    if (old) { if (Array.isArray(old.saved)) fresh.saved = old.saved; if (old.assets) fresh.assets = old.assets; }
    return fresh;
  }
  A.save = A.debounce(() => {
    try { localStorage.setItem(STORE, JSON.stringify(A.project)); }
    catch (e) { A.notify('ذخیره خودکار در مرورگر ممکن نشد (احتمالاً حجم تصاویر زیاد است). از «ذخیره پروژه» استفاده کنید.'); }
  }, 400);
  A.commit = function () {
    if (lastSnap) { undo.push(lastSnap); if (undo.length > 60) undo.shift(); }
    A.project.savedAt = Date.now();
    lastSnap = JSON.stringify(A.project);
    A.save();
  };
  function setProject(p, keepNav) {
    E.load(p, keepNav);
    lastSnap = JSON.stringify(p);
    A.editor.ED_reset && A.editor.ED_reset();
    A.editor.renderGraph();
    A.editor.renderInspector();
    if (document.body.classList.contains('tab-assets')) A.editor.renderAssets();
    if (document.body.classList.contains('tab-data')) A.editor.renderData();
  }
  function doUndo() {
    if (!undo.length) return A.notify('چیزی برای برگشت نیست');
    const snap = undo.pop();
    const p = JSON.parse(snap);
    lastSnap = snap;
    setProject(p, true);
    A.save();
  }

  /* Export as project-data.js: drop it next to index.html and the app opens with it on any computer. */
  function exportProject() {
    A.project.savedAt = Date.now();
    const body = '/* پروژه‌ی شبیه‌ساز نمایشگر بینگو — این فایل را کنار index.html بگذارید. */\nwindow.SAVED_PROJECT = ' + JSON.stringify(A.project, null, 1) + ';\n';
    const blob = new Blob([body], { type: 'text/javascript' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'project-data.js';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    A.notify('فایل project-data.js ذخیره شد. آن را کنار index.html بگذارید تا روی هر سیستمی همین پروژه باز شود.');
  }
  function importProject(file) {
    const r = new FileReader();
    r.onload = () => {
      try {
        let txt = String(r.result).trim();
        const i = txt.indexOf('{');
        txt = txt.slice(i).replace(/;\s*$/, '');
        const p = JSON.parse(txt);
        if (!p.nodes || !p.modes) throw new Error('ساختار پروژه درست نیست');
        A.commit();
        setProject(p, false);
        A.commit();
        A.notify('پروژه باز شد');
      } catch (e) { A.notify('فایل پروژه خوانده نشد: ' + e.message); }
    };
    r.readAsText(file);
  }

  /* ---------- app-level toast ---------- */
  let nt;
  A.notify = function (msg, ms) {
    const el = A.$('#appToast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(nt);
    nt = setTimeout(() => el.classList.remove('show'), ms || 3200);
  };

  /* ---------- side panel ---------- */
  const RL = [['top', 'المنت بالا'], ['bottom', 'المنت پایین'], ['grill', 'گریل'], ['ring', 'المنت حلقوی'], ['fan', 'فن همرفت'], ['steam', 'بخارساز'], ['turnspit', 'سیخ گردان'], ['lamp', 'لامپ'], ['cooling', 'فن خنک‌کننده']];
  function buildSide() {
    A.$('#relays').innerHTML = RL.map(([k, l]) => `<div class="rl" data-r="${k}"><i></i>${l}</div>`).join('');
    A.$('#btnDoor').onclick = () => E.setDoor(!E.ctx.door);
    A.$('#btnWater').onclick = () => E.actions.fill_water();
    A.$('#btnEmpty').onclick = () => { E.ctx.water = 3; };
    A.$('#speedSeg').addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      E.ctx.speed = +b.dataset.s;
      A.$$('#speedSeg button').forEach((x) => x.classList.toggle('on', x === b));
    });
    A.$$('#speedSeg button').forEach((x) => x.classList.toggle('on', +x.dataset.s === E.ctx.speed));
    A.$('#btnRestart').onclick = () => E.load(A.project, false);
    A.$('#drawerBtn').onclick = () => document.body.classList.toggle('drawer-open');
    A.$('#btnMenu').onclick = (e) => { e.stopPropagation(); A.$('#menuPop').classList.toggle('open'); };
    document.addEventListener('click', (e) => { if (!e.target.closest('.menu-wrap') || e.target.closest('#menuPop button')) A.$('#menuPop').classList.remove('open'); });
  }
  let sideAcc = 0;
  function updateSide(dt) {
    sideAcc += dt;
    if (sideAcc < 0.15) return;
    sideAcc = 0;
    const r = E.relays();
    A.$$('#relays .rl').forEach((el) => el.classList.toggle('on', !!r[el.dataset.r]));
    A.$('#ovenTemp').textContent = Math.round(E.ctx.ovenTemp) + '°C';
    A.$('#drawerTemp').textContent = Math.round(E.ctx.ovenTemp) + '°';
    A.$('#drawerBtn').classList.toggle('hot', Object.keys(r).some((k) => k !== 'lamp' && r[k]));
    A.$('#waterLvl').style.width = E.ctx.water + '%';
    A.$('#waterTxt').textContent = Math.round(E.ctx.water) + '%';
    A.$('#btnDoor').textContent = E.ctx.door ? 'بستن در' : 'باز کردن در';
    A.$('#btnDoor').classList.toggle('on', E.ctx.door);
  }
  A.onNodeChange = function (id) {
    const n = A.project.nodes[id];
    A.$('#curNode').innerHTML = `<b>${A.esc(A.t(n.title) || id)}</b><small dir="ltr">${A.esc(id)}</small>`;
    A.editor.markLive(id);
  };

  /* ---------- tabs ---------- */
  function setTab(tab) {
    document.body.className = document.body.className.replace(/\btab-\w+/g, '').trim() + ' tab-' + tab;
    A.$$('.tabs button').forEach((b) => b.classList.toggle('on', b.dataset.tab === tab));
    if (tab === 'flow') { A.editor.renderGraph(); A.editor.renderInspector(); }
    if (tab === 'assets') A.editor.renderAssets();
    if (tab === 'data') A.editor.renderData();
    setTimeout(() => { A.device.resize(); if (tab === 'flow') A.editor.drawEdges(); }, 30);
    try { localStorage.setItem(STORE + '-tab', tab); } catch (e) {}
  }

  /* ---------- full screen: only the touch screen ----------
     Uses the browser's real full screen where it exists (Android, iPad, desktop). iPhone browsers may not allow it:
     there the screen still fills the whole page. Tapping outside the screen shows the exit button. */
  const root = document.documentElement;
  const KIOSK = root.classList.contains('kiosk');
  const isFull = () => document.body.classList.contains('full');
  const fsElement = () => document.fullscreenElement || document.webkitFullscreenElement;
  let fullUiTimer;
  function showFullUi() {
    document.body.classList.add('full-ui');
    clearTimeout(fullUiTimer);
    fullUiTimer = setTimeout(() => document.body.classList.remove('full-ui'), 3000);
  }
  function exitBrowserFull() {
    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if (fsElement() && exit) Promise.resolve(exit.call(document)).catch(() => {});
  }
  function setFull(on) {
    if (on === isFull()) return;
    document.body.classList.toggle('full', on);
    if (on) {
      if (!document.body.classList.contains('tab-sim')) setTab('sim');
      document.body.classList.remove('drawer-open');
      const request = root.requestFullscreen || root.webkitRequestFullscreen;
      const installed = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
      const tip = !request && !installed;
      if (request) {
        try {
          Promise.resolve(request.call(root, { navigationUI: 'hide' }))
            .then(() => { if (!isFull()) exitBrowserFull(); }) // closed again before the browser was ready
            .catch(() => {}); // refused: the in-page version stays on
        } catch (e) { /* the in-page version stays on */ }
      }
      A.notify('برای خروج، بیرون از صفحه ضربه بزنید (یا F / Esc)' +
        (tip ? '. برای پنهان شدن نوار مرورگر، در منوی اشتراک‌گذاری «Add to Home Screen» را بزنید و برنامه را از آنجا باز کنید.' : ''), tip ? 8000 : 0);
      showFullUi();
    } else {
      exitBrowserFull();
      A.$('#appToast').classList.remove('show');
    }
    A.device.resize();
  }
  function bindFull() {
    if (!A.$('#btnFull')) return; // an older cached index.html has no full screen buttons
    A.$('#btnFull').onclick = () => setFull(true);
    A.$('#btnExitFull').onclick = () => setFull(false);
    ['fullscreenchange', 'webkitfullscreenchange'].forEach((ev) =>
      document.addEventListener(ev, () => { if (!fsElement()) setFull(false); })); // e.g. Android back gesture or Esc
    A.$('#simPane').addEventListener('pointerdown', (e) => {
      if (isFull()) { if (A.device.isOutside(e)) showFullUi(); }
      else if (innerWidth <= 760 && e.target.closest('#knobMount')) document.body.classList.remove('drawer-open');
    });
    document.addEventListener('pointermove', (e) => { if (isFull() && e.pointerType === 'mouse' && A.device.isOutside(e)) showFullUi(); });
  }

  /* ---------- keyboard ---------- */
  function inField(e) {
    const el = e.target;
    return el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable);
  }
  function bindKeys() {
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !inField(e)) { e.preventDefault(); return doUndo(); }
      if (inField(e) || e.ctrlKey || e.metaKey || e.altKey) return;
      if (!document.body.classList.contains('tab-sim') && !isFull() && /^Arrow| |Enter/.test(e.key)) return; // editor tabs: keys belong to the page
      const k = { ArrowRight: 'right', ArrowLeft: 'left', ArrowUp: 'up', ArrowDown: 'down', Enter: 'enter', ' ': 'enter' }[e.key];
      const v = E.view;
      if (k) {
        e.preventDefault();
        E.activity();
        if (E.ctx.locked) return A.screens.toast(A.s('unlockHint'));
        if (v && v.key) v.key(k);
      } else if ((e.key.toLowerCase() === 'f' || e.key === 'ب') && !e.repeat && !KIOSK) setFull(!isFull());
      else if (e.key === 'Escape' && isFull()) setFull(false);
      else if (e.key === 'Escape' || e.key === 'Backspace') { e.preventDefault(); E.activity(); if (!E.ctx.locked) A.screens.back(); }
      else if ((e.key.toLowerCase() === 'l' || e.key === 'م') && !e.repeat) E.trigger('lamp');
    });
  }

  /* ---------- start ---------- */
  function start() {
    A.device.init(A.$('#knobMount'));
    A.editor.init();
    buildSide();
    bindKeys();
    bindFull();
    A.$$('.tabs button').forEach((b) => (b.onclick = () => setTab(b.dataset.tab)));
    A.$('#btnUndo').onclick = doUndo;
    A.$('#btnExport').onclick = exportProject;
    A.$('#fileImport').onchange = (e) => { if (e.target.files[0]) importProject(e.target.files[0]); e.target.value = ''; };
    A.$('#btnReset').onclick = () => {
      if (!confirm('همه‌ی تغییرات پاک شود و پروژه‌ی اولیه برگردد؟ (قبلش می‌توانید «ذخیره پروژه» بزنید)')) return;
      A.commit();
      const p = A.defaultProject();
      setProject(p, false);
      A.commit();
    };
    A.$('#btnSound').onclick = (e) => {
      A.sound.muted = !A.sound.muted;
      e.currentTarget.textContent = A.sound.muted ? '🔇' : '🔊';
    };

    const p = loadInitial();
    lastSnap = JSON.stringify(p);
    try { Object.assign(E.ctx, JSON.parse(localStorage.getItem(STORE + '-settings') || '{}')); } catch (e) { /* defaults */ }
    if (E.ctx.lang !== 'fa' && E.ctx.lang !== 'en') E.ctx.lang = 'fa'; // Turkish was removed
    E.ctx.hfmt = String(E.ctx.hfmt) === '12' ? '12' : '24';
    E.load(p, false);
    // device settings (language, unit, sound, brightness, clock) survive a reload, like on the real oven
    setInterval(() => {
      const c = E.ctx;
      try { localStorage.setItem(STORE + '-settings', JSON.stringify({ lang: c.lang, unit: c.unit, volume: c.volume, bright: c.bright, clockOffset: c.clockOffset, water: c.water, hfmt: c.hfmt, face: c.face })); } catch (e) { /* private mode */ }
    }, 1500);
    let tab = 'sim';
    try { tab = localStorage.getItem(STORE + '-tab') || 'sim'; } catch (e) {}
    if (KIOSK) tab = 'sim'; // phones: only the oven display
    setTab(tab);
    A.preloadPictures();
    A.loadDropIns(A.editor.allAssetKeys()).then(() => {
      if (!Object.keys(A.dropIns).length) return;
      E.refresh();
      if (document.body.classList.contains('tab-assets')) A.editor.renderAssets();
      if (document.body.classList.contains('tab-flow')) A.editor.renderGraph();
      if (document.body.classList.contains('tab-data')) A.editor.renderData();
    });

    let last = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      E.tick(dt);
      updateSide(dt);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
