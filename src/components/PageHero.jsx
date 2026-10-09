import PageMark from './PageMark.jsx'
import { ArrowRight, Check } from './icons.jsx'

/**
 * The banner every inner page opens with.
 *
 * When a page passes a `mark`, the hero becomes two columns: copy on the left,
 * that page's artwork on the right. When it does not, it stays a single
 * column. The mark is what gives each page its own identity without sixteen
 * bespoke layouts.
 *
 * `points` renders as the small checked list under the lede, and `cta` as the
 * button beneath that. Both are optional.
 *
 * `narrow` pulls the whole hero into the 820px column the legal clauses use,
 * so a legal page's eyebrow, title and lede start on the same line as the
 * paragraphs under them. Without it the title hugged the container edge while
 * the lede centred itself at 72ch.
 */
export default function PageHero({ eyebrow, title, lead, children, mark, points, cta, narrow }) {
  const hasMark = Boolean(mark)

  return (
    <section className={`page-hero${hasMark ? ' page-hero--split' : ''}`}>
      <div
        className={`container${hasMark ? '' : ' page-hero__wrap'}${
          !hasMark && narrow ? ' page-hero__wrap--narrow' : ''
        }`}
      >
        <div className={hasMark ? 'page-hero__grid' : undefined}>
          <div className="page-hero__copy">
            {eyebrow ? <p className="eyebrow reveal">{eyebrow}</p> : null}
            <h1 className="page-hero__title reveal">{title}</h1>
            {lead ? <p className="page-hero__lead reveal">{lead}</p> : null}

            {points?.length ? (
              <ul className="page-hero__points reveal">
                {points.map((point) => (
                  <li key={point}>
                    <Check size={15} />
                    {point}
                  </li>
                ))}
              </ul>
            ) : null}

            {cta ? (
              <div className="page-hero__cta reveal">
                <a
                  className="btn btn--primary btn--lg"
                  href={cta.scroll ? '/' : cta.href}
                  {...(cta.scroll ? { 'data-scroll': cta.scroll } : {})}
                >
                  {cta.label}
                  <ArrowRight size={18} />
                </a>
              </div>
            ) : null}

            {children}
          </div>

          {hasMark ? (
            <div className="page-hero__mark reveal">
              <PageMark family={mark.family} accent={mark.accent} tone="light" />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
