# તીર્થ ટેલર · Teerth Tailor

Website for **Teerth Tailor (તીર્થ ટેલર)**, a ladies' dress specialist in Jamnagar, Gujarat, owned by **Paresh Chudasama (પરેશ ચુડાસમા)**.

The site is bilingual (Gujarati first, English below), mobile-first and fully static. It has no database, no backend and no environment variables.

---

## Tech stack

| Part | Used |
|---|---|
| Framework | [Next.js](https://nextjs.org) (App Router) with **static export** (`output: "export"`) |
| UI | React, TypeScript, Tailwind CSS v4 |
| Animation | Framer Motion, Lenis (smooth scroll) |
| Fonts | Self-hosted with `@fontsource` (Noto Serif Gujarati, Hind Vadodara, Cormorant Garamond, DM Sans) |
| Images | Hand-made SVG illustrations (no stock photos) |
| Contact / booking | WhatsApp click-to-chat links (nothing is stored) |

## Pages

| Route | Page |
|---|---|
| `/` | Home: animated sewing-machine hero, services, process, gallery preview, why us, reviews, festive banner, map |
| `/about/` | About Paresh Chudasama and the shop's journey |
| `/services/` | All services with WhatsApp enquiry buttons |
| `/gallery/` | Design gallery with filters and a swipeable lightbox |
| `/measurement/` | Measurement guide: fill in your measurements and send them on WhatsApp |
| `/contact/` | Booking form (opens WhatsApp), map, timings, FAQ |
| 404 | Themed "page came unstitched" page |

---

## Run locally

Requires **Node.js 20.9 or newer**.

```bash
npm install        # install dependencies
npm run dev        # start dev server → http://localhost:3000
```

Other commands:

```bash
npm run build      # production build → static site in /out
npm run typecheck  # TypeScript check
```

To preview the production build locally, serve the `out/` folder with any static server, for example:

```bash
cd out && python3 -m http.server 4321   # → http://localhost:4321
```

---

## Deploy to GitHub Pages

This repository includes a GitHub Actions workflow at `.github/workflows/deploy.yml`.
It builds the static Next.js export and deploys it to GitHub Pages automatically
whenever changes are pushed to `main`.

The deployed site URL is:

```text
https://apurv090405.github.io/tirth_tailor/
```

The workflow requires no secrets or environment variables.

## Deploy to Vercel

The project is ready for Vercel as it is. No settings or environment variables are needed.

1. Push this folder to a GitHub, GitLab or Bitbucket repository.
2. In Vercel, click **Add New → Project** and import the repository.
3. Vercel detects **Next.js** automatically. Keep the defaults:
   - Framework Preset: **Next.js**
   - Build Command: `npm run build`
   - Install Command: `npm install`
4. Click **Deploy**.

Notes:

- The `.npmrc` file pins installs to the public npm registry (`https://registry.npmjs.org/`), so Vercel can download every package.
- Next.js telemetry is turned off in the `dev` and `build` scripts.
- To use your own domain, add it in Vercel under **Project → Settings → Domains**.

---

## Editing content (no coding needed)

All shop details and text live in **`content/site.ts`**:

- Shop name, tagline, owner name
- Phone / WhatsApp number (`phone`, `phoneIntl`, `phoneDisplay`)
- Address (Gujarati and English) and the Google Maps search (`mapQuery`)
- Opening hours (`hours` for the "Open now" badge, `hoursText` for display)
- Years of experience and customer count
- Services, process steps, "why us" points, FAQ
- Testimonials. **They are samples; replace them with real customer reviews before going live.**
- Gallery items

### Using real photos in the gallery

1. Put the photos in `public/images/` (for example `public/images/bridal-1.jpg`).
2. In `content/site.ts`, add `image: "/images/bridal-1.jpg"` to the gallery item.

Items without `image` keep showing the SVG illustration.

---

## Project structure

```
app/                 pages (Next.js App Router)
  layout.tsx         fonts, header, footer, global effects
  template.tsx       page-transition curtain
  page.tsx           home page
  about/ services/ gallery/ measurement/ contact/
  not-found.tsx      404 page
  globals.css        theme colours, bandhani patterns, tape
components/          UI components
  home/              home-page sections (Hero, Sections)
  SewingMachine.tsx  animated sewing machine
  DressArt.tsx       SVG dress illustrations
  ...
content/site.ts      all text and shop details
public/images/       put real photos here
```

## Theme

"Bandhani & Thread", inspired by Jamnagar's bandhani tie-dye and a tailor's tools.

- Colours: kumkum maroon `#7A1C2E`, haldi gold `#E3A82B`, ivory cream `#FBF5EC`, peacock teal `#1F6F6B`, rose `#F3C9C4`
- Multi-colour bandhani dot patterns, stitched dashed borders and a measuring-tape scroll bar
- Animations respect the visitor's "reduce motion" setting

---

© Teerth Tailor, Jamnagar.
