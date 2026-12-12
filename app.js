/* Computer Science 11 course – engine.
   Content: window.COURSE (content/*.js). Progress: localStorage + /api/course (Upstash, same DB as sql-trainer). */
'use strict';
const C = window.COURSE;
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }, del(k) { try { localStorage.removeItem(k); } catch (e) {} } };
const nowIso = () => new Date().toISOString();
const fmt = (iso) => { if (!iso) return ''; const d = new Date(iso); return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }) + ' ' + d.toTimeString().slice(0, 5); };
const words = (t) => (String(t).trim().match(/[A-Za-zА-Яа-яЁёӘәІіҢңҒғҮүҰұҚқӨөҺһ0-9'’-]+/g) || []).length;
const hash = (s) => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
function seeded(seed) { let a = seed || 1; return () => { a ^= a << 13; a ^= a >>> 17; a ^= a << 5; return ((a >>> 0) % 1e6) / 1e6; }; }
function shuffle(arr, rnd) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const ONLINE = location.protocol.startsWith('http');
const CLASSES = ['11C', '11H'];

/* ---------- course index ---------- */
const ITEMS = []; // {id, kind:'topic'|'test', unit, data}
for (const u of C.units) {
  for (const t of u.topics) ITEMS.push({ id: t.id, kind: 'topic', unit: u, data: t });
  if (u.test) ITEMS.push({ id: u.test.id, kind: 'test', unit: u, data: u.test });
}
const ITEM = Object.fromEntries(ITEMS.map((i) => [i.id, i]));
function stepsOf(it) {
  if (it.kind === 'test') return [{ id: 'test', title: 'Unit test', ic: '📝' }];
  const t = it.data, s = [{ id: 'theory', title: 'Theory', ic: '📖' }];
  if (t.practice && t.practice.length) s.push({ id: 'practice', title: 'Practice', ic: '🎯' });
  if (t.trainers && t.trainers.length) s.push({ id: 'trainer', title: t.trainers.length > 1 ? 'Trainers' : 'Trainer', ic: '🛠️' });
  if (t.exam && t.exam.length) s.push({ id: 'exam', title: 'Exam tasks', ic: '🏛️' });
  if (t.homework) s.push({ id: 'homework', title: 'Homework', ic: '🏠' });
  return s;
}
const theoryChecks = (t) => (t.theory || []).filter((b) => b && b.check).map((b) => b.check);

/* ---------- state ---------- */
let USER = store.get('cs11:user');           // {sid, token, name, cls}
let RECS = {};                                // item -> record
let VIEW = store.get('cs11:view') || { item: ITEMS[0].id, step: 'theory' };
let TAB = 'log';
let MYTR = null;                              // own trainer results {ddl:[…], …} from the server
const TR_NAMES = { ddl: 'SQL DDL', dml: 'SQL DML', dfd: 'DFD', norm: 'Normalisation', valid: 'Validation', db: 'Database', agg: 'Aggregates', flow: 'Flowcharts' };
const trKey = (url) => { try { const p = new URL(url).pathname.replace(/^\/+|\/+$/g, ''); return p === '' ? 'ddl' : p; } catch (e) { return ''; } };
const trBest = (L) => (L && L.length ? L.reduce((a, b) => (b.percent > a.percent ? b : a)) : null);
const fmtD = (iso) => { const d = new Date(iso); return isNaN(d) ? '' : d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }); };
const PENDING = 'cs11:pending';
const recKey = () => 'cs11:recs:' + (USER ? USER.sid : 'anon');
function loadLocal() { RECS = store.get(recKey()) || {}; }
function saveLocal() { store.set(recKey(), RECS); }
function rec(item) {
  if (!RECS[item]) RECS[item] = { item, kind: ITEM[item].kind, checks: {}, steps: {}, written: {}, log: [], started: nowIso() };
  return RECS[item];
}
function log(item, y, x) { const r = rec(item); r.log.push({ t: nowIso(), y, x: String(x).slice(0, 300) }); if (r.log.length > 250) r.log = r.log.slice(-250); }

/* ---------- scoring ---------- */
function topicStats(it) {
  const r = RECS[it.id]; const steps = stepsOf(it);
  if (it.kind === 'test') {
    const t = r && r.test;
    return { done: r && r.locked ? 1 : 0, total: 1, percent: r && r.locked ? 100 : 0, score: t ? t.score || 0 : 0, max: t ? t.max || testMax(it.data) : testMax(it.data) };
  }
  let done = 0; for (const s of steps) if (r && r.steps[s.id]) done++;
  const qs = [...theoryChecks(it.data), ...(it.data.practice || [])];
  const score = r ? qs.filter((q) => r.checks[q.id] && r.checks[q.id].ok).length : 0;
  return { done, total: steps.length, percent: Math.round((done / steps.length) * 100), score, max: qs.length };
}
const testMax = (t) => t.questions.length + (t.written || []).reduce((a, w) => a + (w.marks || 0), 0);
function overall() { let d = 0, n = 0; for (const it of ITEMS) { const s = topicStats(it); d += s.done; n += s.total; } return n ? Math.round((d / n) * 100) : 0; }

/* ---------- anti-cheat for written answers ---------- */
function flagsOf(meta, text) {
  const f = []; if (!meta) return f;
  const chars = String(text || '').length, w = words(text || '');
  if (meta.pastes > 0) f.push('paste blocked ×' + meta.pastes);
  if (meta.big > 0) f.push('text inserted without typing ×' + meta.big);
  if (chars > 80 && meta.keys > 0 && chars / meta.keys > 1.6) f.push('more characters than key presses');
  if (chars > 80 && !meta.keys) f.push('no key presses recorded');
  const min = (meta.activeMs || 0) / 60000;
  if (w > 60 && min > 0 && w / min > 45) f.push('typed too fast: ' + Math.round(w / min) + ' words/min');
  if (meta.blurs >= 4) f.push('left the page ×' + meta.blurs);
  return f;
}
let ACTIVE_WR = null; // key of the written answer being edited, for blur counting
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'hidden') return;
  if (ACTIVE_WR) { const [item, key] = ACTIVE_WR; const w = rec(item).written[key]; if (w && !w.submitted) { w.meta.blurs = (w.meta.blurs || 0) + 1; log(item, 'warn', 'Left the page while writing (' + key + ')'); saveLocal(); queueSync(item); } }
  if (TEST_RUN) { const r = rec(TEST_RUN); r.test.blurs = (r.test.blurs || 0) + 1; log(TEST_RUN, 'warn', 'Left the test page'); saveLocal(); queueSync(TEST_RUN); TEST_WARN = true; }
});

/* ---------- server ---------- */
const API = (() => {
  async function call(action, opt = {}, pin) {
    opt.headers = Object.assign({ 'Content-Type': 'application/json' }, opt.headers || {});
    if (pin != null) opt.headers['X-Teacher-Pin'] = pin;
    let r; try { r = await fetch('/api/course?action=' + action + (opt.qs || ''), opt); } catch (e) { throw new Error('offline'); }
    const d = await r.json().catch(() => ({}));
    if (!r.ok) { const e = new Error(d.error || ('HTTP ' + r.status)); e.status = r.status; e.data = d; throw e; }
    return d;
  }
  return {
    login: (b) => call('login', { method: 'POST', body: JSON.stringify(b) }),
    save: (rec) => call('save', { method: 'POST', body: JSON.stringify({ token: USER.token, rec }) }),
    mine: () => call('mine', { qs: '&token=' + encodeURIComponent(USER.token) }),
    mytrainers: () => call('mytrainers', { qs: '&token=' + encodeURIComponent(USER.token) }),
    all: (pin) => call('all', {}, pin),
    trainers: (pin) => call('trainers', {}, pin),
    post: (pin, action, b) => call(action, { method: 'POST', body: JSON.stringify(b) }, pin),
  };
})();
const syncT = {};
function queueSync(item) { if (!USER || !ONLINE) return; clearTimeout(syncT[item]); syncT[item] = setTimeout(() => syncItem(item), 1500); }
function packRec(item) {
  const r = RECS[item], it = ITEM[item], s = topicStats(it);
  const flags = []; for (const [k, w] of Object.entries(r.written || {})) for (const f of flagsOf(w.meta, w.text)) flags.push(k + ': ' + f);
  if (r.test && r.test.blurs >= 2) flags.push('test: left the page ×' + r.test.blurs);
  return { ...r, title: it.data.title, unit: it.unit.code, percent: s.percent, score: s.score, max: s.max, flags, updated: nowIso() };
}
async function syncItem(item) {
  if (!USER || !RECS[item]) return;
  const q = (store.get(PENDING) || []).filter((i) => i !== item); q.push(item);
  const left = [];
  for (const i of q) {
    if (!RECS[i]) continue;
    try { const d = await API.save(packRec(i)); if (d.rec && d.rec.teacher) { RECS[i].teacher = d.rec.teacher; } }
    catch (e) {
      if (e.status === 409 && e.data && e.data.rec) { RECS[i] = e.data.rec; saveLocal(); }
      else if (e.status === 401) { setSync('Log in again'); left.push(i); }
      else left.push(i);
    }
  }
  store.set(PENDING, left); saveLocal();
  setSync(left.length ? 'Saved on this device – will send later' : 'Saved ✓ ' + new Date().toTimeString().slice(0, 5));
}
setInterval(() => { const q = store.get(PENDING) || []; if (q.length && USER) syncItem(q[0]); }, 60000);
function setSync(t) { const e = $('sync'); if (e) e.textContent = t; }
async function pullMine() {
  if (!USER || !ONLINE) return;
  try {
    const d = await API.mine();
    for (const r of d.records || []) {
      const loc = RECS[r.item];
      if (!loc || (r.updated && (!loc.updatedLocal || r.updated >= loc.updatedLocal)) || r.locked) RECS[r.item] = { ...r };
      else RECS[r.item].teacher = r.teacher || {};
    }
    saveLocal(); render();
  } catch (e) { if (e.status === 401) { setSync('Log in again'); } }
  pullTrainers();
}
async function pullTrainers() {
  if (!USER || !ONLINE) return;
  try {
    MYTR = (await API.mytrainers()).trainers || {};
    // credit the trainer step of every topic whose trainer already has results (also work done before the course)
    for (const it of ITEMS) {
      if (it.kind !== 'topic' || !it.data.trainers) continue;
      const found = it.data.trainers.map((t) => [t, trBest(MYTR[trKey(t.url)])]).filter(([, b]) => b);
      const r = RECS[it.id];
      if (found.length && !(r && r.steps && r.steps.trainer)) {
        rec(it.id).steps.trainer = nowIso();
        log(it.id, 'ok', 'Trainer results found: ' + found.map(([t, b]) => `${t.name} – ${b.percent}% (mark ${b.mark})`).join('; '));
        touch(it.id);
      }
    }
    render();
  } catch (e) { /* trainer results are optional */ }
}
function touch(item) { rec(item).updatedLocal = nowIso(); saveLocal(); queueSync(item); updateChrome(); }

/* ---------- top bar ---------- */
function renderWho() {
  const w = $('who');
  if (USER) w.innerHTML = `<span class="me"><b>${esc(USER.name)}</b> · ${esc(USER.cls)}</span><span class="sync" id="sync"></span><button class="tbtn" id="out">Log out</button><button class="tbtn" id="btnT">Teacher</button>`;
  else w.innerHTML = `<span class="sync" id="sync"></span><button class="tbtn" id="btnT">Teacher</button>`;
  if ($('out')) $('out').onclick = () => { if (confirm('Log out on this device?')) { USER = null; store.del('cs11:user'); RECS = {}; MYTR = null; render(); } };
  $('btnT').onclick = openTeacher;
}
function updateChrome() { $('progbar').style.width = (USER ? overall() : 0) + '%'; renderSteps(); renderPane(); }

/* ---------- left stepper ---------- */
const OPENU = new Set();
function renderSteps() {
  const nav = $('steps'); let h = '';
  let term = null;
  const curU = VIEW.item && ITEM[VIEW.item] ? ITEM[VIEW.item].unit : null;
  for (const u of C.units) {
    if (u.term && u.term !== term) { term = u.term; h += `<div class="term">${esc(term)}</div>`; }
    const its = ITEMS.filter((i) => i.unit === u);
    const open = u === curU || OPENU.has(u.id);
    const dn = its.filter((it) => { const s = topicStats(it); return s.done === s.total; }).length;
    h += `<div class="unit"><h3><button class="uh ${open ? 'open' : ''}" data-unit="${u.id}" aria-expanded="${open}"><span>${esc(u.code)} · ${esc(u.title)}</span><em>${dn}/${its.length}</em></button></h3>`;
    if (!open) { h += '</div>'; continue; }
    its.forEach((it, n) => {
      const s = topicStats(it), cur = VIEW.item === it.id;
      const cls = s.done === s.total ? 'done' : s.done ? 'part' : '';
      const label = it.kind === 'test' ? 'T' : (n + 1);
      h += `<button class="st ${cls} ${cur ? 'cur' : ''} ${it.kind === 'test' ? 'test' : ''}" data-item="${it.id}"><b>${s.done === s.total ? '✓' : label}</b><span>${esc(it.data.title)}</span></button>`;
      if (cur && it.kind === 'topic') {
        h += '<div class="sub">' + stepsOf(it).map((st) => { const ok = RECS[it.id] && RECS[it.id].steps[st.id]; return `<button class="${VIEW.step === st.id ? 'cur' : ''} ${ok ? 'ok' : ''}" data-item="${it.id}" data-step="${st.id}"><i>${ok ? '✓' : st.ic}</i>${st.title}</button>`; }).join('') + '</div>';
      }
    });
    h += '</div>';
  }
  nav.innerHTML = h;
  nav.querySelectorAll('[data-item]').forEach((b) => b.onclick = () => go(b.dataset.item, b.dataset.step || null));
  nav.querySelectorAll('[data-unit]').forEach((b) => b.onclick = () => { const id = b.dataset.unit; if (OPENU.has(id)) OPENU.delete(id); else OPENU.add(id); renderSteps(); });
}
function go(item, step) {
  if (TEST_RUN && item !== TEST_RUN) { if (!confirm('The test is running. Leave the test page? (Time keeps going.)')) return; TEST_RUN = null; }
  const it = ITEM[item]; const st = stepsOf(it);
  if (!step) { const r = RECS[item]; step = (st.find((s) => !(r && r.steps[s.id])) || st[0]).id; }
  VIEW = { item, step }; store.set('cs11:view', VIEW); ACTIVE_WR = null; render(); window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------- right pane ---------- */
document.querySelectorAll('.tabs button').forEach((b) => b.onclick = () => { TAB = b.dataset.tab; document.querySelectorAll('.tabs button').forEach((x) => x.setAttribute('aria-selected', x === b)); renderPane(); });
function renderPane() {
  const p = $('pane'); if (!USER) { p.innerHTML = '<p class="empty">Log in to see your activity.</p>'; return; }
  const r = RECS[VIEW.item];
  if (TAB === 'log') {
    const L = r ? r.log.slice().reverse() : [];
    p.innerHTML = L.length ? '<ul class="log">' + L.map((e) => `<li class="${e.y}"><div class="m">${fmt(e.t)}</div>${esc(e.x)}</li>`).join('') + '</ul>' : '<p class="empty">Your actions in this topic will appear here.</p>';
  } else if (TAB === 'mine') {
    const W = r ? Object.entries(r.written || {}) : [];
    const T = (r && r.teacher) || {};
    p.innerHTML = W.length ? W.map(([k, w]) => `<div style="margin-bottom:12px"><b>${esc(wrTitle(VIEW.item, k))}</b> <span class="m">${w.submitted ? 'submitted ' + fmt(w.at) : 'draft'} · ${words(w.text)} words</span><div class="ans" style="font-size:13px;max-height:160px;overflow:auto">${esc(w.text) || '—'}</div>${T[k] ? `<div class="tfb"><b>Teacher: ${T[k].mark}/${T[k].max}</b><br>${esc(T[k].comment)}</div>` : ''}</div>`).join('') : '<p class="empty">Your written answers for this topic will appear here.</p>';
  } else {
    let h = '<table class="sumt"><tr><th>Topic</th><th class="n">Done</th><th class="n">Score</th></tr>';
    for (const it of ITEMS) { const s = topicStats(it); h += `<tr><td>${esc(it.data.title)}</td><td class="n">${s.percent}%</td><td class="n">${s.score}/${s.max}</td></tr>`; }
    let t = '';
    if (MYTR) { const rows = Object.keys(TR_NAMES).map((k) => [k, trBest(MYTR[k]), (MYTR[k] || []).length]).filter(([, b]) => b);
      t = `<h3 style="margin:14px 0 6px;font-size:14px">Trainers</h3>` + (rows.length ? `<table class="sumt"><tr><th>Trainer</th><th class="n">Best</th><th class="n">Mark</th><th class="n">Tries</th></tr>${rows.map(([k, b, n]) => `<tr><td>${TR_NAMES[k]}</td><td class="n">${b.percent}%</td><td class="n">${b.mark}</td><td class="n">${n}</td></tr>`).join('')}</table>` : '<p class="empty">No trainer results yet.</p>'); }
    p.innerHTML = h + '</table>' + t + '<p class="empty" style="margin-top:10px">Written answers are marked by your teacher.</p>';
  }
}
function wrTitle(item, k) { if (k === 'hw') return 'Homework'; const it = ITEM[item]; if (k.startsWith('exam-')) { const e = (it.data.exam || []).find((x) => 'exam-' + x.id === k); return 'Exam task ' + (e ? e.src : k); } if (k.startsWith('tw-')) return 'Test – written ' + k.slice(3); return k; }

/* ---------- main render ---------- */
function render() {
  renderWho(); renderSteps(); renderPane(); $('progbar').style.width = (USER ? overall() : 0) + '%';
  const w = $('work');
  if (!USER) { w.innerHTML = loginHTML(); bindLogin(); return; }
  const it = ITEM[VIEW.item] || ITEMS[0];
  if (it.kind === 'test') { renderTest(it); return; }
  const t = it.data, steps = stepsOf(it); if (!steps.find((s) => s.id === VIEW.step)) VIEW.step = steps[0].id;
  const idx = steps.findIndex((s) => s.id === VIEW.step);
  let h = `<div class="kick">${esc(it.unit.code)} · Topic ${it.unit.topics.indexOf(t) + 1} · ${steps[idx].title}</div><h2>${esc(t.title)}</h2>`;
  if (VIEW.step === 'theory') h += theoryHTML(it);
  if (VIEW.step === 'practice') h += practiceHTML(it);
  if (VIEW.step === 'trainer') h += trainerHTML(it);
  if (VIEW.step === 'exam') h += examHTML(it);
  if (VIEW.step === 'homework') h += homeworkHTML(it);
  const next = steps[idx + 1];
  h += `<div class="row" style="margin-top:24px;justify-content:space-between">${idx > 0 ? `<button class="btn" id="prevS">← ${steps[idx - 1].title}</button>` : '<span></span>'}${next ? `<button class="btn" id="nextS">${next.title} →</button>` : nextItemBtn(it)}</div>`;
  w.innerHTML = h; bindWork(it);
}
function nextItemBtn(it) { const i = ITEMS.indexOf(it); const n = ITEMS[i + 1]; return n ? `<button class="btn" id="nextI">${esc(n.data.title)} →</button>` : ''; }

/* ---------- login ---------- */
function loginHTML() {
  return `<div class="kick">${esc([...new Set(C.units.map((u) => u.term || C.term))].join(' · '))}</div><h2>Welcome to Computer Science 11</h2><div class="lesson"><p>Study the theory, answer the questions, train in the trainers and do your homework. Your progress is saved and your teacher can see it.</p></div>
  <div class="login card" style="padding:18px 20px;margin-top:10px"><label for="lname">First name and surname</label><input id="lname" autocomplete="name" placeholder="e.g. Aruzhan Serikova">
  <label for="lcls">Class</label><select id="lcls"><option value="">Choose…</option>${CLASSES.map((c) => `<option>${c}</option>`).join('')}</select>
  <label for="lcode">Personal 4-digit code</label><input id="lcode" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="••••">
  <p class="empty" style="margin:6px 0 0">First time? Invent a code and remember it. You will need it on every device. Nobody else can open your work without it.</p>
  <div id="lerr"></div><div class="row"><button class="btn pri" id="lgo">Start</button></div></div>`;
}
function bindLogin() {
  const go2 = async () => {
    const name = $('lname').value.trim().replace(/\s+/g, ' '), cls = $('lcls').value, code = $('lcode').value.trim();
    const e = $('lerr');
    if (name.split(' ').length < 2) { e.innerHTML = '<div class="fb bad">Write your first name and surname.</div>'; return; }
    if (!cls) { e.innerHTML = '<div class="fb bad">Choose your class.</div>'; return; }
    if (!/^\d{4}$/.test(code)) { e.innerHTML = '<div class="fb bad">The code must be 4 digits.</div>'; return; }
    e.innerHTML = '<div class="fb info">Checking…</div>';
    try {
      USER = ONLINE ? await API.login({ name, cls, code }) : { sid: 'local-' + hash(name + cls), token: '', name, cls };
      store.set('cs11:user', USER); loadLocal(); render(); pullMine();
    } catch (x) { e.innerHTML = `<div class="fb bad">${esc(x.message === 'offline' ? 'No connection to the server. Try again.' : x.message)}</div>`; }
  };
  $('lgo').onclick = go2; $('lcode').addEventListener('keydown', (ev) => { if (ev.key === 'Enter') go2(); });
}

/* ---------- questions ---------- */
function qHTML(item, q, n) {
  const st = (RECS[item] && RECS[item].checks[q.id]) || {};
  const dis = st.ok ? 'disabled' : '';
  let body = '';
  if (q.t === 'mcq' || q.t === 'tf') {
    const opts = q.t === 'tf' ? ['True', 'False'] : q.o;
    body = '<div class="opts">' + opts.map((o, i) => `<label class="chip"><input type="radio" name="${q.id}" value="${i}" ${dis} ${st.ans === i ? 'checked' : ''}><span>${o}</span></label>`).join('') + '</div>';
  } else if (q.t === 'multi') {
    body = '<p class="empty" style="margin:0 0 6px">Choose all that apply.</p><div class="opts">' + q.o.map((o, i) => `<label class="chip"><input type="checkbox" name="${q.id}" value="${i}" ${dis} ${(st.ans || []).includes(i) ? 'checked' : ''}><span>${o}</span></label>`).join('') + '</div>';
  } else if (q.t === 'fill') {
    body = `<input class="txt" id="in-${q.id}" ${dis} value="${esc(st.ans || '')}" placeholder="${esc(q.ph || 'Your answer')}" autocomplete="off" spellcheck="false">`;
  } else if (q.t === 'order') {
    const cur = st.ans || shuffle(q.o.map((_, i) => i), seeded(hash(q.id + (USER ? USER.sid : ''))));
    body = `<ol class="ord" id="ord-${q.id}" data-cur="${cur.join(',')}">` + cur.map((i, k) => `<li><span>${q.o[i]}</span>${st.ok ? '' : `<button data-up="${k}" aria-label="Move up">↑</button><button data-dn="${k}" aria-label="Move down">↓</button>`}</li>`).join('') + '</ol>';
  } else if (q.t === 'match') {
    const rights = shuffle(q.o.map((p) => p[1]), seeded(hash(q.id)));
    body = '<div class="match">' + q.o.map((p, i) => `<div>${p[0]}</div><select id="m-${q.id}-${i}" ${dis}><option value="">Choose…</option>${rights.map((r) => `<option ${st.ans && st.ans[i] === r ? 'selected' : ''}>${esc(r)}</option>`).join('')}</select>`).join('') + '</div>';
  }
  const hintsShown = st.hints || 0;
  return `<div class="q ${st.ok ? 'done' : ''}" id="q-${q.id}"><div class="qh"><h4>${q.q}</h4><span class="qn">${n || ''}</span></div>${body}
   <div class="hints">${(q.hints || []).slice(0, hintsShown).map((h, i) => `<div class="h"><b>Hint ${i + 1}.</b> ${h}</div>`).join('')}</div>
   <div class="fbx">${st.ok ? `<div class="fb ok">Correct!</div>${q.why ? `<div class="why">${q.why}</div>` : ''}` : st.tries ? '<div class="fb bad">Not yet – try again' + ((q.hints || []).length > hintsShown ? ' or open a hint.' : '.') + '</div>' : ''}</div>
   ${st.ok ? '' : `<div class="row"><button class="btn pri" data-check="${q.id}">Check</button>${(q.hints || []).length > hintsShown ? `<button class="btn" data-hint="${q.id}">Hint (${hintsShown + 1}/${q.hints.length})</button>` : ''}</div>`}</div>`;
}
const norm = (s) => String(s).trim().toLowerCase().replace(/\s+/g, ' ').replace(/\s*([(),;=<>])\s*/g, '$1').replace(/;$/, '').replace(/[‘’]/g, "'");
function readAns(q) {
  if (q.t === 'mcq' || q.t === 'tf') { const e = document.querySelector(`input[name="${q.id}"]:checked`); return e ? +e.value : null; }
  if (q.t === 'multi') return [...document.querySelectorAll(`input[name="${q.id}"]:checked`)].map((e) => +e.value);
  if (q.t === 'fill') return $('in-' + q.id).value;
  if (q.t === 'order') return $('ord-' + q.id).dataset.cur.split(',').map(Number);
  if (q.t === 'match') return q.o.map((_, i) => $(`m-${q.id}-${i}`).value);
}
function isRight(q, a) {
  if (q.t === 'mcq') return a === q.a;
  if (q.t === 'tf') return a === (q.a ? 0 : 1);
  if (q.t === 'multi') return a.length === q.a.length && q.a.every((x) => a.includes(x));
  if (q.t === 'fill') { const v = norm(a); return (Array.isArray(q.a) ? q.a : [q.a]).some((x) => String(x).startsWith('re:') ? new RegExp(String(x).slice(3), 'i').test(String(a).trim()) : norm(x) === v); }
  if (q.t === 'order') return a.every((x, i) => x === i);
  if (q.t === 'match') return q.o.every((p, i) => a[i] === p[1]);
}
const empty = (q, a) => a == null || a === '' || (Array.isArray(a) && (q.t === 'match' ? a.some((x) => !x) : !a.length));
function bindQuestions(item, qs, after) {
  const w = $('work');
  w.querySelectorAll('[data-check]').forEach((b) => b.onclick = () => {
    const q = qs.find((x) => x.id === b.dataset.check); const a = readAns(q);
    if (empty(q, a)) { b.closest('.q').querySelector('.fbx').innerHTML = '<div class="fb info">Answer first.</div>'; return; }
    const r = rec(item), st = r.checks[q.id] = r.checks[q.id] || { tries: 0, hints: 0 };
    st.tries++; st.ans = a; st.ok = isRight(q, a); if (st.ok) st.at = nowIso();
    log(item, st.ok ? 'ok' : 'bad', (st.ok ? 'Correct: ' : 'Wrong: ') + strip(q.q).slice(0, 80) + (q.t === 'fill' ? ' → ' + a : ''));
    touch(item); after(q, st.ok);
  });
  w.querySelectorAll('[data-hint]').forEach((b) => b.onclick = () => {
    const q = qs.find((x) => x.id === b.dataset.hint); const r = rec(item), st = r.checks[q.id] = r.checks[q.id] || { tries: 0, hints: 0 };
    st.hints = (st.hints || 0) + 1; log(item, 'hint', 'Hint ' + st.hints + ': ' + strip(q.q).slice(0, 60)); touch(item); after(q, null);
  });
  w.querySelectorAll('.ord').forEach((ol) => ol.onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return; const cur = ol.dataset.cur.split(',').map(Number);
    const k = +(b.dataset.up ?? b.dataset.dn), j = b.dataset.up != null ? k - 1 : k + 1; if (j < 0 || j >= cur.length) return;
    [cur[k], cur[j]] = [cur[j], cur[k]]; ol.dataset.cur = cur.join(','); const q = qs.find((x) => 'ord-' + x.id === ol.id);
    ol.innerHTML = cur.map((i, n) => `<li><span>${q.o[i]}</span><button data-up="${n}" aria-label="Move up">↑</button><button data-dn="${n}" aria-label="Move down">↓</button></li>`).join('');
  });
}
const strip = (h) => String(h).replace(/<[^>]+>/g, '');
function rerenderQ(item, q, n) { const el = $('q-' + q.id); if (el) { el.outerHTML = qHTML(item, q, n); } }

/* ---------- theory ---------- */
function theoryHTML(it) {
  const t = it.data; let n = 0;
  let h = `<div class="obj"><b>Learning objectives</b><ul>${t.objectives.map((o) => `<li>${o}</li>`).join('')}</ul></div><div class="lesson">`;
  for (const b of t.theory) {
    if (typeof b === 'string') h += b;
    else if (b.check) { n++; h += `<div class="kick" style="margin-top:14px">Check yourself</div>` + qHTML(it.id, b.check, ''); }
  }
  h += `</div><p class="src">Based on: ${t.source.map(([a, u]) => u ? `<a href="${u}" target="_blank" rel="noopener">${esc(a)}</a>` : esc(a)).join(' · ')}</p>`;
  const checks = theoryChecks(t), r = RECS[it.id];
  const tried = checks.filter((q) => r && r.checks[q.id] && (r.checks[q.id].ok || r.checks[q.id].tries >= 2)).length;
  h += r && r.steps.theory ? `<div class="banner"><span>Theory completed ✓</span></div>`
    : `<div class="row"><button class="btn pri" id="theoryDone" ${tried < checks.length ? 'disabled' : ''}>I have studied the theory</button><span class="empty">${tried < checks.length ? `Answer the ${checks.length} “Check yourself” questions first (${tried}/${checks.length}).` : ''}</span></div>`;
  return h;
}

/* ---------- practice ---------- */
function practiceHTML(it) {
  const qs = it.data.practice, r = RECS[it.id];
  const ok = qs.filter((q) => r && r.checks[q.id] && r.checks[q.id].ok).length;
  let h = `<div class="lesson"><p>Answer every question. Open hints one at a time if you are stuck – hints are recorded but do not cost marks.</p></div><div class="fb info">Correct: <b>${ok}/${qs.length}</b></div>`;
  qs.forEach((q, i) => { h += qHTML(it.id, q, `Q${i + 1}/${qs.length}`); });
  if (ok === qs.length) h += `<div class="banner"><span>Correct! All practice questions are done.</span>${stepsOf(it).find((s, i, a) => a[i - 1] && a[i - 1].id === 'practice') ? '<button id="bannerNext">Next step →</button>' : ''}</div>`;
  return h;
}

/* ---------- trainer ---------- */
function trainerHTML(it) {
  const r = RECS[it.id];
  let h = `<div class="lesson"><p>Practise in the trainer${it.data.trainers.length > 1 ? 's' : ''}. The trainer opens already signed in as <b>${esc(USER.name)}</b>, <b>${esc(USER.cls)}</b> – you do not need to type your name again, and your teacher sees your trainer results next to this course.</p></div>`;
  const who = `name=${encodeURIComponent(USER.name)}&cls=${encodeURIComponent(USER.cls)}`;
  for (const tr of it.data.trainers) h += `<div class="trainer"><div class="ic">🛠️</div><div><h3 style="margin:0 0 6px">${esc(tr.name)}</h3><p style="margin:0 0 8px">${tr.what}</p>
   <div class="row"><a class="btn pri" href="${tr.url}${tr.url.includes('?') ? '&' : '?'}${who}" target="_blank" rel="noopener" data-open="${esc(tr.name)}" style="text-decoration:none">Open the trainer ↗</a></div>${trResultsHTML(trKey(tr.url))}</div></div>`;
  return h + (r && r.steps.trainer ? '<div class="banner"><span>Trainer step marked as finished ✓</span></div>' : `<div class="row"><button class="btn" id="trDone">I have finished the trainer${it.data.trainers.length > 1 ? 's' : ''}</button></div>`);
}

function trResultsHTML(k) {
  if (!MYTR) return ONLINE ? '<p class="empty" style="margin:8px 0 0">Loading your trainer results…</p>' : '';
  const L = MYTR[k] || [];
  if (!L.length) return '<p class="empty" style="margin:8px 0 0">No results in this trainer yet.</p>';
  const b = trBest(L);
  return `<div class="trres"><div><b>Your best: ${b.percent}%</b> · mark <b>${b.mark}</b>${b.total ? ` · ${b.done}/${b.total} steps` : ''}</div><ul>${L.slice(0, 5).map((r) => `<li>${esc(fmtD(r.updated))}${r.variant ? ' · ' + esc(r.variant) : ''} — ${r.percent}% · mark ${r.mark}${r.total ? ` · ${r.done}/${r.total} steps` : ''}</li>`).join('')}</ul>${L.length > 5 ? `<p class="empty">+ ${L.length - 5} earlier attempt(s)</p>` : ''}</div>`;
}

/* ---------- written answers ---------- */
function wrHTML(it, key, opts) {
  const r = RECS[it.id], w = (r && r.written[key]) || {}, T = (r && r.teacher && r.teacher[key]) || null;
  const sent = w.submitted;
  return `<div class="wr ${sent ? 'sent' : ''}" id="wr-${key}">${opts.head || ''}
   <textarea id="ta-${key}" ${sent ? 'readonly' : ''} spellcheck="true" placeholder="${esc(opts.ph || 'Write your answer in full sentences…')}">${esc(w.text || '')}</textarea>
   <div class="meta"><span id="wc-${key}">${words(w.text || '')} words${opts.min ? ' (minimum ' + opts.min + ')' : ''}</span><span>Paste is turned off – type your answer yourself.</span></div>
   <div id="wf-${key}"></div>
   ${sent ? `<div class="lock">Submitted ${fmt(w.at)}. ${T ? '' : 'Waiting for your teacher’s mark.'}</div>${opts.ms ? `<div class="ms"><b>Mark scheme</b><br>${opts.ms}</div>` : ''}` : `<div class="row"><button class="btn pri" data-submit="${key}">Submit</button><span class="empty">You cannot change the answer after submitting.</span></div>`}
   ${T ? `<div class="tfb"><b>Teacher’s mark: ${T.mark}/${T.max}</b>${T.comment ? '<br>' + esc(T.comment) : ''}</div>` : ''}</div>`;
}
function bindWritten(it, key, opts) {
  const ta = $('ta-' + key); if (!ta || ta.readOnly) return;
  const r = rec(it.id); const w = r.written[key] = r.written[key] || { text: '', meta: { keys: 0, pastes: 0, big: 0, blurs: 0, activeMs: 0, started: nowIso() } };
  if (opts.variant != null) w.variant = opts.variant;
  let lastKey = 0;
  const warn = (m) => { $('wf-' + key).innerHTML = `<div class="fb warn">${m}</div>`; setTimeout(() => { const e = $('wf-' + key); if (e) e.innerHTML = ''; }, 4000); };
  ta.addEventListener('focus', () => { ACTIVE_WR = [it.id, key]; });
  ta.addEventListener('keydown', (e) => { if (e.key.length === 1 || e.key === 'Backspace' || e.key === 'Enter' || e.key === 'Delete') { w.meta.keys++; const t = Date.now(); if (lastKey && t - lastKey < 30000) w.meta.activeMs += t - lastKey; lastKey = t; } });
  ta.addEventListener('paste', (e) => { e.preventDefault(); w.meta.pastes++; log(it.id, 'warn', 'Paste blocked (' + wrTitle(it.id, key) + ')'); warn('Pasting is not allowed. Type your answer yourself – the attempt was recorded.'); touch(it.id); });
  ta.addEventListener('drop', (e) => { e.preventDefault(); w.meta.pastes++; warn('Dropping text is not allowed.'); touch(it.id); });
  ta.addEventListener('beforeinput', (e) => {
    if (/^insertFrom(Paste|Drop|Yank|PasteAsQuotation)/.test(e.inputType)) { e.preventDefault(); w.meta.pastes++; warn('Pasting is not allowed.'); touch(it.id); return; }
    if (e.inputType === 'insertText' && e.data && e.data.length > 3) { w.meta.big++; log(it.id, 'warn', 'Text inserted without typing (' + e.data.length + ' chars)'); }
  });
  ta.addEventListener('input', () => { w.text = ta.value; w.words = words(ta.value); $('wc-' + key).textContent = w.words + ' words' + (opts.min ? ' (minimum ' + opts.min + ')' : ''); r.updatedLocal = nowIso(); saveLocal(); queueSync(it.id); });
  ta.addEventListener('contextmenu', (e) => e.preventDefault());
}
function submitWritten(it, key, opts) {
  const r = rec(it.id), w = r.written[key];
  const n = words(w ? w.text : '');
  if (!w || n < (opts.min || 5)) { $('wf-' + key).innerHTML = `<div class="fb bad">Your answer is too short: ${n} words. Write at least ${opts.min || 5} words.</div>`; return false; }
  if (!confirm('Submit this answer? You will not be able to change it.')) return false;
  w.submitted = true; w.at = nowIso(); w.words = n; w.flags = flagsOf(w.meta, w.text);
  log(it.id, 'ok', 'Submitted: ' + wrTitle(it.id, key) + ' (' + n + ' words)');
  return true;
}

/* ---------- exam tasks ---------- */
function examHTML(it) {
  const E = it.data.exam;
  let h = `<div class="lesson"><p>These tasks are taken from the NIS Grade 12 Computer Science exam papers. Write full answers – use the number of marks as a guide to how many points you need. After you submit, the official mark scheme opens so that you can compare.</p></div>`;
  for (const e of E) {
    h += wrHTML(it, 'exam-' + e.id, { head: `<div class="kick">${esc(e.src)} · [${e.marks} mark${e.marks > 1 ? 's' : ''}]</div><div class="lesson">${e.html}</div>${e.img ? `<img class="examimg" src="${e.img}" alt="Figure for the exam task">` : ''}`, ms: e.ms, min: Math.max(5, e.marks * 6) });
  }
  return h;
}

/* ---------- homework ---------- */
function hwVariant(it) { const hw = it.data.homework; return hash(USER.sid + it.id) % hw.variants.length; }
function homeworkHTML(it) {
  const hw = it.data.homework, v = hwVariant(it);
  return `<div class="lesson"><p><b>Your personal variant: ${v + 1}.</b> Classmates may have a different scenario, so write your own answer. Write in full sentences, explain your reasoning and give examples from your scenario.</p>
   <div class="key">${hw.variants[v]}</div>
   <h4>How it is marked (${hw.marks} marks)</h4><ul>${hw.rubric.map((x) => `<li>${x}</li>`).join('')}</ul></div>` +
   wrHTML(it, 'hw', { min: hw.minWords, ph: 'Write your homework here (at least ' + hw.minWords + ' words)…' });
}

/* ---------- bind lesson ---------- */
function markStep(it, step) { const r = rec(it.id); if (!r.steps[step]) { r.steps[step] = nowIso(); log(it.id, 'ok', 'Step completed: ' + step); touch(it.id); } }
function bindWork(it) {
  const steps = stepsOf(it), idx = steps.findIndex((s) => s.id === VIEW.step);
  if ($('prevS')) $('prevS').onclick = () => go(it.id, steps[idx - 1].id);
  if ($('nextS')) $('nextS').onclick = () => go(it.id, steps[idx + 1].id);
  if ($('nextI')) $('nextI').onclick = () => go(ITEMS[ITEMS.indexOf(it) + 1].id);
  if ($('bannerNext')) $('bannerNext').onclick = () => go(it.id, steps[idx + 1].id);
  const t = it.data;
  if (VIEW.step === 'theory') {
    const qs = theoryChecks(t);
    bindQuestions(it.id, qs, () => render());
    if ($('theoryDone')) $('theoryDone').onclick = () => { markStep(it, 'theory'); render(); };
  }
  if (VIEW.step === 'practice') {
    bindQuestions(it.id, t.practice, () => { const r = RECS[it.id]; if (t.practice.every((q) => r.checks[q.id] && r.checks[q.id].ok)) markStep(it, 'practice'); render(); });
  }
  if (VIEW.step === 'trainer') {
    $('work').querySelectorAll('[data-open]').forEach((a) => a.onclick = () => { log(it.id, 'info', 'Opened ' + a.dataset.open); touch(it.id); });
    if ($('trDone')) $('trDone').onclick = () => { markStep(it, 'trainer'); render(); };
  }
  if (VIEW.step === 'exam') {
    for (const e of t.exam) { const k = 'exam-' + e.id, o = { min: Math.max(5, e.marks * 6) }; bindWritten(it, k, o); }
    $('work').querySelectorAll('[data-submit]').forEach((b) => b.onclick = () => {
      const k = b.dataset.submit; if (!submitWritten(it, k, { min: Math.max(5, (t.exam.find((e) => 'exam-' + e.id === k).marks) * 6) })) return;
      const r = RECS[it.id]; if (t.exam.every((e) => r.written['exam-' + e.id] && r.written['exam-' + e.id].submitted)) markStep(it, 'exam');
      touch(it.id); syncItem(it.id); render();
    });
  }
  if (VIEW.step === 'homework') {
    const o = { min: t.homework.minWords, variant: hwVariant(it) }; bindWritten(it, 'hw', o);
    const b = $('work').querySelector('[data-submit="hw"]');
    if (b) b.onclick = () => { if (!submitWritten(it, 'hw', o)) return; markStep(it, 'homework'); touch(it.id); syncItem(it.id); render(); };
  }
}

/* ---------- unit test ---------- */
let TEST_RUN = null, TEST_WARN = false, TIMER = null;
function testQs(it) { const r = rec(it.id); return r.test.order.map((id) => it.data.questions.find((q) => q.id === id)).filter(Boolean); }
function renderTest(it) {
  const T = it.data, r = RECS[it.id], w = $('work'); clearInterval(TIMER);
  let h = `<div class="kick">${esc(it.unit.code)} · Unit test</div><h2>${esc(T.title)}</h2>`;
  if (!r || !r.test) {
    h += `<div class="lesson"><p>This test covers the whole unit ${esc(it.unit.code)} “${esc(it.unit.title)}”.</p><ul>
     <li><b>${T.questions.length}</b> questions with automatic marking${T.written && T.written.length ? ` and <b>${T.written.length}</b> written question${T.written.length > 1 ? 's' : ''} marked by your teacher` : ''}.</li>
     <li>Time: <b>${T.minutes} minutes</b>. The timer keeps running if you close the page.</li><li><b>One attempt.</b> No hints. Paste is turned off.</li>
     <li>Leaving the test page is recorded and your teacher sees it.</li><li>The order of questions is different for every student.</li></ul></div>
     <div class="row"><button class="btn pri" id="tStart">Start the test</button></div>`;
    w.innerHTML = h; $('tStart').onclick = () => { if (!confirm('Start the test now? The timer starts immediately.')) return; const rr = rec(it.id); rr.test = { started: nowIso(), order: shuffle(T.questions.map((q) => q.id), seeded(hash(USER.sid + it.id))), answers: {}, blurs: 0 }; log(it.id, 'info', 'Test started'); touch(it.id); syncItem(it.id); renderTest(it); };
    return;
  }
  if (r.locked) { w.innerHTML = h + testResultHTML(it); return; }
  TEST_RUN = it.id;
  const qs = testQs(it);
  h += `<div class="timer" id="timer"><span>Answered: <span id="tAns">0</span>/${qs.length}</span><b id="tLeft">--:--</b></div>`;
  qs.forEach((q, i) => { h += tqHTML(it, q, i + 1); });
  (T.written || []).forEach((wq, i) => { h += wrHTML(it, 'tw-' + (i + 1), { head: `<div class="kick">Written question ${i + 1} · [${wq.marks} marks]</div><div class="lesson">${wq.html}</div>`, min: wq.min || 30 }).replace(/<div class="row"><button class="btn pri" data-submit[\s\S]*?<\/div>/, ''); });
  h += `<div class="row" style="margin-top:20px"><button class="btn pri" id="tSubmit">Finish and submit the test</button></div>`;
  w.innerHTML = h;
  w.querySelectorAll('[data-tq]').forEach((el) => el.addEventListener('change', () => { saveTestAns(it, el.dataset.tq); }));
  w.querySelectorAll('input.txt[data-tq]').forEach((el) => el.addEventListener('input', () => saveTestAns(it, el.dataset.tq)));
  (T.written || []).forEach((wq, i) => bindWritten(it, 'tw-' + (i + 1), { min: wq.min || 30 }));
  w.querySelectorAll('.ord').forEach((ol) => ol.onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return; const cur = ol.dataset.cur.split(',').map(Number);
    const k = +(b.dataset.up ?? b.dataset.dn), j = b.dataset.up != null ? k - 1 : k + 1; if (j < 0 || j >= cur.length) return;
    [cur[k], cur[j]] = [cur[j], cur[k]]; ol.dataset.cur = cur.join(','); const q = qs.find((x) => 'ord-' + x.id === ol.id);
    ol.innerHTML = cur.map((i, n) => `<li><span>${q.o[i]}</span><button data-up="${n}" aria-label="Move up">↑</button><button data-dn="${n}" aria-label="Move down">↓</button></li>`).join('');
    saveTestAns(it, q.id);
  });
  $('tSubmit').onclick = () => { const left = qs.filter((q) => empty(q, r.test.answers[q.id])).length; if (!confirm(left ? `${left} question(s) are not answered. Submit anyway?` : 'Submit the test? You cannot change your answers afterwards.')) return; finishTest(it); };
  const tick = () => {
    const leftMs = new Date(r.test.started).getTime() + T.minutes * 60000 - Date.now();
    const e = $('tLeft'); if (!e) { clearInterval(TIMER); return; }
    if (leftMs <= 0) { clearInterval(TIMER); alert('Time is up. Your test is submitted.'); finishTest(it); return; }
    const m = Math.floor(leftMs / 60000), s = Math.floor((leftMs % 60000) / 1000); e.textContent = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    $('timer').classList.toggle('low', leftMs < 5 * 60000);
    $('tAns').textContent = qs.filter((q) => !empty(q, r.test.answers[q.id])).length;
    if (TEST_WARN) { TEST_WARN = false; showOverlay('You left the test page', 'This was recorded (' + r.test.blurs + '×). Your teacher sees how many times you left the page. Stay on this page until you submit.'); }
  };
  tick(); TIMER = setInterval(tick, 1000);
}
function tqHTML(it, q, n) {
  const a = rec(it.id).test.answers[q.id];
  let body = '';
  if (q.t === 'mcq' || q.t === 'tf') { const opts = q.t === 'tf' ? ['True', 'False'] : q.o; body = '<div class="opts">' + opts.map((o, i) => `<label class="chip"><input type="radio" name="t-${q.id}" data-tq="${q.id}" value="${i}" ${a === i ? 'checked' : ''}><span>${o}</span></label>`).join('') + '</div>'; }
  else if (q.t === 'multi') body = '<p class="empty" style="margin:0 0 6px">Choose all that apply.</p><div class="opts">' + q.o.map((o, i) => `<label class="chip"><input type="checkbox" name="t-${q.id}" data-tq="${q.id}" value="${i}" ${(a || []).includes(i) ? 'checked' : ''}><span>${o}</span></label>`).join('') + '</div>';
  else if (q.t === 'fill') body = `<input class="txt" data-tq="${q.id}" id="tin-${q.id}" value="${esc(a || '')}" autocomplete="off" spellcheck="false" onpaste="return false">`;
  else if (q.t === 'order') { const cur = a || shuffle(q.o.map((_, i) => i), seeded(hash(q.id + USER.sid))); body = `<ol class="ord" id="ord-${q.id}" data-cur="${cur.join(',')}">` + cur.map((i, k) => `<li><span>${q.o[i]}</span><button data-up="${k}" aria-label="Move up">↑</button><button data-dn="${k}" aria-label="Move down">↓</button></li>`).join('') + '</ol>'; }
  else if (q.t === 'match') { const rights = shuffle(q.o.map((p) => p[1]), seeded(hash(q.id))); body = '<div class="match">' + q.o.map((p, i) => `<div>${p[0]}</div><select data-tq="${q.id}" id="tm-${q.id}-${i}"><option value="">Choose…</option>${rights.map((x) => `<option ${a && a[i] === x ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select>`).join('') + '</div>'; }
  return `<div class="q"><div class="qh"><h4>${q.q}</h4><span class="qn">${n}</span></div>${body}</div>`;
}
function saveTestAns(it, qid) {
  const q = it.data.questions.find((x) => x.id === qid); const r = rec(it.id); let a;
  if (q.t === 'mcq' || q.t === 'tf') { const e = document.querySelector(`input[name="t-${qid}"]:checked`); a = e ? +e.value : null; }
  else if (q.t === 'multi') a = [...document.querySelectorAll(`input[name="t-${qid}"]:checked`)].map((e) => +e.value);
  else if (q.t === 'fill') a = $('tin-' + qid).value;
  else if (q.t === 'order') a = $('ord-' + qid).dataset.cur.split(',').map(Number);
  else if (q.t === 'match') a = q.o.map((_, i) => $(`tm-${qid}-${i}`).value);
  r.test.answers[qid] = a; touch(it.id);
}
function finishTest(it) {
  const r = rec(it.id), qs = testQs(it); clearInterval(TIMER);
  let score = 0; const res = {};
  for (const q of qs) { const ok = !empty(q, r.test.answers[q.id]) && isRight(q, r.test.answers[q.id]); res[q.id] = ok; if (ok) score++; }
  (it.data.written || []).forEach((wq, i) => { const k = 'tw-' + (i + 1); const w = r.written[k]; if (w) { w.submitted = true; w.at = nowIso(); w.flags = flagsOf(w.meta, w.text); } });
  r.test.res = res; r.test.score = score; r.test.auto = score; r.test.max = testMax(it.data); r.test.finished = nowIso(); r.locked = true;
  r.steps.test = nowIso(); log(it.id, 'ok', `Test submitted: ${score}/${qs.length} automatic marks`); TEST_RUN = null; touch(it.id); syncItem(it.id); render();
}
function testResultHTML(it) {
  const r = RECS[it.id], qs = testQs(it), T = r.teacher || {};
  const wm = (it.data.written || []).map((_, i) => T['tw-' + (i + 1)]).filter(Boolean).reduce((a, x) => a + x.mark, 0);
  let h = `<div class="banner"><span>Test submitted ${fmt(r.test.finished)} · automatic part: ${r.test.auto}/${qs.length}${(it.data.written || []).length ? ` · written part: ${Object.keys(T).length ? wm : 'waiting for the teacher'}` : ''}</span></div>`;
  qs.forEach((q, i) => {
    const ok = r.test.res && r.test.res[q.id];
    h += `<div class="q ${ok ? 'done' : ''}"><div class="qh"><h4>${q.q}</h4><span class="qn">${i + 1}</span></div><div class="fb ${ok ? 'ok' : 'bad'}">${ok ? 'Correct' : 'Incorrect'}</div>${!ok ? `<div class="why"><b>Correct answer:</b> ${rightText(q)}</div>` : ''}${q.why ? `<div class="why">${q.why}</div>` : ''}</div>`;
  });
  (it.data.written || []).forEach((wq, i) => { h += wrHTML(it, 'tw-' + (i + 1), { head: `<div class="kick">Written question ${i + 1} · [${wq.marks} marks]</div><div class="lesson">${wq.html}</div>`, ms: wq.ms }); });
  return h;
}
function rightText(q) {
  if (q.t === 'mcq') return q.o[q.a]; if (q.t === 'tf') return q.a ? 'True' : 'False';
  if (q.t === 'multi') return q.a.map((i) => q.o[i]).join('; '); if (q.t === 'fill') return esc(String((Array.isArray(q.a) ? q.a[0] : q.a)).replace(/^re:/, ''));
  if (q.t === 'order') return q.o.join(' → '); if (q.t === 'match') return q.o.map((p) => p[0] + ' – ' + p[1]).join('; ');
}
function showOverlay(title, text) {
  const d = document.createElement('div'); d.className = 'overlay'; d.innerHTML = `<div class="box"><h3 style="margin-bottom:8px">${esc(title)}</h3><p>${esc(text)}</p><div class="row"><button class="btn pri">Back to the test</button></div></div>`;
  document.body.appendChild(d); d.querySelector('button').onclick = () => d.remove();
}
function toast(m) { const t = $('toast'); t.textContent = m; t.hidden = false; clearTimeout(t._t); t._t = setTimeout(() => { t.hidden = true; }, 3000); }

/* ---------- teacher mode ---------- */
let TPIN = store.get('cs11:tpin') || null, TDATA = null, TTAB = 'overview', TCLS = '11C', TSTU = null, TTR = null, TUNIT = 'all', TTERM = 'all';
function openTeacher() {
  const T = $('teach'), W = $('wrap');
  if (!T.hidden) { T.hidden = true; W.hidden = false; $('btnT').classList.remove('on'); return; }
  T.hidden = false; W.hidden = true; $('btnT').classList.add('on'); renderTeacher();
}
async function tLoad() { TDATA = await API.all(TPIN); }
const apiErr = (e) => e.message === 'offline' ? 'The server is not reachable.' : e.status === 401 ? 'Wrong PIN.' : e.message;
async function renderTeacher() {
  const T = $('teach');
  if (!ONLINE) { T.innerHTML = '<div class="card"><p>The teacher mode works on the course website.</p></div>'; return; }
  if (!TPIN || !TDATA) {
    if (TPIN && !TDATA) { try { await tLoad(); return renderTeacher(); } catch (e) { TPIN = null; store.del('cs11:tpin'); } }
    T.innerHTML = `<div class="card" style="max-width:360px"><h3 style="margin-bottom:10px">Teacher mode</h3><label for="tpin" style="font-weight:600">Teacher PIN</label><input id="tpin" type="password" autocomplete="off" class="txt" style="width:100%;margin:6px 0;padding:10px;border:1px solid var(--line);border-radius:6px;min-height:44px"><div id="tpe"></div><div class="row"><button class="btn pri" id="tpok">Log in</button><button class="btn" id="tpx">Close</button></div></div>`;
    const go3 = async () => { $('tpe').innerHTML = '<div class="fb info">Checking…</div>'; TPIN = $('tpin').value; try { await tLoad(); store.set('cs11:tpin', TPIN); renderTeacher(); } catch (e) { $('tpe').innerHTML = `<div class="fb bad">${esc(apiErr(e))}</div>`; TPIN = null; } };
    $('tpok').onclick = go3; $('tpin').addEventListener('keydown', (e) => { if (e.key === 'Enter') go3(); }); $('tpx').onclick = openTeacher; setTimeout(() => $('tpin').focus(), 30); return;
  }
  const tabs = [['overview', 'Class overview'], ['written', 'Written work to mark'], ['student', 'Student'], ['trainers', 'Trainers'], ['students', 'Students & codes']];
  let h = `<div class="card"><div class="row" style="margin:0 0 10px;justify-content:space-between"><h2 style="font-size:24px">Teacher mode</h2><div class="row" style="margin:0"><label>Class <select id="tcls" class="txt" style="padding:6px 8px;border:1px solid var(--line);border-radius:6px;min-height:38px">${CLASSES.map((c) => `<option ${c === TCLS ? 'selected' : ''}>${c}</option>`).join('')}</select></label><button class="btn" id="trel">Refresh</button><button class="btn" id="tcsv">Export CSV</button><button class="btn" id="tout">Log out</button><button class="btn pri" id="tclose">Back to the course</button></div></div>
   <div class="ttabs">${tabs.map(([k, l]) => `<button data-tt="${k}" aria-pressed="${TTAB === k}">${l}</button>`).join('')}</div><div id="tbody"></div></div>`;
  T.innerHTML = h;
  T.querySelectorAll('[data-tt]').forEach((b) => b.onclick = () => { TTAB = b.dataset.tt; renderTeacher(); });
  $('tcls').onchange = (e) => { TCLS = e.target.value; renderTeacher(); };
  $('trel').onclick = async () => { try { await tLoad(); TTR = null; renderTeacher(); toast('Updated'); } catch (e) { toast(apiErr(e)); } };
  $('tout').onclick = () => { TPIN = null; TDATA = null; store.del('cs11:tpin'); renderTeacher(); };
  $('tclose').onclick = openTeacher; $('tcsv').onclick = exportCSV;
  const b = $('tbody');
  if (TTAB === 'overview') { b.innerHTML = tOverview(); const tu = $('tunit'); if (tu) tu.onchange = (e) => { TUNIT = e.target.value; renderTeacher(); }; const tt = $('tterm'); if (tt) tt.onchange = (e) => { TTERM = e.target.value; TUNIT = 'all'; renderTeacher(); }; }
  if (TTAB === 'written') b.innerHTML = tWritten();
  if (TTAB === 'student') { if (!TTR) { try { TTR = (await API.trainers(TPIN)).trainers; } catch (e) { TTR = null; } } b.innerHTML = tStudent(); }
  if (TTAB === 'students') b.innerHTML = tStudents();
  if (TTAB === 'trainers') { b.innerHTML = '<p class="empty">Loading the trainers’ results…</p>'; if (!TTR) { try { TTR = (await API.trainers(TPIN)).trainers; } catch (e) { b.innerHTML = `<div class="fb bad">${esc(apiErr(e))}</div>`; return; } } b.innerHTML = tTrainers(); }
  b.querySelectorAll('[data-stu]').forEach((e) => e.onclick = () => { TSTU = e.dataset.stu; TTAB = 'student'; renderTeacher(); });
  bindGrades(b);
  b.querySelectorAll('[data-unlock]').forEach((e) => e.onclick = async () => { if (!confirm('Reopen this work so the student can change and submit it again?')) return; try { await API.post(TPIN, 'unlock', { id: e.dataset.unlock }); await tLoad(); renderTeacher(); } catch (x) { toast(apiErr(x)); } });
  b.querySelectorAll('[data-delrec]').forEach((e) => e.onclick = async () => { if (!confirm('Delete this record? The student starts this topic/test again.')) return; try { await API.post(TPIN, 'delete', { id: e.dataset.delrec }); await tLoad(); renderTeacher(); } catch (x) { toast(apiErr(x)); } });
  b.querySelectorAll('[data-reset]').forEach((e) => e.onclick = async () => { if (!confirm('Reset this student’s code? They will set a new one at the next login.')) return; try { await API.post(TPIN, 'resetcode', { sid: e.dataset.reset }); await tLoad(); renderTeacher(); toast('Code reset'); } catch (x) { toast(apiErr(x)); } });
}
const recsOf = (sid) => TDATA.records.filter((r) => r.sid === sid);
const stuOfCls = () => TDATA.students.filter((s) => s.cls === TCLS).sort((a, b) => a.name.localeCompare(b.name));
const allFlags = (r) => { const f = []; for (const [k, w] of Object.entries(r.written || {})) for (const x of flagsOf(w.meta, w.text)) f.push(wrTitle(r.item, k) + ': ' + x); if (r.test && r.test.blurs >= 2) f.push('Test: left the page ×' + r.test.blurs); return f; };
function cellOf(r, it) {
  if (!r) return { txt: '–', c: 'c0', sus: false };
  const s = statsFromRec(r, it), f = allFlags(r);
  return { txt: it.kind === 'test' ? (r.locked ? `${s.score}/${s.max}` : 'started') : `${s.percent}%`, c: s.percent >= 100 ? 'c3' : s.percent >= 50 ? 'c2' : s.percent > 0 ? 'c1' : 'c0', sus: f.length > 0, title: f.join('\n') };
}
function statsFromRec(r, it) {
  if (it.kind === 'test') { const T = r.teacher || {}; const wm = Object.keys(T).filter((k) => k.startsWith('tw-')).reduce((a, k) => a + T[k].mark, 0); return { percent: r.locked ? 100 : 10, score: ((r.test && r.test.auto) || 0) + wm, max: testMax(it.data) }; }
  const steps = stepsOf(it); const done = steps.filter((s) => r.steps && r.steps[s.id]).length;
  const qs = [...theoryChecks(it.data), ...(it.data.practice || [])];
  return { percent: Math.round((done / steps.length) * 100), score: qs.filter((q) => r.checks && r.checks[q.id] && r.checks[q.id].ok).length, max: qs.length };
}
function tOverview() {
  const S = stuOfCls(); if (!S.length) return `<p class="empty">No students of ${TCLS} have logged in yet.</p>`;
  const terms = [...new Set(C.units.map((u) => u.term).filter(Boolean))];
  const units = C.units.filter((u) => TTERM === 'all' || u.term === TTERM);
  if (TUNIT !== 'all' && !units.some((u) => u.id === TUNIT)) TUNIT = 'all';
  const SHOW = ITEMS.filter((it) => units.includes(it.unit) && (TUNIT === 'all' || it.unit.id === TUNIT));
  const sel = 'class="txt" style="padding:6px 8px;border:1px solid var(--line);border-radius:6px;min-height:38px"';
  let h = `<div class="row" style="margin:0 0 8px;gap:12px"><label>Term <select id="tterm" ${sel}><option value="all">All terms</option>${terms.map((t) => `<option ${t === TTERM ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>
   <label>Unit <select id="tunit" ${sel}><option value="all">All units${TTERM === 'all' ? '' : ' of ' + esc(TTERM)}</option>${units.map((u) => `<option value="${u.id}" ${u.id === TUNIT ? 'selected' : ''}>${esc(u.code + ' ' + u.title)}</option>`).join('')}</select></label></div>
   <p class="empty">Percent = steps completed in the topic; tests show the score. <span class="flag">orange</span> grade = possible cheating in that task (hover to see why). Click a name to open the student.</p>`;
  // header row 1: unit names spanning their columns
  const groups = []; for (const it of SHOW) { const g = groups[groups.length - 1]; if (g && g.u === it.unit) g.n++; else groups.push({ u: it.unit, n: 1 }); }
  h += `<div class="scroll"><table class="grid ov"><thead><tr><th class="fx0" rowspan="2">#</th><th class="fx1" rowspan="2">Student</th>${groups.map((g) => `<th colspan="${g.n}" class="uhd" title="${esc((g.u.term ? g.u.term + ' · ' : '') + g.u.code + ' ' + g.u.title)}">${esc(g.u.code)} · ${esc(g.u.title)}</th>`).join('')}<th rowspan="2">Total</th></tr>
   <tr>${SHOW.map((it) => `<th title="${esc(it.data.title)}">${it.kind === 'test' ? 'Test' : esc(it.data.short || it.data.title.slice(0, 10))}</th>`).join('')}</tr></thead><tbody>`;
  S.forEach((s, i) => {
    const R = recsOf(s.sid); let d = 0;
    const cells = SHOW.map((it) => { const r = R.find((x) => x.item === it.id); const c = cellOf(r, it); if (r) d += statsFromRec(r, it).percent; return `<td class="${c.c} ${c.sus ? 'sus' : ''}" title="${esc(c.title || '')}">${c.txt}</td>`; }).join('');
    h += `<tr><td class="fx0">${i + 1}</td><td class="nm fx1" data-stu="${s.sid}">${esc(s.name)}</td>${cells}<td>${SHOW.length ? Math.round(d / SHOW.length) : 0}%</td></tr>`;
  });
  return h + '</tbody></table></div>';
}
function writtenParts(r) { return Object.entries(r.written || {}).filter(([, w]) => w && w.submitted); }
function maxFor(r, k) { const it = ITEM[r.item]; if (!it) return 0; if (k === 'hw') return it.data.homework ? it.data.homework.marks : 0; if (k.startsWith('exam-')) { const e = (it.data.exam || []).find((x) => 'exam-' + x.id === k); return e ? e.marks : 0; } if (k.startsWith('tw-')) { const w = (it.data.written || [])[+k.slice(3) - 1]; return w ? w.marks : 0; } return 0; }
function partHTML(r, k, w) {
  const T = (r.teacher || {})[k], it = ITEM[r.item], f = flagsOf(w.meta, w.text), mx = maxFor(r, k);
  let task = '';
  if (k === 'hw' && it.data.homework) task = `<details><summary>Task – variant ${(w.variant ?? 0) + 1}</summary><div class="lesson">${it.data.homework.variants[w.variant ?? 0]}</div><ul>${it.data.homework.rubric.map((x) => `<li>${x}</li>`).join('')}</ul></details>`;
  if (k.startsWith('exam-')) { const e = it.data.exam.find((x) => 'exam-' + x.id === k); if (e) task = `<details><summary>Task and mark scheme</summary><div class="lesson">${e.html}</div><div class="ms">${e.ms}</div></details>`; }
  if (k.startsWith('tw-')) { const e = (it.data.written || [])[+k.slice(3) - 1]; if (e) task = `<details><summary>Task and mark scheme</summary><div class="lesson">${e.html}</div><div class="ms">${e.ms || ''}</div></details>`; }
  const m = w.meta || {};
  return `<div class="wr sent"><div class="row" style="margin:0;justify-content:space-between"><b>${esc(r.name)} · ${esc(it ? it.data.title : r.item)} · ${esc(wrTitle(r.item, k))}</b><span class="empty">${fmt(w.at)} · ${words(w.text)} words</span></div>
   ${task}<div class="ans">${esc(w.text)}</div>
   <div class="meta"><span>key presses: ${m.keys || 0}</span><span>typing time: ${Math.round((m.activeMs || 0) / 60000)} min</span><span>paste attempts: ${m.pastes || 0}</span><span>inserted blocks: ${m.big || 0}</span><span>left page: ${m.blurs || 0}</span></div>
   ${f.map((x) => `<span class="flag">${esc(x)}</span>`).join('')}
   <div class="gform"><input class="mk ${f.length ? 'susg' : ''}" type="number" min="0" max="${mx}" step="0.5" value="${T ? T.mark : ''}" data-mk="${r.id}|${k}" aria-label="Mark" ${f.length ? `title="Possible cheating: ${esc(f.join('; '))}"` : ''}> / ${mx}<input class="cm" value="${esc(T ? T.comment : '')}" placeholder="Comment for the student" data-cm="${r.id}|${k}"><button class="btn pri" data-grade="${r.id}|${k}|${mx}">${T ? 'Update mark' : 'Save mark'}</button>${T ? `<span class="empty">marked ${fmt(T.at)}</span>` : ''}</div></div>`;
}
function bindGrades(b) {
  b.querySelectorAll('[data-grade]').forEach((e) => e.onclick = async () => {
    const [id, k, mx] = e.dataset.grade.split('|'); const mark = b.querySelector(`[data-mk="${id}|${k}"]`).value, comment = b.querySelector(`[data-cm="${id}|${k}"]`).value;
    if (mark === '') { toast('Enter a mark'); return; }
    try { await API.post(TPIN, 'grade', { id, part: k, mark: +mark, max: +mx, comment }); await tLoad(); toast('Mark saved'); renderTeacher(); } catch (x) { toast(apiErr(x)); }
  });
}
function tWritten() {
  const S = new Set(stuOfCls().map((s) => s.sid)); const list = [];
  for (const r of TDATA.records) if (S.has(r.sid)) for (const [k, w] of writtenParts(r)) if (!(r.teacher && r.teacher[k])) list.push([r, k, w]);
  list.sort((a, b) => String(a[2].at).localeCompare(String(b[2].at)));
  return list.length ? `<p class="empty">${list.length} answer(s) waiting for a mark, oldest first. An orange mark box means signs of cheating in that answer.</p>` + list.map(([r, k, w]) => partHTML(r, k, w)).join('') : '<p class="empty">Nothing to mark in this class. 🎉</p>';
}
function tStudent() {
  const S = stuOfCls(); if (!S.length) return '<p class="empty">No students yet.</p>';
  if (!TSTU || !S.find((s) => s.sid === TSTU)) TSTU = S[0].sid;
  const s = S.find((x) => x.sid === TSTU), R = recsOf(s.sid);
  let h0 = '';
  if (TTR) { const T = trOf(s), rows = Object.keys(TR_NAMES).filter((k) => T[k].length);
    h0 = `<div class="card" style="padding:12px 14px;margin:10px 0"><h3 style="margin:0 0 6px;font-size:17px">Trainers</h3>` + (rows.length ? `<table class="sumt"><tr><th>Trainer</th><th>Best</th><th>Mark</th><th>Attempts</th><th>Last</th></tr>${rows.map((k) => { const b = trBest(T[k]); return `<tr><td>${TR_NAMES[k]}</td><td>${b.percent}%${b.total ? ` (${b.done}/${b.total})` : ''}</td><td>${b.mark}</td><td>${T[k].length}</td><td>${esc(fmtD(T[k].map((r) => r.updated).sort().pop()))}</td></tr>`; }).join('')}</table>` : '<p class="empty" style="margin:0">No trainer results under this name.</p>') + '</div>'; }
  let h = `<div class="row" style="margin:0 0 10px"><label>Student <select id="tsel" class="txt" style="padding:6px 8px;border:1px solid var(--line);border-radius:6px;min-height:38px">${S.map((x) => `<option value="${x.sid}" ${x.sid === TSTU ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></label><span class="empty">last login ${fmt(s.last)}</span></div>`;
  h += h0;
  for (const it of ITEMS) {
    const r = R.find((x) => x.item === it.id); if (!r) continue;
    const st = statsFromRec(r, it), f = allFlags(r);
    h += `<div class="card" style="padding:12px 14px;margin:10px 0"><div class="row" style="margin:0;justify-content:space-between"><h3 style="margin:0;font-size:17px">${esc(it.data.title)}</h3><span><span class="${f.length ? 'susg' : ''}" ${f.length ? `title="Possible cheating: ${esc(f.join('; '))}"` : ''}>${it.kind === 'test' ? `score ${st.score}/${st.max}` : `${st.percent}% · questions ${st.score}/${st.max}`}</span> · updated ${fmt(r.savedAt || r.updated)} ${r.locked || r.test ? `<button class="btn" data-unlock="${r.id}">Reopen</button>` : ''}<button class="btn" data-delrec="${r.id}">Delete</button></span></div>
      ${f.map((x) => `<span class="flag">${esc(x)}</span>`).join('')}
      ${it.kind === 'topic' ? `<p class="empty" style="margin:6px 0">Steps: ${stepsOf(it).map((x) => (r.steps && r.steps[x.id] ? '✓ ' : '○ ') + x.title).join(' · ')}</p>` : ''}
      ${writtenParts(r).map(([k, w]) => partHTML(r, k, w)).join('')}
      <details><summary>Activity log (${(r.log || []).length})</summary><ul class="log">${(r.log || []).slice().reverse().map((e) => `<li class="${e.y}"><div class="m">${fmt(e.t)}</div>${esc(e.x)}</li>`).join('')}</ul></details></div>`;
  }
  setTimeout(() => { const e = $('tsel'); if (e) e.onchange = () => { TSTU = e.value; renderTeacher(); }; }, 0);
  return h;
}
function tStudents() {
  const S = stuOfCls();
  return S.length ? `<table class="grid"><thead><tr><th>#</th><th>Student</th><th>First login</th><th>Last login</th><th>Code</th><th></th></tr></thead><tbody>${S.map((s, i) => `<tr><td>${i + 1}</td><td class="nm" data-stu="${s.sid}">${esc(s.name)}</td><td>${fmt(s.created)}</td><td>${fmt(s.last)}</td><td>${s.hasCode ? 'set' : '<b>not set</b>'}</td><td><button class="btn" data-reset="${s.sid}">Reset code</button></td></tr>`).join('')}</tbody></table><p class="empty">A student who forgot the code: press “Reset code”, then the student logs in with a new code.</p>` : '<p class="empty">No students yet.</p>';
}
const nameKey = (s) => String(s || '').toLowerCase().replace(/[^a-zа-яёәіңғүұқөһ]/g, '');
function trOf(s) {
  const nk = nameKey(s.name), nk2 = nameKey(s.name.split(' ').reverse().join(' ')), out = {};
  for (const k of Object.keys(TR_NAMES)) out[k] = (TTR && TTR[k] || []).filter((r) => { const n = nameKey(r.name); return (n === nk || n === nk2) && (!r.cls || nameKey(r.cls) === nameKey(s.cls)); });
  return out;
}
function tTrainers() {
  const S = stuOfCls(); const keys = Object.keys(TR_NAMES);
  let h = `<p class="empty">Results from the trainers site (sql-trainer), matched by name and class – including work done before the course. Best result per trainer: percent · mark (85% → 5, 70% → 4, 50% → 3).</p><div class="scroll"><table class="grid"><thead><tr><th>Student</th>${keys.map((k) => `<th>${TR_NAMES[k]}</th>`).join('')}</tr></thead><tbody>`;
  for (const s of S) {
    const nk = nameKey(s.name), nk2 = nameKey(s.name.split(' ').reverse().join(' '));
    h += `<tr><td class="nm" data-stu="${s.sid}">${esc(s.name)}</td>` + keys.map((k) => {
      const L = (TTR[k] || []).filter((r) => { const n = nameKey(r.name); return (n === nk || n === nk2) && (!r.cls || nameKey(r.cls) === nameKey(s.cls)); });
      if (!L.length) return '<td class="c0">–</td>';
      const b = trBest(L), best = b.percent;
      return `<td class="${best >= 100 ? 'c3' : best >= 50 ? 'c2' : 'c1'}" title="${L.length} record(s); last ${esc(fmtD(L.map((r) => r.updated).sort().pop()))}">${best}% · ${b.mark}</td>`;
    }).join('') + '</tr>';
  }
  const known = new Set(S.flatMap((s) => [nameKey(s.name), nameKey(s.name.split(' ').reverse().join(' '))]));
  const extra = new Set(); for (const k of keys) for (const r of TTR[k] || []) if (nameKey(r.cls) === nameKey(TCLS) && !known.has(nameKey(r.name))) extra.add(r.name);
  return h + '</tbody></table></div>' + (extra.size ? `<p class="empty">In the trainers but not in the course (different spelling?): ${[...extra].map(esc).join(', ')}</p>` : '');
}
async function exportCSV() {
  if (!TDATA) return; const S = stuOfCls();
  if (!TTR) { try { TTR = (await API.trainers(TPIN)).trainers; } catch (e) { TTR = null; } }
  const TK = Object.keys(TR_NAMES);
  const head = ['Student', 'Class', ...ITEMS.map((it) => (it.kind === 'test' ? 'Test ' + it.unit.code : it.data.title) + (it.kind === 'test' ? ' (score)' : ' (%)')), ...TK.flatMap((k) => ['Trainer ' + TR_NAMES[k] + ' (%)', 'Trainer ' + TR_NAMES[k] + ' (mark)']), 'Flags'];
  const rows = S.map((s) => { const R = recsOf(s.sid); const f = []; const T = trOf(s); return [s.name, s.cls, ...ITEMS.map((it) => { const r = R.find((x) => x.item === it.id); if (!r) return ''; f.push(...allFlags(r)); const st = statsFromRec(r, it); return it.kind === 'test' ? (r.locked ? st.score + '/' + st.max : 'started') : st.percent; }), ...TK.flatMap((k) => { const bb = trBest(T[k]); return bb ? [bb.percent, bb.mark] : ['', '']; }), f.join(' | ')]; });
  const csv = '﻿' + [head, ...rows].map((r) => r.map((x) => '"' + String(x).replace(/"/g, '""') + '"').join(';')).join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = `CS11_${TCLS}_${new Date().toISOString().slice(0, 10)}.csv`; a.click();
}

/* ---------- start ---------- */
if (USER) { loadLocal(); pullMine(); }
render();
