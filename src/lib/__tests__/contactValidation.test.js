const {
  validateContactPayload,
  NAME_MAX,
  EMAIL_MAX,
  MESSAGE_MAX,
} = require("../contactValidation");
const { normalizeRgb } = require("../rgb");

describe("validateContactPayload", () => {
  const valid = {
    name: "Diego",
    email: "diego@example.com",
    message: "Olá, gostaria de conversar.",
  };

  test("accepts a well-formed payload and trims fields", () => {
    const result = validateContactPayload({
      name: "  Diego  ",
      email: "  diego@example.com ",
      message: "  hello  ",
    });
    expect(result).toEqual({
      ok: true,
      name: "Diego",
      email: "diego@example.com",
      message: "hello",
    });
  });

  test("rejects missing required fields", () => {
    expect(validateContactPayload({ ...valid, name: "" }).ok).toBe(false);
    expect(validateContactPayload({ ...valid, email: "   " }).ok).toBe(false);
    expect(validateContactPayload({ ...valid, message: null }).ok).toBe(false);
    expect(validateContactPayload({}).error).toMatch(/obrigatorios/i);
  });

  test("rejects invalid email formats", () => {
    expect(validateContactPayload({ ...valid, email: "not-an-email" }).ok).toBe(false);
    expect(validateContactPayload({ ...valid, email: "a@b" }).ok).toBe(false);
    expect(validateContactPayload({ ...valid, email: "@missing.local" }).ok).toBe(false);
    expect(validateContactPayload({ ...valid, email: "spaces emma@x.com" }).ok).toBe(false);
    expect(validateContactPayload({ ...valid, email: "bad@x" }).error).toMatch(/Email invalido/i);
  });

  test("rejects emails with CR/LF (header injection)", () => {
    expect(validateContactPayload({ ...valid, email: "evil@x.com\nBcc: victim@x.com" }).ok).toBe(
      false
    );
    expect(validateContactPayload({ ...valid, email: "evil@x.com\r\nBcc: victim@x.com" }).ok).toBe(
      false
    );
  });

  test("rejects fields that exceed length caps", () => {
    expect(validateContactPayload({ ...valid, name: "x".repeat(NAME_MAX + 1) }).ok).toBe(false);
    expect(
      validateContactPayload({
        ...valid,
        email: `${"a".repeat(EMAIL_MAX)}@x.com`,
      }).ok
    ).toBe(false);
    expect(validateContactPayload({ ...valid, message: "m".repeat(MESSAGE_MAX + 1) }).ok).toBe(
      false
    );
    expect(
      validateContactPayload({ ...valid, message: "m".repeat(MESSAGE_MAX + 1) }).error
    ).toMatch(/tamanho/i);
  });

  test("accepts fields at the max allowed length", () => {
    const emailLocal = "a".repeat(EMAIL_MAX - "@x.co".length);
    const result = validateContactPayload({
      name: "n".repeat(NAME_MAX),
      email: `${emailLocal}@x.co`,
      message: "m".repeat(MESSAGE_MAX),
    });
    expect(result.ok).toBe(true);
  });
});

describe("normalizeRgb", () => {
  test("accepts space-separated RGB channels in range", () => {
    expect(normalizeRgb("139 92 246")).toBe("139 92 246");
    expect(normalizeRgb("  0 0 0  ")).toBe("0 0 0");
    expect(normalizeRgb("255 255 255")).toBe("255 255 255");
  });

  test("accepts hex colors with or without #", () => {
    expect(normalizeRgb("#8b5cf6")).toBe("139 92 246");
    expect(normalizeRgb("0f1016")).toBe("15 16 22");
  });

  test("rejects out-of-range channels and falls back", () => {
    expect(normalizeRgb("256 0 0", "1 2 3")).toBe("1 2 3");
    expect(normalizeRgb("-1 0 0", "1 2 3")).toBe("1 2 3");
  });

  test("rejects comma-separated / CSS breakout attempts", () => {
    const fallback = "139 92 246";
    expect(normalizeRgb("139, 92, 246", fallback)).toBe(fallback);
    expect(normalizeRgb("0 0 0); background:url(x", fallback)).toBe(fallback);
    expect(normalizeRgb("red", fallback)).toBe(fallback);
    expect(normalizeRgb("", fallback)).toBe(fallback);
  });
});
