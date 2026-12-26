# MekkyDevsSite

Marketing website for **MekkyDevs** (ميكي ديفز), the programming academy run by Osama Mekawy.

- Bilingual: Arabic (RTL, default) at `/ar` and English at `/en`, with a language toggle in the header. `/` redirects to `/ar`.
- Sections: hero, why-us, courses with prices, instructors, testimonials, FAQ, registration form, and a floating WhatsApp button.
- A details page for every course at `/<lang>/courses/<slug>`.
- No LMS, no accounts, no database.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, React Server Components). Every page is pre-rendered as static HTML.
- [Tailwind CSS 4](https://tailwindcss.com), using logical properties (`ms-*`, `ps-*`, `start-*`) so one layout works in both RTL and LTR.
- TypeScript. Fonts: Cairo (Arabic) and Inter (English) via `next/font`.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start   # production build
npm run lint
```

## Editing content

**All academy content lives in one file: [`src/content/site.ts`](src/content/site.ts).** It holds the academy details, WhatsApp number, phone, email, social links, hero stats, courses (with prices, syllabus and outcomes), instructors, testimonials and FAQ. Every text has an `ar` and an `en` version.

Button labels, section titles and other interface text live in [`src/i18n/dictionary.ts`](src/i18n/dictionary.ts).

- **Add a course:** copy an object in `courses` and give it a unique `slug`. Its page is generated automatically.
- **Instructor photos:** put the image in `public/instructors/` and set `photo: "/instructors/name.jpg"`. Without a photo, initials are shown.
- **Currency:** `academy.currency` (ISO code, default `EGP`).

### Placeholder checklist

Everything marked `PLACEHOLDER` in `src/content/site.ts` is sample content. Replace it before launch:

- [ ] `academy.whatsappNumber`: international format, digits only (e.g. `201001234567`). Used by the floating button and every WhatsApp link.
- [ ] `academy.phone`, `academy.email`, `academy.address`, `academy.workingHours`
- [ ] `academy.social` links (delete the ones you don't use)
- [ ] `academy.tagline` and `academy.description` (shown in the hero and footer)
- [ ] `academy.stats`: student count, rating, hiring rate
- [ ] `courses`: titles, descriptions, durations, schedules, **prices / old prices**, next start dates, syllabus
- [ ] `instructors`: Osama's real bio, skills and links; replace the two sample instructors (Karim Adel, Menna Samir) with the real team, and add photos
- [ ] `testimonials`: real student reviews (with their consent)
- [ ] `faqs`: real policies (installments, certificates, refunds)

## Registration form: where submissions go

The form posts to a server route, [`src/app/api/register/route.ts`](src/app/api/register/route.ts), which validates the data, rate-limits by IP and drops bots (via a hidden honeypot field). It then delivers each submission to **one** destination:

1. **`REGISTRATION_WEBHOOK_URL` (recommended for production).** If this environment variable is set, the submission is POSTed there as JSON. A free option is a Google Sheet:
   1. Create a Google Sheet, then open **Extensions → Apps Script** and paste:

      ```js
      function doPost(e) {
        const data = JSON.parse(e.postData.contents);
        const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
        if (sheet.getLastRow() === 0) sheet.appendRow(Object.keys(data));
        sheet.appendRow(Object.values(data));
        return ContentService.createTextOutput("ok");
      }
      ```

   2. **Deploy → New deployment → Web app**, set "Who has access" to **Anyone**, and copy the URL.
   3. Set `REGISTRATION_WEBHOOK_URL=<that URL>` in your hosting provider (or in `.env.local` locally).

   Make, Zapier, n8n or a Discord/Slack incoming webhook work the same way.
2. **Local file (default when no webhook is set).** Submissions are appended to `.data/registrations.jsonl` (git-ignored). This is good for development and for a VPS with a persistent disk. It does **not** work on serverless hosts like Vercel, where the disk is read-only or temporary, so set the webhook there.

On top of this, after submitting (or if submission fails), the visitor gets a **"Confirm on WhatsApp"** button that opens WhatsApp with their details pre-filled. Even if the backend is down, no lead is lost.

## Deploying

Any Node host works. On [Vercel](https://vercel.com): import the repo, set `REGISTRATION_WEBHOOK_URL`, and deploy.
