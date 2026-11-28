/**
 * The copyright year, read once and cached.
 * `new Date()` cannot run directly during prerender in Next 16's
 * cache-components mode, so it is read inside a `"use cache"` function.
 */
async function getYear(): Promise<number> {
  "use cache";
  return new Date().getFullYear();
}

export async function CurrentYear() {
  const year = await getYear();
  return <>{year}</>;
}
