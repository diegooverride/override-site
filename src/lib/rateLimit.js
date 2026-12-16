/**
 * Simple in-memory sliding-window rate limiter.
 *
 * Limitations (document for operators):
 * - State is per process / isolate. On serverless or multi-instance deploys,
 *   each instance has its own map, so effective limits are higher than configured.
 * - Resets on cold start / process restart.
 * - Suitable as a light abuse brake, not as a hard security control.
 */

const buckets = new Map();

/**
 * @param {string} key
 * @param {{ limit?: number, windowMs?: number, now?: number }} [options]
 * @returns {{ allowed: boolean, remaining: number, retryAfterMs: number }}
 */
export function checkRateLimit(key, options = {}) {
  const limit = options.limit ?? 5;
  const windowMs = options.windowMs ?? 60_000;
  const now = options.now ?? Date.now();

  let timestamps = buckets.get(key);
  if (!timestamps) {
    timestamps = [];
    buckets.set(key, timestamps);
  }

  const cutoff = now - windowMs;
  while (timestamps.length > 0 && timestamps[0] <= cutoff) {
    timestamps.shift();
  }

  if (timestamps.length >= limit) {
    const retryAfterMs = Math.max(0, timestamps[0] + windowMs - now);
    return { allowed: false, remaining: 0, retryAfterMs };
  }

  timestamps.push(now);
  return {
    allowed: true,
    remaining: Math.max(0, limit - timestamps.length),
    retryAfterMs: 0,
  };
}

/** Test helper — clears all buckets. */
export function resetRateLimitStore() {
  buckets.clear();
}

/**
 * Best-effort client key from request headers.
 * @param {Request} req
 * @returns {string}
 */
export function getClientKey(req) {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0].trim();
    if (first) return first;
  }
  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "unknown";
}
