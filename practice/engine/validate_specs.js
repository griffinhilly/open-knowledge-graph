// Checks every practice/specs/*.json and its text file, if written. Run: node practice/engine/validate_specs.js [topic-id ...]
// Cannot see: whether a claim is true, an age is right, or the wording reads well.
const fs = require('fs'), path = require('path'), PG = require('./generators.js');
const ROOT = path.join(__dirname, '..', '..'), SPECS = path.join(ROOT, 'practice/specs'), TEXT = path.join(ROOT, 'practice/text');
const load = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const topics = {};
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name);
  if (e.isDirectory()) walk(f); else if (e.name.endsWith('.md')) topics[e.name.slice(0, -3)] = path.relative(ROOT, f); } })(path.join(ROOT, 'domains'));
const slotsIn = (v) => [...JSON.stringify(v).matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
const CLAIMS = ['recognize', 'produce', 'explain', 'transfer'];

// Every error id the generator can report for these sampled tasks.
function reportable(sample) {
  const ids = new Set();
  for (const q of sample) {
    if (q.slips) q.slips(['tap-all', 'tap-order'].includes(q.respond) ? [] : 0).forEach((s) => ids.add(s.id));
  }
  return ids;
}

// Every shared spoken line the page needs for these tasks (practice/runner.js), and every ui word it uses.
const SHARED = load(path.join(TEXT, '_shared.json'));
// Things the page can draw.
const THINGS = () => { const src = fs.readFileSync(path.join(ROOT, 'practice/runner.js'), 'utf8'), a = src.indexOf('const THING = {'); return new Set([...src.slice(a, src.indexOf('};', a)).matchAll(/(?:'([^']+)'|(\w+)): '/g)].map((m) => m[1] || m[2])); };
function spoken(sample) {
  const ks = new Set();
  for (const q of sample) { ks.add(q.say.key); if (q.stim.type === 'dots') ks.add('howMany.after.' + q.answerAs);
    if (q.why) ks.add(q.why);
    if (q.respond === 'tap-all') { ks.add('why.' + (q.target || 'triangle')); q.stim.shapes.forEach((s, i) => q.answer.includes(i) || ks.add(q.whyNot || 'why.' + s.kind)); }
    if (q.respond === 'tap-order') [1, 2, 3].forEach((n) => ks.add('order.word' + n));
    if (q.respond === 'tap-sound') ks.add('why.' + q.features.ask); }
  return ks;
}
const uiGaps = [...new Set([...fs.readFileSync(path.join(ROOT, 'practice/runner.js'), 'utf8').matchAll(/\bui(?:\.(\w+)|\['([\w.]+)'\])/g)].map((m) => m[1] || m[2]))]
  .concat(['result.notYet', 'result.above', 'result.strong']).filter((k) => !SHARED.ui[k]);

function checkCard(t, text, say) {
  for (const f of ['materials', 'setup', 'ask', 'watch', 'safety']) if (t[f] === undefined) say('missing ' + f);
  if (!(t.watch || []).length || t.watch.some((w) => !w.see || !w.means || !w.next)) say('watch rows need see, means, next');
  const have = Object.keys(t.params.slots).concat(Object.keys((t.params.rows || [{}])[0])), used = slotsIn([t.materials, t.setup, t.ask, t.watch, t.safety]);
  for (const u of used) if (!have.includes(u)) say(`{${u}} has no slot`);
  for (const h of have) if (!used.includes(h)) say(`slot ${h} is never used`);
  if (!text) return;
  const x = (text.tasks || {})[t.id];
  if (!x) return say('no text');
  for (const f of ['title', 'setup', 'say', 'watch']) if (!x[f]) say('text lacks ' + f);
  if ((x.watch || []).length !== t.watch.length) say(`text has ${(x.watch || []).length} watch rows, spec has ${t.watch.length}`);
  if (t.safety && !x.safety) say('safety note lost in the text');
  const got = slotsIn(x);
  // What a parent will read, with every inserted phrase in place. Spec shorthand must not get through.
  const all = Object.values(t.params.slots).flat().concat((t.params.rows || []).flatMap(Object.values)).map(String), show = (v) => (x.values || {})[v] || v;
  for (const k of Object.keys(x.values || {})) if (!all.includes(k)) say(`values: no slot holds "${k}"`);
  const bare = /\||\badult\b|(?<!\b(?:your|a|the|each|another|other|new|every|one|young) )\bchild\b/i;
  for (const v of new Set(all)) if (bare.test(show(v))) say(`shorthand would reach the parent: "${show(v)}" (reword it in values)`);
  for (const line of JSON.stringify(Object.assign({}, x, { values: 0 })).match(/"(?:[^"\\]|\\.)*"/g)) if (line.includes('|')) say('shorthand in the text: ' + line.slice(0, 90));
  for (const u of got) if (!have.includes(u)) say(`text uses unknown {${u}}`);
  for (const h of have) if (!got.includes(h)) say(`text dropped {${h}}`);
}

// Safety rows that read the same on every card. tools/sync_fixed_rows.py copies them from their master topic.
const fixedRows = (d, mark) => Object.values((d && d.tasks) || {}).flatMap((t) => (t.watch || []).filter((w) => new RegExp(mark, 'i').test(w.see)));
// The page sets these rows apart in a box, so it must know the same marks, in any letter case.
if (!fs.readFileSync(path.join(ROOT, 'practice/runner.js'), 'utf8').includes('URGENT = /' + load(path.join(__dirname, 'fixed_rows.json')).map((r) => r.mark).join('|') + '/i')) throw new Error('runner.js URGENT does not match fixed_rows.json');
const FIXED = load(path.join(__dirname, 'fixed_rows.json')).map((r) => ({ ...r, copies: [SPECS, TEXT].map((dir) => fixedRows(load(path.join(dir, r.master + '.json')), r.mark)[0]) }));

function checkSpec(id) {
  const out = [], S = load(path.join(SPECS, id + '.json')), file = topics[id] || '';
  if (S.topic !== id) out.push('topic field is ' + S.topic);
  if (!file) out.push('no such topic');
  if (/developmental-origins/.test(file)) out.push('capacity nodes get no practice spec');
  for (const k of ['understand', 'can', 'errors', 'tasks', 'left_out']) if (!S[k]) { out.push('missing ' + k); return { out }; }
  for (const [k, c] of Object.entries(S.can)) {
    if (!CLAIMS.includes(c.claim)) out.push(`can.${k}: claim ${c.claim}`);
    if (!S.tasks.some((t) => t.can === k)) out.push(`can.${k}: no task tests it`);
  }
  for (const [k, e] of Object.entries(S.errors)) for (const f of ['looks', 'suggests', 'next']) if (!e[f]) out.push(`errors.${k}: missing ${f}`);
  const tf = path.join(TEXT, id + '.json'), text = fs.existsSync(tf) ? load(tf) : null, seen = new Set();
  for (const t of S.tasks) {
    const say = (m) => out.push(`task ${t.id}: ${m}`);
    if (seen.has(t.id)) say('duplicate id'); seen.add(t.id);
    if (!S.can[t.can]) say('unknown can ' + t.can);
    if (!['CHECK', 'DO', 'MAKE'].includes(t.mode)) say('mode ' + t.mode);
    if (!['screen', 'adult', 'nobody'].includes(t.judge)) say('judge ' + t.judge);
    if (!['screen', 'adult'].includes(t.medium)) say('medium ' + t.medium);
    if (![1, 2, 3].includes(t.level)) say('level ' + t.level);
    if (t.mode === 'MAKE' && t.judge !== 'nobody') say('MAKE is never judged');
    if (/feelings-and-self-awareness/.test(file)) {
      if (!['story', 'child'].includes(t.about)) say('feelings topics need about: story or child');
      if (t.about === 'child' && t.mode === 'CHECK') say("a child's own feelings are never scored");
    }
    let sample = [];
    try { sample = Array.from({ length: 300 }, (_, s) => PG.gen(t.gen, t.params, s)); } catch (e) { say(e.message); continue; }
    if (t.gen === 'adultCard') checkCard(t, text, say);
    if (t.medium === 'screen' && t.mode === 'CHECK') {
      const x = text && ((text.tasks || {})[t.id] || {}); if (x && (!x.title || !x.about)) say('no title or about text');
      for (const k of spoken(sample)) if (k.startsWith('topic:')) { if (!(S.lines || {})[k.slice(6)]) say(`spec lacks lines "${k.slice(6)}"`); if (text && !(text.lines || {})[k.slice(6)]) say(`text lacks lines "${k.slice(6)}"`); } else if (!SHARED.say[k]) say(`_shared.json lacks say "${k}"`);
      const icons = THINGS(); sample.forEach((q) => [q.stim.show].concat((q.options || []).map((o) => o.face)).forEach((f) => { if (f && !['numrow', 'bin', 'coins', 'fracs'].includes(f.type)) [f.thing, f.anchor].concat(f.items || []).forEach((x) => { if (x && /^[\w ]+$/.test(x) && !icons.has(x)) { icons.add(x); say(`no picture for "${x}"`); } }); }));
      if (!t.items) say('needs items'); else if (PG.passMark(t.items, Math.max(...sample.map((q) => q.guess))) === null) say(`${t.items} items cannot rule out guessing`);
      for (const e of reportable(sample)) if (!S.errors[e] && !(SHARED.errors || {})[e]) say(`can report "${e}" but errors lacks it`);
    }
  }
  [S, text].forEach((d, i) => FIXED.forEach((r) => { const m = r.copies[i]; if (fixedRows(d, r.mark).some((w) => w.next !== m.next || w.see !== m.see)) out.push(`${i ? 'text' : 'spec'}: the "${r.mark}" row differs from ${r.master}; run tools/sync_fixed_rows.py --write`); }));
  if (text) for (const k of Object.keys(text.tasks || {})) if (!seen.has(k)) out.push(`text has a task the spec lacks: ${k}`);
  if (text) for (const k of Object.keys(S.errors)) if (!(text.errors || {})[k]) out.push('text lacks error ' + k);
  return { out, text, n: S.tasks.length };
}

const asked = process.argv.slice(2), ids = asked.length ? asked : fs.readdirSync(SPECS).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5));
let bad = 0, noText = 0, nTasks = 0;
if (uiGaps.length) { bad++; console.log('FAIL _shared.json lacks ui', uiGaps.join(', ')); }
for (const id of ids) {
  let r; try { r = checkSpec(id); } catch (e) { r = { out: [e.message] }; }
  nTasks += r.n || 0; if (!r.text) noText++;
  if (r.out.length) { bad++; console.log('FAIL', id); r.out.forEach((m) => console.log('   ' + m)); } else console.log('ok  ', id, r.text ? '' : '(no text yet)');
}
console.log(`${ids.length} specs, ${nTasks} tasks, ${bad} failing, ${noText} without text`);
process.exit(bad ? 1 : 0);
