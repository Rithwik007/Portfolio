/**
 * Small in-memory sliding-window rate limiter.
 *
 * On Vercel each warm function instance keeps its own window, so this is a
 * best-effort guard, not a global quota. It stops casual abuse and runaway
 * loops. Combined with the strict input limits and token caps in the routes,
 * it keeps the worst case cheap. For a hard global limit, swap this for
 * Upstash Redis / Vercel KV with the same interface.
 */
type Bucket = number[];

const stores = new Map<string, Map<string, Bucket>>();

export function rateLimit(
  name: string,
  key: string,
  { limit, windowMs }: { limit: number; windowMs: number },
): { ok: boolean; retryAfter: number } {
  let store = stores.get(name);
  if (!store) {
    store = new Map();
    stores.set(name, store);
  }

  const now = Date.now();
  const hits = (store.get(key) ?? []).filter((t) => now - t < windowMs);

  if (hits.length >= limit) {
    store.set(key, hits);
    const retryAfter = Math.ceil((windowMs - (now - hits[0]!)) / 1000);
    return { ok: false, retryAfter };
  }

  hits.push(now);
  store.set(key, hits);

  // Opportunistic cleanup so the map can't grow without bound.
  if (store.size > 5000) {
    for (const [k, v] of store) {
      if (v.every((t) => now - t >= windowMs)) store.delete(k);
    }
  }
  return { ok: true, retryAfter: 0 };
}
