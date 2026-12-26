// Property tests: every generator over many seeds. Run: node practice/engine/test_generators.js
// Cannot see: whether a child understands the prompt, or whether a task teaches.
const assert = require('assert'), PG = require('./generators.js'), N = 6000;
const run = (g, p) => Array.from({ length: N }, (_, s) => PG.gen(g, p, s));
const share = (xs, f) => xs.filter(f).length / xs.length;
const near = (v, want, tol, what) => assert(Math.abs(v - want) <= tol, `${what}: ${v.toFixed(3)}, want ${want.toFixed(3)}±${tol}`);
const inBox = (pts) => pts.every(([x, y]) => x >= -1e-9 && x <= 1 + 1e-9 && y >= -1e-9 && y <= 1 + 1e-9);
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
// Shared by all picture-choice tasks: one right option, the right count, and no favoured place.
const choice = (ts, n) => { for (const t of ts) { assert.strictEqual(t.options.length, n); assert.deepStrictEqual(t.options.map((o, i) => o.error === null ? i : -1).filter((i) => i >= 0), [t.answer]); assert(t.why, 'no reason line'); }
  for (let i = 0; i < n; i++) near(share(ts, (t) => t.answer === i), 1 / n, .03, 'answer position ' + i); return ts; };
const T = {
  howMany() {
    for (const p of [{ min: 1, max: 3, layouts: ['dice', 'scatter', 'line'], flashMs: 2000 }, { min: 1, max: 10, layouts: ['scatter', 'line'], answerAs: 'dots' }, { min: 11, max: 20, layouts: ['scatter', 'rows', 'ring'] }, { min: 6, max: 10, layouts: ['line', 'rows', 'ring', 'scatter'] }]) {
      const ts = run('howMany', p);
      for (const t of ts) {
        assert.strictEqual(t.options[t.answer].value, t.stim.pts.length);
        assert.strictEqual(new Set(t.options.map((o) => o.value)).size, 3, 'duplicate or missing option');
        assert.strictEqual(t.options.filter((o) => o.error === null).length, 1);
        assert(t.options.every((o) => o.value >= 0)); assert(inBox(t.stim.pts)); assert(t.stim.coverBeforeAnswer);
        if (t.answerAs === 'dots') for (const o of t.options) assert.strictEqual(o.pts.length, o.value);
        t.stim.pts.forEach((a, i) => t.stim.pts.slice(i + 1).forEach((b) => assert(dist(a, b) > .08, 'dots overlap')));
      }
      for (let i = 0; i < 3; i++) near(share(ts, (t) => t.answer === i), 1 / 3, .03, 'answer position ' + i);
      // Small answers have few smaller options, so exact thirds are impossible.
      // The bar is what a guesser gains: "always pick the smallest / middle / largest" must stay under .45.
      for (let i = 0; i < 3; i++) { const r = share(ts, (t) => t.features.rank === i); assert(r < .45, `max ${p.max}: size-rank ${i} is right ${r.toFixed(3)}`); }
    }
  },
  giveN() { for (const t of run('giveN', { min: 1, max: 5, things: ['block'] })) { assert(t.stim.count >= t.answer + 3); assert(t.noAutoStop);
    assert.strictEqual(t.readError(t.answer), null); assert.strictEqual(t.readError(t.stim.count), 'gave-all'); assert.strictEqual(t.readError(t.answer + 1), t.answer <= 3 ? 'small-number-loose' : 'off-by-one');
    assert(Math.abs(t.slips(0).reduce((a, s) => a + s.p, 0) + t.guess - 1) < 1e-9, 'chances must add to 1'); } },
  catchSlip() {
    const ts = run('catchSlip', { to: 5, errors: ['skip', 'repeat', 'swap'] });
    for (const t of ts) { assert.strictEqual(t.features.ok, t.stim.seq.join() === '1,2,3,4,5'); assert.strictEqual(t.features.ok, t.answer === -1);
      if (t.answer >= 0) assert.notStrictEqual(t.stim.seq[t.answer], t.answer + 1); assert.strictEqual(t.readError(t.answer), null); }
    near(share(ts, (t) => t.answer === -1), 1 / 3, .03, 'right counts');
    for (let k = 1; k <= 4; k++) assert(share(ts, (t) => t.answer === k) < .4, 'always tapping at word ' + k + ' works too often');
  },
  nextNumber() {
    for (const p of [{ min: 1, max: 4 }, { min: 5, max: 19, run: 1 }, { min: 10, max: 100, step: 10 }, { min: 4, max: 20, step: 2 }]) { const ts = run('nextNumber', p);
      for (const t of ts) { assert.strictEqual(t.options[t.answer].value, t.features.n + (p.step || 1)); t.stim.seq.forEach((v, i) => i && assert.strictEqual(v - t.stim.seq[i - 1], p.step || 1)); assert.strictEqual(new Set(t.options.map((o) => o.value)).size, 3);
        assert.strictEqual(t.options.filter((o) => o.error === null).length, 1); }
      for (let i = 0; i < 3; i++) near(share(ts, (t) => t.answer === i), 1 / 3, .03, 'answer position ' + i); }
  },
  findTriangles() {
    const yesKinds = ['equal', 'lopsided', 'thin'], flat = [];
    for (const t of run('findTriangles', { yes: yesKinds, no: ['curved-side', 'open', 'snipped', 'four-sides'] })) {
      assert.strictEqual(t.answer.length, t.features.nYes); assert(t.answer.length >= 2 && t.answer.length <= 4); assert.deepStrictEqual(t.readError(t.answer), []);
      assert.strictEqual(t.readError([]).length, t.answer.length); assert(t.readError(t.stim.shapes.map((_, i) => i)).every(Boolean));
      t.stim.shapes.forEach((s, k) => { const yes = t.answer.includes(k); flat.push({ yes, turned: s.turned });
        assert.strictEqual(yes, yesKinds.includes(s.kind), s.kind + ': geometry disagrees with intent'); assert(inBox(s.pts), 'outside box');
        assert(Math.min(...PG.angles(s.pts)) > 20, s.kind + ' has a corner too sharp to see');
        assert(Math.min(...s.pts.map((q, i) => dist(q, s.pts[(i + 1) % s.pts.length]))) > .12, s.kind + ' has a side too short to see');
        if (s.kind === 'equal') { const ys = s.pts.map((q) => q[1]).sort((a, b) => a - b); if (s.turned) assert(ys[2] - ys[1] > .1, 'turned triangle still looks point-up'); }
        if (s.kind === 'equal' && !s.turned) { const ys = s.pts.map((q) => q[1]).sort((a, b) => a - b); assert(ys[1] - ys[0] > .3 && ys[2] - ys[1] < 1e-6, 'unturned triangle must point up'); } });
    }
    const yes = flat.filter((f) => f.yes), no = flat.filter((f) => !f.yes);
    near(share(yes, (f) => f.turned), share(no, (f) => f.turned), .03, 'turning must not signal the answer');
  },
  louder() {
    const ts = run('louder', { gapDb: 18, durs: [.5, 1], freqPairs: [[600, 900], [700, 1050]] });
    for (const t of ts) { const s = t.stim.sounds, other = s[1 - t.answer].db; assert(t.features.ask === 'louder' ? s[t.answer].db > other : s[t.answer].db < other);
      assert.strictEqual(t.readError(t.answer), null); assert(Math.max(s[0].db, s[1].db) === 0);
      // The pitch error can only show when pitch points the wrong way.
      assert.strictEqual(t.readError(1 - t.answer), t.features.loudIsHigher ? 'mixed-up' : 'high-means-loud'); }
    assert.throws(() => PG.gen('louder', { gapDb: 15, durs: [1], freqPairs: [[262, 523]] }, 1), /phone speaker/);
    near(share(ts, (t) => t.answer === 0), .5, .03, 'first sound right'); near(share(ts, (t) => t.features.loudIsHigher), .5, .03, 'loud is also high');
    near(share(ts, (t) => t.features.loudIsLonger > 0), share(ts, (t) => t.features.loudIsLonger < 0), .03, 'loud is also long');
  },
  findShapes() {
    const all = { targets: ['circle', 'square', 'rectangle', 'triangle'], no: ['circle', 'oval', 'open-circle', 'square', 'rectangle', 'slanted', 'diamond', 'triangle'] }, flat = [];
    for (const t of run('findShapes', all)) { assert.strictEqual(t.answer.length, t.features.nYes); assert.deepStrictEqual(t.readError(t.answer), []); assert(t.slips([]).every((x) => x.id));
      t.stim.shapes.forEach((s, i) => { const yes = t.answer.includes(i); assert.strictEqual(yes, s.kind === t.target, s.kind + ' judged as ' + t.target); assert(s.round || inBox(s.pts)); flat.push({ yes, turned: s.turned, scale: s.scale });
        if (t.target === 'rectangle') assert.notStrictEqual(s.kind, 'square');
        if (t.target === 'square' && !yes && s.pts.length === 4) { const L = s.pts.map((q, k) => dist(q, s.pts[(k + 1) % 4])), off = Math.max(...PG.angles(s.pts).map((a) => Math.abs(a - 90))); assert(Math.min(...L) / Math.max(...L) < .7 || off > 20, s.kind + ' is too close to a square'); }
        if (t.target === 'circle' && s.kind === 'oval') assert(s.round[1] < .7); }); }
    const y = flat.filter((f) => f.yes), n = flat.filter((f) => !f.yes); near(share(y, (f) => f.turned), share(n, (f) => f.turned), .03, 'turning'); near(share(y, (f) => f.scale > .8), share(n, (f) => f.scale > .8), .03, 'size');
  },
  nextPair() { const ts = choice(run('nextPair', { pairs: [['a', 'b'], ['c', 'd']] }), 4);
    for (const t of ts) { const row = t.stim.show.items.concat(t.options[t.answer].face.items); row.forEach((x, i) => i > 1 && assert.strictEqual(x, row[i - 2])); assert.notStrictEqual(row[0], row[1]); }
    near(share(ts, (t) => t.features.len === 6), .5, .03, 'stops mid-unit'); },
  nextOne() { const ts = run('nextOne', { units: [['a', 'b', 'c'], ['d', 'e', 'f']] }); choice(ts, 3);
    for (const t of ts) { const row = t.stim.show.items.concat(t.options[t.answer].face.items); row.forEach((x, i) => i > 2 && assert.strictEqual(x, row[i - 3])); assert(row.length >= 7, 'two whole units first');
      assert.deepStrictEqual(t.options.map((o) => o.error).filter(Boolean).sort(), ['repeats-the-last', 'takes-turns']); }
    for (const u of [['a', 'a', 'b'], ['a', 'b', 'b']]) for (const t of choice(run('nextOne', { units: [u] }), 2)) { const row = t.stim.show.items.concat(t.options[t.answer].face.items); row.forEach((x, i) => assert.strictEqual(x, u[i % 3])); assert.strictEqual(t.guess, .5); } },
  orderPics() { const kinds = ['tower', 'cookie', 'candle', 'glass', 'plant', 'balloon', 'chick', 'butterfly', 'person'], ts = run('orderPics', { kinds });
    for (const t of ts) { const f = t.answer.map((i) => t.options[i].face); if (f[0].type === 'change') assert(f[0].at < f[1].at && f[1].at < f[2].at); else assert(['🥚', '👶'].includes(f[0].items[0]));
      assert.strictEqual(t.readError(t.answer), null); assert.strictEqual(t.readError(t.answer.slice().reverse()), 'backwards'); assert.strictEqual(t.answer.slice().sort().join(), '0,1,2'); }
    for (const o of ['0,1,2', '2,1,0', '1,0,2']) near(share(ts, (t) => t.answer.join() === o), 1 / 6, .03, 'order ' + o); },
  soundPair() { const more = { pitch: (s) => s.freq, length: (s) => s.dur, speed: (s) => 1 / s.gap };
    for (const p of [{ by: 'pitch', semitones: 12 }, { by: 'length', ratio: 2 }, { by: 'speed', ratio: 2 }]) { const ts = run('soundPair', p);
      for (const t of ts) { const v = t.stim.sounds.map(more[p.by]), top = v[0] > v[1] ? 0 : 1; assert.strictEqual(t.answer, /higher|longer|faster/.test(t.features.ask) ? top : 1 - top); assert(t.stim.sounds.every((s) => s.freq >= 500 && s.freq <= 2000 && s.dur < 2.6), 'range'); }
      near(share(ts, (t) => t.answer === 0), .5, .03, 'side'); near(share(ts, (t) => t.features.softRight), .5, .03, 'loudness is no cue');
      if (p.by === 'speed') near(share(ts, (t) => t.stim.sounds[0].beats === t.stim.sounds[1].beats), .5, .03, 'number of beats is no cue'); }
    assert.throws(() => PG.gen('soundPair', { by: 'pitch', semitones: 24 }, 1), /octave/); },
  clockHalf() { for (const as of ['pick', 'read']) for (const t of choice(run('clockHalf', { as }), 3)) { const h = t.say.vars.h; assert(h !== 6 && t.guess === .5);
      if (as === 'pick') { const f = t.options[t.answer].face; assert(f.short === h + .5 && f.long === 6); assert.strictEqual(new Set(t.options.map((o) => o.face.short + '/' + o.face.long)).size, 3); }
      else { assert.strictEqual(t.options[t.answer].speak, 'half past ' + h); assert.strictEqual(new Set(t.options.map((o) => o.speak)).size, 3); assert(t.options.every((o) => !/past (1[3-9]|0)/.test(o.speak))); } }
    const ts = run('clockHalf', { as: 'read' }); near(share(ts, (t) => t.features.n < t.features.h), .5, .06, 'the earlier hour is no cue'); assert.strictEqual(PG.gen('clockHalf', { as: 'read', hours: [12] }, 1).options.filter((o) => /13/.test(o.speak)).length, 0); },
  longer() {
    for (const p of [{ ratio: [.6, .75], aligned: 1 }, { ratio: [.75, .88] }]) { const ts = choice(run('longer', p), 2);
      for (const t of ts) { const L = t.options.map((o) => o.face.len); assert(t.features.ask === 'longer' ? L[t.answer] === Math.max(...L) : L[t.answer] === Math.min(...L)); assert(Math.abs(L[0] - L[1]) > .06, 'too close to see');
        t.options.forEach((o) => assert(o.face.x >= .04 && o.face.x + o.face.len <= .961, 'bar leaves the picture')); assert.strictEqual(t.guess, .5); }
      near(share(ts, (t) => { const f = t.options.map((o) => o.face); return (f[0].thick > f[1].thick) === (f[0].len > f[1].len); }), .5, .03, 'thicker is longer');
      if (!p.aligned) { const ends = ts.map((t) => { const f = t.options.map((o) => o.face), long = f[0].len > f[1].len ? 0 : 1; return f[long].x + f[long].len > f[1 - long].x + f[1 - long].len; }); assert(Math.abs(share(ends, Boolean) - .5) < .06, 'right end tells: ' + share(ends, Boolean)); } }
  },
  clockHour() { for (const as of ['pick', 'read']) for (const t of choice(run('clockHour', { as }), 3)) { if (as === 'pick') { const f = t.options[t.answer].face; assert(f.short === t.say.vars.h && f.long === 12); assert.strictEqual(new Set(t.options.map((o) => o.face.short + '/' + o.face.long)).size, 3); }
      else { assert.strictEqual(t.options[t.answer].value, t.stim.show.short); assert.strictEqual(new Set(t.options.map((o) => o.value)).size, 3); } } },
  tensOnes() { for (const t of run('tensOnes', { tens: [1, 9], ones: [1, 9] })) { const b = t.stim.show; assert.strictEqual(t.options[t.answer].value, 10 * b.tens + b.ones); assert.strictEqual(t.countAloud.length, b.tens + b.ones); assert.strictEqual(t.countAloud.at(-1), t.options[t.answer].value);
      assert(t.options.length >= 3); assert.strictEqual(new Set(t.options.map((o) => o.value)).size, t.options.length); assert.strictEqual(t.options.filter((o) => !o.error).length, 1); } },
  evenOdd() { for (const p of [{ as: 'dots', max: 7 }, { as: 'dots', max: 9, layout: 'pairs' }, { as: 'numeral' }]) { const ts = choice(run('evenOdd', p), 3);
      for (const t of ts) { assert.deepStrictEqual(t.options.map((o, i) => o.value % 2 === (t.features.ask === 'even' ? 0 : 1) ? i : -1).filter((i) => i >= 0), [t.answer]); assert.strictEqual(new Set(t.options.map((o) => o.value)).size, 3); if (p.as === 'dots') t.options.forEach((o) => { assert.strictEqual(o.face.pts.length, o.value); assert(inBox(o.face.pts)); }); }
      for (const w of [0, 2]) assert(share(ts, (t) => t.options.map((o) => o.value).sort((a, b) => a - b)[w] === t.options[t.answer].value) < .45, p.as + ': size gives it away'); } },
  place() { for (const t of choice(run('place', { words: ['above', 'below', 'beside'], things: ['ball'], anchors: ['box'] }), 3)) { assert.strictEqual(t.options[t.answer].face.where, t.features.word); assert.strictEqual(new Set(t.options.map((o) => o.face.where)).size, 3); } },
  emptyPlate() { for (const t of choice(run('emptyPlate', { word: 'zero', max: 5, things: ['x'] }), 3)) { assert.strictEqual(t.options.filter((o) => o.face.n === 0).length, 1); assert.strictEqual(t.options[t.answer].face.n, t.features.ask); assert.strictEqual(new Set(t.options.map((o) => o.face.n)).size, 3); } },
  colorPick() { for (const t of choice(run('colorPick', { colors: ['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'pink', 'brown', 'black', 'white'], near: .5 }), 3)) { assert.strictEqual(t.options[t.answer].value, t.say.vars.color); assert.strictEqual(new Set(t.options.map((o) => o.value)).size, 3); } },
  numeralPick() { for (const p of [{ min: 0, max: 9, foils: 'close' }, { min: 0, max: 10, foils: 'near' }, { min: 0, max: 20, foils: 'far' }, { min: 12, max: 19, foils: 'teens' }]) { const k = p.foils === 'teens' ? 4 : 3, ts = choice(run('numeralPick', p), k);
    for (const t of ts) { assert.strictEqual(t.options[t.answer].value, t.say.vars.n); assert.strictEqual(new Set(t.options.map((o) => o.value)).size, k); assert.strictEqual(t.secret, 'n'); }
    const rank = (t, k) => t.options.map((o) => o.value).sort((a, b) => a - b).indexOf(t.say.vars.n) === k; if (p.foils === 'near') for (const k of [0, 1, 2]) assert(share(ts, (t) => rank(t, k)) < .5, 'no rank is a cue'); } },
  gapNumber() { for (const p of [{ step: 1, min: 0, max: 20 }, { step: 2, min: 0, max: 20 }, { step: 5, min: 0, max: 50 }, { step: 1, min: 0, max: 10, back: true }]) for (const t of choice(run('gapNumber', p), p.step > 1 ? 4 : 3)) { const r = t.stim.show.items, i = r.indexOf(null), v = t.options[t.answer].value;
    assert(i > 0 && i < r.length - 1); assert.strictEqual(v * 2, r[i - 1] + r[i + 1]); assert(t.options.every((o, k) => k === t.answer || (o.value !== v && o.value >= 0))); assert.strictEqual(new Set(t.options.map((o) => o.value)).size, p.step > 1 ? 4 : 3); assert.strictEqual(r[i + 1] < r[i - 1], !!p.back);
    if (p.step > 1) { const on = t.options.filter((o) => (o.value - r[i - 1]) % p.step === 0); assert.strictEqual(on.length, 2, 'two options stay in the count'); assert(on.every((o) => t.options.filter((q) => Math.abs(q.value - o.value) === 1).length === 1), 'each has one partner'); } } },
  shapeClue() { for (const clue of ['corners4', 'corners0', 'straight', 'equal']) for (const t of run('shapeClue', { clues: [clue] })) { assert(t.answer.length >= 2 && t.answer.length <= 4); const four = t.stim.shapes.map((s, i) => !s.round && s.pts.length === 4 ? i : -1).filter((i) => i >= 0), str = t.stim.shapes.map((s, i) => !s.round ? i : -1).filter((i) => i >= 0);
    if (clue !== 'corners4') assert.notStrictEqual(four.join(), t.answer.join(), 'four corners is not a way through ' + clue); else assert.notStrictEqual(str.join(), t.answer.join());
    for (const s of t.stim.shapes) if (!s.round) { const L = s.pts.map((q, i) => { const w = s.pts[(i + 1) % s.pts.length]; return Math.hypot(q[0] - w[0], q[1] - w[1]); }), k = Math.max(...L) / Math.min(...L); assert(k < 1.0001 || k > 1.25, 'sides look equal but are not: ' + s.kind + ' ' + k); }
    t.stim.shapes.forEach((s, i) => { const yes = { corners4: ['square', 'rectangle', 'slanted', 'diamond'], corners0: ['circle', 'oval'], straight: ['square', 'rectangle', 'slanted', 'diamond', 'triangle', 'even-triangle', 'pentagon'], equal: ['square', 'diamond', 'even-triangle', 'pentagon'] }[clue].includes(s.kind); assert.strictEqual(t.answer.includes(i), yes, clue + ' ' + s.kind); });
    assert.deepStrictEqual(t.readError(t.answer), []); } },
  ruleSort() { for (const rule of ['color', 'shape']) { const ts = choice(run('ruleSort', { rules: [rule] }), 2), other = rule === 'color' ? 'shape' : 'color';
    for (const t of ts) { const s = t.stim.show, [yes, no] = [t.options[t.answer], t.options[1 - t.answer]].map((o) => o.face.items), has = (g, k) => g.filter((x) => x[k] === s[k]).length;
      assert.strictEqual(has(yes, rule), 3); assert.strictEqual(has(no, rule), 0); assert.strictEqual(new Set(no.map((x) => x[rule])).size, 1); // the rule sorts perfectly
      assert.strictEqual(has(yes, other), 0, 'no twin to match'); assert.strictEqual(has(no, other), t.features.pull ? 2 : 0); assert.strictEqual(new Set(yes.map((x) => x[other])).size, 2); assert.strictEqual(new Set(no.map((x) => x[other])).size, 2); }
    assert(share(ts, (t) => t.features.pull) > .5); } },
  numCompare() { const ts = run('numCompare', { min: 11, max: 99, asks: ['more', 'less'] }); for (const t of ts) { const v = t.options.map((o) => o.value); assert.strictEqual(v[t.answer], t.features.ask === 'more' ? Math.max(...v) : Math.min(...v)); assert.notStrictEqual(v[0], v[1]); }
    const ones = share(ts, (t) => { const g = t.options[t.answer].value % 10, h = t.options[1 - t.answer].value % 10; return t.features.ask === 'more' ? g > h : g < h; }); assert(ones > .4 && ones < .6, 'going by the ones is right half the time: ' + ones); },
  sumPick() { for (const [kinds, max, min] of [[['add', 'take', 'missing'], 5], [['add', 'take', 'missing'], 10], [['double', 'near'], 20], [['cross', 'back'], 18, 11]]) for (const t of run('sumPick', { kinds, max, min })) {
    const [l, r] = t.stim.show.text.replace('?', t.options[t.answer].value).split(' = '), [x, op, y] = l.split(' '); assert.strictEqual(op === '+' ? +x + +y : x - y, +r, t.stim.show.text); const v = t.options.map((o) => o.value); assert.strictEqual(new Set(v).size, 3); assert(v.every((n) => n >= 0)); } },
  tenFrame() { for (const t of run('tenFrame', { asks: ['more', 'full'] })) { const n = t.stim.show.n, v = t.options.map((o) => o.value); assert.strictEqual(v[t.answer], t.features.ask === 'more' ? 10 - n : n); assert.strictEqual(new Set(v).size, 3); assert.strictEqual(t.countAloud.length, v[t.answer]); } },
  underCover() { for (const t of run('underCover', { kinds: ['join', 'leave'], max: 6 })) { const s = t.stim, v = t.options.map((o) => o.value); assert.strictEqual(v[t.answer], s.kind === 'join' ? s.a + s.b : s.a - s.b); assert(v.every((n, i) => n >= 1 && t.options[i].face.pts.length === n)); assert.strictEqual(new Set(v).size, 3); } },
  storySum() { const ts = run('storySum', { max: 10 }); for (const t of ts) { const f = t.features, v = t.options.map((o) => o.value); assert.strictEqual(v[t.answer], f.does === 'add' ? f.P + f.Q : f.W - f.P); assert.strictEqual(new Set(v).size, 3); assert(v.every((n) => n > 0)); }
    const trap = share(ts, (t) => t.features.trap === 1), add = share(ts, (t) => t.features.does === 'add'); assert(trap > .45 && trap < .55 && add > .45 && add < .55, 'half and half: ' + trap + ' ' + add); assert.strictEqual(new Set(ts.map((t) => t.features.id)).size, 16); },
  moreDots() { const ts = run('moreDots', { min: 2, max: 7, asks: ['more', 'fewer'] }); for (const t of ts) { const v = t.options.map((o) => o.face.pts.length); assert.strictEqual(v[t.answer], t.features.ask === 'more' ? Math.max(...v) : Math.min(...v)); assert.notStrictEqual(v[0], v[1]); }
    const big = share(ts, (t) => t.options[t.answer].face.r > t.options[1 - t.answer].face.r); assert(big > .45 && big < .55, 'big dots are right half the time: ' + big); const size = share(ts, (t) => (t.options[t.answer].face.r > t.options[1 - t.answer].face.r) === (t.features.ask === 'more')); assert(size > .45 && size < .55, 'size agrees half the time: ' + size); },
  hopLand() { for (const t of run('hopLand', { max: 20, ways: ['on', 'back'], hops: [2, 5] })) { const { s, h, way } = t.features, v = t.options.map((o) => o.value); assert.strictEqual(v[t.answer], way === 'on' ? s + h : s - h); assert.strictEqual(t.stim.show.path.at(-1), v[t.answer]); assert(v.concat(s).every((n) => n >= t.stim.show.from && n <= t.stim.show.to)); assert.strictEqual(new Set(v).size, 3); assert(v.every((n) => n >= 0 && n <= 20)); assert.strictEqual(t.countAloud.length, h); } },
  blocksAdd() { for (const t of run('blocksAdd', { kinds: ['tens', 'both'], max: 99 })) { const { t: a, o, u, q } = t.features, v = t.options.map((x) => x.value); assert.strictEqual(v[t.answer], 10 * (a + u) + o + q); assert(o + q < 10); assert.strictEqual(new Set(v).size, 3); assert.strictEqual(t.countAloud.at(-1), v[t.answer]); assert.strictEqual(t.countAloud.length, a + o + u + q); assert(v.every((n) => n > 0 && n < 100)); } },
  tallyRead() { const ts = run('tallyRead', { bundles: [1, 3], ones: [0, 4] }); for (const t of ts) { const f = t.stim.show, v = t.options.map((o) => o.value); assert.strictEqual(v[t.answer], 5 * f.bundles + f.ones); assert.strictEqual(new Set(v).size, 3); assert.strictEqual(t.countAloud[t.countAloud.length - 1], v[t.answer]); assert.strictEqual(t.countAloud.length, f.bundles + f.ones); }
    const big = share(ts, (t) => t.options[t.answer].value === Math.max(...t.options.map((o) => o.value))); assert(big > .4 && big < .6); },
  pictureGraph() { const ts = run('pictureGraph', { things: [{ thing: 'apple', plural: 'apples' }, { thing: 'star', plural: 'stars' }, { thing: 'hat', plural: 'hats' }], max: 7 });
    for (const t of ts) { const by = (pl) => t.stim.show.rows.find((r) => r.thing + 's' === pl).n, v = t.options.map((o) => o.value); assert.strictEqual(v[t.answer], by(t.say.vars.more) - by(t.say.vars.less)); assert(v[t.answer] > 0); assert.strictEqual(new Set(v).size, 3); assert(t.stim.show.rows.every((r) => r.n >= 1 && r.n <= 7)); }
    for (const t of ts) assert(t.options.filter((o) => !t.stim.show.rows.some((r) => r.n === o.value)).length === 2, 'two choices are no row'); },
  equalGroups() { for (const t of run('equalGroups', { n: [2, 5] })) { const same = (o) => new Set(o.face.groups.map((g) => g.n)).size === 1; assert(same(t.options[t.answer])); assert.strictEqual(t.options.filter(same).length, 1); assert(t.options.every((o) => o.face.groups.every((g) => g.n >= 1 && g.n <= 7))); for (const [a, b] of [[0, 1], [0, 2], [1, 2]]) assert.strictEqual(t.options.filter((o) => o.face.groups[a].n === o.face.groups[b].n).length, 2, 'two plates leave two trays'); } },
  ordinalPick() { const ts = run('ordinalPick', { things: ['bear', 'hat', 'cup', 'star', 'moon', 'apple'], count: 5 }), W = ['first', 'second', 'third', 'fourth', 'fifth'];
    for (const t of ts) { const right = t.layout.includes('flag-right'), order = t.options.map((o) => o.value); if (right) order.reverse(); const k = W.indexOf(t.say.vars.place); assert.strictEqual(order[k], t.options[t.answer].value); assert.notStrictEqual(k, 2); assert.strictEqual(t.options.filter((o) => o.error === null).length, 1); }
    for (let i = 0; i < 5; i++) assert(share(ts, (t) => t.answer === i) < .45); },
  letterPick() { for (const p of [{ letters: 'OABXSTM', foils: 'far' }, { letters: 'bdpqnu', foils: 'close' }]) for (const t of choice(run('letterPick', p), 3)) { assert.strictEqual(t.options[t.answer].value.toUpperCase(), t.say.vars.letter); assert.strictEqual(new Set(t.options.map((o) => o.value.toUpperCase())).size, 3); } },
  pickOne() { const p = { sets: [{ id: 'g', yes: ['dog', 'tree'], no: { car: 'moves', rock: 'other', spoon: 'other' } }] };
    for (const t of choice(run('pickOne', p), 3)) { assert(p.sets[0].yes.includes(t.options[t.answer].value)); assert.strictEqual(new Set(t.options.map((o) => o.value)).size, 3); assert(t.options.some((o) => o.error === 'moves')); }
    assert.throws(() => PG.gen('pickOne', { sets: [{ id: 'g', yes: ['dog'], no: { dog: 'x', car: 'y' } }] }, 1)); },
  adultCard() { const p = { slots: { a: [1, 2], b: [1, 2] }, avoid: [{ a: 1, b: 2 }] };
    for (const t of run('adultCard', p)) assert(!(t.features.a === 1 && t.features.b === 2));
    const q = run('adultCard', { slots: { a: ['x'], b: ['y'] }, swap: ['a', 'b'], rows: [{ c: 1, d: 1 }, { c: 2, d: 2 }] });
    near(share(q, (t) => t.features.a === 'x'), .5, .03, 'swap'); assert(q.every((t) => t.features.c === t.features.d), 'row values must stay together'); },
};
const extra = {
  // Against the table the science researcher computed separately (research/science-art-music.md).
  passMark() { for (const [n, a, b, c] of [[4, null, 4, 4], [5, 5, 4, 4], [6, 6, 5, 4], [8, 7, 6, 5], [10, 9, 7, 6], [12, 10, 8, 7]])
    assert.deepStrictEqual([2, 3, 4].map((o) => PG.passMark(n, 1 / o)), [a, b, c], n + ' items'); },
  // Simulated children: guessers must rarely be told anything; a child with one fixed error must be told that one.
  reading() {
    const L = { gapDb: 18, durs: [.5, 1], freqPairs: [[600, 900]] }, kinds = { yes: ['equal', 'lopsided', 'thin'], no: ['curved-side', 'open', 'snipped', 'four-sides'] };
    const rand = PG.rng(5), play = (g, p, items, child, s0) => Array.from({ length: items }, (_, i) => { const t = PG.gen(g, p, s0 + i), r = child(t);
      return { ok: JSON.stringify(r) === JSON.stringify(t.answer), guess: t.guess, slips: t.slips(r) }; });
    const runs = (g, p, items, child) => Array.from({ length: 3000 }, (_, k) => play(g, p, items, child, k * 20));
    const told = (rs, id) => share(rs, (l) => { const f = PG.pattern(l); return f && (!id || f.id === id); }), say = (what, v) => console.log(`     ${what}: ${(v * 100).toFixed(1)}%`);
    const top = (t) => t.stim.sounds[0].db > t.stim.sounds[1].db ? 0 : 1, high = (t) => t.stim.sounds[0].freq > t.stim.sounds[1].freq ? 0 : 1;
    const games = [['louder', L, 10, () => rand.int(0, 1)], ['howMany', { min: 1, max: 5, layouts: ['scatter'], answerAs: 'dots' }, 6, () => rand.int(0, 2)],
      ['giveN', { min: 1, max: 10, things: ['block'] }, 6, (t) => rand.int(1, t.stim.count)], ['findTriangles', kinds, 6, (t) => t.stim.shapes.map((_, i) => i).filter(() => rand.bool())]];
    for (const [g, p, items, guess] of games) { const rs = runs(g, p, items, guess), named = told(rs), passed = share(rs, (l) => PG.verdict(l).level !== 'notYet');
      say(g + ' guessers told of an error', named); say(g + ' guessers read as above chance', passed); assert(named < .2, g + ' names errors for guessers'); assert(passed < .05, g + ' passes guessers'); }
    const found = { 'picks-louder-always': top, 'high-means-loud': (t) => t.features.ask === 'louder' ? high(t) : 1 - high(t), 'mixed-up': (t) => 1 - t.answer };
    for (const [id, child] of Object.entries(found)) { const v = told(runs('louder', L, 10, child), id); say('fixed ' + id + ' child read correctly', v); assert(v > .6, id + ' missed'); }
    const Z = runs('longer', { ratio: [.75, .88] }, 10, (t) => { const f = t.options.map((o) => o.face), end = (b) => b.x + b.len, far = end(f[0]) > end(f[1]) ? 0 : 1; return t.features.ask === 'longer' ? far : 1 - far; });
    { const v = told(Z, 'looks-at-one-end'); say('child who looks at the right end only, read correctly', v); assert(v > .5, 'one-end child missed'); }
    { const v = told(runs('longer', { ratio: [.75, .88] }, 10, () => rand.int(0, 1))); say('longer guessers told of an error', v); assert(v < .2); }
    for (const [what, child] of [['all', (t) => t.stim.shapes.map((_, i) => i)], ['none', () => []]]) assert.strictEqual(told(runs('findTriangles', kinds, 6, child)), 0, 'tapping ' + what + ' must name no shape error');
    assert(told(runs('catchSlip', { to: 5, errors: ['skip', 'swap'] }, 8, () => rand.int(0, 4))) < .2, 'random tapper told of an error');
    for (const [g, p] of [['emptyPlate', { word: 'zero', max: 5, things: ['x'] }]]) assert(share(runs(g, p, 8, (t) => t.options.findIndex((o) => o.face.n === 0)), (l) => PG.verdict(l).level !== 'notYet') < .05, 'always tapping the empty plate passes');
    assert.strictEqual(PG.verdict([]).level, 'notYet'); assert.strictEqual(PG.pattern([]), null);
    const gap = told(runs('findTriangles', kinds, 6, (t) => t.stim.shapes.map((s, i) => t.answer.includes(i) || s.kind === 'open' ? i : -1).filter((i) => i >= 0)), 'ignores-gap');
    say('child who ignores gaps read correctly', gap); assert(share(runs('giveN', { min: 1, max: 10, things: ['block'] }, 6, (t) => t.answer), (l) => PG.verdict(l).level === 'strong') === 1);
  },
  replay() { const p = { min: 1, max: 9, layouts: ['scatter'] }; for (const s of [0, 7, 99999]) assert.strictEqual(JSON.stringify(PG.gen('howMany', p, s)), JSON.stringify(PG.gen('howMany', p, s))); },
};
Object.assign(T, require('./test_numbers.js')(PG, run, share), require('./test_drawings.js')(PG, run, share), require('./test_charts.js')(PG, run, share));
{ const A = require('./test_algebra.js'), base = A(PG); Object.assign(T, A.tests(base), require('./test_figures.js')(PG, base.kit)); } // ages 11 to 15
let bad = 0;
for (const [k, f] of Object.entries({ ...T, ...extra })) { try { f(); console.log('PASS', k); } catch (e) { bad++; console.log('FAIL', k, e.message); } }
const untested = PG.names.filter((n) => !T[n]); if (untested.length) { bad++; console.log('FAIL no property test for', untested.join()); }
process.exit(bad ? 1 : 0);
