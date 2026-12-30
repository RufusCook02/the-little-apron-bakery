import { useEffect, useState, useSyncExternalStore } from 'react'
import Img from '../components/Img.jsx'
import Dialog from '../components/Dialog.jsx'
import CakeEnquiryForm from '../components/CakeEnquiryForm.jsx'

// The basic boxes, and the one place their prices live. `one` is how a single
// box reads mid-sentence, on the Order button and in the confirmation.
const BOXES = [
  { size: 'Box of 6', price: 'From $36', one: 'box of 6' },
  { size: 'Box of 12', price: 'From $65', one: 'box of 12' },
  { size: 'Party Packs (24+)', price: 'From $120', one: 'party pack of 24+' },
]

// Shown on the page and offered in the order pop-up.
const FILLINGS = [
  'Milk chocolate ganache',
  'White chocolate ganache',
  'Berry compote',
  'Lemon curd',
  'Cream cheese icing',
]

const THEMED_PHOTOS = [
  {
    src: '/assets/cupcakes/img-2235-close.jpg',
    alt: 'Six cupcakes on a cooling rack, swirled with blue and cream buttercream and topped with sugar seashells, starfish and pearls',
  },
  {
    src: '/assets/cupcakes/img-1242-white.jpg',
    alt: 'Five cupcakes on a white plate, each piped as a pink buttercream flower with a yellow centre and green leaves',
  },
  {
    src: '/assets/cupcakes/img-0169.jpg',
    alt: 'Four chocolate cupcakes piped with yellow and pink buttercream swirls, stars and ruffles, dotted with white sugar pearls',
  },
  {
    src: '/assets/cupcakes/blue-white.jpg',
    alt: 'Five cupcakes on a white plate, piped with teal and cream buttercream rosettes and topped with blue sugar starfish and pearls',
  },
  {
    src: '/assets/cupcakes/box-of-6.jpg',
    alt: 'A box of six cupcakes piped with red, orange and yellow buttercream rosettes, stars and ruffles',
  },
  {
    src: '/assets/cupcakes/box-of-12.jpg',
    alt: 'A box of twelve cupcakes piped with pink and yellow buttercream swirls and ruffles, dotted with white sugar pearls',
  },
]

// One box as it reads in the pop-up's size select and in the email, matching
// the cake pages: "Box of 12 – from $65".
const boxOption = (box) => `${box.size} – ${box.price.replace('From', 'from')}`

// What the email names, e.g. "basic cupcakes (box of 12)". Also reads as the
// end of the form's "confirm the details of your ..." success message.
const itemFor = (option) =>
  `basic cupcakes (${BOXES.find((b) => boxOption(b) === option).one})`

// With JS off (and in the prerendered HTML) the Order controls are links to
// the general order form. Once hydrated they become buttons that open the
// pop-up. Same approach as the ImageSlider arrows: useSyncExternalStore
// returns false during the prerender and through hydration, so the first
// client render matches the static HTML, then true.
const neverChanges = () => () => {}
const onClient = () => true
const onServer = () => false

const sectionHeading = {
  fontFamily: "'Cormorant Garamond',serif",
  fontWeight: 600,
  color: '#3f5750',
  fontSize: 'var(--fs-h2)',
  lineHeight: 1.1,
  textAlign: 'center',
}

export default function Cupcakes({
  sent,
  submitting,
  submitError,
  handleSubmit,
}) {
  const enhanced = useSyncExternalStore(neverChanges, onClient, onServer)
  const [open, setOpen] = useState(false)
  const [box, setBox] = useState(boxOption(BOXES[0]))
  // Bumped each time the pop-up closes after a successful send, so the next
  // Order click gets a fresh form instead of the old "received" message. Each
  // round is its own form name, which is what keys App's sent/error state.
  const [round, setRound] = useState(0)
  const formName = `cupcakes:box-${round}`
  const idPrefix = `cupcake-order-${round}`

  const openFor = (option, button) => {
    // Safari doesn't focus a button on click, and the dialog hands focus back
    // to whatever had it when it opened.
    button.focus()
    setBox(option)
    setOpen(true)
  }

  const handleClose = () => {
    setOpen(false)
    if (sent?.[formName]) setRound((r) => r + 1)
  }

  // Preselect the box that was clicked. The select is uncontrolled (the form
  // holds no state of its own), so set it directly; anything already typed
  // into the other fields is kept between opens.
  useEffect(() => {
    if (!open) return
    const select = document.getElementById(`${idPrefix}-size`)
    if (select) select.value = box
  }, [open, box, idPrefix])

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
            maxWidth: 760,
            margin: '0 auto',
            padding: '0 28px',
            textAlign: 'center',
          }}
        >
          <Img
            src="/assets/icons/cupcake.png"
            sizes="80px"
            alt=""
            style={{
              width: 80,
              height: 80,
              objectFit: 'contain',
              margin: '0 auto 18px',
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
            Sweeter by the box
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
            Cupcakes
          </h1>
          <p
            style={{
              fontFamily: "'Mulish'",
              color: '#5e6d67',
              fontSize: 18,
              lineHeight: 1.78,
            }}
          >
            Perfect for parties, gifts or a last-minute sweet treat. Choose from
            a variety of flavours and designs.
          </p>
        </div>
      </section>

      {/* BASIC BOXES */}
      <section
        id="boxes"
        className="la-anchor"
        style={{ background: '#fff', padding: '64px 0' }}
      >
        <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 28px' }}>
          <h2 style={{ ...sectionHeading, marginBottom: 32 }}>
            Basic Cupcake Boxes
          </h2>
          <div
            className="g3"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3,1fr)',
              gap: 22,
              marginBottom: 30,
            }}
          >
            {BOXES.map((b, i) => {
              const { size, price, one } = b
              const dark = i === 1
              const label = (
                <>
                  Order
                  <span className="sr-only"> a {one}</span>
                </>
              )
              return (
                <div
                  key={size}
                  className={`la-box-card${dark ? ' la-box-card-dark' : ''}`}
                >
                  <h3
                    style={{
                      fontFamily: "'Cormorant Garamond',serif",
                      fontWeight: 600,
                      color: dark ? '#fff' : '#3f5750',
                      fontSize: 'var(--fs-h3)',
                      marginBottom: 6,
                    }}
                  >
                    {size}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Mulish'",
                      color: dark ? '#b9e5ca' : '#4f6f66',
                      fontWeight: 700,
                      letterSpacing: '.04em',
                    }}
                  >
                    {price}
                  </p>
                  {enhanced ? (
                    <button
                      type="button"
                      className={dark ? 'btn-white' : 'btn-primary'}
                      aria-haspopup="dialog"
                      onClick={(e) => openFor(boxOption(b), e.currentTarget)}
                    >
                      {label}
                    </button>
                  ) : (
                    <a
                      href="/order#enquire"
                      className={dark ? 'btn-white' : 'btn-primary'}
                    >
                      {label}
                    </a>
                  )}
                </div>
              )
            })}
          </div>

          <div
            style={{
              background: '#f6fbf3',
              border: '1px solid rgba(79,111,102,.12)',
              borderRadius: 22,
              padding: '36px 40px',
            }}
          >
            <h2
              style={{
                fontFamily: "'Cormorant Garamond',serif",
                fontWeight: 600,
                color: '#3f5750',
                fontSize: 'var(--fs-h4)',
              }}
            >
              Fillings{' '}
              <span
                style={{
                  fontFamily: "'Mulish'",
                  fontSize: 15,
                  fontWeight: 600,
                  color: '#7fa99a',
                }}
              >
                (extra $2 per cupcake)
              </span>
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))',
                gap: '10px 24px',
                marginTop: 16,
                fontFamily: "'Mulish'",
                color: '#5e6d67',
                fontSize: 16,
              }}
            >
              {FILLINGS.map((filling) => (
                <span key={filling}>♡ {filling}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* THEMED BOXES */}
      <section
        id="themed"
        className="la-anchor"
        style={{ background: '#f3f9f3', padding: '64px 0 80px' }}
      >
        <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 28px' }}>
          <div className="la-themed">
            <h2 style={sectionHeading}>Themed Cupcake Boxes</h2>
            <p className="la-ribbon">Popular</p>
            <p
              style={{
                fontFamily: "'Mulish'",
                color: '#5e6d67',
                fontSize: 17,
                lineHeight: 1.75,
                textAlign: 'center',
                maxWidth: 620,
                margin: '14px auto 30px',
              }}
            >
              The Little Apron cupcakes are often paired with cakes to match the
              theme and add a few more servings above and beyond the cake.
            </p>
            <ul className="la-themed-photos">
              {THEMED_PHOTOS.map((photo) => (
                <li key={photo.src}>
                  <Img
                    src={photo.src}
                    alt={photo.alt}
                    sizes="(max-width: 700px) calc(50vw - 56px), (max-width: 900px) calc(33vw - 50px), 277px"
                  />
                </li>
              ))}
            </ul>
            <div style={{ textAlign: 'center', marginTop: 32 }}>
              <a href="/contact" className="btn-primary">
                Discuss your theme
              </a>
            </div>
          </div>
        </div>
      </section>

      {enhanced && (
        <Dialog
          open={open}
          onClose={handleClose}
          title="Order cupcakes"
          titleId="cupcake-order-title"
        >
          {/* Keeps the item name in step if the size is changed in the form. */}
          <div
            onChange={(e) => {
              if (e.target.name === 'size') setBox(e.target.value)
            }}
          >
            <CakeEnquiryForm
              key={formName}
              formName={formName}
              item={itemFor(box)}
              itemField="item"
              sizeOptions={BOXES.map(boxOption)}
              sizeLabel="Box size"
              flavourLabel="Cupcake flavour"
              extraSelects={[
                {
                  name: 'filling',
                  label: 'Filling',
                  note: '(optional, extra $2 per cupcake)',
                  options: FILLINGS,
                  placeholder: 'No filling',
                },
              ]}
              notesPlaceholder="e.g. gluten free, allergies, or how many cupcakes you'd like in a party pack"
              idPrefix={idPrefix}
              sent={sent}
              submitting={submitting}
              submitError={submitError}
              handleSubmit={handleSubmit}
            />
          </div>
        </Dialog>
      )}
    </div>
  )
}
