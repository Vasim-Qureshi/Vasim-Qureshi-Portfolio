/**
 * Minimal in-memory rate limiter, keyed by IP + route.
 *
 * This resets whenever the server process restarts and is per-instance
 * only (not shared across serverless lambdas). It's a best-effort guard
 * against spam/bot submissions, not a hard security boundary. For strict
 * multi-instance rate limiting, swap this for Upstash Redis or similar.
 */

interface Bucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();

export function isRateLimited(
  key: string,
  limit = 5,
  windowMs = 10 * 60 * 1000
): boolean {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }

  if (bucket.count >= limit) {
    return true;
  }

  bucket.count += 1;
  return false;
}

export function getClientIp(headers: Headers): string {
  const forwardedFor = headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  return headers.get("x-real-ip") || "unknown";
}
