// Route key -> page component. Kept out of App.jsx so the prerender script can
// import it (via entry-server.jsx) and assert it agrees with ROUTES in
// src/data/routes.js — a page added to one but not the other would otherwise be
// silently unreachable and unprerendered.

import Home from './Home.jsx'
import OurStory from './OurStory.jsx'
import SweetStuff from './SweetStuff.jsx'
import SignatureCakes from './SignatureCakes.jsx'
import CakePage from './CakePage.jsx'
import Cupcakes from './Cupcakes.jsx'
import Workshops from './Workshops.jsx'
import Gallery from './Gallery.jsx'
import Order from './Order.jsx'
import Contact from './Contact.jsx'
import Blog from './Blog.jsx'
import BlogPost from './BlogPost.jsx'
import Faqs from './Faqs.jsx'
import Terms from './Terms.jsx'
import CakeCare from './CakeCare.jsx'
import NotFound from './NotFound.jsx'
import { sig } from '../data/cakes.js'
import { posts } from '../data/blog.js'
import { cakeRouteKey, postRouteKey } from '../data/routes.js'

export const PAGES = {
  home: Home,
  'our-story': OurStory,
  'sweet-stuff': SweetStuff,
  signature: SignatureCakes,
  // One shared page component for every signature cake, keyed the same way
  // routes.js generates their routes: 'signature-blank-canvas', and so on.
  ...Object.fromEntries(sig.map((c) => [cakeRouteKey(c.slug), CakePage])),
  cupcakes: Cupcakes,
  workshops: Workshops,
  gallery: Gallery,
  order: Order,
  contact: Contact,
  blog: Blog,
  // Likewise one component for every blog post: 'blog-meet-our-baker', etc.
  ...Object.fromEntries(posts.map((p) => [postRouteKey(p.slug), BlogPost])),
  faqs: Faqs,
  terms: Terms,
  'cake-care': CakeCare,
  'not-found': NotFound,
}
