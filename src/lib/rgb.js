function clampChannel(n) {
  if (!Number.isFinite(n)) return null;
  if (n < 0 || n > 255) return null;
  return n;
}

/** Strict RGB whitelist for safe inline CSS. Rejects commas and CSS breakout. */
export function normalizeRgb(value = "", fallback = "139 92 246") {
  const trimmed = String(value).trim();

  const spaceMatch = /^(\d{1,3})\s+(\d{1,3})\s+(\d{1,3})$/.exec(trimmed);
  if (spaceMatch) {
    const r = clampChannel(Number(spaceMatch[1]));
    const g = clampChannel(Number(spaceMatch[2]));
    const b = clampChannel(Number(spaceMatch[3]));
    if (r !== null && g !== null && b !== null) return `${r} ${g} ${b}`;
    return fallback;
  }

  const hexMatch = /^#?([0-9a-fA-F]{6})$/.exec(trimmed);
  if (hexMatch) {
    const hex = hexMatch[1];
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return `${r} ${g} ${b}`;
  }

  return fallback;
}
