import PageHero from './PageHero.jsx'
import PageMark from './PageMark.jsx'
import FaqAccordion from './FaqAccordion.jsx'
import { ArrowRight, Check, ICONS } from './icons.jsx'

/**
 * The renderer behind every content page.
 *
 * Sixteen pages share one set of section primitives and one visual language.
 * They do not share a layout: each page's own data decides which sections it
 * has and in what order, so no two pages run the same sequence. That is the
 * difference between a set of pages and sixteen copies of one page, and it is
 * also what keeps them maintainable. A fix to the table styling lands on every
 * page that has a table, rather than on whichever one somebody remembered.
 *
 * Section types are deliberately few. A page that needs a shape none of these
 * cover should get a new type here rather than a bespoke component, or the set
 * drifts.
 */

/* ---------- Sections ---------- */

function Prose({ s, mark, flip, short }) {
  // A short prose section and a long one want different shapes, and giving
  // them the same one is what made twenty seven sections look empty.
  //
  // Two paragraphs beside a full height mark is a section with more
  // decoration than content: the mark takes a third of the width and has
  // nothing to sit next to. Short sections get the editorial layout instead -
  // heading on one side, text on the other, no artwork, nothing but the words
  // filling the width.
  //
  // Long sections keep the split, because there the text is substantial
  // enough to hold its own side, and there a photograph or a mark is a
  // partner rather than filler.
  if (short) {
    return (
      <section className={`lp-section${flip ? ' lp-section--tint' : ''}`}>
        <div className="container">
          <div className={`lp-note lp-note--${flip ? 'right' : 'left'}`}>
            <header className="lp-note__head reveal">
              {s.eyebrow ? <p className="eyebrow">{s.eyebrow}</p> : null}
              <h2 className="h2">{s.title}</h2>
            </header>
            <div className="lp-prose lp-note__body reveal">
              {s.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  const side = flip ? 'left' : 'right'

  const body = (
    <>
      <header className="lp-head reveal">
        {s.eyebrow ? <p className="eyebrow">{s.eyebrow}</p> : null}
        <h2 className="h2">{s.title}</h2>
        {s.lead ? <p className="lead">{s.lead}</p> : null}
      </header>
      <div className="lp-prose reveal">
        {s.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </>
  )

  const media = s.image ? (
    <figure className="lp-split__media reveal">
      <img
        src={s.image.src}
        alt={s.image.alt}
        width={s.image.width}
        height={s.image.height}
        loading="lazy"
        fetchPriority="low"
        decoding="async"
      />
    </figure>
  ) : (
    <div className="lp-split__mark reveal" aria-hidden="true">
      <PageMark family={mark.family} accent={mark.accent} />
    </div>
  )

  return (
    <section className={`lp-section${s.tint ? ' lp-section--tint' : ''}`}>
      <div className="container">
        <div className={`lp-split lp-split--${side}`}>
          <div className="lp-split__body">{body}</div>
          {media}
        </div>
      </div>
    </section>
  )
}

/** Whether a prose section is too thin to carry a full height mark beside it. */
export const isShortProse = (s) =>
  s.type === 'prose' && s.paragraphs.join(' ').length < 400 && !s.image

function Steps({ s }) {
  return (
    <section className="lp-section lp-section--tint">
      <div className="container">
        <header className="lp-head lp-head--center reveal">
          {s.eyebrow ? <p className="eyebrow">{s.eyebrow}</p> : null}
          <h2 className="h2">{s.title}</h2>
          {s.lead ? <p className="lead">{s.lead}</p> : null}
        </header>
        <ol className={`lp-steps lp-steps--${s.steps.length >= 5 ? 'wide' : s.steps.length}`}>
          {s.steps.map((step) => (
            <li className="lp-step reveal" key={step.n}>
              <span className="lp-step__n">{step.n}</span>
              <h3 className="lp-step__title">{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Table({ s, flip }) {
  // A table can carry an image beside it. When it does, the two sit side by
  // side and the table keeps its own width rather than stretching across the
  // page, which is what makes a four row table look like a stranded ribbon on
  // a wide screen.
  const split = Boolean(s.image)

  const body = (
    <>
      <header className="lp-head reveal">
        {s.eyebrow ? <p className="eyebrow">{s.eyebrow}</p> : null}
        <h2 className="h2">{s.title}</h2>
        {s.lead ? <p className="lead">{s.lead}</p> : null}
      </header>
      <div className="lp-table reveal">
        <table>
          <thead>
            <tr>
              {s.columns.map((c) => (
                <th scope="col" key={c}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {s.rows.map((row) => (
              <tr key={row.join('|')}>
                {row.map((cell, i) =>
                  i === 0 ? (
                    <th scope="row" key={cell}>
                      {cell}
                    </th>
                  ) : (
                    <td key={`${cell}-${i}`}>{cell}</td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* `lp-note` is the two column editorial layout, and a lone paragraph
          dropped into it lands in the narrow column and wraps every four
          words. A table note is a caption, so it gets its own class. */}
      {s.note ? <p className="lp-table-note reveal">{s.note}</p> : null}
    </>
  )

  return (
    <section className={`lp-section${s.tint ? ' lp-section--tint' : ''}`}>
      {split ? (
        <div className="container">
          <div className={`lp-split lp-split--${flip ? 'left' : 'right'}`}>
            <div className="lp-split__body">{body}</div>
            <figure className="lp-split__media reveal">
              <img
              src={s.image.src}
              alt={s.image.alt}
              width={s.image.width}
              height={s.image.height}
              loading="lazy"
              fetchPriority="low"
              decoding="async"
            />
            </figure>
          </div>
        </div>
      ) : (
        <div className="container lp-wrap">{body}</div>
      )}
    </section>
  )
}

function Cards({ s }) {
  const count = s.items.length
  return (
    <section className="lp-section lp-section--tint">
      <div className="container">
        <header className="lp-head lp-head--center reveal">
          {s.eyebrow ? <p className="eyebrow">{s.eyebrow}</p> : null}
          <h2 className="h2">{s.title}</h2>
          {s.lead ? <p className="lead">{s.lead}</p> : null}
        </header>
        <ul className={`lp-cards lp-cards--${count >= 5 ? 'wide' : count}`}>
          {s.items.map((item) => {
            const Icon = ICONS[item.icon] ?? Check
            return (
              <li className="lp-card reveal" key={item.title}>
                <span className="lp-card__icon">
                  <Icon size={20} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/**
 * A section that pairs text with an image.
 *
 * `side` puts the image left or right, so two of these in a row alternate and
 * the page does not read as a single column with a picture bolted on. The
 * image is a real <img> with a real alt, not a background, because a
 * photograph of people is content and a screen reader should be told what it
 * shows.
 */
function Feature({ s, flip }) {
  return (
    <section className={`lp-section${s.tint ? ' lp-section--tint' : ''}`}>
      <div className="container">
        <div className={`lp-feature lp-feature--${flip ? 'left' : 'right'}`}>
          <div className="lp-feature__copy">
            <header className="lp-head reveal">
              {s.eyebrow ? <p className="eyebrow">{s.eyebrow}</p> : null}
              <h2 className="h2">{s.title}</h2>
              {s.lead ? <p className="lead">{s.lead}</p> : null}
            </header>
            <div className="lp-prose reveal">
              {s.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <figure className="lp-feature__media reveal">
            <img
              src={s.image.src}
              alt={s.image.alt}
              width={s.image.width}
              height={s.image.height}
              loading="lazy"
              fetchPriority="low"
              decoding="async"
            />
            {s.image.caption ? <figcaption>{s.image.caption}</figcaption> : null}
          </figure>
        </div>
      </div>
    </section>
  )
}

/**
 * A list of points.
 *
 * Defaults to cards, because a bare checklist of eight lines in a column is
 * the least attractive shape on the page and these sections carry the trust
 * copy. `variant: 'plain'` keeps the old list for places where a row of cards
 * would say more than the content does.
 *
 * `icon` sets the glyph for every item, so a section about warnings can use a
 * warning rather than eight ticks.
 */
function Checklist({ s }) {
  const items = s.items
  const Icon = ICONS[s.icon] ?? Check
  const asCards = s.variant !== 'plain' && items.length > 1

  return (
    <section className={`lp-section${s.tint === false ? '' : ' lp-section--tint'}`}>
      <div className="container">
        <header className={`lp-head${asCards ? ' lp-head--center' : ' lp-wrap'} reveal`}>
          {s.eyebrow ? <p className="eyebrow">{s.eyebrow}</p> : null}
          <h2 className="h2">{s.title}</h2>
          {s.lead ? <p className="lead">{s.lead}</p> : null}
        </header>

        {asCards ? (
          <ul className={`lp-points lp-points--${items.length >= 5 ? 'wide' : items.length}${s.tone === 'warning' ? ' lp-points--warning' : ''}`}>
            {items.map((item) => {
              const ItemIcon = ICONS[item.icon] ?? Icon
              return (
              <li className="lp-point reveal" key={item.title ?? item.text ?? item}>
                <span className="lp-point__icon" aria-hidden="true">
                  <ItemIcon size={18} />
                </span>
                <div>
                  {item.title ? <h3>{item.title}</h3> : null}
                  {item.text ? <p>{item.text}</p> : null}
                </div>
              </li>
              )
            })}
          </ul>
        ) : (
          <ul className="lp-checklist lp-wrap">
            {items.map((item) => (
              <li className="reveal" key={item.title ?? item.text ?? item}>
                <Icon size={17} />
                <span>
                  {item.title ? <strong>{item.title}</strong> : null}
                  {item.title ? ' ' : ''}
                  {item.text ?? ''}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

// Must stay in step with the FAMILIES map in PageMark.jsx.
const MARK_FAMILIES = ['lattice', 'rings', 'pulse', 'path', 'orbit', 'layers', 'compass', 'blocks']

const SECTIONS = { prose: Prose, steps: Steps, table: Table, cards: Cards, checklist: Checklist, feature: Feature }

/**
 * @param {object} page a page module from src/data/pages/
 */
export default function LandingPage({ page }) {
  return (
    <>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        lead={page.hero.lead}
        mark={page.mark}
        points={page.hero.points}
        cta={page.hero.cta}
      />

      {(() => {
        // Split sections alternate sides down the page, counted separately
        // from the section index so a full width card grid between two of
        // them does not break the alternation.
        //
        // They also each get a different mark. The first pass gave every
        // section on a page the same one, which meant the crypto page drew the
        // same lattice three times down its length. Rotating from the family
        // after the hero's own means no page repeats a mark, and the hero
        // still owns the one that identifies the page.
        let splitIndex = 0
        let markIndex = 0
        const start = Math.max(0, MARK_FAMILIES.indexOf(page.mark.family))

        return page.sections.map((s, i) => {
          const Section = SECTIONS[s.type]
          if (!Section) throw new Error(`${page.route}: unknown section type "${s.type}"`)
          const short = isShortProse(s)
          const splits = (s.type === 'prose' || s.type === 'feature' || s.type === 'table') && (s.type !== 'table' || Boolean(s.image))
          // The rule the operator asked for: content left and image right, then
          // image left and content right, and so on down the page.
          const flip = splits && splitIndex % 2 === 1
          // The mark rotates only for the sections that actually draw one. A
          // table with a real photograph beside it does not consume a family.
          const drawsMark = splits && !short && !s.image && !s.mark
          const mark = drawsMark
            ? { family: MARK_FAMILIES[(start + 1 + markIndex++) % MARK_FAMILIES.length], accent: page.mark.accent }
            : page.mark
          if (splits) splitIndex++
          // Keyed by position and type rather than by title, because two
          // sections on one page can legitimately share a heading.
          return <Section s={s} mark={mark} flip={flip} short={short} key={`${s.type}-${i}`} />
        })
      })()}

      {page.faq ? (
        <section className="lp-section lp-section--tint" id="faq">
          <div className="container lp-wrap">
            <header className="lp-head reveal">
              <h2 className="h2">{page.faq.title}</h2>
            </header>
            <div className="reveal">
              <FaqAccordion items={page.faq.items} />
            </div>
          </div>
        </section>
      ) : null}

      {page.cta || page.related?.length ? (
        <section className="closing">
          <div className="container">
            <div
              className={`closing__inner${
                page.cta && page.related?.length ? '' : ' closing__inner--single'
              }`}
            >
              {page.cta ? (
                <div className="closing__copy reveal">
                  <h2 className="h2 closing__title">{page.cta.title}</h2>
                  <p className="closing__text">{page.cta.text}</p>
                  <div className="closing__actions">
                    <a
                      className="btn btn--accent btn--lg"
                      href={page.cta.scroll ? '/' : page.cta.href}
                      {...(page.cta.scroll ? { 'data-scroll': page.cta.scroll } : {})}
                    >
                      {page.cta.label}
                      <ArrowRight size={18} />
                    </a>
                  </div>
                </div>
              ) : null}

              {/* The links that used to sit in their own section below this
                  one. Two stacked bands at the foot of a page read as two
                  endings; one band with the ways out inside it reads as the
                  end. */}
              {page.related?.length ? (
                <nav className="closing__related reveal" aria-labelledby="keep-reading">
                  <h3 className="closing__related-title" id="keep-reading">
                    Keep Reading
                  </h3>
                  <ul className="lp-related__list">
                    {page.related.map((link) => (
                      <li key={link.href}>
                        <a href={link.href}>
                          <span>
                            <strong>{link.label}</strong>
                            {link.text ? <small>{link.text}</small> : null}
                          </span>
                          <ArrowRight size={17} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}
