import { useEffect, useRef } from 'react'

// A modal built on the native <dialog> and showModal(), so the browser does
// the hard parts: focus moves into it, everything behind it is inert (Tab
// can't reach the page), Escape closes it, and ::backdrop covers the page.
// This adds the rest:
//   - a visible close button, and closing on a backdrop click
//   - Tab and Shift+Tab wrap round inside it rather than leaving for the
//     browser's toolbar
//   - focus goes back to whatever opened it
//   - the page behind doesn't scroll (as the mobile nav drawer does it)
//   - it's labelled by its heading
//
// Render it only after hydration (see Cupcakes.jsx): it can only be opened
// with JS, and the prerendered HTML shouldn't carry a hidden form.
//
// Props:
//   open     - whether it's showing; the parent owns this
//   onClose  - called however it closed (close button, Escape, backdrop
//              click), so the parent can set `open` back to false
//   title    - the heading text, which also names the dialog
//   titleId  - a page-unique id for that heading
//   children - the body
export default function Dialog({ open, onClose, title, titleId, children }) {
  const dialogRef = useRef(null)
  const returnFocusRef = useRef(null)
  const pressedBackdrop = useRef(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      returnFocusRef.current = document.activeElement
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  // Scroll lock. Hiding the scrollbar would shift the page sideways on a
  // desktop with classic scrollbars, so pad the body by its width.
  useEffect(() => {
    if (!open) return
    const { body, documentElement } = document
    const previous = {
      overflow: body.style.overflow,
      paddingRight: body.style.paddingRight,
    }
    const scrollbar = window.innerWidth - documentElement.clientWidth
    body.style.overflow = 'hidden'
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`
    return () => {
      body.style.overflow = previous.overflow
      body.style.paddingRight = previous.paddingRight
    }
  }, [open])

  // The page behind is already inert, but past the last control the browser
  // sends Tab out to its own toolbar. Wrap it round instead, both ways.
  const handleKeyDown = (e) => {
    if (e.key !== 'Tab') return
    const dialog = e.currentTarget
    const focusable = [
      ...dialog.querySelectorAll('a[href], button, input, select, textarea'),
    ].filter(
      (el) => !el.disabled && el.tabIndex >= 0 && el.getClientRects().length,
    )
    if (!focusable.length) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    const active = document.activeElement
    // Focus can also sit on something outside that list, like the dialog
    // itself or the focused "received" message.
    const after = (a, b) =>
      !!(b.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_FOLLOWING)
    if (e.shiftKey && (active === first || !after(active, first))) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && (active === last || after(active, last))) {
      e.preventDefault()
      first.focus()
    }
  }

  // The native `close` event fires for every way of closing, Escape included.
  const handleClose = () => {
    onClose()
    const returnTo = returnFocusRef.current
    returnFocusRef.current = null
    if (returnTo?.isConnected) returnTo.focus()
  }

  return (
    <dialog
      ref={dialogRef}
      className="la-dialog"
      aria-labelledby={titleId}
      onClose={handleClose}
      onKeyDown={handleKeyDown}
      // A click on the ::backdrop targets the <dialog> itself; the content
      // fills the dialog box, so nothing inside does. Checked on both press
      // and release, so selecting text in a field and letting go outside
      // doesn't throw the form away.
      onMouseDown={(e) => {
        pressedBackdrop.current = e.target === e.currentTarget
      }}
      onClick={(e) => {
        if (pressedBackdrop.current && e.target === e.currentTarget)
          e.currentTarget.close()
        pressedBackdrop.current = false
      }}
    >
      <div className="la-dialog-head">
        <h2
          id={titleId}
          style={{
            fontFamily: "'Cormorant Garamond',serif",
            fontWeight: 600,
            color: '#3f5750',
            fontSize: 'var(--fs-h3)',
            lineHeight: 1.15,
          }}
        >
          {title}
        </h2>
        <button
          type="button"
          className="la-dialog-close"
          aria-label="Close"
          onClick={() => dialogRef.current?.close()}
        />
      </div>
      <div className="la-dialog-body">{children}</div>
    </dialog>
  )
}
