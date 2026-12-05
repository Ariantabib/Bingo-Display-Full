/* Node-based flow editor + images + data tabs. Every change applies live to the simulator. */
(function () {
  const A = window.App, E = A.engine, esc = A.esc, t = A.t;
  const ED = (A.editor = { zoom: 0.62, panX: 30, panY: 30, sel: null, fitted: false, open: { conns: true } });
  let graph, world, svgEl, nodesEl, insp;

  const BAR = ['bar', 'select', 'نوار بالای صفحه', [['', 'زیرمنو (‹ بازگشت، عنوان، چراغ، خانه، ساعت)'], ['home', 'منوی اصلی (لوگو، ساعت، چراغ، تایمر، قفل، تنظیمات، خاموش)'], ['none', 'بدون نوار']]];
  const TYPES = {
    standby: { label: 'آماده‌به‌کار / ساعت', color: '#5b8def', params: [['idle', 'num', 'بی‌کاری تا خاموش شدن صفحه (ثانیه)'], ['hint', 'label', 'متن راهنما']] },
    blank: { label: 'صفحه خاموش', color: '#6b7280', params: [] },
    splash: { label: 'لوگو / اسپلش', color: '#a07cff', params: [['image', 'asset', 'تصویر'], ['text', 'label', 'متن زیر تصویر'], ['duration', 'num', 'مدت نمایش (ثانیه)']] },
    menu: {
      label: 'منو', color: '#ff8a2a', items: true,
      params: [
        ['layout', 'select', 'چیدمان', [['cover', 'کاروسل سه‌بعدی (طرح منوی اصلی بینگو)'], ['grid', 'کاشی‌ها (شبکه‌ای)'], ['list', 'فهرست / تنظیمات'], ['actions', 'تصویر بزرگ + دکمه‌ها']]],
        ['source', 'select', 'منبع خودکار آیتم‌ها', [['', '— فقط آیتم‌های دستی —'], ['modes', 'حالت‌های پخت'], ['programs:recipe', 'دستورهای پخت'], ['programs:airfryer', 'برنامه‌های هواپز'], ['programs:steam', 'برنامه‌های بخارپز'], ['programs:defrost', 'یخ‌زدایی بر اساس غذا'], ['programs:service', 'سرویس'], ['saved', 'مورد علاقه‌ها (ذخیره‌شده)']]],
        ['header', 'label', 'عنوان'], ['headerImage', 'asset', 'تصویر بالای صفحه'], ['background', 'asset', 'تصویر پس‌زمینه'],
        ['aspect', 'select', 'شکل کارت‌های کاروسل', [['', 'عکس ۴:۳ (مثل منوی اصلی)'], ['1/1', 'آیکن مربع شفاف']]],
        ['cols', 'num', 'تعداد ستون (کاشی / فهرست)'], BAR,
        ['checkField', 'text', 'تیک کنار گزینه فعلی (مثلاً lang)'], ['idle', 'num', 'بی‌کاری (ثانیه، خالی = ندارد)'], ['empty', 'label', 'متن وقتی آیتمی نیست'],
      ],
    },
    value: {
      label: 'تنظیم مقدار', color: '#2fbf71',
      params: [['field', 'select', 'مقدار', [['temp', 'دما'], ['time', 'زمان پخت'], ['delay', 'تأخیر شروع'], ['weight', 'وزن'], ['bright', 'روشنایی صفحه'], ['ktimer', 'تایمر آشپزخانه']]], ['init', 'select', 'نوع خاص', [['', '—'], ['clock', 'ساعت (ساعت:دقیقه)'], ['date', 'تاریخ']]], ['label', 'label', 'عنوان']],
    },
    setup: { label: 'تنظیم و شروع پخت', color: '#ffcc33', params: [['goLabel', 'label', 'متن دکمه شروع']] },
    steps: { label: 'پخت چند مرحله‌ای', color: '#3fd0e0', params: [['header', 'label', 'عنوان']] },
    running: { label: 'صفحه پخت', color: '#ff4d4d', params: [] },
    confirm: { label: 'تأیید / پیام', color: '#e05dc6', params: [['text', 'label', 'پرسش'], ['yes', 'label', 'متن بله'], ['no', 'label', 'متن خیر'], ['icon', 'asset', 'آیکن'], ['tone', 'select', 'رنگ دکمه بله', [['', 'قرمز (خطر)'], ['ok', 'فیروزه‌ای (عادی)']]]] },
  };
  const TR_NAMES = {
    back: '‹ بازگشت', home: '⌂ خانه', lamp: 'دکمه چراغ', lock: 'دکمه قفل', timer: 'دکمه تایمر', settings: 'دکمه تنظیمات', power: 'دکمه خاموش/روشن',
    resume: 'نشانگر پخت', timeout: 'پایان زمان', idle: 'بی‌کاری', wake: 'هر لمس', pick: 'انتخاب آیتم', pick_multi: 'انتخاب برنامه چندمرحله‌ای', done: 'پایان پخت',
    yes: 'بله', no: 'خیر', ok: 'دکمه تأیید', temp: 'دکمه دما', time: 'دکمه زمان', pause: 'دکمه مکث', stop: 'دکمه توقف', need_water: 'آب مخزن کم است', press: 'لمس',
  };
  const SPECIAL = { '@back': '↩ صفحه قبل', '@home': '⌂ خانه', '@stay': '• همین صفحه' };
  const ACTIONS = {
    '': '— بدون عمل —', power_on: 'روشن کردن فر', power_off: 'خاموش کردن فر', lamp_toggle: 'چراغ روشن/خاموش', lock: 'قفل کودک',
    select_mode: 'انتخاب حالت پخت', select_program: 'انتخاب برنامه (arg = شناسه)', select_saved: 'انتخاب مورد علاقه', start_program: 'شروع مستقیم برنامه (arg = شناسه)',
    start_cooking: 'شروع پخت', pause_toggle: 'مکث / ادامه', stop_cooking: 'توقف پخت', end_cooking: 'پایان پخت', add_time: 'افزودن زمان (arg = دقیقه)',
    save_program: 'افزودن به مورد علاقه', fill_water: 'مخزن آب پر شد', set: 'تنظیم مقدار (arg مثل lang=fa)', apply_clock: 'ثبت ساعت', apply_date: 'ثبت تاریخ',
    new_step: 'مرحله جدید', edit_step: 'ویرایش مرحله', commit_step: 'ثبت مرحله', start_multi: 'شروع چند مرحله‌ای',
    start_ktimer: 'شروع تایمر آشپزخانه', stop_ktimer: 'توقف تایمر آشپزخانه', factory_reset: 'تنظیمات کارخانه',
  };
  const RELAYS = [['top', 'المنت بالا'], ['bottom', 'المنت پایین'], ['grill', 'گریل'], ['ring', 'المنت حلقوی'], ['fan', 'فن'], ['steam', 'بخارساز'], ['turnspit', 'سیخ گردان']];
  ED.TYPES = TYPES;
  const P = () => A.project;

  function triggers(n) {
    const p = n.params || {};
    const bar = n.type === 'menu' ? p.bar || 'sub' : { setup: 'sub', value: 'sub', steps: 'sub', running: 'sub' }[n.type] || 'none';
    let a;
    switch (n.type) {
      case 'splash': a = ['timeout']; break;
      case 'standby': a = ['power', 'timer', 'idle']; break;
      case 'blank': a = ['wake']; break;
      case 'menu': a = (n.items || []).map((i) => 'item:' + i.id); if (p.source) a.push('pick'); if (p.idle) a.push('idle'); break;
      case 'value': a = ['ok']; break;
      case 'setup': a = (p.rows || []).map((r) => 'item:' + r.id).concat(['item:fav', 'item:go', 'need_water']); break;
      case 'steps': a = ['item:add', 'item:edit', 'item:go']; break;
      case 'running': a = ['temp', 'time', 'pause', 'stop', 'done']; break;
      case 'confirm': a = ['yes', 'no']; break;
      default: a = [];
    }
    if (bar === 'home') a.push('settings', 'timer', 'lock', 'power');
    if (bar === 'sub') a.push('back');
    Object.keys(n.on || {}).forEach((k) => { if (a.indexOf(k) < 0) a.push(k); });
    return a;
  }
  ED.triggers = triggers;
  function trLabel(n, tr) {
    if (tr.indexOf('item:') === 0) {
      const id = tr.slice(5);
      const it = (n.items || []).find((i) => i.id === id);
      if (it) return '▸ ' + t(it.label);
      const rowN = { go: 'دکمه شروع', temp: 'کاشی دما', time: 'کاشی زمان', start: 'کاشی نحوه شروع', steam: 'کاشی بخار', weight: 'کاشی وزن', fav: '♡ مورد علاقه', add: '+ مرحله', edit: 'لمس یک مرحله' };
      return '▸ ' + (rowN[id] || id);
    }
    return TR_NAMES[tr] || tr;
  }

  /* ==================== graph ==================== */
  ED.init = function () {
    graph = A.$('#graph'); world = A.$('#graphWorld'); svgEl = A.$('#graphEdges'); nodesEl = A.$('#graphNodes'); insp = A.$('#inspector');
    const sel = A.$('#newType');
    sel.innerHTML = Object.entries(TYPES).map(([k, d]) => `<option value="${k}">${d.label}</option>`).join('');
    A.$('#btnAddNode').onclick = () => addNode(sel.value);
    A.$('#btnFit').onclick = fit;
    bindGraph();
    bindInspector();
    bindAssets();
    bindData();
  };

  function applyView() { world.style.transform = `translate(${ED.panX}px,${ED.panY}px) scale(${ED.zoom})`; }

  ED.renderGraph = function () {
    if (!nodesEl) return;
    const p = P();
    nodesEl.innerHTML = Object.entries(p.nodes).map(([id, n]) => nodeHTML(id, n)).join('');
    applyView();
    drawEdges();
    if (!ED.fitted && graph.clientWidth) { ED.fitted = true; fit(); }
  };
  function nodeHTML(id, n) {
    const d = TYPES[n.type] || { label: n.type, color: '#888' };
    const p = P();
    const ports = triggers(n).map((tr) => {
      const e = (n.on || {})[tr];
      const sp = e && e.to && SPECIAL[e.to] ? `<em class="sp">${SPECIAL[e.to]}</em>` : '';
      const act = e && e.action ? `<em class="act">⚡ ${esc((ACTIONS[e.action] || e.action).split(' (')[0])}</em>` : '';
      return `<div class="gp" data-tr="${esc(tr)}"><span>${esc(trLabel(n, tr))}</span>${act}${sp}<i class="port${e && e.to ? ' on' : ''}"></i></div>`;
    }).join('');
    const thumb = n.type === 'menu' && n.items && n.items[0] && n.items[0].icon ? n.items[0].icon : n.params && (n.params.image || n.params.headerImage || n.params.icon);
    return `<div class="gn${id === ED.sel ? ' sel' : ''}${id === E.cur ? ' live' : ''}" data-id="${esc(id)}" style="left:${n.x || 0}px;top:${n.y || 0}px;--c:${d.color}">
      <i class="gn-in"></i>
      <div class="gn-head">${thumb ? `<img src="${A.asset(thumb)}">` : ''}<div><b>${esc(t(n.title) || id)}</b><small>${esc(d.label)} · ${esc(id)}${p.start === id ? ' · ▶ شروع' : ''}</small></div></div>
      <div class="gn-ports">${ports}</div></div>`;
  }
  const portCenter = (el, wr) => {
    const r = el.getBoundingClientRect();
    return { x: (r.left + r.width / 2 - wr.left) / ED.zoom, y: (r.top + r.height / 2 - wr.top) / ED.zoom };
  };
  let tempPath = '', firedKey = '';
  function drawEdges() {
    const wr = world.getBoundingClientRect();
    let out = '';
    for (const [id, n] of Object.entries(P().nodes)) {
      for (const [tr, e] of Object.entries(n.on || {})) {
        if (!e || !e.to || e.to[0] === '@' || !P().nodes[e.to]) continue;
        const pe = nodesEl.querySelector(`.gn[data-id="${CSS.escape(id)}"] .gp[data-tr="${CSS.escape(tr)}"] .port`);
        const te = nodesEl.querySelector(`.gn[data-id="${CSS.escape(e.to)}"] .gn-in`);
        if (!pe || !te) continue;
        const a = portCenter(pe, wr), b = portCenter(te, wr);
        const dx = Math.max(70, Math.abs(b.x - a.x) * 0.45);
        const key = id + '|' + tr;
        out += `<path class="ge${key === firedKey ? ' fired' : ''}${id === ED.sel || e.to === ED.sel ? ' hl' : ''}" d="M${a.x} ${a.y} C${a.x - dx} ${a.y} ${b.x + dx} ${b.y} ${b.x} ${b.y}"/>`;
      }
    }
    svgEl.innerHTML = out + tempPath;
  }
  ED.drawEdges = drawEdges;

  A.onEdgeFired = function (from, tr) {
    firedKey = from + '|' + tr;
    if (document.body.classList.contains('tab-flow')) drawEdges();
    clearTimeout(ED._ft);
    ED._ft = setTimeout(() => { firedKey = ''; if (document.body.classList.contains('tab-flow')) drawEdges(); }, 900);
  };
  ED.markLive = function (id) {
    if (!nodesEl) return;
    A.$$('.gn.live', nodesEl).forEach((g) => g.classList.remove('live'));
    const g = nodesEl.querySelector(`.gn[data-id="${CSS.escape(id)}"]`);
    if (g) g.classList.add('live');
  };

  function fit() {
    const ns = Object.values(P().nodes);
    if (!ns.length) return;
    const minX = Math.min(...ns.map((n) => n.x || 0)), minY = Math.min(...ns.map((n) => n.y || 0));
    const maxX = Math.max(...ns.map((n) => (n.x || 0) + 260)), maxY = Math.max(...ns.map((n) => (n.y || 0) + 200));
    const W = graph.clientWidth, H = graph.clientHeight, pad = W < 600 ? 12 : 40; // margin in screen pixels
    ED.zoom = A.clamp(Math.min((W - 2 * pad) / (maxX - minX), (H - 2 * pad) / (maxY - minY)), 0.1, 1.2);
    ED.panX = W - pad - maxX * ED.zoom;
    ED.panY = pad - minY * ED.zoom;
    applyView();
    drawEdges();
  }
  ED.fit = fit;

  function bindGraph() {
    let mode = null, sx = 0, sy = 0, ox = 0, oy = 0, dragId = null, fromPort = null;
    /* zoom to z, keeping the graph point that was under (x0, y0) under (x, y) */
    const zoomAt = (z, x, y, x0 = x, y0 = y) => {
      z = A.clamp(z, 0.1, 2);
      ED.panX = x - ((x0 - ED.panX) * z) / ED.zoom;
      ED.panY = y - ((y0 - ED.panY) * z) / ED.zoom;
      ED.zoom = z;
      applyView();
      drawEdges();
    };
    /* two fingers: pinch to zoom, drag to pan */
    const fingers = new Map();
    let pinch = null;
    const pinchState = () => {
      const [a, b] = Array.from(fingers.values()), r = graph.getBoundingClientRect();
      return { d: Math.max(10, Math.hypot(a.x - b.x, a.y - b.y)), x: (a.x + b.x) / 2 - r.left, y: (a.y + b.y) / 2 - r.top };
    };
    const finishMove = () => {
      const n = P().nodes[dragId];
      if (mode === 'move' && n && ((n.x || 0) !== ox || (n.y || 0) !== oy)) A.commit();
    };
    const dropFinger = (e) => {
      fingers.delete(e.pointerId);
      if (mode !== 'pinch') return false;
      if (fingers.size < 2) { pinch = null; mode = null; }
      else pinch = pinchState();
      return true;
    };
    graph.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') {
        if (e.isPrimary) fingers.clear();
        fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (fingers.size > 1) {
          finishMove();
          if (tempPath) { tempPath = ''; drawEdges(); }
          mode = 'pinch';
          pinch = pinchState();
          graph.setPointerCapture(e.pointerId);
          return;
        }
      }
      const port = e.target.closest('.port');
      const head = e.target.closest('.gn-head');
      const gn = e.target.closest('.gn');
      sx = e.clientX; sy = e.clientY;
      if (port) {
        mode = 'link';
        fromPort = { id: gn.dataset.id, tr: port.closest('.gp').dataset.tr, el: port };
      } else if (gn) {
        select(gn.dataset.id);
        if (head || !e.target.closest('.gp')) {
          mode = 'move'; dragId = gn.dataset.id;
          ox = P().nodes[dragId].x || 0; oy = P().nodes[dragId].y || 0;
        } else mode = null;
      } else {
        mode = 'pan'; ox = ED.panX; oy = ED.panY;
      }
      if (mode) graph.setPointerCapture(e.pointerId);
    });
    graph.addEventListener('pointermove', (e) => {
      if (fingers.has(e.pointerId)) fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (!mode) return;
      if (mode === 'pinch') {
        if (!fingers.has(e.pointerId)) return;
        const now = pinchState();
        zoomAt((ED.zoom * now.d) / pinch.d, now.x, now.y, pinch.x, pinch.y);
        pinch = now;
        return;
      }
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (mode === 'pan') { ED.panX = ox + dx; ED.panY = oy + dy; applyView(); }
      else if (mode === 'move') {
        const n = P().nodes[dragId];
        n.x = Math.round(ox + dx / ED.zoom); n.y = Math.round(oy + dy / ED.zoom);
        const g = nodesEl.querySelector(`.gn[data-id="${CSS.escape(dragId)}"]`);
        g.style.left = n.x + 'px'; g.style.top = n.y + 'px';
        drawEdges();
      } else if (mode === 'link') {
        const wr = world.getBoundingClientRect();
        const a = portCenter(fromPort.el, wr);
        const b = { x: (e.clientX - wr.left) / ED.zoom, y: (e.clientY - wr.top) / ED.zoom };
        tempPath = `<path class="ge temp" d="M${a.x} ${a.y} C${a.x - 80} ${a.y} ${b.x + 80} ${b.y} ${b.x} ${b.y}"/>`;
        drawEdges();
      }
    });
    graph.addEventListener('pointercancel', (e) => {
      if (dropFinger(e)) return;
      finishMove();
      if (tempPath) { tempPath = ''; drawEdges(); }
      mode = null;
    });
    graph.addEventListener('pointerup', (e) => {
      if (dropFinger(e)) return;
      finishMove();
      if (mode === 'link') {
        tempPath = '';
        const target = document.elementFromPoint(e.clientX, e.clientY);
        const gn = target && target.closest('.gn');
        const n = P().nodes[fromPort.id];
        n.on = n.on || {};
        if (gn && gn.dataset.id !== undefined) n.on[fromPort.tr] = Object.assign({}, n.on[fromPort.tr], { to: gn.dataset.id });
        else if (Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) > 6) delete n.on[fromPort.tr];
        changed(fromPort.id);
      }
      mode = null;
    });
    graph.addEventListener('dblclick', (e) => {
      const gn = e.target.closest('.gn');
      if (gn) { E.jump(gn.dataset.id); }
    });
    graph.addEventListener('wheel', (e) => {
      e.preventDefault();
      const r = graph.getBoundingClientRect();
      zoomAt(ED.zoom * (e.deltaY < 0 ? 1.1 : 0.9), e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });
  }

  function select(id) {
    ED.sel = id;
    A.$$('.gn.sel', nodesEl).forEach((g) => g.classList.remove('sel'));
    const g = nodesEl.querySelector(`.gn[data-id="${CSS.escape(id)}"]`);
    if (g) g.classList.add('sel');
    drawEdges();
    renderInspector();
  }
  ED.select = select;

  /* Called after any edit: save, redraw, refresh the simulator. */
  function changed(id, opts) {
    A.commit();
    ED.renderGraph();
    if (!(opts && opts.keepInspector)) renderInspector();
    E.refresh();
  }

  function addNode(type) {
    const p = P();
    let i = 1;
    while (p.nodes[type + '_' + i]) i++;
    const id = type + '_' + i;
    const r = graph.getBoundingClientRect();
    const x = Math.round((r.width / 2 - ED.panX) / ED.zoom - 120), y = Math.round((r.height / 2 - ED.panY) / ED.zoom - 60);
    const base = { type, title: { fa: TYPES[type].label + ' جدید', en: 'New ' + type }, x, y, params: {}, on: {} };
    if (type === 'menu') { base.params.layout = 'list'; base.items = [{ id: 'a', label: { fa: 'گزینه ۱', en: 'Option 1' } }]; }
    if (type === 'splash') { base.params = { image: 'logo', duration: 2 }; base.on.timeout = { to: '@back' }; }
    if (type === 'value') { base.params = { field: 'temp' }; base.on = { ok: { to: '@back' } }; }
    if (type === 'setup') base.params.rows = [{ id: 'temp', field: 'temp' }, { id: 'time', field: 'time' }, { id: 'start', field: 'start' }];
    if (type === 'standby') base.on = { power: { to: '@home', action: 'power_on' } };
    if (type === 'confirm') { base.params = { text: { fa: 'مطمئن هستید؟', en: 'Are you sure?' }, icon: 'warn' }; base.on = { yes: { to: '@back' }, no: { to: '@back' } }; }
    p.nodes[id] = base;
    ED.sel = id;
    changed(id);
  }

  function renameNode(oldId, newId) {
    const p = P();
    newId = newId.trim().replace(/[^\w-]/g, '_');
    if (!newId || newId === oldId) return;
    if (p.nodes[newId] || newId[0] === '@') return A.notify('این شناسه قبلاً استفاده شده');
    p.nodes[newId] = p.nodes[oldId];
    delete p.nodes[oldId];
    Object.values(p.nodes).forEach((n) => Object.values(n.on || {}).forEach((e) => { if (e && e.to === oldId) e.to = newId; }));
    if (p.start === oldId) p.start = newId;
    E.history = E.history.map((h) => (h === oldId ? newId : h));
    if (E.cur === oldId) E.cur = newId;
    ED.sel = newId;
    changed(newId);
  }
  function deleteNode(id) {
    const p = P();
    if (!confirm('صفحه «' + id + '» حذف شود؟')) return;
    delete p.nodes[id];
    Object.values(p.nodes).forEach((n) => Object.keys(n.on || {}).forEach((k) => { if (n.on[k] && n.on[k].to === id) delete n.on[k]; }));
    if (p.start === id) p.start = Object.keys(p.nodes)[0];
    ED.sel = null;
    A.commit();
    E.load(p, !!p.nodes[E.cur]);
    ED.renderGraph();
    renderInspector();
  }

  /* ==================== inspector ==================== */
  function assetOptions(cur) {
    const keys = allAssetKeys();
    return `<option value="">— بدون تصویر —</option>` + keys.map((k) => `<option value="${esc(k)}"${k === cur ? ' selected' : ''}>${esc(k)}</option>`).join('') +
      (cur && keys.indexOf(cur) < 0 ? `<option selected>${esc(cur)}</option>` : '');
  }
  function labelInputs(key, val) {
    val = val && typeof val === 'object' ? val : { fa: val || '' };
    return `<div class="lab2"><input data-k="${key}.fa" value="${esc(val.fa || '')}" placeholder="فارسی"><input data-k="${key}.en" dir="ltr" value="${esc(val.en || '')}" placeholder="English"></div>`;
  }
  function renderInspector() {
    if (!insp) return;
    const id = ED.sel, n = id && P().nodes[id];
    if (!n) {
      insp.innerHTML = `<details class="insp-empty" data-sec="help"${ED.open.help !== false ? ' open' : ''}><summary>راهنمای ویرایشگر فلو</summary>
        <p>هر کارت یک «صفحه» روی نمایشگر لمسی بینگو است. هر ردیف کارت یک «لمس» یا «اتفاق» است (لمس یک گزینه، دکمه‌ی ‹ بازگشت، دکمه‌ی تأیید، پایان پخت…).</p>
        <p>لمس‌هایی که به جایی وصل نیستند کار پیش‌فرض خودشان را می‌کنند: ‹ = صفحه‌ی قبل، ⌂ = منوی اصلی، چراغ = روشن/خاموش، نشانگر پخت = صفحه‌ی پخت.</p>
        <ul><li>از دایره‌ی کنار هر ردیف بکشید و روی کارت مقصد رها کنید تا وصل شود.</li><li>برای قطع اتصال، از دایره بکشید و در فضای خالی رها کنید.</li>
        <li>روی کارت کلیک کنید تا تنظیماتش اینجا باز شود؛ دوبار کلیک = نمایش آن در شبیه‌ساز.</li><li>چرخ ماوس = بزرگ‌نمایی، کشیدن فضای خالی = جابه‌جایی.</li>
        <li>کارتی که در شبیه‌ساز باز است با حاشیه‌ی فیروزه‌ای مشخص می‌شود و مسیر طی‌شده چشمک می‌زند.</li><li>فلو از راست به چپ است: ورودی هر کارت سمت راست و خروجی‌هایش سمت چپ.</li></ul></details>`;
      return;
    }
    const d = TYPES[n.type] || { params: [] };
    const p = n.params || {};
    let h = `<div class="insp-head" style="--c:${d.color}"><b>${esc(t(n.title) || id)}</b><small>${esc(d.label || n.type)}</small></div>
      <div class="insp-btns"><button data-op="jump">▶ نمایش در شبیه‌ساز</button><button data-op="start"${P().start === id ? ' disabled' : ''}>شروع فلو از اینجا</button><button data-op="del" class="danger">حذف</button></div>
      <label>شناسه (انگلیسی)</label><input data-rename value="${esc(id)}" dir="ltr">
      <label>نام صفحه</label>${labelInputs('title', n.title)}`;
    const sec = (k, title) => `<details data-sec="${k}"${ED.open[k] ? ' open' : ''}><summary>${title}</summary>`;
    if (d.params.length) h += sec('params', 'تنظیمات صفحه');
    d.params.forEach(([k, ty, lab, opts]) => {
      h += `<label>${lab}</label>`;
      if (ty === 'label') h += labelInputs('params.' + k, p[k]);
      else if (ty === 'num') h += `<input type="number" step="any" data-k="params.${k}" data-num value="${p[k] != null ? esc(p[k]) : ''}" dir="ltr">`;
      else if (ty === 'text') h += `<input data-k="params.${k}" value="${esc(p[k] || '')}" dir="ltr">`;
      else if (ty === 'asset') h += `<div class="asset-pick"><img src="${A.asset(p[k])}"><select data-k="params.${k}">${assetOptions(p[k])}</select></div>`;
      else if (ty === 'select') h += `<select data-k="params.${k}">${opts.map(([v, l]) => `<option value="${v}"${(p[k] || '') === v ? ' selected' : ''}>${l}</option>`).join('')}</select>`;
    });
    if (d.params.length) h += '</details>';
    if (d.items) {
      h += sec('items', 'گزینه‌های منو') + `<div class="items"><button class="sm" data-op="addItem">+ گزینه</button>`;
      (n.items || []).forEach((it, i) => {
        h += `<div class="item-row" data-i="${i}">
          <div class="ir-top"><img src="${A.asset(it.icon)}"><input data-ik="id" value="${esc(it.id)}" dir="ltr" title="شناسه">
          <button class="sm" data-op="up">▲</button><button class="sm" data-op="down">▼</button><button class="sm danger" data-op="delItem">✕</button></div>
          <div class="lab2"><input data-ik="label.fa" value="${esc(typeof it.label === 'object' ? it.label.fa || '' : it.label || '')}" placeholder="عنوان فارسی"><input data-ik="label.en" dir="ltr" value="${esc(typeof it.label === 'object' ? it.label.en || '' : '')}" placeholder="English"></div>
          <div class="lab2"><select data-ik="icon">${assetOptions(it.icon)}</select><select data-ik="showIf"><option value="">همیشه نمایش</option><option value="cooking"${it.showIf === 'cooking' ? ' selected' : ''}>فقط حین پخت</option><option value="!cooking"${it.showIf === '!cooking' ? ' selected' : ''}>فقط وقتی پخت نیست</option></select></div>
        </div>`;
      });
      h += `</div></details>`;
    }
    h += sec('conns', 'اتصال‌ها: با کدام حرکت، به کجا، با چه عمل') + `<div class="trs">`;
    const targets = Object.keys(P().nodes);
    triggers(n).forEach((tr) => {
      const e = (n.on || {})[tr] || {};
      h += `<div class="tr-row" data-tr="${esc(tr)}"><div class="tr-name">${esc(trLabel(n, tr))}</div>
        <select data-tk="to"><option value="">— وصل نیست —</option>${Object.entries(SPECIAL).map(([k, l]) => `<option value="${k}"${e.to === k ? ' selected' : ''}>${l}</option>`).join('')}
          ${targets.map((x) => `<option value="${esc(x)}"${e.to === x ? ' selected' : ''}>${esc(t(P().nodes[x].title) || x)} (${esc(x)})</option>`).join('')}</select>
        <div class="lab2"><select data-tk="action">${Object.entries(ACTIONS).map(([k, l]) => `<option value="${k}"${(e.action || '') === k ? ' selected' : ''}>${l}</option>`).join('')}</select>
        <input data-tk="arg" value="${esc(e.arg || '')}" placeholder="arg" dir="ltr"></div></div>`;
    });
    h += `</div></details><details class="raw"><summary>JSON پیشرفته این صفحه</summary><textarea dir="ltr" spellcheck="false">${esc(JSON.stringify(n, null, 2))}</textarea><button data-op="applyJson">اعمال JSON</button></details>`;
    insp.innerHTML = h;
  }
  ED.renderInspector = renderInspector;

  function bindInspector() {
    const onEdit = (e, live) => {
      const id = ED.sel, n = id && P().nodes[id];
      if (!n) return;
      const el = e.target;
      if (el.dataset.k) {
        let v = el.value;
        if (el.dataset.num !== undefined) v = v === '' ? undefined : +v;
        if (v === undefined || v === '') {
          const ks = el.dataset.k.split('.');
          const last = ks.pop();
          const obj = A.getPath(n, ks.join('.'));
          if (obj && typeof obj === 'object' && !/\.(fa|en)$/.test(el.dataset.k)) delete obj[last];
          else A.setPath(n, el.dataset.k, v || '');
        } else A.setPath(n, el.dataset.k, v);
      } else if (el.dataset.ik) {
        const i = +el.closest('.item-row').dataset.i;
        const it = n.items[i];
        if (el.dataset.ik === 'id') {
          const old = it.id, nv = el.value.trim().replace(/[^\w-]/g, '_');
          if (!nv || n.items.some((x, j) => j !== i && x.id === nv)) return;
          it.id = nv;
          if (n.on && n.on['item:' + old]) { n.on['item:' + nv] = n.on['item:' + old]; delete n.on['item:' + old]; }
        } else {
          if (el.dataset.ik.indexOf('label.') === 0 && typeof it.label !== 'object') it.label = { fa: it.label || '' };
          A.setPath(it, el.dataset.ik, el.value);
          if (!el.value && (el.dataset.ik === 'showIf' || el.dataset.ik === 'icon')) delete it[el.dataset.ik];
        }
      } else if (el.dataset.tk) {
        const tr = el.closest('.tr-row').dataset.tr;
        n.on = n.on || {};
        const edge = (n.on[tr] = n.on[tr] || {});
        edge[el.dataset.tk] = el.value;
        if (!edge[el.dataset.tk]) delete edge[el.dataset.tk];
        if (!edge.to && !edge.action) delete n.on[tr];
      } else return;
      A.commit();
      if (live) { // typing: keep focus in the field
        ED.renderGraph();
        E.refresh();
      } else changed(id);
    };
    insp.addEventListener('input', (e) => { if (e.target.matches('input:not([data-rename])')) onEdit(e, true); });
    insp.addEventListener('change', (e) => {
      if (e.target.matches('[data-rename]')) return renameNode(ED.sel, e.target.value);
      if (e.target.matches('select')) onEdit(e, false);
      else if (e.target.matches('input')) renderInspector();
    });
    insp.addEventListener('toggle', (e) => { const k = e.target.dataset && e.target.dataset.sec; if (k) ED.open[k] = e.target.open; }, true);
    insp.addEventListener('click', (e) => {
      const b = e.target.closest('[data-op]');
      if (!b) return;
      const id = ED.sel, n = P().nodes[id];
      const op = b.dataset.op;
      if (op === 'jump') E.jump(id);
      else if (op === 'start') { P().start = id; changed(id); }
      else if (op === 'del') deleteNode(id);
      else if (op === 'addItem') {
        n.items = n.items || [];
        let k = n.items.length + 1;
        while (n.items.some((x) => x.id === 'opt' + k)) k++;
        n.items.push({ id: 'opt' + k, label: { fa: 'گزینه ' + A.num(k), en: 'Option ' + k } });
        changed(id);
      } else if (op === 'applyJson') {
        try {
          const nn = JSON.parse(insp.querySelector('.raw textarea').value);
          nn.x = n.x; nn.y = n.y;
          P().nodes[id] = nn;
          changed(id);
        } catch (err) { A.notify('JSON نامعتبر است: ' + err.message); }
      } else {
        const row = b.closest('.item-row');
        if (!row) return;
        const i = +row.dataset.i;
        if (op === 'delItem') { const it = n.items.splice(i, 1)[0]; if (n.on) delete n.on['item:' + it.id]; }
        if (op === 'up' && i > 0) n.items.splice(i - 1, 0, n.items.splice(i, 1)[0]);
        if (op === 'down' && i < n.items.length - 1) n.items.splice(i + 1, 0, n.items.splice(i, 1)[0]);
        changed(id);
      }
    });
  }

  /* ==================== images tab ==================== */
  function allAssetKeys() {
    const p = P();
    const set = new Set(Object.keys(A.demoAssets));
    Object.keys(p.assets || {}).forEach((k) => set.add(k));
    p.modes.forEach((m) => set.add('mode_' + m.id));
    p.programs.forEach((x) => x.image && set.add(x.image));
    Object.keys(A.pictures).forEach((k) => set.add(k));
    Object.keys(A.alias).forEach((k) => set.add(k));
    Object.values(p.nodes).forEach((n) => n.params && ['image', 'headerImage', 'background', 'icon'].forEach((f) => n.params[f] && set.add(n.params[f])));
    Object.values(p.nodes).forEach((n) => (n.items || []).forEach((it) => it.icon && set.add(it.icon)));
    return Array.from(set).sort();
  }
  ED.allAssetKeys = allAssetKeys;
  const GROUPS = [['logo|chef|warn', 'عمومی'], ['home_(recipe|airfryer|steam|defrost|multistep|favorite|manual|bg)$', 'منوی اصلی بینگو (عکس ۴:۳)'], ['mode_', 'حالت‌های پخت'], ['rec_', 'دستورهای پخت'], ['af_', 'هواپز'], ['st_', 'بخارپز'], ['df_', 'یخ‌زدایی'], ['ic_', 'دکمه‌ها و پخت'], ['set_', 'تنظیمات'], ['pr_|home_', 'تصاویر روتاری (ذخیره)'], ['ui_|favicon', 'آیکن‌های ریز']];
  ED.renderAssets = function () {
    const pane = A.$('#assetsPane');
    const keys = allAssetKeys();
    const used = new Set();
    let h = `<div class="pane-head"><div><h2>تصاویر</h2><p><b>ساده‌ترین راه (روی کامپیوتر خودتان):</b> عکس را با همان نامی که زیر هر کارت نوشته شده (مثل <code>af_fries.png</code>) در پوشه‌ی <code>image-kit/new</code> بگذارید و صفحه را تازه کنید. پرامت ساخت عکس‌های جدید در <code>image-kit/PROMPTS.md</code> است. کارت‌هایی که «موقت» نوشته‌اند فعلاً عکس روتاری را نشان می‌دهند.<br>
      هر تصویر دمو را می‌توانید مستقیم هم عوض کنید: روی کارت کلیک کنید یا فایل را روی آن بکشید و رها کنید. تصویر مربع و با پس‌زمینه‌ی شفاف بهترین نتیجه را می‌دهد (مثلاً ۴۰۰×۴۰۰).
      اگر فایل‌ها را داخل پوشه‌ی <code>assets</code> کنار برنامه بگذارید، می‌توانید به‌جای بارگذاری فقط مسیرش را بنویسید (مثل <code>assets/pizza.png</code>) تا حجم پروژه کم بماند.</p></div>
      <button data-op="addAsset">+ تصویر جدید</button></div>`;
    GROUPS.concat([['', 'سایر']]).forEach(([pre, title]) => {
      const ks = keys.filter((k) => !used.has(k) && (pre === '' || new RegExp('^(' + pre + ')').test(k)));
      if (!ks.length) return;
      ks.forEach((k) => used.add(k));
      h += `<h3>${title}</h3><div class="asset-grid">${ks.map(card).join('')}</div>`;
    });
    pane.innerHTML = h;
  };
  function card(k) {
    const v = (P().assets || {})[k];
    const state = !v ? (A.dropIns[k] ? 'پوشه‌ی image-kit/new' : A.pictures[k] ? 'عکس نهایی' : A.alias[k] ? 'موقت: عکس ' + A.alias[k] : 'دمو') : v.indexOf('data:') === 0 ? 'تصویر شما' : 'مسیر: ' + v;
    return `<div class="ac${v || A.dropIns[k] || A.pictures[k] ? ' custom' : ''}" data-key="${esc(k)}"><label class="ac-prev${/^home_(recipe|airfryer|steam|defrost|multistep|favorite|manual|bg)$/.test(k) ? ' wide' : ''}"><img src="${A.asset(k)}"><input type="file" accept="image/*" hidden></label>
      <div class="ac-key" dir="ltr">${esc(k)}</div><div class="ac-state">${esc(state)}</div>
      <div class="ac-btns"><button class="sm" data-op="path">مسیر فایل</button>${v ? '<button class="sm" data-op="reset">بازگشت به دمو</button>' : ''}</div></div>`;
  }
  function setAssetFromFile(key, file) {
    if (!file || !/^image\//.test(file.type)) return A.notify('فقط فایل تصویری (PNG/JPG/SVG/WebP)');
    const r = new FileReader();
    r.onload = () => {
      P().assets[key] = r.result;
      A.commit();
      ED.renderAssets();
      E.refresh();
      A.notify('تصویر «' + key + '» عوض شد');
    };
    r.readAsDataURL(file);
  }
  function bindAssets() {
    const pane = A.$('#assetsPane');
    pane.addEventListener('change', (e) => {
      if (e.target.type === 'file') setAssetFromFile(e.target.closest('.ac').dataset.key, e.target.files[0]);
    });
    pane.addEventListener('click', (e) => {
      const b = e.target.closest('[data-op]');
      if (!b) return;
      const ac = b.closest('.ac'), key = ac && ac.dataset.key;
      if (b.dataset.op === 'reset') { delete P().assets[key]; }
      else if (b.dataset.op === 'path') {
        const v = prompt('مسیر فایل نسبت به پوشه‌ی برنامه (مثلاً assets/' + key + '.png):', (P().assets[key] || '').indexOf('data:') === 0 ? '' : P().assets[key] || 'assets/' + key + '.png');
        if (v == null) return;
        if (v.trim()) P().assets[key] = v.trim(); else delete P().assets[key];
      } else if (b.dataset.op === 'addAsset') {
        const k = prompt('نام تصویر جدید (انگلیسی، مثلاً rec_kebab):');
        if (!k) return;
        P().assets[k.trim().replace(/[^\w-]/g, '_')] = A.demoAssets.logo;
      }
      A.commit();
      ED.renderAssets();
      E.refresh();
    });
    pane.addEventListener('dragover', (e) => { const ac = e.target.closest('.ac'); if (ac) { e.preventDefault(); ac.classList.add('drop'); } });
    pane.addEventListener('dragleave', (e) => { const ac = e.target.closest('.ac'); if (ac) ac.classList.remove('drop'); });
    pane.addEventListener('drop', (e) => {
      const ac = e.target.closest('.ac');
      if (!ac) return;
      e.preventDefault();
      ac.classList.remove('drop');
      setAssetFromFile(ac.dataset.key, e.dataTransfer.files[0]);
    });
  }

  /* ==================== modes & programs tab ==================== */
  ED.renderData = function () {
    const p = P();
    const pane = A.$('#dataPane');
    const modeOpts = (cur) => p.modes.map((m) => `<option value="${m.id}"${m.id === cur ? ' selected' : ''}>${esc(t(m.name))}</option>`).join('');
    let h = `<div class="pane-head"><div><h2>حالت‌های پخت</h2><p>هر حالت مشخص می‌کند کدام المنت‌ها، فن و بخارساز روشن شوند (همان رله‌های بورد). حالت‌هایی که «بخارساز» دارند از مخزن آب استفاده می‌کنند و کاشی «شدت بخار» نشان می‌دهند. آیکن حالت به‌طور خودکار از همین انتخاب‌ها ساخته می‌شود، مگر اینکه در «تصاویر» عکس خودتان را بگذارید.</p></div>
      <button data-op="addMode">+ حالت جدید</button></div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th></th><th>شناسه</th><th>نام فارسی</th><th>English</th><th>توضیح کوتاه</th><th>المنت‌ها / فن</th><th>حرارت</th><th>دمای پیش‌فرض</th><th>حداقل</th><th>حداکثر</th><th></th></tr></thead><tbody>`;
    p.modes.forEach((m, i) => {
      h += `<tr data-mode="${i}"><td><img src="${A.asset('mode_' + m.id)}"></td><td dir="ltr">${esc(m.id)}</td>
        <td><input data-mk="name.fa" value="${esc(m.name.fa || '')}"></td><td><input dir="ltr" data-mk="name.en" value="${esc(m.name.en || '')}"></td>
        <td><input data-mk="desc.fa" value="${esc((m.desc && m.desc.fa) || '')}"></td>
        <td class="relays-cell">${RELAYS.map(([k, l]) => `<label class="chip"><input type="checkbox" data-relay="${k}"${(m.relays || []).indexOf(k) >= 0 ? ' checked' : ''}>${l}</label>`).join('')}</td>
        <td><input type="checkbox" data-mk="heat" data-bool${m.heat !== false ? ' checked' : ''}></td>
        <td><input type="number" data-mk="temp" data-num value="${m.temp}"></td><td><input type="number" data-mk="min" data-num value="${m.min}"></td><td><input type="number" data-mk="max" data-num value="${m.max}"></td>
        <td><button class="sm danger" data-op="delMode">✕</button></td></tr>`;
    });
    h += `</tbody></table></div>
      <div class="pane-head"><div><h2>برنامه‌های آماده</h2><p>هر گروه در منوی خودش نشان داده می‌شود: دستور پخت، هواپز، بخارپز، یخ‌زدایی (و سرویس برای رسوب‌زدایی). زمان به دقیقه؛ صفر یعنی بدون تایمر. اگر «دقیقه برای هر کیلو» پر شود، کاشی «وزن» نمایش داده می‌شود و زمان از روی وزن حساب می‌شود.</p></div><button data-op="addProg">+ برنامه جدید</button></div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th></th><th>شناسه</th><th>گروه</th><th>دسته (دستور پخت)</th><th>نام فارسی</th><th>English</th><th>توضیح (صفحه‌ی تنظیم پخت)</th><th>حالت پخت</th><th>دما</th><th>زمان (دقیقه)</th><th>دقیقه برای هر کیلو</th><th>تصویر</th><th>پیش‌گرم</th><th></th></tr></thead><tbody>`;
    p.programs.forEach((x, i) => {
      h += `<tr data-prog="${i}"><td><img src="${A.asset(x.image || 'mode_' + x.mode)}"></td><td dir="ltr">${esc(x.id)}</td>
        <td><select data-pk="group">${PGROUPS.map(([k, l]) => `<option value="${k}"${x.group === k ? ' selected' : ''}>${l}</option>`).join('')}</select></td>
        <td><select data-pk="cat"${x.group === 'recipe' ? '' : ' disabled'}><option value="">—</option>${recipeCats().map((c) => `<option value="${esc(c.id)}"${x.cat === c.id ? ' selected' : ''}>${esc(t(c.label))}</option>`).join('')}</select></td>
        <td><input data-pk="name.fa" value="${esc(x.name.fa || '')}"></td><td><input dir="ltr" data-pk="name.en" value="${esc(x.name.en || '')}"></td>
        <td><input class="wide" data-pk="desc.fa" value="${esc((x.desc && x.desc.fa) || '')}"></td>
        <td><select data-pk="mode">${modeOpts(x.mode)}</select></td>
        <td><input type="number" data-pk="temp" data-num value="${x.temp != null ? x.temp : ''}"></td><td><input type="number" data-pk="time" data-num value="${x.time}"></td>
        <td><input type="number" data-pk="perKg" data-num value="${x.perKg || ''}" placeholder="—"></td>
        <td><select data-pk="image">${assetOptions(x.image)}</select></td>
        <td><input type="checkbox" data-pk="preheat" data-bool${x.preheat !== false ? ' checked' : ''}></td>
        <td><button class="sm danger" data-op="delProg">✕</button></td></tr>`;
    });
    h += `</tbody></table></div>`;
    pane.innerHTML = h;
  };
  /* Filter chips of the recipe grid (params.categories of the screen that lists programs:recipe). */
  const recipeCats = () => { const n = Object.values(P().nodes).find((x) => x.params && x.params.source === 'programs:recipe'); return (n && n.params.categories) || []; };
  const PGROUPS = [['recipe', 'دستور پخت'], ['airfryer', 'هواپز'], ['steam', 'بخارپز'], ['defrost', 'یخ‌زدایی'], ['service', 'سرویس']];
  function bindData() {
    const pane = A.$('#dataPane');
    pane.addEventListener('change', (e) => {
      const el = e.target, p = P();
      const mr = el.closest('[data-mode]'), pr = el.closest('[data-prog]');
      const obj = mr ? p.modes[+mr.dataset.mode] : pr ? p.programs[+pr.dataset.prog] : null;
      if (!obj) return;
      if (el.dataset.relay) {
        const set = new Set(obj.relays || []);
        el.checked ? set.add(el.dataset.relay) : set.delete(el.dataset.relay);
        obj.relays = RELAYS.map((r) => r[0]).filter((k) => set.has(k));
        if (mr) obj.steam = set.has('steam') || undefined;
      } else {
        const k = el.dataset.mk || el.dataset.pk;
        let v = el.value;
        if (el.dataset.num !== undefined) v = +v || 0;
        if (el.dataset.bool !== undefined) v = el.checked;
        if (/^(name|desc)\./.test(k) && typeof A.getPath(obj, k.split('.')[0]) !== 'object') obj[k.split('.')[0]] = {};
        A.setPath(obj, k, v);
      }
      A.commit();
      ED.renderData();
      E.refresh();
    });
    pane.addEventListener('click', (e) => {
      const b = e.target.closest('[data-op]');
      if (!b) return;
      const p = P();
      const op = b.dataset.op;
      if (op === 'addMode' || op === 'addProg') {
        const id = (prompt('شناسه انگلیسی (مثلاً ' + (op === 'addMode' ? 'eco' : 'kebab') + '):') || '').trim().replace(/[^\w-]/g, '_');
        if (!id) return;
        if (op === 'addMode') p.modes.push({ id, name: { fa: id, en: id }, desc: { fa: '' }, relays: ['top', 'bottom'], temp: 180, min: 30, max: 250 });
        else p.programs.push({ id, group: 'recipe', name: { fa: id, en: id }, mode: p.modes[0].id, temp: 180, time: 30, image: '' });
      } else if (op === 'delMode') {
        if (p.modes.length < 2) return;
        p.modes.splice(+b.closest('[data-mode]').dataset.mode, 1);
      } else if (op === 'delProg') p.programs.splice(+b.closest('[data-prog]').dataset.prog, 1);
      A.commit();
      ED.renderData();
      E.refresh();
    });
  }
})();
