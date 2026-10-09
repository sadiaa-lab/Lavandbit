import { MODES } from '../data/home.js'
import { Bolt, Target } from './icons.jsx'

const MODE_ICONS = { automated: Bolt, signal: Target }

/**
 * Section 7 of the brief: automated or manual signals, and the switch between
 * them. Two full width rows rather than two cards, so the section reads as a
 * choice between two options instead of two products.
 *
 * Neither row is styled as the recommended one, because the section exists to
 * say the choice is the visitor's. The tag on the right is a shelf label, not
 * a verdict.
 */
export default function Modes() {
  return (
    <section className="section modes" id="modes">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">{MODES.eyebrow}</p>
          <h2 className="h2">{MODES.title}</h2>
        </div>

        <div className="modes__grid">
          {MODES.modes.map((mode) => {
            const Icon = MODE_ICONS[mode.key]
            return (
              <article className="mode-row reveal" key={mode.key}>
                <span className="mode-row__icon">
                  <Icon size={21} />
                </span>
                <div className="mode-row__copy">
                  <h3>{mode.title}</h3>
                  <p>{mode.text}</p>
                </div>
                <span className="mode-row__tag">{mode.tag}</span>
              </article>
            )
          })}
        </div>

        <p className="modes__note reveal">{MODES.note}</p>
      </div>
    </section>
  )
}
