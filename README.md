# Idea Squad Agency — Website

Next.js (App Router) · TypeScript · Tailwind CSS v4 · React Three Fiber · Motion · Lucide.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npx tsc --noEmit
npm run build && npm run start
```

## Things you must add

1. **Logo** — put your real file at `public/images/idea-squad-logo.png`.
   Until it exists, the site shows a plain text "Idea Squad" wordmark (not a redesigned logo).
   If your file has another extension, change `logoSrc` in `src/lib/config.ts`.
2. **Contact details & social links** — `src/lib/config.ts`. Blank values are hidden or shown as "to be added";
   nothing is invented. WhatsApp button activates once `whatsappNumber` is set (digits with country code).
3. **Enquiry delivery** — the form posts to `/api/contact`. Set `CONTACT_WEBHOOK_URL`
   (Formspree, Make, Zapier, Slack-compatible webhook, etc.) in your environment **before building/deploying**.
   Without it the form shows a "Demonstration mode" notice and never reports a fake success.
4. **Real projects** — replace the concept entries in `src/data/portfolio.ts` (set `concept: false`).
5. **Kitchen imagery** — the hero kitchen is a layered SVG parallax scene (`src/components/three/KitchenParallax.tsx`).
   To use a real kitchen photo, replace each `Layer` content with a photo cut into depth layers (back wall, props, counter, foreground).
6. Optionally set `NEXT_PUBLIC_SITE_URL` to your live domain for correct Open Graph URLs.

## Structure

```
src/app            layout, page, not-found, icon, api/contact
src/components     layout/ sections/ ui/ three/ intro/
src/data           services, portfolio, content (process, industries)
src/lib/config.ts  business details (single source of truth)
```

## Notes

- Cooking intro (`components/intro/CookingIntro.tsx`) plays once per browser session, is skippable (button or Esc),
  and shortens under `prefers-reduced-motion`.
- 3D hero scene loads only on wide screens with WebGL; phones/tablets and no-WebGL browsers get a static fallback.
- Fonts (Sora, Inter) are self-hosted from npm packages, so no request to Google Fonts is made.
