// Logo em base64 (SVG). Usamos cid para inline seguro em clientes de email.
const emailLogoBase64 =
  "PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhLS0gQ3JlYXRlZCB3aXRoIElua3NjYXBlIChodHRwOi8vd3d3Lmlua3NjYXBlLm9yZy8pIC0tPgoKPHN2ZwogICB3aWR0aD0iMjMwbW0iCiAgIGhlaWdodD0iNTJtbSIKICAgdmlld0JveD0iMCAwIDIzMCA1MiIKICAgdmVyc2lvbj0iMS4xIgogICBpZD0ic3ZnMSIKICAgaW5rc2NhcGU6dmVyc2lvbj0iMS40LjIgKGY0MzI3ZjQsIDIwMjUtMDUtMTMpIgogICBzb2RpcG9kaTpkb2NuYW1lPSJsb2dvLnN2ZyIKICAgeG1sbnM6aW5rc2NhcGU9Imh0dHA6Ly93d3cuaW5rc2NhcGUub3JnL25hbWVzcGFjZXMvaW5rc2NhcGUiCiAgIHhtbG5zOnNvZGlwb2RpPSJodHRwOi8vc29kaXBvZGkuc291cmNlZm9yZ2UubmV0L0RURC9zb2RpcG9kaS0wLmR0ZCIKICAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogICB4bWxuczpzdmc9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8c29kaXBvZGk6bmFtZWR2aWV3CiAgICAgaWQ9Im5hbWVkdmlldzEiCiAgICAgcGFnZWNvbG9yPSIjZmZmZmZmIgogICAgIGJvcmRlcmNvbG9yPSIjMDAwMDAwIgogICAgIGJvcmRlcm9wYWNpdHk9IjAuMjUiCiAgICAgaW5rc2NhcGU6c2hvd3BhZ2VzaGFkb3c9IjIiCiAgICAgaW5rc2NhcGU6cGFnZW9wYWNpdHk9IjAuMCIKICAgICBpbmtzY2FwZTpwYWdlY2hlY2tlcmJvYXJkPSIwIgogICAgIGlua3NjYXBlOmRlc2tjb2xvcj0iI2QxZDFkMSIKICAgICBpbmtzY2FwZTpkb2N1bWVudC11bml0cz0ibW0iCiAgICAgaW5rc2NhcGU6em9vbT0iMC4zOSIKICAgICBpbmtzY2FwZTpjeD0iMzk3LjQzNTkiCiAgICAgaW5rc2NhcGU6Y3k9IjMzNy4xNzk0OSIKICAgICBpbmtzY2FwZTp3aW5kb3ctd2lkdGg9IjE5MjAiCiAgICAgaW5rc2NhcGU6d2luZG93LWhlaWdodD0iMTAxMSIKICAgICBpbmtzY2FwZTp3aW5kb3cteD0iLTgiCiAgICAgaW5rc2NhcGU6d2luZG93LXk9Ii04IgogICAgIGlua3NjYXBlOndpbmRvdy1tYXhpbWl6ZWQ9IjEiCiAgICAgaW5rc2NhcGU6Y3VycmVudC1sYXllcj0ibGF5ZXIxIgogICAgIHNob3dndWlkZXM9InRydWUiIC8+CiAgPGRlZnMKICAgICBpZD0iZGVmczEiIC8+CiAgPGcKICAgICBpbmtzY2FwZTpsYWJlbD0iQ2FtYWRhIDEiCiAgICAgaW5rc2NhcGU6Z3JvdXBtb2RlPSJsYXllciIKICAgICBpZD0ibGF5ZXIxIj4KICAgIDx0ZXh0CiAgICAgICB4bWw6c3BhY2U9InByZXNlcnZlIgogICAgICAgc3R5bGU9ImZvbnQtc2l6ZTozMi4zNjY5cHg7dGV4dC1hbGlnbjpzdGFydDt3cml0aW5nLW1vZGU6bHItdGI7ZGlyZWN0aW9uOmx0cjt0ZXh0LWFuY2hvcjpzdGFydDtmaWxsOiMwMDAwMDA7c3Ryb2tlLXdpZHRoOjMuNTM5MzYiCiAgICAgICB4PSI1OS4wMDAzNTEiCiAgICAgICB5PSIyNi40MzYyNDUiCiAgICAgICBpZD0idGV4dDYzLTEiCiAgICAgICB0cmFuc2Zvcm09InNjYWxlKDAuODM4MTg5ODEsMS4xOTMwNDcyKSI+PHRzcGFuCiAgICAgICAgIHNvZGlwb2RpOnJvbGU9ImxpbmUiCiAgICAgICAgIGlkPSJ0c3BhbjYzLTMiCiAgICAgICAgIHg9IjU5LjAwMDM1MSIKICAgICAgICAgeT0iMjYuNDM2MjQ1IgogICAgICAgICBzdHlsZT0iZm9udC1zdHlsZTpub3JtYWw7Zm9udC12YXJpYW50Om5vcm1hbDtmb250LXdlaWdodDpub3JtYWw7Zm9udC1zdHJldGNoOm5vcm1hbDtmb250LXNpemU6MzIuMzY2OXB4O2ZvbnQtZmFtaWx5OidTcGFjZSBBZ2UnOy1pbmtzY2FwZS1mb250LXNwZWNpZmljYXRpb246J1NwYWNlIEFnZSc7c3Ryb2tlLXdpZHRoOjMuNTM5MzYiPk9WRVJSSURFPC90c3Bhbj48L3RleHQ+CiAgICA8ZwogICAgICAgaWQ9ImcyLTgiCiAgICAgICB0cmFuc2Zvcm09Im1hdHJpeCgwLjIyOTgzODQ3LDAsMCwwLjIyOTgzODQ3LC0xOS45Njg3MzksLTkwLjgxOTQwNikiPgogICAgICA8Y2lyY2xlCiAgICAgICAgIHN0eWxlPSJmaWxsOiM0MDg5ZTM7ZmlsbC1vcGFjaXR5OjE7c3Ryb2tlLXdpZHRoOjEuMTIzMDgiCiAgICAgICAgIGlkPSJwYXRoMi03IgogICAgICAgICBjeD0iMTQ1Ljg1Nzk5IgogICAgICAgICBjeT0iNDM0LjYxNTM5IgogICAgICAgICByPSIyMS41OTc2MzMiIC8+CiAgICAgIDxjaXJjbGUKICAgICAgICAgc3R5bGU9ImZpbGw6IzQwODllMztmaWxsLW9wYWNpdHk6MTtzdHJva2Utd2lkdGg6MS4xMjMwOCIKICAgICAgICAgaWQ9InBhdGgyLTgtNCIKICAgICAgICAgY3g9IjExNy40MjYwNCIKICAgICAgICAgY3k9IjQ5Ni40Njc0NCIKICAgICAgICAgcj0iMjEuNTk3NjMzIiAvPgogICAgICA8Y2lyY2xlCiAgICAgICAgIHN0eWxlPSJmaWxsOiM0MDg5ZTM7ZmlsbC1vcGFjaXR5OjE7c3Ryb2tlLXdpZHRoOjEuNDMwNzciCiAgICAgICAgIGlkPSJwYXRoMi04LTEtMjciCiAgICAgICAgIGN4PSIxOTkuMjM2NjkiCiAgICAgICAgIGN5PSI1ODcuNTIwNjkiCiAgICAgICAgIHI9IjI3LjUxNDc5MyIgLz4KICAgICAgPGNpcmNsZQogICAgICAgICBzdHlsZT0iZmlsbDojNDA4OWUzO2ZpbGwtb3BhY2l0eToxO3N0cm9rZS13aWR0aDoxLjMwNzY5IgogICAgICAgICBpZD0icGF0aDItOC0xLTItNyIKICAgICAgICAgY3g9IjI3My41NjIxIgogICAgICAgICBjeT0iNDI1LjgzNDI5IgogICAgICAgICByPSIyNS4xNDc5MyIgLz4KICAgICAgPGNpcmNsZQogICAgICAgICBzdHlsZT0iZmlsbDojNDA4OWUzO2ZpbGwtb3BhY2l0eToxO3N0cm9rZS13aWR0aDoxLjc1Mzg0IgogICAgICAgICBpZD0icGF0aDItOC0xLTItMi05IgogICAgICAgICBjeD0iMjAxLjM3ODY5IgogICAgICAgICBjeT0iNDkxLjAxNzczIgogICAgICAgICByPSIzMy43Mjc4MSIgLz4KICAgICAgPHJlY3QKICAgICAgICAgc3R5bGU9ImZpbGw6IzQwODllMztmaWxsLW9wYWNpdHk6MTtzdHJva2Utd2lkdGg6MS4xNjcxOCIKICAgICAgICAgaWQ9InJlY3QyLTMiCiAgICAgICAgIHdpZHRoPSIxMC42NTA4ODciCiAgICAgICAgIGhlaWdodD0iNTUuNjIxMzA0IgogICAgICAgICB4PSIxOTguODE2NTciCiAgICAgICAgIHk9IjUxNC4yMDExNyIgLz4KICAgICAgPHJlY3QKICAgICAgICAgc3R5bGU9ImZpbGw6IzQwODllMztmaWxsLW9wYWNpdHk6MTtzdHJva2Utd2lkdGg6MS4xNjcxOCIKICAgICAgICAgaWQ9InJlY3QyLTEtMSIKICAgICAgICAgd2lkdGg9IjEwLjY1MDg4NyIKICAgICAgICAgaGVpZ2h0PSI1NS42MjEzMDQiCiAgICAgICAgIHg9IjQ5NC4wNDM0OSIKICAgICAgICAgeT0iOTkuNTM2NDg0IgogICAgICAgICB0cmFuc2Zvcm09InJvdGF0ZSg0Ny45MTMzNzcpIiAvPgogICAgICA8cmVjdAogICAgICAgICBzdHlsZT0iZmlsbDojNDA4OWUzO2ZpbGwtb3BhY2l0eToxO3N0cm9rZS13aWR0aDoxLjE2NzE4IgogICAgICAgICBpZD0icmVjdDItMS05LTkiCiAgICAgICAgIHdpZHRoPSIxMC42NTA4ODciCiAgICAgICAgIGhlaWdodD0iNTUuNjIxMzA0IgogICAgICAgICB4PSIxNzUuNTMyNTMiCiAgICAgICAgIHk9Ii00ODAuOTc5ODkiCiAgICAgICAgIHRyYW5zZm9ybT0icm90YXRlKDEzNy45MDE3KSIgLz4KICAgICAgPHJlY3QKICAgICAgICAgc3R5bGU9ImZpbGw6IzQwODllMztmaWxsLW9wYWNpdHk6MTtzdHJva2Utd2lkdGg6MS4xNjcxOCIKICAgICAgICAgaWQ9InJlY3QyLTEtOS0yLTgiCiAgICAgICAgIHdpZHRoPSIxMC42NTA4ODciCiAgICAgICAgIGhlaWdodD0iNTUuNjIxMzA0IgogICAgICAgICB4PSI0ODguMzI4NjQiCiAgICAgICAgIHk9Ii0xODAuMjU1NzciCiAgICAgICAgIHRyYW5zZm9ybT0icm90YXRlKDg5Ljg5MTgxOSkiIC8+CiAgICAgIDxjaXJjbGUKICAgICAgICAgc3R5bGU9ImZpbGw6I2ZmZmZmZjtzdHJva2Utd2lkdGg6MS4yNzY5MiIKICAgICAgICAgaWQ9InBhdGgyLTgtMS0yLTItNi02IgogICAgICAgICBjeD0iMjAxLjI0ODUiCiAgICAgICAgIGN5PSI0OTEuOTE3MTEiCiAgICAgICAgIHI9IjI0LjU1NjIxMSIgLz4KICAgIDwvZz4KICAgIDx0ZXh0CiAgICAgICB4bWw6c3BhY2U9InByZXNlcnZlIgogICAgICAgc3R5bGU9ImZvbnQtd2VpZ2h0OmJvbGQ7Zm9udC1zaXplOjkuODc3NzhweDtmb250LWZhbWlseTpPcmJpdHJvbjstaW5rc2NhcGUtZm9udC1zcGVjaWZpY2F0aW9uOidPcmJpdHJvbiBCb2xkJzt0ZXh0LWFsaWduOnN0YXJ0O2xldHRlci1zcGFjaW5nOjQuNjMwMjFweDt3cml0aW5nLW1vZGU6bHItdGI7ZGlyZWN0aW9uOmx0cjt0ZXh0LWFuY2hvcjpzdGFydDtmaWxsOiM0MDg5ZTM7ZmlsbC1vcGFjaXR5OjE7c3Ryb2tlLXdpZHRoOjAuMjY0NTgzIgogICAgICAgeD0iNTAuNDE3MTkxIgogICAgICAgeT0iNDIuNDA2MzExIgogICAgICAgaWQ9InRleHQyLTUiPjx0c3BhbgogICAgICAgICBzb2RpcG9kaTpyb2xlPSJsaW5lIgogICAgICAgICBpZD0idHNwYW4yLTAiCiAgICAgICAgIHg9IjUwLjQxNzE5MSIKICAgICAgICAgeT0iNDIuNDA2MzExIgogICAgICAgICBzdHlsZT0iZm9udC1zdHlsZTpub3JtYWw7Zm9udC12YXJpYW50Om5vcm1hbDtmb250LXdlaWdodDpib2xkO2ZvbnQtc3RyZXRjaDpub3JtYWw7Zm9udC1zaXplOjkuODc3NzhweDtmb250LWZhbWlseTpBcmlhbDstaW5rc2NhcGUtZm9udC1zcGVjaWZpY2F0aW9uOidBcmlhbCBCb2xkJztsZXR0ZXItc3BhY2luZzo0LjYzMDIxcHg7ZmlsbDojNDA4OWUzO2ZpbGwtb3BhY2l0eToxO3N0cm9rZS13aWR0aDowLjI2NDU4MyI+REVWRUxPUE1FTlQ8L3RzcGFuPjwvdGV4dD4KICA8L2c+Cjwvc3ZnPgo=";

export function getLogoAttachment() {
  return {
    filename: "logo.svg",
    content: Buffer.from(emailLogoBase64, "base64"),
    cid: "override-logo",
    contentType: "image/svg+xml",
  };
}

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function buildEmailText({ name = "", email = "", message = "" }) {
  return [
    "Novo contato pelo site Override",
    "--------------------------------",
    `Nome: ${name}`,
    `Email: ${email}`,
    "",
    "Mensagem:",
    message,
  ].join("\n");
}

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

export function buildEmailHtml({
  name = "",
  email = "",
  message = "",
  accent,
  textColor,
  logoCid = "override-logo",
}) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message);
  const accentRgb = normalizeRgb(accent, "139 92 246");
  const textRgb = normalizeRgb(textColor, "15 16 22");
  const accentColor = `rgb(${accentRgb})`;
  const accentSoft = `rgba(${accentRgb.replace(/\s+/g, ",")} , 0.08)`;
  const textColorValue = `rgb(${textRgb})`;

  return `
  <div style="font-family: Inter, Arial, sans-serif; background:#f6f7fb; color:${textColorValue}; padding:24px;">
    <div style="max-width:720px; margin:0 auto; background:#ffffff; border:1px solid ${accentColor}1A; border-radius:18px; box-shadow:0 14px 36px rgba(0,0,0,0.12); overflow:hidden;">
      <div style="display:flex; align-items:center; gap:12px; padding:16px 18px 12px 18px; background:linear-gradient(135deg, ${accentColor}33 0%, ${accentColor}14 60%, transparent 100%); border-bottom:1px solid ${accentColor}26;">
        <img src="cid:${logoCid}" alt="Override Development" style="height:32px; width:auto; display:block;" />
      </div>
      <div style="padding:20px 20px 22px 20px; background:#ffffff;">
        <p style="margin:0 0 10px; font-size:14px; color:${textColorValue};">Novo contato pelo site</p>
        <div style="display:grid; gap:10px; font-size:14px; line-height:1.5;">
          <p style="margin:0;"><strong style="color:${accentColor};">Nome:</strong> ${safeName}</p>
          <p style="margin:0;"><strong style="color:${accentColor};">Email:</strong> ${safeEmail}</p>
          <div style="margin-top:6px;">
            <p style="margin:0 0 4px; color:${accentColor}; font-weight:600;">Mensagem:</p>
            <p style="white-space:pre-wrap; margin:0; color:${textColorValue}; background:${accentSoft}; border-radius:10px; padding:10px 12px;">${safeMessage}</p>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}
