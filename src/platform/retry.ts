/** A phone on a patchy signal drops the odd file; ask again before giving up. */
export async function retry<T>(load: () => Promise<T>, tries = 3, waitMs = 500): Promise<T> {
  for (let i = 1; ; i++) {
    try {
      return await load();
    } catch (err) {
      if (i >= tries) throw err;
      await new Promise((done) => setTimeout(done, waitMs * i));
    }
  }
}
