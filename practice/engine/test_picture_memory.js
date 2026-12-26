// Can a child pass a picture game by remembering which pictures tend to be right, without hearing the question?
// Usage: node practice/engine/test_picture_memory.js [topic ...]   Lists every pickOne game; more than 25% passing is marked WEAK.
// Games with one set always ask the same question, so knowing the pictures is the skill; they are listed as "one question".
const fs = require('fs'), path = require('path'), PG = require('./generators.js');
const dir = path.join(__dirname, '../specs'), want = process.argv.slice(2);
let weak = 0;
for (const f of fs.readdirSync(dir)) {
  const id = f.replace('.json', ''); if (want.length && !want.includes(id)) continue;
  for (const t of JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')).tasks) {
    if (t.gen !== 'pickOne') continue;
    if (t.params.sets.length === 1) { console.log(id, t.id, 'one question'); continue; }
    const seen = {}, won = {};
    for (let s = 0; s < 6000; s++) { const q = PG.gen('pickOne', t.params, s * 7 + 1); q.options.forEach((o, i) => { seen[o.value] = (seen[o.value] || 0) + 1; if (i === q.answer) won[o.value] = (won[o.value] || 0) + 1; }); }
    const rate = (v) => (won[v] || 0) / (seen[v] || 1), N = 1500; let passed = 0;
    for (let r = 0; r < N; r++) {
      const log = [];
      for (let i = 0; i < t.items; i++) { const q = PG.gen('pickOne', t.params, 900001 + r * 97 + i); let best = 0; q.options.forEach((o, j) => { if (rate(o.value) > rate(q.options[best].value)) best = j; }); log.push({ ok: best === q.answer, guess: q.guess }); }
      if (log.filter((x) => x.ok).length >= PG.passMark(t.items, Math.max(...log.map((x) => x.guess)))) passed++;
    }
    const pct = Math.round(100 * passed / N); if (pct > 25) weak++;
    console.log(pct > 25 ? 'WEAK' : 'ok  ', id, t.id, 'passes ' + pct + '%');
  }
}
console.log(weak + ' weak'); process.exit(weak ? 1 : 0);
