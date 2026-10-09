import PageHero from './PageHero.jsx'
import FaqAccordion from './FaqAccordion.jsx'
import faq, { FAQ_GROUPS } from '../data/pages/faq.js'
import { ArrowRight, Chat } from './icons.jsx'

/**
 * The FAQ page.
 *
 * Answers are grouped, and each group has an id so the jump row under the hero
 * can reach it. Thirty odd questions in one flat list is a wall; the jump row
 * is what turns it into something you can navigate to the one answer you came
 * for.
 *
 * Every answer here is also in the FAQPage structured data, which is built
 * from this same array in src/data/seo.js. The page and the markup cannot
 * disagree, because there is only one copy of the text.
 */
export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow={faq.hero.eyebrow}
        title={faq.hero.title}
        lead={faq.hero.lead}
        mark={faq.mark}
        points={faq.hero.points}
      />

      <nav className="faq-jump" aria-label="Jump to a topic">
        <div className="container faq-jump__inner">
          {FAQ_GROUPS.map((group) => (
            <a href={`#${group.id}`} key={group.id}>
              {group.title}
            </a>
          ))}
        </div>
      </nav>

      <section className="section faq-page">
        <div className="container faq-page__wrap">
          {FAQ_GROUPS.map((group) => (
            <div className="faq-group" id={group.id} key={group.id}>
              <h2 className="faq-group__title reveal">{group.title}</h2>
              <div className="reveal">
                <FaqAccordion items={group.items} />
              </div>
            </div>
          ))}

          <div className="faq-cta reveal">
            <span className="faq-cta__icon" aria-hidden="true">
              <Chat size={22} />
            </span>
            <div>
              <h2>Still Have a Question?</h2>
              <p>
                A person reads what you send and comes back to you. If the answer is no, you will
                get a no.
              </p>
            </div>
            <a className="btn btn--primary" href="/contact">
              Contact Us
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
