# GlanzProServices

Foundation for the German website of GlanzProServices, Gebäudereinigung in Hagen.

```bash
npm run dev
npm run build
npm run lint
```

The public site URL is `https://www.glanzproservices.de`, set in `.env.local`. Copy `.env.example` if that file is missing.

```bash
npm run test
```

## Quotation mail

`POST /api/angebot` sends the inquiry with SMTP. It reports success only after the mail server accepts the message. Until the variables below are set, submission returns an error and the form stays unconfirmed.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public site URL used for metadata and the submission origin check |
| `SMTP_HOST` | Mail server hostname |
| `SMTP_PORT` | `587` for STARTTLS or `465` for implicit TLS |
| `SMTP_USER` | Mailbox username |
| `SMTP_PASSWORD` | Mailbox password |
| `QUOTE_FROM_EMAIL` | From address on the inquiry email |
| `QUOTE_TO_EMAIL` | Business inbox that receives the inquiry |

No business inbox is stored in the repository. Do not prefix the SMTP values with `NEXT_PUBLIC_`.

The form checks the request origin, a honeypot field, a minimum fill time for JavaScript submissions, a limit of 30 submission attempts per hour per address, and a limit of ten accepted inquiries per hour. Request bodies are capped at 10 KB. File uploads are refused. There is no database of inquiries and no application cookie. Reviews stay empty until a person adds a checked entry with `source: "manual-verified"`.

The rate limit reads the first `X-Forwarded-For` hop and lives in the memory of one server process. The host must replace that header with the real client address. SMTP failures return a generic message and do not include the server error or the mailbox password.

Impressum and Datenschutz describe only confirmed facts and the gaps that still need the owner or a lawyer. They are excluded from the sitemap. Publishing them does not mean the site already meets the DSGVO, the TDDDG, or the DDG. Before launch, add the business email and any register, VAT, and dispute-resolution details that actually apply, and set how long the inquiry mailbox is kept.

No analytics, map embed, video embed, or review widget is loaded. Google Fonts are not requested when someone opens a page. WhatsApp, Instagram, TikTok, and the Google Maps link run only after a click, so there is no cookie banner.

## Search Console

`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` prints the HTML verification meta tag when it contains the token from Google Search Console. The property is not verified until Search Console says so. After a production build, submit `https://www.glanzproservices.de/sitemap.xml`. `/api/` is disallowed in `robots.txt`. The Google Business Profile is not connected from this website.
