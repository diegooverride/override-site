import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { buildEmailHtml, buildEmailText, getLogoAttachment } from "./emailTemplate";
import { validateContactPayload } from "../../../lib/contactValidation";
import { checkRateLimit, getClientKey } from "../../../lib/rateLimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CONTACT_RATE_LIMIT = 5;
const CONTACT_RATE_WINDOW_MS = 60_000;

function getTransport() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    throw new Error("SMTP_HOST/USER/PASS environment variables are required.");
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: process.env.SMTP_SECURE === "true" || port === 465,
    auth: { user, pass },
  });
}

export async function POST(req) {
  try {
    const clientKey = getClientKey(req);
    const rate = checkRateLimit(`contact:${clientKey}`, {
      limit: CONTACT_RATE_LIMIT,
      windowMs: CONTACT_RATE_WINDOW_MS,
    });
    if (!rate.allowed) {
      const retryAfterSec = Math.max(1, Math.ceil(rate.retryAfterMs / 1000));
      return NextResponse.json(
        { ok: false, error: "Muitas tentativas. Tente novamente em instantes." },
        {
          status: 429,
          headers: { "Retry-After": String(retryAfterSec) },
        }
      );
    }

    const body = await req.json();
    const { accent, textColor } = body || {};

    const host = process.env.SMTP_HOST;
    const port = process.env.SMTP_PORT;
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    if (!host || !port || !user || !pass) {
      console.error("contact/api missing SMTP env", {
        host: !!host,
        port: !!port,
        user: !!user,
        pass: !!pass,
      });
      return NextResponse.json(
        { ok: false, error: "SMTP configuration is missing on the server." },
        { status: 500 }
      );
    }

    const validated = validateContactPayload(body || {});
    if (!validated.ok) {
      return NextResponse.json({ ok: false, error: validated.error }, { status: 400 });
    }

    const { name, email, message } = validated;
    const transport = getTransport();

    const subject = "Novo contato pelo site";
    const text = buildEmailText({ name, email, message });
    const html = buildEmailHtml({ name, email, message, accent, textColor });

    await transport.sendMail({
      from: process.env.MAIL_FROM || process.env.SMTP_USER,
      to: process.env.MAIL_TO || "contato@override.dev.br",
      bcc: process.env.MAIL_BCC || undefined,
      replyTo: email,
      subject,
      text,
      html,
      attachments: [getLogoAttachment()],
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("contact/api error:", error);
    return NextResponse.json({ ok: false, error: "Falha ao enviar mensagem." }, { status: 500 });
  }
}
