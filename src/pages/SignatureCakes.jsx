import { sig, fromPrice } from '../data/cakes.js'
import { ROUTE_BY_KEY, cakeRouteKey } from '../data/routes.js'
import Img from '../components/Img.jsx'

export default function SignatureCakes() {
  return (
    <div className="la-page">
      <section
        style={{
          background: 'linear-gradient(180deg,#eef7f0,#f6fbf3)',
          padding: '78px 0 56px',
        }}
      >
        <div
          style={{
            maxWidth: 780,
            margin: '0 auto',
            padding: '0 28px',
            textAlign: 'center',
          }}
        >
          <span
            style={{
              fontFamily: "'Mulish'",
              textTransform: 'uppercase',
              letterSpacing: '.22em',
              fontSize: 13,
              fontWeight: 700,
              color: '#6f9486',
            }}
          >
            Set pricing · Fan favourites
          </span>
          <h1
            style={{
              fontFamily: "'Cormorant Garamond',serif",
              fontWeight: 600,
              color: '#3f5750',
              fontSize: 'var(--fs-h1)',
              lineHeight: 1.05,
              margin: '14px 0 16px',
            }}
          >
            Signature cakes
          </h1>
          <p
            style={{
              fontFamily: "'Mulish'",
              color: '#5e6d67',
              fontSize: 18,
              lineHeight: 1.78,
            }}
          >
            Our most loved cake styles, ready to order and collect for any
            event. Choose your style, size, flavour and colour. We'll take care
            of the rest.
          </p>
        </div>
      </section>

      <section style={{ background: '#fff', padding: '64px 0' }}>
        <div
          className="g3"
          style={{
            maxWidth: 1180,
            margin: '0 auto',
            padding: '0 28px',
            display: 'grid',
            gridTemplateColumns: 'repeat(3,1fr)',
            gap: 28,
          }}
        >
          {sig.map((cake) => {
            const href = ROUTE_BY_KEY[cakeRouteKey(cake.slug)].path
            return (
              <div
                key={cake.slug}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: 22,
                  overflow: 'hidden',
                  background: '#f6fbf3',
                  border: '1px solid rgba(79,111,102,.12)',
                }}
              >
                <div style={{ position: 'relative' }}>
                  {/* A mouse shortcut to the same page as the name and the
                      button, so it is kept out of the tab order and the
                      accessibility tree rather than announced a third time. */}
                  <a href={href} tabIndex={-1} aria-hidden="true">
                    <Img
                      src={cake.img}
                      sizes="(max-width: 900px) 92vw, 360px"
                      alt=""
                      style={{
                        width: '100%',
                        aspectRatio: '1/1',
                        objectFit: 'cover',
                      }}
                    />
                  </a>
                  <span className="la-from-badge">From ${fromPrice(cake)}</span>
                </div>
                <div
                  style={{
                    padding: '24px 24px 26px',
                    display: 'flex',
                    flexDirection: 'column',
                    flex: 1,
                  }}
                >
                  <h2
                    style={{
                      fontFamily: "'Cormorant Garamond',serif",
                      fontWeight: 600,
                      color: '#3f5750',
                      fontSize: 'var(--fs-h3)',
                      marginBottom: 8,
                    }}
                  >
                    <a href={href}>{cake.name}</a>
                  </h2>
                  <p
                    style={{
                      fontFamily: "'Mulish'",
                      color: '#6a7872',
                      fontSize: 15,
                      lineHeight: 1.65,
                      marginBottom: 20,
                    }}
                  >
                    {cake.blurb}
                  </p>
                  <a href={href} className="btn-sm-green">
                    Order me<span className="sr-only">: {cake.name}</span>
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* INCLUDES */}
      <section style={{ background: '#dcefe2', padding: '64px 0' }}>
        <div
          style={{
            maxWidth: 900,
            margin: '0 auto',
            padding: '0 28px',
            textAlign: 'center',
          }}
        >
          <h2
            style={{
              fontFamily: "'Cormorant Garamond',serif",
              fontWeight: 600,
              color: '#3f5750',
              fontSize: 'var(--fs-h2-sm)',
              marginBottom: 26,
            }}
          >
            Every signature cake includes
          </h2>
          <div
            className="g3"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3,1fr)',
              gap: 18,
              textAlign: 'center',
            }}
          >
            <div
              style={{
                background: '#fff',
                borderRadius: 18,
                padding: '26px 18px',
              }}
            >
              <p
                style={{
                  fontFamily: "'Mulish'",
                  color: '#52635c',
                  fontSize: 15,
                  lineHeight: 1.6,
                }}
              >
                Filled &amp; decorated
                <br />
                in buttercream
              </p>
            </div>
            <div
              style={{
                background: '#fff',
                borderRadius: 18,
                padding: '26px 18px',
              }}
            >
              <p
                style={{
                  fontFamily: "'Mulish'",
                  color: '#52635c',
                  fontSize: 15,
                  lineHeight: 1.6,
                }}
              >
                Custom colour theme
                <br />
                (2–3 colours)
              </p>
            </div>
            <div
              style={{
                background: '#fff',
                borderRadius: 18,
                padding: '26px 18px',
              }}
            >
              <p
                style={{
                  fontFamily: "'Mulish'",
                  color: '#52635c',
                  fontSize: 15,
                  lineHeight: 1.6,
                }}
              >
                Smooth finish
                <br />+ simple piping
              </p>
            </div>
          </div>
          <p
            style={{
              fontFamily: "'Mulish'",
              color: '#5e6d67',
              fontSize: 15,
              marginTop: 20,
            }}
          >
            Extras quoted upon enquiry ♡ &nbsp;Florals, toppers, fillings,
            fondant and more available.
          </p>
        </div>
      </section>

      {/* BUDGET */}
      <section id="budget" style={{ background: '#fff', padding: '80px 0' }}>
        <div style={{ maxWidth: 1080, margin: '0 auto', padding: '0 28px' }}>
          <div
            style={{
              textAlign: 'center',
              maxWidth: 680,
              margin: '0 auto 44px',
            }}
          >
            <span
              style={{
                fontFamily: "'Mulish'",
                textTransform: 'uppercase',
                letterSpacing: '.22em',
                fontSize: 13,
                fontWeight: 700,
                color: '#6f9486',
              }}
            >
              On a budget?
            </span>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond',serif",
                fontWeight: 600,
                color: '#3f5750',
                fontSize: 'var(--fs-h2)',
                lineHeight: 1.1,
                margin: '12px 0 14px',
              }}
            >
              Sweet options for every budget
            </h2>
            <p
              style={{
                fontFamily: "'Mulish'",
                color: '#5e6d67',
                fontSize: 17,
                lineHeight: 1.75,
              }}
            >
              Cakes can get expensive, so we've created options to suit
              different budgets without compromising on style or taste.
            </p>
          </div>
          <div
            className="g3"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3,1fr)',
              gap: 22,
            }}
          >
            <a
              href="/cupcakes"
              className="card-hover-sm"
              style={{
                display: 'block',
                background: '#f6fbf3',
                border: '1px solid rgba(79,111,102,.12)',
                borderRadius: 20,
                padding: '34px 28px',
                textAlign: 'center',
              }}
            >
              <Img
                src="/assets/icons/cupcake.png"
                sizes="72px"
                alt=""
                style={{
                  width: 72,
                  height: 72,
                  objectFit: 'contain',
                  margin: '0 auto 16px',
                }}
              />
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond',serif",
                  fontWeight: 600,
                  color: '#3f5750',
                  fontSize: 'var(--fs-h4)',
                  marginBottom: 8,
                }}
              >
                Cupcakes
              </h3>
              <p
                style={{
                  fontFamily: "'Mulish'",
                  color: '#6a7872',
                  fontSize: 14.5,
                  lineHeight: 1.6,
                }}
              >
                Boxes of 6, 12 or 24. A sweet option on its own or alongside a
                cake.
              </p>
            </a>
            <a
              href="/workshops"
              className="card-hover-sm"
              style={{
                display: 'block',
                background: '#f6fbf3',
                border: '1px solid rgba(79,111,102,.12)',
                borderRadius: 20,
                padding: '34px 28px',
                textAlign: 'center',
              }}
            >
              <Img
                src="/assets/icons/piping.png"
                sizes="72px"
                alt=""
                style={{
                  width: 72,
                  height: 72,
                  objectFit: 'contain',
                  margin: '0 auto 16px',
                }}
              />
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond',serif",
                  fontWeight: 600,
                  color: '#3f5750',
                  fontSize: 'var(--fs-h4)',
                  marginBottom: 8,
                }}
              >
                Workshops
              </h3>
              <p
                style={{
                  fontFamily: "'Mulish'",
                  color: '#6a7872',
                  fontSize: 14.5,
                  lineHeight: 1.6,
                }}
              >
                Enjoy DIY? Hands-on classes to learn the art of baking and
                decorating.
              </p>
            </a>
            <a
              href={ROUTE_BY_KEY[cakeRouteKey('blank-canvas')].path}
              className="card-hover-sm"
              style={{
                display: 'block',
                background: '#f6fbf3',
                border: '1px solid rgba(79,111,102,.12)',
                borderRadius: 20,
                padding: '34px 28px',
                textAlign: 'center',
              }}
            >
              <Img
                src="/assets/icons/slice.png"
                sizes="72px"
                alt=""
                style={{
                  width: 72,
                  height: 72,
                  objectFit: 'contain',
                  margin: '0 auto 16px',
                }}
              />
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond',serif",
                  fontWeight: 600,
                  color: '#3f5750',
                  fontSize: 'var(--fs-h4)',
                  marginBottom: 8,
                }}
              >
                Canvas Cake
              </h3>
              <p
                style={{
                  fontFamily: "'Mulish'",
                  color: '#6a7872',
                  fontSize: 14.5,
                  lineHeight: 1.6,
                }}
              >
                A simple, yet tasty cake starting from $40 with room to add your
                creative flair.
              </p>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
