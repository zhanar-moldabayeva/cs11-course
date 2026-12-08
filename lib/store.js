// Storage for the course.
// On Vercel: Upstash Redis via its REST API (env KV_REST_API_URL / KV_REST_API_TOKEN,
// or UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN — both are set by the Vercel integration).
// Connect the SAME Upstash database as the sql-trainer project, and the teacher panel
// can also show the trainers' results (keys results:ddl, results:dml, …).
// Locally without those vars: a JSON file in ./.data (ignored by git).
import { promises as fs } from 'node:fs';
import path from 'node:path';

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const useRedis = Boolean(URL_ && TOKEN);

async function redis(cmd) {
  const r = await fetch(URL_, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmd),
  });
  const data = await r.json();
  if (!r.ok || data.error) throw new Error('Redis error: ' + (data.error || r.status));
  return data.result;
}

const FILE = path.join(process.cwd(), '.data', 'course.json');
async function readFile() { try { return JSON.parse(await fs.readFile(FILE, 'utf8')); } catch { return {}; } }
async function writeFile(db) { await fs.mkdir(path.dirname(FILE), { recursive: true }); await fs.writeFile(FILE, JSON.stringify(db)); }
let fileLock = Promise.resolve(); // local file: one read-modify-write at a time
const locked = (fn) => (fileLock = fileLock.then(fn, fn));

export function storageReady() { return useRedis || !process.env.VERCEL; }

// hash helpers: key -> { field: JSON }
export async function hgetall(key) {
  if (useRedis) {
    const flat = (await redis(['HGETALL', key])) || [];
    const out = {};
    for (let i = 0; i < flat.length; i += 2) { try { out[flat[i]] = JSON.parse(flat[i + 1]); } catch {} }
    return out;
  }
  const db = await readFile();
  return { ...(db[key] || {}) };
}
export async function hget(key, field) {
  if (useRedis) { const v = await redis(['HGET', key, field]); return v ? JSON.parse(v) : null; }
  const db = await readFile(); return (db[key] && db[key][field]) || null;
}
export async function hmget(key, fields) {
  if (!fields.length) return [];
  if (useRedis) { const vs = await redis(['HMGET', key, ...fields]); return vs.map(v => (v ? JSON.parse(v) : null)); }
  const db = await readFile(); return fields.map(f => (db[key] && db[key][f]) || null);
}
export async function hset(key, obj) {
  const ents = Object.entries(obj); if (!ents.length) return;
  if (useRedis) { const a = ['HSET', key]; for (const [f, v] of ents) a.push(f, JSON.stringify(v)); await redis(a); return; }
  await locked(async () => { const db = await readFile(); db[key] = db[key] || {}; for (const [f, v] of ents) db[key][f] = v; await writeFile(db); });
}
export async function hdel(key, fields) {
  if (!fields.length) return;
  if (useRedis) { await redis(['HDEL', key, ...fields]); return; }
  await locked(async () => { const db = await readFile(); if (db[key]) for (const f of fields) delete db[key][f]; await writeFile(db); });
}
// trainer results live in the sql-trainer hashes results:<trainer> (values are records)
export async function trainerResults(trainer) {
  const h = await hgetall(`results:${trainer}`);
  return Object.values(h);
}
