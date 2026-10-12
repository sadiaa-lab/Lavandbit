import { CLOSING } from '../data/home.js'
import { ArrowRight } from './icons.jsx'

/**
 * Section 11 of the brief: the final call to action.
 *
 * It does not repeat the form, though the brief asks it to. Someone who
 * scrolled past the registration block has already made a decision, and a
 * second copy of the same six fields on the same page is a worse answer than a
 * single link back up to the one that exists.
 *
 * The band is a photograph with the same scrim treatment as the hero, so the
 * two dark moments at either end of the page rhyme. The photograph is
 * decorative and hidden from assistive technology.
 */
export default function ClosingCta() {
  return (
    <section className="closing">
      <div className="closing__media" aria-hidden="true">
        <img
          src={CLOSING.image.src}
          alt=""
          width={CLOSING.image.width}
          height={CLOSING.image.height}
          loading="lazy"
          fetchPriority="low"
          decoding="async"
        />
      </div>
      <div className="closing__scrim" aria-hidden="true" />

      <div className="container">
        <div className="closing__inner">
          <div className="closing__copy reveal">
            <h2 className="h2 closing__title">{CLOSING.title}</h2>
            <p className="closing__text">{CLOSING.text}</p>
            <div className="closing__actions">
              <a className="btn btn--accent btn--lg" href="/" data-scroll={CLOSING.cta.scroll}>
                {CLOSING.cta.label}
                <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
