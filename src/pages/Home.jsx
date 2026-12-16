import { sigPreview, fromPrice } from '../data/cakes.js'
import { ROUTE_BY_KEY, cakeRouteKey } from '../data/routes.js'
import WaveDivider from '../components/WaveDivider.jsx'
import Img from '../components/Img.jsx'

export default function Home() {
  return (
    <div className="la-page">
      {/* HERO */}
      <section
        style={{
          background: 'linear-gradient(180deg,#eef7f0 0%,#f6fbf3 100%)',
          padding: '80px 0 90px',
        }}
      >
        <div
          className="g2"
          style={{
            maxWidth: 1200,
            margin: '0 auto',
            padding: '0 28px',
            display: 'grid',
            gridTemplateColumns: '1.05fr .95fr',
            gap: 60,
            alignItems: 'center',
          }}
        >
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                marginBottom: 26,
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
                Handmade with love
              </span>
            </div>
            <h1
              style={{
                fontFamily: "'Cormorant Garamond',serif",
                fontWeight: 600,
                color: '#3f5750',
                fontSize: 'var(--fs-display)',
                lineHeight: 1.02,
                letterSpacing: '.005em',
              }}
            >
              <span style={{ display: 'block' }}>Sweet stuff</span>
              <span style={{ display: 'block' }}>for life's</span>
              <span style={{ display: 'block' }}>
                sweetest <em style={{ color: '#7fa99a' }}>moments</em>
              </span>
            </h1>
            <p
              style={{
                fontFamily: "'Mulish'",
                color: '#5e6d67',
                fontSize: 18,
                lineHeight: 1.7,
                maxWidth: 440,
                margin: '26px 0 30px',
              }}
            >
              Handcrafted cakes and cupcakes, made with love to brighten smiles
              and satisfy a sweet tooth.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
              <a href="/signature" className="btn-primary">
                View signature cakes
              </a>
              <a href="/order" className="btn-outline">
                Enquire about a custom cake
              </a>
            </div>
          </div>
          <div style={{ position: 'relative' }}>
            <div
              style={{
                position: 'absolute',
                // Was -14px on the right, i.e. outside the column. At 390px
                // that cleared the viewport edge by about 6px.
                inset: '-24px 0 auto auto',
                width: 'auto',
                zIndex: 2,
                transform: 'rotate(-4deg)',
              }}
            >
              <Img
                src="/assets/bow.png"
                sizes="82px"
                alt=""
                style={{ width: 82, height: 'auto' }}
              />
            </div>
            <div
              style={{
                borderRadius: '24px 24px 220px 220px',
                overflow: 'hidden',
                boxShadow: '0 30px 60px -28px rgba(79,111,102,.4)',
                border: '8px solid #fff',
              }}
            >
              <Img
                src="/assets/brand-mixer.png"
                sizes="(max-width: 900px) 92vw, 500px"
                priority
                alt="The Little Apron mixer and cake"
                style={{
                  width: '100%',
                  aspectRatio: '1/1',
                  objectFit: 'cover',
                }}
              />
            </div>
            <div
              style={{
                position: 'absolute',
                bottom: 18,
                left: -18,
                background: '#fff',
                borderRadius: 16,
                padding: '14px 20px',
                boxShadow: '0 16px 30px -16px rgba(79,111,102,.5)',
                fontFamily: "'Caveat',cursive",
                color: '#7fa99a',
                fontSize: 20,
                fontWeight: 600,
                transform: 'rotate(-3deg)',
              }}
            >
              made fresh, just for you
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE: six identical copies, scrolled one copy-width per loop (the
          mechanics are .la-marquee in index.css). Six keeps the strip full on
          viewports up to ~4400px wide. Only the first copy is read out.
          `--marquee-copies` must match the array length. */}
      <div
        className="la-marquee"
        style={{
          background: '#4f6f66',
          color: '#cfe9d8',
          padding: '14px 0',
        }}
      >
        <div
          className="la-marquee-track"
          style={{
            '--marquee-copies': 6,
            fontFamily: "'Cormorant Garamond',serif",
            fontStyle: 'italic',
            fontSize: 22,
            letterSpacing: '.06em',
          }}
        >
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} aria-hidden={i > 0 ? 'true' : undefined}>
              Freshly baked&nbsp;·&nbsp;Handmade with love&nbsp;·&nbsp;Custom
              cakes&nbsp;·&nbsp;Cupcakes&nbsp;·&nbsp;Workshops&nbsp;·&nbsp;Hamilton
              NZ&nbsp;·
            </span>
          ))}
        </div>
      </div>

      {/* SIGNATURE PREVIEW */}
      <section style={{ background: '#fff', padding: '90px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 28px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: 18,
              marginBottom: 42,
            }}
          >
            <div>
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
                Our most-loved
              </span>
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond',serif",
                  fontWeight: 600,
                  color: '#3f5750',
                  fontSize: 'var(--fs-h2)',
                  lineHeight: 1.1,
                  marginTop: 12,
                }}
              >
                Signature cakes
              </h2>
            </div>
            <a href="/signature" className="text-link-green">
              View all signature designs →
            </a>
          </div>
          <div
            className="g4"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4,1fr)',
              gap: 22,
            }}
          >
            {sigPreview.map((cake) => (
              <a
                key={cake.slug}
                href={ROUTE_BY_KEY[cakeRouteKey(cake.slug)].path}
                className="card-hover"
                style={{
                  display: 'block',
                  borderRadius: 18,
                  overflow: 'hidden',
                  background: '#f3f9f3',
                  border: '1px solid rgba(79,111,102,.1)',
                }}
              >
                <Img
                  src={cake.img}
                  sizes="(max-width: 900px) 45vw, 270px"
                  // The name is right below, inside the same link, so the
                  // photo would only repeat it.
                  alt=""
                  style={{
                    width: '100%',
                    aspectRatio: '4/5',
                    objectFit: 'cover',
                  }}
                />
                <div style={{ padding: '18px 20px' }}>
                  <h3
                    style={{
                      fontFamily: "'Cormorant Garamond',serif",
                      fontWeight: 600,
                      color: '#3f5750',
                      fontSize: 'var(--fs-h4)',
                    }}
                  >
                    {cake.name}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Mulish'",
                      color: '#7fa99a',
                      fontWeight: 700,
                      fontSize: 14,
                      letterSpacing: '.04em',
                      marginTop: 4,
                    }}
                  >
                    From ${fromPrice(cake)}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Wave: white → sage */}
      <WaveDivider background="#ffffff" fill="#f3f9f3" stroke="#7fa99a" />

      {/* WHAT WE OFFER */}
      <section style={{ background: '#f3f9f3', padding: '90px 0' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 28px' }}>
          <div
            style={{
              textAlign: 'center',
              maxWidth: 680,
              margin: '0 auto 56px',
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
              What we offer
            </span>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond',serif",
                fontWeight: 600,
                color: '#3f5750',
                fontSize: 'var(--fs-h2)',
                lineHeight: 1.12,
                margin: '14px 0 18px',
              }}
            >
              More than just cake
            </h2>
            <p
              style={{
                fontFamily: "'Mulish'",
                color: '#5e6d67',
                fontSize: 17,
                lineHeight: 1.75,
              }}
            >
              At The Little Apron, baking is creativity, taste, joy and bringing
              people together. What makes it even more special is the smile on
              the birthday child's face upon pick-up.
            </p>
          </div>
          <div
            className="g3"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3,1fr)',
              gap: 26,
            }}
          >
            <a
              href="/order"
              className="card-hover"
              style={{
                display: 'block',
                background: '#fff',
                border: '1px solid rgba(79,111,102,.12)',
                borderRadius: 20,
                padding: '40px 30px',
                textAlign: 'center',
              }}
            >
              <Img
                src="/assets/icons/cake.png"
                sizes="96px"
                alt=""
                style={{
                  width: 96,
                  height: 96,
                  objectFit: 'contain',
                  margin: '0 auto 22px',
                }}
              />
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond',serif",
                  fontWeight: 600,
                  color: '#3f5750',
                  fontSize: 'var(--fs-h3)',
                  marginBottom: 10,
                }}
              >
                Custom Cakes
              </h3>
              <p
                style={{
                  fontFamily: "'Mulish'",
                  color: '#6a7872',
                  fontSize: 15.5,
                  lineHeight: 1.7,
                }}
              >
                Beautifully designed cakes tailored to your celebration.
              </p>
            </a>
            <a
              href="/cupcakes"
              className="card-hover"
              style={{
                display: 'block',
                background: '#fff',
                border: '1px solid rgba(79,111,102,.12)',
                borderRadius: 20,
                padding: '40px 30px',
                textAlign: 'center',
              }}
            >
              <Img
                src="/assets/icons/cupcake.png"
                sizes="96px"
                alt=""
                style={{
                  width: 96,
                  height: 96,
                  objectFit: 'contain',
                  margin: '0 auto 22px',
                }}
              />
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond',serif",
                  fontWeight: 600,
                  color: '#3f5750',
                  fontSize: 'var(--fs-h3)',
                  marginBottom: 10,
                }}
              >
                Cupcakes
              </h3>
              <p
                style={{
                  fontFamily: "'Mulish'",
                  color: '#6a7872',
                  fontSize: 15.5,
                  lineHeight: 1.7,
                }}
              >
                Perfect for parties, gifts, or simply treating yourself.
              </p>
            </a>
            <a
              href="/workshops"
              className="card-hover"
              style={{
                display: 'block',
                background: '#fff',
                border: '1px solid rgba(79,111,102,.12)',
                borderRadius: 20,
                padding: '40px 30px',
                textAlign: 'center',
              }}
            >
              <Img
                src="/assets/icons/whisk.png"
                sizes="96px"
                alt=""
                style={{
                  width: 96,
                  height: 96,
                  objectFit: 'contain',
                  margin: '0 auto 22px',
                }}
              />
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond',serif",
                  fontWeight: 600,
                  color: '#3f5750',
                  fontSize: 'var(--fs-h3)',
                  marginBottom: 10,
                }}
              >
                Workshops
              </h3>
              <p
                style={{
                  fontFamily: "'Mulish'",
                  color: '#6a7872',
                  fontSize: 15.5,
                  lineHeight: 1.7,
                }}
              >
                Hands-on classes to learn the art of baking and decorating.
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* Wave: sage → dark green */}
      <WaveDivider background="#f3f9f3" fill="#4f6f66" stroke="#b9e5ca" />

      {/* QUOTE BANNER */}
      <section style={{ background: '#4f6f66', padding: '34px 0' }}>
        <div
          style={{
            maxWidth: 680,
            margin: '0 auto',
            padding: '0 32px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontFamily: "'Caveat',cursive",
              color: '#b9e5ca',
              fontSize: 46,
              lineHeight: 0.4,
              height: 18,
            }}
          >
            "
          </div>
          <p
            style={{
              fontFamily: "'Cormorant Garamond',serif",
              fontStyle: 'italic',
              color: '#eaf6ee',
              fontSize: 'clamp(17px,2vw,21px)',
              lineHeight: 1.5,
            }}
          >
            Every cake is designed to make a celebration feel a little more
            special. Birthdays, weddings, gender reveals, baby showers — you
            name it, we have cake for it.
          </p>
          <p
            style={{
              fontFamily: "'Caveat',cursive",
              color: '#b9e5ca',
              fontSize: 22,
              // Matches the script tagline on Our Story.
              fontWeight: 400,
              lineHeight: 1.15,
              marginTop: 14,
            }}
          >
            — Cushla, The Little Apron
          </p>
        </div>
      </section>

      {/* Wave: dark green → white */}
      <WaveDivider background="#4f6f66" fill="#ffffff" stroke="#cfe9d8" />

      {/* BUDGET BLOCK */}
      <section style={{ background: '#fff', padding: '84px 0 92px' }}>
        <div style={{ maxWidth: 920, margin: '0 auto', padding: '0 28px' }}>
          <div
            className="pad-lg"
            style={{
              position: 'relative',
              background: '#eef7f0',
              border: '1px solid rgba(79,111,102,.12)',
              borderRadius: 30,
              padding: '58px 48px',
              textAlign: 'center',
              overflow: 'visible',
            }}
          >
            <Img
              src="/assets/bow.png"
              sizes="96px"
              alt=""
              style={{
                position: 'absolute',
                top: -26,
                // Was -22, which put it past the viewport edge at 390px inside
                // the section's 20px page padding.
                left: 0,
                width: 'clamp(64px, 18vw, 96px)',
                height: 'auto',
                transform: 'translateX(-30%) rotate(-18deg)',
                filter: 'drop-shadow(0 8px 14px rgba(79,111,102,.25))',
              }}
            />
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
                lineHeight: 1.12,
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
                maxWidth: 560,
                margin: '0 auto 28px',
              }}
            >
              Cakes can get expensive. Let us know your budget and we'll suggest
              something that suits, without compromising on style or taste.
            </p>
            <a href="/contact" className="btn-primary">
              Chat to us about your budget →
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
