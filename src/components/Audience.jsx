import { AUDIENCE } from '../data/home.js'
import { ICONS } from './icons.jsx'

/**
 * Section 9 of the brief: four kinds of people the platform suits, in the
 * brief's words. Nothing is added to widen the audience, and nothing is
 * argued.
 */
export default function Audience() {
  return (
    <section className="section audience-section" id="who-for">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">{AUDIENCE.eyebrow}</p>
          <h2 className="h2">{AUDIENCE.title}</h2>
        </div>

        <ul className="who">
          {AUDIENCE.people.map((person) => {
            const Icon = ICONS[person.icon]
            return (
              <li className="who__card reveal" key={person.title}>
                <span className="who__icon">
                  <Icon size={22} />
                </span>
                <div className="who__text">
                  <h3>{person.title}</h3>
                  <p>{person.text}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
