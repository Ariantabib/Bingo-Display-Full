/* Demo (placeholder) artwork, drawn as SVG line icons.
   Colour rules: foreground = white, mint = interface accents (Bingo), teal = air, orange = heat, light blue = steam / cold.
   Finished pictures (transparent WebP) are in assets/ui and listed in assets/ui/pictures.js (made by image-kit/make_images.py).
   To try a new one on this computer: save it, named after its key, in image-kit/new/ (see image-kit/PROMPTS.md).
   Every key can also be replaced by a PNG in the «تصاویر» tab. */
(function () {
  const A = (window.App = window.App || {});
  const svg = (body) =>
    'data:image/svg+xml;charset=utf-8,' +
    encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">${body}</svg>`);

  const FG = '#eef1f5', DM = '#3a3f46', MINT = '#00ffe9', STEAM = '#bfe9ff', TEAL = '#0fa99c', TEAL2 = '#5fd8cc', HEAT = '#ff8a3d', HEAT2 = '#ffc078', LAMP = '#ffd56b';
  const GLOW = `<filter id="g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
  const BIG = `<filter id="G" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="12"/></filter>`;
  const ln = (d, c = FG, w = 9) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  function zig(y, x1, x2, color, w) {
    let d = `M${x1} ${y}`;
    const n = 8, st = (x2 - x1) / n;
    for (let i = 1; i <= n; i++) d += ` L${x1 + i * st} ${y + (i % 2 ? -7 : 7)}`;
    return ln(d, color, w);
  }

  /* Oven glyph: lights up (orange) exactly the heating elements a mode uses; the fan turns teal. */
  /* part: 'base' = without the fan blades, 'blades' = only the blades, centred (so they can turn). */
  A.ovenIcon = function (relays, part) {
    const on = (k) => relays.indexOf(k) >= 0;
    let b = `<defs>${GLOW}</defs><rect x="26" y="26" width="148" height="148" rx="34" fill="none" stroke="${FG}" stroke-width="7"/>`;
    if (on('grill')) b += `<g filter="url(#g)">${zig(56, 50, 150, HEAT, 7)}${zig(69, 50, 150, HEAT2, 4)}</g>`;
    else if (on('top')) b += `<g filter="url(#g)">${zig(58, 50, 150, HEAT, 6)}</g>`;
    else b += zig(58, 50, 150, DM, 5);
    b += on('bottom') ? `<g filter="url(#g)">${zig(144, 50, 150, HEAT, 6)}</g>` : zig(144, 50, 150, DM, 5);
    b += on('ring')
      ? `<circle cx="100" cy="101" r="27" fill="none" stroke="${HEAT}" stroke-width="6" filter="url(#g)"/>`
      : `<circle cx="100" cy="101" r="27" fill="none" stroke="${DM}" stroke-width="4"/>`;
    const fc = on('fan') ? TEAL2 : DM;
    let f = '';
    for (let i = 0; i < 4; i++) f += `<path d="M100 101 Q 116 94 105 82 Z" fill="${fc}" transform="rotate(${i * 90} 100 101)"/>`;
    f += `<circle cx="100" cy="101" r="4.5" fill="${fc}"/>`;
    if (part === 'blades') return svg(`<g transform="translate(0 -1)">${f}</g>`);
    if (part !== 'base') b += f;
    if (on('steam'))
      b += `<g filter="url(#g)">${ln('M66 88 q-7 -9 0 -18 q7 -9 0 -18 M100 80 q-7 -9 0 -18 q7 -9 0 -18 M134 88 q-7 -9 0 -18 q7 -9 0 -18', STEAM, 5)}</g>`;
    if (on('turnspit'))
      b += `<g filter="url(#g)">${ln('M42 101 H158', HEAT2, 5)}${ln('M134 92 l11 9 l-11 9', HEAT2, 4)}</g>`;
    return svg(b);
  };

  function gear(cx, cy, r1, r2, teeth) {
    let d = '';
    for (let i = 0; i < teeth * 2; i++) {
      const a = (Math.PI * i) / teeth, a2 = (Math.PI * (i + 1)) / teeth, r = i % 2 ? r1 : r2;
      d += `${i ? 'L' : 'M'}${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)} L${(cx + r * Math.cos(a2)).toFixed(1)} ${(cy + r * Math.sin(a2)).toFixed(1)} `;
    }
    return d + 'Z';
  }
  const bulb = 'M100 30 a46 46 0 0 1 28 82 v14 h-56 v-14 a46 46 0 0 1 28 -82z';

  A.demoAssets = {
    logo: 'assets/brand-logo.webp', // MIX+ brand logo (white text)
    chef: svg(`<defs>${GLOW}</defs>
      <path d="M40 142 a60 60 0 0 1 120 0 Z" fill="none" stroke="${FG}" stroke-width="8" stroke-linejoin="round"/>${ln('M26 150 H174', FG, 9)}<circle cx="100" cy="74" r="8" fill="${FG}"/>
      <g filter="url(#g)" fill="${TEAL2}"><path d="M42 50 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4z"/><path d="M160 40 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3z"/></g>
      ${ln('M74 60 q-6 -14 4 -24 M100 50 q-6 -14 4 -24 M126 60 q-6 -14 4 -24', HEAT, 6)}`),
    warn: svg(`<path d="M100 32 L176 164 H24 Z" fill="none" stroke="#ff6b5b" stroke-width="10" stroke-linejoin="round"/>${ln('M100 80 V120', '#ff6b5b', 12)}<circle cx="100" cy="142" r="7" fill="#ff6b5b"/>`),

    home_cook: A.ovenIcon(['top', 'bottom']),
    home_recipes: svg(`${ln('M58 118 H142 V150 H58 Z')}${ln('M58 118 C26 112 30 64 64 72 C66 38 134 38 136 72 C170 64 174 112 142 118')}${ln('M84 134 H116', TEAL, 8)}`),
    home_practical: svg(`<rect x="42" y="42" width="50" height="50" rx="15" fill="none" stroke="${FG}" stroke-width="9"/><rect x="108" y="42" width="50" height="50" rx="15" fill="${TEAL}"/>
      <rect x="42" y="108" width="50" height="50" rx="15" fill="none" stroke="${FG}" stroke-width="9"/><rect x="108" y="108" width="50" height="50" rx="15" fill="none" stroke="${FG}" stroke-width="9"/>`),
    home_settings: svg(`<path d="${gear(100, 100, 54, 72, 9)}" fill="none" stroke="${FG}" stroke-width="9" stroke-linejoin="round"/><circle cx="100" cy="100" r="20" fill="none" stroke="${TEAL}" stroke-width="9"/>`),
    home_lamp_off: svg(`<path d="${bulb}" fill="none" stroke="${FG}" stroke-width="9" stroke-linejoin="round" opacity=".55"/>${ln('M78 146 H122 M84 166 H116', FG, 9)}`),
    home_lamp_on: svg(`<defs>${BIG}</defs><circle cx="100" cy="74" r="62" fill="${LAMP}" opacity=".5" filter="url(#G)"/>
      <path d="${bulb}" fill="${LAMP}" stroke="${LAMP}" stroke-width="9" stroke-linejoin="round"/>${ln('M78 146 H122 M84 166 H116', FG, 9)}
      ${ln('M100 8 V18 M40 30 l8 7 M160 30 l-8 7 M22 80 H34 M166 80 H178', LAMP, 7)}`),
    home_resume: svg(`<circle cx="100" cy="100" r="68" fill="none" stroke="${HEAT}" stroke-width="10"/><path d="M86 68 L138 100 L86 132 Z" fill="${FG}" stroke="${FG}" stroke-width="6" stroke-linejoin="round"/>`),

    ic_temp: svg(`<path d="M86 40 a14 14 0 0 1 28 0 v70 a32 32 0 1 1 -28 0 z" fill="none" stroke="${FG}" stroke-width="9" stroke-linejoin="round"/><circle cx="100" cy="138" r="16" fill="${HEAT}"/>${ln('M100 138 V72', HEAT, 10)}`),
    ic_time: svg(`<circle cx="100" cy="110" r="60" fill="none" stroke="${FG}" stroke-width="9"/>${ln('M86 34 H114 M100 34 V50 M146 62 l10 -10', FG, 9)}${ln('M100 110 V76', TEAL, 10)}`),
    ic_delay: svg(`<circle cx="100" cy="104" r="62" fill="none" stroke="${FG}" stroke-width="9" stroke-dasharray="10 14"/>${ln('M100 104 V70 M100 104 L124 120', TEAL, 10)}`),
    ic_play: svg(`<path d="M74 52 L150 100 L74 148 Z" fill="none" stroke="${TEAL}" stroke-width="10" stroke-linejoin="round"/>`),
    ic_stop: svg(`<circle cx="100" cy="100" r="68" fill="none" stroke="#ff6b5b" stroke-width="9"/><rect x="74" y="74" width="52" height="52" rx="10" fill="#ff6b5b"/>`),
    ic_plus: svg(`<circle cx="100" cy="100" r="68" fill="none" stroke="${FG}" stroke-width="9"/>${ln('M100 72 V128 M72 100 H128', TEAL, 11)}`),
    ic_home: svg(`${ln('M36 96 L100 40 L164 96 M54 82 V160 H146 V82')}${ln('M88 160 V122 H112 V160', TEAL, 9)}`),
    ic_save: svg(`<path d="M60 34 H140 V168 L100 140 L60 168 Z" fill="none" stroke="${FG}" stroke-width="9" stroke-linejoin="round"/>${ln('M84 84 H116', TEAL, 9)}`),

    pr_defrost: svg(`${ln('M100 30 V170 M40 65 L160 135 M40 135 L160 65', '#8fdcff', 10)}
      ${ln('M84 42 L100 56 L116 42 M84 158 L100 144 L116 158 M44 92 L62 86 L56 68 M156 108 L138 114 L144 132 M44 108 L62 114 L56 132 M156 92 L138 86 L144 68', '#8fdcff', 8)}`),
    pr_keepwarm: svg(`${ln('M30 146 H170', FG, 9)}<path d="M44 138 a56 30 0 0 0 112 0z" fill="none" stroke="${FG}" stroke-width="8"/>
      ${ln('M72 110 q-12 -16 0 -32 q12 -16 0 -32 M100 110 q-12 -16 0 -32 q12 -16 0 -32 M128 110 q-12 -16 0 -32 q12 -16 0 -32', HEAT, 8)}`),
    pr_dough: svg(`<path d="M36 104 h128 a64 56 0 0 1 -128 0z" fill="none" stroke="${FG}" stroke-width="9" stroke-linejoin="round"/>
      <path d="M50 100 c0 -46 100 -46 100 0" fill="none" stroke="${HEAT2}" stroke-width="9"/>${ln('M80 84 q10 -8 20 0', HEAT2, 6)}`),
    pr_saved: svg(`<path d="M100 32 l20 41 l45 6 l-33 31 l8 45 l-40 -22 l-40 22 l8 -45 l-33 -31 l45 -6z" fill="none" stroke="${TEAL}" stroke-width="9" stroke-linejoin="round"/>`),

    set_lang: svg(`<circle cx="100" cy="100" r="66" fill="none" stroke="${FG}" stroke-width="9"/><ellipse cx="100" cy="100" rx="28" ry="66" fill="none" stroke="${FG}" stroke-width="7"/>${ln('M38 78 H162 M38 122 H162', TEAL, 7)}`),
    set_clock: svg(`<circle cx="100" cy="100" r="66" fill="none" stroke="${FG}" stroke-width="9"/>${ln('M100 62 V100 L126 116', TEAL, 10)}`),
    set_date: svg(`<rect x="36" y="44" width="128" height="120" rx="20" fill="none" stroke="${FG}" stroke-width="9"/>${ln('M36 84 H164', FG, 9)}${ln('M70 30 V56 M130 30 V56', FG, 9)}
      <rect x="62" y="104" width="20" height="18" rx="5" fill="${TEAL}"/><rect x="94" y="104" width="20" height="18" rx="5" fill="${DM}"/><rect x="126" y="104" width="20" height="18" rx="5" fill="${DM}"/><rect x="62" y="134" width="20" height="18" rx="5" fill="${DM}"/>`),
    set_knock: svg(`<circle cx="82" cy="110" r="34" fill="none" stroke="${FG}" stroke-width="9"/>${ln('M134 70 a56 56 0 0 1 0 84 M150 50 a84 84 0 0 1 0 124', TEAL, 8)}`),

    rec_pizza: svg(`<circle cx="100" cy="100" r="78" fill="#e3a052"/><circle cx="100" cy="100" r="66" fill="#ffcf5c"/>
      <g fill="#d9412e"><circle cx="76" cy="78" r="11"/><circle cx="124" cy="74" r="10"/><circle cx="118" cy="122" r="12"/><circle cx="78" cy="126" r="10"/><circle cx="100" cy="100" r="9"/></g>
      <g fill="#3e9b48"><circle cx="98" cy="70" r="5"/><circle cx="136" cy="100" r="5"/><circle cx="64" cy="104" r="5"/></g><path d="M100 22 V178 M30 64 L170 136" stroke="#c98638" stroke-width="3"/>`),
    rec_cake: svg(`<rect x="40" y="92" width="120" height="70" rx="10" fill="#8b4a2b"/><rect x="40" y="112" width="120" height="14" fill="#f6d6b8"/>
      <path d="M40 98 q15 14 30 0 q15 14 30 0 q15 14 30 0 q15 14 30 0 V86 H40z" fill="#fff4ea"/><circle cx="100" cy="74" r="12" fill="#e63946"/><path d="M100 62 q6 -14 18 -16" stroke="#3e9b48" stroke-width="4" fill="none"/>`),
    rec_chicken: svg(`<path d="M58 132 C20 104 52 40 108 52 C150 62 164 112 132 136 C116 148 82 150 58 132z" fill="#c8702e"/><path d="M70 120 C52 100 70 70 100 72" stroke="#e8964f" stroke-width="8" fill="none" stroke-linecap="round"/>
      <rect x="126" y="128" width="40" height="14" rx="7" fill="#f1ede6" transform="rotate(35 146 135)"/><circle cx="166" cy="158" r="10" fill="#f1ede6"/><circle cx="174" cy="146" r="9" fill="#f1ede6"/>`),
    rec_bread: svg(`<path d="M30 130 C30 70 170 70 170 130 Q170 150 150 150 H50 Q30 150 30 130z" fill="#d2913f"/>${ln('M66 96 L82 118 M96 88 L112 112 M126 92 L142 116', '#f3c77a', 7)}`),
    rec_cookie: svg(`<circle cx="100" cy="100" r="70" fill="#d9a35b"/><g fill="#5a3418"><circle cx="76" cy="78" r="9"/><circle cx="122" cy="72" r="8"/><circle cx="104" cy="106" r="10"/><circle cx="70" cy="122" r="8"/><circle cx="132" cy="126" r="9"/></g>`),
    rec_fish: svg(`<path d="M30 100 C60 52 128 52 152 100 C128 148 60 148 30 100z" fill="#7fa7c7"/><path d="M146 100 L184 70 V130 Z" fill="#5f88aa"/><circle cx="62" cy="92" r="7" fill="#10151b"/>${ln('M88 78 q12 22 0 44 M110 76 q12 24 0 48', '#a9c6dd', 6)}`),
    rec_lasagna: svg(`<rect x="34" y="60" width="132" height="96" rx="12" fill="#9aa1ab"/><rect x="42" y="68" width="116" height="80" rx="8" fill="#f2c14e"/>
      <path d="M42 92 q14 -10 29 0 q14 10 29 0 q14 -10 29 0 q14 10 29 0" stroke="#c93a26" stroke-width="10" fill="none"/><path d="M42 120 q14 -10 29 0 q14 10 29 0 q14 -10 29 0 q14 10 29 0" stroke="#c93a26" stroke-width="10" fill="none"/>`),
    rec_veg: svg(`<path d="M58 160 L96 70 L120 86 Z" fill="#ff8a2a"/>${ln('M100 70 l10 -26 M108 76 l22 -16', '#3e9b48', 7)}
      <circle cx="138" cy="112" r="24" fill="#3e9b48"/><circle cx="118" cy="98" r="18" fill="#4fb35a"/><circle cx="154" cy="92" r="16" fill="#4fb35a"/><rect x="132" y="128" width="12" height="34" rx="6" fill="#8ac26b"/>`),
  };
  A.demoAssets.home_lamp = A.demoAssets.home_lamp_off;

  /* Tiny interface icons (24-unit grid) and the browser-tab icon. */
  const s24 = (body) => svg(`<g transform="scale(8.3333)" fill="none" stroke-linecap="round">${body}</g>`);
  A.demoAssets.ui_lamp = s24('<path d="M12 3a6 6 0 0 1 3.6 10.8V16H8.4v-2.2A6 6 0 0 1 12 3z M9.5 19h5M10.5 21.5h3" stroke="#f2c94c" stroke-width="1.8"/>');
  A.demoAssets.ui_check = s24(`<path d="M5 12.5l4.5 4.5L19 7.5" stroke="${TEAL}" stroke-width="2.6" stroke-linejoin="round"/>`);
  A.demoAssets.ui_power = s24(`<path d="M12 3v8M6.4 6.6a8 8 0 1 0 11.2 0" stroke="${TEAL}" stroke-width="2"/>`);
  A.demoAssets.favicon = svg(`<circle cx="100" cy="100" r="94" fill="#050607"/><path d="M84 44h32v40h40v32h-40v40H84v-40H44V84h40z" fill="${TEAL}"/>`);


  /* ---------- Bingo additions: settings, cooking and touch-screen icons ---------- */
  const D = A.demoAssets;
  D.logo = 'assets/brand-logo.webp';
  D.ic_timer = svg(`<circle cx="100" cy="110" r="58" fill="none" stroke="${FG}" stroke-width="9"/>${ln('M88 34 H112 M100 34 V52', FG, 9)}<path d="M100 110 L100 64 A46 46 0 0 1 140 133 Z" fill="${MINT}" opacity=".85"/>`);
  D.ic_water = svg(`<path d="M100 26 C 72 66 52 92 52 120 a48 48 0 0 0 96 0 C 148 92 128 66 100 26 Z" fill="none" stroke="${STEAM}" stroke-width="9" stroke-linejoin="round"/>${ln('M76 124 a24 24 0 0 0 22 22', STEAM, 7)}`);
  D.ic_steam = svg(`${ln('M66 150 q-14 -18 0 -36 q14 -18 0 -36 M100 150 q-14 -18 0 -36 q14 -18 0 -36 M134 150 q-14 -18 0 -36 q14 -18 0 -36', STEAM, 9)}${ln('M40 168 H160', FG, 9)}`);
  D.ic_weight = svg(`<path d="M58 70 H142 L162 166 H38 Z" fill="none" stroke="${FG}" stroke-width="9" stroke-linejoin="round"/><circle cx="100" cy="50" r="18" fill="none" stroke="${MINT}" stroke-width="9"/>`);
  D.ic_pause = svg(`<rect x="62" y="48" width="26" height="104" rx="9" fill="${FG}"/><rect x="112" y="48" width="26" height="104" rx="9" fill="${FG}"/>`);
  D.ic_play = svg(`<path d="M70 46 L152 100 L70 154 Z" fill="${MINT}" stroke="${MINT}" stroke-width="10" stroke-linejoin="round"/>`);
  D.ic_delay = svg(`<circle cx="100" cy="104" r="62" fill="none" stroke="${FG}" stroke-width="9" stroke-dasharray="10 14"/>${ln('M100 104 V70 M100 104 L124 120', MINT, 10)}`);
  D.ic_heart = svg(`<path d="M100 160 C 30 112 34 52 72 46 C 88 44 98 54 100 64 C 102 54 112 44 128 46 C 166 52 170 112 100 160 Z" fill="none" stroke="${MINT}" stroke-width="10" stroke-linejoin="round"/>`);
  D.ic_steps = svg(`${[0, 1, 2].map((i) => `<rect x="${34 + i * 46}" y="${120 - i * 34}" width="40" height="${46 + i * 34}" rx="10" fill="${i === 2 ? MINT : 'none'}" stroke="${i === 2 ? MINT : FG}" stroke-width="8"/>`).join('')}`);
  D.set_bright = svg(`<circle cx="100" cy="100" r="32" fill="${MINT}"/>${ln([0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const r = (a * Math.PI) / 180; return `M${(100 + 52 * Math.cos(r)).toFixed(1)} ${(100 + 52 * Math.sin(r)).toFixed(1)} L${(100 + 72 * Math.cos(r)).toFixed(1)} ${(100 + 72 * Math.sin(r)).toFixed(1)}`; }).join(' '), FG, 9)}`);
  D.set_sound = svg(`<path d="M40 80 H70 L108 48 V152 L70 120 H40 Z" fill="none" stroke="${FG}" stroke-width="9" stroke-linejoin="round"/>${ln('M128 76 a34 34 0 0 1 0 48 M146 56 a62 62 0 0 1 0 88', MINT, 8)}`);
  D.set_unit = svg(`<text x="100" y="128" text-anchor="middle" font-family="Arial" font-weight="700" font-size="84" fill="${FG}">°C</text>${ln('M46 158 H154', MINT, 9)}`);
  D.set_lock = svg(`<rect x="44" y="88" width="112" height="82" rx="18" fill="none" stroke="${FG}" stroke-width="9"/>${ln('M70 88 V64 a30 30 0 0 1 60 0 V88', FG, 9)}<circle cx="100" cy="124" r="11" fill="${MINT}"/>${ln('M100 130 V146', MINT, 9)}`);
  D.set_descale = svg(`<path d="M100 26 C 72 66 52 92 52 120 a48 48 0 0 0 96 0 C 148 92 128 66 100 26 Z" fill="none" stroke="${STEAM}" stroke-width="9" stroke-linejoin="round"/>${ln('M82 130 l12 12 l26 -30', MINT, 9)}`);
  D.set_reset = svg(`${ln('M150 100 a50 50 0 1 1 -16 -37', FG, 9)}${ln('M138 36 L138 66 L108 66', MINT, 9)}`);
  D.set_about = svg(`<circle cx="100" cy="100" r="66" fill="none" stroke="${FG}" stroke-width="9"/>${ln('M100 92 V138', MINT, 11)}<circle cx="100" cy="66" r="7" fill="${MINT}"/>`);
  D.ui_check = s24(`<path d="M5 12.5l4.5 4.5L19 7.5" stroke="${MINT}" stroke-width="2.6" stroke-linejoin="round"/>`);
  D.favicon = svg(`<rect x="10" y="30" width="180" height="140" rx="26" fill="#070909"/><path d="M86 62h28v24h24v28h-24v24H86v-24H62V86h24z" fill="${MINT}"/>`);

  /* Pictures that do not exist yet borrow a similar finished picture (see image-kit/PROMPTS.md).
     As soon as a real picture with the new name is added, it is shown instead. */
  A.alias = {
    mode_airfry: 'mode_grillfan', mode_steam: '', mode_steamfan: '', mode_eco: 'mode_fan',
    af_fries: 'rec_veg', af_wings: 'rec_chicken', af_nuggets: 'rec_chicken', af_veg: 'rec_veg', af_fish: 'rec_fish', af_pizza: 'rec_pizza',
    st_veg: 'rec_veg', st_fish: 'rec_fish', st_rice: 'pr_keepwarm', st_eggs: 'pr_keepwarm', st_reheat: 'pr_keepwarm', st_dough: 'pr_dough',
    df_meat: 'pr_defrost', df_poultry: 'rec_chicken', df_fish: 'rec_fish', df_bread: 'rec_bread', df_cake: 'rec_cake',
    // recipes whose own photo is not made yet (prompts in image-kit/PROMPTS.md)
    rec_barbari: 'rec_bread', rec_baguette: 'df_bread', rec_croissant: 'df_cake', rec_focaccia: 'rec_bread',
    rec_cheesecake: 'rec_cake', rec_muffin: 'rec_cookie', rec_brownie: 'rec_cake', rec_yazdi: 'df_cake', rec_applepie: 'df_cake',
    rec_drumsticks: 'af_wings', rec_kabab: 'df_meat', rec_shank: 'df_meat', rec_roastbeef: 'df_meat', rec_meatballs: 'af_nuggets', rec_turkey: 'df_poultry',
    rec_salmon: 'af_fish', rec_shrimp: 'df_fish', rec_pasta: 'rec_lasagna', rec_quiche: 'af_pizza',
    rec_potato: 'af_fries', rec_tahchin: 'st_rice', rec_kuku: 'af_veg', rec_gratin: 'rec_lasagna', rec_peppers: 'st_veg',
  };

  /* Drop-in pictures: image-kit/new/<key>.png (or .jpg) is shown instead of everything else.
     Only on this computer (double-click or local server): the online version loads just the finished pictures.
     Probed with <img>, so it also works when index.html is opened by double-click (file://). */
  const DROP_DIR = 'image-kit/new/';
  const LOCAL = location.protocol === 'file:' || /^(localhost|127\.|\[::1\])/.test(location.host);
  A.pictures = A.pictures || {};
  A.fans = A.fans || {}; // pictures whose fan can turn: { base, blades, x, y, size } (see make_images.py)
  A.dropIns = {};
  /* Fetch the finished pictures early, so menus never show an empty icon. */
  A.preloadPictures = () => (A._preload = Object.keys(A.pictures).flatMap((k) => (A.fans[k] ? [A.fans[k].base, A.fans[k].blades] : A.pictures[k])).map((u) => { const im = new Image(); im.src = u; return im; }));
  A.loadDropIns = function (keys) {
    if (!LOCAL) return Promise.resolve();
    const fresh = /^(localhost|127\.|\[::1\])/.test(location.host) ? '?v=' + Date.now() : ''; // no stale cache while editing locally
    const probe = (key, exts) => new Promise((done) => {
      if (!exts.length) return done();
      const url = DROP_DIR + key + '.' + exts[0] + fresh;
      const im = new Image();
      im.onload = () => { A.dropIns[key] = url; done(); };
      im.onerror = () => probe(key, exts.slice(1)).then(done);
      im.src = url;
    });
    return Promise.all(keys.map((k) => probe(k, ['png', 'jpg'])));
  };

  A.hasAsset = (key) => !!(key && ((A.project && A.project.assets && A.project.assets[key]) || A.demoAssets[key] || A.pictures[key] || A.dropIns[key]));

  /* Asset lookup: project override (PNG data URL or path) -> image-kit/new picture -> finished picture -> demo art -> generated oven glyph. */
  A.asset = function (key) {
    if (!key) return '';
    const P = A.project;
    if (P && P.assets && P.assets[key]) return P.assets[key];
    const k = key === 'home_lamp' ? 'home_lamp_off' : key;
    if (A.dropIns[k] || A.pictures[k]) return A.dropIns[k] || A.pictures[k];
    let v = A.demoAssets[key];
    if (!v && A.alias[key] && A.alias[key] !== key) {
      const al = A.alias[key];
      if (A.dropIns[al] || A.pictures[al] || A.demoAssets[al]) return A.asset(al);
    }
    if (!v && String(key).indexOf('mode_') === 0 && P) {
      const m = P.modes.find((x) => 'mode_' + x.id === key);
      if (m) v = A.ovenIcon(m.relays || []);
    }
    if (!v && (/\.(png|jpe?g|svg|webp|gif)$/i.test(key) || key.indexOf('data:') === 0)) return key;
    if (!v) v = svg(`<rect x="30" y="30" width="140" height="140" rx="24" fill="none" stroke="${DM}" stroke-width="6" stroke-dasharray="14 10"/><text x="100" y="112" text-anchor="middle" font-size="22" fill="#8a919c" font-family="Arial">${A.esc(key)}</text>`);
    return v;
  };

  /* The two layers of a picture whose fan is on, or null when the shown picture has no turning fan
     (other modes, your own pictures, image-kit/new previews). */
  A.fanOf = function (key) {
    const src = A.asset(key);
    if (A.alias[key] && !A.pictures[key] && A.fans[A.alias[key]] && src === A.pictures[A.alias[key]]) key = A.alias[key];
    const m = A.project && A.project.modes.find((x) => 'mode_' + x.id === key);
    if (!m || (m.relays || []).indexOf('fan') < 0) return null;
    if (A.fans[key] && src === A.pictures[key]) return A.fans[key];
    const draw = (part) => A.ovenIcon(m.relays, part);
    return src === draw() ? { base: draw('base'), blades: draw('blades'), x: 50, y: 50.5, size: 100 } : null;
  };
})();
