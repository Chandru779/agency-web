# miqode

Software engineering agency website. Next.js App Router, TypeScript, Tailwind CSS, and shadcn/ui.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript

The public site is `https://miqode.com`. Canonical URLs, the sitemap, Open Graph, and structured data use that origin from `src/lib/site.ts`.

## Search

Search files live next to the routes they describe:

- `src/lib/seo.ts` — titles, the list of public pages, and structured data
- `src/app/pricing/page.tsx` — engagement models and the limited MVP offer
- `src/app/sitemap.ts` — `/sitemap.xml`
- `src/app/robots.ts` — `/robots.txt`
- `src/app/manifest.ts` — the site name for browsers
- `src/components/seo/json-ld.tsx` — the homepage schema tag

In [Google Search Console](https://search.google.com/search-console):

1. Add the property `https://miqode.com`.
2. Confirm the homepage includes the `google-site-verification` tag from `src/lib/seo.ts`, then click Verify.
3. Submit `https://miqode.com/sitemap.xml`.

Set `miqode.com` as the production domain in Vercel. Redirect `www.miqode.com`, `miqode.in`, and `www.miqode.in` to `https://miqode.com` in the Vercel domain settings. This app does not redirect between those hosts, so `*.vercel.app` previews keep working.

A new domain can take days or weeks to show up for the name “miqode”. Broad phrases such as “best agency” are not something a title tag can win on its own.

## Contact email

`/start` and the lead dialog post to `POST /api/contact`. The server sends the enquiry with [Resend](https://resend.com). Copy `.env.example` to `.env.local` and set:

- `RESEND_API_KEY` — server-only API key. Never use a `NEXT_PUBLIC_` name.
- `CONTACT_FROM_EMAIL` — sender Resend is allowed to use. Until `miqode.com` is verified, set this to `onboarding@resend.dev`. After verification, use an address on that domain such as `info@miqode.com`. Do not use a Gmail or other public-inbox address; Resend cannot send from those.
- `CONTACT_TO_EMAIL` — only while the sender is `onboarding@resend.dev`. Set it to the email on your Resend account. After the domain is verified, remove it. Enquiries then go to `info@miqode.com`, the studio inbox set in `src/lib/site.ts`.

While those values are missing, `npm run dev` returns a configuration error and does not treat the enquiry as sent. In production the visitor sees a generic failure instead of that setup detail.

## Pricing

`/pricing` explains four engagements and a limited MVP. The listed price of that MVP is ₹3,999. While the offer is on, a few of these developments are free, with the feature list agreed first. A larger requirement is quoted separately. When the offer ends, the listed price applies again. Fixed-scope work starts from ₹1,50,000, engineering capacity from ₹1,50,000 per month for one mid-level engineer, and an AI workflow from ₹2,00,000. The enquiry form at `/start?intent=mvp-discovery` asks for the product idea and the first-version features before it can be sent.

## Analytics

Analytics is off until `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` is set. Events record the action and a short target, such as the intent id. They do not include the enquiry text, name, email, or phone. Create the site in Plausible, then set the domain in Vercel. Custom event names used by the site: Enquiry, Contact CTA, MVP offer, Service, and Pricing.
