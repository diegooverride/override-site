# Override Site

Public marketing site for [Override Development](https://override.dev.br) — Next.js App Router, Tailwind CSS, and a contact form that sends email over SMTP.

## Local run

```bash
cp .env.example .env
# Edit .env with your SMTP settings (never commit .env)

npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Docker (optional)

```bash
docker compose --profile dev up --build
```

## Environment variables

Copy `.env.example` to `.env`. Placeholders only — use your own secrets:

| Variable | Purpose |
|---|---|
| `SMTP_HOST` | SMTP server hostname |
| `SMTP_PORT` | SMTP port (e.g. `587`) |
| `SMTP_SECURE` | `true` for TLS on connect (port 465); usually `false` for 587 |
| `SMTP_USER` | SMTP username |
| `SMTP_PASS` | SMTP password or app password |
| `MAIL_FROM` | From header |
| `MAIL_TO` | Primary inbox for contact messages |
| `MAIL_BCC` | Optional BCC |
| `ENABLE_EMAIL_PREVIEW` | Set to `true` only to allow `/api/contact/preview` in production |

## Security notes

- **Never commit `.env`.** It is gitignored; use `.env.example` for documentation.
- If `.env` was ever committed, rotate SMTP credentials and treat prior values as compromised. Removing the file from the tip does not erase git history.
- Email preview (`/api/contact/preview`) is disabled when `NODE_ENV=production` unless `ENABLE_EMAIL_PREVIEW=true`.
- Contact API responses do not return internal error details to clients.
