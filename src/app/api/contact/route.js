import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { buildEmailHtml, buildEmailText, getLogoAttachment } from "./emailTemplate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NAME_MAX = 120;
const EMAIL_MAX = 254;
const MESSAGE_MAX = 5000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

function validateContactPayload({ name, email, message }) {
  const safeName = typeof name === "string" ? name.trim() : "";
  const safeEmail = typeof email === "string" ? email.trim() : "";
  const safeMessage = typeof message === "string" ? message.trim() : "";

  if (!safeName || !safeEmail || !safeMessage) {
    return { ok: false, error: "Campos obrigatorios ausentes." };
  }
  if (safeName.length > NAME_MAX || safeEmail.length > EMAIL_MAX || safeMessage.length > MESSAGE_MAX) {
    return { ok: false, error: "Campos excedem o tamanho permitido." };
  }
  if (!EMAIL_RE.test(safeEmail) || /[\r\n]/.test(safeEmail)) {
    return { ok: false, error: "Email invalido." };
  }

  return { ok: true, name: safeName, email: safeEmail, message: safeMessage };
}

export async function POST(req) {
  try {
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
    return NextResponse.json(
      { ok: false, error: "Falha ao enviar mensagem." },
      { status: 500 }
    );
  }
}
