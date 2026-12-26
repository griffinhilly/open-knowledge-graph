#!/usr/bin/env node
// Print a topic's practice page as a parent reads it: every card with several real draws, screen tasks, error notes.
// purpose: let a person or a checker read cards without a browser
// inputs:  topic ids (default: all with text), --draws=N (default 4), --out=<folder> (one .txt per topic, else stdout)
// usage:   node practice/engine/print_cards.js feeling-sad --draws=3
const fs = require('fs'), path = require('path'), PG = require('./generators.js');
const DIR = path.join(__dirname, '..'), load = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const args = process.argv.slice(2), opt = (n, d) => { const a = args.find((x) => x.startsWith(`--${n}=`)); return a ? a.split('=')[1] : d; };
const draws = +opt('draws', 4), out = opt('out', ''), asked = args.filter((a) => !a.startsWith('--'));
const ids = asked.length ? asked : fs.readdirSync(path.join(DIR, 'text')).filter((f) => f !== '_shared.json' && f.endsWith('.json')).map((f) => f.slice(0, -5));
const fill = (s, v) => s.replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m)).replace(/(^|\.{3}\s+|[.?!]\s+["“]?)((?!(?:sin|cos|tan|log|ln|lim|det|xy|ab|bc|ac|dx|dy|ax|bx|cx|mx|kx)(?![a-z])|[a-z]{1,2}[²³⁴ⁿ₀-₉]|[a-z]+\()[a-z](?=[a-z'’])|a(?= (?:\d+ [a-z]|[A-Z]-|(?!(?:and|or|is|has|stands|becomes|would|must|can|cannot|was|goes|does|gives|grows|plus(?! sign)|times|minus(?! number)|counts|comes|means|to|in|not|from|by|with|for|on|at|of|as|lies|drops|falls|stays|tells|may|will|ax|bx)\b)[A-Za-z]{2})))/g, (m, a, b, at, s) => (a.startsWith('...') || a[0] === '!' && /(\d|\b[nkr])$/.test(s.slice(0, at)) ? m : a + b.toUpperCase()));

for (const id of ids) {
  const S = load(path.join(DIR, 'specs', id + '.json')), X = load(path.join(DIR, 'text', id + '.json')), L = [`# ${X.title}  (${id})`, X.intro || ''];
  for (const t of S.tasks) {
    const x = X.tasks[t.id];
    if (t.medium === 'screen') { L.push('', `## SCREEN ${t.id}: ${x.title}`, x.about, `(generator ${t.gen} ${JSON.stringify(t.params)}, ${t.items} items)`); continue; }
    L.push('', `## CARD ${t.id}: ${x.title}`);
    const seen = new Set();
    for (let s = 0; s < 60 && seen.size < draws; s++) {
      const raw = PG.gen(t.gen, t.params, s * 7 + 1).say.vars, v = Object.fromEntries(Object.entries(raw).map(([k, w]) => [k, (x.values || {})[w] || w])), f = (y) => fill(y, v);
      const body = [x.safety && 'SAFETY: ' + f(x.safety), x.materials && 'NEED: ' + f(x.materials), 'SET UP: ' + f(x.setup), 'SAY: ' + f(x.say)].concat(x.watch.map((w) => `  * ${f(w.see)} -> ${f(w.means)} -> NEXT: ${f(w.next)}`)).filter(Boolean).join('\n');
      if (seen.has(body)) continue; seen.add(body); L.push(`--- version ${seen.size}`, body);
    }
  }
  L.push('', '## What the screen may tell the parent'); for (const [k, e] of Object.entries(X.errors || {})) L.push(`  ${k}: ${e.means} ${e.next}`);
  for (const [k, s] of Object.entries(X.lines || {})) L.push(`  spoken ${k}: ${s}`);
  if (out) { fs.mkdirSync(out, { recursive: true }); fs.writeFileSync(path.join(out, id + '.txt'), L.join('\n') + '\n'); } else console.log(L.join('\n') + '\n');
}
if (out) console.log(`${ids.length} topics printed to ${out}`);
