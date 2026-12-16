const { checkRateLimit, resetRateLimitStore, getClientKey } = require("../rateLimit");

describe("checkRateLimit", () => {
  beforeEach(() => {
    resetRateLimitStore();
  });

  test("allows requests under the limit within the window", () => {
    const key = "ip:1.2.3.4";
    const now = 1_000_000;
    expect(checkRateLimit(key, { limit: 3, windowMs: 60_000, now }).allowed).toBe(true);
    expect(checkRateLimit(key, { limit: 3, windowMs: 60_000, now: now + 1 }).allowed).toBe(true);
    expect(checkRateLimit(key, { limit: 3, windowMs: 60_000, now: now + 2 }).allowed).toBe(true);
  });

  test("blocks when the limit is exceeded and reports retryAfterMs", () => {
    const key = "ip:9.9.9.9";
    const now = 2_000_000;
    for (let i = 0; i < 5; i += 1) {
      checkRateLimit(key, { limit: 5, windowMs: 60_000, now: now + i });
    }
    const blocked = checkRateLimit(key, { limit: 5, windowMs: 60_000, now: now + 10 });
    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);
    expect(blocked.retryAfterMs).toBeGreaterThan(0);
  });

  test("allows again after the window slides past old hits", () => {
    const key = "ip:slide";
    const windowMs = 1_000;
    checkRateLimit(key, { limit: 1, windowMs, now: 100 });
    expect(checkRateLimit(key, { limit: 1, windowMs, now: 500 }).allowed).toBe(false);
    expect(checkRateLimit(key, { limit: 1, windowMs, now: 100 + windowMs + 1 }).allowed).toBe(true);
  });
});

describe("getClientKey", () => {
  test("prefers the first x-forwarded-for hop", () => {
    const req = {
      headers: {
        get(name) {
          if (name === "x-forwarded-for") return "1.1.1.1, 2.2.2.2";
          return null;
        },
      },
    };
    expect(getClientKey(req)).toBe("1.1.1.1");
  });

  test("falls back to x-real-ip then unknown", () => {
    expect(
      getClientKey({
        headers: {
          get(name) {
            if (name === "x-real-ip") return " 8.8.8.8 ";
            return null;
          },
        },
      })
    ).toBe("8.8.8.8");

    expect(
      getClientKey({
        headers: {
          get() {
            return null;
          },
        },
      })
    ).toBe("unknown");
  });
});
