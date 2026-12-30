/** Fetching art and content. Every address carries the file's fingerprint, so only changed files are fetched again. */
import { retry } from './retry';

export const artUrl = (file: string): string => {
  const hash = __ART_HASHES__[file];
  return `${import.meta.env.BASE_URL}art/${file}${hash ? `?h=${hash}` : ''}`;
};

async function get(file: string): Promise<Response> {
  const res = await fetch(artUrl(file));
  if (!res.ok) throw new Error(`${file}: HTTP ${res.status}`);
  return res;
}

export const fetchJson = <T = any>(file: string): Promise<T> => retry(async () => (await get(file)).json() as Promise<T>);

export const fetchImage = (file: string): Promise<HTMLImageElement> =>
  retry(async () => {
    const url = URL.createObjectURL(await (await get(file)).blob());
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      return img;
    } finally {
      URL.revokeObjectURL(url);
    }
  });

/** Ask for a file so that it is kept for offline play; the answer is not needed. */
export const keep = (file: string): Promise<void> => retry(async () => void (await (await get(file)).arrayBuffer()));
