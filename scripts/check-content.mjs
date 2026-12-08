// Checks the course content: unique ids, valid answers, images exist. Run: npm run check
import fs from 'node:fs';
import vm from 'node:vm';
const ctx = { window: {} }; vm.createContext(ctx);
const FILES = ['content/unit-1a.js', 'content/unit-1b.js', 'content/unit-1c.js', 'content/unit-2a.js', 'content/unit-2b.js', 'content/unit-3a.js', 'content/unit-3b.js', 'content/unit-3c.js', 'content/unit-4a.js', 'content/unit-4b.js'];
for (const f of FILES) vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
const C = ctx.window.COURSE; const ids = new Set(); const errs = []; let nq = 0;
const chk = (q, where) => {
  nq++;
  if (ids.has(q.id)) errs.push('duplicate id ' + q.id); ids.add(q.id);
  if (!q.q) errs.push(q.id + ' no question text');
  if (q.t === 'mcq' && !(Number.isInteger(q.a) && q.a >= 0 && q.a < q.o.length)) errs.push(q.id + ' bad mcq answer');
  if (q.t === 'tf' && typeof q.a !== 'boolean') errs.push(q.id + ' bad tf answer');
  if (q.t === 'multi' && !(Array.isArray(q.a) && q.a.every((i) => i < q.o.length))) errs.push(q.id + ' bad multi answer');
  if (q.t === 'fill' && !q.a) errs.push(q.id + ' no fill answer');
  if (q.t === 'match' && new Set(q.o.map((p) => p[1])).size !== q.o.length) errs.push(q.id + ' match rights not unique');
  if (!['mcq', 'tf', 'multi', 'fill', 'order', 'match'].includes(q.t)) errs.push(q.id + ' unknown type ' + q.t);
};
let topics = 0;
for (const u of C.units) {
  for (const t of u.topics) {
    topics++;
    if (ids.has(t.id)) errs.push('duplicate topic id ' + t.id); ids.add(t.id);
    const checks = t.theory.filter((b) => b && b.check).map((b) => b.check);
    if (checks.length < 2) errs.push(t.id + ' fewer than 2 theory checks');
    checks.forEach((q) => chk(q, t.id)); (t.practice || []).forEach((q) => chk(q, t.id));
    if (!t.homework || t.homework.variants.length < 3) errs.push(t.id + ' homework needs 3 variants');
    for (const e of t.exam || []) if (!e.ms || !e.marks) errs.push(t.id + ' exam ' + e.id + ' missing ms/marks');
  }
  if (u.test) { u.test.questions.forEach((q) => chk(q, u.test.id)); }
}
const all = FILES.map((f) => fs.readFileSync(f, 'utf8')).join('');
const html = fs.readFileSync('index.html', 'utf8'); for (const f of FILES) if (!html.includes('/' + f)) errs.push('index.html does not load ' + f);
for (const m of all.matchAll(/\/img\/[\w.-]+/g)) if (!fs.existsSync('.' + m[0])) errs.push('missing image ' + m[0]);
console.log(`${C.units.length} units, ${topics} topics, ${nq} auto-marked questions`);
if (errs.length) { console.error(errs.join('\n')); process.exit(1); } else console.log('Content OK');
