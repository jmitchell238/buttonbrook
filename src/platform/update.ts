/** A new version is switched on only as the game is opened, never while it is being played or is in the background. */
import { registerSW } from 'virtual:pwa-register';

export function startUpdates(canApply: () => boolean): void {
  const opened = Date.now();
  const apply = registerSW({
    immediate: true,
    onNeedRefresh() {
      // Found later than this: it stays waiting, and is switched on the next time the game is opened.
      if (Date.now() - opened < 6000 && document.visibilityState === 'visible' && canApply()) void apply(true);
    },
    onRegisteredSW(_url, reg) {
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') void reg?.update().catch(() => undefined);
      });
    },
  });
}
