/**
 * Three save places, each kept as two copies written in turn, so a half-written one never costs the game.
 * A place that could not be read is never written over.
 */
import { checksum } from '../sim/save';

export const SLOTS = [1, 2, 3] as const;
export type Slot = (typeof SLOTS)[number];

export interface KV {
  get(key: string): Promise<unknown>;
  set(key: string, value: unknown): Promise<void>;
  delete(key: string): Promise<void>;
}

interface Copy {
  seq: number;
  sum: string;
  text: string;
}

export type Loaded = { status: 'empty' } | { status: 'ok'; text: string } | { status: 'broken' };

const valid = (c: unknown): c is Copy => !!c && typeof (c as Copy).text === 'string' && typeof (c as Copy).seq === 'number' && checksum((c as Copy).text) === (c as Copy).sum;

export class SaveStore {
  private writable = new Set<Slot>();
  private queue: Promise<unknown> = Promise.resolve();

  constructor(private kv: KV) {}

  /** Throws when storage cannot be read. */
  async load(slot: Slot): Promise<Loaded> {
    this.writable.delete(slot);
    const [a, b] = await Promise.all([this.kv.get(`slot${slot}-a`), this.kv.get(`slot${slot}-b`)]);
    const good = [a, b].filter(valid).sort((x, y) => y.seq - x.seq);
    if (good.length) {
      this.writable.add(slot);
      return { status: 'ok', text: good[0]!.text };
    }
    if (a === undefined && b === undefined) {
      this.writable.add(slot);
      return { status: 'empty' };
    }
    return { status: 'broken' };
  }

  save(slot: Slot, text: string): Promise<void> {
    const run = async (): Promise<void> => {
      if (!this.writable.has(slot)) throw new Error('this save place was not read; it is not written over');
      const keys = [`slot${slot}-a`, `slot${slot}-b`];
      const copies = await Promise.all(keys.map((k) => this.kv.get(k)));
      const seq = copies.map((c) => (valid(c) ? c.seq : 0));
      // Write over the older, or the damaged, copy.
      const i = seq[0]! <= seq[1]! ? 0 : 1;
      await this.kv.set(keys[i]!, { seq: Math.max(...seq) + 1, sum: checksum(text), text } satisfies Copy);
    };
    const next = this.queue.then(run, run);
    this.queue = next.catch(() => undefined);
    return next;
  }

  /** Start a place afresh. Only on a grown-up's say-so. */
  async erase(slot: Slot): Promise<void> {
    await this.queue;
    await Promise.all([this.kv.delete(`slot${slot}-a`), this.kv.delete(`slot${slot}-b`)]);
    this.writable.add(slot);
  }
}

export function idbStore(name = 'buttonbrook'): KV {
  let db: Promise<IDBDatabase> | null = null;
  const open = (): Promise<IDBDatabase> => {
    db ??= new Promise<IDBDatabase>((resolve, reject) => {
      const req = indexedDB.open(name, 1);
      req.onupgradeneeded = () => req.result.createObjectStore('saves');
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
      req.onblocked = () => reject(new Error('storage is busy'));
      setTimeout(() => reject(new Error('storage did not answer')), 8000);
    }).catch((err) => {
      db = null;
      throw err;
    });
    return db;
  };
  const run = async <T>(mode: IDBTransactionMode, op: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> => {
    const d = await open();
    return new Promise<T>((resolve, reject) => {
      const tx = d.transaction('saves', mode);
      const req = op(tx.objectStore('saves'));
      tx.oncomplete = () => resolve(req.result);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  };
  return {
    get: (k) => run('readonly', (s) => s.get(k)),
    set: async (k, v) => void (await run('readwrite', (s) => s.put(v, k))),
    delete: async (k) => void (await run('readwrite', (s) => s.delete(k))),
  };
}
