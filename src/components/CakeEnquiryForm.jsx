import { useEffect, useRef } from 'react'
import Img from './Img.jsx'

const FLAVOURS = [
  'Vanilla',
  'Chocolate',
  'Banana',
  'Lemon',
  'Carrot',
  'Raspberry white choc',
]

const COLOURS = [
  'Pink',
  'Blue',
  'Green',
  'Mix of pastels',
  'Other (email us your inspiration)',
]

// 'YYYY-MM-DD' for today in the visitor's own time zone, which is what a date
// input's `min` expects. Only ever called from an effect: a date read during
// render would differ between the prerender and the browser.
function todayLocal() {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

// The enquiry form on every signature cake page, built to be reused (the
// cupcake order form is next). Submission goes through App.jsx's shared
// handleSubmit like every other form on the site, so this component holds no
// form state of its own.
//
// Props:
//   formName    - the name handed to App's handleSubmit: the API form type
//                 ('cake' | 'cupcakes', see FORMS in api/send-email.js),
//                 plus ':<suffix>' when the form appears on many pages, so
//                 each keeps its own sent/error state. The cake pages use
//                 'cake:<slug>'
//   item        - what is being enquired about, e.g. 'Unicorn'. Sent as a
//                 hidden field so the email says which cake
//   itemField   - that hidden field's name (default 'cake')
//   sizeOptions - option strings for the required size select
//   sizeLabel   - its label (default 'Size & price')
//   flavours, colours - option lists, defaulting to the cake ones above
//   idPrefix    - makes the input ids unique on the page
//   sent, submitting, submitError, handleSubmit - passed down from App.jsx
export default function CakeEnquiryForm({
  formName,
  item,
  itemField = 'cake',
  sizeOptions,
  sizeLabel = 'Size & price',
  flavours = FLAVOURS,
  colours = COLOURS,
  idPrefix = formName.replace(':', '-'),
  sent,
  submitting,
  submitError,
  handleSubmit,
}) {
  const isSent = !!sent?.[formName]
  const isSubmitting = !!submitting?.[formName]
  const errorMessage = submitError?.[formName]

  const tsRef = useRef(null)
  const dateRef = useRef(null)
  const sentRef = useRef(null)
  const sentOnMount = useRef(isSent)

  // The mount timestamp behind the API's "too fast to be human" check. The
  // hidden input deliberately has no value/defaultValue prop: React would
  // re-apply defaultValue="" on every re-render (a hidden input's value *is*
  // its default value) and wipe this, which is what quietly disables the bot
  // check on the older forms after their first re-render.
  useEffect(() => {
    if (tsRef.current) tsRef.current.value = String(Date.now())
    if (dateRef.current) dateRef.current.min = todayLocal()
  }, [])

  // After a successful send, App scrolls to the top of the page. On a cake
  // page the confirmation sits below the photo, so bring it into view and
  // move focus to it. Not when the page opens already showing it.
  useEffect(() => {
    if (!isSent || sentOnMount.current || !sentRef.current) return
    sentRef.current.focus({ preventScroll: true })
    sentRef.current.scrollIntoView({ block: 'center' })
  }, [isSent])

  if (isSent) {
    return (
      <div
        ref={sentRef}
        tabIndex={-1}
        className="la-enquiry la-enquiry-sent"
        role="status"
      >
        <Img
          src="/assets/bow.png"
          sizes="56px"
          alt=""
          style={{ width: 56, height: 'auto', margin: '0 auto 14px' }}
        />
        <h2
          style={{
            fontFamily: "'Cormorant Garamond',serif",
            fontWeight: 600,
            color: '#3f5750',
            fontSize: 'var(--fs-h3)',
            marginBottom: 10,
          }}
        >
          Enquiry received, thank you!
        </h2>
        <p
          style={{
            fontFamily: "'Mulish'",
            color: '#5e6d67',
            fontSize: 16,
            lineHeight: 1.7,
          }}
        >
          We'll be in touch soon to confirm the details of your {item} and
          organise collection. xx
        </p>
      </div>
    )
  }

  const id = (name) => `${idPrefix}-${name}`

  return (
    <form
      className="la-enquiry"
      onSubmit={handleSubmit(formName)}
      aria-label={`Enquire about ${item}`}
    >
      <input type="hidden" name={itemField} value={item} />
      <input type="hidden" name="ts" ref={tsRef} />
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '-9999px',
          width: 1,
          height: 1,
          overflow: 'hidden',
        }}
      />

      <p className="la-enquiry-hint">
        Fields marked <span aria-hidden="true">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      <div className="la-enquiry-fields">
        <div>
          <label htmlFor={id('size')} className="la-label">
            {sizeLabel} <span aria-hidden="true">*</span>
          </label>
          <select
            required
            name="size"
            id={id('size')}
            className="la-input"
            defaultValue=""
          >
            <option value="" disabled>
              Select a size…
            </option>
            {sizeOptions.map((opt) => (
              <option key={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={id('flavour')} className="la-label">
            Cake flavour <span aria-hidden="true">*</span>
          </label>
          <select
            required
            name="flavour"
            id={id('flavour')}
            className="la-input"
            defaultValue=""
          >
            <option value="" disabled>
              Select a flavour…
            </option>
            {flavours.map((opt) => (
              <option key={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={id('colour')} className="la-label">
            Colour <span aria-hidden="true">*</span>
          </label>
          <select
            required
            name="colour"
            id={id('colour')}
            className="la-input"
            defaultValue=""
          >
            <option value="" disabled>
              Select a colour…
            </option>
            {colours.map((opt) => (
              <option key={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={id('collectionDate')} className="la-label">
            Date of collection <span aria-hidden="true">*</span>
          </label>
          <input
            required
            type="date"
            name="collectionDate"
            id={id('collectionDate')}
            ref={dateRef}
            className="la-input"
          />
        </div>

        <div>
          <label htmlFor={id('dietary')} className="la-label">
            Dietary requirements / notes{' '}
            <span className="la-label-optional">(if applicable)</span>
          </label>
          <textarea
            rows="3"
            name="dietary"
            id={id('dietary')}
            className="la-input"
            style={{ resize: 'vertical' }}
          />
        </div>

        <div>
          <label htmlFor={id('name')} className="la-label">
            Your name <span aria-hidden="true">*</span>
          </label>
          <input
            required
            type="text"
            name="name"
            id={id('name')}
            autoComplete="name"
            className="la-input"
          />
        </div>

        <div className="la-enquiry-pair">
          <div>
            <label htmlFor={id('email')} className="la-label">
              Email <span aria-hidden="true">*</span>
            </label>
            <input
              required
              type="email"
              name="email"
              id={id('email')}
              autoComplete="email"
              className="la-input"
            />
          </div>
          <div>
            <label htmlFor={id('phone')} className="la-label">
              Phone <span className="la-label-optional">(optional)</span>
            </label>
            <input
              type="tel"
              name="phone"
              id={id('phone')}
              autoComplete="tel"
              className="la-input"
            />
          </div>
        </div>
      </div>

      {errorMessage && (
        <p
          role="alert"
          style={{
            fontFamily: "'Mulish'",
            fontSize: 14,
            color: '#b23b3b',
            marginTop: 16,
          }}
        >
          {errorMessage}
        </p>
      )}
      <button
        type="submit"
        className="btn-submit"
        disabled={isSubmitting}
        style={{
          marginTop: 20,
          fontSize: 14,
          padding: 17,
          opacity: isSubmitting ? 0.7 : 1,
          cursor: isSubmitting ? 'not-allowed' : 'pointer',
        }}
      >
        {isSubmitting ? 'Sending…' : 'Send enquiry'}
      </button>
    </form>
  )
}
