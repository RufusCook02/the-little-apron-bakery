import {
  CHOCOLATE_TYPES,
  SIG_BY_SLUG,
  fromPrice,
  sizeOption,
} from '../data/cakes.js'
import { trailFor } from '../data/routes.js'
import Img from '../components/Img.jsx'
import Accordion from '../components/Accordion.jsx'
import CakeEnquiryForm from '../components/CakeEnquiryForm.jsx'

// One page per signature cake, at /signature/<slug>. Every cake route in
// src/data/routes.js maps to this component; App passes the route in, and
// `route.cake` says which cake to show.

const panelText = {
  fontFamily: "'Mulish'",
  color: '#5e6d67',
  fontSize: 15,
  lineHeight: 1.7,
}

// The same fine print on every cake page.
const DETAILS = [
  {
    title: 'Allergens',
    content: (
      <>
        <p style={panelText}>
          Contains gluten, wheat, milk/milk products, eggs and soya. May contain
          traces of peanuts and tree nuts.
        </p>
        <p style={panelText}>
          Gluten free is available upon request, though we cannot guarantee
          coeliac allergen requests as we use our kitchen for multiple sweet
          treats that contain gluten.
        </p>
      </>
    ),
  },
  {
    title: 'Collection',
    content: (
      <p style={panelText}>
        Weekday event collection days and times are arranged via email
        communication. For weekend events, orders can be collected 8.30am – 10am
        on Saturday and Sunday. Our pick up address is 10 Rutland St, Fairview
        Downs, Hamilton. Late collection fees apply.
      </p>
    ),
  },
  {
    title: 'Disclaimer',
    content: (
      <>
        <p style={panelText}>
          Please note as each cake is custom and hand decorated, every cake is
          different! If you have a specific colour palette you'd like us to take
          into account, please email us your full name (after ordering online),
          and send through images of requested colour scheme. We will do our
          best to match this. By ordering an online cake you are agreeing to our
          full{' '}
          <a
            href="/terms"
            style={{
              color: '#4f6f66',
              fontWeight: 600,
              textDecoration: 'underline',
            }}
          >
            terms and conditions
          </a>{' '}
          including acknowledging that every cake can be slightly different
          including colour shades and piping styles. All online cake photos are
          a guide only.
        </p>
        <p style={panelText}>
          Our cakes are made out of delicious fluffy buttercream. Whilst
          delicious, butter melts! Therefore it is essential your cake is
          transported in a cooled car, and immediately placed back into the
          fridge until required. Store any leftovers in an airtight container in
          the fridge for up to 3 days.
        </p>
      </>
    ),
  },
]

// Both land on sections of /cupcakes: #themed (themed boxes) and #boxes (the
// basic boxes).
const PAIRINGS = [
  {
    title: 'Themed cupcakes',
    href: '/cupcakes#themed',
    img: '/assets/cupcakes/img-2235-close.jpg',
    alt: 'Six cupcakes swirled with blue and cream buttercream, topped with sugar seashells, starfish and pearls',
  },
  {
    title: 'Flower cupcakes',
    href: '/cupcakes#themed',
    img: '/assets/cupcakes/flowers.jpg',
    alt: 'Cupcakes piped as pink buttercream flowers with green leaves',
  },
  {
    title: 'Basic cupcakes',
    href: '/cupcakes#boxes',
    img: '/assets/cupcakes/blue-white.jpg',
    alt: 'Five cupcakes on a white plate, piped with teal and cream buttercream rosettes, blue starfish and sugar pearls',
  },
]

export default function CakePage({
  route,
  sent,
  submitting,
  submitError,
  handleSubmit,
}) {
  const cake = SIG_BY_SLUG[route.cake]
  const trail = trailFor(route)

  return (
    <div className="la-page">
      <section
        style={{
          background: 'linear-gradient(180deg,#eef7f0,#fff 420px)',
          padding: '28px 0 72px',
        }}
      >
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px' }}>
          <nav aria-label="Breadcrumb" className="la-breadcrumb">
            <ol>
              {trail.map((r, i) =>
                i < trail.length - 1 ? (
                  <li key={r.key}>
                    <a href={r.path}>{r.label}</a>
                    <span aria-hidden="true" className="la-breadcrumb-sep">
                      /
                    </span>
                  </li>
                ) : (
                  <li key={r.key} aria-current="page">
                    {r.label}
                  </li>
                ),
              )}
            </ol>
          </nav>

          <div className="la-cake">
            <div className="la-cake-photo">
              <Img
                src={cake.img}
                alt={cake.alt}
                priority
                sizes="(max-width: 900px) calc(100vw - 56px), 534px"
                style={{
                  width: '100%',
                  aspectRatio: '1/1',
                  objectFit: 'cover',
                  borderRadius: 22,
                }}
              />
            </div>

            <div className="la-cake-info">
              <h1
                style={{
                  fontFamily: "'Cormorant Garamond',serif",
                  fontWeight: 600,
                  color: '#3f5750',
                  fontSize: 'var(--fs-h1)',
                  lineHeight: 1.05,
                }}
              >
                {cake.name}
              </h1>
              <p
                style={{
                  fontFamily: "'Mulish'",
                  color: '#4f6f66',
                  fontWeight: 700,
                  fontSize: 19,
                  letterSpacing: '.04em',
                  margin: '12px 0 20px',
                }}
              >
                From ${fromPrice(cake)}
              </p>
              {cake.description.map((para) => (
                <p
                  key={para}
                  style={{
                    fontFamily: "'Mulish'",
                    color: '#52635c',
                    fontSize: 16.5,
                    lineHeight: 1.75,
                    marginBottom: 14,
                  }}
                >
                  {para}
                </p>
              ))}
              {cake.note && (
                <p
                  style={{
                    fontFamily: "'Mulish'",
                    color: '#6a7872',
                    fontSize: 14,
                    fontStyle: 'italic',
                    lineHeight: 1.65,
                    marginBottom: 14,
                  }}
                >
                  {cake.note}
                </p>
              )}
              <div style={{ marginTop: 26 }}>
                <CakeEnquiryForm
                  formName={`cake:${cake.slug}`}
                  item={cake.name}
                  sizeOptions={cake.sizes.map(sizeOption)}
                  flavours={cake.singleFlavour ? null : undefined}
                  extraSelects={
                    cake.chocolateLabel
                      ? [
                          {
                            name: 'chocolateType',
                            label: cake.chocolateLabel,
                            options: CHOCOLATE_TYPES,
                            placeholder: 'Select a chocolate…',
                            required: true,
                          },
                        ]
                      : undefined
                  }
                  idPrefix={`cake-${cake.slug}`}
                  sent={sent}
                  submitting={submitting}
                  submitError={submitError}
                  handleSubmit={handleSubmit}
                />
              </div>
            </div>

            <div className="la-cake-details">
              <Accordion items={DETAILS} label={`About the ${cake.name}`} />
            </div>
          </div>
        </div>
      </section>

      {/* PAIR IT WITH */}
      <section style={{ background: '#f3f9f3', padding: '72px 0 80px' }}>
        <div style={{ maxWidth: 1080, margin: '0 auto', padding: '0 28px' }}>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond',serif",
              fontWeight: 600,
              color: '#3f5750',
              fontSize: 'var(--fs-h2)',
              lineHeight: 1.1,
              textAlign: 'center',
              marginBottom: 36,
            }}
          >
            Pair it with
          </h2>
          <div className="la-pair-grid">
            {PAIRINGS.map((p) => (
              <div key={p.title} className="la-pair-tile card-hover-sm">
                <Img
                  src={p.img}
                  alt={p.alt}
                  sizes="(max-width: 700px) calc(100vw - 56px), 330px"
                />
                <h3
                  style={{
                    fontFamily: "'Cormorant Garamond',serif",
                    fontWeight: 600,
                    color: '#3f5750',
                    fontSize: 'var(--fs-h4)',
                    padding: '16px 20px 18px',
                  }}
                >
                  <a href={p.href} className="la-pair-link">
                    {p.title}
                  </a>
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
