// Property tests for engine/figures.js and engine/geometry.js. Run alone: node practice/engine/test_figures.js [generator]; also run by test_generators.js.
// For every form 2,000 tasks. Answers are worked out from what is drawn: points and curves are read back from the paths, angles and sides are measured.
// Cannot see: whether labels overlap or a drawing is pleasant to read (look at it on a phone), or whether the wording is clear.
const assert = require('assert');
module.exports = (PG, K) => { // K: the kit of test_algebra.js
  const { typed, tapped, add, ev, run, listed, near, is, T: all } = K, T = {}, eq = assert.strictEqual, abs = Math.abs, F = PG.forms;
  const mine = (g, forms) => { add(g, forms); T[g] = all[g]; delete all[g]; }, S = (t) => t.stim.show, close = (a, b, d) => abs(a - b) <= d;
  const pairsIn = (s) => [...s.matchAll(/\((−?\d+),\s(−?\d+)\)/g)].map((m) => [ev(m[1]), ev(m[2])]), len = (A, B) => Math.hypot(A[0] - B[0], A[1] - B[1]);

  // ---- reading drawings back
  const real = (s, [x, y]) => [(x - s.grid.m) / s.grid.u + s.grid.lo, s.grid.hi - (y - s.grid.m) / s.grid.u];
  const curves = (s) => s.items.filter((i) => i[0] === 'p' && /^curve/.test(i[2])).map((i) => i[1].map((p) => real(s, p)));
  const dots = (s) => s.items.filter((i) => i[0] === 'c' && i[4] === 'dotted').map((i) => real(s, [i[1], i[2]]).map((v) => Math.round(v * 100) / 100));
  const inside = (p, pts) => { let hit = false; pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]; if (a[1] > p[1] !== b[1] > p[1] && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) hit = !hit; }); return hit; };
  const angle = ([V, P, Q]) => { const u = Math.atan2(P[1] - V[1], P[0] - V[0]), w = Math.atan2(Q[1] - V[1], Q[0] - V[0]), d = abs(u - w) * 180 / Math.PI; return d > 180 ? 360 - d : d; };
  const words = (s) => s.items.filter((i) => i[0] === 't' && i[5] !== 'num').map((i) => i[3]);
  // Every drawing: numbers inside the frame, all of them in the text description, nothing broken.
  const sound = (t, s, said) => { assert(s.alt && s.alt.length > 20 && !/undefined|NaN/.test(s.alt), said + ': description ' + s.alt); assert(!/undefined|NaN|null/.test(JSON.stringify(s.items)), said + ': broken drawing'); for (const i of s.items) { const pts = i[0] === 'p' ? i[1] : i[0] === 'd' ? [] : [[i[1], i[2]]]; for (const [x, y] of pts) assert(x >= -.5 && x <= s.w + .5 && y >= -.5 && y <= s.h + .5, `${said}: ${JSON.stringify(i)} lies outside ${s.w} × ${s.h}`); if (i[0] === 't') { const w = String(i[3]).length * 5.6, l = i[4] === 'middle' ? i[1] - w / 2 : i[4] === 'end' ? i[1] - w : i[1]; assert(l >= -3 && l + w <= s.w + 3 && i[2] >= 7 && i[2] <= s.h + 2, `${said}: the label ${i[3]} is cut off (${i[1]}, ${i[2]})`); } }
    for (const w of words(s)) if (/^\d/.test(w)) assert(s.alt.replace(' root 2', '√2').includes(w.replace('°', '')), `${said}: ${w} is drawn but not described: ${s.alt}`); };
  // To scale: each labelled angle has its size, all labelled sides have one common scale. The question mark stands for the answer.
  const scaled = (t, o) => { const s = S(t), said = `${t.gen}.${t.features.form} seed ${t.seed}`; for (const c of s.corners || []) { const want = c[3] === 'square' ? 90 : c[3] === '?' ? (o && o.angle ? o.angle(t) : ev(t.answer)) : /°/.test(c[3]) ? parseFloat(c[3]) : null; if (want !== null) assert(close(angle(c), want, .6), `${said}: ${c[3]} is drawn as ${angle(c)}, not ${want}`); }
    const r = (s.sides || []).map(([A, B, l]) => len(A, B) / (l === '?' ? ev(t.answer) : /^\d/.test(l) ? ev(l) : NaN)).filter((v) => !Number.isNaN(v)); if (r.length) assert(Math.max(...r) / Math.min(...r) < 1.03, `${said}: sides are not to one scale ${r}`); };
  const G = (g, form, find, miss, o) => { const ts = typed(g, form, {}, find, miss, o); for (const t of ts.slice(0, 700)) if (S(t) && S(t).items) { sound(t, S(t), `${g}.${form} seed ${t.seed}`); if (!(o && o.free)) scaled(t, o); } return ts; };

  // Found in review: a label must stand where it belongs, not on a line or on another label.
  T.labels = () => { const seg = (s) => s.items.filter((i) => i[0] === 'p' && ['drawn', 'curve', 'curve two'].includes(i[2])).flatMap((i) => i[1].map((p, k) => [p, i[1][(k + 1) % i[1].length]]).slice(0, i[3] ? undefined : -1)), boxes = (s) => s.items.filter((i) => i[0] === 't' && i[5] !== 'num').map(([, x, y, l]) => ({ x, y: y - 4, w: 2.6 * l.length, l }));
    const onLine = (W, [A, B]) => W.some((a) => range41.some((k) => abs(A[0] + (B[0] - A[0]) * k - a.x) < a.w && abs(A[1] + (B[1] - A[1]) * k - a.y) < 3)), range41 = Array.from({ length: 41 }, (_, k) => k / 40);
    const clear = (g, f) => { const ts = run(g, { forms: [f] }), n = ts.filter((t) => { const W = boxes(S(t)); return W.some((a, i) => W.slice(i + 1).some((b) => abs(a.x - b.x) < a.w + b.w && abs(a.y - b.y) < 9)) || seg(S(t)).some((l) => onLine(W, l)); }).length; assert(n / ts.length <= .002, `${g}.${f}: a label stands on a line or a label in ${n} of ${ts.length}`); };
    for (const [g, f] of [['angleRule', 'triangle'], ['angleRule', 'quad'], ['rightTri', 'altitude'], ['rightTri', 'sin'], ['areaOf', 'triangle'], ['areaOf', 'rhombus'], ['solid', 'pyramidSurface'], ['solid', 'prism'], ['similar', 'side'], ['similar', 'factor']]) clear(g, f);
    for (const f of ['sin', 'cos', 'tan']) for (const t of run('rightTri', { forms: [f] })) { const V = S(t).corners.find((c) => c[3] === 'A')[0], l = S(t).items.find((i) => i[3] === 'A'); assert(len(V, [l[1], l[2] - 4]) < 14, `rightTri.${f} seed ${t.seed}: the A stands ${len(V, [l[1], l[2] - 4])} away from its corner`); }
    for (const t of run('areaOf', { forms: ['trapezoid'] })) assert(S(t).items.some((i) => i[0] === 'p' && i[2] === 'rail'), 'the height has no right angle'); };
  // A question that comes back only turned or mirrored is the same question. Rounds of 8, drawn as runner.js draws them.
  T.repeats = () => { for (const [g, f] of [['rightTri', 'hyp'], ['rightTri', 'sin'], ['angleRule', 'complement'], ['angleRule', 'inscribed'], ['areaOf', 'sector'], ['similar', 'centroid'], ['similar', 'midsegment'], ['congruent', 'rule']]) { let s = 0; for (let round = 0; round < 150; round++) { const seen = new Set(), told = new Set(); for (let i = 0; i < 8; i++) { let t, k; for (let j = 0; j < 60; j++) { t = PG.gen(g, { forms: [f] }, s++); k = PG.sameQuestion(t); if (!seen.has(k)) break; } assert(!seen.has(k), `${g}.${f}: fewer than 8 questions`); seen.add(k); const w = t.say.key + (g === 'congruent' ? JSON.stringify(t.features) : f === 'hyp' ? words(S(t)).slice().sort() : S(t).alt + JSON.stringify(t.say.vars)); assert(!told.has(w), `${g}.${f}: the same question twice in a round: ${w}`); told.add(w); } } }
    const a = PG.gen('point', { forms: ['read'] }, 1), b = PG.gen('point', { forms: ['read'] }, 2); assert(PG.sameQuestion(a) !== PG.sameQuestion(b)); };
  T.decimals = () => { for (const [g, f] of [['segment', 'midpoint'], ['movePoint', 'dilate']]) for (const t of run(g, { forms: [f] }, 300)) { const v = t.answer.replace(/(-?\d+)\/(\d+)/g, (m, n, d) => n / d); assert([...v].every((c) => /\d/.test(c) || t.keys.includes(c)) && PG.same(t, v), `${g}.${f}: ${v}`); }
    for (const t of run('lineEq', { forms: ['parallel'] })) assert(!/\d\/\dx/.test(t.say.vars.l), `${t.say.vars.l} can be read as a fraction with x below`); };

  // ---- points
  const at = (t) => { const p = dots(S(t)); assert.deepStrictEqual(p, S(t).points.map((v) => v.slice(0, 2))); return p; };
  mine('point', {
    read: (f) => G('point', f, (t) => at(t)[0], (t) => { const [x, y] = at(t)[0]; return { 'swaps-x-and-y': [[y, x]], 'loses-the-minus': [[abs(x), abs(y)]], 'takes-the-wrong-sign': [[-x, y]] }; }, { fresh: 60 }),
    quadrant: (f) => G('point', f, (t) => { const [x, y] = pairsIn(t.say.vars.p)[0], turn = (Math.atan2(y, x) * 180 / Math.PI + 360) % 360; return Math.floor(turn / 90) + 1; }, (t) => { const n = +t.answer; return { 'counts-the-quadrants-clockwise': [[1, 4, 3, 2][n - 1]], 'mixes-up-two-quadrants': [1, 2, 3, 4].filter((k) => k !== n) }; }),
    pick: (f) => { for (const t of tapped('point', f, {}, (t, o, i) => { const p = at(t); eq(S(t).points[i][2], o.value); return String(p[i]) === String(pairsIn(t.say.vars.p)[0]); }, { drawn: true })) { sound(t, S(t), 'point.pick ' + t.seed); const w = pairsIn(t.say.vars.p)[0], p = at(t); t.options.forEach((o, i) => { if (o.error === 'swaps-x-and-y') eq(abs(p[i][0]), abs(w[1])); if (o.error === 'takes-the-wrong-sign') eq(abs(p[i][0]), abs(w[0])); }); } },
  });
  const Mv = (go, miss) => (f) => G('movePoint', f, (t) => go(at(t)[0], t), (t) => miss(at(t)[0], t), { fresh: 60 }), turn = ([x, y], d) => { const a = d * Math.PI / 180; return [Math.round(x * Math.cos(a) - y * Math.sin(a)), Math.round(x * Math.sin(a) + y * Math.cos(a))]; }, step = (t) => { const v = t.say.vars; return [+v.a * (v.h === 'left' ? -1 : 1), +v.b * (v.v === 'down' ? -1 : 1)]; };
  mine('movePoint', {
    translate: Mv(([x, y], t) => { const [a, b] = step(t); return [x + a, y + b]; }, ([x, y], t) => { const [a, b] = step(t); return { 'goes-the-wrong-way': [[x - a, y - b]], 'swaps-x-and-y': [[x + b, y + a]], 'loses-the-minus': [[x + abs(a), y + abs(b)]] }; }),
    reflectX: Mv(([x, y]) => [x, -y], ([x, y]) => ({ 'mixes-up-the-two-axes': [[-x, y]], 'changes-both-signs': [[-x, -y]], 'swaps-x-and-y': [[y, x]] })),
    reflectY: Mv(([x, y]) => [-x, y], ([x, y]) => ({ 'mixes-up-the-two-axes': [[x, -y]], 'changes-both-signs': [[-x, -y]], 'swaps-x-and-y': [[y, x]] })),
    reflectDiagonal: Mv(([x, y]) => turn([x, -y], 90) /* a turn after a flip */, ([x, y]) => ({ 'mixes-up-the-two-axes': [[-x, y], [x, -y]], 'changes-both-signs': [[-y, -x], [-x, -y]] })),
    quarterTurn: Mv((p) => turn(p, 90), (p) => ({ 'turns-the-wrong-way': [turn(p, -90)], 'swaps-x-and-y': [[p[1], p[0]]], 'turns-too-far': [turn(p, 180)] })),
    halfTurn: Mv((p) => turn(p, 180), (p) => ({ 'changes-one-sign-only': [[-p[0], p[1]]], 'swaps-x-and-y': [[p[1], p[0]]], 'turns-not-far-enough': [turn(p, 90)] })),
    dilate: Mv((p, t) => p.map((v) => v * ev(t.say.vars.k)), ([x, y], t) => { const k = ev(t.say.vars.k); return { 'adds-instead-of-multiplying': [[x + k, y + k]], 'changes-one-number-only': [[x * k, y]], 'divides-instead-of-multiplying': [[x / k, y / k]] }; }),
  });
  const two = (t) => { const v = [t.say.vars.a, t.say.vars.b].map((s) => pairsIn(s)[0]); if (S(t)) assert.deepStrictEqual(at(t), v); return v; }, D = (miss, o) => (f) => G('segment', f, (t) => len(...two(t)), (t) => { const [a, b] = two(t), x = abs(a[0] - b[0]), y = abs(a[1] - b[1]); return miss(x, y); }, o);
  mine('segment', {
    midpoint: (f) => G('segment', f, (t) => { const [a, b] = two(t); return [a[0] + (b[0] - a[0]) / 2, a[1] + (b[1] - a[1]) / 2]; }, (t) => { const [a, b] = two(t); return { 'halves-the-difference': [[(b[0] - a[0]) / 2, (b[1] - a[1]) / 2]], 'forgets-to-halve': [[a[0] + b[0], a[1] + b[1]]], 'swaps-x-and-y': [[(a[1] + b[1]) / 2, (a[0] + b[0]) / 2]] }; }),
    distance: D((x, y) => ({ 'walks-along-the-grid': [x + y], 'forgets-the-root': [x * x + y * y], 'takes-one-direction-only': [Math.max(x, y)] }), { slack: .2 }),
    distanceRoot: D((x, y) => ({ 'walks-along-the-grid': [x + y], 'forgets-the-root': [x * x + y * y] }), { slack: .08 }),
  });

  // ---- lines: slope and height from two places, wherever the line is given
  const lineOf = (t) => { const s = S(t); let P; if (s.grid) { const [l] = curves(s), a = l[0], b = l[l.length - 1]; P = at(t); for (const p of P) assert(close(a[1] + (b[1] - a[1]) * (p[0] - a[0]) / (b[0] - a[0]), p[1], .01), 'the marked point is not on the line'); } else if (s.rows) { P = s.rows.map((r) => r.map((v) => ev(v))); const m = (P[1][1] - P[0][1]) / (P[1][0] - P[0][0]); P.forEach(([x, y]) => assert(near(y, P[0][1] + m * (x - P[0][0])))); } else if (/^y =/.test(s.lines[0])) { const f = (x) => ev(s.lines[0].slice(4), { x }); P = [[0, f(0)], [1, f(1)]]; } else if (/=/.test(s.lines[0])) { const [l, r] = s.lines[0].split(' = '), y = (x) => { const c = ev(l, { x, y: 0 }), d = ev(l, { x, y: 1 }) - c; return (ev(r) - c) / d; }; P = [[0, y(0)], [1, y(1)]]; } else P = pairsIn(s.lines[0]); const m = (P[1][1] - P[0][1]) / (P[1][0] - P[0][0]); return { P, m, b: P[0][1] - m * P[0][0] }; };
  const Sl = (find, miss, o) => (f) => G('slope', f, (t) => find(lineOf(t)), (t) => miss(lineOf(t), t.features), o), std = ({ m }, { a }) => ({ 'takes-the-wrong-sign': [-m], 'reads-the-number-before-x': [a], 'divides-run-by-rise': [1 / m] });
  mine('slope', {
    graph: Sl((l) => l.m, ({ m, b }) => ({ 'divides-run-by-rise': [1 / m], 'takes-the-wrong-sign': [-m], 'gives-the-y-intercept': [b] }), { fresh: 100, slack: .08 }),
    points: Sl((l) => l.m, ({ m, P: [p, q] }) => ({ 'divides-run-by-rise': [1 / m], 'takes-the-wrong-sign': [-m], 'adds-instead-of-subtracting': [(p[1] + q[1]) / (p[0] + q[0])], 'gives-the-rise-only': [q[1] - p[1]] }), { slack: .08 }),
    table: Sl((l) => l.m, ({ m, P }) => ({ 'gives-the-rise-only': [P[1][1] - P[0][1]], 'divides-run-by-rise': [1 / m], 'takes-the-wrong-sign': [-m], 'gives-the-y-intercept': [P[0][1]] }), { slack: .08 }),
    equation: Sl((l) => l.m, ({ m, b }) => ({ 'gives-the-y-intercept': [b], 'loses-the-sign-in-front': [-m] }), { slack: .08 }),
    standard: Sl((l) => l.m, std), parallel: Sl((l) => l.m, (l, f) => Object.assign(std(l, f), { 'mixes-up-parallel-and-perpendicular': [-1 / l.m], 'divides-run-by-rise': undefined }), { rare: ['divides-run-by-rise'] }),
    perpendicular: Sl(({ m }) => { const a = Math.atan(m) + Math.PI / 2; return Math.tan(a); }, ({ m }) => ({ 'flips-but-keeps-the-sign': [1 / m], 'changes-the-sign-but-does-not-flip': [-m], 'mixes-up-parallel-and-perpendicular': [m] }), { slack: .08 }),
    yIntercept: Sl((l) => l.b, ({ m, b }, { c }) => ({ 'mixes-up-the-two-intercepts': [-b / m], 'stops-one-step-early': [c], 'takes-the-wrong-sign': [-b] }), { slack: .08 }),
    xStandard: Sl(({ m, b }) => -b / m, ({ m, b }, { c }) => ({ 'mixes-up-the-two-intercepts': [b], 'takes-the-wrong-sign': [b / m], 'stops-one-step-early': [c] }), { slack: .08 }),
    xIntercept: Sl(({ m, b }) => -b / m, ({ m, b }) => ({ 'mixes-up-the-two-intercepts': [b], 'takes-the-wrong-sign': [b / m], 'stops-one-step-early': [-b] }), { slack: .08 }),
  });
  const L = (m, b) => (x) => m * x + b, Le = (get, miss, o) => (f) => G('lineEq', f, (t) => { const l = get(t); return L(l.m, l.b); }, (t) => { const l = get(t), { m, b } = l, [x, y] = l.P[0]; return Object.assign({ 'swaps-slope-and-intercept': [L(b, m)], 'takes-the-point-as-the-intercept': [L(m, y)] }, miss(l, x, y, t)); }, Object.assign({ rare: ['swaps-slope-and-intercept', 'takes-the-point-as-the-intercept'] }, o));
  const spot = (perp) => (t) => { const v = t.say.vars, p = pairsIn(v.p)[0]; let m = v.m !== undefined ? ev(v.m) : ev(v.l.replace(/\s/g, ' ').slice(4), { x: 1 }) - ev(v.l.replace(/\s/g, ' ').slice(4), { x: 0 }); const o = m, c = v.l && ev(v.l.replace(/\s/g, ' ').slice(4), { x: 0 }); if (perp) m = -1 / m; return { m, b: p[1] - m * p[0], P: [p], o, c }; };
  mine('lineEq', {
    graph: Le(lineOf, ({ m, b }) => ({ 'takes-the-wrong-sign': [L(-m, b)], 'divides-run-by-rise': [L(1 / m, b)] }), { fresh: 80 }),
    points: Le(lineOf, ({ m }, x, y) => ({ 'takes-the-wrong-sign': [L(-m, y + m * x)] })), pointSlope: Le(spot(), ({ m }, x, y) => ({ 'takes-the-wrong-sign': [L(m, y + m * x)] })),
    table: Le(lineOf, ({ m, P }, x, y) => { const r = P[1][1] - P[0][1]; return { 'gives-the-rise-only': [L(r, y - r * x)] }; }),
    parallel: Le(spot(), ({ m, c }, x, y) => ({ 'keeps-the-old-intercept': [L(m, c)], 'takes-the-wrong-sign': [L(-m, y + m * x)] })),
    perpendicular: Le(spot(true), ({ m, o, c }, x, y) => ({ 'mixes-up-parallel-and-perpendicular': [L(o, y - o * x)], 'flips-but-keeps-the-sign': [L(-m, y + m * x)], 'keeps-the-old-intercept': [L(m, c)] })),
  });

  // ---- graphs to choose from: does the drawn curve obey the formula?
  const obeys = (s, f) => curves(s).length > 0 && curves(s).every((c) => c.every(([x, y]) => close(f(x), y, .06))), Gp = (right) => (f) => { for (const t of tapped('graphPick', f, {}, (t, o) => right(o.face, S(t).lines[0]), { drawn: true })) t.options.forEach((o) => sound(t, o.face, `graphPick.${f} ${t.seed}`)); }, plainFit = Gp((s, l) => obeys(s, (x) => ev(l.slice(4), { x })));
  mine('graphPick', { line: plainFit, parabola: plainFit, exponential: plainFit,
    region: Gp((s, l) => { const [, op, r] = /^y (.) (.*)$/.exec(l), f = (x) => ev(r, { x }), poly = s.items.find((i) => i[2] === 'half')[1].map((p) => real(s, p)); assert(obeys(s, f)); const above = inside([.03, f(.03) + .7], poly), below = inside([.03, f(.03) - .7], poly); assert(above !== below); return above === /[>≥]/.test(op) && s.items.some((i) => i[2] === 'curve dash') === /[<>]/.test(op); }) });
  mine('curveRead', {
    vertex: (f) => G('curveRead', f, (t) => { const c = curves(S(t))[0], y = c.map((p) => p[1]), at2 = (v) => { const i = y.indexOf(v); return i > 0 && i < y.length - 1 ? c[i] : null; }; return (at2(Math.min(...y)) || at2(Math.max(...y))).map((v) => Math.round(v * 100) / 100); }, (t, { a, h, k }) => ({ 'swaps-x-and-y': [[k, h]], 'takes-the-wrong-sign': [[-h, k]], 'gives-the-y-intercept': [[0, a * h * h + k]] }), { fresh: 100 }),
    zeros: (f) => G('curveRead', f, (t) => curves(S(t)).flat().filter((p) => close(p[1], 0, .002)).map((p) => Math.round(p[0] * 100) / 100), (t, { r, s }) => ({ 'takes-the-wrong-sign': [[-r, -s]], 'finds-one-answer-only': [[r], [s]], 'gives-the-middle-only': [[(r + s) / 2]] }), { fresh: 30, slack: .1 }),
    cross: (f) => G('curveRead', f, (t) => { const [a, b] = curves(S(t)).map((c) => { const p = c[0], q = c[c.length - 1], m = (q[1] - p[1]) / (q[0] - p[0]); return [m, p[1] - m * p[0]]; }), x = (b[1] - a[1]) / (a[0] - b[0]); return [x, a[0] * x + a[1]].map((v) => Math.round(v * 50) / 50); }, (t, { x, y, m }) => ({ 'swaps-x-and-y': [[y, x]], 'takes-the-wrong-sign': [[-x, y]], 'gives-the-y-intercept': [[0, y - m[0] / m[1] * x]] })),
  });
  const holds = (l, [x, y]) => { const [, op, r] = /^y (.) (.*)$/.exec(l), v = ev(r, { x }); return { '<': y < v, '>': y > v, '≤': y <= v, '≥': y >= v }[op]; }, Rg = (f) => { for (const t of tapped('region', f, {}, (t, o) => S(t).lines.every((l) => holds(l, pairsIn(o.value)[0])), { length: .15 })) for (const o of t.options) { const p = pairsIn(o.value)[0], n = S(t).lines.filter((l) => holds(l, p)).length; if (o.error === 'checks-one-condition-only') eq(n, 1); if (o.error === 'takes-the-wrong-side') eq(n, 0); if (o.error === 'swaps-x-and-y') assert(holds(S(t).lines[0], [p[1], p[0]])); if (o.error === 'counts-a-point-on-the-border') assert(near(p[1], ev(S(t).lines[0].slice(4), { x: p[0] }))); } };
  mine('region', { one: Rg, two: Rg });
  const func = (s) => { const m = {}; return pairsIn(s).every(([x, y]) => { if (x in m) return m[x] === y; m[x] = y; return true; }); };
  mine('isFunction', { is: (f) => tapped('isFunction', f, {}, (t, o) => { eq(new Set(o.value.match(/\([^)]*\)/g)).size, 4); return func(o.value); }), isNot: (f) => tapped('isFunction', f, {}, (t, o) => !func(o.value)) });

  // ---- angles: the numbers come from the labels, the size of the unknown angle is measured by scaled()
  const lab = (t) => ((S(t) || {}).corners || []).filter((c) => /^\d/.test(c[3])).map((c) => parseFloat(c[3])), other = (n) => (n < 90 ? 90 - n : 360 - n), A = (find, miss, o) => (f) => G('angleRule', f, (t) => find(lab(t), t), (t) => miss(lab(t), t), o);
  const equal = A(([a]) => a, ([a]) => ({ 'takes-the-neighbor-angle': [180 - a], 'uses-the-wrong-total': [other(a)] }));
  mine('angleRule', {
    complement: A(([a]) => 90 - a, ([a]) => ({ 'uses-the-wrong-total': [180 - a], 'thinks-the-parts-are-equal': [a] }), { fresh: 100 }),
    supplement: A(([a]) => 180 - a, ([a]) => ({ 'uses-the-wrong-total': [other(a)], 'thinks-the-parts-are-equal': [a] })),
    vertical: equal, corresponding: equal, alternate: equal,
    around: A(([a, b]) => 360 - a - b, ([a, b]) => ({ 'uses-the-wrong-total': [180 - a - b], 'forgets-to-subtract': [a + b], 'leaves-one-out': [360 - a, 360 - b] }), { rare: ['uses-the-wrong-total'] }),
    triangle: A(([a, b]) => 180 - a - b, ([a, b]) => ({ 'forgets-to-subtract': [a + b], 'uses-the-wrong-total': [360 - a - b], 'leaves-one-out': [180 - a, 180 - b] })),
    exterior: A(([a, b]) => 180 - (180 - a - b), ([a, b]) => ({ 'gives-the-angle-inside': [180 - a - b], 'leaves-one-out': [180 - a, 180 - b] })),
    isoTop: A(([a]) => 180 - a - a, ([a]) => ({ 'leaves-one-out': [180 - a], 'thinks-all-angles-are-equal': [a], 'mixes-up-top-and-base-angle': [(180 - 2 * a) / 2] }), { fresh: 100 }),
    isoBase: A(([a]) => (180 - a) / 2, ([a]) => ({ 'forgets-to-halve': [180 - a], 'thinks-all-angles-are-equal': [a], 'mixes-up-top-and-base-angle': [180 - 2 * a] }), { fresh: 100 }),
    sameSide: A(([a]) => 180 - a, ([a]) => ({ 'thinks-the-angles-are-equal': [a], 'uses-the-wrong-total': [abs(90 - a), 360 - a] })),
    quad: A((v) => 360 - v[0] - v[1] - v[2], (v) => { const s = v[0] + v[1] + v[2]; return { 'forgets-to-subtract': [s], 'uses-the-wrong-total': [540 - s], 'leaves-one-out': [360 - v[0] - v[1]] }; }),
    parallelogram: A(([a], t) => (t.features.opp ? a : 180 - a), ([a], t) => ({ 'takes-the-neighbor-angle': [180 - a], 'thinks-the-angles-are-equal': [a], 'uses-the-wrong-total': [other(a)] })),
    sumOf: A((v, t) => { let s = 180; for (let k = 3; k < +t.say.vars.n; k++) s += 180; return s; }, (v, t) => { const n = +t.say.vars.n; return { 'forgets-to-take-two-away': [n * 180], 'cuts-off-by-one': [(n - 1) * 180], 'uses-the-wrong-total': [(n - 2) * 90], 'thinks-every-sum-is-the-same': [360] }; }, { fresh: 14, slack: .08 }),
    each: A((v, t) => 180 - 360 / +t.say.vars.n, (v, t) => { const n = +t.say.vars.n; return { 'gives-the-angle-outside': [360 / n], 'stops-one-step-early': [n * 180 - 360], 'forgets-to-take-two-away': [180 / n] }; }, { fresh: 10, slack: .1 }),
    inscribed: A(([c]) => c / 2, ([c]) => ({ 'thinks-the-angles-are-equal': [c], 'doubles-instead-of-halving': [2 * c], 'uses-the-wrong-total': [180 - c] })),
    central: A(([n]) => n * 2, ([n]) => ({ 'thinks-the-angles-are-equal': [n], 'halves-instead-of-doubling': [n / 2], 'uses-the-wrong-total': [180 - n] })),
    semicircle: A(([a]) => 90 - a, ([a]) => ({ 'leaves-one-out': [180 - a], 'thinks-the-angles-are-equal': [a], 'thinks-the-other-two-are-equal': [90 - a / 2] }), { fresh: 90 }),
    tangent: A(([a]) => 90 - a, ([a]) => ({ 'leaves-one-out': [180 - a], 'thinks-the-angles-are-equal': [a], 'thinks-the-other-two-are-equal': [90 - a / 2] }), { fresh: 30 }),
    bisector: A((v, t) => (t.say.key.endsWith('Half') ? t.say.vars.a / 2 : v[0] * 2), (v, t) => { const h = t.say.key.endsWith('Half'), a = h ? +t.say.vars.a : v[0]; return h ? { 'forgets-to-halve': [a], 'doubles-instead-of-halving': [2 * a] } : { 'forgets-to-double': [a], 'halves-instead-of-doubling': [a / 2] }; }, { rare: ['forgets-to-halve', 'doubles-instead-of-halving', 'forgets-to-double', 'halves-instead-of-doubling'] }),
  });

  // ---- right triangles. sides: [end, end, label]; the longest side is the one drawn longest
  const sides = (t) => S(t).sides.map(([P, Q, l]) => ({ l, v: /^\d/.test(l) ? ev(l) : null, d: len(P, Q), P, Q })), byLength = (t) => sides(t).sort((a, b) => b.d - a.d), M = (find, miss, o) => (f) => G('rightTri', f, find, miss, o);
  const legs = (t) => { const s = sides(t), sq = S(t).corners.find((c) => c[3] === 'square')[0], hyp = s.find((x) => len(x.P, sq) > 1 && len(x.Q, sq) > 1); return { hyp, legs: s.filter((x) => x !== hyp) }; }, trig = (fn) => M((t) => { const c = S(t).corners.find((k) => k[3] === 'A'), v = Math[fn](angle(c) * Math.PI / 180); const w = sides(t).map((x) => x.v); for (const p of w) for (const q of w) if (close(p / q, v, .004)) return p / q; }, (t) => { const c = S(t).corners.find((k) => k[3] === 'A')[0], { hyp, legs: l } = legs(t), h = hyp.v, near2 = l.find((x) => len(x.P, c) < 1 || len(x.Q, c) < 1).v, op = l.find((x) => x.v !== near2).v; return fn === 'tan' ? { 'turns-the-fraction-upside-down': [near2 / op], 'mixes-up-two-ratios': [op / h] } : fn === 'sin' ? { 'mixes-up-opposite-and-adjacent': [near2 / h], 'mixes-up-two-ratios': [op / near2], 'turns-the-fraction-upside-down': [h / op] } : { 'mixes-up-opposite-and-adjacent': [op / h], 'mixes-up-two-ratios': [op / near2], 'turns-the-fraction-upside-down': [h / near2] }; }, { slack: .15, fresh: 60 });
  mine('rightTri', {
    hyp: M((t) => { const [a, b] = legs(t).legs; return Math.hypot(a.v, b.v); }, (t) => { const [a, b] = legs(t).legs.map((x) => x.v); return { 'adds-the-sides': [a + b], 'forgets-the-root': [a * a + b * b], 'doubles-instead-of-squaring': [2 * a + 2 * b] }; }, { slack: .1, fresh: 80 }),
    leg: M((t) => { const { hyp, legs: l } = legs(t); return Math.sqrt(hyp.v ** 2 - l.find((x) => x.v).v ** 2); }, (t) => { const { hyp, legs: l } = legs(t), a = l.find((x) => x.v).v, c = hyp.v; return { 'subtracts-the-sides': [c - a], 'takes-the-longest-side-for-a-short-one': [Math.sqrt(c * c + a * a)], 'forgets-the-root': [c * c - a * a] }; }, { slack: .1, fresh: 80 }),
    hypRoot: M((t) => { const [a, b] = legs(t).legs; return Math.hypot(a.v, b.v); }, (t) => { const [a, b] = legs(t).legs.map((x) => x.v); return { 'adds-the-sides': [a + b], 'forgets-the-root': [a * a + b * b], 'doubles-instead-of-squaring': [Math.sqrt(2 * a + 2 * b)] }; }, { slack: .1 }),
    half45: M((t) => { const s = sides(t), g = s.find((x) => x.v !== null), w = s.find((x) => x.v === null); return g.v * Math.SQRT2 ** Math.sign(Math.round((w.d / g.d - 1) * 10)); }, (t) => { const g = sides(t).find((x) => x.v !== null).v, back = /√/.test(sides(t).find((x) => x.v !== null).l); return back ? { 'multiplies-instead-of-dividing': [g * Math.SQRT2], 'thinks-all-sides-are-equal': [g] } : { 'doubles-instead': [2 * g], 'mixes-up-the-two-special-triangles': [g * Math.sqrt(3)], 'thinks-all-sides-are-equal': [g] }; }),
    half30: M((t) => { const s = sides(t), g = s.find((x) => x.v !== null), w = s.find((x) => x.v === null), r = w.d / g.d; return g.v * [2, .5, Math.sqrt(3)].find((k) => close(k, r, .02)); }, (t) => { const s = sides(t), g = s.find((x) => x.v !== null), r = s.find((x) => x.v === null).d / g.d; return r < 1 ? { 'mixes-up-two-sides': [g.v * Math.sqrt(3) / 2], 'multiplies-instead-of-dividing': [2 * g.v] } : { 'mixes-up-two-sides': [2 * g.v, g.v * Math.sqrt(3)], 'mixes-up-the-two-special-triangles': [g.v * Math.SQRT2] }; }, { rare: ['multiplies-instead-of-dividing', 'mixes-up-the-two-special-triangles'] }),
    sin: trig('sin'), cos: trig('cos'), tan: trig('tan'),
    altitude: M((t) => { const [p, q] = sides(t).filter((x) => x.v).map((x) => x.v); return Math.sqrt(p * q); }, (t) => { const [p, q] = sides(t).filter((x) => x.v).map((x) => x.v); return { 'takes-the-middle-instead': [(p + q) / 2], 'forgets-the-root': [p * q], 'adds-the-sides': [p + q] }; }, { fresh: 70, slack: .08 }),
  });
  const len3 = (o) => o.value.split(', ').map(Number).sort((a, b) => a - b);
  mine('triangleCheck', {
    possible: (f) => { for (const t of tapped('triangleCheck', f, {}, (t, o) => { const [a, b, c] = len3(o); return (a + b + c) * (a + b - c) > 0; }, { length: .15 })) for (const o of t.options) { const [a, b, c] = len3(o); if (o.error === 'counts-a-flat-triangle') eq(a + b, c); if (o.error === 'adds-the-wrong-two-sides') assert(a + b < c && a + c > b); } },
    right: (f) => { for (const t of tapped('triangleCheck', f, {}, (t, o) => { const [a, b, c] = len3(o); return Math.hypot(a, b) === c || a * a + b * b === c * c; }, { length: .15 })) for (const o of t.options) { const [a, b, c] = len3(o); if (o.error === 'adds-without-squaring') eq(a + b, c); if (o.error === 'goes-by-equal-steps') eq(b - a, c - b); if (o.error === 'takes-close-for-equal') assert([-1, 1].some((d) => a * a + b * b === (c + d) ** 2)); } },
  });

  // ---- area: measured on the drawing (its area over the square of its scale), so formula and drawing check each other
  const shoe = (p) => abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2, body = (t) => S(t).items.find((i) => i[0] === 'p' && i[3])[1], measured = (t) => { const s = sides(t)[0], a = shoe(body(t)) / (s.d / s.v) ** 2; return a; };
  const Ar = (find, miss, o) => (f) => G('areaOf', f, (t) => { const n = find(sides(t).map((x) => x.v), t); assert(close(measured(t) / n, 1, .02), `areaOf.${f} seed ${t.seed}: measured ${measured(t)}, worked out ${n}`); return n; }, (t) => miss(sides(t).map((x) => x.v), t), o), PI = Math.PI;
  const rOf = (t) => { const [k, v] = S(t).shown; return k === 'd' ? v / 2 : v; }, wide = (t) => S(t).shown[0] === 'd', Ci = (find, miss) => (f) => G('areaOf', f, (t) => find(rOf(t)), (t) => miss(rOf(t), wide(t)), { fresh: 35, slack: .08 });
  const slice = (t) => { const s = S(t), d = /M100 80L([\d.-]+) ([\d.-]+)A62 62 0 (\d) 0 ([\d.-]+) ([\d.-]+)Z/.exec(s.items.map((i) => i[1]).join(' ')).slice(1).map(Number), a = angle([[100, 80], [d[0], d[1]], [d[3], d[4]]]), whole = d[2] ? 360 - a : a, r = +words(s).find((w) => !/°/.test(w)), said = parseFloat(words(s).find((w) => /°/.test(w))); assert(close(whole, said, .5), `slice drawn ${whole}, labelled ${said}`); return [said / 360, r]; }, Sc = (find, miss) => (f) => G('areaOf', f, (t) => find(...slice(t)), (t) => miss(...slice(t)), { fresh: 60, slack: .08 });
  mine('areaOf', {
    triangle: Ar(([b, h]) => b * h / 2, ([b, h, s]) => ({ 'forgets-to-halve': [b * h], 'takes-the-slanted-side-for-the-height': [b * s / 2], 'adds-instead-of-multiplying': [b + h] })),
    parallelogram: Ar(([b, h]) => b * h, ([b, h, s]) => ({ 'takes-the-slanted-side-for-the-height': [b * s], 'goes-around-instead': [2 * b + 2 * s], 'halves-without-reason': [b * h / 2] }), { slack: .1, fresh: 70 }),
    trapezoid: Ar(([a, b, h]) => (a + b) / 2 * h, ([a, b, h]) => ({ 'forgets-to-halve': [(a + b) * h], 'uses-one-of-the-two-sides': [a * h, b * h], 'multiplies-instead-of-adding': [a * b * h] })),
    rhombus: Ar(([d, e]) => d * e / 2, ([d, e]) => ({ 'forgets-to-halve': [d * e], 'halves-twice': [d * e / 4], 'adds-instead-of-multiplying': [d + e] })),
    regular: Ar(([s, a], t) => t.features.k * s * a / 2, ([s, a], t) => { const p = t.features.k * s; return { 'forgets-to-halve': [p * a], 'counts-one-part-only': [s * a / 2], 'goes-around-instead': [p] }; }, { fresh: 30, slack: .08 }),
    circle: Ci((r) => PI * r * r, (r, w) => ({ 'mixes-up-area-and-circumference': [2 * PI * r], 'takes-the-diameter-for-the-radius': [PI * (2 * r) ** 2], 'takes-the-radius-for-the-diameter': [PI * (r / 2) ** 2], 'drops-the-pi': [r * r] })),
    circumference: Ci((r) => 2 * PI * r, (r) => ({ 'mixes-up-area-and-circumference': [PI * r * r], 'takes-the-diameter-for-the-radius': [4 * PI * r], 'takes-the-radius-for-the-diameter': [PI * r], 'drops-the-pi': [2 * r] })),
    sector: Sc((k, r) => k * PI * r * r, (k, r) => ({ 'takes-the-whole-circle': [PI * r * r], 'mixes-up-area-and-circumference': [k * 2 * PI * r], 'uses-half-a-turn-as-the-whole': [2 * k * PI * r * r] })),
    arc: Sc((k, r) => k * 2 * PI * r, (k, r) => ({ 'takes-the-whole-circle': [2 * PI * r], 'mixes-up-area-and-circumference': [k * PI * r * r], 'takes-the-radius-for-the-diameter': [k * PI * r] })),
  });
  // Solids: the numbers come from the labels; volumes of cone, pyramid and ball by adding thin slices.
  const slices = (h, area) => { const n = 2000; let v = 0; for (let i = 0; i < n; i++) v += area((i + .5) / n * h) * h / n; return v; }, snap = (v, t) => { const a = ev(t.answer); return close(v / a, 1, 1e-5) ? a : v; }, So = (find, miss, o) => (f) => G('solid', f, (t) => { const l = S(t).labels; for (const v of Object.values(l)) assert(words(S(t)).includes(String(v)), 'label ' + v); return snap(find(l), t); }, (t) => miss(S(t).labels), Object.assign({ slack: .12, fresh: 60 }, o)), up = (l) => Math.sqrt(l.l ** 2 - l.r ** 2);
  mine('solid', {
    box: So(({ l, w, h }) => l * w * h, ({ l, w, h }) => ({ 'mixes-up-volume-and-surface': [2 * (l * w + l * h + w * h)], 'adds-instead-of-multiplying': [l + w + h], 'leaves-one-length-out': [l * h] })),
    boxSurface: So(({ l, w, h }) => 2 * l * w + 2 * l * h + 2 * w * h, ({ l, w, h }) => ({ 'counts-three-faces-only': [l * w + l * h + w * h], 'mixes-up-volume-and-surface': [l * w * h], 'leaves-a-face-out': [2 * (l * w + l * h + w * h) - l * w] })),
    prism: So(({ b, t, d }) => b * t / 2 * d, ({ b, t, d }) => ({ 'forgets-to-halve': [b * t * d], 'leaves-one-length-out': [b * t / 2], 'adds-instead-of-multiplying': [b + t + d] })),
    cylinder: So(({ r, h }) => PI * r * r * h, ({ r, h }) => ({ 'forgets-to-square': [PI * r * h], 'mixes-up-volume-and-surface': [2 * PI * r * h], 'takes-the-diameter-for-the-radius': [PI * (2 * r) ** 2 * h] })),
    cylinderSurface: So(({ r, h }) => 2 * PI * r * (r + h), ({ r, h }) => ({ 'leaves-a-face-out': [2 * PI * r * h, PI * r * r + 2 * PI * r * h], 'mixes-up-volume-and-surface': [PI * r * r * h] })),
    cone: So(({ r, h }) => slices(h, (z) => PI * (r * z / h) ** 2), ({ r, h }) => ({ 'forgets-the-third': [PI * r * r * h], 'forgets-to-square': [PI * r * h / 3], 'takes-a-half-for-a-third': [PI * r * r * h / 2] }), { fresh: 6, slack: .2 }),
    coneSurface: So(({ r, l }) => PI * r * (r + l), (l) => ({ 'leaves-a-face-out': [PI * l.r * l.l], 'mixes-up-volume-and-surface': [PI * l.r ** 2 * up(l) / 3], 'takes-it-for-a-cylinder': [2 * PI * l.r * (l.r + l.l)] }), { fresh: 8, slack: .2 }),
    pyramid: So(({ s, h }) => slices(h, (z) => (s * z / h) ** 2), ({ s, h }) => ({ 'forgets-the-third': [s * s * h], 'forgets-to-square': [s * h / 3], 'takes-a-half-for-a-third': [s * s * h / 2] }), { fresh: 6, slack: .2 }),
    pyramidSurface: So(({ s, l }) => s * s + 4 * (s * l / 2), ({ s, l }) => ({ 'leaves-a-face-out': [2 * s * l], 'forgets-to-halve': [s * s + 4 * s * l], 'mixes-up-volume-and-surface': [s * s * Math.sqrt(l * l - s * s / 4) / 3] }), { fresh: 8, slack: .2 }),
    sphere: So((l) => { const r = l.d ? l.d / 2 : l.r; return 2 * slices(r, (z) => PI * (r * r - z * z)); }, (l) => { const r = l.d ? l.d / 2 : l.r; return { 'forgets-the-four-thirds': [PI * r ** 3], 'mixes-up-volume-and-surface': [4 * PI * r * r], 'takes-the-diameter-for-the-radius': [4 / 3 * PI * (2 * r) ** 3], 'squares-instead-of-cubing': [4 / 3 * PI * r * r] }; }, { fresh: 28 }),
    sphereSurface: So((l) => PI * (l.d || 2 * l.r) ** 2, (l) => { const r = l.d ? l.d / 2 : l.r; return { 'takes-the-flat-circle': [PI * r * r], 'mixes-up-volume-and-surface': [4 / 3 * PI * r ** 3], 'takes-the-diameter-for-the-radius': [4 * PI * (2 * r) ** 2] }; }, { fresh: 35 }),
  });

  // ---- similar figures: the unknown side is measured by scaled(); here it is worked out from the labels
  const Si = (find, miss, o) => (f) => G('similar', f, find, miss, o), quads = (t) => { const s = sides(t), h = s.length / 2, one = s.slice(0, h), two2 = s.slice(h), q = two2.findIndex((x) => x.v === null); return h === 2 ? { a: one[q].v, b: one[1 - q].v, c: two2[1 - q].v } : { b: one[0].v, c: two2[0].v }; };
  mine('similar', {
    side: Si((t) => { const { a, b, c } = quads(t); return a * c / b; }, (t) => { const { a, b, c } = quads(t); return { 'adds-instead-of-scaling': [a + c - b], 'scales-the-wrong-way': [a * b / c], 'thinks-the-sides-are-equal': [a] }; }, { slack: .1 }),
    factor: Si((t) => { const { b, c } = quads(t); return c / b; }, (t) => { const { b, c } = quads(t); return { 'scales-the-wrong-way': [b / c], 'subtracts-instead': [abs(c - b)] }; }, { slack: .25, free: true }),
    area: Si((t) => { const v = t.say.vars; return t.say.key.endsWith('Back') ? Math.sqrt(v.b / v.a) : v.a * v.k * v.k; }, (t) => { const { a, b, k } = t.say.vars, q = b / a; return t.say.key.endsWith('Back') ? { 'forgets-the-root': [q], 'subtracts-instead': [b - a], 'halves-instead-of-taking-the-root': [q / 2] } : { 'scales-the-area-like-a-length': [a * k], 'doubles-instead-of-squaring': [2 * a * k], 'adds-instead-of-multiplying': [a + k * k] }; }, { rare: ['forgets-the-root', 'subtracts-instead', 'halves-instead-of-taking-the-root', 'scales-the-area-like-a-length', 'doubles-instead-of-squaring', 'adds-instead-of-multiplying'], slack: .1 }),
    midsegment: Si((t) => { const [w, m] = sides(t); return w.v === null ? 2 * m.v : w.v / 2; }, (t) => { const [w, m] = sides(t); return w.v === null ? { 'thinks-the-sides-are-equal': [m.v], 'halves-instead-of-doubling': [m.v / 2] } : { 'thinks-the-sides-are-equal': [w.v], 'doubles-instead-of-halving': [2 * w.v] }; }, { rare: ['halves-instead-of-doubling', 'doubles-instead-of-halving'] }),
    centroid: (f) => { for (const t of Si((t) => { const [g, m] = sides(t), n = +t.say.vars.n, r = g.d / m.d; assert(close(r, 2, .02)); return t.say.key.endsWith('Part') ? n / 2 : n * 2 / 3; }, (t) => { const n = +t.say.vars.n; return t.say.key.endsWith('Part') ? { 'thinks-the-parts-are-equal': [n], 'mixes-up-the-two-parts': [2 * n] } : { 'mixes-up-the-two-parts': [n / 3], 'thinks-the-parts-are-equal': [n / 2] }; }, { free: true })(f) || []) assert(t); },
    trapezoid: Si((t) => { const [a, b] = sides(t); return b.v + (a.v - b.v) / 2; }, (t) => { const [a, b] = sides(t).map((x) => x.v); return { 'forgets-to-halve': [a + b], 'halves-the-difference': [abs(a - b) / 2], 'uses-one-of-the-two-sides': [a / 2] }; }),
  });
  const ruleOf = ({ ss, as }) => { const on = (s, c) => c === s || c === (s + 1) % 3; if (ss.length === 3) return 'SSS'; if (ss.length === 2 && as.length === 1) return ss.every((s) => on(s, as[0])) ? 'SAS' : 'none'; if (ss.length === 1 && as.length === 2) return as.every((c) => on(ss[0], c)) ? 'ASA' : 'AAS'; return 'none'; };
  mine('congruent', { rule: (f) => { const ts = tapped('congruent', f, {}, (t, o) => o.value === ruleOf(S(t)), { drawn: true, fixed: true }); for (const t of ts) { const [a, b] = S(t).tris, L3 = (p) => p.map((v, i) => len(v, p[(i + 1) % 3])); L3(a).forEach((v, i) => assert(close(v, L3(b)[i], .1), 'the two triangles differ')); sound(t, S(t), 'congruent ' + t.seed); } for (let i = 0; i < 5; i++) assert(close(ts.filter((t) => t.answer === i).length / ts.length, .2, .04)); } });

  const circle = (l) => { const s = l.split(' = ')[0]; for (let h = -9; h <= 9; h++) for (let k = -9; k <= 9; k++) if (ev(s, { x: h, y: k }) === 0) return [h, k]; }, under = (l) => l.match(/\/(\d+)/g).map((v) => Math.sqrt(+v.slice(1))), Co = (find, miss, o) => (f) => G('conic', f, (t) => find(S(t).lines[0], t), (t) => miss(S(t).lines[0], t), o);
  mine('conic', {
    center: Co(circle, (l) => { const [h, k] = circle(l); return { 'takes-the-wrong-sign': [[-h, -k]], 'swaps-x-and-y': [[k, h]] }; }),
    radius: Co((l) => Math.sqrt(ev(l.split(' = ')[1])), (l) => { const n = ev(l.split(' = ')[1]); return { 'forgets-the-root': [n], 'halves-instead-of-taking-the-root': [n / 2], 'takes-the-diameter-for-the-radius': [2 * Math.sqrt(n)] }; }, { slack: .08 }),
    ellipse: Co((l) => 2 * Math.max(...under(l)), (l) => { const [a, b] = under(l), m = Math.max(a, b); return { 'gives-half-of-it': [m], 'takes-the-short-axis': [2 * Math.min(a, b)], 'forgets-the-root': [m * m] }; }, { slack: .18, fresh: 90 }),
    hyperbola: Co((l, t) => { eq(t.say.vars.l, l[0] === 'x' ? 'left and right' : 'up and down'); return under(l)[0]; }, (l) => { const [a, b] = under(l); return { 'takes-the-other-number': [b], 'forgets-the-root': [a * a], 'gives-the-whole-width': [2 * a] }; }, { slack: .1 }),
  });
  // The box plot is read from its lines and the numbers under the axis.
  const boxOf = (t) => { const s = S(t), n = s.items.filter((i) => i[0] === 't').map((i) => [i[1], +i[3]]), v = (x) => { const [p, q] = [n[0], n[n.length - 1]]; return Math.round((p[1] + (x - p[0]) * (q[1] - p[1]) / (q[0] - p[0])) * 50) / 50; }, w = /^M([\d.]+) 40H([\d.]+)M([\d.]+) 40H([\d.]+)/.exec(s.items[0][1]).slice(1).map(Number), b = s.items[1][1], m = s.items[2][1][0][0]; eq(b[0][0], w[1]); eq(b[1][0], w[2]); return [w[0], w[1], m, w[2], w[3]].map(v); }, Da = (get, find, miss, o) => (f) => G('dataRead', f, (t) => find(get(t)), (t) => miss(get(t)), Object.assign({ slack: .14 }, o)), leaves = (t) => { const v = S(t).rows.flatMap(([s, l]) => l.map((x) => +(s + x))); assert(S(t).rows.every((r, i) => !i || +r[0] === +S(t).rows[i - 1][0] + 1)); return v; }, mid = (v) => (v[Math.floor((v.length - 1) / 2)] + v[Math.ceil((v.length - 1) / 2)]) / 2;
  mine('dataRead', {
    boxMedian: Da(boxOf, (v) => v[2], (v) => ({ 'takes-the-middle-of-the-box': [(v[1] + v[3]) / 2], 'takes-the-middle-of-the-whole-plot': [(v[0] + v[4]) / 2], 'reads-the-edge-of-the-box': [v[1], v[3]] })),
    boxRange: Da(boxOf, (v) => v[4] - v[0], (v) => ({ 'measures-the-box-only': [v[3] - v[1]], 'takes-the-greatest-number': [v[4]], 'starts-at-the-box': [v[4] - v[1]] })),
    boxIqr: Da(boxOf, (v) => v[3] - v[1], (v) => ({ 'gives-the-range': [v[4] - v[0]], 'gives-the-median': [v[2]], 'measures-half-the-box': [v[3] - v[2]] })),
    stemMedian: Da(leaves, mid, (v) => ({ 'gives-the-mean': [v.reduce((a, b) => a + b, 0) / v.length], 'reads-the-leaf-only': [mid(v) % 10], 'counts-one-place-too-many': [v[Math.floor(v.length / 2) + 1]], 'takes-one-of-the-two-middle-numbers': [v[v.length / 2 - 1], v[v.length / 2]] })),
    stemRange: Da(leaves, (v) => v[v.length - 1] - v[0], (v) => { const d = v.map((x) => x % 10); return { 'reads-the-leaf-only': [d[d.length - 1] - d[0]], 'takes-the-greatest-number': [Math.max(...v)], 'gives-how-many-there-are': [v.length] }; }),
  });
  T.figuresComplete = () => { for (const g of Object.keys(F)) assert(T[g] || all[g], g + ' has no test'); assert(is && run && listed); };
  return T;
};

if (require.main === module) {
  const PG = require('./generators.js'); if (!PG.names.includes('signed')) for (const f of ['algebra', 'equations', 'figures', 'geometry']) require(`./${f}.js`)(PG);
  const base = require('./test_algebra.js')(PG), T = module.exports(PG, base.kit), only = process.argv[2]; let bad = 0;
  for (const [k, f] of Object.entries(T)) { if (only && k !== only) continue; const s = Date.now(); try { f(); console.log('PASS', k, `${Date.now() - s} ms`); } catch (e) { bad++; console.log('FAIL', k, e.message.slice(0, 700)); } }
  if (!only) { const say = require('../text/_shared.json'), miss = new Set(); for (const u of Object.values(base.used)) { for (const k of [...u.say, ...u.why]) if (!say.say[k]) miss.add(k); for (const k of u.errors) if (!(say.errors || {})[k]) miss.add('error ' + k); } if (miss.size) { bad++; console.log(`FAIL _shared.json lacks ${miss.size}:`, [...miss].join(' ')); } }
  process.exit(bad ? 1 : 0);
}
