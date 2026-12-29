# beebrave.org — Next.js site

Replacement for the WordPress/Elementor site. Next.js 16 (App Router, Cache Components) + MySQL (Drizzle) + Tailwind 4.

## Rules that must never break

- **Expert URLs are printed on certificates as QR codes:** `https://beebrave.org/experts/<slug>/`.
  Azerbaijani stays at the root (no `/az/` prefix), trailing slashes stay on (`trailingSlash: true`),
  and an expert's slug can't change once a QR is issued. Unlisted experts keep a working page.
- English lives under `/en/...`. `/az/...` 301-redirects to the root version.

## Structure

| Path | What |
|---|---|
| `src/app/(site)/[lang]/` | Public pages (AZ at `/`, EN at `/en/`; rewritten in `src/proxy.ts`) |
| `src/content/pages.ts` | Copy that rarely changes (heroes, mission, values, steps) — AZ + EN |
| `src/content/seed.ts` | Initial content for the database (from the old site) |
| `src/lib/db/schema.ts` | Tables: experts, reviews, programs, events, stories, team, partners, gallery, faqs, settings, legal pages, applications, contact messages, users |
| `src/lib/content.ts` | Cached read functions, tagged per content type (admin invalidates with `updateTag`) |
| `src/app/actions.ts` | Application form (with PDF CV upload) and contact form |

Without `DATABASE_URL`, the site renders from `src/content/seed.ts`. That's handy for design work.

## Local setup

```bash
cp .env.example .env.local   # fill DATABASE_URL
npm install
npm run db:push              # create tables
npm run db:seed              # fill with current content
npm run dev
```

## Deploying to Hostinger (Business plan → Websites → Add → Node.js web app)

1. Create a MySQL database in hPanel; put its URL in the app's environment variables as `DATABASE_URL`.
2. Connect this GitHub repo; build command `npm run build`, start command `npm start`.
3. Run `npm run db:push && npm run db:seed` once.
4. Copy the old `public_html/wp-content/uploads` folder into `public/wp-content/uploads` (keeps every old image URL working),
   then remove `NEXT_PUBLIC_MEDIA_ORIGIN`.
5. Test on a staging subdomain with `NEXT_PUBLIC_NOINDEX=1` before switching beebrave.org.

## Admin panel (`/admin`)

Sign-in page: `https://beebrave.org/admin/`. Managers add experts (photo, texts, page address), create the certificate QR code
(PNG + SVG download; the page address locks once the QR exists), and edit team, partners, reviews, programs, stories, gallery,
FAQ, legal pages, contact details / impact numbers, and read applications (with private CV download) and contact messages.
Every save refreshes the public pages immediately.

First admin (run once on the server, after `db:push`):

```bash
npm run admin:create -- "manager@beebrave.org" "Full Name" "a-long-password-10+"
```

More users: Admin users page. Uploaded photos live in `UPLOAD_DIR` (default `storage/uploads`; **set it to a folder outside the app folder in production**), CVs in `PRIVATE_UPLOAD_DIR`. Back both folders up.

## Still to do

- Email notification for contact-form messages (applications are already emailed).
- Copy legal page texts (privacy, terms, cookies) — currently empty.
