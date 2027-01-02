import { expect, test } from '@playwright/test';
import { carry, drag, enter, locate, ready, release, saved, start, thing, uidOf, worldPos } from './helpers';

test('boots to the start screen with no errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto('./');
  await ready(page, 'start');
  await expect(page.locator('[data-id="play"]')).toBeVisible();
  await expect(page.locator('.save:visible')).toHaveCount(0);
  await page.click('[data-id="person"]');
  await expect(page.locator('.save:visible')).toHaveCount(3);
  await expect(page.locator('#loading')).toHaveCount(0);
  await expect(page.locator('[data-id="home"]')).toHaveCount(0);
  await page.goto('./?from=hub');
  await ready(page, 'start');
  await expect(page.locator('[data-id="home"]')).toBeVisible();
  expect(errors).toEqual([]);
});

test('offers Try again when pictures fail to load, and recovers', async ({ page, context }) => {
  let broken = true;
  await context.route('**/art/**/*.webp*', (route) => (broken ? route.abort() : route.continue()));
  await page.goto('./');
  const retry = page.locator('.busy.failed [data-id="retry"]');
  await expect(retry).toBeVisible();
  broken = false;
  await retry.click();
  await ready(page, 'start');
});

test('shows Try again and writes nothing when storage fails', async ({ page }) => {
  await page.addInitScript(() => {
    if (sessionStorage.getItem('works')) return;
    const open = indexedDB.open.bind(indexedDB);
    (window as any).__writes = 0;
    indexedDB.open = () => {
      throw new Error('no storage');
    };
    void open;
  });
  await page.goto('./');
  await expect(page.locator('.busy.failed [data-id="retry"]')).toBeVisible();
  await expect(page.locator('.save')).toHaveCount(0);
});

test('lands things, and two fingers carry two things at once', async ({ page }) => {
  await start(page);
  const towel = await uidOf(page, 'fx_towel');
  const table = await worldPos(page, await uidOf(page, 'fx_table'));
  await carry(page, towel, table.x + 120, table.y - 260);
  expect((await thing(page, towel)).at).toMatchObject({ k: 'on' });

  const ball = await uidOf(page, 'fx_ball');
  const hat = await uidOf(page, 'fx_hat');
  await locate(page, ball);
  const a = await locate(page, ball, false);
  const b = await locate(page, hat, false);
  const before = [(await thing(page, ball)).at, (await thing(page, hat)).at];
  await drag(page, [a, { x: a.x - 60, y: a.y - 250 }], [b, { x: b.x + 120, y: b.y - 250 }]);
  expect((await thing(page, ball)).at).not.toEqual(before[0]);
  expect((await thing(page, hat)).at).not.toEqual(before[1]);
});

test('feeds a doll and seats one', async ({ page }) => {
  await start(page);
  const fridge = await uidOf(page, 'fx_fridge');
  const at = await locate(page, fridge);
  await page.touchscreen.tap(at.x, at.y - 40);
  await expect.poll(async () => (await thing(page, fridge)).open).toBe(true);
  const apple = await uidOf(page, 'fx_apple');
  const marlo = await uidOf(page, 'Marlo');
  const home = (await thing(page, apple)).at;
  const m = await worldPos(page, marlo);
  await carry(page, apple, m.x, m.y - 270);
  expect((await thing(page, apple)).at).toEqual(home);
  const chair = await worldPos(page, await uidOf(page, 'fx_chair'));
  const wren = await uidOf(page, 'Wren');
  await carry(page, wren, chair.x, chair.y - 60);
  expect((await thing(page, wren)).at.k).toBe('seat');
});

test('carries in the basket between places, keeps it through a reload', async ({ page }) => {
  await start(page);
  const teapot = await uidOf(page, 'fx_teapot');
  const from = await locate(page, teapot);
  const slot = (await page.locator('.slot[data-slot="2"]').boundingBox())!;
  await drag(page, [from, { x: slot.x + slot.width / 2, y: slot.y + slot.height / 2 }]);
  expect((await thing(page, teapot)).at).toEqual({ k: 'basket', slot: 2 });
  await expect(page.locator('.slot[data-slot="2"] canvas')).toBeVisible();
  await page.click('[data-id="map"]');
  await ready(page, 'map');
  await page.click('.patch[data-scene="fx_nursery"]');
  await ready(page, 'play');
  await page.waitForTimeout(400);
  const s = (await page.locator('.slot[data-slot="2"]').boundingBox())!;
  await drag(page, [{ x: s.x + s.width / 2, y: s.y + s.height / 2 }, { x: 600, y: 700 }]);
  expect((await thing(page, teapot)).at.k).toMatch(/scene|on/);
  await saved(page);
  const where = await thing(page, teapot);
  await page.reload();
  await ready(page, 'start');
  await enter(page);
  expect(await thing(page, teapot)).toEqual(where);
  await expect(page.locator('.screen.play')).toBeVisible();
});

test('tap to pick up, tap to put down', async ({ page }) => {
  await start(page);
  const ball = await uidOf(page, 'fx_ball');
  await page.click('[data-id="hand"]');
  await expect(page.locator('[data-id="hand"]')).toHaveAttribute('aria-pressed', 'true');
  const at = await locate(page, ball);
  const before = await worldPos(page, ball);
  await page.touchscreen.tap(at.x, at.y);
  await page.waitForTimeout(200);
  await page.touchscreen.tap(at.x + 200, at.y);
  await expect.poll(async () => (await worldPos(page, ball)).x).toBeGreaterThan(before.x + 150);
  // Into the basket the same way.
  await page.waitForTimeout(400);
  const again = await locate(page, ball, false);
  await page.touchscreen.tap(again.x, again.y);
  await page.locator('.slot[data-slot="0"]').tap();
  await expect.poll(async () => (await thing(page, ball)).at.k).toBe('basket');
});

test('takes things from the item shelf', async ({ page }) => {
  await start(page);
  const count = () => page.evaluate(() => (window as any).__buttonbrook.game.all().length);
  const before = await count();
  await page.click('[data-id="drawer"]');
  const item = page.locator('.drawer .item').first();
  await expect(item).toBeVisible();
  const box = (await item.boundingBox())!;
  await drag(page, [{ x: box.x + box.width / 2, y: box.y + box.height / 2 }, { x: 700, y: 400 }]);
  await expect.poll(count).toBe(before + 1);
});

test('undoes, and holding the bird puts the place back after a yes', async ({ page }) => {
  await start(page);
  const ball = await uidOf(page, 'fx_ball');
  const home = await thing(page, ball);
  await carry(page, ball, 1000, 1120);
  expect((await worldPos(page, ball)).x).toBeGreaterThan(900);
  await page.click('[data-id="undo"]');
  await expect.poll(async () => (await thing(page, ball)).at).toEqual(home.at);
  await carry(page, ball, 1000, 1120);
  const bird = (await page.locator('[data-id="undo"]').boundingBox())!;
  const hold = async () => {
    await page.mouse.move(bird.x + bird.width / 2, bird.y + bird.height / 2);
    await page.mouse.down();
    await page.waitForTimeout(1300);
    await page.mouse.up();
  };
  await hold();
  await page.click('.ask [data-id="cross"]');
  expect((await worldPos(page, ball)).x).toBeGreaterThan(900);
  await hold();
  await page.click('.ask [data-id="check"]');
  await expect.poll(async () => (await thing(page, ball)).at).toEqual(home.at);
});

test('gets a pack, plays in it, puts it away and gets it again', async ({ page }) => {
  await start(page);
  await page.click('[data-id="map"]');
  await ready(page, 'map');
  await expect(page.locator('.patch')).toHaveCount(2);
  await page.click('[data-id="store"]');
  await ready(page, 'store');
  await page.click('.gift[data-pack="fx_party"]');
  await expect(page.locator('.card.pack .item').first()).toBeVisible();
  await expect(page.locator('.card.pack')).not.toContainText(/\$|price|coin/i);
  await page.click('[data-id="get"]');
  await page.click('.unwrap [data-id="go"]');
  await ready(page, 'play');
  const drum = await uidOf(page, 'fx_drum');
  await page.waitForTimeout(400);
  const d = await locate(page, drum);
  await page.touchscreen.tap(d.x, d.y);
  await expect.poll(() => page.evaluate(() => (window as any).__buttonbrook.audio.played.includes('drum'))).toBe(true);
  await page.click('[data-id="map"]');
  await ready(page, 'map');
  await expect(page.locator('.patch')).toHaveCount(3);
  await page.click('[data-id="store"]');
  await ready(page, 'store');
  await page.click('.gift.got');
  await page.click('[data-id="putaway"]');
  await ready(page, 'store');
  await page.click('.card.pack [data-id="cross"]');
  await page.click('[data-id="map"]');
  await ready(page, 'map');
  await expect(page.locator('.patch')).toHaveCount(2);
  await page.click('[data-id="store"]');
  await ready(page, 'store');
  await page.click('.gift[data-pack="fx_party"]');
  await page.click('[data-id="get"]');
  await page.click('.unwrap [data-id="go"]');
  await ready(page, 'play');
  expect(await thing(page, drum)).not.toBeNull();
});

test('makes a doll at the sewing table', async ({ page }) => {
  await start(page);
  await page.click('[data-id="map"]');
  await ready(page, 'map');
  await page.click('[data-id="sew"]');
  await ready(page, 'sew');
  await page.click('.tab[data-tab="hair"]');
  await page.locator('.choice').nth(2).click();
  await expect(page.locator('.choice').nth(2)).toHaveAttribute('aria-pressed', 'true');
  await page.click('.maker [data-id="plus"]');
  await page.click('.maker [data-id="done"]');
  await ready(page, 'map');
  const sewn = await page.evaluate(() => (window as any).__buttonbrook.game.all().filter((i: any) => i.born === 'sewn').map((i: any) => i.at.x));
  expect(sewn).toHaveLength(2);
  // New dolls are spread out, not piled on one another.
  expect(Math.abs(sewn[0] - sewn[1])).toBeGreaterThan(150);
});

test('opens the sewing table when a doll is dropped on it', async ({ page }) => {
  await start(page);
  const marlo = await uidOf(page, 'Marlo');
  const table = await worldPos(page, await uidOf(page, 'fx_sewing'));
  // Look halfway between, so both ends of the drag are on the screen.
  await locate(page, await uidOf(page, 'fx_chair'));
  const from = await locate(page, marlo, false);
  await drag(page, [from, await release(page, marlo, table.x, table.y - 120)]);
  await ready(page, 'sew');
});

test('a damaged copy falls back to the other; two damaged copies are never written over', async ({ page }) => {
  await start(page);
  const ball = await uidOf(page, 'fx_ball');
  await carry(page, ball, 1000, 1120);
  await saved(page);
  await carry(page, ball, 1100, 1120);
  await saved(page);
  await page.click('[data-id="map"]');
  await ready(page, 'map');
  const damage = (keys: string[]) =>
    page.evaluate(async (names) => {
      const db = await new Promise<IDBDatabase>((r) => (indexedDB.open('buttonbrook').onsuccess = (e: any) => r(e.target.result)));
      const tx = db.transaction('saves', 'readwrite');
      for (const k of names) tx.objectStore('saves').put({ seq: 99, sum: '0', text: 'torn' }, k);
      await new Promise((r) => (tx.oncomplete = r));
    }, keys);
  await damage(['slot1-a']);
  await page.reload();
  await ready(page, 'start');
  await expect(page.locator('.save[data-slot="1"]')).toHaveClass(/ok/);
  await damage(['slot1-a', 'slot1-b']);
  await page.reload();
  await ready(page, 'start');
  await expect(page.locator('.save[data-slot="1"]')).toHaveClass(/broken/);
  // Play shows the save places rather than opening a damaged one.
  await page.click('[data-id="play"]');
  await page.click('.save[data-slot="1"]');
  await page.waitForTimeout(1500);
  const kept = await page.evaluate(async () => {
    const db = await new Promise<IDBDatabase>((r) => (indexedDB.open('buttonbrook').onsuccess = (e: any) => r(e.target.result)));
    return new Promise<any>((r) => (db.transaction('saves').objectStore('saves').get('slot1-b').onsuccess = (e: any) => r(e.target.result)));
  });
  expect(kept.text).toBe('torn');
  await expect(page.locator('.screen.start')).toBeVisible();
});

test('works with no connection after one visit', async ({ page, context }) => {
  await start(page);
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined));
  // A second visit is controlled from the start; then everything the player has is fetched.
  await saved(page);
  await page.reload();
  await ready(page, 'start');
  await enter(page);
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.offline), { timeout: 30_000 }).toBe('ready');
  await context.setOffline(true);
  await page.reload();
  await ready(page, 'start');
  await enter(page);
  await page.click('[data-id="map"]');
  await ready(page, 'map');
  await page.click('.patch[data-scene="fx_nursery"]');
  await ready(page, 'play');
  const names = await page.evaluate(() => caches.keys());
  expect(names.every((n) => n.startsWith('buttonbrook'))).toBe(true);
});

test('keeps playing through rotation', async ({ page }) => {
  await start(page);
  const before = await page.evaluate(() => (window as any).__buttonbrook.game.all().length);
  await page.setViewportSize({ width: 1024, height: 1366 });
  await page.waitForTimeout(600);
  await page.setViewportSize({ width: 844, height: 390 });
  await page.waitForTimeout(600);
  const state = await page.evaluate(() => (window as any).__buttonbrook.phaser.scene.getScene('play').state);
  expect(state.ready).toBe(true);
  // A 100-unit thing is still at least a 44 pixel touch.
  expect(state.zoom * 100).toBeGreaterThanOrEqual(44);
  expect(await page.evaluate(() => (window as any).__buttonbrook.game.all().length)).toBe(before);
  const canvas = (await page.locator('#game canvas').boundingBox())!;
  expect(canvas.width).toBeCloseTo(844, 0);
});

test('fits a phone held upright', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await start(page);
  for (const el of await page.locator('.screen.play .btn:visible, .screen.play .slot').all()) {
    const b = (await el.boundingBox())!;
    expect(b.width).toBeGreaterThanOrEqual(44);
    expect(b.x).toBeGreaterThanOrEqual(0);
    expect(b.x + b.width).toBeLessThanOrEqual(391);
    expect(b.y + b.height).toBeLessThanOrEqual(845);
  }
  await expect(page.locator('.screen.play button:not([aria-label])')).toHaveCount(0);
});

test('survives a lost picture', async ({ page }) => {
  await start(page);
  await page.evaluate(async () => {
    const gl = (window as any).__buttonbrook.phaser.renderer.gl;
    const ext = gl.getExtension('WEBGL_lose_context');
    ext.loseContext();
    await new Promise((r) => setTimeout(r, 300));
    ext.restoreContext();
  });
  await ready(page, 'play');
  await page.waitForTimeout(800);
  const towel = await uidOf(page, 'fx_towel');
  expect(await locate(page, towel)).toBeTruthy();
});

test('remembers mute', async ({ page }) => {
  await page.goto('./');
  await ready(page, 'start');
  await page.click('[data-id="sound"]');
  await page.click('[data-id="music"]');
  await page.click('[data-id="sounds"]');
  await page.click('.sounds [data-id="cross"]');
  await page.reload();
  await ready(page, 'start');
  await expect(page.locator('[data-id="sound"]')).toHaveAttribute('aria-pressed', 'false');
});

test('lets pictures go when leaving a place, and ?perf shows the numbers', async ({ page }) => {
  await page.goto('./?perf');
  await ready(page, 'start');
  await enter(page);
  await page.waitForTimeout(900);
  await expect(page.locator('.perf')).toContainText('textures');
  const bytes = () => page.evaluate(() => (window as any).__buttonbrook.art.textureBytes());
  const inPlay = await bytes();
  await page.click('[data-id="map"]');
  await ready(page, 'map');
  await page.waitForTimeout(400);
  expect(await bytes()).toBeLessThan(inPlay);
  expect(inPlay).toBeLessThan(128 * 1024 * 1024);
});

test('the item shelf draws only what is in view, even with 3,000 things', async ({ page }) => {
  await start(page);
  await page.evaluate(() => {
    const content = (window as any).__buttonbrook.art.content;
    for (let i = 0; i < 3000; i++) content.items[`many_${i}`] = { id: `many_${i}`, name: `Many ${i}`, set: 'fx_home', size: [90, 90], tags: ['toy'], parts: {}, states: ['base'] };
  });
  await page.click('[data-id="drawer"]');
  await expect(page.locator('.drawer .item').first()).toBeVisible();
  expect(await page.locator('.drawer .item').count()).toBeLessThan(80);
  await page.locator('.drawer .vgrid').evaluate((el) => (el.scrollLeft = 100_000));
  await expect.poll(async () => Number(await page.locator('.drawer .item').last().getAttribute('data-i'))).toBeGreaterThan(1000);
  expect(await page.locator('.drawer .item').count()).toBeLessThan(80);
});

test('play asks which town only when there is more than one', async ({ page }) => {
  await start(page, 2);
  await saved(page);
  await page.reload();
  await ready(page, 'start');
  await page.click('[data-id="play"]');
  await ready(page, 'map');
  await page.click('[data-id="back"]');
  await ready(page, 'start');
  await page.click('[data-id="person"]');
  await page.click('.save[data-slot="1"]');
  await ready(page, 'map');
  await page.waitForTimeout(1500);
  await page.reload();
  await ready(page, 'start');
  await page.click('[data-id="play"]');
  await expect(page.locator('.save:visible')).toHaveCount(3);
});

test('the scene fills the screen and the basket sits at the bottom', async ({ page }) => {
  for (const [width, height] of [[1366, 1024], [1024, 768], [844, 390], [390, 844]] as const) {
    await page.setViewportSize({ width, height });
    await start(page);
    for (const selector of ['#game canvas', '.screen.play']) {
      const box = (await page.locator(selector).first().boundingBox())!;
      expect(Math.round(box.y), selector).toBe(0);
      expect(box.width, selector).toBeGreaterThanOrEqual(width - 1);
      expect(box.height, selector).toBeGreaterThanOrEqual(height - 1);
    }
    const slot = (await page.locator('.slot[data-slot="0"]').boundingBox())!;
    expect(slot.y).toBeGreaterThan(height * 0.7);
    // The room itself, not bare felt, covers most of the height.
    const [top, bottom] = await page.evaluate(() => {
      const s = (window as any).__buttonbrook.phaser.scene.getScene('play');
      return [s.toScreen(0, 0).y, s.toScreen(0, 1200).y];
    });
    expect(Math.min(bottom, height) - Math.max(top, 0)).toBeGreaterThan(height * 0.6);
  }
});

test('every place opens with a doll in view, and keeps the view you left', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 });
  await start(page);
  const show = async (scene: string): Promise<void> => {
    await page.evaluate((s) => (window as any).__buttonbrook.show('play', { scene: s }), scene);
    await ready(page, 'play');
  };
  // Where the dolls are on the screen, and where the view is.
  const look = (): Promise<{ dolls: number[]; left: number }> =>
    page.evaluate(() => {
      const app = (window as any).__buttonbrook;
      const s = app.phaser.scene.getScene('play');
      const g = app.game;
      return { dolls: g.inScene(g.world.scene).filter((i: any) => i.look).map((i: any) => s.screenOf(i.uid).x), left: s.toScreen(0, 0).x };
    });
  const places: string[] = await page.evaluate(() => (window as any).__buttonbrook.game.places().map((p: any) => p.id));
  for (const id of places) {
    await show(id);
    const { dolls } = await look();
    if (dolls.length) expect(dolls.some((x) => x > 0 && x < 1024), id).toBe(true);
  }
  await show(places[0]!);
  // Drag the bare wall sideways, leave, and come back.
  await drag(page, [{ x: 800, y: 120 }, { x: 300, y: 120 }]);
  await page.waitForTimeout(1500);
  const before = (await look()).left;
  await page.click('[data-id="map"]');
  await ready(page, 'map');
  await show(places[0]!);
  expect(Math.abs((await look()).left - before)).toBeLessThan(3);
});

test('unwrapping shows things flying out and the new places to tap', async ({ page }) => {
  for (const motion of ['no-preference', 'reduce'] as const) {
    await page.emulateMedia({ reducedMotion: motion });
    await start(page, motion === 'reduce' ? 3 : 1);
    await page.click('[data-id="map"]');
    await ready(page, 'map');
    await page.click('[data-id="store"]');
    await ready(page, 'store');
    await page.click('.gift[data-pack="fx_party"]');
    await page.click('[data-id="get"]');
    await expect(page.locator('.unwrap .flyer').first()).toBeVisible();
    expect(await page.locator('.unwrap .flyer').count()).toBeLessThanOrEqual(10);
    const places = page.locator('.unwrap .place');
    const scene = (await places.first().getAttribute('data-scene'))!;
    // Once it has finished popping up, it is a big thing to tap.
    await expect.poll(async () => (await places.first().boundingBox())!.width).toBeGreaterThanOrEqual(88);
    await places.first().click();
    await ready(page, 'play');
    expect(await page.evaluate(() => (window as any).__buttonbrook.game.world.scene)).toBe(scene);
  }
});
