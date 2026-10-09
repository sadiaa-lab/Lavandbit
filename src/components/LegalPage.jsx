import PageHero from './PageHero.jsx'

/**
 * The numbered clause list shared by the legal pages.
 *
 * Exported separately because the risk disclosure page wants these sections
 * but not the page shell: it opens with its own warning cards instead of the
 * standard hero, and renders the clauses underneath them.
 */
export function LegalSections({ sections }) {
  return (
    <>
      {sections.map((section) => (
        <article className="legal__section reveal" key={section.title}>
          <h2>{section.title}</h2>
          {section.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </article>
      ))}
    </>
  )
}

/**
 * Shared body for the Terms and Privacy pages: a hero, an optional callout,
 * the numbered sections, and the date.
 *
 * Both pages render from data, so their heading order is identical by
 * construction. That is what stops one of them quietly drifting to an h3 under
 * an h2 while the other stays correct.
 */
export default function LegalPage({ hero, updated, sections, children }) {
  return (
    <>
      <PageHero eyebrow={hero.eyebrow} title={hero.title} lead={hero.lead} narrow />

      <section className="section legal">
        <div className="container legal__wrap">
          {children}
          <LegalSections sections={sections} />
          <p className="legal__updated">{updated}</p>
        </div>
      </section>
    </>
  )
}
