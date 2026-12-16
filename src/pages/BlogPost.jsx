import { POST_BY_SLUG } from '../data/blog.js'
import { POST_BODIES } from '../data/blog-posts.jsx'
import { trailFor } from '../data/routes.js'
import Img from '../components/Img.jsx'

// One page per blog post, at /blog/<slug>. Every post route in
// src/data/routes.js maps to this component; App passes the route in, and
// `route.post` says which post to show. The layout lives in the `.la-post`
// block of src/index.css.

export default function BlogPost({ route }) {
  const post = POST_BY_SLUG[route.post]
  const trail = trailFor(route)

  return (
    <div className="la-page">
      <section
        style={{
          background: 'linear-gradient(180deg,#eef7f0,#fff 420px)',
          padding: '28px 0 90px',
        }}
      >
        <div className="la-post">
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

          <article>
            <span className="la-post-eyebrow">The journal</span>
            <h1 className="la-post-title">{post.title}</h1>
            <Img
              src={post.img}
              alt={post.alt}
              priority
              sizes="(max-width: 760px) calc(100vw - 48px), 650px"
              className="la-post-hero"
              style={{ objectPosition: post.imgPosition }}
            />
            <div className="la-post-body">{POST_BODIES[post.slug]}</div>
            <p className="la-post-back">
              <a href="/blog" className="text-link-green">
                <span aria-hidden="true">← </span>Back to the blog
              </a>
            </p>
          </article>
        </div>
      </section>
    </div>
  )
}
