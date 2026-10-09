import { TRUST } from '../data/home.js'
import { ICONS } from './icons.jsx'

/**
 * The trust bar from the brief.
 *
 * The brief lists four claims and marks two of them with an editor note saying
 * to keep only claims that are true for the platform. The broker partner claim
 * and the demo mode claim are not published because neither could be verified.
 *
 * In their place are four statements that hold by construction: the platform
 * is built for Australians, it runs in a browser with nothing to install, the
 * risk rules are the account holder's own, and the connection is encrypted.
 * None of them is a figure, so none of them can be out of date.
 *
 * The panel floats up over the bottom edge of the hero, which is what stops
 * the top of the page reading as one dark block stacked on the next.
 */
export default function TrustStrip() {
  return (
    <section className="trust" aria-label="Trust">
      <div className="container">
        <ul className="trust__panel">
          {TRUST.map((item) => {
            const Icon = ICONS[item.icon]
            return (
              <li className="trust__card reveal" key={item.title}>
                <span className="trust__icon">
                  <Icon size={20} />
                </span>
                {/* The heading and the text are wrapped together. The card is a
                    flex row, so leaving them as siblings would lay the title
                    and the paragraph side by side instead of stacked. */}
                <div className="trust__text">
                  <h2 className="trust__title">{item.title}</h2>
                  <p>{item.text}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
