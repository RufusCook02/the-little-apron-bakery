# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## How changes ship

`main` auto-deploys to production, so it is never a working branch.

- Branch before editing; never commit or push to `main` (a PreToolUse hook blocks the push).
- Pull first, and branch off **current** `origin/main` — verify with
  `git rev-list --left-right --count origin/main...HEAD` (the left number must be `0`).
  A stale branch point means writing against code that no longer exists, and the
  verification passes anyway because it's testing the old base. If you discover it late,
  `git rebase origin/main` and redo the verification and screenshots.
- Every implemented change ships as a PR. Open it, never merge it — the human merges.
- Visual changes carry screenshots at 390 / 820 / 1440 via `npm run screenshot`, sent in chat.
- Vercel posts a preview URL on every PR automatically; reference it in the PR body.

Follow the `ship` skill for the full procedure.

## Commands

- `npm run dev` — start Vite dev server
- `npm run build` — full production build: client bundle, then SSR bundle, then
  prerender. The three steps are also available individually as `build:client`,
  `build:ssr` and `prerender`, but CI and Vercel both run `build`.
- `npm run preview` — serve the built `dist/`. This is the only way to see the
  prerendered HTML as production serves it; the dev server never prerenders.
- `npm run lint` / `npm run lint:fix` — ESLint over the repo
- `npm run format` / `npm run format:check` — Prettier
- `npm run optimize-images` — Sharp pass over `public/assets/`: optimises originals in place, writes AVIF/WebP derivatives and the favicons, and regenerates `src/data/image-manifest.json`. Not wired into the build (AVIF encoding is slow) — run it manually after adding photos and commit the output.
- `npm run check-images` — fails if a referenced image is missing from the manifest or a derivative is absent. Runs in CI.
- `npm run screenshot -- --route home` — capture a route at 390/820/1440 into `.screenshots/` (gitignored); drives the machine's installed Chrome/Edge via `puppeteer-core`, set `CHROME_PATH` to override. `--selector` clips around one element, `--url` targets a deployed site instead of localhost

There is no test suite — no test script exists. CI (`.github/workflows/ci.yml`) runs `lint`, `format:check` and `build` on push/PR to `main`, then asserts the prerender actually produced content (a page file, the 404, the sitemap, and a real canonical and body copy inside `dist/our-story.html`) — a silently broken prerender would still look fine in a browser while serving an empty shell to every crawler.

Pre-commit hook is wired via `git config core.hooksPath .githooks` (set by the `prepare` npm script), not the standard Husky-generated hook — `.githooks/pre-commit` just runs `lint-staged` directly.

## Architecture

React 18 + Vite 7, no backend framework, no CSS framework, no React Router.

**Routing:** real paths (`/our-story`), not hash fragments. `src/data/routes.js` is the single source of truth — `ROUTES` holds each page's `key`, `path`, `title` and `description`; `src/pages/registry.js` maps `key` to component.

Every link on the site is a plain `<a href="/our-story">`. `App.jsx` runs one delegated `click` listener that hands off to `resolveNavClick` in `src/lib/navigation.js`, which decides whether a click is an in-app navigation or something the browser should handle itself (external links, `target="_blank"`, `tel:`/`mailto:`, modified clicks, same-page `#anchor`s). In-app clicks `pushState` and swap the page component; `popstate` handles back/forward. Unknown paths render `NotFound`.

**Prerendering:** `scripts/prerender.mjs` renders every route to a static HTML file at build time (`dist/our-story.html`), so crawlers that don't execute JavaScript — which is all the AI crawlers — get the full page, its own `<title>`/description and a self-referencing canonical. It also writes `dist/sitemap.xml`. The client then hydrates that markup. Because pages are prerendered, **anything non-deterministic at render time is a hydration mismatch** — no `Date.now()`, `Math.random()`, `window`/`document` reads or locale formatting during render. `Footer.jsx` needs `suppressHydrationWarning` on the copyright year for exactly this reason.

`vite.config.js` sets `appType: 'mpa'` so `npm run preview` serves the prerendered file for each path instead of falling back to `index.html`; a small dev-only plugin restores the history fallback the dev server needs.

**Structured data** lives in `src/lib/schema.js` and is emitted as a single JSON-LD `@graph` into the prerendered head (and kept in step on client navigation). Every indexable page carries `Organization` + `WebSite`; non-home pages add a `BreadcrumbList` built from the optional `parent` key in `routes.js`; `/signature` adds a `Product` per cake from `src/data/cakes.js`; `/faqs` adds an `FAQPage` from `src/data/faqs.jsx`.

It is `Organization`, deliberately, not `LocalBusiness`/`Bakery` — those need a street address and opening hours to be eligible for a local rich result, and the site publishes neither. Upgrading is a one-file change if that ever changes. Note also that Google restricted FAQ rich results to authoritative government and health sites in 2023, so the `FAQPage` markup is valid and useful to machine readers but will not earn a rich result for a bakery.

`scripts/prerender.mjs` gets `render`, `headHtml`, `PAGES` and the route data from the **compiled SSR bundle**, not by importing `src/` directly — that's what lets modules like `src/data/faqs.jsx` contain JSX, which plain Node can't parse.

To add a page: add it to `ROUTES` in `src/data/routes.js` _and_ to `PAGES` in `src/pages/registry.js`, then add a nav link (`/your-route`) in `Header.jsx`/`Footer.jsx`. The build fails if those two maps disagree.

**Form submission is centralized in `App.jsx`**, not per-page. `handleSubmit(name)` is a single handler shared by every form (contact, order, workshop), keyed by a `name` string. It's passed down to the active page as a prop along with `sent`, `submitting`, and `submitError` (all keyed by that same `name`), so each page component just needs to call `handleSubmit('formName')` on its `<form onSubmit>` and read `sent['formName']` etc. for its own UI state — there's no local form state in the page components themselves.

Submission flow: reads `FormData` from the event, strips out the honeypot (`website`) and mount-timestamp (`ts`) fields into `meta` (used for spam detection, never sent as a visible field), converts any attached files to base64, and POSTs JSON to `/api/send-email`.

**Backend is a single Vercel serverless function**, `api/send-email.js`. It handles all three form types via a `form` field (`contact` | `order` | `workshop` → `FORMS` map for the email subject) and sends through Brevo's transactional email API. Env vars (`BREVO_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`) are documented in `.env.example` and required — the handler 500s without them.

Spam mitigation in the API handler mirrors the frontend's honeypot/timestamp fields: a filled honeypot or a submission faster than `MIN_SUBMIT_MS` (1500ms) returns a fake success (`200 { ok: true }`) without calling Brevo, so bots can't detect they were blocked. Attachments are capped at 5, validated against an image-extension allowlist, and the whole request body is capped defensively below Vercel's 4.5MB limit.

**Styling** is global CSS classes in `src/index.css` (nav, buttons, cards, footer, animations) combined with per-component inline `style={{...}}` objects — there's no CSS-in-JS library or module scoping, so shared visual patterns live in `index.css` and one-off layout lives inline.

**Type scale:** headings use the `--fs-*` custom properties defined on `:root` in `index.css` (`--fs-display`, `--fs-h1`, `--fs-h2`, `--fs-h2-sm`, `--fs-h3`, `--fs-h4`), written inline as `fontSize: 'var(--fs-h2)'`. Every clamp minimum is a size that reads at 390px. Before this existed, half the headings used `clamp()` with eight different formulas and the other half were fixed px with no mobile treatment at all.

**Breakpoints** are `900px` (nav collapses to the drawer, multi-column grids go single or two-up), `560px` (footer stacks) and `480px` (the small-phone tier: two-up card grids go single-column, section padding tightens). `--tap: 44px` is the minimum interactive target.

**The mobile nav is a real drawer:** `Header.jsx` owns Escape-to-close, body scroll lock, focus into the panel on open and back to the burger on close, and `aria-expanded`/`aria-controls`; `App.jsx` closes it on navigation. It uses `display: none` when closed deliberately, which keeps it out of the tab order and the accessibility tree.

Do not add `overflow-x: hidden` to fix horizontal scrolling — it hides the symptom, and it makes the wrapping element a scroll container, which breaks the sticky header. Find the element that overhangs and constrain it. All 13 routes are verified clean at 390px.

**The "Get inspired" slider** (`src/components/ImageSlider.jsx`, used on `/sweet-stuff`) is CSS scroll-snap, not a JS carousel — the browser does momentum, touch and keyboard scrolling, and there is no index state or slide maths. Its prev/next buttons render only after hydration (`useState(false)` flipped in an effect) so they aren't dead controls with JS off, and so the first client render still matches the prerendered HTML. Paging calls `scrollBy` with **no** `behavior` key, which resolves to the track's CSS `scroll-behavior` — already forced to `auto` by the `prefers-reduced-motion` block — so the motion preference has one source of truth and no `matchMedia` read. At ≤900px the track bleeds to the screen edge with `margin: 0 -28px` against the section's own padding; the scroll container is the track itself, never an ancestor, which is what keeps the sticky header working.

**Images** in `public/assets/` are referenced by literal string path (e.g. `/assets/logo-landscape.png`), not imported through Vite's module graph — they aren't processed at build time. `scripts/optimize-images.mjs` rewrites files in place at their existing path/filename for this reason: renaming or moving an asset requires manually updating every JSX reference to it.

That script also writes AVIF and WebP derivatives at a ladder of widths (`floral-400.avif`, `floral-800.avif`, …) and regenerates `src/data/image-manifest.json` with each image's intrinsic dimensions. Derivatives are **committed**, not built — AVIF encoding is far too slow to run on every deploy. It also generates the favicons from `assets/logo.png`.

`src/components/Img.jsx` consumes all that: it renders a `<picture>` with AVIF/WebP `srcset`, plus `width`/`height`, `loading` and `decoding` on the `<img>`. An image missing from the manifest still renders as a plain `<img>`, so a forgotten `npm run optimize-images` degrades quietly rather than breaking — which is exactly why `npm run check-images` runs in CI to catch it.

Two non-obvious couplings, both of which broke things before they were fixed:

- `index.css` sets `picture { display: contents }`. Without it the `<picture>` becomes the flex/grid item instead of the `<img>`, breaking every layout that sizes images through a parent.
- `index.css` sets `img { height: auto }`. The intrinsic `height` attribute is a presentational hint equivalent to `height: 1800px`, which otherwise beats any `aspect-ratio` the layout sets and renders images at full intrinsic height. Components wanting a fixed height still set it inline, which wins.

**Deployment:** Vercel, auto-deploys `main` via GitHub integration. `vercel.json` pins the framework and sets immutable long-cache headers on `/assets/*`. `cleanUrls` serves `dist/our-story.html` at `/our-story` and redirects the `.html` form back to it; `trailingSlash: false` redirects `/our-story/` to `/our-story`. Between them each page has exactly one reachable URL, which is what the canonical tags assert. There are deliberately **no rewrites** — every route is a real file, and a catch-all SPA rewrite would swallow `dist/404.html` and turn every typo into a 200 serving the home page. The repo is public specifically so GitHub branch protection on `main` (required `build` status check, no force-push/delete) is available for free.

The canonical production domain is `https://the-little-apron-bakery.vercel.app`, set once as `SITE.origin` in `src/data/routes.js` and used for every canonical, `og:url` and sitemap entry.

**Moving to the custom domain:** `thelittleapron.co.nz` is the intended eventual home but is not attached to the Vercel project yet. Canonicalising to a domain that doesn't resolve would point Google at a host that doesn't serve the site, so the switch has to happen _after_ the domain is live, not before. When it is: change `SITE.origin`, then the three places the domain is written outside application code — `public/robots.txt`, the live-site link in `README.md`, and the canonical assertion in `.github/workflows/ci.yml`. Nothing else hardcodes it. Keep serving the old `.vercel.app` host afterwards so the redirect chain stays intact.

## Conventions

Things that are easy to break silently, and are expected of every change.

**Adding a page** — add it to `ROUTES` in `src/data/routes.js` with its own `title` and `description`, _and_ to `PAGES` in `src/pages/registry.js`. The prerender step fails the build if those disagree. Link to it with a real anchor (`<a href="/your-route">`); never a JS-only handler, because a crawler follows hrefs.

**Metadata** — every route carries a unique title and description in `routes.js`; the canonical, `og:*` and `twitter:*` tags are derived from it in `src/lib/head.js`. Don't add page metadata to `index.html` — everything between the `<!--head-start-->` markers is replaced per route at build time. Never hardcode the production origin; use `SITE.origin`.

**Structured data** — only ever assert facts already published on the site. Never invent an address, opening hours, ratings, reviews or prices. Anything carrying a `// Placeholder: confirm … with Cushla` comment is marked `unconfirmed` in its data file and must stay out of JSON-LD: structured data is a stronger claim than body copy, and a wrong one is worse than a missing one. When a price is a "from", emit `lowPrice` without `highPrice` rather than implying a fixed price.

**Images** — render through `src/components/Img.jsx`, never a bare `<img>`, and always pass a `sizes` that reflects the rendered width (it's what lets the browser pick a 400px file instead of a 1600px one). After adding or replacing a photo, run `npm run optimize-images` and commit the derivatives and the updated manifest; CI fails otherwise. `alt` is required — decorative images take `alt=""`. Only genuinely above-the-fold images get `priority`; marking everything priority is the same as marking nothing.

**Type and layout** — use the `--fs-*` scale rather than hardcoding heading sizes. Design at 390px rather than letting the desktop layout reflow, and never paper over overflow with `overflow-x: hidden`. Interactive targets are at least `--tap` (44px); where a visual element must stay small, grow the hit area with a `::after` overlay rather than the element itself — but only when targets aren't stacked closely enough to then collide. Inline links inside a sentence are exempt (WCAG 2.5.8's inline exception) and should be left alone. One deliberate exception: the footer quick links drop to 30px rows for fine pointers only (`(hover: hover) and (pointer: fine)`), while touch devices keep 44px.

**Headings** — exactly one `h1` per page, then `h2`/`h3` in order with nothing skipped. Section headings are real heading elements, not styled `<div>`s. Don't demote a heading for tidiness if it would create a skipped level.

**Keep these docs current.** A change that invalidates anything in `CLAUDE.md`, `README.md` or `.claude/skills/ship/SKILL.md` updates that file _in the same PR_, never as a follow-up. The things that go stale fastest: the route list, the npm scripts and build pipeline, the architecture notes above, and these conventions. All three files described hash routing long after it was replaced, and `SKILL.md` listed a `diy` route that never existed in `PAGES` — that is the failure this rule exists to prevent.

`main` never takes direct commits — see **How changes ship** at the top.

`The little apron/` at the repo root is the original design export (DC HTML, change-request uploads, story photos) — gitignored and not guaranteed to exist in a fresh clone. Don't treat it as a source of truth for current content; it's historical reference only.
