export function createRateLimiter(limit: number, windowMs: number, maxKeys = 2000) {
  const hits = new Map<string, number[]>();

  return {
    allow(key: string, now: number) {
      if (!hits.has(key) && hits.size >= maxKeys) {
        const oldest = hits.keys().next().value;
        if (oldest !== undefined) {
          hits.delete(oldest);
        }
      }

      const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
      if (recent.length >= limit) {
        hits.set(key, recent);
        return false;
      }
      recent.push(now);
      hits.set(key, recent);
      return true;
    },
  };
}

/** Ten accepted inquiries per hour for one address. Invalid attempts are not counted. */
export const inquiryRateLimit = createRateLimiter(10, 60 * 60 * 1000);

/** Every same-origin submission attempt, including invalid ones. */
export const submissionAttemptLimit = createRateLimiter(30, 60 * 60 * 1000);
