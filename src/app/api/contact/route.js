import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { buildEmailHtml, buildEmailText } from "./emailTemplate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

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
    const { name, email, message, accent, textColor } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ ok: false, error: "Campos obrigatórios ausentes." }, { status: 400 });
    }

    const transport = getTransport();

    const subject = "Novo contato pelo site";
    const text = buildEmailText({ name, email, message });
    const html = buildEmailHtml({ name, email, message, accent, textColor });

    await transport.sendMail({
      from: process.env.MAIL_FROM || process.env.SMTP_USER,
      to: process.env.MAIL_TO || "contato@override.dev.br",
      bcc: process.env.MAIL_BCC || "diego.override@gmail.com",
      replyTo: email,
      subject,
      text,
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("contact/api error:", error);
    return NextResponse.json({ ok: false, error: "Falha ao enviar mensagem." }, { status: 500 });
  }
}
