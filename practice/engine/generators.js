/* Practice task generators. Pure: gen(name, params, seed) -> task. Same seed, same task.
   Works in the browser (window.PG) and in Node (require). Tests: node practice/engine/test_generators.js
   Task: {gen, seed, say:{key, vars}, stim, respond, options?, answer, guess, readError?, slips?, features}
   - `guess` is the chance that a random response is right.
   - `answer` is computed from the stimulus. `say.key` names wording kept in practice/text/, never here.
   - options[i].error, or readError(response), names the misunderstanding a wrong response suggests.
   - `slips(response)` lists every error this item gave a chance to make: {id, hit, p}, p being the chance that a
     random response hits it. pattern() names an error only when guessing would rarely produce that many hits.
   - `features` exposes the confounds that the property tests balance.
   Design rules and their evidence: practice/research/*.md (no yes/no items, no printed text needed). */
(function (root, make) {
  if (typeof module === 'object' && module.exports) { module.exports = make(); require('./numbers.js')(module.exports); require('./drawings.js')(module.exports); require('./charts.js')(module.exports); for (const f of ['algebra', 'equations', 'figures', 'geometry']) require(`./${f}.js`)(module.exports); } else root.PG = make();
})(typeof self !== 'undefined' ? self : this, function () {
  function rng(seed) { // mulberry32
    let a = seed >>> 0;
    const next = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    for (let i = 0; i < 4; i++) next();
    const R = { next, int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)), num: (lo, hi) => lo + next() * (hi - lo),
      bool: () => next() < 0.5, pick: (xs) => xs[Math.floor(next() * xs.length)],
      shuffle: (xs) => { const a = xs.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; } };
    return R;
  }
  const need = (ok, msg) => { if (!ok) throw new Error(msg); };

  // n points in a unit square, no two closer than the spacing for that n
  const spacing = (n) => n <= 5 ? 0.24 : n <= 10 ? 0.17 : 0.12;
  function scatter(R, n) {
    const gap = spacing(n);
    for (let tries = 0; tries < 200; tries++) {
      const pts = [];
      for (let k = 0; k < 400 && pts.length < n; k++) {
        const p = [R.num(0.08, 0.92), R.num(0.08, 0.92)];
        if (pts.every((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) >= gap)) pts.push(p);
      }
      if (pts.length === n) return pts;
    }
    throw new Error('scatter: cannot place ' + n);
  }
  const DICE = { 1: [[.5, .5]], 2: [[.3, .3], [.7, .7]], 3: [[.25, .25], [.5, .5], [.75, .75]],
    4: [[.3, .3], [.7, .3], [.3, .7], [.7, .7]], 5: [[.25, .25], [.75, .25], [.5, .5], [.25, .75], [.75, .75]] };
  function layout(R, n, kind) {
    if (kind === 'dice') { need(DICE[n], 'dice layout covers 1-5'); return DICE[n]; }
    if (kind === 'line') { need(n <= 10, 'line layout covers 1-10'); const span = n <= 5 ? R.num(0.45, 0.84) : 0.84, x0 = (1 - span) / 2;
      return Array.from({ length: n }, (_, i) => [n === 1 ? .5 : x0 + span * i / (n - 1), .5]); }
    if (kind === 'rows') { need(n > 5 && n <= 20, 'rows layout covers 6-20'); const rows = Math.ceil(n / 5); // short last row
      return Array.from({ length: n }, (_, i) => [.14 + .18 * (i % 5), .5 + .18 * (Math.floor(i / 5) - (rows - 1) / 2)]); }
    if (kind === 'ring') { need(n >= 5 && n <= 20, 'ring layout covers 5-20'); const a = R.num(0, 2 * Math.PI);
      return Array.from({ length: n }, (_, i) => [.5 + .41 * Math.cos(a + 2 * Math.PI * i / n), .5 + .41 * Math.sin(a + 2 * Math.PI * i / n)]); }
    return scatter(R, n);
  }

  const G = {};

  // How many? The picture is covered before the child answers, so the result of the count must be used.
  // params: min, max, layouts[], answerAs ('spoken'|'dots'|'numeral'), flashMs?, choices?
  // 'numeral' also tests numeral reading: use it only where that is the skill.
  G.howMany = (p, R) => {
    const n = R.int(p.min, p.max), kind = R.pick(p.layouts), pts = layout(R, n, kind), as = p.answerAs || 'spoken';
    need(['spoken', 'dots', 'numeral'].includes(as), 'answerAs ' + as);
    const lo = as === 'dots' ? 1 : Math.max(0, p.min - 1), hi = p.max + 2, want = p.choices || 3;
    const pool = []; for (let v = lo; v <= hi; v++) if (v !== n) pool.push(v);
    // Which side the neighbours fall on is random, so "pick the middle number" does not work.
    const under = pool.filter((v) => v < n).reverse(), over = pool.filter((v) => v > n), below = R.int(0, Math.min(want - 1, under.length));
    const wrong = under.slice(0, below).concat(over.slice(0, want - 1 - below));
    need(wrong.length === want - 1, 'howMany: range too small for ' + want + ' options');
    const why = (v) => v === n ? null : v === n - 1 ? 'missed-one' : v === n + 1 ? 'counted-one-twice' : 'far-off';
    const options = R.shuffle([n].concat(wrong)).map((v) => Object.assign({ value: v, error: why(v) },
      as === 'dots' ? { pts: scatter(R, v) } : {})); // a new layout each time, so matching the picture fails
    return { say: { key: p.flashMs ? 'howMany.flash' : 'howMany', vars: {} },
      stim: { type: 'dots', pts, flashMs: p.flashMs || null, coverBeforeAnswer: true },
      respond: 'tap-option', answerAs: as, options, answer: options.findIndex((o) => o.value === pts.length),
      features: { n, kind, rank: options.map((o) => o.value).sort((a, b) => a - b).indexOf(n) } };
  };

  // Put out N from a bigger pile. Spares are always left, and nothing stops the child at N.
  G.giveN = (p, R) => {
    const n = R.int(p.min, p.max), pile = n + R.int(3, 6);
    // For 1-3 any wrong amount means the number is not exact yet; "one off" only means a lost count above that.
    const readError = (got) => got === n ? null : got === pile ? 'gave-all' : n <= 3 ? 'small-number-loose' : Math.abs(got - n) === 1 ? 'off-by-one' : 'gave-a-handful';
    const tally = {}; for (let g = 1; g <= pile; g++) { const e = readError(g); if (e) tally[e] = (tally[e] || 0) + 1; }
    return { say: { key: 'giveN', vars: { n } }, stim: { type: 'pile', count: pile, thing: R.pick(p.things) }, respond: 'move-set', noAutoStop: true, answer: n, guess: 1 / pile, readError,
      slips: (got) => Object.entries(tally).map(([id, k]) => ({ id, hit: readError(got) === id, p: k / pile })), features: { n, pile } };
  };

  // A puppet counts aloud. Tap when it slips; let it finish if it does not. The key is the slip's place, or -1.
  // params: to, errors[]. For about 4 and up; younger children do better producing the count with an adult.
  G.catchSlip = (p, R) => {
    const seq = Array.from({ length: p.to }, (_, i) => i + 1), ok = R.next() < 1 / 3;
    let err = null;
    if (!ok) { err = R.pick(p.errors); const i = R.int(1, p.to - 2); // never the first or last word
      if (err === 'skip') seq.splice(i, 1); else if (err === 'repeat') seq.splice(i, 0, seq[i]);
      else if (err === 'swap') [seq[i], seq[i + 1]] = [seq[i + 1], seq[i]]; else throw new Error('unknown slip ' + err); }
    const key = seq.findIndex((v, i) => v !== i + 1);
    return { say: { key: 'catchSlip', vars: { to: p.to } }, stim: { type: 'speech-seq', seq }, respond: 'tap-when', answer: key, guess: 1 / 3,
      slips: (at) => key < 0 ? [{ id: 'stopped-a-right-count', hit: at >= 0, p: 2 / 3 }] : [{ id: 'missed-' + err, hit: at < 0, p: 1 / 3 }, { id: 'tapped-elsewhere', hit: at >= 0 && at !== key, p: (p.to - 2) / p.to }],
      readError: (at) => at === key ? null : key < 0 ? 'stopped-a-right-count' : at < 0 ? 'missed-' + err : 'tapped-elsewhere', features: { ok, err } };
  };

  // The count stops: which word comes next? Options are heard, not read. params: min, max (last word said), run, choices?,
  // step? (skip counting: the last word is a multiple of step, and going back to ones is an error of its own)
  G.nextNumber = (p, R) => {
    const step = p.step || 1, n = step * R.int(Math.ceil(p.min / step), Math.floor(p.max / step)), run = Math.min(p.run == null ? 3 : p.run, n / step);
    need(run >= 1, 'nextNumber: run must be at least 1');
    const lead = Array.from({ length: run }, (_, i) => n - (run - 1 - i) * step);
    const wrong = [[n + 2 * step, 'skipped-one'], [n, 'said-the-last-word'], [n - step, 'went-back'], [step, 'started-again'], [n + 3 * step, 'far-off']]
      .concat(step > 1 ? [[n + 1, 'back-to-ones']] : []).filter(([v], i, all) => v > 0 && v !== n + step && all.findIndex(([w]) => w === v) === i);
    const options = R.shuffle([{ value: n + step, error: null }].concat(R.shuffle(wrong).slice(0, (p.choices || 3) - 1).map(([value, error]) => ({ value, error }))));
    return { say: { key: step > 1 ? 'nextNumber.skip' : 'nextNumber', vars: { step: { 2: 'twos', 5: 'fives', 10: 'tens' }[step] || step + 's' } }, stim: { type: 'speech-seq', seq: lead }, respond: 'tap-option', answerAs: 'spoken', options,
      answer: options.findIndex((o) => o.value === lead[lead.length - 1] + step), features: { n, run, step } };
  };

  // Shapes are data; the answer is read from the data.
  const isTriangle = (s) => s.closed && s.pts.length === 3 && !s.curved.length;
  function angles(pts) { return pts.map((b, i) => { const a = pts[(i + pts.length - 1) % pts.length], c = pts[(i + 1) % pts.length];
    const u = [a[0] - b[0], a[1] - b[1]], v = [c[0] - b[0], c[1] - b[1]];
    return Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))))) * 180 / Math.PI; }); }
  function fit(pts, turn) { // rotate, then scale into a unit box so size gives nothing away
    const c = Math.cos(turn), s = Math.sin(turn), q = pts.map(([x, y]) => [x * c - y * s, x * s + y * c]);
    const xs = q.map((p) => p[0]), ys = q.map((p) => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys);
    const k = 0.8 / Math.max(Math.max(...xs) - x0, Math.max(...ys) - y0), w = (Math.max(...xs) - x0) * k, h = (Math.max(...ys) - y0) * k;
    return q.map(([x, y]) => [(x - x0) * k + (1 - w) / 2, (y - y0) * k + (1 - h) / 2]);
  }
  function tri(R, kind) { // kind: equal | lopsided | thin
    const A = kind === 'equal' ? [60, 60] : kind === 'thin' ? [R.num(24, 30), R.num(76, 90)] : [R.num(32, 48), R.num(66, 100)];
    const [a, b] = A.map((d) => d * Math.PI / 180), c = Math.PI - a - b, ac = Math.sin(b) / Math.sin(c);
    return [[0, 0], [1, 0], [ac * Math.cos(a), ac * Math.sin(a)]];
  }
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  function shape(R, kind, turned) {
    // Screen y runs down, so pi points the apex up. An equal triangle looks the same every third of a turn, so stay clear of those.
    const third = 2 * Math.PI / 3, turn = Math.PI + (!turned ? 0 : kind === 'equal' ? R.int(0, 2) * third + R.num(.45, third - .45) : R.num(.35, 2 * Math.PI - .35));
    const base = tri(R, kind === 'equal' || kind === 'thin' ? kind : 'lopsided'), s = { kind, turned, pts: base, closed: true, curved: [], gap: null };
    if (kind === 'curved-side') s.curved = [R.int(0, 2)];
    else if (kind === 'open') { s.closed = false; s.gap = R.int(0, 2); }
    else if (kind === 'snipped') { const [a, b, c] = base; s.pts = [a, b, mix(b, c, .68), mix(a, c, .68)]; }
    else if (kind === 'four-sides') s.pts = [[0, 0], [1, 0], [R.num(.85, 1.05), R.num(.6, .8)], [R.num(0, .15), R.num(.6, .8)]];
    s.pts = fit(s.pts, turn); return s;
  }

  const allOrNone = (picked, shapes) => !picked.length || picked.length === shapes.length; // tapping all or none says nothing about shapes
  // Find all the triangles. Misses and false picks are read separately. params: yes[], no[], count?, turnRate?
  const MISSED = { equal: 'only-point-up', lopsided: 'only-equal-sides', thin: 'only-equal-sides' };
  const TOOK = { 'curved-side': 'pointy-is-enough', open: 'ignores-gap', snipped: 'ignores-corner-count', 'four-sides': 'any-shape' };
  G.findTriangles = (p, R) => {
    const count = p.count || 6, nYes = R.int(2, Math.max(2, count - 2)), rate = p.turnRate == null ? .75 : p.turnRate;
    const shapes = R.shuffle(Array.from({ length: count }, (_, i) => shape(R, R.pick(i < nYes ? p.yes : p.no), R.next() < rate)));
    const key = shapes.map((s, i) => isTriangle(s) ? i : -1).filter((i) => i >= 0);
    const idOf = (s) => !isTriangle(s) ? TOOK[s.kind] : s.kind === 'equal' && !s.turned ? 'missed-a-plain-one' : MISSED[s.kind];
    let ways = 1; for (let i = 0; i < nYes; i++) ways = ways * (count - i) / (i + 1); // guessing, even knowing how many there are
    return { say: { key: 'findTriangles', vars: {} }, stim: { type: 'shapes', shapes }, respond: 'tap-all', answer: key, guess: 1 / ways,
      slips: (picked) => allOrNone(picked, shapes) ? [] : shapes.map((s, i) => ({ id: idOf(s), hit: isTriangle(s) !== picked.includes(i), p: .5 })),
      readError: (picked) => shapes.flatMap((s, i) => isTriangle(s) === picked.includes(i) ? [] : [idOf(s)]),
      features: { nYes, count } };
  };

  // Two sounds: which is louder / quieter? Pitch and length vary on their own, so they cannot be the cue.
  // params: gapDb, durs[], freqPairs[]. The loud one is the reference level.
  // Small speakers fade below about 1 kHz (up to 12 dB an octave) and so do ears, so low or far-apart pitches could
  // reverse the key on a phone. The guard keeps the loud one at least 5 dB ahead in that worst case. Not measured on devices.
  G.louder = (p, R) => {
    for (const [a, b] of p.freqPairs) need(Math.min(a, b) >= 500 && Math.max(a, b) <= 2000 && p.gapDb >= 15 * Math.abs(Math.log2(a / b)) + 5, 'louder: a phone speaker could reverse ' + a + '/' + b);
    const firstLoud = R.bool(), ask = R.pick(['louder', 'quieter']), freqs = R.shuffle(R.pick(p.freqPairs));
    const sounds = [0, 1].map((i) => ({ freq: freqs[i], dur: R.pick(p.durs), db: (i === 0) === firstLoud ? 0 : -p.gapDb }));
    const top = sounds[0].db > sounds[1].db ? 0 : 1, key = ask === 'louder' ? top : 1 - top;
    // Wrong, and the wrong pick is the one pitch would suggest: the child may hear "high" as "loud".
    const pitchPick = (sounds[0].freq > sounds[1].freq) === (ask === 'louder') ? 0 : 1;
    return { say: { key: 'louder.' + ask, vars: {} }, stim: { type: 'two-sounds', sounds }, respond: 'tap-sound', answer: key, guess: .5,
      readError: (i) => i === key ? null : i === pitchPick ? 'high-means-loud' : 'mixed-up',
      // Three rival readings, each scored only where it predicts a wrong pick.
      slips: (i) => [{ id: 'mixed-up', hit: i !== key, p: .5 }].concat(pitchPick !== key ? [{ id: 'high-means-loud', hit: i !== key, p: .5 }] : [],
        ask === 'quieter' ? [{ id: 'picks-louder-always', hit: i !== key, p: .5 }] : [{ id: 'picks-quieter-always', hit: i !== key, p: .5 }]),
      features: { ask, loudIsHigher: sounds[top].freq > sounds[1 - top].freq, loudIsLonger: Math.sign(sounds[top].dur - sounds[1 - top].dur) } };
  };

  // Two sounds that differ in one way: pitch, length or speed. Loudness varies a little on its own and is scored as a rival reading.
  // params: by 'pitch' | 'length' | 'speed'; semitones (pitch), ratio (length, speed)
  G.soundPair = (p, R) => {
    const words = { pitch: ['higher', 'lower'], length: ['longer', 'shorter'], speed: ['faster', 'slower'] }[p.by]; need(words, 'soundPair: by must be pitch, length or speed');
    const w = R.int(0, 1), hot = R.int(0, 1), right = w ? 1 - hot : hot, soft = R.int(0, 1); let more, less; // `more` is the higher, longer or faster one, at place `hot`
    if (p.by === 'pitch') { need(p.semitones <= 12, 'soundPair: a phone fades low sounds, so stay within an octave'); const up = Math.pow(2, p.semitones / 12), f = R.num(700, 2000 / up), dur = R.pick([.6, .8]); more = { freq: f * up, dur }; less = { freq: f, dur }; }
    else if (p.by === 'length') { const f = R.num(700, 1200), d = R.num(.35, .5); more = { freq: f, dur: d * p.ratio }; less = { freq: f, dur: d }; }
    else { // same number of beats or about the same total time, so neither "ends sooner" nor "more beats" is a sure sign
      const f = R.num(700, 1200), gap = R.num(.2, .26), n = 4, same = R.bool(), beat = (g, k) => ({ freq: f, beats: k, gap: g, dur: g * (k - 1) + .12 });
      more = beat(gap, same ? n : Math.round((n - 1) * p.ratio) + 1); less = beat(gap * p.ratio, n); }
    const sounds = hot ? [less, more] : [more, less]; sounds.forEach((s, i) => { s.db = i === soft ? -5 : 0; });
    // Small speakers make the low sound quieter by themselves, so with pitch the loudness reading cannot be trusted.
    const fair = p.by !== 'pitch', loudPick = w ? soft : 1 - soft, id = 'sound.' + words[w];
    return { say: { key: id, vars: {} }, stim: { type: 'two-sounds', sounds }, respond: 'tap-sound', answer: right, guess: .5,
      readError: (i) => i === right ? null : fair && i === loudPick ? 'follows-the-loudness' : 'mixed-up',
      slips: (i) => [{ id: 'mixed-up', hit: i !== right, p: .5 }, { id: 'picks-' + words[1 - w] + '-always', hit: i !== right, p: .5 }].concat(fair && loudPick !== right ? [{ id: 'follows-the-loudness', hit: i !== right, p: .5 }] : []),
      features: { ask: id, by: p.by, hot, softRight: soft === right } };
  };

  // ---- Picture-choice tasks. stim: {type:'choose', show?: face}. options[i].face is what the child taps; options[i].speak is
  // said on a tap. `why` is the line for a wrong answer. A face is data {type, ...}; practice/runner.js draws it.
  const choose = (R, say, right, wrong, extra) => { const options = R.shuffle([Object.assign({ error: null }, right)].concat(wrong));
    return Object.assign({ say, stim: { type: 'choose', show: null }, respond: 'tap-option', answerAs: 'face', options, answer: options.findIndex((o) => o.error === null), features: {} }, extra); };

  // Find every circle / square / rectangle. The answer is read from the geometry. params: targets[], no[], count?, turnRate?
  // Squares never appear in "find the rectangles": a square is one, and that needs teaching, not marking.
  const right4 = (s) => !s.round && s.closed && s.pts.length === 4 && angles(s.pts).every((a) => Math.abs(a - 90) < 1e-6);
  const sides = (s) => s.pts.map((q, i) => Math.hypot(q[0] - s.pts[(i + 1) % s.pts.length][0], q[1] - s.pts[(i + 1) % s.pts.length][1]));
  const isShape = { circle: (s) => !!s.round && s.closed && s.round[0] === s.round[1], rectangle: right4,
    square: (s) => right4(s) && Math.max(...sides(s)) - Math.min(...sides(s)) < 1e-6, triangle: (s) => !s.round && isTriangle(s) };
  const DRAW = {
    circle: () => ({ round: [1, 1] }), oval: (R) => ({ round: [1, R.num(.5, .68)] }), 'open-circle': () => ({ round: [1, 1], closed: false }),
    square: () => ({ pts: [[0, 0], [1, 0], [1, 1], [0, 1]] }), rectangle: (R) => { const h = R.num(.35, .65); return { pts: [[0, 0], [1, 0], [1, h], [0, h]] }; },
    slanted: (R) => { const a = R.num(58, 68) * Math.PI / 180, h = R.num(.45, .6); return { pts: [[0, 0], [1, 0], [1 + h * Math.cos(a), h * Math.sin(a)], [h * Math.cos(a), h * Math.sin(a)]] }; },
    diamond: (R) => { const a = R.num(55, 68) * Math.PI / 180; return { pts: [[0, 0], [1, 0], [1 + Math.cos(a), Math.sin(a)], [Math.cos(a), Math.sin(a)]] }; },
    triangle: (R) => ({ pts: tri(R, 'lopsided') }),
    'even-triangle': () => ({ pts: [[0, 0], [1, 0], [.5, -Math.sqrt(3) / 2]] }), pentagon: () => ({ pts: Array.from({ length: 5 }, (_, i) => [Math.sin(i * .4 * Math.PI), -Math.cos(i * .4 * Math.PI)]) }) };
  const TOOK2 = { oval: 'oval-is-round', 'open-circle': 'ignores-gap', slanted: 'ignores-corners', diamond: 'ignores-corners' };
  G.findShapes = (p, R) => {
    const target = R.pick(p.targets), count = p.count || 6, nYes = R.int(2, Math.max(2, count - 2)), rate = p.turnRate == null ? .5 : p.turnRate, is = isShape[target];
    const pool = p.no.filter((k) => k !== target && !(target === 'rectangle' && k === 'square')); need(is && pool.length, 'findShapes: ' + target);
    const shapes = R.shuffle(Array.from({ length: count }, (_, i) => { const kind = i < nYes ? target : R.pick(pool), turned = R.next() < rate, scale = R.num(.6, 1);
      const s = Object.assign({ kind, turned, scale, closed: true, curved: [], gap: null, pts: [] }, DRAW[kind](R));
      s.angle = !turned ? 0 : kind === 'square' ? R.num(25, 65) : R.num(20, 160); // degrees; a square looks the same every 90
      if (!s.round) s.pts = fit(s.pts, s.angle * Math.PI / 180).map(([x, y]) => [.5 + (x - .5) * scale, .5 + (y - .5) * scale]); return s; }));
    const hits = shapes.map((s, i) => is(s) ? i : -1).filter((i) => i >= 0);
    const idOf = (s) => is(s) ? (s.turned && target !== 'circle' ? 'only-flat-ones' : 'missed-a-plain-one') : target === 'square' && s.kind === 'rectangle' ? 'ignores-side-lengths' : TOOK2[s.kind] || 'any-shape';
    let ways = 1; for (let i = 0; i < nYes; i++) ways = ways * (count - i) / (i + 1);
    return { say: { key: 'findShapes.' + target, vars: {} }, target, stim: { type: 'shapes', shapes }, respond: 'tap-all', answer: hits, guess: 1 / ways,
      readError: (picked) => shapes.flatMap((s, i) => is(s) === picked.includes(i) ? [] : [idOf(s)]),
      slips: (picked) => allOrNone(picked, shapes) ? [] : shapes.map((s, i) => ({ id: idOf(s), hit: is(s) !== picked.includes(i), p: .5 })), features: { target, nYes, count } };
  };

  // What are the next two? Four pairs to choose from, so "not the same as the last one" is not enough.
  // The row stops mid-unit half the time. params: pairs [[item, item]...]
  // Hear a clue, tap every shape that fits. The answer is read from the geometry. params: clues[], count?, turnRate?
  const CLUE = { corners4: (s) => !s.round && s.pts.length === 4, corners0: (s) => !!s.round, straight: (s) => !s.round, equal: (s) => !s.round && Math.max(...sides(s)) - Math.min(...sides(s)) < 1e-6 };
  G.shapeClue = (p, R) => {
    const clue = p.clues.length > 1 && p.clues.includes('corners4') && R.bool() ? 'corners4' : R.pick(p.clues.filter((c) => p.clues.length === 1 || c !== 'corners4')), fits = CLUE[clue], count = p.count || 6, rate = p.turnRate == null ? .5 : p.turnRate; need(fits, 'shapeClue: ' + clue);
    const make = (kind) => { const turned = R.next() < rate, scale = R.num(.6, 1), s = Object.assign({ kind, turned, scale, closed: true, curved: [], gap: null, pts: [] }, DRAW[kind](R)); s.angle = !turned ? 0 : kind === 'square' ? R.num(25, 65) : R.num(20, 160);
      while (kind === 'triangle' && Math.max(...sides(s)) / Math.min(...sides(s)) < 1.3) s.pts = tri(R, 'lopsided'); // never nearly equal
      if (!s.round) s.pts = fit(s.pts, s.angle * Math.PI / 180).map(([x, y]) => [.5 + (x - .5) * scale, .5 + (y - .5) * scale]); return s; };
    const kinds = ['square', 'rectangle', 'slanted', 'diamond', 'triangle', 'even-triangle', 'pentagon', 'circle', 'oval'], yes = kinds.filter((k) => fits(make(k))), no = kinds.filter((k) => !yes.includes(k)), nYes = R.int(2, count - 2);
    const deal = (ks, m) => { const out = []; while (out.length < m) out.push(...R.shuffle(ks)); return out.slice(0, m); }; // different kinds first
    const four = (k) => ['square', 'rectangle', 'slanted', 'diamond'].includes(k), odd = (k) => ['triangle', 'even-triangle', 'pentagon'].includes(k);
    // At least one shape in each round breaks the habit "tap everything with four corners" (or, for four corners, "tap everything with straight sides").
    const force = (ks, m, ...wants) => { const out = wants.filter(Boolean).map((w) => R.pick(ks.filter(w))); return out.concat(deal(ks.filter((k) => !out.includes(k)), m - out.length)); }, round = (k) => k === 'circle';
    const shapes = R.shuffle(force(yes, nYes, clue === 'straight' || clue === 'equal' ? odd : null).concat(force(no, count - nYes, clue === 'corners4' ? odd : clue === 'equal' ? four : null, clue === 'equal' ? round : null)).map(make)), hits = shapes.map((s, i) => fits(s) ? i : -1).filter((i) => i >= 0);
    const plain = (s) => s.kind === 'circle' || (!s.turned && ['square', 'rectangle', 'triangle', 'even-triangle'].includes(s.kind)), idOf = (s) => !fits(s) ? 'ignores-the-clue' : plain(s) ? 'missed-a-plain-one' : 'usual-look-only';
    let ways = 1; for (let i = 0; i < nYes; i++) ways = ways * (count - i) / (i + 1);
    return { say: { key: 'shapeClue.' + clue, vars: {} }, target: 'clue.' + clue, whyNot: 'why.clue.not.' + clue, stim: { type: 'shapes', shapes }, respond: 'tap-all', answer: hits, guess: Math.max(1 / ways, p.clues.length > 1 ? .5 : 0), // four corners is asked half the time; a habit can fit that, or all the rest
      readError: (picked) => shapes.flatMap((s, i) => fits(s) === picked.includes(i) ? [] : [idOf(s)]),
      slips: (picked) => allOrNone(picked, shapes) ? [] : shapes.map((s, i) => ({ id: idOf(s), hit: fits(s) !== picked.includes(i), p: .5 })), features: { clue, nYes, count } };
  };
  G.nextPair = (p, R) => {
    const [a, b] = R.shuffle(R.pick(p.pairs)), len = R.int(5, 6), row = Array.from({ length: len }, (_, i) => i % 2 ? b : a), last = row[len - 1], other = last === a ? b : a;
    const opt = (x, y, error) => ({ face: { type: 'things', items: [x, y] }, error });
    return choose(R, { key: 'nextPair', vars: {} }, opt(other, last, null), [opt(last, other, 'repeats-the-last'), opt(other, other, 'stops-alternating'), opt(last, last, 'more-of-the-last')],
      { stim: { type: 'choose', show: { type: 'things', items: row } }, why: 'why.nextPair', features: { row, len } });
  };

  // What comes next in a row whose unit has three places (ABC, AAB, ABB)? Shows two or more whole units and may stop mid-unit.
  // AAB and ABB offer two things, so ask for 8 items or more.
  // An ABC row offers all three things, so falling back to "take turns" is a wrong answer you can see. params: units [[x,y,z]...]
  G.nextOne = (p, R) => {
    const u = R.pick(p.units), kinds = [...new Set(u)]; need(u.length === 3 && kinds.length > 1, 'nextOne: a unit is three places with two or three kinds');
    const doubles = kinds.length === 2 && R.bool(), len = kinds.length === 3 ? R.int(6, 8) : R.pick([6, 7, 8].filter((n) => (u[n % 3] === u[(n - 1) % 3]) === doubles)), row = Array.from({ length: len }, (_, i) => u[i % 3]), next = u[len % 3], last = row[len - 1];
    const name = (v) => v === last ? 'repeats-the-last' : 'takes-turns'; // the only other thing is the one two places back
    const wrong = kinds.filter((v) => v !== next).map((v) => ({ face: { type: 'things', items: [v] }, error: name(v) }));
    return choose(R, { key: 'nextOne', vars: {} }, { face: { type: 'things', items: [next] } }, wrong,
      { stim: { type: 'choose', show: { type: 'things', items: row } }, guess: 1 / kinds.length, why: 'why.nextOne', features: { row, len } });
  };

  // Put a change in order: first, next, last. The prompt tells what is happening, so each set has one right order.
  // Drawn changes use three random stages out of five. params: kinds[] from CHANGE. Three-year-olds fail this for other reasons.
  const CHANGE = { tower: 5, cookie: 5, candle: 5, glass: 5, plant: 5, balloon: 5, chick: ['🥚', '🐣', '🐔'], butterfly: ['🥚', '🐛', '🦋'], person: ['👶', '🧒', '🧓'] };
  G.orderPics = (p, R) => {
    const kind = R.pick(p.kinds), c = CHANGE[kind]; need(c, 'orderPics: unknown change ' + kind);
    const at = Array.isArray(c) ? [0, 1, 2] : R.shuffle([0, 1, 2, 3, 4]).slice(0, 3).sort(), place = R.shuffle([0, 1, 2]);
    const options = place.map((k) => ({ value: k, face: Array.isArray(c) ? { type: 'things', items: [c[k]] } : { type: 'change', kind, at: at[k] } })), answer = [0, 1, 2].map((k) => place.indexOf(k));
    const back = (r) => r.join() === answer.slice().reverse().join();
    return { say: { key: 'order.' + kind, vars: {} }, stim: { type: 'order' }, respond: 'tap-order', options, answer, guess: 1 / 6, why: 'why.order.' + kind,
      readError: (r) => r.join() === answer.join() ? null : back(r) ? 'backwards' : 'mixed-order',
      slips: (r) => [{ id: 'backwards', hit: back(r), p: 1 / 6 }, { id: 'mixed-order', hit: r.join() !== answer.join() && !back(r), p: 4 / 6 }], features: { kind, at } };
  };

  // Which is longer / shorter? The ends do not line up, and thickness and place vary on their own.
  // params: ratio [lo, hi] (short : long), aligned? (share of items with level ends)
  G.longer = (p, R) => {
    const ask = R.pick(['longer', 'shorter']), long = R.num(.6, .72), short = long * R.num(...p.ratio), level = R.next() < (p.aligned || 0), colors = R.shuffle(['blue', 'orange']);
    // When not level, the short one always reaches further on one side, so a child who looks at that end is misled.
    const lure = !level, leftSide = R.bool(), xs = level ? [.05, .05] : [.05, .95 - short];
    const bars = [{ len: long, x: xs[0] }, { len: short, x: xs[1] }].map((b, i) => ({ type: 'bar', len: b.len, x: !level && leftSide ? 1 - b.x - b.len : b.x, thick: R.num(.35, .8), color: colors[i] }));
    const i = ask === 'longer' ? 0 : 1, t = choose(R, { key: 'longer.' + ask, vars: {} }, { face: bars[i] }, [{ face: bars[1 - i], error: 'mixed-up-lengths' }], { layout: 'list', why: 'why.longer.' + ask, guess: .5, features: { ask, lure, level } });
    t.slips = (got) => [{ id: 'mixed-up-lengths', hit: got !== t.answer, p: .5 }].concat(ask === 'shorter' ? [{ id: 'picks-longer-always', hit: got !== t.answer, p: .5 }] : [], lure ? [{ id: 'looks-at-one-end', group: leftSide ? 'left' : 'right', hit: got !== t.answer, p: .5 }] : []);
    return t;
  };

  // Clocks on the hour. 'pick': hear an hour, choose the clock. 'read': see a clock, choose a spoken hour.
  // 12 is left out (the hands overlap). params: as, hours?
  G.clockHour = (p, R) => {
    const h = p.hours ? R.pick(p.hours) : R.int(1, 11), near = R.pick([h - 1, h + 1].filter((v) => v >= 1 && v <= 11)), other = R.pick(Array.from({ length: 11 }, (_, i) => i + 1).filter((v) => v !== h && v !== near)), twelve = R.bool(), face = (short, long) => ({ type: 'clock', short, long });
    if (p.as === 'read') return choose(R, { key: 'clock.read', vars: {} }, { value: h, speak: h + " o'clock", face: { type: 'sound' } },
      [{ value: twelve ? 12 : other, speak: (twelve ? 12 : other) + " o'clock", face: { type: 'sound' }, error: twelve ? 'reads-the-long-hand' : 'another-hour' }, { value: near, speak: near + " o'clock", face: { type: 'sound' }, error: 'one-hour-off' }],
      { stim: { type: 'choose', show: face(h, 12) }, why: 'why.clock', features: { h } });
    return choose(R, { key: 'clock.pick', vars: { h } }, { face: face(h, 12) }, [{ face: face(12, h), error: 'swaps-the-hands' }, { face: face(near, 12), error: 'one-hour-off' }], { why: 'why.clock', features: { h } });
  };

  // Clocks at half past. The short hand sits halfway between two numbers. 6:30 is left out (the hands nearly overlap).
  // The near hour lies on either side, or "take the earlier one" would always win. Knowing only that the long hand is at 6
  // still leaves two options, so the guess is one in two. params: as, hours?
  G.clockHalf = (p, R) => {
    const wrap = (v) => (v + 11) % 12 + 1, h = R.pick((p.hours || [1, 2, 3, 4, 5, 7, 8, 9, 10, 11]).filter((v) => v !== 6)), n = R.pick([wrap(h + 1), wrap(h - 1)].filter((v) => v !== 6)), off = n === wrap(h + 1) ? 'takes-the-next-hour' : 'takes-the-hour-before';
    const face = (short, long) => ({ type: 'clock', short, long }), spoken = (speak, error) => ({ value: speak, speak, face: { type: 'sound' }, error }), extra = { guess: .5, why: 'why.clockHalf', features: { h, n } };
    if (p.as === 'read') return choose(R, { key: 'clock.readHalf', vars: { h } }, spoken('half past ' + h, null), [spoken('half past ' + n, off), R.bool() ? spoken("6 o'clock", 'reads-the-long-hand') : spoken(h + " o'clock", 'says-the-whole-hour')],
      Object.assign({ stim: { type: 'choose', show: face(h + .5, 6) } }, extra));
    return choose(R, { key: 'clock.pickHalf', vars: { h } }, { face: face(h + .5, 6) }, [{ face: face(n + .5, 6), error: off }, R.bool() ? { face: face(6, h), error: 'swaps-the-hands' } : { face: face(h, 12), error: 'says-the-whole-hour' }], extra);
  };

  // Tens rods and ones: how many altogether? Ones sit on either side. Numerals are part of this skill. params: tens [lo, hi], ones [lo, hi]
  G.tensOnes = (p, R) => {
    let t, o; do { t = R.int(...p.tens); o = R.int(...p.ones); } while (t === o || o === 0); // equal digits would hide a swap
    const n = 10 * t + o, wrong = [[t + o, 'each-ten-as-one'], [10 * (t + o), 'counts-ones-by-ten'], [10 * o + t, 'swaps-the-digits']].filter(([v], i, all) => v !== n && all.findIndex(([w]) => w === v) === i);
    const opt = (v, error) => ({ value: v, speak: String(v), face: { type: 'text', text: String(v) }, error });
    return choose(R, { key: 'tensOnes', vars: {} }, opt(n, null), wrong.map(([v, e]) => opt(v, e)), { stim: { type: 'choose', show: { type: 'blocks', tens: t, ones: o, onesFirst: R.bool() } },
      countAloud: Array.from({ length: t }, (_, i) => 10 * (i + 1)).concat(Array.from({ length: o }, (_, i) => 10 * t + i + 1)), guess: .5, why: 'why.tensOnes', features: { t, o } });
  };

  // Even or odd. 'dots': which group pairs up with none left (or one left)? 'numeral': which number is even / odd?
  // params: as, max (dots, up to 9), layout ('pairs' shows the one left over; 'scatter' makes the child do the pairing, so keep max at 7)
  G.evenOdd = (p, R) => {
    const ask = R.pick(['even', 'odd']), par = ask === 'even' ? 0 : 1;
    if (p.as === 'dots') { // one group fits, two do not; sizes are drawn apart from the answer
      const kind = (q) => R.shuffle(Array.from({ length: p.max - 1 }, (_, i) => i + 2).filter((v) => v % 2 === q)), n = kind(par)[0], others = kind(1 - par).slice(0, 2), opt = (v, error) => ({ value: v, face: { type: 'dots', pts: p.layout === 'pairs' ? Array.from({ length: v }, (_, i) => [.5 + (i % 2 ? .1 : -.1), .5 + .18 * (Math.floor(i / 2) - (Math.ceil(v / 2) - 1) / 2)]) : scatter(R, v) }, error });
      return choose(R, { key: 'evenOdd.dots.' + ask, vars: {} }, opt(n, null), others.map((v) => opt(v, 'miscounts-pairs')), { why: 'why.evenOdd.' + ask, features: { ask, n } }); }
    const make = (last, tens) => 10 * tens + last, end = (q) => R.pick([0, 2, 4, 6, 8]) + q, tensOf = (q) => R.pick([2, 4, 6, 8]) - q;
    const n = make(end(par), R.int(1, 9)), lure = make(end(1 - par), tensOf(par)), used = [n, lure]; let plain; do plain = make(end(1 - par), tensOf(1 - par)); while (used.includes(plain));
    const opt = (v, error) => ({ value: v, speak: String(v), face: { type: 'text', text: String(v) }, error });
    return choose(R, { key: 'evenOdd.numeral.' + ask, vars: {} }, opt(n, null), [opt(lure, 'first-digit-decides'), opt(plain, 'any-number')], { why: 'why.evenOdd.' + ask, features: { ask, n } });
  };

  // Above / below / beside. Same two things in each picture, so only the place differs. params: words[], things[], anchors[]
  G.place = (p, R) => {
    const word = R.pick(p.words), thing = R.pick(p.things), anchor = R.pick(p.anchors), flip = { above: 'below', below: 'above', beside: 'above' }[word];
    const opt = (where, error) => ({ face: { type: 'scene', thing, anchor, where, side: R.bool() ? 1 : -1 }, error });
    const third = ['above', 'below', 'beside'].find((w) => w !== word && w !== flip);
    return choose(R, { key: 'place.' + word, vars: { thing, anchor } }, opt(word, null), [opt(flip, word === 'beside' ? 'another-place' : 'opposite-place'), opt(third, 'another-place')], { why: 'why.place.' + word, features: { word } });
  };

  // Which plate has none / zero? Half the items ask for another amount, or "always tap the empty one" would pass.
  // params: word ('none'|'zero'), max, things[]
  G.emptyPlate = (p, R) => { const k = R.int(2, p.max), thing = R.pick(p.things), opt = (n, error) => ({ value: n, face: { type: 'plate', n, thing }, error });
    if (R.bool()) { const n = R.pick([1, k]), m = n === 1 ? k : 1; return choose(R, { key: 'emptyPlate.count', vars: { n } }, opt(n, null), [opt(0, 'picks-the-empty-one'), opt(m, 'another-amount')], { guess: .5, why: 'why.emptyPlate.count', features: { ask: n, k } }); }
    return choose(R, { key: 'emptyPlate.' + p.word, vars: {} }, opt(0, null), [opt(1, 'one-for-zero'), opt(k, 'some-for-zero')], { guess: .5, why: 'why.emptyPlate.' + p.word, features: { ask: 0, k } }); };

  // Pick the named colour. Objects have no usual colour, all options share a shape, shades vary. params: colors[], near (share of items with a neighbour colour)
  const HUES = { red: [0, 75, 48], orange: [28, 95, 52], yellow: [52, 95, 52], green: [130, 55, 40], blue: [215, 75, 48], purple: [275, 50, 48], pink: [335, 85, 78], brown: [25, 55, 28], black: [0, 0, 8], white: [0, 0, 99] };
  const NEAR = { red: ['orange', 'pink'], orange: ['red', 'yellow', 'brown'], yellow: ['orange'], green: ['blue'], blue: ['purple', 'green'], purple: ['blue', 'pink'], pink: ['red', 'purple'], brown: ['orange', 'black'], black: ['brown'], white: ['yellow'] };
  G.colorPick = (p, R) => {
    const c = R.pick(p.colors), shape = R.pick(['ball', 'block', 'star']), close = NEAR[c].filter((x) => p.colors.includes(x)), far = R.shuffle(p.colors.filter((x) => x !== c && !NEAR[c].includes(x)));
    const use = close.length && R.next() < p.near ? [R.pick(close), far[0]] : far.slice(0, 2); need(use.length === 2 && use.every(Boolean), 'colorPick: too few colors');
    const opt = (x, error) => { const [h, s, l] = HUES[x], d = x === 'black' || x === 'white' ? 0 : R.num(-4, 4); return { value: x, face: { type: 'swatch', shape, fill: `hsl(${h} ${s}% ${(l + d).toFixed(1)}%)` }, error }; };
    return choose(R, { key: 'colorPick', vars: { color: c } }, opt(c, null), use.map((x) => opt(x, NEAR[c].includes(x) ? 'neighbor-color' : 'other-color')), { why: 'why.colorPick', features: { c } });
  };
  const say = (v) => ({ value: v, speak: v, face: { type: 'text', text: String(v) } });
  // Counting every line one by one also gives the right answer, so this shows reading the marks, not counting by fives.
  // One row of tally marks: how many? Bundles are five, with the fifth line across. params: bundles [min, max], ones [min, max]
  // The right number is the biggest choice half the time and the middle one half the time.
  G.tallyRead = (p, R) => {
    const b = R.int(...p.bundles), o = R.int(...p.ones), n = 5 * b + o; need(b >= 1 && o <= 4, 'tallyRead: whole bundles, then up to four lines');
    const five = R.bool() ? [n - b, 'skips-the-crossing-line'] : [n + b, 'crossing-line-is-extra'];
    return choose(R, { key: 'tallyRead', vars: {} }, Object.assign(say(n), { error: null }), [[b + o, 'bundle-as-one'], five].map(([v, error]) => Object.assign(say(v), { error })),
      { stim: { type: 'choose', show: { type: 'tally', bundles: b, ones: o } }, guess: .5, why: 'why.tallyRead', countAloud: [...Array(b).keys()].map((i) => 5 * (i + 1)).concat([...Array(o).keys()].map((i) => 5 * b + i + 1)), features: { n, b, o } });
  };
  // A picture graph with three rows: how many more of one than of another? params: things [{thing, plural}], max
  // Choices: the difference, the length of one of the two rows, and a number one off that no row has. So neither "smallest" nor "the one that is no row" works.
  G.pictureGraph = (p, R) => {
    const [x, y, z] = R.shuffle(p.things.slice()), low = R.bool(); need(p.max >= 6, 'pictureGraph: max 6 or more');
    for (let k = 0; k < 200; k++) {
      const more = R.int(3, p.max), less = R.int(1, more - 1), d = more - less, off = d + (low ? 1 : -1), third = R.int(1, p.max), row = R.pick([[more, 'says-the-bigger-number'], [less, 'says-the-smaller-number']]);
      if (d === less || off < 1 || [more, less, third].includes(off) || third === d) continue;
      const rows = R.shuffle([{ thing: x.thing, n: more, extra: d }, { thing: y.thing, n: less }, { thing: z.thing, n: third }]);
      return choose(R, { key: 'pictureGraph', vars: { more: x.plural, less: y.plural } }, Object.assign(say(d), { error: null }), [row, [off, 'one-off-count']].map(([v, error]) => Object.assign(say(v), { error })),
        { stim: { type: 'choose', show: { type: 'graph', rows, max: p.max } }, guess: .5, why: 'why.pictureGraph', countAloud: [...Array(d).keys()].map((i) => i + 1), features: { more, less, d } });
    }
    throw new Error('pictureGraph: no fair rows');
  };
  // Four trays of three plates: which tray has equal groups? Each wrong tray has its odd plate in another place, so comparing any two plates leaves two trays.
  // The dots lie differently on every plate, so looks do not settle it. params: n [min, max]
  G.equalGroups = (p, R) => {
    need(p.n[0] >= 2, 'equalGroups: at least two on a plate'); const n = R.int(...p.n), at = R.shuffle([0, 1, 2]), up = R.bool();
    const tray = (m, odd, i) => [0, 1, 2].map((j) => j === at[i] ? odd : m), face = (ns) => ({ type: 'plates', groups: ns.map((k) => ({ n: k, turn: R.int(0, 7) * 45 + 15 })) }), m = n + (up ? -1 : 1);
    const near = tray(n, n + (up ? 1 : -1), 0), other = tray(m, m + (m > 2 && R.bool() ? -1 : 1), 1), far = tray(n, n > 3 ? n - 2 : n + 2, 2);
    return choose(R, { key: 'equalGroups', vars: {} }, { value: 'equal', face: face([n, n, n]) }, [{ value: 'near', face: face(near), error: 'nearly-equal' }, { value: 'other', face: face(other), error: 'nearly-equal' }, { value: 'far', face: face(far), error: 'any-groups' }],
      { guess: .5, layout: 'list trays', why: 'why.equalGroups', features: { n } });
  };
  // A line with a flag at its front; tap the third one. The flag changes ends, and the middle place is never asked, since it is the same from both ends.
  // params: things[] (all look different), count (5 or 6), max? (highest place asked)
  const PLACE = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth'];
  G.ordinalPick = (p, R) => {
    const n = p.count; need(n >= 4 && n <= 6 && p.things.length >= n && (!p.max || p.max >= 4), 'ordinalPick: 4 to 6 things, places up to 4 or more'); const flip = R.bool(), line = R.shuffle(p.things.slice()).slice(0, n); // line[0] stands on the left
    const ends = R.int(1, 4) === 1, k = R.pick([...Array(p.max || n).keys()].filter((i) => i * 2 !== n - 1 && (i === 0 || i === n - 1) === ends)), at = (i) => flip ? n - 1 - i : i, why = (i) => i === at(k) ? null : i === at(n - 1 - k) ? 'starts-at-the-wrong-end' : Math.abs(i - at(k)) === 1 ? 'one-place-off' : 'place-not-known';
    const options = line.map((thing, i) => ({ value: thing, face: { type: 'thing', thing }, error: why(i) }));
    return { say: { key: 'ordinalPick', vars: { place: PLACE[k] } }, stim: { type: 'choose', show: null }, respond: 'tap-option', answerAs: 'face', options, answer: at(k), guess: .5, // counting from the left every time is right half the time
      layout: flip ? 'line flag-right' : 'line flag-left', why: 'why.ordinalPick', features: { k, flip, n } };
  };
  // Two groups are sorted by a hidden rule; put the new piece where it belongs. params: rules (color, shape), pull? (how often the other feature points to the wrong group)
  // The right group never holds the new piece's twin, or finding the same picture would do. When `pull` is on, the wrong group shares the other feature. Blue, orange and black stay apart for a color-blind child.
  G.ruleSort = (p, R) => {
    const rule = R.pick(p.rules); need(['color', 'shape'].includes(rule), 'ruleSort: rule ' + rule);
    const [a, b] = R.shuffle(rule === 'color' ? ['blue', 'orange', 'black'] : ['ball', 'block', 'star']), [x, y, z] = R.shuffle(rule === 'color' ? ['ball', 'block', 'star'] : ['blue', 'orange', 'black']), pull = R.next() < (p.pull == null ? .6 : p.pull);
    const thing = (r, o) => { const [h, s, l] = HUES[rule === 'color' ? r : o], shape = rule === 'color' ? o : r; return { color: rule === 'color' ? r : o, shape, fill: `hsl(${h} ${s}% ${l}%)` }; };
    const bin = (r, others) => ({ type: 'bin', items: R.shuffle(others).map((o) => thing(r, o)) });
    return choose(R, { key: 'ruleSort', vars: {} }, { value: a, face: bin(a, [y, z, R.pick([y, z])]) }, [{ value: b, face: bin(b, pull ? [x, x, R.pick([y, z])] : [y, z, R.pick([y, z])]), error: pull ? 'follows-the-other-feature' : 'rule-not-found' }],
      { stim: { type: 'choose', show: Object.assign({ type: 'swatch' }, thing(a, x)) }, guess: .5, layout: 'two', why: 'why.ruleSort.' + rule, features: { rule, pull } });
  };

  // Hear a letter name, tap the letter. Letters are drawn as text; the skill is print. params: letters (string), foils ('far'|'close')
  const LOOK = { b: 'dph', d: 'bqa', p: 'qbg', q: 'pdg', n: 'umh', u: 'nv', m: 'nw', w: 'mv', h: 'nb', i: 'lj', l: 'it', c: 'oe', e: 'ca', o: 'ca', E: 'FL', F: 'EP', O: 'QC', Q: 'OG', C: 'GO', G: 'CQ', M: 'NW', W: 'MV', N: 'MZ', B: 'PDR', P: 'BRD', D: 'OB', R: 'PB', V: 'UY', U: 'VJ', I: 'LT', L: 'IE', T: 'IL' };
  G.letterPick = (p, R) => {
    const all = p.letters.split(''), x = R.pick(all.filter((c) => p.foils !== 'close' || (LOOK[c] || '').length > 1)), like = (LOOK[x] || '').split('');
    const wrong = p.foils === 'close' ? R.shuffle(like).slice(0, 2).map((c) => [c, 'look-alike']) : R.shuffle(all.filter((c) => c !== x && !like.includes(c) && !(LOOK[c] || '').includes(x))).slice(0, 2).map((c) => [c, 'letter-not-known']);
    need(wrong.length === 2, 'letterPick: too few foils for ' + x); const font = R.pick(['sans', 'serif']), opt = (c, error) => ({ value: c, face: { type: 'text', text: c, font }, error });
    return choose(R, { key: 'letterPick', vars: { letter: x.toUpperCase() } }, opt(x, null), wrong.map(([c, e]) => opt(c, e)), { why: 'why.letterPick', secret: 'letter', features: { x } });
  };
  // Hear a number, tap its numeral. The written prompt hides the number (`secret`), or the child could match shapes.
  // params: min, max, foils: 'close' (6 and 9, 0 to 9 only) | 'near' (neighbors) | 'far' | 'teens' (12 to 19) | 'tens' (21 to 99)
  const LOOKN = { 0: [6, 8, 9], 1: [7, 4], 2: [5, 3, 7], 3: [8, 5, 2], 4: [1, 9, 7], 5: [2, 3, 6], 6: [9, 0, 8], 7: [1, 2, 4], 8: [3, 6, 0], 9: [6, 0, 4] };
  G.numeralPick = (p, R) => {
    need(['close', 'near', 'far', 'teens', 'tens'].includes(p.foils), 'numeralPick: foils ' + p.foils); if (p.foils === 'tens') need(p.min >= 21 && p.max <= 99, 'numeralPick: tens are 21 to 99'); if (p.foils === 'teens') need(p.min >= 12 && p.max <= 19, 'numeralPick: teens are 12 to 19');
    const all = []; for (let v = p.min; v <= p.max; v++) all.push(v);
    const like = (v) => (LOOKN[v] || []).filter((w) => w >= p.min && w <= p.max), n = R.pick(all.filter((v) => p.foils === 'tens' ? v % 10 > 1 && v % 11 : p.foils !== 'close' || like(v).length > 1)); let wrong; // 'tens': 47 beside 74, 42 and 24, so neither digit alone settles it
    if (p.foils === 'close') wrong = R.shuffle(like(n)).slice(0, 2).map((v) => [v, 'look-alike']);
    else if (p.foils === 'near') { const low = R.pick([0, 1, 2].filter((k) => n - k >= p.min && n - k + 2 <= p.max)); wrong = [0, 1, 2].filter((k) => k !== low).map((k) => [n - low + k, 'next-door-number']); } // n is lowest, middle or highest
    else if (p.foils === 'far') wrong = R.shuffle(all.filter((v) => Math.abs(v - n) > 2 && !String(n).includes(v) && !String(v).includes(n) && !like(n).includes(v) && !like(v).includes(n))).slice(0, 2).map((v) => [v, 'number-not-known']);
    else if (p.foils === 'tens') { const t = Math.floor(n / 10), o = n % 10, o2 = R.pick([2, 3, 4, 5, 6, 7, 8, 9].filter((d) => d !== o && d !== t)); wrong = [[o * 10 + t, 'swaps-the-digits'], [t * 10 + o2, 'hears-only-the-tens'], [o2 * 10 + t, 'number-not-known']]; }
    // One foil is another teen, so "take the one that starts with 1" still leaves two.
    // Both teens bring a partner of the same kind, so the choices alone do not show which teen was said.
    else { const other = R.pick(all.filter((v) => v !== n)), swap = R.bool(), mate = (v) => swap ? (v % 10) * 10 + 1 : v % 10; wrong = [[mate(n), swap ? 'swaps-the-digits' : 'hears-only-the-ones'], [other, 'another-teen'], [mate(other), 'number-not-known']]; }
    const four = ['teens', 'tens'].includes(p.foils); need(wrong.length === (four ? 3 : 2), 'numeralPick: too few foils for ' + n); const font = R.pick(['sans', 'serif']), opt = (v, error) => ({ value: v, face: { type: 'text', text: String(v), font }, error });
    return choose(R, { key: 'numeralPick', vars: { n } }, opt(n, null), wrong.map(([v, e]) => opt(v, e)), Object.assign({ why: 'why.numeralPick', secret: 'n', features: { n } }, four ? { guess: .5 } : {}));
  };
  // A short story told aloud, then a number to pick. W is the whole, P and Q are its parts. Half the stories need adding, half taking away; in half, the obvious word ('more', 'left') points to the wrong sum.
  // [id, 'add' | 'take', does the word point the wrong way?, reason]. params: max (largest whole, 10 or 20), only? (story ids)
  const STORIES = [['join-end', 'add', 0, 'whole'], ['both-whole', 'add', 0, 'whole'], ['compare-bigger', 'add', 0, 'bigger'], ['away-start', 'add', 1, 'whole'], ['gave-start', 'add', 1, 'whole'], ['compare-bigger-turned', 'add', 1, 'bigger'],
    ['away-end', 'take', 0, 'part'], ['away-middle', 'take', 0, 'part'], ['compare-fewer', 'take', 0, 'match'], ['compare-smaller', 'take', 0, 'smaller'], ['one-each', 'take', 0, 'match'], ['join-middle', 'take', 1, 'part'], ['join-start', 'take', 1, 'part'], ['both-part', 'take', 1, 'part'], ['compare-more', 'take', 1, 'match'], ['compare-smaller-turned', 'take', 1, 'smaller']];
  G.storySum = (p, R) => {
    const op = R.pick(['add', 'take']), against = R.bool() ? 1 : 0, all = STORIES.filter((s) => !p.only || p.only.includes(s[0])), pool = all.filter((s) => s[1] === op && s[2] === against), [id, does, trap, why] = R.pick(pool.length ? pool : all), near = R.bool(), side = R.bool() ? 1 : -1, [A, B] = R.shuffle(['Ben', 'Mia', 'Omar', 'Lina', 'Sam', 'Rosa']); // {A} has more than {B}; names change, so a name gives nothing away
    for (let k = 0; k < 600; k++) {
      const P = R.int(2, p.max - 2), Q = R.int(2, p.max - 2), W = P + Q; if (P === Q || W > p.max) continue;
      const n = does === 'add' ? W : Q, other = does === 'add' ? Math.abs(P - Q) : W + P, told = does === 'add' ? [P, Q] : [W, P], third = near ? n + side : R.pick(told);
      if (told.includes(other) || [n, other].includes(third) || (near && told.includes(third)) || third < 1 || n === other) continue;
      const opt = (v, error) => ({ value: v, speak: String(v), face: { type: 'text', text: String(v) }, error });
      return choose(R, { key: 'storySum.' + id, vars: { P, Q, W, A, B } }, opt(n, null), [opt(other, trap ? 'follows-the-word' : 'other-way-round'), opt(third, near ? 'one-off' : 'repeats-a-number')], { guess: .5, why: 'why.storySum.' + why, features: { id, does, trap, P, Q, W, n } });
    }
    throw new Error('storySum: range too small');
  };
  // Two groups of dots: which has more, or fewer? One group has big dots, the other small ones, and size points the wrong way half the time. params: min, max (up to 8), asks ['more','fewer'], diff? (largest difference, 2)
  G.moreDots = (p, R) => {
    const ask = R.pick(p.asks), trap = R.bool(), d = R.int(1, p.diff || 2), few = R.int(p.min, p.max - d), many = few + d, bigFor = trap ? few : many; // with a trap, the smaller group has the big dots, whichever word is asked
    const spread = (n) => { for (;;) { const pts = []; for (let k = 0; k < 500 && pts.length < n; k++) { const q = [R.num(.12, .88), R.num(.12, .88)]; if (pts.every((o) => Math.hypot(o[0] - q[0], o[1] - q[1]) >= .22)) pts.push(q); } if (pts.length === n) return pts; } };
    const opt = (n) => ({ value: n, face: { type: 'spots', pts: spread(n), r: n === bigFor ? .095 : .045 } }), right = ask === 'more' ? many : few, other = ask === 'more' ? few : many;
    return choose(R, { key: 'moreDots.' + ask, vars: {} }, opt(right), [Object.assign(opt(other), { error: trap ? 'goes-by-size' : 'mixes-more-and-fewer' })], { layout: 'two', why: 'why.moreDots.' + ask, features: { ask, trap, few, many } });
  };
  // Hops along a number line from 0 to max: start is marked, hop so many toward the end or back toward 0. Where do you land? Eleven numbers show at a time, so that they stay big on a phone. params: max (10 or 20), ways ['on','back'], hops [lo, hi]
  G.hopLand = (p, R) => {
    const way = R.pick(p.ways), side = R.bool() ? 1 : -1;
    for (let k = 0; k < 600; k++) {
      const h = R.int(...p.hops), s = R.int(1, p.max - 1), n = way === 'on' ? s + h : s - h, m = way === 'on' ? s - h : s + h, third = R.pick([[m, 'hops-the-wrong-way'], [h, 'repeats-a-number']]);
      if ([n, n + side, m].some((v) => v < 0 || v > p.max) || [n, n + side, s].includes(third[0]) || n + side === s || [m, n + side].includes(h)) continue; // no wrong number may fit two slips
      const seen = [s, n, n + side, third[0]], first = Math.max(0, Math.max(...seen) - 10), last = Math.min(p.max - 10, Math.min(...seen)); if (first > last) continue; const from = R.int(first, last); // every choice is on the line
      const opt = (v, error) => ({ value: v, speak: String(v), face: { type: 'text', text: String(v) }, error });
      return choose(R, { key: 'hopLand.' + way, vars: { s, h } }, opt(n, null), [opt(n + side, (side < 0) === (way === 'on') ? 'counts-the-start' : 'one-hop-too-many'), opt(...third)],
        { stim: { type: 'choose', show: { type: 'line', from, to: from + 10, start: s, path: Array.from({ length: h }, (_, i) => s + (way === 'on' ? 1 : -1) * (i + 1)) } }, guess: .5, why: 'why.hopLand', countAloud: Array.from({ length: h }, (_, i) => i + 1), features: { s, h, way, n } });
    }
    throw new Error('hopLand: range too small');
  };
  // Two amounts in rods and single blocks: how many altogether? No ten ones to trade. params: kinds ['tens' 34 + 20, 'both' 23 + 15], max (99)
  G.blocksAdd = (p, R) => {
    const kind = R.pick(p.kinds), side = R.bool() ? 1 : -1, low = R.bool();
    for (let k = 0; k < 800; k++) {
      const t = R.int(1, 7), o = R.int(1, 8), u = R.int(1, 5), q = kind === 'tens' ? 0 : R.int(1, 8), n = 10 * (t + u) + o + q; if (o + q > 9 || t + u > 9 || n > p.max || n + 10 * side > 99) continue;
      const all = kind === 'tens' ? [[10 * t + o + u, 'adds-tens-to-the-ones'], [10 * (t + u), 'loses-the-ones'], [n + u, 'adds-to-both-digits']] : [[t + o + u + q, 'adds-all-the-digits'], [10 * (t + u), 'loses-the-ones'], [10 * (o + q) + t + u, 'swaps-the-digits']];
      const pool = all.filter(([v]) => (low ? v < n : v > n) && v !== n + 10 * side && v < 100); if (!pool.length) continue;
      const opt = (v, error) => ({ value: v, speak: String(v), face: { type: 'text', text: String(v) }, error });
      return choose(R, { key: 'blocksAdd', vars: { a: 10 * t + o, b: 10 * u + q } }, opt(n, null), [opt(n + 10 * side, 'one-ten-off'), opt(...R.pick(pool))],
        { stim: { type: 'choose', show: { type: 'blockspair', a: [t, o], b: [u, q] } }, guess: .5, why: 'why.blocksAdd', countAloud: [...Array(t)].map((_, i) => 10 * (i + 1)).concat([...Array(o)].map((_, i) => 10 * t + i + 1), [...Array(u)].map((_, i) => 10 * t + o + 10 * (i + 1)), [...Array(q)].map((_, i) => 10 * (t + u) + o + i + 1)), features: { kind, t, o, u, q, n } });
    }
    throw new Error('blocksAdd: range too small');
  };
  // Two written numbers: which is more, or which is less? params: min, max (two-digit range), asks ['more','less']
  // Half the time the ones digits point the wrong way, and the lower number holds the biggest digit; sometimes the tens are the same. Right answers do not show that a child understands tens.
  G.numCompare = (p, R) => {
    const kind = R.pick(['trap', 'trap', 'trap', 'same-tens', 'same-tens', 'plain']), ask = R.pick(p.asks);
    for (let k = 0; k < 400; k++) {
      const a = R.int(p.min, p.max), b = R.int(p.min, p.max), T = (v) => Math.floor(v / 10), O = (v) => v % 10; if (a <= b) continue;
      if (kind === 'same-tens' ? T(a) !== T(b) : kind === 'trap' ? !(T(a) > T(b) && O(a) < O(b) && O(b) > T(a)) : !(T(a) > T(b) && O(a) > O(b))) continue;
      const opt = (v) => ({ value: v, speak: String(v), face: { type: 'text', text: String(v) } }), [right, other] = ask === 'more' ? [a, b] : [b, a];
      return choose(R, { key: 'numCompare.' + ask, vars: {} }, opt(right), [Object.assign(opt(other), { error: kind === 'trap' ? 'goes-by-the-ones' : kind === 'same-tens' ? 'same-tens-not-settled' : 'mixes-more-and-less' })], { layout: 'two', why: 'why.numCompare.' + ask, features: { a, b, kind, ask } });
    }
    throw new Error('numCompare: range too small');
  };
  // A sum with one empty place, written as numbers and read aloud. params: kinds[], max (no number goes past it), min? (smallest total), by? ([1, 3]: how many are added or taken)
  // kinds: 'add' 3 + 4 = ?, 'take' 7 - 4 = ?, 'missing' 3 + ? = 7, 'double' 4 + 4 = ?, 'near' 4 + 5 = ?, 'cross' 8 + 5 = ? (past ten), 'back' 13 - 5 = ? (down past ten)
  // Every choice list holds the right number and one beside it, above or below in turn, so looks leave two.
  G.sumPick = (p, R) => {
    const kind = R.pick(p.kinds), lo = p.min || 3, down = ['take', 'back'].includes(kind), side = R.bool() ? 1 : -1; // chosen before the redraws, so neither side gets rarer
    for (let k = 0; k < 600; k++) {
      const total = R.int(lo, p.max), a = R.int(1, total - 1), b = total - a;
      if (p.by && (b < p.by[0] || b > p.by[1])) continue; if (kind === 'double' && a !== b) continue; if (kind === 'near' && Math.abs(a - b) !== 1) continue;
      if (['cross', 'back'].includes(kind) && !(a < 10 && b < 10 && total > 10)) continue; if (['add', 'take', 'missing'].includes(kind) && a === b) continue;
      const n = down ? a : kind === 'missing' ? b : total;
      const text = down ? `${total} − ${b} = ?` : kind === 'missing' ? `${a} + ? = ${total}` : `${a} + ${b} = ?`;
      const third = down ? R.pick([[total + b, 'other-way-round'], [b, 'repeats-a-number'], [total, 'repeats-a-number']]) : kind === 'missing' ? R.pick([[a + total, 'adds-what-it-sees'], [a, 'repeats-a-number'], [total, 'repeats-a-number']]) : R.pick([[Math.abs(a - b), 'other-way-round'], [Math.max(a, b), 'repeats-a-number']]);
      if (n + side < 0 || third[0] === n || third[0] === n + side) continue;
      const opt = (v, error) => ({ value: v, speak: String(v), face: { type: 'text', text: String(v) }, error }), ask = down ? 'take' : kind === 'missing' ? 'missing' : 'add';
      return choose(R, { key: 'sumPick.' + ask, vars: down ? { a: total, b } : ask === 'missing' ? { a, c: total } : { a, b } }, opt(n, null), [opt(n + side, 'one-off'), opt(...third)],
        { stim: { type: 'choose', show: { type: 'text', text } }, guess: .5, why: 'why.sumPick.' + ask, features: { kind, a, b, total, n } });
    }
    throw new Error('sumPick: no ' + kind + ' in range');
  };
  // A ten frame partly full: how many more to fill it? (ask 'more'), or how many are there? (ask 'full'). params: asks[], min?, max?
  G.tenFrame = (p, R) => {
    const ask = R.pick(p.asks); let n, side, third, right;
    do { n = R.int(p.min || 1, p.max || 9); right = ask === 'more' ? 10 - n : n; side = R.bool() ? 1 : -1; third = ask === 'more' ? n : 10 - n; } while (n === 5 || third === right + side);
    const opt = (v, error) => ({ value: v, speak: String(v), face: { type: 'text', text: String(v) }, error });
    return choose(R, { key: 'tenFrame.' + ask, vars: {} }, opt(right, null), [opt(right + side, 'one-off'), opt(third, ask === 'more' ? 'counts-the-full-ones' : 'counts-the-empty-ones')],
      { stim: { type: 'choose', show: { type: 'frame', n, mark: ask === 'more' ? 'empty' : 'full' } }, guess: .5, why: 'why.tenFrame.' + ask, countAloud: [...Array(right)].map((_, i) => i + 1), features: { n, ask } });
  };
  // Blocks are covered; then some more slide under, or some come out. How many are under the cover now? Pick the dots that match. params: kinds ['join','leave'], max
  G.underCover = (p, R) => {
    const kind = R.pick(p.kinds), side = R.bool() ? 1 : -1;
    for (let k = 0; k < 400; k++) {
      const a = R.int(kind === 'leave' ? 3 : 1, kind === 'leave' ? p.max : p.max - 1), b = R.int(1, kind === 'leave' ? a - 1 : p.max - a), n = kind === 'join' ? a + b : a - b, seen = R.pick([[a, 'shows-the-start'], [b, 'shows-what-moved']]);
      if (n < 1 || n + side < 1 || new Set([n, n + side, seen[0]]).size < 3) continue;
      const opt = (v, error) => ({ value: v, face: { type: 'dots', pts: scatter(R, v) }, error });
      return choose(R, { key: 'underCover.' + kind, vars: {} }, opt(n, null), [opt(n + side, 'one-off'), opt(...seen)], { stim: { type: 'cover', a, b, kind }, guess: .5, why: 'why.underCover.' + kind, features: { a, b, kind, n } });
    }
    throw new Error('underCover: range too small');
  };
  // A row of numbers with one missing. Never the first or last. params: step (1, 2, 5, 10), min, max, back? (the row counts down), len?
  G.gapNumber = (p, R) => {
    const { step } = p, len = p.len || 5, first = step * R.int(Math.ceil(p.min / step), Math.floor(p.max / step) - len + 1); need(first >= p.min, 'gapNumber: range too small');
    const up = Array.from({ length: len }, (_, i) => first + i * step), row = p.back ? up.slice().reverse() : up, gap = R.int(1, len - 2), n = row[gap], d = row[1] - row[0];
    const beyond = R.pick([row[len - 1] + d, row[0] - d].filter((v) => v > 0)), wrong = [[beyond, beyond === row[len - 1] + d ? 'skips-the-gap' : 'far-off']]; // the number before the row is not reading on
    // For bigger steps both the right number and the one past the end get a partner one away, so the choices alone tell nothing.
    if (step > 1) wrong.push([n + R.pick([1, -1]), 'back-to-ones'], [beyond + R.pick([1, -1]), 'far-off']); else wrong.push([R.pick([row[gap - 1], row[gap + 1]]), 'repeats-a-neighbor']);
    const opt = (v, error) => ({ value: v, speak: String(v), face: { type: 'text', text: String(v) }, error });
    // Two options are always left to a child who only looks: numbers already in the row, or not in the count, are easy to drop.
    return choose(R, { key: 'gapNumber', vars: {} }, opt(n, null), wrong.map(([v, e]) => opt(v, e)), { stim: { type: 'choose', show: { type: 'numrow', items: row.map((v, i) => i === gap ? null : v) } }, guess: .5, why: 'why.gapNumber', features: { row, gap, step } });
  };

  // One of these fits. A small table of facts, checked by a reader, drives many questions. Each set: {id, yes: [things], no: {thing: error}}.
  // The words come from the topic's own text: lines[id] and lines[id + '.why']. Each thing is named aloud when tapped. A set may have `show`: letters or a number put on the screen above the choices. params: sets[], choices?
  G.pickOne = (p, R) => {
    const set = R.pick(p.sets), right = R.pick(set.yes), bad = Object.entries(set.no), want = (p.choices || 3) - 1, byErr = R.shuffle([...new Set(bad.map((b) => b[1]))]);
    // One wrong choice is the right answer to another question, so remembering the pictures does not replace hearing the question.
    const other = bad.filter((b) => p.sets.some((q) => q !== set && q.yes.includes(b[0]))), lure = other.length ? [R.pick(other)] : [];
    const first = lure.concat(byErr.filter((e) => !lure.length || e !== lure[0][1]).slice(0, want - lure.length).map((e) => R.pick(bad.filter((b) => b[1] === e)))), rest = R.shuffle(bad.filter((b) => !first.includes(b))).slice(0, want - first.length);
    need(first.length + rest.length === want && !set.yes.some((y) => y in set.no), 'pickOne: bad set ' + set.id);
    const opt = (thing, error) => ({ value: thing, speak: thing, face: { type: 'thing', thing }, error });
    return choose(R, { key: 'topic:' + set.id, vars: { thing: right } }, opt(right, null), first.concat(rest).map(([x, e]) => opt(x, e)), Object.assign({ why: 'topic:' + set.id + '.why', features: { set: set.id, right } }, set.show ? { stim: { type: 'choose', show: { type: 'text', text: set.show } } } : {}));
  };

  // Adult-run card: draws one value per slot. `avoid` lists combinations that make no sense together.
  // `rows` holds values that belong together ({odd, fact}); `swap: [a, b]` lets two slots trade places half the time.
  G.adultCard = (p, R) => {
    for (let t = 0; t < 100; t++) {
      const vars = p.rows ? Object.assign({}, R.pick(p.rows)) : {}; for (const k of Object.keys(p.slots)) vars[k] = R.pick(p.slots[k]);
      if (p.swap && R.bool()) { const [a, b] = p.swap; [vars[a], vars[b]] = [vars[b], vars[a]]; }
      if (!(p.avoid || []).some((bad) => Object.keys(bad).every((k) => vars[k] === bad[k])))
        return { say: { key: 'card', vars }, stim: { type: 'card' }, respond: 'adult', answer: null, features: vars };
    }
    throw new Error('adultCard: every combination is excluded');
  };

  const tail = (n, k, q) => { let sum = 0; // chance of k or more hits in n tries
    for (let h = k; h <= n; h++) { let ways = 1; for (let i = 0; i < h; i++) ways = ways * (n - i) / (i + 1); sum += ways * Math.pow(q, h) * Math.pow(1 - q, n - h); } return sum; };
  // Smallest score out of `items` that guessing (chance `guess` each) reaches less than 5% of the time; null when none does.
  function passMark(items, guess, luck) { for (let k = 0; k <= items; k++) if (tail(items, k, guess) < (luck || .05)) return k; return null; }
  // Reads a run. log: [{ok, guess, slips}]. 'notYet' = guessing could do this; 'above' = better than guessing; 'strong' = and at least 80% right.
  function verdict(log) {
    const right = log.filter((x) => x.ok).length, guess = Math.max(...log.map((x) => x.guess)), pass = passMark(log.length, guess), sure = passMark(log.length, guess, .02); // "strong" also needs luck under 2 in 100: 7 of 8 on a two-way choice is not that
    return { right, of: log.length, pass, level: pass === null || right < pass ? 'notYet' : right / log.length >= .8 && sure !== null && right >= sure ? 'strong' : 'above' };
  }
  // `group` keeps two forms of one error apart (looks at the left end, looks at the right end).
  // The error that best explains a run, or null. Needs two hits and fewer than 5 in 100 by guessing.
  function pattern(log) {
    const by = {}; log.forEach((x) => x.slips.forEach((s) => { const k = s.id + '|' + (s.group || ''), b = by[k] || (by[k] = { n: 0, hits: 0, p: 0 }); b.n++; b.hits += s.hit ? 1 : 0; b.p += s.p; }));
    const found = Object.entries(by).map(([k, b]) => ({ id: k.split('|')[0], hits: b.hits, of: b.n, odds: tail(b.n, b.hits, b.p / b.n) })).filter((f) => f.hits >= 2 && f.odds < .05);
    return found.sort((a, b) => a.odds - b.odds || a.of - b.of)[0] || null;
  }

  function gen(name, params, seed) {
    need(G[name], 'unknown generator ' + name); need(Number.isInteger(seed), 'seed must be an integer');
    const t = Object.assign({ gen: name, seed }, G[name](params, rng(seed)));
    if (t.options && !t.slips) { t.guess = t.guess || 1 / t.options.length; t.slips = (r) => t.options.map((o, i) => ({ id: o.error, hit: r === i, p: 1 / t.options.length })).filter((s) => s.id); }
    return t;
  }
  const add = (more) => { for (const k of Object.keys(more)) { need(!G[k], 'two generators named ' + k); G[k] = more[k]; api.names.push(k); } }; // numbers.js joins here
  const api = { gen, add, names: Object.keys(G), rng, isTriangle, isShape, angles, passMark, verdict, pattern };
  return api;
});
