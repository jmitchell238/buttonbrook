/// <reference types="vite/client" />
declare const __APP_VERSION__: string;
/** Short fingerprints of the files under public/art, keyed by their path under it. */
declare const __ART_HASHES__: Record<string, string>;
/** src/generated/index.json: what content exists. */
declare module '#index' {
  const index: unknown;
  export default index;
}
