import { NextResponse } from "next/server";
import { buildEmailHtml, buildEmailText } from "../emailTemplate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const name = searchParams.get("name") || "Visitante";
  const email = searchParams.get("email") || "contato@exemplo.com";
  const message = searchParams.get("message") || "Olá, quero saber mais sobre os serviços da Override.";
  const accent = searchParams.get("accent") || undefined;
  const textColor = searchParams.get("text") || undefined;
  const format = (searchParams.get("format") || "html").toLowerCase();

  if (format === "text") {
    return new Response(buildEmailText({ name, email, message }), {
      status: 200,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const html = buildEmailHtml({ name, email, message, accent, textColor });
  return new Response(html, {
    status: 200,
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
