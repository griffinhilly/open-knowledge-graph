/* Drawings for the generators of algebra.js, equations.js, figures.js and geometry.js. Plain data in, one element out; browser only.
   runner.js adds them to its own faces and lends its two builders el() (page elements) and svg(). Every drawing carries a description in words for screen readers. */
(function (PG) {
  if (!PG) return;
  const minus = (v) => String(v).replace(/-/g, '−'), side = (v) => (v < 0 ? `${-v} below zero` : v > 0 ? `${v} above zero` : 'zero');
  PG.faces = ({ el, svg }) => {
    const text = (v, x, y, anchor, cls) => { const n = svg('text', { x, y, 'text-anchor': anchor || 'middle', class: cls || 'num big' }); n.textContent = minus(v); return n; };
    const frame = (w, h, alt, ...kids) => svg('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': alt, class: 'sketch' }, ...kids), line = (d, cls) => svg('path', { d, class: cls || 'rail' });
    // A formula. The size follows its longest line, so that it never leaves a phone; 2/3 is stacked.
    const stack = (s) => s.split(/(?<![\w.)²³])(\d+\/\d+(?![\d.])|(?:x\/\d+|\d+\/x)(?![\w.]))/).map((bit, i) => { if (i % 2 === 0) return bit; const [n, d] = bit.split('/'); return el('span', { class: 'fr' }, el('span', {}, n), el('span', {}, d)); });
    const math = (f) => { const long = Math.max(...f.lines.map((l) => l.length)); return el('div', { class: 'math', style: `font-size:min(34px,${(158 / long).toFixed(1)}vw)` }, f.lines.map((l) => el('div', { role: 'img', 'aria-label': PG.kit.aloud(l) }, stack(l)))); };
    // Drawings of figures.js and geometry.js: paths, circles and words as they come.
    const sketch = (f) => frame(f.w, f.h, f.alt, ...f.items.map((i) => (i[0] === 'p' ? line('M' + i[1].map((p) => p.join(' ')).join('L') + (i[3] ? 'Z' : ''), i[2]) : i[0] === 'd' ? line(i[1], i[2]) : i[0] === 'c' ? svg('circle', { cx: i[1], cy: i[2], r: i[3], class: i[4] }) : text(i[3], i[1], i[2], i[4], i[5] ? 'num small' : 'num big'))));
    const axis = (min, max, W, y, every) => { const X = (v) => 12 + (v - min) / (max - min) * (W - 24), n = max - min + 1; return { X, kids: [line(`M3 ${y}H${W - 3}`)].concat(Array.from({ length: n }, (_, i) => min + i).flatMap((v) => { const big = v % every === 0; return [line(`M${X(v)} ${y - (big ? 6 : 4)}V${y + (big ? 6 : 4)}`)].concat(big ? [text(v, X(v), y + 19, 'middle', 'num')] : []); })) }; };
    // A line below and above zero with named points; numbers stand only at 0 and every 5.
    const intline = (f) => { const a = axis(f.min, f.max, 260, 32, 5); return frame(260, 56, `A number line from ${side(f.min)} to ${side(f.max)}. ` + f.pts.map(([v, l]) => `Point ${l} stands ${v % 5 ? `${Math.abs(v - Math.trunc(v / 5) * 5)} marks ${v < 0 ? 'left' : 'right'} of ${side(Math.trunc(v / 5) * 5)}` : 'at ' + side(v)}.`).join(' '), ...a.kids, ...f.pts.flatMap(([v, l]) => [svg('circle', { cx: a.X(v), cy: 32, r: 4.6, class: 'dotted' }), text(l, a.X(v), 18)])); };
    // Solutions of an inequality on a line: open or full circles, and the part that belongs to the answer.
    const rays = (f) => { const W = 260, y = 18, X = (v) => 14 + (v - f.min) / (f.max - f.min) * (W - 28), ring = (v, open) => svg('circle', { cx: X(v), cy: y, r: 5, class: open ? 'ring' : 'bead' }), named = [...new Set((f.mark || []).concat(f.parts.flatMap((p) => (p.dir ? [p.at] : [p.from, p.to]))))].filter((v) => v >= f.min && v <= f.max);
      const words = f.parts.map((p) => (p.dir ? `everything ${p.dir > 0 ? 'right' : 'left'} of ${minus(p.at)}, ${p.open ? 'without' : 'with'} that number` : `everything between ${minus(p.from)} (${p.openL ? 'without' : 'with'} it) and ${minus(p.to)} (${p.openR ? 'without' : 'with'} it)`)).join('; and ');
      return frame(W, 42, 'A number line. Marked: ' + words, line(`M3 ${y}H${W - 3}`), ...named.flatMap((v) => [line(`M${X(v)} ${y - 5}V${y + 5}`), text(v, X(v), 38, 'middle', 'num')]), ...f.parts.flatMap((p) => (p.dir ? [line(`M${X(p.at)} ${y}H${p.dir > 0 ? W - 5 : 5}`, 'curve'), line(p.dir > 0 ? `M${W - 11} ${y - 5}L${W - 4} ${y}L${W - 11} ${y + 5}` : `M11 ${y - 5}L4 ${y}L11 ${y + 5}`, 'curve'), ring(p.at, p.open)] : [line(`M${X(p.from)} ${y}H${X(p.to)}`, 'curve'), ring(p.from, p.openL), ring(p.to, p.openR)]))); };
    // The two ends of a graph; the middle is left open.
    const ends2 = (f) => { const arm = (x, up, s) => { const y = up ? 10 : 70; return [line(`M${60 + s * 14} 40Q${60 + s * 34} 40 ${x} ${y}`, 'curve'), line(up ? `M${x - 5} ${y + 7}L${x} ${y - 1}L${x + 5} ${y + 7}` : `M${x - 5} ${y - 7}L${x} ${y + 1}L${x + 5} ${y - 7}`, 'curve')]; }; return frame(120, 80, `A graph whose left end goes ${f.l ? 'up' : 'down'} and whose right end goes ${f.r ? 'up' : 'down'}`, line('M4 40H116', 'rail thin'), line('M60 3V77', 'rail thin'), ...arm(16, f.l, -1), ...arm(104, f.r, 1), text('?', 60, 45)); };
    const grid = (m) => el('table', { class: 'matrix' }, m.map((r) => el('tr', {}, r.map((v) => el('td', {}, minus(v))))));
    const matrices = (f) => { const [A, B] = f.items; return el('div', { class: 'matrices' }, f.k !== undefined && f.k !== null ? [el('span', {}, minus(f.k) + ' ×'), grid(A)] : [grid(A), el('span', {}, f.op), grid(B)]); };
    const pairs = (f) => el('table', { class: 'pairs' }, el('tr', {}, f.head.map((h) => el('th', { scope: 'col' }, h))), f.rows.map((r) => el('tr', {}, r.map((v) => el('td', {}, minus(v))))));
    const stems = (f) => el('table', { class: 'stems' }, f.rows.map(([s, l]) => el('tr', {}, el('th', { scope: 'row' }, s), el('td', {}, l.join('\u2002') || '\u00a0'))));
    return { math, sketch, intline, rays, ends2, matrices, pairs, stems };
  };
  // The answer pad gets one or two extra columns when a question needs more than one extra sign.
  PG.signName = { '-': 'minus', '+': 'plus', '/': 'slash', '.': 'dot', ',': 'comma', ':': 'colon', '(': 'open parenthesis', ')': 'close parenthesis', '²': 'squared', '³': 'cubed', '√': 'square root', 'π': 'pi', '⌫': 'delete' };
  PG.padKeys = (keys) => { const e = [...keys], cols = Math.ceil(e.length / 4), base = [['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9'], ['', '0', '⌫']]; return { cols: 3 + cols, keys: base.flatMap((r, i) => r.concat(Array.from({ length: cols }, (_, c) => e[c * 4 + i] || ''))) }; };
  PG.fromKeyboard = (k, extra) => { const other = { '^': '²', p: 'π', r: '√', X: 'x', '*': '' }[k]; return extra.includes(k) ? k : k === '^' && extra.includes('²') ? '^' : other && extra.includes(other) ? other : ''; };
})(typeof window !== 'undefined' ? window.PG : null);
