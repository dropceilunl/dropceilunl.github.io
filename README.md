# Drop Ceilings Unlimited website

Static site built with [Astro](https://astro.build) + Tailwind, hosted on Cloudflare Pages.
Gallery photos are managed by the owner in [Sanity](https://www.sanity.io) (no GitHub needed).

```
src/config/site.ts        Business info (email, service areas); edit here
src/data/services.ts      Service pages content
src/data/local-gallery.ts Fallback gallery + seed data for Sanity
src/lib/gallery.ts        Loads gallery from Sanity (or local fallback)
studio/                   Sanity Studio (the owner's photo editor)
docs/                     Owner photo guide, business email setup (EMAIL-SETUP.md)
brand/                    Logo source + brand guide (final files in public/brand/)
```

## Develop

Requires Node 22+ (`nvm use`).

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs dist/
npm run check      # type-check
```

Without `PUBLIC_SANITY_PROJECT_ID` set, the gallery uses the photos in `src/assets/gallery/`.

## One-time setup

### 1. Sanity (photo editor)

1. Create a free account at <https://www.sanity.io> and a new project (dataset: `production`, **public**).
2. `cd studio && cp .env.example .env` and paste the project ID.
3. `npm install && npm run dev` to try it locally at <http://localhost:3333>.
4. Import the existing 19 photos: `npx sanity login` then `npm run import-gallery`.
5. Publish the studio: `npm run deploy` → `https://dropceilings.sanity.studio` (name set in `sanity.cli.ts`).
6. In **sanity.io/manage → Members**, invite the owner (they can sign in with Google). Give them the **Editor** role.

### 2. Cloudflare Pages (hosting)

1. Cloudflare dashboard → Workers & Pages → Create → Pages → connect this GitHub repo.
2. Build settings: framework **Astro**, build command `npm run build`, output `dist`.
3. Environment variables (Production + Preview):
   - `NODE_VERSION` = `24`
   - `PUBLIC_SANITY_PROJECT_ID` = your project ID
   - `PUBLIC_SANITY_DATASET` = `production`
4. Custom domains → add `dropceilingsunlimited.com` and `www.dropceilingsunlimited.com`
   (move DNS to Cloudflare or add the CNAME it shows). Then turn off GitHub Pages for this repo.

### 3. Auto-publish when the owner adds photos

1. Cloudflare Pages project → Settings → Builds → **Deploy hooks** → create one, copy the URL.
2. sanity.io/manage → API → **Webhooks** → Create:
   - URL: the deploy hook URL, Method: `POST`, Dataset: `production`
   - Trigger on: Create, Update, Delete; Filter: `_type == "galleryPhoto"`
3. Now a photo published in the studio is live on the site in ~1 minute.

### 4. SEO launch checklist

- [ ] Google Search Console: verify the domain, submit `https://dropceilingsunlimited.com/sitemap-index.xml`
- [ ] Bing Webmaster Tools: import from Search Console
- [ ] Google Business Profile created (service-area business, hide address), name, email and website match the site exactly. Leave the phone blank or use a separate business line; the owner's cell must not be published
- [ ] Ask past customers for Google reviews
- [ ] Same name/email/website on Yelp, Angi, BBB, Houzz, Nextdoor
- [ ] Cloudflare Web Analytics enabled (Pages project → Metrics)
- [ ] Edit `src/pages/about.astro` with the owner's real story, and `site.areas.core` with real cities

## Old site

The previous Quasar build lives in git history on `master` (before the `astro-rebuild` branch).
Old links like `/#/Gallery` are forwarded by a small script in `src/layouts/Layout.astro`.
