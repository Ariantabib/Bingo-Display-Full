/* Flow engine: navigation between screens, actions (oven functions), and a small oven model
   (temperature, relays, steam tank, door, timers) so the touch UI behaves like the real oven. */
(function () {
  const A = (window.App = window.App || {});
  const E = (A.engine = { history: [], cur: null, view: null, mem: {}, enterAt: 0, idleFired: false });
  const SETTINGS0 = { lang: 'fa', unit: 'c', volume: 'medium', bright: 90, clockOffset: 0, hfmt: '24', face: 0 };
  const ctx = (E.ctx = Object.assign({}, SETTINGS0, {
    lamp: false, power: false, locked: false, door: false, water: 80,
    sel: null, cook: null, multi: { steps: [], editing: -1 }, ktSet: 10, ktimer: null,
    ovenTemp: 24, speed: 10, lastInput: 0,
  }));
  let P = null;
  const AMB = 24;

  E.load = function (project, keepNav) {
    P = A.upgrade(project);
    A.project = P;
    if (A.device) A.device.skin();
    if (keepNav && E.cur && P.nodes[E.cur]) {
      E.history = E.history.filter((id) => P.nodes[id]);
      if (!E.history.length) E.history = [E.cur];
      E.refresh();
    } else {
      E.history = [];
      ctx.cook = null; ctx.sel = null; ctx.lamp = false; ctx.power = false; ctx.locked = false;
      ctx.multi = { steps: [], editing: -1 };
      E.go(P.start && P.nodes[P.start] ? P.start : Object.keys(P.nodes)[0], { reset: true });
    }
  };

  E.mode = (id) => P.modes.find((m) => m.id === id) || P.modes[0];
  E.program = (id) => P.programs.find((p) => p.id === id);
  E.runNodeId = () => Object.keys(P.nodes).find((k) => P.nodes[k].type === 'running');

  /* ---------- navigation ---------- */
  E.go = function (to, opt) {
    opt = opt || {};
    if (!to || to === '@stay') return E.refresh();
    if (to === '@back') {
      if (E.history.length > 1) {
        E.history.pop();
        return show(E.history[E.history.length - 1], 'back');
      }
      return E.refresh();
    }
    if (to === '@home') to = P.nodes.home ? 'home' : P.start;
    if (!P.nodes[to]) return E.toast('⚠ ' + to + ' ?');
    const idx = E.history.lastIndexOf(to);
    let dir = 'fwd';
    if (opt.reset) E.history = [to];
    else if (idx >= 0) { E.history = E.history.slice(0, idx + 1); dir = 'back'; }
    else E.history.push(to);
    show(to, dir);
  };
  E.jump = function (id) { // editor: open any screen directly
    E.ensureSel();
    if (!E.history.includes(id)) E.history.push(id);
    else E.history = E.history.slice(0, E.history.indexOf(id) + 1);
    show(id, 'fwd');
  };
  function show(id, dir) {
    E.cur = id;
    E.enterAt = performance.now();
    E.idleFired = false;
    A.screens.mount(P.nodes[id], dir);
    if (A.onNodeChange) A.onNodeChange(id);
  }
  E.refresh = function () {
    if (A.device) A.device.skin();
    if (E.cur && P.nodes[E.cur]) A.screens.mount(P.nodes[E.cur], 'none');
  };

  /* Touches every screen understands, unless the screen connects them somewhere else in the flow. */
  E.GLOBAL = {
    back: () => ({ to: '@back' }),
    home: () => ({ to: '@home' }),
    lamp: () => ({ to: '@stay', action: 'lamp_toggle' }),
    lock: () => ({ to: '@stay', action: 'lock' }),
    resume: () => ({ to: E.runNodeId() }),
  };
  E.edge = function (nodeId, name) {
    const node = P.nodes[nodeId];
    const e = node && node.on && node.on[name];
    if (e) return e;
    return E.GLOBAL[name] ? E.GLOBAL[name]() : null;
  };

  /* Follow the edge for a trigger on the current screen. An action may answer with the name of another
     trigger (for example "need_water"): then that edge is followed instead. */
  E.trigger = function (name, payload, depth) {
    const from = E.cur;
    const e = E.edge(from, name);
    if (!e) return false;
    if (e.action) {
      const ok = E.run(e.action, e.arg, payload);
      if (typeof ok === 'string' && (depth || 0) < 3) { if (!E.trigger(ok, payload, (depth || 0) + 1)) E.refresh(); return true; }
      if (ok === false) { E.refresh(); return true; }
    }
    if (A.onEdgeFired) A.onEdgeFired(from, name);
    E.go(e.to);
    return true;
  };

  /* ---------- actions (oven functions) ---------- */
  const cooking = () => !!(ctx.cook && ctx.cook.active);
  E.cooking = cooking;
  E.actions = {
    power_on() { ctx.power = true; },
    power_off() {
      if (cooking()) { E.toast(A.s('stopFirst')); return false; }
      ctx.power = false; ctx.lamp = false; ctx.cook = null;
    },
    lamp_toggle() { ctx.lamp = !ctx.lamp; A.sound.select(); },
    lock() { ctx.locked = true; E.toast(A.s('locked')); },
    select_mode(arg, p) { ctx.sel = selFromMode(E.mode((p && p.id) || arg)); },
    select_program(arg, p) {
      const pr = E.program((p && p.id) || arg);
      if (!pr) { E.toast('⚠ ' + arg); return false; }
      ctx.sel = selFromProgram(pr);
    },
    select_saved(arg, p) {
      const sv = (P.saved || []).find((x) => x.id === ((p && p.id) || arg));
      if (!sv) return false;
      if (sv.steps) { ctx.multi = { steps: A.clone(sv.steps), editing: -1, name: sv.name }; return 'pick_multi'; }
      ctx.sel = Object.assign(selFromProgram(sv), { kind: 'saved', src: sv.src || sv.id });
    },
    start_program(arg) {
      const pr = E.program(arg);
      if (!pr) { E.toast('⚠ ' + arg); return false; }
      ctx.sel = selFromProgram(pr);
      return E.actions.start_cooking();
    },
    start_cooking() {
      const s = E.ensureSel();
      if (E.mode(s.mode).steam && ctx.water < 15) return 'need_water';
      startCook();
    },
    fill_water() {
      ctx.water = 100;
      const c = ctx.cook;
      if (c && c.pausedBy === 'water') { c.paused = false; c.pausedBy = null; }
      E.toast(A.s('waterFull'));
    },
    pause_toggle() {
      const c = ctx.cook;
      if (!c || !c.active) return false;
      c.paused = !c.paused; c.pausedBy = c.paused ? 'user' : null;
      E.toast(A.s(c.paused ? 'paused' : 'resume'));
    },
    stop_cooking() { ctx.cook = null; E.toast(A.s('stopped')); },
    end_cooking() { ctx.cook = null; },
    add_time(arg) {
      const c = ctx.cook;
      if (!c) return false;
      c.total = c.elapsed + (parseFloat(arg) || 5) * 60;
      c.phase = 'cook'; c.active = true; c.paused = false;
      ctx.sel.time = Math.round(c.total / 60);
    },
    /* ♡: adds the current selection to the favourites, or removes it when it is already there. */
    save_program() {
      const c = ctx.cook;
      if (!(c && c.steps)) {
        const i = E.favIndex();
        if (i >= 0) { P.saved.splice(i, 1); if (A.commit) A.commit(); E.toast(A.s('favDel')); return; }
      }
      const max = +P.settings.favMax || 12;
      if (P.saved.length >= max) { E.toast(A.s('favFull')); return false; }
      let item;
      if (c && c.steps) item = { id: 's' + Date.now(), group: 'saved', name: { fa: 'چند مرحله‌ای · ' + A.num(c.steps.length), en: 'Multi-step · ' + c.steps.length + c.steps.length }, mode: c.steps[0].mode, image: 'ic_steps', steps: A.clone(c.steps), temp: c.steps[0].temp, time: c.steps.reduce((a, x) => a + (+x.time || 0), 0) };
      else {
        if (!ctx.sel) return false;
        const s = ctx.sel;
        item = { id: 's' + Date.now(), group: 'saved', src: s.src, name: s.name, desc: s.desc, mode: s.mode, temp: s.temp, time: s.time, image: s.image, preheat: s.start === 'preheat', steam: s.steam, weight: s.weight, perKg: s.perKg };
      }
      P.saved.push(item);
      if (A.commit) A.commit();
      E.toast(A.s('favAdd'));
    },
    set(arg) {
      const i = String(arg || '').indexOf('=');
      if (i < 0) return;
      const k = arg.slice(0, i).trim(), v = arg.slice(i + 1).trim();
      if (k.indexOf('sel.') === 0) E.ensureSel();
      A.setPath(ctx, k, isNaN(+v) || v === '' ? v : +v);
    },
    apply_clock() {
      const c = ctx._clock;
      if (!c) return;
      const n = A.now();
      const target = new Date(n.getFullYear(), n.getMonth(), n.getDate(), c.h, c.m, 0);
      ctx.clockOffset = target.getTime() - Date.now();
    },
    apply_date() {
      const d = ctx._date;
      if (!d) return;
      const g = d.cal === 'j' ? A.j2g(d.y, d.m, d.d) : [d.y, d.m, d.d];
      const n = A.now();
      const target = new Date(g[0], g[1] - 1, g[2], n.getHours(), n.getMinutes(), n.getSeconds());
      ctx.clockOffset = target.getTime() - Date.now();
    },
    /* multi-step cooking */
    new_step() {
      if (ctx.multi.steps.length >= (+P.settings.maxSteps || 3)) { E.toast(A.s('maxSteps')); return false; }
      ctx.multi.editing = -1;
    },
    edit_step(arg, p) {
      const i = p && p.index != null ? +p.index : +arg;
      const st = ctx.multi.steps[i];
      if (!st) return false;
      ctx.multi.editing = i;
      ctx.sel = Object.assign(selFromMode(E.mode(st.mode)), A.clone(st), { kind: 'step' });
    },
    commit_step() {
      const s = E.ensureSel();
      if (!s.time) { E.toast(A.s('stepTime')); return false; }
      const st = { mode: s.mode, name: E.mode(s.mode).name, image: 'mode_' + s.mode, temp: s.temp, time: s.time };
      if (ctx.multi.editing >= 0 && ctx.multi.steps[ctx.multi.editing]) ctx.multi.steps[ctx.multi.editing] = st;
      else ctx.multi.steps.push(st);
      ctx.multi.editing = -1;
    },
    start_multi() {
      const st = ctx.multi.steps;
      if (!st.length) { E.toast(A.s('noSteps')); return false; }
      if (st.some((x) => E.mode(x.mode).steam) && ctx.water < 15) return 'need_water';
      ctx.sel = Object.assign(selFromMode(E.mode(st[0].mode)), A.clone(st[0]), { kind: 'multi' });
      startCook(A.clone(st));
    },
    /* kitchen timer: runs even when the oven is off */
    start_ktimer() { ctx.ktimer = { total: ctx.ktSet * 60, left: ctx.ktSet * 60 }; E.toast(A.s('timerSet')); },
    stop_ktimer() { ctx.ktimer = null; },
    factory_reset() {
      Object.assign(ctx, SETTINGS0);
      P.saved.length = 0;
      if (A.commit) A.commit();
      E.toast(A.s('reset'));
    },
  };
  E.run = function (name, arg, payload) {
    const f = E.actions[name];
    if (!f) { E.toast('⚠ action: ' + name); return; }
    return f(arg, payload);
  };

  /* ---------- selection (what will be cooked) ---------- */
  function selFromMode(m) {
    return {
      kind: 'mode', src: 'm:' + m.id, name: m.name, desc: m.desc, image: 'mode_' + m.id, mode: m.id, temp: m.temp, time: m.time || 0,
      start: m.heat === false || m.preheat === false ? 'now' : 'preheat', delay: 60, steam: m.steam ? 'medium' : null,
    };
  }
  function selFromProgram(p) {
    const m = E.mode(p.mode);
    const s = {
      kind: 'program', src: 'p:' + p.id, name: p.name, desc: p.desc || m.desc, image: p.image || 'mode_' + m.id, mode: m.id,
      temp: p.temp != null && p.temp !== '' ? +p.temp : m.temp, time: +p.time || 0,
      start: p.preheat === false || m.heat === false || m.preheat === false ? 'now' : 'preheat', delay: 60,
      steam: m.steam ? p.steam || 'medium' : null,
    };
    if (p.perKg) { s.perKg = +p.perKg; s.weight = +p.weight || 0.5; s.time = Math.max(1, Math.round(s.weight * s.perKg)); }
    return s;
  }
  /* Index of the current selection in the favourites (-1 = not a favourite). */
  E.favIndex = function () {
    const s = ctx.sel;
    if (!s || !s.src) return -1;
    return (P.saved || []).findIndex((x) => (x.src || x.id) === s.src);
  };
  E.ensureSel = function () { if (!ctx.sel) ctx.sel = selFromMode(P.modes[0]); return ctx.sel; };

  /* Value fields edited by «value» screens. chips = one-touch presets. */
  E.fields = {
    temp: {
      label: 'temp', unit: () => A.unit(), step: 5, heat: true,
      get: () => ctx.sel.temp, set: (v) => (ctx.sel.temp = v),
      min: () => E.mode(ctx.sel.mode).min || 30, max: () => E.mode(ctx.sel.mode).max || 250,
      fmt: (v) => A.num(A.cToU(v)), disabled: () => E.mode(ctx.sel.mode).heat === false,
      chips: () => [40, 100, 150, 160, 180, 200, 220, 250].filter((x) => x >= E.fields.temp.min() && x <= E.fields.temp.max()).slice(-5),
    },
    time: {
      label: 'time', step: 1, big: 5,
      get: () => ctx.sel.time, set: (v) => { ctx.sel.time = v; syncCookTime(); },
      min: () => (ctx.sel.kind === 'step' || (ctx.cook && ctx.cook.steps) ? 1 : 0), max: () => 300,
      fmt: (v) => (v ? A.hm(v) : '∞'),
      sub: (v) => {
        if (!v) return A.s('noTimer');
        const done = ctx.cook && ctx.cook.active ? ctx.cook.elapsed / 60 : 0;
        return A.s('endsAt') + ' ' + A.clockText(A.inMinutes(Math.max(0, v - done)));
      },
      chips: () => [10, 20, 30, 45, 60, 90],
    },
    delay: {
      label: 'delay', step: 5, big: 30,
      get: () => ctx.sel.delay, set: (v) => (ctx.sel.delay = v),
      min: () => 10, max: () => 720, fmt: (v) => A.hm(v),
      sub: (v) => A.s('startsAt') + ' ' + A.clockText(A.inMinutes(v)),
      chips: () => [30, 60, 120, 180, 240],
    },
    weight: {
      label: 'weight', unit: () => (A.lang() === 'fa' ? 'کیلو' : 'kg'), step: 0.1, big: 0.5,
      get: () => ctx.sel.weight || 0.5, set: (v) => { ctx.sel.weight = Math.round(v * 10) / 10; if (ctx.sel.perKg) ctx.sel.time = Math.max(1, Math.round(ctx.sel.weight * ctx.sel.perKg)); },
      min: () => 0.1, max: () => 4, fmt: (v) => A.num((+v).toFixed(1)),
      sub: () => A.s('perKg') + ': ' + A.durText(ctx.sel.time),
      chips: () => [0.25, 0.5, 1, 1.5, 2],
    },
    bright: {
      label: 'brightness', unit: () => '%', step: 5, big: 20,
      get: () => ctx.bright, set: (v) => (ctx.bright = v),
      min: () => 10, max: () => 100, fmt: (v) => A.num(v),
      chips: () => [30, 50, 70, 90, 100],
    },
    ktimer: {
      label: 'kTimer', step: 1, big: 5,
      get: () => ctx.ktSet, set: (v) => (ctx.ktSet = v),
      min: () => 1, max: () => 180, fmt: (v) => A.hm(v),
      sub: (v) => A.s('endsAt') + ' ' + A.clockText(A.inMinutes(v)),
      chips: () => [3, 5, 10, 15, 30, 60],
    },
  };
  function syncCookTime() {
    const c = ctx.cook;
    if (!c || !c.active) return;
    c.total = ctx.sel.time * 60;
    if (c.total && c.total <= c.elapsed) c.total = c.elapsed + 60;
    if (c.steps && c.steps[c.stepIdx]) c.steps[c.stepIdx].time = ctx.sel.time;
  }

  /* ---------- oven model ---------- */
  function startCook(steps) {
    const s = E.ensureSel();
    const m = E.mode(s.mode);
    ctx.cook = {
      active: true, paused: false, pausedBy: null,
      phase: s.start === 'delay' ? 'delay' : s.start === 'preheat' && m.heat !== false ? 'preheat' : 'cook',
      delayTotal: s.delay * 60, delayLeft: s.delay * 60, mode: s.mode,
      elapsed: 0, total: s.time * 60, heatOn: false, runNode: null, startTemp: ctx.ovenTemp,
      steps: steps || null, stepIdx: 0,
    };
    if (P.settings.lampOnCook !== false && s.start !== 'delay') ctx.lamp = true;
  }
  function finishCook() {
    const c = ctx.cook;
    if (c.steps && c.stepIdx < c.steps.length - 1) { // next step of a multi-step program
      c.stepIdx++;
      const st = c.steps[c.stepIdx];
      ctx.sel = Object.assign(selFromMode(E.mode(st.mode)), A.clone(st), { kind: 'multi' });
      c.mode = st.mode; c.elapsed = 0; c.total = st.time * 60; c.phase = 'cook'; c.startTemp = ctx.ovenTemp;
      A.sound.beep(2); E.toast(A.s('stepDone') + ' · ' + A.s('step') + ' ' + A.num(c.stepIdx + 1));
      return;
    }
    c.phase = 'done'; c.active = false; c.heatOn = false;
    A.sound.alarm();
    const rn = P.nodes[c.runNode] || P.nodes[E.runNodeId()];
    const e = rn && rn.on && rn.on.done;
    if (!e) return;
    const hi = E.history.indexOf(P.nodes.home ? 'home' : P.start);
    E.history = hi >= 0 ? E.history.slice(0, hi + 1) : [];
    if (e.action) E.run(e.action, e.arg);
    E.go(e.to);
  }
  const running = (c) => c && c.active && !c.paused && !ctx.door && c.phase !== 'delay';

  E.relays = function () {
    const c = ctx.cook;
    const r = { top: 0, bottom: 0, grill: 0, ring: 0, fan: 0, turnspit: 0, steam: 0, lamp: ctx.lamp || ctx.door ? 1 : 0, cooling: ctx.ovenTemp > 55 || (c && c.active && c.phase !== 'delay') ? 1 : 0 };
    if (running(c)) {
      (E.mode(c.mode).relays || []).forEach((k) => {
        if (k === 'fan' || k === 'turnspit') r[k] = 1;
        else if (k === 'steam') r[k] = c.phase === 'cook' && ctx.water > 0 ? 1 : 0;
        else if (c.heatOn) r[k] = 1;
      });
    }
    return r;
  };

  const WATER_USE = { low: 0.012, medium: 0.022, high: 0.034 }; // % of the tank per second of steam
  E.tick = function (dt) {
    const sim = dt * ctx.speed;
    const c = ctx.cook;
    let heating = false;
    if (running(c) && (c.phase === 'preheat' || c.phase === 'cook')) {
      const m = E.mode(c.mode);
      const target = m.heat === false ? 0 : ctx.sel.temp;
      if (target) {
        if (ctx.ovenTemp < target - 3) c.heatOn = true;
        else if (ctx.ovenTemp > target + 1) c.heatOn = false;
      } else c.heatOn = false;
      heating = c.heatOn;
    } else if (c) c.heatOn = false;
    if (heating) ctx.ovenTemp += Math.max(0.15, 1.5 - (ctx.ovenTemp - AMB) / 220) * sim;
    else ctx.ovenTemp += (AMB - ctx.ovenTemp) * Math.min(1, (ctx.door ? 0.02 : 0.004) * sim);

    if (c && c.active && !c.paused && !ctx.door) {
      if (c.phase === 'delay') {
        c.delayLeft -= sim;
        if (c.delayLeft <= 0) {
          c.phase = 'cook';
          if (P.settings.lampOnCook !== false) ctx.lamp = true;
          A.sound.beep(2); E.toast(A.s('delayDone'));
        }
      } else if (c.phase === 'preheat') {
        if (ctx.ovenTemp >= ctx.sel.temp - 2) {
          c.phase = 'cook';
          A.sound.beep(3); E.toast(A.s('preheatDone'));
        }
      } else if (c.phase === 'cook') {
        c.elapsed += sim;
        if (E.mode(c.mode).steam) {
          ctx.water = Math.max(0, ctx.water - (WATER_USE[ctx.sel.steam] || WATER_USE.medium) * sim);
          if (ctx.water <= 0) {
            c.paused = true; c.pausedBy = 'water';
            A.sound.beep(3);
            if (P.nodes.water && E.cur !== 'water') E.go('water'); else E.toast(A.s('waterLow'));
          }
        }
        if (c.total > 0 && c.elapsed >= c.total) finishCook();
      }
    }

    // kitchen timer
    const kt = ctx.ktimer;
    if (kt) {
      kt.left -= sim;
      if (kt.left <= 0) { ctx.ktimer = null; A.sound.alarm(); E.toast(A.s('timerDone')); }
    }

    // idle trigger (never while cooking)
    const node = P && P.nodes[E.cur];
    if (node && node.params && node.params.idle && !E.idleFired && !cooking() && !ctx.ktimer) {
      const since = performance.now() - Math.max(ctx.lastInput, E.enterAt);
      if (since > node.params.idle * 1000) { E.idleFired = true; E.trigger('idle'); }
    }
    if (E.view && E.view.tick) E.view.tick(dt);
    A.screens.tick(dt);
  };

  /* Oven door (simulated by the side panel): opening it pauses heating and the timer. */
  E.setDoor = function (open) {
    ctx.door = !!open;
    if (cooking()) E.toast(A.s(open ? 'doorOpen' : 'doorClosed'));
    A.screens.tick(0);
  };

  E.activity = function () { ctx.lastInput = performance.now(); E.idleFired = false; };
  E.toast = (msg) => A.screens && A.screens.toast(msg);
})();
