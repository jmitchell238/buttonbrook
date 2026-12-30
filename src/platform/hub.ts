/** A way back to the Arcade Hub, shown only to players who came from it. */
export const HUB_URL = 'https://jmitchell238.github.io/arcade-hub/';
const FLAG = 'buttonbrook:from-hub';

export function cameFromHub(referrer: string, search: string, stored: string | null): boolean {
  return stored === '1' || new URLSearchParams(search).get('from') === 'hub' || referrer.includes('/arcade-hub');
}

export function detectHub(): boolean {
  let stored: string | null = null;
  try {
    stored = sessionStorage.getItem(FLAG);
  } catch {
    // no storage: rely on the address
  }
  const yes = cameFromHub(document.referrer, location.search, stored);
  try {
    if (yes) sessionStorage.setItem(FLAG, '1');
  } catch {
    // not remembered
  }
  return yes;
}

export function goHub(): void {
  location.assign(HUB_URL);
}
