/* Practice page. Loads specs/<topic>.json + text/<topic>.json + text/_shared.json; tasks come from engine/generators.js.
   URL: ?topic=<id>[&task=<screen task id>][&seed=<int>]  (seed makes every task on the page repeat exactly)
   Rules kept here: prompts are spoken; each task is scored once, on the first answer; no score is shown to the child;
   DO and MAKE cards store nothing. */
(function () {
  const $ = (s, el) => (el || document).querySelector(s), main = $('#main');
  const qs = new URLSearchParams(location.search), topic = (qs.get('topic') || '').replace(/[^A-Za-z0-9'-]/g, '');
  let seed = parseInt(qs.get('seed'), 10); if (!Number.isInteger(seed)) seed = Math.floor(Math.random() * 1e9);
  const nextSeed = () => seed++;
  // Fills {names} and gives a sentence its capital. A letter that stands for a number (x + y = 5, f(x), a² + b²) and a function name keep their small letter.
  const fill = (t, vars) => String(t || '').replace(/\{(\w+)\}/g, (m, k) => (vars && k in vars ? vars[k] : m)).replace(/(^|\.{3}\s+|[.?!]\s+["“]?)((?!(?:sin|cos|tan|log|ln|lim|det|xy|ab|bc|ac|dx|dy|ax|bx|cx|mx|kx)(?![a-z])|[a-z]{1,2}[²³⁴ⁿ₀-₉]|[a-z]+\()[a-z](?=[a-z'’])|a(?= (?:\d+ [a-z]|[A-Z]-|(?!(?:and|or|is|has|stands|becomes|would|must|can|cannot|was|goes|does|gives|grows|plus(?! sign)|times|minus(?! number)|counts|comes|means|to|in|not|from|by|with|for|on|at|of|as|lies|drops|falls|stays|tells|may|will|ax|bx)\b)[A-Za-z]{2})))/g, (m, a, b, at, s) => (a.startsWith('...') || a[0] === '!' && /(\d|\b[nkr])$/.test(s.slice(0, at)) ? m : a + b.toUpperCase()));
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  function el(tag, props, ...kids) { const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) { if (k === 'class') n.className = v; else if (k.startsWith('on')) n.addEventListener(k.slice(2), v); else if (v !== false && v != null) n.setAttribute(k, v === true ? '' : v); }
    for (const c of kids.flat()) if (c != null) n.append(c); return n; }
  const NS = 'http://www.w3.org/2000/svg';
  const svg = (tag, props, ...kids) => { const n = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(props || {})) n.setAttribute(k, v); n.append(...kids); return n; };

  // ---- sound. One thing sounds at a time: hush() ends speech and tones, and whoever was waiting learns it was cut off.
  let turn = 0, ac = null, playing = [];
  const hush = () => { turn++; if (window.speechSynthesis) speechSynthesis.cancel(); playing.forEach((o) => { try { o.stop(); } catch (e) { /* already over */ } }); playing = []; };
  // Both resolve true if they finished, false if something else took over.
  // A gap inside a spoken sequence. False when something else started speaking meanwhile, so the old sequence stops.
  const pause = async (ms) => { const me = turn; await wait(ms); return me === turn; };
  // On pages for learners who read alone (spec.learner "self") nothing is read aloud until the speaker button is tapped; the wait keeps the captions readable.
  let alone = false, quiet = false;
  async function speak(text) { if (!quiet) return say(text); hush(); return pause(Math.min(250 + String(text || '').length * 12, 1800)); }
  function say(text) { hush(); const me = turn; return new Promise((done) => { const S = window.speechSynthesis, over = () => done(me === turn); if (!S || !text) return over();
    const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; u.rate = .9; u.onend = u.onerror = over; S.speak(u); setTimeout(over, 1500 + text.length * 120); }); }
  async function tone(s) { hush(); const me = turn; ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') await ac.resume();
    if (me !== turn) return false;
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + .05, top = .5 * Math.pow(10, s.db / 20), n = s.beats || 1, one = n > 1 ? .12 : s.dur;
    o.type = 'triangle'; o.frequency.value = s.freq; g.gain.setValueAtTime(0, t);
    for (let i = 0; i < n; i++) { const a = t + i * (s.gap || 0); g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(top, a + .03); g.gain.setValueAtTime(top, a + one - .06); g.gain.linearRampToValueAtTime(0, a + one); }
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + s.dur + .02); playing.push(o);
    await wait((s.dur + .1) * 1000); return me === turn; }

  // ---- pictures
  const THING = { block: '🟦', apple: '🍎', shell: '🐚', banana: '🍌', sock: '🧦', hat: '🎩', spoon: '🥄', cup: '☕', ball: '⚽', star: '⭐', moon: '🌙', flower: '🌻', leaf: '🍃', heart: '❤️', cookie: '🍪', strawberry: '🍓', carrot: '🥕', bear: '🧸', box: '📦', chair: '🪑', bed: '🛏️',
    dog: '🐕', cat: '🐈', bird: '🐦', fish: '🐟', snail: '🐌', bee: '🐝', tree: '🌳', cactus: '🌵', seedling: '🌱', rock: '🪨', 'toy car': '🚗', kite: '🪁', cloud: '☁️', key: '🔑', shoe: '👟', book: '📕', bell: '🔔', clock: '🕰️', drum: '🥁',
    rain: '🌧️', sun: '☀️', snow: '🌨️', wind: '🌬️', lightning: '🌩️', umbrella: '☂️', sunglasses: '🕶️', mittens: '🧤', scarf: '🧣', mountain: '⛰️', worm: '🪱', whale: '🐋', camel: '🐪', cow: '🐄', duck: '🦆', frog: '🐸', bus: '🚌', bicycle: '🚲' };
  function dots(pts, label) { return svg('svg', { viewBox: '0 0 100 100', role: 'img', 'aria-label': label || 'dots' }, ...pts.map(([x, y]) => svg('circle', { cx: x * 100, cy: y * 100, r: pts.length > 10 ? 4 : 5.5, class: 'dot' }))); }
  // Draws a face from the generators: plain data in, one svg or text node out. Elements with class "unit" can be counted aloud.
  const HUE = { blue: '#2f6f9f', orange: '#d9822b' };
  const at = (x, y, deg, d) => [x + d * Math.sin(deg * Math.PI / 180), y - d * Math.cos(deg * Math.PI / 180)];
  const emoji = (name, x, y, size) => svg('text', { x, y, 'font-size': size, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'emoji' }, THING[name] || name);
  const piece = (f) => f.shape === 'ball' ? svg('circle', { cx: 50, cy: 50, r: 38, fill: f.fill, class: 'swatch' }) : f.shape === 'block' ? svg('rect', { x: 14, y: 14, width: 72, height: 72, rx: 6, fill: f.fill, class: 'swatch' })
    : svg('path', { d: 'M' + Array.from({ length: 10 }, (_, i) => at(50, 53, i * 36, i % 2 ? 19 : 44).join()).join('L') + 'Z', fill: f.fill, class: 'swatch' });
  const FACE = {
    dots: (f) => dots(f.pts, 'a group of dots'),
    thing: (f) => svg('svg', { viewBox: '0 0 100 100', role: 'img', 'aria-label': f.thing }, emoji(f.thing, 50, 54, 68)),
    things: (f) => { const n = f.items.length, w = 100 * n; return svg('svg', { viewBox: `0 0 ${w} 100`, role: 'img', 'aria-label': f.items.join(', '), class: 'wide' }, ...f.items.map((x, i) => emoji(x, 100 * i + 50, 54, 76))); },
    sound: () => el('span', { class: 'speaker', 'aria-hidden': 'true' }, '🔊'),
    numrow: (f) => el('span', { class: 'numrow' }, f.items.map((v) => el('span', { class: v === null ? 'gap' : '' }, v === null ? '?' : String(v)))),
    text: (f) => el('span', { class: 'glyph ' + (f.font || 'sans') + (f.text.length > 19 ? ' longer' : f.text.length > 13 ? ' long' : '') }, f.text),
    bar: (f) => svg('svg', { viewBox: '0 0 100 14', role: 'img', 'aria-label': f.color + ' bar', class: 'wide' }, svg('rect', { x: f.x * 100, y: 7 - f.thick * 5, width: f.len * 100, height: f.thick * 10, rx: 1.5, fill: HUE[f.color], class: 'bar-shape' })),
    clock: (f) => { const [hx, hy] = at(50, 50, f.short * 30, 22), [mx, my] = at(50, 50, f.long * 30, 32);
      return svg('svg', { viewBox: '0 0 100 100', role: 'img', 'aria-label': 'a clock' }, svg('circle', { cx: 50, cy: 50, r: 47, class: 'clock-rim' }), ...(f.marks ? Array.from({ length: 60 }, (_, i) => svg('path', { d: `M${at(50, 50, i * 6, 47)}L${at(50, 50, i * 6, i % 5 ? 45.4 : 44.2)}`, class: 'rail' })) : []), ...Array.from({ length: 12 }, (_, i) => { const [x, y] = at(50, 50, (i + 1) * 30, 40.5); return svg('text', { x, y, 'font-size': 9.5, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'clock-num' }, String(i + 1)); }),
        svg('line', { x1: 50, y1: 50, x2: hx, y2: hy, class: 'hand short' }), svg('line', { x1: 50, y1: 50, x2: mx, y2: my, class: 'hand long' }), svg('circle', { cx: 50, cy: 50, r: 3, class: 'clock-num' })); },
    blocks: (f) => { const onesW = Math.ceil(f.ones / 5) * 9, tensW = f.tens * 11, w = tensW + onesW + 12, tx = f.onesFirst ? onesW + 10 : 0, ox = f.onesFirst ? 0 : tensW + 8, cell = (x, y) => svg('rect', { x: x + 1, y: y + 1, width: 8, height: 8, rx: 1 });
      const rods = Array.from({ length: f.tens }, (_, t) => svg('g', { class: 'unit' }, ...Array.from({ length: 10 }, (_, i) => cell(tx + t * 11, i * 8.4)))), ones = Array.from({ length: f.ones }, (_, i) => svg('g', { class: 'unit' }, cell(ox + Math.floor(i / 5) * 9, 42 + (i % 5) * 8.4)));
      return svg('svg', { viewBox: `0 0 ${w} 86`, role: 'img', 'aria-label': 'rods and single blocks', class: 'blocks' }, ...rods, ...ones); },
    scene: (f) => { const [x, y] = f.where === 'above' ? [50, 17] : f.where === 'below' ? [50, 85] : [50 + 33 * f.side, 52]; return svg('svg', { viewBox: '0 0 100 100', role: 'img', 'aria-label': 'a picture' }, emoji(f.anchor, 50, 51, 32), emoji(f.thing, x, y, 24)); },
    change: (f) => { const k = f.at, r = (x, y, w, h, c, rx) => svg('rect', { x, y, width: w, height: h, rx: rx || 0, class: c }), c = (x, y, q, cl) => svg('circle', { cx: x, cy: y, r: q, class: cl }), p = (d, cl) => svg('path', { d, class: cl });
      const make = { tower: () => Array.from({ length: k + 1 }, (_, i) => r(38, 80 - 16 * i, 24, 14, i % 2 ? 'c-blue' : 'c-orange', 2)),
        cookie: () => [c(50, 50, 38, 'c-brown'), ...[[38, 40], [60, 36], [46, 62], [64, 58]].map(([x, y]) => c(x, y, 4, 'c-dark')), ...[[86, 26], [88, 54], [70, 84], [30, 86]].slice(0, k).map(([x, y]) => c(x, y, 24, 'c-page'))],
        candle: () => { const h = 62 - 13 * k; return [r(40, 88 - h, 20, h, 'c-blue', 2), r(49, 82 - h, 2, 7, 'c-dark'), p(`M50,${66 - h}C56,${74 - h} 56,${83 - h} 50,${83 - h}C44,${83 - h} 44,${74 - h} 50,${66 - h}Z`, 'c-orange')]; },
        glass: () => { const h = 60 - 15 * k; return [r(32, 86 - h, 36, h, 'c-blue'), p('M30,18L32,88L68,88L70,18', 'c-line')]; },
        plant: () => { const h = 10 + 15 * k; return [r(24, 84, 52, 10, 'c-brown', 3), r(48.5, 84 - h, 3, h, 'c-green'), ...Array.from({ length: k + 1 }, (_, i) => p(`M50,${80 - 14 * i}q${i % 2 ? -18 : 18},-14 ${i % 2 ? -22 : 22},2q${i % 2 ? 14 : -14},8 ${i % 2 ? 22 : -22},-2Z`, 'c-green'))]; },
        balloon: () => { const q = 8 + 6 * k; return [svg('ellipse', { cx: 50, cy: 78 - q * 1.15, rx: q, ry: q * 1.15, class: 'c-orange' }), p('M50,78L46,84L54,84Z', 'c-orange')]; } };
      return svg('svg', { viewBox: '0 0 100 100', role: 'img', 'aria-label': 'a picture' }, ...make[f.kind]()); },
    plate: (f) => { const spots = [[50, 50], [32, 40], [68, 60], [66, 36], [36, 66]]; return svg('svg', { viewBox: '0 0 100 100', role: 'img', 'aria-label': 'a plate' }, svg('circle', { cx: 50, cy: 50, r: 46, class: 'plate' }), svg('circle', { cx: 50, cy: 50, r: 34, class: 'plate-in' }), ...spots.slice(0, f.n).map(([x, y]) => emoji(f.thing, x, y, 20))); },
    words: (f) => { const w = WORDS[f.text] || f.text; return el('span', { class: w.length > 60 ? 'words passage' : 'words' }, w); },
    marked: (f) => el('span', { class: 'glyph' }, ...f.text.split('').map((c, i) => el('span', { class: i === f.at ? 'mark' : '' }, c))),
    frac: (f) => el('span', { class: 'frac' }, el('span', {}, String(f.n)), el('span', {}, String(f.d))),
    groups: (f) => { const c = f.as === 'rows' ? 1 : Math.min(f.g, f.g > 4 ? Math.ceil(f.g / 2) : f.g === 4 ? 2 : 3), rows = f.as === 'rows' ? f.g : Math.ceil(f.g / c), dot = (x, y, r) => svg('circle', { cx: x, cy: y, r, class: 'dot' });
      if (f.as === 'rows') return svg('svg', { viewBox: `0 0 ${f.s * 20} ${f.g * 20}`, role: 'img', 'aria-label': 'dots in rows' }, ...Array.from({ length: f.g * f.s }, (_, i) => dot(10 + i % f.s * 20, 10 + Math.floor(i / f.s) * 20, 6)));
      return svg('svg', { viewBox: `0 0 ${c * 100} ${rows * 100}`, role: 'img', 'aria-label': 'plates with dots' }, ...Array.from({ length: f.g }, (_, i) => { const x = 50 + i % c * 100, y = 50 + Math.floor(i / c) * 100, ring = f.s > 6 ? 6 : f.s; return svg('g', {}, svg('circle', { cx: x, cy: y, r: 45, class: 'plate' }), ...Array.from({ length: f.s }, (_, k) => { if (f.s === 1) return dot(x, y, 8); const inner = k >= ring, m = inner ? f.s - ring : ring, a = (k % ring) * 360 / m, rr = inner ? (m === 1 ? 0 : 11) : 29; const [px, py] = at(x, y, a, rr); return dot(px, py, 8); })); })); },
    thermo: (f) => { const H = 200, Y = (v) => 10 + (f.max - v) / (f.max - f.min) * H, n = (f.max - f.min) / f.step; return svg('svg', { viewBox: `0 0 110 ${H + 40}`, role: 'img', 'aria-label': 'a thermometer', class: 'line' }, svg('rect', { x: 48, y: 4, width: 14, height: H + 16, rx: 7, class: 'edge' }), svg('circle', { cx: 55, cy: H + 25, r: 12, class: 'hot' }), f.scale ? (() => { const n = svg('text', { x: 88, y: 24, 'text-anchor': 'middle', class: 'num big' }); n.textContent = '°' + f.scale; return n; })() : '', svg('rect', { x: 52, y: Y(f.v), width: 6, height: H + 20 - Y(f.v), class: 'hot' }),
      ...Array.from({ length: n + 1 }, (_, i) => { const v = f.min + i * f.step, big = v % 10 === 0, t = big ? svg('text', { x: 26, y: Y(v) + 4, 'text-anchor': 'end', class: 'num big' }) : ''; if (t) t.textContent = String(v).replace('-', '−'); return svg('g', {}, svg('path', { d: `M${big ? 30 : 38} ${Y(v)}H47`, class: big ? 'rail' : 'rail thin' }), t); })); },
    fracs: (f) => el('span', { class: 'fracs' }, ...f.items.flatMap(([n, d], i) => (i ? [el('span', {}, f.op || '='), draw({ type: 'frac', n, d })] : [draw({ type: 'frac', n, d })])), f.tail ? el('span', {}, f.tail) : f.op ? el('span', {}, '= ?') : null),
    table: (f) => el('table', { class: 'machine' }, ...f.rows.map(([a, b]) => el('tr', {}, el('td', {}, String(a)), el('td', { class: 'arrow' }, '→'), el('td', {}, String(b))))),
    rect: (f) => { const u = Math.min(20, 110 / Math.max(f.w, f.h)), W = f.w * u, H = f.h * u, m = 16, lab = (v, x, y) => { const n = svg('text', { x, y, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'num big' }); n.textContent = v; return n; };
      return svg('svg', { viewBox: `0 0 ${W + 2 * m} ${H + 2 * m}`, role: 'img', 'aria-label': 'a rectangle' }, svg('rect', { x: m, y: m, width: W, height: H, class: 'area' }), ...(f.as === 'grid' ? Array.from({ length: f.w + 1 }, (_, i) => svg('path', { d: `M${m + i * u} ${m}V${m + H}`, class: 'rail' })).concat(Array.from({ length: f.h + 1 }, (_, i) => svg('path', { d: `M${m} ${m + i * u}H${m + W}`, class: 'rail' }))) : [svg('rect', { x: m, y: m, width: W, height: H, class: 'edge' }), lab(f.lab ? f.lab[0] : f.w, m + W / 2, m / 2), f.lab ? '' : lab(f.w, m + W / 2, H + 1.5 * m), f.lab ? '' : lab(f.h, m / 2, m + H / 2), lab(f.lab ? f.lab[1] : f.h, W + 1.5 * m, m + H / 2)])); },
    ruler: (f) => { const w = 20, X = (v) => 10 + v * w; return svg('svg', { viewBox: `0 0 ${20 + f.max * w} 62`, role: 'img', 'aria-label': 'a bar above a ruler', class: 'line' }, svg('rect', { x: X(f.from), y: 6, width: (f.to - f.from) * w, height: 11, rx: 2, class: 'c-orange' }), svg('rect', { x: 2, y: 22, width: 16 + f.max * w, height: 36, rx: 3, class: 'edge' }),
      ...Array.from({ length: f.max + 1 }, (_, v) => { const n = svg('text', { x: X(v), y: 50, 'text-anchor': 'middle', class: 'num big' }); n.textContent = v; return svg('g', {}, svg('path', { d: `M${X(v)} 22V34`, class: 'rail' }), n); })); },
    coins: (f) => el('span', { class: 'coins' }, ...f.items.map((c) => el('span', { class: 'coin ' + c, 'aria-label': c }, { quarter: '25¢', dime: '10¢', nickel: '5¢', penny: '1¢' }[c]))),
    shaded: (f) => (f.shape === 'bar' ? svg('svg', { viewBox: '0 0 200 60', role: 'img', 'aria-label': 'a bar in equal parts' }, ...Array.from({ length: f.d }, (_, i) => svg('rect', { x: 2 + i * 196 / f.d, y: 2, width: 196 / f.d, height: 56, class: i < f.n ? 'part on' : 'part' })))
      : svg('svg', { viewBox: '0 0 100 100', role: 'img', 'aria-label': 'a circle in equal parts' }, ...Array.from({ length: f.d }, (_, i) => { const a = at(50, 50, i * 360 / f.d, 46), b = at(50, 50, (i + 1) * 360 / f.d, 46); return svg('path', { d: `M50 50L${a}A46 46 0 0 1 ${b}Z`, class: i < f.n ? 'part on' : 'part' }); }))),
    fracline: (f) => { const W = f.whole || 1, N = f.d * W, X = (v) => 12 + v * 200 / N, lab = (v, x) => { const n = svg('text', { x, y: 42, 'text-anchor': 'middle', class: 'num big' }); n.textContent = v; return n; }; return svg('svg', { viewBox: '0 0 224 48', role: 'img', 'aria-label': `a line from 0 to ${W}`, class: 'line' }, svg('path', { d: 'M12 20H212', class: 'rail' }), ...Array.from({ length: N + 1 }, (_, v) => svg('path', { d: v % f.d ? `M${X(v)} 15V25` : `M${X(v)} 11V29`, class: 'rail' })), svg('circle', { cx: X(f.n), cy: 20, r: 5.5, class: 'bead' }), ...Array.from({ length: W + 1 }, (_, v) => lab(v, X(v * f.d)))); },
    bars: (f) => { const H = 120, k = f.top / f.s, Y = (v) => 8 + H - v / f.top * H, t = (v, x, y, a) => { const n = svg('text', { x, y, 'text-anchor': a, class: 'num big' }); n.textContent = v; return n; }; return svg('svg', { viewBox: '0 0 240 150', role: 'img', 'aria-label': 'a bar graph', class: 'line' }, ...Array.from({ length: k + 1 }, (_, i) => svg('g', {}, svg('path', { d: `M28 ${Y(i * f.s)}H238`, class: i ? 'rail thin' : 'rail' }), k <= 10 || i % 2 === 0 ? t(i * f.s, 24, Y(i * f.s) + 3.5, 'end') : '')), ...f.v.flatMap((v, i) => [svg('rect', { x: 38 + i * 51, y: Y(v), width: 32, height: 8 + H - Y(v), class: 'bar-up' }), t(WORDS[f.names[i]] || f.names[i], 54 + i * 51, 144, 'middle')])); },
    grid: (f) => { const u = 18, X = (v) => 20 + v * u, Y = (v) => 10 + (f.max - v) * u, E = f.max * u, t = (v, x, y) => { const n = svg('text', { x, y, 'text-anchor': 'middle', class: /[A-Z]/.test(v) ? 'num big' : 'num' }); n.textContent = v; return n; }, r = Array.from({ length: f.max + 1 }, (_, v) => v); return svg('svg', { viewBox: `0 -8 ${E + 36} ${E + 38}`, role: 'img', 'aria-label': f.pts ? 'a grid with four dots' : 'a grid with a dot' }, ...r.flatMap((v) => [svg('path', { d: `M${X(v)} ${Y(0)}V${Y(f.max)}`, class: v ? 'rail thin' : 'rail' }), svg('path', { d: `M${X(0)} ${Y(v)}H${X(f.max)}`, class: v ? 'rail thin' : 'rail' }), t(v, X(v), Y(0) + 13), t(v, 9, Y(v) + 3)]), ...(f.pts || [[f.x, f.y]]).flatMap(([x, y, l]) => [svg('circle', { cx: X(x), cy: Y(y), r: l ? 3.6 : 5, class: 'dotted' }), l ? t(l, X(x) + 9.5, Y(y) + 4) : ''])); },
    stars: (f) => { const H = f.names.length * 30, star = (cx, cy, half) => { const q = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 - i * Math.PI / 5, r = i % 2 ? 4.6 : 11; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }).slice(0, half ? 6 : 10); return svg('polygon', { points: q.map((v) => v.map((c) => c.toFixed(1)).join()).join(' '), class: 'star' }); }, t = (v, x, y, a) => { const n = svg('text', { x, y, 'text-anchor': a, class: 'num big' }); n.textContent = v; return n; };
      return svg('svg', { viewBox: `0 0 236 ${H + 34}`, role: 'img', 'aria-label': 'a picture graph with a key', class: 'line' }, svg('path', { d: `M66 2V${H}`, class: 'rail' }), ...f.names.flatMap((n, j) => [t(n, 60, j * 30 + 19, 'end'), ...Array.from({ length: Math.ceil(f.hs[j]) }, (_, i) => star(82 + i * 27, j * 30 + 16, i + 1 > f.hs[j]))]), star(98, H + 20), t(`= ${f.w}`, 114, H + 24, 'start')); },
    tallies: (f) => svg('svg', { viewBox: `0 0 220 ${f.names.length * 34}`, role: 'img', 'aria-label': 'a tally chart', class: 'line' }, svg('path', { d: `M66 2V${f.names.length * 34 - 2}`, class: 'rail' }), ...f.names.flatMap((name, j) => { const n = svg('text', { x: 60, y: j * 34 + 21, 'text-anchor': 'end', class: 'num big' }), b = Math.floor(f.v[j] / 5), L = (x1, y1, x2, y2) => svg('line', { x1, y1, x2, y2 }); n.textContent = name; return [n, svg('g', { class: 'tally', transform: `translate(74 ${j * 34 + 2}) scale(.5)` }, ...Array.from({ length: b }, (_, i) => svg('g', {}, ...[0, 1, 2, 3].map((k) => L(i * 68 + 12 + k * 11, 8, i * 68 + 12 + k * 11, 52)), L(i * 68 + 4, 46, i * 68 + 53, 14))), ...Array.from({ length: f.v[j] % 5 }, (_, k) => L(b * 68 + 12 + k * 11, 8, b * 68 + 12 + k * 11, 52)))]; })),
    plot: (f) => { const n = f.c.length, W = 240, X = (i) => 14 + i * (W - 28) / (n - 1), t = (v, x, y, c) => { const q = svg('text', { x, y, 'text-anchor': 'middle', class: c }); q.textContent = v; return q; }, part = ['', '¼', '½', '¾']; return svg('svg', { viewBox: `0 0 ${W} 92`, role: 'img', 'aria-label': 'a line plot', class: 'line' }, svg('path', { d: `M4 66H${W - 4}`, class: 'rail' }), ...f.c.flatMap((c, i) => { const whole = i % f.per === 0; return [svg('path', { d: `M${X(i)} ${whole ? 61 : 63}V${whole ? 71 : 69}`, class: 'rail' }), t(whole ? f.lo + i / f.per : part[i % f.per * 4 / f.per], X(i), 84, whole ? 'num big' : 'num'), ...Array.from({ length: c }, (_, k) => t('✕', X(i), 58 - k * 14, 'num big'))]; })); },
    angle: (f) => svg('svg', { viewBox: '0 0 100 100', role: 'img', 'aria-label': 'an angle' }, svg('path', { d: `M${at(50, 50, f.turn, f.long)}L50 50L${at(50, 50, f.turn + f.deg, f.long)}`, class: 'c-line' }), svg('circle', { cx: 50, cy: 50, r: 3.4, class: 'ink' })),
    poles: (f) => svg('svg', { viewBox: '0 0 180 60', role: 'img', 'aria-label': `two bar magnets, end to end; in the middle ${f.f[0] ? 'S' : 'N'} faces ${f.f[1] ? 'N' : 'S'}` }, ...f.f.flatMap((n, i) => [0, 1].map((h) => { const x = 6 + i * 88 + h * 40, north = (h === 0) === n, t = svg('text', { x: x + 20, y: 36, 'text-anchor': 'middle', class: 'num big light' }); t.textContent = north ? 'N' : 'S'; return svg('g', {}, svg('rect', { x, y: 14, width: 40, height: 32, class: north ? 'pole-n' : 'pole-s' }), t); }))),
    poly: (f) => svg('svg', { viewBox: '-50 -50 100 100', role: 'img', 'aria-label': 'a shape' }, svg('path', { d: 'M' + f.pts.map((q) => q.map((v) => v.toFixed(2)).join(' ')).join('L') + 'Z', class: 'drawn' }), f.line ? (() => { const a = f.line.deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), x = f.line.off * c, y = f.line.off * s; return svg('path', { d: `M${x + 49 * s} ${y - 49 * c}L${x - 49 * s} ${y + 49 * c}`, class: 'fold' }); })() : ''),
    cells: (f) => { const X = Math.max(...f.cells.map((c) => c[0])) + 1, Y = Math.max(...f.cells.map((c) => c[1])) + 1; return svg('svg', { viewBox: `${(X - 4.2) / 2} ${(Y - 4.2) / 2} 4.2 4.2`, role: 'img', 'aria-label': 'a figure made of squares' }, ...f.cells.map(([x, y]) => svg('rect', { x, y, width: 1, height: 1, class: 'cell' }))); },
    cut: (f) => { let s = 0; const part = f.cut.map((v) => { const a = s; s += v; return [a, v]; }); return f.shape === 'bar' ? svg('svg', { viewBox: '0 0 120 60', role: 'img', 'aria-label': 'a cut bar' }, ...part.map(([a, v]) => svg('rect', { x: 2 + a * 116, y: 6, width: v * 116, height: 48, class: 'part cake' }))) : svg('svg', { viewBox: '0 0 100 100', role: 'img', 'aria-label': 'a cut circle' }, ...part.map(([a, v]) => svg('path', { d: `M50 50L${at(50, 50, a * 360, 45)}A45 45 0 ${v > .5 ? 1 : 0} 1 ${at(50, 50, (a + v) * 360, 45)}Z`, class: 'part cake' }))); },
    ends: (f) => { const a = f.deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), P = (t, q) => [60 + t * c - (q || 0) * s, 40 + t * s + (q || 0) * c], tip = (t, d) => svg('path', { d: `M${P(t - 5 * d, 4)}L${P(t, 0)}L${P(t - 5 * d, -4)}`, class: 'rail bold' }), name = (t, v) => { const [x, y] = P(t, -10); const n = svg('text', { x, y: y + 3.5, 'text-anchor': 'middle', class: 'num big' }); n.textContent = v; return n; }, from = f.kind === 'line' ? -36 : -20, to = f.kind === 'segment' ? 20 : 36; return svg('svg', { viewBox: '15 -5 90 90', role: 'img', 'aria-label': 'a drawing with two points' }, svg('path', { d: `M${P(from)}L${P(to)}`, class: 'rail bold' }), from < -20 ? tip(from, -1) : '', to > 20 ? tip(to, 1) : '', ...[-20, 20].map((t) => svg('circle', { cx: P(t)[0], cy: P(t)[1], r: 2.6, class: 'ink' })), name(-20, f.a), name(20, f.b)); },
    jug: (f) => { const Y = (v) => 110 - v / f.max * 96, n = f.max / f.step; return svg('svg', { viewBox: '0 0 110 120', role: 'img', 'aria-label': 'a measuring jug' }, svg('rect', { x: 30, y: Y(f.v), width: 60, height: 110 - Y(f.v), class: 'water' }), svg('path', { d: 'M30 6V110H90V6', class: 'edge' }), ...Array.from({ length: n }, (_, i) => { const v = (i + 1) * f.step, big = v % f.label === 0, t = big ? svg('text', { x: 26, y: Y(v) + 3.5, 'text-anchor': 'end', class: 'num' }) : ''; if (t) t.textContent = v; return svg('g', {}, svg('path', { d: `M30 ${Y(v)}H${big ? 46 : 40}`, class: 'rail' }), t); })); },
    spots: (f) => svg('svg', { viewBox: '0 0 100 100', role: 'img', 'aria-label': 'a group of dots' }, ...f.pts.map(([x, y]) => svg('circle', { cx: 100 * x, cy: 100 * y, r: 100 * f.r, class: 'bead' }))),
    line: (f) => { const w = 16, marks = Array.from({ length: f.to - f.from + 1 }, (_, i) => f.from + i), X = (v) => 10 + (v - f.from) * w, W = 20 + (f.to - f.from) * w, seen = [f.start, ...f.path], lab = (v) => svg('text', { x: X(v), y: 43, 'text-anchor': 'middle', class: 'num' }); // small numbers under each mark; the hops light up one by one
      const nums = marks.map((v) => { const n = lab(v); n.textContent = v; return n; });
      return svg('svg', { viewBox: `0 0 ${W} 48`, role: 'img', 'aria-label': `a number line from ${f.from} to ${f.to}`, class: 'line' }, svg('path', { d: `M4 28H${W - 4}`, class: 'rail' }), ...nums, ...marks.map((v) => svg('path', { d: `M${X(v)} 24V32`, class: 'rail' })),
        ...f.path.map((v, i) => svg('g', { class: 'unit hop' }, svg('path', { d: `M${X(seen[i])} 22Q${(X(seen[i]) + X(v)) / 2} 2 ${X(v)} 22` }))), svg('circle', { cx: X(f.start), cy: 28, r: 4.5, class: 'bead' })); },
    blockspair: (f) => el('span', { class: 'pairup' }, draw({ type: 'blocks', tens: f.a[0], ones: f.a[1] }), el('span', { class: 'plus' }, '+'), draw({ type: 'blocks', tens: f.b[0], ones: f.b[1] })),
    frame: (f) => svg('svg', { viewBox: '0 0 160 66', role: 'img', 'aria-label': 'a ten frame', class: 'frame' }, ...Array.from({ length: 10 }, (_, i) => { const x = 3 + (i % 5) * 31, y = 3 + Math.floor(i / 5) * 31, full = i < f.n, cell = svg('rect', { x, y, width: 30, height: 30, class: 'cell' });
      return svg('g', { class: (f.mark === 'full') === full ? 'unit' : '' }, ...(full ? [cell, svg('circle', { cx: x + 15, cy: y + 15, r: 10, class: 'bead' })] : [cell])); })),
    tally: (f) => { const w = f.bundles * 64 + f.ones * 11 + 6, L = (x1, y1, x2, y2) => svg('line', { x1, y1, x2, y2 }); return svg('svg', { viewBox: `0 0 ${w} 60`, role: 'img', 'aria-label': 'tally marks', class: 'tally' },
      ...Array.from({ length: f.bundles }, (_, b) => svg('g', { class: 'unit' }, ...[0, 1, 2, 3].map((i) => L(b * 64 + 12 + i * 11, 8, b * 64 + 12 + i * 11, 52)), L(b * 64 + 4, 46, b * 64 + 53, 14))), ...Array.from({ length: f.ones }, (_, i) => svg('g', { class: 'unit' }, L(f.bundles * 64 + 8 + i * 11, 8, f.bundles * 64 + 8 + i * 11, 52)))); },
    graph: (f) => svg('svg', { viewBox: `0 0 ${f.max * 34 + 12} ${f.rows.length * 40}`, role: 'img', 'aria-label': 'a picture graph', class: 'graph' }, svg('line', { x1: 6, y1: 2, x2: 6, y2: f.rows.length * 40 - 2, class: 'axis' }),
      ...f.rows.flatMap((r, j) => Array.from({ length: r.n }, (_, i) => { const x = i * 34 + 28, y = j * 40 + 20, left = r.extra && i >= r.n - r.extra; return svg('g', { class: left ? 'unit' : '' }, svg('rect', { x: x - 16, y: y - 18, width: 32, height: 36, rx: 5, class: 'back' }), emoji(r.thing, x, y, 26)); }))),
    plates: (f) => svg('svg', { viewBox: `0 0 ${f.groups.length * 100} 100`, role: 'img', 'aria-label': 'plates', class: 'wide' }, ...f.groups.map((g, j) => svg('g', { transform: `translate(${j * 100} 0)` }, svg('circle', { cx: 50, cy: 50, r: 46, class: 'plate' }),
      ...Array.from({ length: g.n }, (_, i) => { const [x, y] = g.n > 4 && i === 0 ? [50, 50] : at(50, 50, g.turn + (g.n > 4 ? (i - 1) * 360 / (g.n - 1) : i * 360 / g.n), 27); return svg('circle', { cx: x, cy: y, r: 9, class: 'bead' }); })))),
    swatch: (f) => svg('svg', { viewBox: '0 0 100 100', role: 'img', 'aria-label': 'a color' }, piece(f)),
    bin: (f) => svg('svg', { viewBox: '0 0 100 100', role: 'img', 'aria-label': 'a group' }, ...f.items.map((x, i) => svg('g', { transform: `translate(${[4, 52, 28][i]} ${[4, 4, 52][i]}) scale(.44)` }, piece(x)))),
  };
  if (PG.faces) Object.assign(FACE, PG.faces({ el, svg })); // formulas and drawings for ages 11 to 15 (engine/faces.js)
  const show = (words, box) => { const c = box.closest('.reads') && box.closest('.reads').querySelector('.caption'); if (c) c.textContent = words; return words; }; // children who read see the reason too
  let WORDS = {}; // a text file can reword what a spec puts on the screen
  const draw = (f) => FACE[f.type](f);
  function roundPath(s) { const rx = 40 * s.round[0] * s.scale, ry = 40 * s.round[1] * s.scale; // an open one stops short of closing
    const p = (d) => `${50 + rx * Math.cos(d * Math.PI / 180)},${50 + ry * Math.sin(d * Math.PI / 180)}`; return s.closed ? `M${p(0)}A${rx},${ry} 0 0 1 ${p(180)}A${rx},${ry} 0 0 1 ${p(0)}Z` : `M${p(30)}A${rx},${ry} 0 1 1 ${p(-30)}`; }
  function shapePath(s) { if (s.round) return roundPath(s); const P = s.pts.map(([x, y]) => [x * 100, y * 100]), n = P.length; let d = '';
    const cx = P.reduce((a, p) => a + p[0], 0) / n, cy = P.reduce((a, p) => a + p[1], 0) / n;
    for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n];
      if (!i) d += `M${a}`;
      if (s.gap === i) { const at = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; d += `L${at(.36)}M${at(.64)}L${b}`; }
      else if (s.curved.includes(i)) { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; d += `Q${mx + (cx - mx) * .95},${my + (cy - my) * .95} ${b}`; } // bows inward, so it stays in its box
      else d += `L${b}`; }
    return s.closed ? d + 'Z' : d; }

  // ---- one renderer per kind of response. Each gets (box, task, ctx), shows the task and calls ctx.ready(getResponse).
  // ctx.ask(line, then) speaks a prompt, then runs `then` unless something cut in. The speaker button repeats the latest ask.
  const options = (t, ctx, face, onPick) => { let chosen = -1;
    const bs = t.options.map((o, i) => el('button', { class: 'opt', 'data-i': i, onclick: () => { chosen = i; bs.forEach((b, j) => b.classList.toggle('on', j === i)); ctx.ready(() => chosen); onPick && onPick(o); } }, face(o, i))); return el('div', { class: 'opts' }, bs); };
  const sayNumber = (o) => speak(String(o.speak || o.value));
  // Spoken choices: each speaker lights up and says its number, so the child only has to tap the right one.
  async function sayChoices(t, box, live) { const bs = [...box.querySelectorAll('.opt')]; for (let i = 0; i < bs.length; i++) { if (!live()) return; bs[i].classList.add('sounding'); const ok = await sayNumber(t.options[i]); bs[i].classList.remove('sounding'); if (!ok || !await pause(250)) return; } }
  async function playPair(t, bs, live) { for (const i of [0, 1]) { if (!live()) return false; bs[i].classList.add('sounding'); const ok = await tone(t.stim.sounds[i]); bs[i].classList.remove('sounding'); if (!ok || !await pause(450)) return false; } return live(); }
  const RUN = {
    async dots(box, t, ctx) {
      const cover = () => { box.replaceChildren(options(t, ctx, (o) => t.answerAs === 'dots' ? dots(o.pts, 'a group of dots') : t.answerAs === 'numeral' ? String(o.value) : '🔊', t.answerAs === 'spoken' ? sayNumber : null)); ctx.ask('howMany.after.' + t.answerAs, t.answerAs === 'spoken' ? () => sayChoices(t, box, ctx.live) : null); };
      const pic = el('div', { class: 'pic' }, dots(t.stim.pts));
      if (t.stim.flashMs) { await ctx.ask(t.say.key); if (!ctx.live()) return; box.append(pic); await wait(t.stim.flashMs); if (ctx.live()) cover(); return; }
      // Tapping near a dot marks it as counted; tapping again clears the mark.
      const ds = [...pic.querySelectorAll('.dot')];
      pic.addEventListener('click', (e) => { const b = pic.getBoundingClientRect(), at = [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height];
        const near = t.stim.pts.map((p, i) => [Math.hypot(p[0] - at[0], p[1] - at[1]), i]).sort((x, y) => x[0] - y[0])[0]; if (near[0] < .12) ds[near[1]].classList.toggle('lit'); });
      box.append(pic, el('button', { class: 'cover', 'aria-label': 'cover the dots', onclick: cover }, '🙈')); ctx.ask(t.say.key); },
    pile(box, t, ctx) { const pile = el('div', { class: 'pile' }), tray = el('div', { class: 'tray' }), face = THING[t.stim.thing] || '🟦';
      for (let i = 0; i < t.stim.count; i++) { const b = el('button', { class: 'thing', 'aria-label': t.stim.thing, onclick: () => { (b.parentNode === pile ? tray : pile).append(b); ctx.ready(() => tray.children.length); } }, face); pile.append(b); }
      box.append(tray, pile); ctx.ask(t.say.key); },
    shapes(box, t, ctx) { const on = new Set(); ctx.ready(() => [...on].sort((a, b) => a - b));
      box.append(el('div', { class: 'shapes' }, t.stim.shapes.map((s, i) => el('button', { class: 'opt', 'data-i': i, 'aria-label': 'shape', onclick: (e) => { on.has(i) ? on.delete(i) : on.add(i); e.currentTarget.classList.toggle('on', on.has(i)); } },
        svg('svg', { viewBox: '0 0 100 100' }, svg('path', { d: shapePath(s), class: 'shape', transform: s.round ? `rotate(${s.angle} 50 50)` : '' })))))); ctx.ask(t.say.key); },
    'two-sounds'(box, t, ctx) { let chosen = -1; const bs = [0, 1].map((i) => el('button', { class: 'opt drum', 'data-i': i, 'aria-label': i ? 'second sound' : 'first sound', onclick: () => { chosen = i; bs.forEach((b, j) => b.classList.toggle('on', j === i)); ctx.ready(() => chosen); } }, i ? '🔵' : '🟡'));
      box.append(el('div', { class: 'opts two' }, bs)); ctx.ask(t.say.key, () => playPair(t, bs, ctx.live)); },
    choose(box, t, ctx) { const heard = t.options.some((o) => o.face.type === 'sound'), opts = options(t, ctx, (o) => draw(o.face), (o) => { if (o.speak && !t.silent) sayNumber(o); });
      if (t.layout) opts.classList.add(...t.layout.split(' ')); if (t.options.length === 4) opts.classList.add('four'); if (t.options.some((o) => ['things', 'clock', 'cut'].includes(o.face.type) || (o.face.type === 'dots' && o.face.pts.length > 5))) opts.classList.add('two');
      if (t.stim.show) box.append(el('div', { class: 'show ' + t.stim.show.type }, draw(t.stim.show))); box.append(opts); ctx.ask(t.say.key, heard ? () => sayChoices(t, box, ctx.live) : t.stim.show && t.stim.show.type === 'words' && !t.silent ? () => speak(WORDS[t.stim.show.text] || t.stim.show.text) : null); }, // words on the screen are read aloud too
    // Blocks in view, then covered, then some move in or out in view. The choices come last.
    cover(box, t, ctx) { const { a, b, kind } = t.stim, { key } = t.say, blocks = (n, c) => Array.from({ length: n }, () => el('span', { class: 'blk ' + (c || '') })), under = el('div', { class: 'under' }, blocks(a)), side = el('div', { class: 'side' });
      box.append(el('div', { class: 'cover-stage' }, under, side));
      const stay = async (ms) => { await wait(ms); return ctx.live(); };
      const show = async () => { if (box.querySelector('.opts') || !await stay(900 + 350 * a)) return; under.classList.add('covered'); if (!await stay(700)) return; side.replaceChildren(...blocks(b, 'new')); if (!await stay(900 + 350 * b)) return;
        if (kind === 'join') { [...side.children].forEach((n) => n.classList.add('slid')); if (!await stay(700)) return; side.replaceChildren(); }
        box.append(options(t, ctx, (o) => draw(o.face))); ctx.ask('underCover.now'); };
      ctx.ask(key, show); },
    // A typed answer: big buttons, no phone keyboard. A real keyboard works too.
    type(box, t, ctx) { let v = ''; const { key: prompt } = t.say, out = el('div', { class: 'typed', 'aria-live': 'polite' }), show = () => { out.textContent = v || '\u00a0'; ctx.ready(v ? () => v : null); };
      const press = (k) => { if (!ctx.live()) return; if (k === '⌫') v = v.slice(0, -1); else if (v.length < (t.judge ? 24 : 15)) v += k; show(); }, extra = (t.keys || '').split('');
      const big = extra.length > 1 && PG.padKeys(extra); // more than one extra sign: extra columns on the right
      const pad = big ? el('div', { class: 'pad wide', style: `grid-template-columns:repeat(${big.cols},1fr)` }, big.keys.map((k) => (k ? el('button', { class: extra.includes(k) ? 'digit sign' : 'digit', 'data-k': k, 'aria-label': PG.signName[k] || k, onclick: () => press(k) }, k === '-' ? '−' : k) : el('span')))) : el('div', { class: 'pad' }, [...'123456789', extra[0] || '', '0', '⌫'].map((k) => (k ? el('button', { class: 'digit', 'data-k': k, 'aria-label': k === '⌫' ? 'delete' : k === '-' ? 'minus' : k, onclick: () => press(k) }, k === '-' ? '−' : k) : el('span'))));
      box.tabIndex = -1; box.addEventListener('keydown', (e) => { const { key: k } = e; if (/^\d$/.test(k) || extra.includes(k)) press(k); else if (t.judge && PG.fromKeyboard(k, extra)) press(PG.fromKeyboard(k, extra)); else if (k === 'Backspace') press('⌫'); else if (k === 'Enter' && v && !e.target.closest('button')) ctx.submit(); });
      if (t.stim.show) box.append(el('div', { class: 'show ' + t.stim.show.type }, draw(t.stim.show))); box.append(out, pad); show(); box.focus({ preventScroll: true }); ctx.ask(prompt); },
    order(box, t, ctx) { const line = [], { key } = t.say, bs = t.options.map((o, i) => el('button', { class: 'opt', 'data-i': i, onclick: () => { const k = line.indexOf(i); if (k >= 0) line.splice(k); else line.push(i);
        bs.forEach((b, j) => { const n = line.indexOf(j); b.classList.toggle('on', n >= 0); if (n >= 0) b.dataset.n = n + 1; else delete b.dataset.n; }); ctx.ready(line.length === bs.length ? () => line.slice() : null); } }, draw(o.face)));
      box.append(el('div', { class: 'opts order ' + (t.layout || '') }, bs)); ctx.ask(key); },
    'speech-seq'(box, t, ctx) { let at = -1, since = 0, tapped = null;
      const pup = el('button', { class: 'pic puppet', 'aria-label': 'puppet', onclick: () => { if (t.respond !== 'tap-when' || at < 0 || tapped !== null) return; tapped = performance.now() - since < 500 && at > 0 ? at - 1 : at; if (t.answer >= 0 && tapped === t.answer + 1) tapped = t.answer; /* one word late still caught it */ pup.classList.add('on'); ctx.ready(() => tapped); ctx.submit(); } }, '🐻');
      box.append(pup); if (t.respond === 'tap-option') box.append(options(t, ctx, () => '🔊', sayNumber));
      ctx.ask(t.say.key, async () => { for (let i = 0; i < t.stim.seq.length; i++) { if (!ctx.live()) return; at = i; since = performance.now(); if (!await speak(String(t.stim.seq[i])) || !await pause(350)) return; }
        if (t.respond === 'tap-option') await sayChoices(t, box, ctx.live);
        if (t.respond === 'tap-when') { const me = turn; await wait(1500); if (ctx.live() && me === turn && tapped === null) { ctx.ready(() => -1); ctx.submit(); } } }); },
  };
  const isRight = (t, r) => ['tap-all', 'tap-order'].includes(t.respond) ? r.join() === t.answer.join() : t.respond === 'type' ? PG.same(t, r) : r === t.answer;

  // After a wrong answer: walk through the check itself. `live` turns false when the child moves on.
  // `why` maps a wrong shape to its reason; each step waits for the line before it.
  const readingOrder = (pts) => pts.map((p, i) => [p, i]).sort(([a], [b]) => { const A = Math.round(a[1] / .2), B = Math.round(b[1] / .2); return A - B || (A % 2 ? b[0] - a[0] : a[0] - b[0]); }).map((x) => x[1]);
  const showAnswer = (t, box) => { const keys = [].concat(t.answer); if (t.respond !== 'move-set') box.querySelectorAll('.opt').forEach((b) => { const yes = keys.includes(+b.dataset.i); b.classList.toggle('correct', yes); b.classList.toggle('faded', !yes); b.classList.remove('on'); }); };
  async function walk(t, box, r, line, live) {
    box.querySelectorAll('.lit, .look-here').forEach((n) => n.classList.remove('lit', 'look-here'));
    const count = async (nodes) => { for (let i = 0; i < nodes.length; i++) { if (!live()) return false; nodes[i].classList.add('lit'); if (!await speak(String(i + 1))) return false; if (!await pause(120)) return false; } return live(); };
    if (t.stim.type === 'dots') {
      let pic = box.querySelector('.pic.small'); if (!pic) { pic = el('div', { class: 'pic small' }, dots(t.stim.pts)); box.prepend(pic); }
      const ds = [...pic.querySelectorAll('.dot')]; if (await count((t.features.kind === 'scatter' ? readingOrder(t.stim.pts) : ds.map((_, i) => i)).map((i) => ds[i]))) showAnswer(t, box);
    } else if (t.respond === 'type') { // the worked answer, line by line
      const pad = box.querySelector('.pad'), out = box.querySelector('.typed'); if (pad) pad.remove(); let list = box.querySelector('.steps'); if (!list) { list = el('ol', { class: 'steps' }); box.append(list); } list.replaceChildren();
      if (!await speak(show(line(t.why), box))) return; for (const s of t.steps || []) { if (!live()) return; list.append(el('li', {}, s)); if (!await pause(700)) return; }
      if (live()) { out.textContent = t.answer; out.classList.add('correct'); }
    } else if (t.stim.type === 'cover') { // lift the cover and count what is really there
      const u = box.querySelector('.under'); box.querySelector('.side').replaceChildren(); u.replaceChildren(...Array.from({ length: t.features.n }, () => el('span', { class: 'blk' }))); u.classList.remove('covered');
      if (await speak(show(line(t.why), box)) && live() && await count([...u.children]) && live()) showAnswer(t, box);
    } else if (t.stim.type === 'choose') {
      if (t.countAloud) { const us = [...box.querySelectorAll('.show .unit')]; for (let i = 0; i < us.length; i++) { if (!live()) return; us[i].classList.add('lit'); if (!await speak(String(t.countAloud[i])) || !await pause(100)) return; } }
      box.querySelectorAll('.bar-shape').forEach((b) => b.setAttribute('x', 5)); // level the ends, so the eye can check
      if (live()) { showAnswer(t, box); if (t.steps && t.steps.length) { box.querySelector('.steps')?.remove(); box.append(el('ol', { class: 'steps' }, ...t.steps.map((s) => el('li', {}, s)))); } if (await speak(show(line(t.why), box)) && live() && t.options[t.answer].speak) await sayNumber(t.options[t.answer]); }
    } else if (t.respond === 'tap-order') {
      const bs = [...box.querySelectorAll('.opt')]; bs.forEach((b) => { b.classList.remove('on'); delete b.dataset.n; }); if (!await speak(show(line(t.why), box))) return;
      for (let i = 0; i < 3; i++) { if (!live()) return; const b = bs[t.answer[i]]; b.dataset.n = i + 1; b.style.order = i; b.classList.add('correct'); if (!await speak(line('order.word' + (i + 1))) || !await pause(300)) return; }
    } else if (t.respond === 'move-set') {
      const tray = box.querySelector('.tray'), pile = box.querySelector('.pile');
      while (tray.children.length > t.answer) pile.append(tray.lastChild); while (tray.children.length < t.answer) tray.append(pile.firstChild);
      tray.classList.add('correct'); await count([...tray.children]);
    } else if (t.respond === 'tap-all') {
      const bs = [...box.querySelectorAll('.opt')];
      for (let i = 0; i < bs.length; i++) { const yes = t.answer.includes(i); if (yes === r.includes(i)) continue; if (!live()) return;
        bs[i].classList.add('look-here'); const ok = await speak(line(yes ? 'why.' + (t.target || 'triangle') : t.whyNot || 'why.' + t.stim.shapes[i].kind)); bs[i].classList.remove('look-here'); if (!ok) return; bs[i].classList.toggle('on', yes); if (!await pause(250)) return; }
      if (live()) showAnswer(t, box);
    } else if (t.respond === 'tap-sound') {
      const bs = [...box.querySelectorAll('.opt')]; if (!await playPair(t, bs, live)) return; showAnswer(t, box); await speak(line('why.' + t.features.ask)); if (live()) await tone(t.stim.sounds[t.answer]);
    } else if (t.respond === 'tap-option') {
      for (const n of t.stim.seq) { if (!live() || !await speak(String(n)) || !await pause(200)) return; }
      if (live()) { showAnswer(t, box); await speak(String(t.options[t.answer].value)); }
    } else { for (let i = 0; i < t.stim.seq.length; i++) { if (!live()) return; box.querySelector('.puppet').classList.toggle('look-here', i === t.answer); if (!await speak(String(t.stim.seq[i])) || !await pause(i === t.answer ? 900 : 200)) return; } }
  }

  // A question does not come back until every other one the game can find has been seen (order of the options does not count).
  const seenIn = {}, sameAs = PG.sameQuestion; // engine/algebra.js
  function fresh(task) {
    const seen = seenIn[task.id] = seenIn[task.id] || new Set(); let t, k;
    for (let i = 0; i < 60; i++) { t = PG.gen(task.gen, task.params, nextSeed()); k = sameAs(t); if (!seen.has(k)) break; }
    if (seen.has(k)) seen.clear();
    seen.add(k); return t;
  }

  // ---- a run of screen tasks
  function play(spec, text, shared, task) {
    const host = $('#player'), ui = shared.ui, log = []; let alive = true, shown = 0;
    const stop = () => { alive = false; hush(); host.hidden = true; host.replaceChildren(); document.body.classList.remove('playing'); };
    host.hidden = false; document.body.classList.add('playing');
    const end = () => { if (!log.length) return stop(); speak(ui.finished);
      const v = PG.verdict(log), p = PG.pattern(log), e = p && (text.errors[p.id] || (shared.errors || {})[p.id]); window.__last = { ...v, pattern: p && p.id };
      host.replaceChildren(el('div', { class: 'stage' }, el('div', { class: 'big' }, '🌟'), el('button', { class: 'go', onclick: stop, 'aria-label': 'close' }, '✓')),
        el('details', { class: 'summary' }, el('summary', {}, ui.results), el('p', {}, `${v.right} / ${v.of}. ${ui['result.' + v.level]}`), e ? el('p', {}, `${fill(ui['result.pattern'], { hits: p.hits, of: p.of })} ${e.means} ${e.next}`) : null)); };
    const step = () => { if (!alive) return; if (log.length >= task.items || shown >= task.items * 2) return end();
      const me = ++shown, t = fresh(task), box = el('div', { class: 'stim' }), caption = el('p', { class: 'caption' });
      const here = () => alive && me === shown, line = (k, vars) => fill(k.startsWith('topic:') ? text.lines[k.slice(6)] : shared.say[k], vars || t.say.vars); let getter = null, answered = false, again = null; quiet = alone && !t.secret;
      const done = el('button', { class: 'go', disabled: true, 'aria-label': ui.done, onclick: () => ctx.submit() }, '✓');
      const ctx = { live: () => here() && !answered, ready: (g) => { getter = g; done.disabled = !g; },
        ask: async (k, then) => { again = async () => { caption.textContent = t.secret ? line(k, { [t.secret]: '🔊' }) : line(k); const ok = await speak(line(k)); if (ok && ctx.live() && then) await then(); }; await again(); },
        async submit() { if (!getter || !ctx.live()) return; answered = true; const r = getter(), ok = isRight(t, r);
          log.push({ seed: t.seed, ok, guess: t.guess, slips: t.slips(r) }); box.inert = true; done.disabled = true; box.classList.add(ok ? 'yes' : 'look');
          if (ok) { again = null; if (t.respond !== 'tap-when') showAnswer(t, box); await speak(ui.right); await wait(600); if (here()) step(); return; }
          // Wrong: look together, then the child moves on when ready. The button wakes late so a double tap cannot skip this.
          const next = el('button', { class: 'go next', disabled: true, 'aria-label': ui.next, onclick: () => { if (here()) step(); } }, '▶'); done.replaceWith(next); wait(1200).then(() => { next.disabled = false; });
          again = async () => { caption.textContent = ui.retry; if (await speak(ui.retry) && here()) await walk(t, box, r, line, here); }; again(); } };
      host.classList.toggle('reads', PG.readers.has(t.gen)); window.__task = t; window.__log = log; // read by the browser test
      host.replaceChildren(el('div', { class: 'bar' }, el('button', { onclick: stop, 'aria-label': 'close' }, '✕'), el('div', { class: 'pips' }, Array.from({ length: task.items }, (_, i) => el('i', { class: i < log.length ? 'on' : '' }))),
        el('button', { class: 'again', 'aria-label': ui.again, onclick: async () => { if (!again) return; const was = quiet; quiet = false; await again(); if (here()) quiet = was; } }, '🔊')),
        el('div', { class: 'stage' }, box, el('div', { class: 'row' }, el('button', { class: 'skip', 'aria-label': ui.skip, onclick: () => { if (here()) step(); } }, '⏭'), done)), caption);
      hush(); RUN[t.stim.type](box, t, ctx); };
    step();
  }

  // ---- adult cards. Rows about danger (the marks in engine/fixed_rows.json) stand apart at the end, so an adult reads the everyday rows first and can still find these fast.
  const URGENT = /worries you|turns blue|wheezes|want to die/i;
  function card(task, text, ui) {
    const box = el('article', { class: 'card', id: 'card-' + task.id });
    const draw = () => { const x = text.tasks[task.id], urgent = x.watch.filter((w) => URGENT.test(w.see)), rows = (ws) => el('dl', {}, ws.map((w) => el('div', {}, el('dt', {}, f(w.see)), el('dd', {}, f(w.means)), el('dd', { class: 'next' }, f(w.next))))), v = Object.fromEntries(Object.entries(PG.gen(task.gen, task.params, nextSeed()).say.vars).map(([k, val]) => [k, (x.values || {})[val] || val])), f = (s) => fill(s, v);
      box.replaceChildren(...[el('header', {}, el('h3', {}, f(x.title)), el('button', { class: 'more', onclick: draw }, ui.makeAnother)),
        x.safety ? el('p', { class: 'safety' }, f(x.safety)) : null, x.materials ? el('p', { class: 'materials' }, f(x.materials)) : null, el('p', {}, f(x.setup)), el('p', { class: 'say' }, f(x.say)),
        rows(x.watch.filter((w) => !URGENT.test(w.see))), urgent.length ? el('section', { class: 'urgent' }, el('h4', {}, ui.urgent), rows(urgent)) : null].filter(Boolean)); };
    draw(); return box;
  }

  async function get(f) { const r = await fetch(f); if (!r.ok) throw new Error(f + ' ' + r.status); return r.json(); }
  (async function start() {
    if (!topic) return main.append(el('p', {}, 'No topic chosen.'));
    let spec, text, shared;
    try { [spec, text, shared] = await Promise.all([get(`specs/${topic}.json`), get(`text/${topic}.json`), get('text/_shared.json')]); }
    catch (e) { console.error(e); return main.append(el('p', {}, 'Practice for this topic is not ready yet.'), el('a', { href: `../topics/${topic}.html` }, 'Back to the topic')); }
    WORDS = text.words || {}; document.title = text.title + ' · Practice · Open Knowledge Graph';
    alone = spec.learner === 'self'; if (alone) shared = { ...shared, ui: { ...shared.ui, ...shared.uiSelf } };
    const ui = shared.ui, by = (m) => spec.tasks.filter((t) => t.medium === m).sort((a, b) => a.level - b.level), screen = by('screen'), adult = by('adult');
    main.append(el('a', { class: 'back', href: `../topics/${topic}.html` }, '← ' + text.title), el('h1', {}, text.title), el('p', { class: 'intro' }, text.intro));
    const cards = () => adult.length && main.append(el('h2', {}, ui.forAdult), ...adult.map((t) => card(t, text, ui)));
    if (!alone) cards();
    const loud = screen.find((t) => t.gen === 'louder');
    if (screen.length) main.append(...[el('h2', {}, ui.forChild), loud ? el('p', { class: 'safety' }, ui.soundStart + ' ', el('button', { class: 'more', onclick: async () => { const [f] = loud.params.freqPairs[0]; if (await tone({ freq: f, dur: 1, db: -loud.params.gapDb })) { await wait(300); tone({ freq: f, dur: 1, db: 0 }); } } }, ui.soundCheck)) : null,
      el('div', { class: 'launch' }, screen.map((t) => el('div', { class: 'card' }, el('h3', {}, text.tasks[t.id].title), el('p', {}, text.tasks[t.id].about), el('button', { class: 'start', 'data-task': t.id, onclick: () => play(spec, text, shared, t) }, '▶'))))].filter(Boolean));
    if (alone) cards();
    // A link to one task still needs a tap to start: browsers keep sound off until the page is touched.
    const auto = $(`[data-task="${(qs.get('task') || '').replace(/[^a-z0-9-]/g, '')}"]`); if (auto) { auto.scrollIntoView({ block: 'center' }); auto.focus(); }
    document.body.dataset.ready = '1';
  })();
})();
