// A pool of render workers with a cache keyed on the SVG itself.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { Worker } from 'node:worker_threads';
import { writeAtomic, readJson } from './fsx.mjs';

const VERSION = 'r1';
export const hash = (...parts) => { const h = createHash('sha1'); for (const p of parts) h.update(p); return h.digest('hex'); };

export function createRenderer(cacheDir) {
  const size = Math.max(2, Math.min(8, os.availableParallelism() - 1));
  const idle = [], queue = [], all = [], pending = new Map(), inflight = new Map();
  let next = 0;
  const stats = { rendered: 0, cached: 0 };

  const pump = () => {
    while (queue.length && (idle.length || all.length < size)) {
      let w = idle.pop();
      if (!w) {
        const made = new Worker(new URL('./worker.mjs', import.meta.url));
        all.push(made);
        made.on('message', m => {
          const job = pending.get(m.id);
          pending.delete(m.id);
          idle.push(made);
          m.error ? job.reject(new Error(m.error)) : job.resolve(m);
          pump();
        });
        made.on('error', e => { for (const job of pending.values()) job.reject(e); });
        w = made;
      }
      const job = queue.shift();
      pending.set(job.id, job);
      w.postMessage({ id: job.id, ...job.msg });
    }
  };

  return {
    stats,
    /** Returns {key, png (Buffer), meta:{x,y,w,h,empty,clipped,opaque}} */
    render(svg, scale, trim) {
      const key = hash(VERSION, String(scale), String(trim), svg);
      if (inflight.has(key)) return inflight.get(key);
      const png = path.join(cacheDir, key + '.png'), meta = path.join(cacheDir, key + '.json');
      const known = readJson(meta);
      let job;
      if (known && fs.existsSync(png)) {
        stats.cached++;
        job = Promise.resolve({ key, png: fs.readFileSync(png), meta: known });
      } else {
        job = new Promise((resolve, reject) => {
          queue.push({ id: ++next, msg: { svg, scale, trim }, resolve, reject });
          pump();
        }).then(m => {
          stats.rendered++;
          const buf = Buffer.from(m.png);
          writeAtomic(png, buf);
          writeAtomic(meta, JSON.stringify(m.meta));
          return { key, png: buf, meta: m.meta };
        });
      }
      inflight.set(key, job);
      return job;
    },
    close: () => Promise.all(all.map(w => w.terminate())),
  };
}
