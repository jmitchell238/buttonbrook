// Atomic file writes, so several agents can run the art tools at once.
import fs from 'node:fs';
import path from 'node:path';

const sleep = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
const retry = fn => {
  for (let i = 0; ; i++) {
    try { return fn(); } catch (e) {
      if (i > 40 || !['EPERM', 'EACCES', 'EBUSY'].includes(e.code)) throw e;
      sleep(25 + Math.random() * 50);
    }
  }
};
export function writeAtomic(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.${Math.random().toString(36).slice(2, 8)}.tmp`;
  fs.writeFileSync(tmp, data);
  retry(() => fs.renameSync(tmp, file));
}
export const readJson = file => { try { return JSON.parse(retry(() => fs.readFileSync(file, 'utf8'))); } catch { return null; } };
export const remove = file => retry(() => fs.rmSync(file, { force: true }));
export const listFiles = dir => fs.existsSync(dir) ? fs.readdirSync(dir).sort() : [];

/** Run fn while holding a folder lock. A lock older than a minute is taken to be abandoned. */
export function withLock(dir, fn) {
  fs.mkdirSync(path.dirname(dir), { recursive: true });
  for (;;) {
    try { fs.mkdirSync(dir); break; } catch (e) {
      if (!['EEXIST', 'EPERM'].includes(e.code)) throw e;
      try { if (Date.now() - fs.statSync(dir).mtimeMs > 60000) fs.rmdirSync(dir); } catch { /* someone else removed it */ }
      sleep(50);
    }
  }
  try { return fn(); } finally { retry(() => fs.rmdirSync(dir)); }
}
