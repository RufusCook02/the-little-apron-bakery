// Single source of truth for every page on the site.
//
// Four things read this file: the prerender script (which emits one static HTML
// file per entry), the sitemap writer, the head builder in src/lib/head.js, and
// App.jsx. `scripts/prerender.mjs` fails the build if these keys ever drift
// apart from the PAGES map in src/pages/registry.js.
//
// `key` deliberately matches the old hash-route names, so
// `npm run screenshot -- --route signature` keeps working. Each signature cake
// also gets its own route, generated from src/data/cakes.js by `cakeRoute`
// below, e.g. `npm run screenshot -- --route signature-blank-canvas`, and each
// blog post likewise from src/data/blog.js by `postRoute`, e.g.
// `--route blog-meet-our-baker`.

import { sig, fromPrice } from './cakes.js'
import { posts } from './blog.js'

// `origin` is the canonical production domain. It is the ONLY place the domain
// is written in application code — every canonical, og:url and sitemap entry
// derives from it, so moving the site is a one-line change here plus the
// matching URLs in public/robots.txt, README.md and the CI assertion.
//
// When thelittleapron.co.nz is attached to the Vercel project as the
// production domain, change this to 'https://thelittleapron.co.nz'. Pointing
// it there before the domain resolves would canonicalise the site to a host
// that doesn't serve it.
export const SITE = {
  origin: 'https://the-little-apron-bakery.vercel.app',
  name: 'The Little Apron',
  defaultImage: '/assets/logo-landscape.png',
}

// One page per signature cake, at /signature/<slug>, all rendered by
// src/pages/CakePage.jsx. `cake` is the slug the page looks the cake up by, and
// `image` becomes the page's og:image / twitter:image.
export const cakeRouteKey = (slug) => `signature-${slug}`

function cakeRoute(cake) {
  return {
    key: cakeRouteKey(cake.slug),
    label: cake.name,
    parent: 'signature',
    path: `/signature/${cake.slug}`,
    title: `${cake.name} | The Little Apron`,
    description: `${cake.name} signature cake from $${fromPrice(cake)}, handmade in Hamilton, NZ. ${cake.blurb} Choose your size, flavour and colour.`,
    cake: cake.slug,
    image: cake.img,
  }
}

// One page per blog post, at /blog/<slug>, all rendered by
// src/pages/BlogPost.jsx, which looks the post up by `post`. Blog sits under
// Our Story, so the trail is Home > Our Story > Blog > <post>.
export const postRouteKey = (slug) => `blog-${slug}`

function postRoute(post) {
  return {
    key: postRouteKey(post.slug),
    label: post.title,
    parent: 'blog',
    path: `/blog/${post.slug}`,
    title: `${post.title} | The Little Apron`,
    description: post.description,
    post: post.slug,
    image: post.img,
  }
}

export const ROUTES = [
  {
    key: 'home',
    label: 'Home',
    path: '/',
    title: 'The Little Apron | Handmade Cakes, Hamilton NZ',
    description:
      'Handmade custom cakes, cupcakes and hands-on decorating workshops from The Little Apron in Hamilton, Waikato. Order your celebration cake today.',
  },
  {
    key: 'our-story',
    label: 'Our Story',
    path: '/our-story',
    title: 'Our Story | The Little Apron',
    description:
      'How Cushla went from a first stand mixer to baking custom cakes full time in Hamilton. The story behind The Little Apron, in her own words.',
  },
  {
    key: 'sweet-stuff',
    label: 'Sweet Stuff',
    path: '/sweet-stuff',
    title: 'Custom Cakes, Cupcakes & More | The Little Apron',
    description:
      'Everything The Little Apron makes: signature celebration cakes, cupcakes by the box, and custom cakes designed around your celebration. Hamilton, Waikato.',
  },
  {
    key: 'signature',
    label: 'Signature Cakes',
    parent: 'sweet-stuff',
    path: '/signature',
    title: 'Signature Cakes & Pricing | The Little Apron',
    description:
      'Nine signature cake styles with set pricing: Blank Canvas, Unicorn, Vintage Frills, Drip, Willy Wonka, Floral and more. Handmade in Hamilton, NZ.',
  },
  ...sig.map(cakeRoute),
  {
    key: 'cupcakes',
    label: 'Cupcakes',
    parent: 'sweet-stuff',
    path: '/cupcakes',
    title: 'Cupcakes by the Box | The Little Apron',
    description:
      'Handmade cupcakes in boxes of 6, 12 or 24, with optional fillings. Perfect for birthdays, work shouts and celebrations in Hamilton, Waikato.',
  },
  {
    key: 'workshops',
    label: 'Workshops',
    parent: 'sweet-stuff',
    path: '/workshops',
    title: 'Cake Decorating Workshops | The Little Apron',
    description:
      'Beginner-friendly, hands-on cake decorating workshops in Hamilton, NZ. Learn to layer, fill and finish a cake you take home. Register your interest.',
  },
  {
    key: 'gallery',
    label: 'Gallery',
    // Lives under Our Story in the nav, so the breadcrumb follows the nav
    // rather than the subject matter.
    parent: 'our-story',
    path: '/gallery',
    title: 'Cake Gallery | The Little Apron',
    description:
      'A look through cakes, cupcakes and celebration bakes from The Little Apron in Hamilton, Waikato. Browse the gallery for inspiration, then order yours.',
  },
  {
    key: 'order',
    label: 'Order',
    path: '/order',
    title: 'Order a Custom Cake | The Little Apron',
    description:
      'Tell us about your cake — date, size, flavours and inspiration photos — and Cushla will come back to you with a quote. Hamilton, Waikato.',
  },
  {
    key: 'contact',
    label: 'Contact',
    path: '/contact',
    title: 'Contact | The Little Apron',
    description:
      'Get in touch with The Little Apron in Hamilton, Waikato. Send a message, phone 027 347 0648, or email hello@thelittleapron.co.nz.',
  },
  {
    key: 'blog',
    label: 'Blog',
    parent: 'our-story',
    path: '/blog',
    title: 'Stories from the Kitchen | The Little Apron',
    description:
      'Notes, bakes and behind-the-scenes from The Little Apron kitchen in Hamilton, New Zealand.',
  },
  ...posts.map(postRoute),
  {
    key: 'faqs',
    label: 'FAQs',
    path: '/faqs',
    title: 'Frequently Asked Questions | The Little Apron',
    description:
      'Lead times, flavours, collection, allergens and how ordering works — the questions we are asked most about custom cakes at The Little Apron.',
  },
  {
    key: 'terms',
    label: 'Terms & Conditions',
    path: '/terms',
    title: 'Terms & Conditions | The Little Apron',
    description:
      'Payment, collection and delivery, cancellation and refund policies for orders from The Little Apron in Hamilton, NZ.',
  },
  {
    key: 'cake-care',
    label: 'Cake Care',
    path: '/cake-care',
    title: 'Cake Care | The Little Apron',
    description:
      'How to transport, store and serve your buttercream cake, plus caring for florals and leftovers, from The Little Apron.',
  },
]

// Deliberately not in ROUTES: this keeps it out of the sitemap and out of any
// nav built by iterating routes.
export const NOT_FOUND = {
  key: 'not-found',
  path: '/404',
  title: 'Page not found | The Little Apron',
  description: 'That page has moved or never existed.',
  noindex: true,
}

export const ROUTE_BY_KEY = Object.fromEntries(ROUTES.map((r) => [r.key, r]))
export const ROUTE_BY_PATH = Object.fromEntries(ROUTES.map((r) => [r.path, r]))

// Home down to `route`, following `parent` keys: for a cake page that is
// Home > Sweet Stuff > Signature Cakes > <cake>, for a blog post
// Home > Our Story > Blog > <post>. Shared by the BreadcrumbList in
// src/lib/schema.js and the visible breadcrumb on each cake and post page, so
// the two can't disagree. Returns [] for home itself.
export function trailFor(route) {
  const trail = []
  let current = route
  while (current && current.key !== 'home') {
    trail.unshift(current)
    current = current.parent ? ROUTE_BY_KEY[current.parent] : null
  }
  return trail.length ? [ROUTE_BY_KEY.home, ...trail] : []
}

// '/Our-Story/' -> '/our-story'. '/' stays '/'.
export function normalisePath(pathname) {
  let p = pathname || '/'
  try {
    p = decodeURIComponent(p)
  } catch {
    // A malformed percent-escape isn't a route either way — fall through and
    // let the caller's ROUTE_BY_PATH lookup miss into the 404.
  }
  p = p.toLowerCase()
  if (p.length > 1) p = p.replace(/\/+$/, '')
  return p || '/'
}
