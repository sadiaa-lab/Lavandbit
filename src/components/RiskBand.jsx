import { RISK } from '../data/home.js'
import { ArrowRight } from './icons.jsx'

/**
 * The risk band.
 *
 * It sits above the registration form on purpose. A reader should meet the
 * downside before being asked for a phone number, not after, and the one place
 * they are most likely to skip a warning is the one place it matters most.
 *
 * The points are written to be read rather than to be skimmed past, which is
 * why none of them is a single clause.
 */
export default function RiskBand() {
  return (
    <section className="risk-band" id="risk" aria-labelledby="risk-title">
      <div className="container">
        <div className="risk-band__inner">
          <div className="risk-band__head reveal">
            <div className="risk-band__copy">
              <p className="eyebrow eyebrow--light">{RISK.eyebrow}</p>
              <h2 className="h2 risk-band__title" id="risk-title">
                {RISK.title}
              </h2>
              <p className="risk-band__lead">{RISK.lead}</p>
            </div>
          </div>

          <ul className="risk-band__points">
            {RISK.points.map((point) => (
              <li className="reveal" key={point.title}>
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </li>
            ))}
          </ul>

          <a className="btn btn--outline-light reveal" href={RISK.cta.href}>
            {RISK.cta.label}
            <ArrowRight size={17} />
          </a>
        </div>
      </div>
    </section>
  )
}
