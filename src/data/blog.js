// The blog's posts: everything about a post except its body. Read by
// src/data/routes.js (one route per post), the /blog index cards, each post's
// page and the BlogPosting structured data.
//
// Plain JS on purpose: routes.js imports this, and scripts/screenshot.mjs
// imports routes.js under plain Node, which can't parse JSX. The bodies, which
// are JSX, live in src/data/blog-posts.jsx, keyed by the same slug.
//
// Every word here is Cushla's, from her August 2026 change doc, apart from
// `description` (the meta description, drafted from the post) and `alt`.
// There are deliberately no dates, read times or categories: she didn't give
// any, and a made-up publish date is exactly the kind of thing that ends up in
// structured data. Listed in the order the doc gives them: without dates
// there is no newest-first.

export const posts = [
  {
    slug: 'meet-our-baker',
    title: "Meet our baker: Cushla's full journey to The Little Apron",
    description:
      'Cushla shares the story behind The Little Apron: a little red apron, a mint green stand mixer, The Sugar Shed, CushsCreations and a new chapter.',
    excerpt:
      'I\'ve been wanting to share a little more about the story behind this brand, because while my "Our Story" page gives you a glimpse into my journey, there\'s so much more to the story.',
    img: '/assets/story/little-apron.jpg',
    alt: 'Cushla in her Little Apron in the kitchen, beside her mint green stand mixer',
    // Her face sits near the top of a portrait photo; a centred crop cuts it.
    imgPosition: 'center 18%',
    // The post is signed by Cushla, so she is its author. The others aren't
    // signed and fall back to the business.
    author: 'Cushla',
  },
  {
    slug: 'american-vs-swiss-meringue-buttercream',
    title: 'American buttercream vs Swiss meringue buttercream',
    description:
      'American buttercream or Swiss meringue buttercream? How each is made, how they taste and finish, and why Swiss meringue is our favourite.',
    excerpt:
      "When it comes to choosing the perfect cake, it's not just the cake itself that plays a part. It's also the buttercream.",
    img: '/assets/signature/vintage-white.jpg',
    alt: 'A peach buttercream cake with vintage shell piping around the top and base and a frilled border with pearls',
    imgPosition: 'center 55%',
  },
  {
    slug: 'cutting-cake-made-easy',
    title: 'Cutting cake, made easy',
    description:
      'How to cut a tall cake into neat, even slices: the right knife, the right temperature, and the column method for serving a crowd.',
    excerpt:
      "You've ordered the cake, it's looking beautiful, and now comes the moment everyone has been waiting for… cutting the cake!",
    img: '/assets/cakes/chocolate.jpg',
    alt: 'A tall chocolate drip cake topped with chocolates and a Happy Birthday topper',
    imgPosition: 'center 40%',
  },
]

export const POST_BY_SLUG = Object.fromEntries(posts.map((p) => [p.slug, p]))
