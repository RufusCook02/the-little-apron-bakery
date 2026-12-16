# The Little Apron Bakery

A responsive marketing and ordering site for a Hamilton, NZ home bakery — built
end to end from the design brief through to production deployment.

🔗 **Live site:** https://the-little-apron-bakery.vercel.app

🚧 Actively maintained — content and pages are still being added as the business
grows.

## Screenshots

**Desktop**

![Home page at 1440px](docs/screenshots/home-desktop.png)

**Mobile**

![Home page at 390px](docs/screenshots/home-mobile.png)

## Features

- **25 pages** — home, our story, sweet stuff, signature cakes, cupcakes,
  workshops, gallery, order, contact, blog, FAQs, cake care, terms, plus a page
  for each of the nine signature cakes (`/signature/blank-canvas` and so on)
  and each of the three blog posts (`/blog/meet-our-baker` and so on)
- **Responsive layout** built mobile-first and reviewed at 390 / 820 / 1440px,
  with a shared type scale, a keyboard-accessible mobile drawer, 44px tap
  targets and no horizontal scroll on any route
- **Prerendered for search** — every page is a real URL emitted as static HTML
  at build time, with its own title, meta description and canonical, so
  crawlers that don't run JavaScript still see the full content
- **Four working forms** — custom cake orders (with reference-photo upload),
  signature cake enquiries (on every cake page), workshop bookings, and general
  contact — all delivering email through a single serverless function
- **Spam mitigation** — honeypot field plus a minimum time-to-submit check, with
  blocked submissions returning a fake success so bots get no signal
- **Attachment handling** — image uploads validated by extension, capped at five
  files, and size-limited below the serverless request ceiling
- **Signature cakes** driven from a single data file (`src/data/cakes.js`):
  the listing, each cake's own page and enquiry form, the home preview and the
  structured data all read it, so pricing and designs are updated in one place
- **Responsive images** — AVIF and WebP served at the size they actually
  render, cutting the home page's image payload by roughly 93%
- **Blog** driven the same way from `src/data/blog.js` (titles, excerpts,
  photos) and `src/data/blog-posts.jsx` (the post bodies): the `/blog` cards,
  each post's page, its breadcrumb and its `BlogPosting` data all come from
  there

## Tech stack

- **React 18** + **Vite 7** — no router library; real paths driven by a small
  History API router in `App.jsx`, with every route prerendered to static HTML
  at build time so crawlers see full content without running JavaScript
- **Plain CSS** — global classes in `src/index.css` plus per-component inline
  styles; no CSS framework
- **Vercel serverless function** (`api/send-email.js`) sending via the Brevo
  transactional email API
- **Tooling** — ESLint, Prettier, `lint-staged` pre-commit hook, Sharp for image
  optimisation, Puppeteer for viewport screenshots
- **CI** — GitHub Actions runs lint, format check, and build on every PR;
  `main` auto-deploys to Vercel

## Running locally

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env` and fill in the Brevo credentials if you need the
contact forms to actually send. Without them the site runs fine — only form
submission fails.

| Script                    | Does                                               |
| ------------------------- | -------------------------------------------------- |
| `npm run dev`             | Vite dev server                                    |
| `npm run build`           | Client + SSR bundles, then prerender, to `dist/`   |
| `npm run preview`         | Serve the built `dist/` (the prerendered HTML)     |
| `npm run lint`            | ESLint over the repo                               |
| `npm run format`          | Prettier                                           |
| `npm run optimize-images` | Sharp pass: optimise, AVIF/WebP derivatives, icons |
| `npm run check-images`    | Fail if the image manifest is out of date          |
| `npm run screenshot`      | Capture a route at 390 / 820 / 1440px              |

## Project structure

```
api/            Vercel serverless function (email sending)
public/assets/  Images, referenced by literal path
scripts/        Image optimisation + screenshot tooling
src/
  App.jsx       Client-side routing + shared form submission handler
  entry-server.jsx  Prerender entry (build-time only)
  components/   Header, Footer, Img, WaveDivider, ImageSlider, Accordion,
                CakeEnquiryForm
  data/         routes.js (paths + per-page metadata), cakes, blog posts,
                gallery, FAQs, socials
  lib/          head.js (metadata), schema.js (JSON-LD), navigation.js
                (link interception)
  pages/        One component per route, plus registry.js
```

## How changes ship

`main` auto-deploys to production, so every change goes through a branch and a
pull request. CI must pass and Vercel posts a preview URL on each PR. See
[CLAUDE.md](CLAUDE.md) for the full working agreement.
