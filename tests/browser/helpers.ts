import { expect, type CDPSession, type Page } from '@playwright/test';

export const ready = async (page: Page, screen: string): Promise<void> => {
  await page.waitForSelector(`.screen[data-screen="${screen}"][data-ready]`);
  await page.waitForTimeout(150);
};

async function goTo(page: Page): Promise<void> {
  await ready(page, 'map');
  await page.click('.patch[data-scene="fx_room"]');
  await ready(page, 'play');
}

/** Press play and walk into the first room. */
export async function enter(page: Page): Promise<void> {
  await page.click('[data-id="play"]');
  await goTo(page);
}

export async function start(page: Page, slot = 1): Promise<void> {
  await page.goto('./');
  await ready(page, 'start');
  if (slot === 1) await enter(page);
  else {
    await page.click('[data-id="person"]');
    await page.click(`.save[data-slot="${slot}"]`);
    await goTo(page);
  }
  await page.waitForTimeout(500);
}

/** The uid of the first thing of an item (or the doll of a name). */
export const uidOf = (page: Page, what: string): Promise<number> =>
  page.evaluate((w) => {
    const g = (window as any).__buttonbrook.game;
    return g.all().find((i: any) => i.def === w || i.look?.name === w).uid;
  }, what);

export const thing = (page: Page, uid: number): Promise<any> => page.evaluate((u) => structuredClone((window as any).__buttonbrook.game.get(u)) ?? null, uid);

/** The screen point of a thing's middle, scrolled into view. */
export async function locate(page: Page, uid: number, look = true): Promise<{ x: number; y: number }> {
  return page.evaluate(
    ([u, l]) => {
      const s = (window as any).__buttonbrook.phaser.scene.getScene('play');
      if (l) s.lookAt(u);
      return s.screenOf(u);
    },
    [uid, look] as const,
  );
}

/** Where the finger must be let go for the thing's bottom to arrive at a world point. */
export async function release(page: Page, uid: number, x: number, y: number): Promise<{ x: number; y: number }> {
  return page.evaluate(
    ([u, wx, wy]) => {
      const app = (window as any).__buttonbrook;
      const s = app.phaser.scene.getScene('play');
      const p = app.game.pos(app.game.get(u));
      const h = app.game.size(app.game.get(u))[1];
      // The finger takes hold in the middle; the thing rides 20 units above where it was.
      const offset = p.y - (p.y - h / 2) - 20;
      return s.toScreen(wx, wy - offset);
    },
    [uid, x, y] as const,
  );
}

export const worldPos = (page: Page, uid: number): Promise<{ x: number; y: number }> => page.evaluate((u) => (window as any).__buttonbrook.game.pos((window as any).__buttonbrook.game.get(u)), uid);

const touch = (cdp: CDPSession, type: 'touchStart' | 'touchMove' | 'touchEnd', points: { x: number; y: number; id: number }[]) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points });

/** Drag with one or several fingers at once. */
export async function drag(page: Page, ...paths: [{ x: number; y: number }, { x: number; y: number }][]): Promise<void> {
  const cdp = await page.context().newCDPSession(page);
  await touch(cdp, 'touchStart', paths.map(([a], id) => ({ ...a, id })));
  for (let i = 1; i <= 8; i++) {
    await touch(cdp, 'touchMove', paths.map(([a, b], id) => ({ x: a.x + ((b.x - a.x) * i) / 8, y: a.y + ((b.y - a.y) * i) / 8, id })));
    await page.waitForTimeout(30);
  }
  await page.waitForTimeout(150);
  await touch(cdp, 'touchEnd', []);
  await page.waitForTimeout(350);
  await cdp.detach();
}

/** Drag a thing so that it comes to a world point. */
export async function carry(page: Page, uid: number, x: number, y: number): Promise<void> {
  const from = await locate(page, uid);
  await drag(page, [from, await release(page, uid, x, y)]);
}

export async function saved(page: Page): Promise<void> {
  await expect.poll(() => page.evaluate(() => {
    const app = (window as any).__buttonbrook;
    return document.documentElement.dataset.saved === String(app.game.revision);
  })).toBe(true);
}
