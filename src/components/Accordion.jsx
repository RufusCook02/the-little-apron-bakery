// Expanding panels built on <details>/<summary> rather than a button with
// aria-expanded. The browser supplies the keyboard handling (Enter/Space on the
// summary), the expanded/collapsed state for screen readers, and find-in-page
// opening a closed panel. It also works with JS off, straight from the
// prerendered HTML, and there's no open/closed state for hydration to match.
// Every panel starts collapsed.
//
// Props:
//   items - [{ title, content }], content being any JSX (usually <p>s)
//   label - optional accessible name for the group
export default function Accordion({ items, label }) {
  return (
    <div
      className="la-accordion"
      role={label ? 'group' : undefined}
      aria-label={label}
    >
      {items.map((item) => (
        <details key={item.title} className="la-accordion-item">
          <summary className="la-accordion-summary">{item.title}</summary>
          <div className="la-accordion-panel">{item.content}</div>
        </details>
      ))}
    </div>
  )
}
