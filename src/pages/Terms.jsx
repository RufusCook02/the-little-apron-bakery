import Img from '../components/Img.jsx'

// Cushla's terms, verbatim from her August 2026 change doc apart from
// punctuation fixes. Each section is a heading plus one or more paragraphs.
const sections = [
  {
    heading: 'Payment policy',
    paragraphs: [
      "Upon confirming you'd like to proceed with the order quoted, The Little Apron will issue an invoice with payment details. To secure your booking, The Little Apron requires a 50% non-refundable deposit.",
      'The remaining balance must be received 7 days before the collection/delivery date. You are welcome to pay the full invoice amount upfront, or in multiple payments, provided the total is received 7 days before your agreed collection/delivery date.',
      'All prices are in NZD. Payment instructions are provided on your invoice.',
    ],
  },
  {
    heading: 'Collection/delivery policy',
    paragraphs: [
      'The Little Apron will package your order as safely as possible in preparation for transit. Once you or a nominated person has collected your order from The Little Apron, we are no longer responsible for any damage or loss to the product. No refunds or exchanges will be provided for any loss or damage that occurs during transit.',
      'We will not be held liable for products that have been placed where there is the possibility of melting or spoilage due to sunlight, heat, or improper storage.',
    ],
  },
  {
    heading: 'Cancellation policy',
    paragraphs: [
      'We understand that life happens! If you wish to cancel your order, we require this in writing via email.',
      'Regardless of the notice given, the cost of florals and custom toppers is at the discretion of The Little Apron as to whether it will be refunded. This is due to us needing to pay non-refundable invoices to our suppliers to secure these items. If you cancel your order and we have already received your custom topper, you will not receive a refund; however, you may keep the topper.',
      'If you cancel more than 7 days before your agreed collection/delivery date, The Little Apron will retain the 50% deposit paid, but refund the remaining invoice balance if paid (excluding florals & toppers).',
      'If you cancel within 24 hours of your agreed collection/delivery date, The Little Apron will retain the full invoice amount.',
      'If you do not show up at the agreed collection time, The Little Apron will attempt to contact you three times over 1 hour before cancelling your order and retaining the full invoice amount. If contact is made and you require a new pick-up time, we reserve the right to cancel your order and retain the full invoice amount if we cannot accommodate the new time.',
      'We cannot guarantee freshness or availability for alternative pick-up times outside your original slot.',
      'Should you need to change the date of your order, this will be subject to availability, and any refund is at our discretion.',
    ],
  },
  {
    heading: 'Refund policy',
    paragraphs: [
      'Each creation that leaves our kitchen is one we are proud of. By placing an order with The Little Apron you acknowledge that you have viewed our gallery and appreciate our style of decorating. For this reason, no refunds or exchanges will be offered due to dissatisfaction with colour, design, or decoration.',
      'If you are unhappy with the quality or taste of your order, please contact us and return the product within 24 hours of collection/delivery so we can assess it. As taste is subjective and preferences vary amongst individuals, refunds are not automatically granted on the basis of taste alone. Resolutions, including any refund or exchange, are assessed on a case-by-case basis at the discretion of The Little Apron. No refunds or exchanges will be offered for orders that have been consumed.',
    ],
  },
]

export default function Terms() {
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
            The fine print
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
            Terms &amp; Conditions
          </h1>
          <p
            style={{
              fontFamily: "'Mulish'",
              color: '#5e6d67',
              fontSize: 18,
              lineHeight: 1.78,
            }}
          >
            By submitting an enquiry and/or paying a deposit, you are confirming
            you agree to the following terms and conditions.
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
              {s.paragraphs.map((p, j) => (
                <p
                  key={j}
                  style={{
                    fontFamily: "'Mulish'",
                    color: '#5e6d67',
                    fontSize: 16,
                    lineHeight: 1.78,
                    marginTop: j ? 14 : 0,
                  }}
                >
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
