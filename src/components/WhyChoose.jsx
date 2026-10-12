import { WHY_CHOOSE } from '../data/home.js'
import { ICONS } from './icons.jsx'

/**
 * Section 5 of the brief: six reasons, laid out as a bento grid with a
 * photograph in the first cell rather than as six identical cards.
 *
 * A row of six identical boxes is the shape every template already ships, and
 * a photograph that owns part of the grid is what makes the section look
 * composed rather than filled in. The last tile spans two columns so the
 * grid ends on a full line.
 */
export default function WhyChoose() {
  const reasons = WHY_CHOOSE.reasons
  const last = reasons.length - 1

  return (
    <section className="section why" id="why">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">{WHY_CHOOSE.eyebrow}</p>
          <h2 className="h2">{WHY_CHOOSE.title}</h2>
        </div>

        <ul className="bento">
          <li className="bento__photo reveal">
            <img
              src={WHY_CHOOSE.image.src}
              alt={WHY_CHOOSE.image.alt}
              width={WHY_CHOOSE.image.width}
              height={WHY_CHOOSE.image.height}
              loading="lazy"
              fetchPriority="low"
              decoding="async"
            />
          </li>

          {reasons.map((reason, index) => {
            const Icon = ICONS[reason.icon]
            return (
              <li
                className={`bento__tile reveal${index === last ? ' bento__tile--wide' : ''}`}
                key={reason.title}
              >
                <span className="bento__icon">
                  <Icon size={19} />
                </span>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
