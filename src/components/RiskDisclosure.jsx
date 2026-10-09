import { RISK_DISCLOSURE } from '../data/pages.js'
import PageHero from './PageHero.jsx'
import { LegalSections } from './LegalPage.jsx'

/**
 * The Risk Disclosure page.
 *
 * One flow down the page: a heading, then what it has to say, then the next
 * heading. The warnings used to sit in a grid of boxes above the clauses, at
 * the operator's instruction they are gone - a warning in a card reads as a
 * feature tile, and this is the one page on the site where being read matters
 * more than looking tidy. The warnings and the clauses are the same shape, so
 * they render through the same component as one list.
 */
export default function RiskDisclosure() {
  // The five warnings, converted to the heading-plus-body shape the legal
  // sections already use, so the page has a single rhythm start to finish.
  const warnings = RISK_DISCLOSURE.warnings.map((warning) => ({
    title: warning.title,
    body: [warning.text],
  }))

  return (
    <>
      <PageHero
        eyebrow={RISK_DISCLOSURE.hero.eyebrow}
        title={RISK_DISCLOSURE.hero.title}
        lead={RISK_DISCLOSURE.hero.lead}
        narrow
      />

      <section className="section legal legal--tight">
        <div className="container legal__wrap">
          <LegalSections sections={[...warnings, ...RISK_DISCLOSURE.sections]} />
        </div>
      </section>
    </>
  )
}
