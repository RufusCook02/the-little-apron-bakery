import { SOCIALS, externalLinkProps } from '../data/socials'
import { posts } from '../data/blog.js'
import { ROUTE_BY_KEY, postRouteKey } from '../data/routes.js'
import Img from '../components/Img.jsx'

export default function Blog() {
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
            maxWidth: 740,
            margin: '0 auto',
            padding: '0 28px',
            textAlign: 'center',
          }}
        >
          <Img
            src="/assets/bow.png"
            sizes="58px"
            alt=""
            style={{ width: 58, height: 'auto', margin: '0 auto 14px' }}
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
            The journal
          </span>
          <h1
            style={{
              fontFamily: "'Cormorant Garamond',serif",
              fontWeight: 600,
              color: '#3f5750',
              fontSize: 'var(--fs-h1)',
              lineHeight: 1.05,
              margin: '12px 0 16px',
            }}
          >
            Stories from the kitchen
          </h1>
          <p
            style={{
              fontFamily: "'Mulish'",
              color: '#5e6d67',
              fontSize: 18,
              lineHeight: 1.78,
            }}
          >
            Recipes, decorating tips and little behind-the-scenes moments from
            The Little Apron kitchen.
          </p>
        </div>
      </section>

      <section style={{ background: '#fff', padding: '60px 0 90px' }}>
        <div style={{ maxWidth: 1140, margin: '0 auto', padding: '0 28px' }}>
          <div className="la-post-grid">
            {posts.map((post) => (
              <article key={post.slug} className="la-post-card card-hover-sm">
                <Img
                  src={post.img}
                  alt=""
                  sizes="(max-width: 900px) min(520px, calc(100vw - 56px)), 350px"
                  style={{
                    width: '100%',
                    aspectRatio: '4/3',
                    objectFit: 'cover',
                    objectPosition: post.imgPosition,
                  }}
                />
                <div style={{ padding: '24px 24px 28px' }}>
                  <h2
                    style={{
                      fontFamily: "'Cormorant Garamond',serif",
                      fontWeight: 600,
                      color: '#3f5750',
                      fontSize: 'var(--fs-h4)',
                      lineHeight: 1.2,
                      marginBottom: 10,
                    }}
                  >
                    <a
                      href={ROUTE_BY_KEY[postRouteKey(post.slug)].path}
                      className="la-post-card-link"
                    >
                      {post.title}
                    </a>
                  </h2>
                  <p
                    style={{
                      fontFamily: "'Mulish'",
                      color: '#6a7872',
                      fontSize: 15,
                      lineHeight: 1.65,
                      marginBottom: 18,
                    }}
                  >
                    {post.excerpt}
                  </p>
                  {/* The title link already covers the whole card and names
                      it; this is only the visual cue, so it stays out of the
                      accessibility tree rather than repeating the link. */}
                  <span className="la-post-card-more" aria-hidden="true">
                    Read the post
                  </span>
                </div>
              </article>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 50 }}>
            <p
              style={{
                fontFamily: "'Mulish'",
                color: '#6a7872',
                fontSize: 16,
                marginBottom: 20,
              }}
            >
              Want the latest from the kitchen?
            </p>
            <a
              href={SOCIALS.instagram.url}
              className="btn-primary"
              {...externalLinkProps}
            >
              Follow on Instagram
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
