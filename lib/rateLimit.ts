const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS = 5;

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

const ipStore = new Map<string, RateLimitEntry>();

/** In-memory fixed-window rate limiter keyed by client IP. */
export function ratelimit(ip: string): { success: boolean } {
  const now = Date.now();

  if (ipStore.size > 1000) {
    for (const [key, entry] of ipStore) {
      if (entry.resetAt <= now) {
        ipStore.delete(key);
      }
    }
  }

  const existing = ipStore.get(ip);
  if (!existing || existing.resetAt <= now) {
    ipStore.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return { success: true };
  }

  if (existing.count >= MAX_REQUESTS) {
    return { success: false };
  }

  existing.count += 1;
  return { success: true };
}
