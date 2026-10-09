import { useId, useState } from 'react'
import { ChevronDown } from './icons.jsx'

/**
 * The accordion used by both the homepage teaser and the FAQ page.
 *
 * Built from buttons and a region per answer rather than <details>, because
 * <details> cannot animate open and gives no control over the marker across
 * browsers. The button carries aria-expanded and aria-controls, so the state
 * is announced rather than merely coloured.
 *
 * `defaultOpen` keeps the first answer visible. An accordion that starts
 * entirely closed reads as an empty page, and the first question is usually
 * the one people arrived with.
 */
export default function FaqAccordion({ items, defaultOpen = null, compact = false }) {
  const [open, setOpen] = useState(defaultOpen)
  const uid = useId()

  return (
    <ul className={`faq${compact ? ' faq--compact' : ''}`}>
      {items.map((item, i) => {
        const isOpen = open === i
        const panelId = `${uid}-panel-${i}`
        const buttonId = `${uid}-button-${i}`

        return (
          <li className={`faq__item${isOpen ? ' is-open' : ''}`} key={item.q}>
            <h3 className="faq__q">
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{item.q}</span>
                <ChevronDown size={19} className="faq__chevron" />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="faq__a"
              hidden={!isOpen}
            >
              <p>{item.a}</p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
