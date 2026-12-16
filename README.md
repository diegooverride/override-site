# Override Site

Public marketing site for [Override Development](https://override.dev.br) — Next.js App Router, Tailwind CSS, and a contact form that sends email over SMTP.

## Suggested GitHub metadata

These cannot be set from a commit; configure them in the repository Settings / About panel:

| Field           | Suggested value                                                            |
| --------------- | -------------------------------------------------------------------------- |
| **Description** | Marketing site for Override Development (Next.js) — contact form over SMTP |
| **Homepage**    | https://override.dev.br                                                    |
| **Topics**      | `nextjs`, `tailwindcss`, `portfolio`, `nodejs`, `smtp`                     |

## Local run

```bash
cp .env.example .env
# Edit .env with your SMTP settings (never commit .env)

npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Script           | Purpose                                                       |
| ---------------- | ------------------------------------------------------------- |
| `npm run lint`   | ESLint (`next/core-web-vitals` + Prettier compatibility)      |
| `npm test`       | Unit tests for contact validation / RGB / rate-limit helpers  |
| `npm run build`  | Production build                                              |
| `npm run format` | Format with Prettier (prefer formatting only files you touch) |

### Docker (optional)

```bash
docker compose --profile dev up --build
```

## Environment variables

Copy `.env.example` to `.env`. Placeholders only — use your own secrets:

| Variable               | Purpose                                                          |
| ---------------------- | ---------------------------------------------------------------- |
| `SMTP_HOST`            | SMTP server hostname                                             |
| `SMTP_PORT`            | SMTP port (e.g. `587`)                                           |
| `SMTP_SECURE`          | `true` for TLS on connect (port 465); usually `false` for 587    |
| `SMTP_USER`            | SMTP username                                                    |
| `SMTP_PASS`            | SMTP password or app password                                    |
| `MAIL_FROM`            | From header                                                      |
| `MAIL_TO`              | Primary inbox for contact messages                               |
| `MAIL_BCC`             | Optional BCC                                                     |
| `ENABLE_EMAIL_PREVIEW` | Set to `true` only to allow `/api/contact/preview` in production |

## CI

GitHub Actions runs on pull requests and pushes to `main`: `npm ci` → lint → test → build.

## Security notes

- **Never commit `.env`.** It is gitignored; use `.env.example` for documentation.
- If `.env` was ever committed, rotate SMTP credentials and treat prior values as compromised. Removing the file from the tip does not erase git history.
- Email preview (`/api/contact/preview`) is disabled when `NODE_ENV=production` unless `ENABLE_EMAIL_PREVIEW=true`.
- Contact API responses do not return internal error details to clients.
- `POST /api/contact` uses a **light in-memory rate limit** (per process, keyed by client IP). On serverless or multi-instance hosts each isolate keeps its own counter, so the effective limit is higher than the configured value and resets on cold start. Treat this as an abuse brake, not a hard security control.
