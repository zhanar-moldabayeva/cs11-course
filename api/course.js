// /api/course?action=…
// Student (no PIN):
//   POST login   {name, cls, code}          -> {sid, token, name, cls}; first login registers the 4-digit code
//   POST save    {token, rec}               -> save one progress record (one topic or one unit test)
//   GET  mine    &token=…                   -> the student's records (progress on any device + teacher feedback)
// Teacher (X-Teacher-Pin header, checked against env TEACHER_PIN):
//   GET  all                                -> {students, records}
//   POST grade   {id, part, mark, max, comment}  -> teacher mark for a written part of a record
//   POST unlock  {id}                       -> reopen a submitted unit test / homework
//   POST delete  {id}                       -> delete one progress record
//   POST resetcode {sid}                    -> forget a student's code (they set a new one at next login)
//   GET  trainers                           -> results of the sql-trainer trainers (same database)
//   GET  mytrainers&token=…                 -> the logged-in student's own trainer results (matched by name and class)
import crypto from 'node:crypto';
import * as store from '../lib/store.js';

const CLASSES = ['11C', '11H'];
const K_STU = 'course:students';
const K_REC = 'course:progress';
const TRAINERS = ['ddl', 'dml', 'dfd', 'norm', 'valid', 'db', 'agg', 'flow'];
const MARKS = [[85, 5], [70, 4], [50, 3], [0, 2]]; // same thresholds as the trainers
const nameKey = (x) => String(x || '').toLowerCase().replace(/[^a-zа-яёәіңғүұқөһ]/g, '');
function trainerSummary(r) {
  const tasks = Array.isArray(r.tasks) ? r.tasks : [];
  const total = r.total ?? tasks.length ?? null;
  const done = r.done ?? tasks.filter((t) => t.done || t.status === 'done').length;
  let percent = r.percent ?? (r.max ? Math.round((100 * r.score) / r.max) : total ? Math.round((100 * done) / total) : 0);
  percent = Math.max(0, Math.min(100, Number(percent) || 0));
  const mark = Number.isFinite(r.mark) ? r.mark : MARKS.find(([t]) => percent >= t)[1];
  return { name: r.name, cls: r.cls, variant: r.variantTitle || r.scenarioTitle || r.variant || r.scenario || r.task || '', percent, mark, done, total,
    score: r.score ?? null, max: r.max ?? null, finished: r.finished ?? null, updated: r.updated || r.savedAt || '' };
}
async function trainerResultsOf(name, cls) {
  const a = nameKey(name), b = nameKey(String(name).split(' ').reverse().join(' ')), c = nameKey(cls);
  const out = {};
  for (const t of TRAINERS) {
    try {
      out[t] = (await store.trainerResults(t)).filter((r) => { const n = nameKey(r.name); return (n === a || n === b) && (!r.cls || nameKey(r.cls) === c); })
        .map(trainerSummary).sort((x, y) => String(y.updated).localeCompare(String(x.updated)));
    } catch { out[t] = []; }
  }
  return out;
}
const MAX_REC = 96 * 1024;

const sha = (s) => crypto.createHash('sha256').update(String(s)).digest('hex');
const secret = () => process.env.COURSE_SECRET || ('cs11:' + (process.env.TEACHER_PIN || 'dev'));
const sign = (sid) => sid + '.' + crypto.createHmac('sha256', secret()).update(sid).digest('hex').slice(0, 32);
function verify(token) {
  if (typeof token !== 'string') return null;
  const i = token.lastIndexOf('.'); if (i < 1) return null;
  const sid = token.slice(0, i);
  const a = Buffer.from(sign(sid)), b = Buffer.from(token);
  return a.length === b.length && crypto.timingSafeEqual(a, b) ? sid : null;
}
function pinOk(req) {
  const expected = process.env.TEACHER_PIN; if (!expected) return false;
  const a = crypto.createHash('sha256').update(String(req.headers['x-teacher-pin'] || '')).digest();
  const b = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}
const normName = (s) => String(s || '').trim().replace(/\s+/g, ' ').slice(0, 80);
const sidOf = (name, cls) => cls + '-' + sha(name.toLowerCase() + '|' + cls).slice(0, 12);
const now = () => new Date().toISOString();

export default async function handler(req, res) {
  try {
    if (!store.storageReady()) return res.status(500).json({ error: 'Storage is not configured: connect Upstash Redis in Vercel.' });
    const action = String((req.query && req.query.action) || '');
    const body = req.body && typeof req.body === 'object' ? req.body : {};

    // ---------- student ----------
    if (action === 'login' && req.method === 'POST') {
      const name = normName(body.name), cls = String(body.cls || ''), code = String(body.code || '');
      if (name.split(' ').length < 2) return res.status(400).json({ error: 'Write your first name and surname.' });
      if (!CLASSES.includes(cls)) return res.status(400).json({ error: 'Choose your class.' });
      if (!/^\d{4}$/.test(code)) return res.status(400).json({ error: 'The code must be 4 digits.' });
      const sid = sidOf(name, cls);
      const st = await store.hget(K_STU, sid);
      if (st && st.codeHash) {
        if (st.codeHash !== sha(sid + ':' + code)) return res.status(401).json({ error: 'Wrong code for this name. Ask your teacher to reset it.' });
        await store.hset(K_STU, { [sid]: { ...st, last: now() } });
      } else {
        await store.hset(K_STU, { [sid]: { sid, name, cls, codeHash: sha(sid + ':' + code), created: (st && st.created) || now(), last: now() } });
      }
      return res.status(200).json({ sid, token: sign(sid), name, cls });
    }
    if (action === 'save' && req.method === 'POST') {
      const sid = verify(body.token); if (!sid) return res.status(401).json({ error: 'Log in again.' });
      const rec = body.rec;
      if (!rec || typeof rec !== 'object' || typeof rec.item !== 'string' || !/^[a-z0-9_-]{1,40}$/i.test(rec.item)) return res.status(400).json({ error: 'Bad record' });
      if (JSON.stringify(rec).length > MAX_REC) return res.status(413).json({ error: 'Record too large' });
      const st = await store.hget(K_STU, sid); if (!st) return res.status(401).json({ error: 'Log in again.' });
      const id = sid + '__' + rec.item;
      const old = await store.hget(K_REC, id);
      // a submitted unit test is final; submitted written parts cannot be changed (unless the teacher unlocks)
      if (old && old.locked && !old.unlocked) return res.status(409).json({ error: 'Already submitted.', rec: old });
      const merged = { ...rec, id, sid, name: st.name, cls: st.cls, teacher: (old && old.teacher) || {}, savedAt: now() };
      if (old && old.written) {
        merged.written = { ...(rec.written || {}) };
        for (const [k, w] of Object.entries(old.written)) if (w && w.submitted && !(old.unlocked)) merged.written[k] = w;
      }
      if (rec.locked) merged.unlocked = false; else if (old && old.unlocked) merged.unlocked = true;
      await store.hset(K_REC, { [id]: merged });
      return res.status(200).json({ ok: true, rec: merged });
    }
    if (action === 'mine' && req.method === 'GET') {
      const sid = verify(req.query.token); if (!sid) return res.status(401).json({ error: 'Log in again.' });
      const all = await store.hgetall(K_REC);
      return res.status(200).json({ records: Object.values(all).filter((r) => r.sid === sid) });
    }

    if (action === 'mytrainers' && req.method === 'GET') {
      const sid = verify(req.query.token); if (!sid) return res.status(401).json({ error: 'Log in again.' });
      const st = await store.hget(K_STU, sid); if (!st) return res.status(401).json({ error: 'Log in again.' });
      return res.status(200).json({ trainers: await trainerResultsOf(st.name, st.cls) });
    }

    // ---------- teacher ----------
    if (!pinOk(req)) return res.status(401).json({ error: 'Wrong PIN' });
    if (action === 'all' && req.method === 'GET') {
      const [stu, rec] = await Promise.all([store.hgetall(K_STU), store.hgetall(K_REC)]);
      const students = Object.values(stu).map(({ codeHash, ...s }) => ({ ...s, hasCode: Boolean(codeHash) }));
      return res.status(200).json({ students, records: Object.values(rec) });
    }
    if (action === 'grade' && req.method === 'POST') {
      const r = await store.hget(K_REC, String(body.id)); if (!r) return res.status(404).json({ error: 'Not found' });
      r.teacher = r.teacher || {};
      r.teacher[String(body.part || 'hw').slice(0, 30)] = { mark: Number(body.mark) || 0, max: Number(body.max) || 0, comment: String(body.comment || '').slice(0, 2000), at: now() };
      await store.hset(K_REC, { [r.id]: r });
      return res.status(200).json({ ok: true, rec: r });
    }
    if (action === 'unlock' && req.method === 'POST') {
      const r = await store.hget(K_REC, String(body.id)); if (!r) return res.status(404).json({ error: 'Not found' });
      r.unlocked = true; r.locked = false;
      if (r.written) for (const w of Object.values(r.written)) if (w) w.submitted = false;
      await store.hset(K_REC, { [r.id]: r });
      return res.status(200).json({ ok: true });
    }
    if (action === 'delete' && req.method === 'POST') { await store.hdel(K_REC, [String(body.id)]); return res.status(200).json({ ok: true }); }
    if (action === 'resetcode' && req.method === 'POST') {
      const st = await store.hget(K_STU, String(body.sid)); if (!st) return res.status(404).json({ error: 'Not found' });
      delete st.codeHash; await store.hset(K_STU, { [st.sid]: st });
      return res.status(200).json({ ok: true });
    }
    if (action === 'trainers' && req.method === 'GET') {
      const out = {};
      for (const t of TRAINERS) {
        try {
          out[t] = (await store.trainerResults(t)).map(trainerSummary);
        } catch { out[t] = []; }
      }
      return res.status(200).json({ trainers: out });
    }
    return res.status(400).json({ error: 'Unknown action' });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Server error' });
  }
}
