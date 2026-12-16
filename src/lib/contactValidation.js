export const NAME_MAX = 120;
export const EMAIL_MAX = 254;
export const MESSAGE_MAX = 5000;

/** Basic email shape; rejects whitespace and header-injection newlines. */
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validate and normalize contact form fields.
 * @param {{ name?: unknown, email?: unknown, message?: unknown }} payload
 * @returns {{ ok: true, name: string, email: string, message: string } | { ok: false, error: string }}
 */
export function validateContactPayload({ name, email, message } = {}) {
  const safeName = typeof name === "string" ? name.trim() : "";
  const safeEmail = typeof email === "string" ? email.trim() : "";
  const safeMessage = typeof message === "string" ? message.trim() : "";

  if (!safeName || !safeEmail || !safeMessage) {
    return { ok: false, error: "Campos obrigatorios ausentes." };
  }
  if (
    safeName.length > NAME_MAX ||
    safeEmail.length > EMAIL_MAX ||
    safeMessage.length > MESSAGE_MAX
  ) {
    return { ok: false, error: "Campos excedem o tamanho permitido." };
  }
  if (!EMAIL_RE.test(safeEmail) || /[\r\n]/.test(safeEmail)) {
    return { ok: false, error: "Email invalido." };
  }

  return { ok: true, name: safeName, email: safeEmail, message: safeMessage };
}
