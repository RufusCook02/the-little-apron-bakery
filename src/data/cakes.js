// Signature cakes: the single source of truth for every place a cake appears.
//
// Read by the /signature listing, the Home preview (`sigPreview`), each cake's
// own page at /signature/<slug> (routes are generated from this list in
// src/data/routes.js), and the Product structured data in src/lib/schema.js.
// Plain JS with no JSX, because scripts/screenshot.mjs imports routes.js (and
// so this file) straight into Node.
//
// Order matters: it is the order of the /signature grid, three to a row.
//
// Prices are confirmed by Cushla, so they may go into structured data. A size
// with `from: true` is a starting price, not a fixed one (Mini Me): the schema
// then emits `lowPrice` only.
//
// `description` is each cake page's copy, one string per paragraph. `blurb` is
// the shorter line on the /signature card. `note` is the small "*Please note"
// line under the description, where Cushla gave one.
//
// Two optional fields change the enquiry form on that cake's page.
// `chocolateLabel` adds a required white/milk/dark chocolate select with that
// label, and `singleFlavour` leaves out the cake flavour select.

const FULLY_CUSTOMISABLE =
  'This cake is fully customisable. Choose your favourite cake flavour and colour scheme to match your vision.'

const VINTAGE_NOTE =
  '*Please note that no two vintage cakes are the same, if you have specific piping styles you would like, please send inspiration picture post ordering.'

export const CHOCOLATE_TYPES = [
  'White chocolate',
  'Milk chocolate',
  'Dark chocolate',
]

export const sig = [
  {
    slug: 'blank-canvas',
    name: 'Blank Canvas',
    img: '/assets/signature/canvas.jpg',
    alt: 'A tall cake smoothly finished in plain white buttercream',
    blurb: 'The perfect cake for DIYers or little kitchen helpers.',
    description: [
      "The perfect cake for DIYers or little kitchen helpers. It's the cake made for creativity, freedom and a little fun to make it just the way you want it.",
      "Choose your favourite cake flavour and base colour, then let your imagination take over as you add the finishing touches to create a masterpiece that's uniquely yours.",
    ],
    sizes: [
      { label: '4" 2 layered', price: 40 },
      { label: '4" 4 layered', price: 60 },
      { label: '6" 2 layered', price: 75 },
      { label: '6" 4 layered', price: 100 },
      { label: '8"', price: 220 },
    ],
  },
  {
    slug: 'unicorn',
    name: 'Unicorn',
    img: '/assets/signature/unicorn-white.jpg',
    alt: 'A tall white cake with a gold unicorn horn and ears, closed eyelashes and a mane of pink, lilac, blue and yellow piped buttercream',
    blurb: 'A little magic, a lot of sweetness and a touch of sparkle.',
    description: [
      'A little magic, a lot of sweetness and a touch of sparkle. Paired with an edible horn and ears, the kids go crazy for this classic.',
      "With dreamy colours and whimsical details, this cake is the perfect pairing for the fantasy lover. It's a playful cake that's as lovely to look at as it is to eat.",
      FULLY_CUSTOMISABLE,
    ],
    sizes: [
      { label: '4" 4 layered', price: 115 },
      { label: '6" 4 layered', price: 190 },
      { label: '8" 4 layered', price: 240 },
    ],
  },
  {
    slug: 'vintage-frills',
    name: 'Vintage Frills',
    img: '/assets/signature/vintage-white.jpg',
    alt: 'A peach buttercream cake with vintage shell piping around the top and base and a frilled border with pearls',
    blurb: 'Timeless charm meets deliciousness.',
    description: [
      "Timeless charm meets deliciousness. A popular cake to match the party, whether it's a classic theme, or needs to match the colour of the outfit - goes with anything.",
      'Inspired by classic vintage piping and delicate details, this cake has been a fan favourite for any event - gender reveal, 21st, wedding, shared lunch, Christmas and more.',
      FULLY_CUSTOMISABLE,
    ],
    note: VINTAGE_NOTE,
    sizes: [
      { label: '4" 4 layered', price: 100 },
      { label: '6" 4 layered', price: 170 },
      { label: '8" 4 layered', price: 215 },
    ],
  },
  {
    slug: 'drip',
    name: 'Drip',
    img: '/assets/signature/drip.jpg',
    alt: 'A tall white cake with a dark chocolate ganache drip, topped with gold spheres, chocolates and a gold "21" topper',
    blurb: 'Topped with a creamy, decadent ganache drip.',
    description: [
      'Topped with a creamy, decadent ganache drip, this cake is the perfect combination of fluffy cake, rich chocolate and elegant details of your choice.',
      'This cake is fully customisable. Choose your favourite cake and ganache flavour, as well as the icing colour to match your vision.',
    ],
    chocolateLabel: 'Ganache type',
    note: '*Please note some toppings are extra, so send inspiration pictures and we can discuss your topping preferences.',
    sizes: [
      { label: '4" 4 layered', price: 105 },
      { label: '6" 4 layered', price: 180 },
      { label: '8" 4 layered', price: 210 },
    ],
  },
  {
    slug: 'heart-buttercream',
    name: 'Heart & Buttercream',
    img: '/assets/signature/heart-buttercream-white.jpg',
    alt: 'A cream buttercream cake with a ring of pink piped shells on top and little pink hearts piped around the sides',
    blurb: 'Bold, romantic and made to make a statement.',
    description: [
      'Bold, romantic and made to make a statement. With its charming heart shapes and beautifully piped details, this cake is a sweet way to celebrate someone special.',
      FULLY_CUSTOMISABLE,
    ],
    sizes: [
      { label: '4" 4 layered', price: 100 },
      { label: '6" 4 layered', price: 170 },
      { label: '8" 4 layered', price: 215 },
    ],
  },
  {
    slug: 'willy-wonka',
    name: 'Willy Wonka',
    img: '/assets/signature/willy-wonka.jpg',
    alt: 'A tall chocolate buttercream cake with a chocolate ganache drip, piled with chocolates and a "Happy Birthday" topper',
    blurb: 'For the chocolate lovers and those with the ultimate sweet tooth.',
    description: [
      'For the chocolate lovers and those with the ultimate sweet tooth.',
      "Rich, chocolatey and full of indulgence, Willy Wonka is a delightful treat for anyone who believes there's no such thing as too much chocolate.",
      "This cake is customisable. You have the chance to choose your chocolate type. If you or someone has a type of chocolate they adore, let us know and we'll do our best to add it to the creation.",
    ],
    chocolateLabel: 'Chocolate type',
    singleFlavour: true,
    sizes: [
      { label: '4" 4 layered', price: 120 },
      { label: '6" 4 layered', price: 190 },
      { label: '8" 4 layered', price: 225 },
    ],
  },
  {
    slug: 'floral',
    name: 'Floral',
    img: '/assets/signature/floral.jpg',
    alt: 'A cream buttercream cake flecked with gold leaf, crowned with fresh dahlias, daisies, lavender and dried orange slices',
    blurb: 'Buttercream finished with a crown of fresh seasonal blooms.',
    description: [
      'A beautiful arrangement of flowers as you wish (edible or not) and in your chosen colour scheme. It can have more or fewer flowers than pictured, depending on your vision.',
      FULLY_CUSTOMISABLE,
    ],
    sizes: [
      { label: '4" 4 layered', price: 110 },
      { label: '6" 4 layered', price: 180 },
      { label: '8" 4 layered', price: 225 },
    ],
  },
  {
    slug: 'vintage-bow',
    name: 'Vintage Bow',
    img: '/assets/signature/vintage-bow-white.jpg',
    alt: 'A cream buttercream cake with vintage piping, sugar pearls, a white satin ribbon bow and a pink candle',
    blurb: 'Sweet, delicate and effortlessly cute.',
    description: [
      'Sweet, delicate and effortlessly cute.',
      'With beautiful vintage-inspired piping and some added bows, this cake is dressed to impress while remaining irresistibly sweet.',
      'Make it completely your own by choosing your cake colour, piping shades, and ribbon colour. Keep it soft or mix and match your colours for something bolder.',
    ],
    note: VINTAGE_NOTE,
    sizes: [
      { label: '4" 4 layered', price: 105 },
      { label: '6" 4 layered', price: 175 },
      { label: '8" 4 layered', price: 220 },
    ],
  },
  {
    slug: 'mini-me',
    name: 'Mini Me',
    img: '/assets/signature/mini-me-white.jpg',
    alt: 'A small, tall white buttercream cake with a ring of pink piped shells on top and pink piped hearts',
    blurb: 'A little cake with a lot of personality designed how you wish.',
    description: [
      'A little cake with a lot of personality designed how you wish.',
      'Inspired by your favourite details and made just for the smaller occasions. Mini Me is perfect as a cake smash cake, gender reveal, intimate family dinner or the last minute sweet treat.',
      'Make it completely your own by choosing your cake colour, piping shades, and finer details, like sprinkles, piping styles etc.',
    ],
    note: '*Please note this cake is our smallest size though it is taller in height. Recommended serving size is about 4 people.',
    sizes: [{ label: '4" (serves about 4)', price: 50, from: true }],
  },
]

export const sigPreview = sig.slice(0, 4)

export const SIG_BY_SLUG = Object.fromEntries(sig.map((c) => [c.slug, c]))

// The lowest price, as a number: what "From $X" shows.
export const fromPrice = (cake) => Math.min(...cake.sizes.map((s) => s.price))

// One size as it reads in the enquiry form's select and in the email,
// e.g. '6" 4 layered – $170', or '4" (serves about 4) – from $50'.
export const sizeOption = (size) =>
  `${size.label} – ${size.from ? 'from ' : ''}$${size.price}`
