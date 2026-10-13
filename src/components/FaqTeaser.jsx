import { FAQ_TEASER } from '../data/home.js'
import FaqAccordion from './FaqAccordion.jsx'
import { ArrowRight } from './icons.jsx'

/**
 * Section 10 of the brief: the FAQ.
 *
 * Every answer starts closed, so the section opens as a clean list of
 * questions rather than as one open answer and six shut ones. Only a click
 * opens a panel.
 *
 * The heading and the way to the full list sit in a column beside the
 * questions, and the column is sticky, so a reader working down the list
 * still has the way to everything else in front of them. Sticky only on a
 * wide screen, where there is a second column to stick.
 */
export default function FaqTeaser() {
  return (
    <section className="section faq-teaser" id="faq">
      <div className="container">
        <div className="faq-teaser__grid">
          <div className="faq-teaser__aside reveal">
            <p className="eyebrow">{FAQ_TEASER.eyebrow}</p>
            <h2 className="h2">{FAQ_TEASER.title}</h2>
            <p className="lead">
              The questions people ask before they sign up, answered the way we would answer them
              on the phone.
            </p>
          </div>

          {/* The button sits under the questions, not beside the heading.
              A reader reaches the end of the list, wants more, and finds the
              way there - asking before they have read anything is the wrong
              order. */}
          <div>
            <div className="reveal">
              <FaqAccordion items={FAQ_TEASER.items} compact />
            </div>
            <div className="faq-teaser__more reveal">
              <a className="btn btn--ghost" href={FAQ_TEASER.cta.href}>
                {FAQ_TEASER.cta.label}
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
