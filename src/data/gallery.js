// Every photo on /gallery, in display order, plus the curated subset the
// "Get inspired" slider shows on /sweet-stuff.
//
// Deliberately flat: no categories and no filter UI. Filtering would be client
// state, which means the prerendered HTML either ships every photo and hides
// most of them with JS — the opposite of what prerendering is for — or ships
// one category and hides the rest from crawlers entirely. If grouping is ever
// wanted, add real <h2> sections with every photo still in the DOM.
//
// Fields:
//   src      - literal /assets path, as everywhere else on this site. Must be
//              a key in image-manifest.json or `npm run check-images` fails.
//   alt      - content, not decoration: describe the cake. Written from the
//              actual photo, never guessed from the filename. Where a cake
//              carries someone's name, say "a name plaque" rather than the name.
//   featured - optional, picks the photo for the /sweet-stuff slider.
//   focus    - optional `object-position`, for a subject that sits off-centre
//              and would lose its top to the 4:5 tile crop.

// NOTE: for now the gallery shows only Cushla's photos on the white satin
// backdrop — the `-white` Photoroom versions in /assets/gallery/, plus the two
// Signature photos already shot on it. Her other photos (garden, fence and deck
// backdrops, and the cupcakes) stay in the repo, unused here, until she picks
// the final set. Two Signature files are deliberately absent:
// signature/drip.jpg and signature/floral.jpg are byte-identical copies of
// gallery/img-3490-white.jpg and gallery/img-1782-white.jpg. Adding a photo is
// a new entry here plus `npm run optimize-images`.
export const gallery = [
  {
    src: '/assets/gallery/img-1782-white.jpg',
    alt: 'Tall buttercream cake flecked with gold leaf, crowned with dahlias, daisies, lavender and dried orange slices',
    featured: true,
  },
  {
    src: '/assets/gallery/img-2124-white.jpg',
    alt: 'Vintage-style pink cake with coral piped shells, yellow trim, lilac ribbon bows and "Miss to Mrs" on top',
    featured: true,
  },
  {
    src: '/assets/gallery/img-3490-white.jpg',
    alt: 'White cake with a dark chocolate drip, rose-gold spheres, gold-wrapped chocolates and a gold "21" topper',
    focus: '50% 20%',
    featured: true,
  },
  {
    src: '/assets/gallery/img-7636-white.jpg',
    alt: 'Cream cake brushed with pink, topped with dried flowers, pale foliage and two pink macarons',
    featured: true,
  },
  {
    src: '/assets/gallery/img-2807-white.jpg',
    alt: 'Unicorn cake with a gold horn and ears, sleepy eyelashes and a mane of pastel buttercream rosettes',
    featured: true,
  },
  {
    src: '/assets/gallery/img-2616-white.jpg',
    alt: 'Three-tier wedding cake in ridged white buttercream with dried flower sprays and a gold "Mr & Mrs" name topper',
    featured: true,
  },
  {
    src: '/assets/gallery/img-1734-white.jpg',
    alt: 'Ocean-themed cake with blue piped waves, white chocolate shells and pearls, and a "21" on top',
    featured: true,
  },
  {
    src: '/assets/gallery/photoroom-20260527-180800-white.jpg',
    alt: 'Baby shower cake with a yellow drip, honeycomb, little bees, "Baby Bean" lettering and a "Hello baby" cloud topper',
    featured: true,
  },
  {
    src: '/assets/gallery/img-5697-white.jpg',
    alt: 'White buttercream cake with a sweep of gold leaf, topped with greenery, bunny-tail grass and two macarons',
  },
  {
    src: '/assets/gallery/img-3213-white.jpg',
    alt: 'Princess cake with a pink drip over peach and cream buttercream, a silver tiara, princess toppers and a glitter number 5',
    focus: '50% 35%',
  },
  {
    src: '/assets/gallery/img-6883-white.jpg',
    alt: 'Semi-naked cake with a piped buttercream border, its top filled with colourful edible flowers',
  },
  {
    src: '/assets/gallery/img-5312-white.jpg',
    alt: 'Chocolate drip cake piled with chocolates, biscuits and honeycomb shards, with a gold "Happy 40th" topper',
  },
  {
    src: '/assets/gallery/img-2605-white.jpg',
    alt: 'Tall teal cake dotted with white pearls, with "Happy Birthday" in white script and a crescent of dried flowers',
  },
  {
    src: '/assets/gallery/3559d8a5-white.jpg',
    alt: 'Pink cake with a white chocolate drip, fresh flowers, macarons, miniature spirit bottles and a glitter "Happy Birthday" topper',
    focus: '50% 45%',
  },
  {
    src: '/assets/gallery/img-2796-white.jpg',
    alt: 'Bright green Minecraft-themed cake with a black creeper face and game figures on piped buttercream grass',
  },
  {
    src: '/assets/gallery/img-5701-white.jpg',
    alt: 'Rainbow watercolour cake with a white drip, pink butterflies, macarons, a name plaque and a "Happy Birthday" topper',
    focus: '50% 20%',
  },
  {
    src: '/assets/signature/willy-wonka.jpg',
    alt: 'Chocolate drip cake topped with chocolate bars, truffles and gold sparklers, with a silver "Happy Birthday" topper',
  },
  {
    src: '/assets/gallery/img-3496-white.jpg',
    alt: 'Cream-iced cake with chopped nuts, seeds and orange fruit pieces, lettered "Happy Bday Bro" in orange',
  },
  {
    src: '/assets/gallery/img-8462-white.jpg',
    alt: 'White cake with a dark chocolate drip and crushed chocolate, ringed with chocolate buttercream swirls and chocolate balls',
  },
  {
    src: '/assets/gallery/img-2439-white.jpg',
    alt: 'Lemon meringue cake covered in swirled, toasted meringue and topped with three dried lemon slices',
  },
  {
    src: '/assets/signature/canvas.jpg',
    alt: 'Smooth white buttercream cake, left plain and ready to top',
  },
]

// The slider on /sweet-stuff. An explicit flag rather than `gallery.slice(0, n)`
// (the `sigPreview` pattern in cakes.js) because the strongest photos are a
// curation decision, not whichever ones happen to come first.
export const inspired = gallery.filter((photo) => photo.featured)
