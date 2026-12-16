// schema.org JSON-LD, baked into the prerendered head by src/lib/head.js.
//
// Ground rule: everything here comes from facts already published on the site.
// No invented address, opening hours, ratings or reviews, and nothing marked
// `unconfirmed` in the source data — structured data is a stronger claim than
// body copy, and a wrong one is worse than a missing one.

import {
  SITE,
  ROUTES,
  ROUTE_BY_KEY,
  cakeRouteKey,
  trailFor,
} from '../data/routes.js'
import { SOCIALS } from '../data/socials.js'
import { sig, SIG_BY_SLUG } from '../data/cakes.js'
import { faqs } from '../data/faqs.jsx'
import { POST_BY_SLUG } from '../data/blog.js'

const abs = (path) => `${SITE.origin}${path}`
const ORG_ID = `${SITE.origin}/#organization`

// Deliberately Organization, not LocalBusiness/Bakery. LocalBusiness needs a
// street address and opening hours to be eligible for a local rich result, and
// neither exists — the site says only "based in Waikato". Upgrading the @type
// and adding `address.streetAddress` + `openingHoursSpecification` is the only
// change needed if Cushla is ever happy to publish them.
function organization() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE.name,
    url: SITE.origin,
    logo: abs('/assets/logo-landscape.png'),
    description:
      'Handmade custom cakes, cupcakes and cake decorating workshops in Hamilton, Waikato, New Zealand.',
    email: 'hello@thelittleapron.co.nz',
    telephone: '+64273470648',
    founder: { '@type': 'Person', name: 'Cushla' },
    // City and region are stated on the site; street address is not, so it is
    // omitted rather than guessed.
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Hamilton',
      addressRegion: 'Waikato',
      addressCountry: 'NZ',
    },
    areaServed: { '@type': 'City', name: 'Hamilton' },
    sameAs: [SOCIALS.instagram.url, SOCIALS.facebook.url, SOCIALS.tiktok.url],
  }
}

function website() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE.origin}/#website`,
    url: SITE.origin,
    name: SITE.name,
    inLanguage: 'en-NZ',
    publisher: { '@id': ORG_ID },
  }
}

// Home > Sweet Stuff > Signature Cakes (> <cake>), following the site's real
// structure via the optional `parent` key in routes.js.
function breadcrumbs(route) {
  const items = trailFor(route)
  if (!items.length) return null
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((r, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: r.label,
      item: abs(r.path),
    })),
  }
}

// One Product per cake. The same @id on /signature (all nine) and on the
// cake's own page, so a crawler reads them as one product, not two.
function cakeProduct(cake) {
  const prices = cake.sizes.map((s) => s.price)
  const low = Math.min(...prices)
  const high = Math.max(...prices)
  // A "from" price (Mini Me) is a starting point, not a ceiling, so it never
  // gets a highPrice. Nor does a single tier: low === high would assert a
  // fixed price.
  const isRange = high > low && !cake.sizes.some((s) => s.from)
  const url = abs(ROUTE_BY_KEY[cakeRouteKey(cake.slug)].path)
  return {
    '@type': 'Product',
    '@id': `${url}#product`,
    name: cake.name,
    url,
    description: cake.description.join(' '),
    image: abs(cake.img),
    brand: { '@type': 'Brand', name: SITE.name },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'NZD',
      lowPrice: low,
      ...(isRange ? { highPrice: high } : {}),
      offerCount: prices.length,
      availability: 'https://schema.org/InStock',
      seller: { '@id': ORG_ID },
    },
  }
}

function faqPage() {
  const answerable = faqs.filter((f) => !f.unconfirmed)
  return {
    '@type': 'FAQPage',
    mainEntity: answerable.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.schemaAnswer ?? f.a,
      },
    })),
  }
}

// One BlogPosting per post page. Deliberately no datePublished/dateModified:
// the posts have no published date, and a build date or a guessed one would be
// a false claim. Neither schema.org nor Google's Article guidelines require any
// property (dates are only "recommended"), so the type stays valid without
// them; if Cushla ever gives dates, add them to src/data/blog.js and here.
// Author is Cushla only where the post is signed by her; otherwise the
// business, which publishes it either way.
function blogPosting(route) {
  const post = POST_BY_SLUG[route.post]
  const url = abs(route.path)
  return {
    '@type': 'BlogPosting',
    '@id': `${url}#post`,
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: url,
    image: abs(post.img),
    inLanguage: 'en-NZ',
    author: post.author
      ? { '@type': 'Person', name: post.author }
      : { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
  }
}

// Returns the JSON-LD graph for a route, or null if there's nothing to emit.
export function schemaFor(route) {
  const graph = [organization(), website()]

  const crumbs = breadcrumbs(route)
  if (crumbs) graph.push(crumbs)

  if (route.key === 'signature') graph.push(...sig.map(cakeProduct))
  if (route.cake) graph.push(cakeProduct(SIG_BY_SLUG[route.cake]))
  if (route.post) graph.push(blogPosting(route))
  if (route.key === 'faqs') graph.push(faqPage())

  return { '@context': 'https://schema.org', '@graph': graph }
}

// A JSON-LD payload is inert data, but "</script>" inside it would still end
// the script element early — escaping "<" is what prevents that.
export function schemaJson(route) {
  return JSON.stringify(schemaFor(route)).replace(/</g, '\\u003c')
}

// Every indexable route carries the graph; the 404 doesn't need one.
export function hasSchema(route) {
  return !route.noindex && ROUTES.some((r) => r.key === route.key)
}
