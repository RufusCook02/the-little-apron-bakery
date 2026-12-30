import Img from '../components/Img.jsx'

const sections = [
  {
    heading: 'Packaging',
    body: 'Our creations are packaged in a cake box and secured to a cake board usually 1 to 2 inches bigger than the cake itself. With most of our cakes, the lids of the boxes will not close due to the decorations e.g. floral arrangements, cake toppers or delicious treats piled on top. If you do wish to completely cover the cake (e.g. travelling a long distance or time with the cake) please contact us prior to pick-up so we can organise something. Fees may apply.',
  },
  {
    heading: 'Transporting',
    body: "To ensure the safe travelling of our cakes, keep them on a flat sturdy surface. This can be either on the floor of the car, or in the boot if it is flat and secured. Last resort is on the passenger's lap for short travel distances. If there is a lot of room around the box of the cake, place either a towel or jumper around the base of the box to keep it from sliding around the floor. It is highly recommended to keep the air conditioning on cold whilst the cake is in transit in the car, especially on hot humid days.",
  },
  {
    heading: 'Storing Before Enjoying',
    body: 'As our cakes are made of buttercream, they are best kept cool and refrigerated until the event where possible. Please do not leave your cake in any direct sunlight or heat. Cakes should be removed from the fridge 1 to 2 hours prior to consumption, depending on the heat of the day, or just before putting on display (unless otherwise advised by us). This allows the cake to reach room temperature, which is the perfect temperature to enjoy your cake. If storing overnight in the fridge, wrap two layers of cling film around the box to keep odours from the fridge away from the cake.',
  },
  {
    heading: 'Floral Arrangements',
    body: 'Fresh flowers are for decoration only and should be removed before cutting, unless we have told you they are edible. Real flower stems are wrapped for hygiene purposes before being placed on the cake. Cakes with floral arrangements are best eaten within 24 hours from collection as the flowers may wilt being out of water, especially if it is too hot. If you plan on collecting a cake more than a day in advance that has a floral arrangement, feel free to talk to us about arranging for the flowers to be kept in water and placed on by yourself (with guidance from us) on the day of your event.',
  },
  {
    heading: 'Leftovers',
    body: 'Once the cake has been cut, leftovers should be wrapped in cling film and/or placed in an airtight container. Preferably in a cool dry place away from direct sunlight. Some cakes that have certain fillings or icing may require the cake/leftovers to be stored in the refrigerator. Cake, if stored properly, can be frozen for up to 3 months.',
  },
]

export default function CakeCare() {
  return (
    <div className="la-page">
      <section
        style={{
          background: 'linear-gradient(180deg,#eef7f0,#f6fbf3)',
          padding: '78px 0 50px',
        }}
      >
        <div
          style={{
            maxWidth: 760,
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
            Keep it fresh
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
            Cake Care
          </h1>
          <p
            style={{
              fontFamily: "'Mulish'",
              color: '#5e6d67',
              fontSize: 18,
              lineHeight: 1.78,
            }}
          >
            We love our cakes just as much as you and want to make sure they get
            to where they need to be safely for you to enjoy. Once The Little
            Apron hands the cake over to you (collection or delivery), liability
            is instantly transferred to you as the customer.
          </p>
        </div>
      </section>

      <section style={{ background: '#fff', padding: '54px 0 90px' }}>
        <div
          style={{
            maxWidth: 720,
            margin: '0 auto',
            padding: '0 28px',
            display: 'flex',
            flexDirection: 'column',
            gap: 34,
          }}
        >
          <p
            style={{
              fontFamily: "'Mulish'",
              color: '#3f5750',
              fontSize: 17,
              fontWeight: 600,
              lineHeight: 1.6,
            }}
          >
            That&apos;s why we encourage the following cake care tips:
          </p>
          {sections.map((s) => (
            <div key={s.heading}>
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond',serif",
                  fontWeight: 600,
                  color: '#3f5750',
                  fontSize: 'var(--fs-h4)',
                  marginBottom: 10,
                }}
              >
                {s.heading}
              </h2>
              <p
                style={{
                  fontFamily: "'Mulish'",
                  color: '#5e6d67',
                  fontSize: 16,
                  lineHeight: 1.78,
                }}
              >
                {s.body}
              </p>
            </div>
          ))}
          <div
            style={{
              background: '#f6fbf3',
              border: '1px solid rgba(79,111,102,.12)',
              borderRadius: 20,
              padding: '28px 28px 30px',
              marginTop: 6,
            }}
          >
            <h2
              style={{
                fontFamily: "'Cormorant Garamond',serif",
                fontWeight: 600,
                color: '#3f5750',
                fontSize: 'var(--fs-h4)',
                marginBottom: 10,
              }}
            >
              Not sure how to cut your cake?
            </h2>
            <p
              style={{
                fontFamily: "'Mulish'",
                color: '#5e6d67',
                fontSize: 16,
                lineHeight: 1.78,
                marginBottom: 18,
              }}
            >
              We've put together a few handy tips to help you cut and serve your
              cake with confidence.
            </p>
            <a href="/blog/cutting-cake-made-easy" className="text-link-green">
              Read our cake cutting tips
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
