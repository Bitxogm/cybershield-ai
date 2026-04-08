interface TokenBucket {
  tokens: number;
  lastRefill: number;
}

const buckets = new Map<string, TokenBucket>();

const MAX_REQUESTS = Number(process.env.RATE_LIMIT_MAX) || 20;
const WINDOW_MS = Number(process.env.RATE_LIMIT_WINDOW_MS) || 60000;
const REFILL_RATE = MAX_REQUESTS / WINDOW_MS;

export function checkRateLimit(ip: string) {
  const now = Date.now();
  let bucket = buckets.get(ip);

  if (!bucket) {
    bucket = { tokens: MAX_REQUESTS, lastRefill: now };
    buckets.set(ip, bucket);
  }

  const elapsed = now - bucket.lastRefill;
  const refill = elapsed * REFILL_RATE;
  
  bucket.tokens = Math.min(MAX_REQUESTS, bucket.tokens + refill);
  bucket.lastRefill = now;

  if (bucket.tokens >= 1) {
    bucket.tokens -= 1;
    return {
      allowed: true,
      remaining: Math.floor(bucket.tokens),
      retryAfter: 0,
    };
  }

  const waitTime = Math.ceil((1 - bucket.tokens) / REFILL_RATE);
  return {
    allowed: false,
    remaining: 0,
    retryAfter: Math.ceil(waitTime / 1000),
  };
}
