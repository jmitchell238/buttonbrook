// MaxRects packing into bins no larger than 2048 x 2048.
export function packRects(rects, max = 2048, pad = 2) {
  const order = [...rects].sort((a, b) => Math.max(b.w, b.h) - Math.max(a.w, a.h) || b.w * b.h - a.w * a.h || (a.key < b.key ? -1 : 1));
  const bins = [];
  const place = (bin, r) => {
    const w = r.w + pad, h = r.h + pad;
    let best = null;
    for (const f of bin.free) {
      if (f.w < w || f.h < h) continue;
      // prefer positions high up, so the finished sheet can be cut short
      if (!best || f.y + h < best.bottom || (f.y + h === best.bottom && f.x < best.x)) best = { x: f.x, y: f.y, bottom: f.y + h };
    }
    if (!best) return false;
    const used = { x: best.x, y: best.y, w, h }, free = [];
    for (const f of bin.free) {
      if (used.x >= f.x + f.w || used.x + used.w <= f.x || used.y >= f.y + f.h || used.y + used.h <= f.y) { free.push(f); continue; }
      if (used.x > f.x) free.push({ x: f.x, y: f.y, w: used.x - f.x, h: f.h });
      if (used.x + used.w < f.x + f.w) free.push({ x: used.x + used.w, y: f.y, w: f.x + f.w - used.x - used.w, h: f.h });
      if (used.y > f.y) free.push({ x: f.x, y: f.y, w: f.w, h: used.y - f.y });
      if (used.y + used.h < f.y + f.h) free.push({ x: f.x, y: used.y + used.h, w: f.w, h: f.y + f.h - used.y - used.h });
    }
    bin.free = free.filter((a, i) => !free.some((b, j) => i !== j && a.x >= b.x && a.y >= b.y && a.x + a.w <= b.x + b.w && a.y + a.h <= b.y + b.h &&
      (j < i || a.w !== b.w || a.h !== b.h || a.x !== b.x || a.y !== b.y)));
    bin.placed.push({ key: r.key, x: best.x + pad, y: best.y + pad, w: r.w, h: r.h });
    bin.w = Math.max(bin.w, best.x + pad + r.w + pad);
    bin.h = Math.max(bin.h, best.y + pad + r.h + pad);
    return true;
  };
  for (const r of order) {
    if (r.w + 2 * pad > max || r.h + 2 * pad > max) throw new Error(`picture ${r.name} is ${r.w}x${r.h} pixels, too big for a ${max} sheet`);
    if (!bins.some(b => place(b, r))) {
      const bin = { free: [{ x: 0, y: 0, w: max - pad, h: max - pad }], placed: [], w: 0, h: 0 };
      bins.push(bin);
      place(bin, r);
    }
  }
  return bins;
}
