import { SAFE } from '../data/home.js'
import { ICONS } from './icons.jsx'

/**
 * Section 8 of the brief: how the platform protects you.
 *
 * The brief lists four items. Two are not published, and the reason is worth
 * keeping written down rather than rediscovering: one names a regulatory
 * relationship with broker partners, and the other makes a claim about where
 * a visitor's funds are held. Neither could be verified. A safety section
 * built on a claim that turns out to be false is far worse than a short one,
 * and the brief's own editor note says to keep only what is true.
 *
 * The heading sits on the left and the three items run down the right as a
 * divided list rather than three floating boxes, so the section reads as one
 * answer rather than three.
 */
export default function Safe() {
  return (
    <section className="section safe" id="safe">
      <div className="container">
        <div className="safe__grid">
          <div className="section-head reveal">
            <p className="eyebrow">{SAFE.eyebrow}</p>
            <h2 className="h2">{SAFE.title}</h2>
            <p className="lead">{SAFE.lead}</p>
          </div>

          <ul className="safe__list reveal">
            {SAFE.items.map((item) => {
              const Icon = ICONS[item.icon]
              return (
                <li className="safe__item" key={item.title}>
                  <span className="safe__icon">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
