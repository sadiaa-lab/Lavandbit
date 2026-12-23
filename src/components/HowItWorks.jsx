import { HOW_IT_WORKS } from '../data/home.js'
import { ArrowRight } from './icons.jsx'

/**
 * Section 4 of the brief: the three steps, as a numbered run of rows on a
 * dark band rather than three cards on the light one.
 *
 * The band is deliberate. It is the middle of the page, where attention
 * drifts, and a photograph of someone actually checking a chart sits beside
 * the steps in the half of the grid the copy does not use.
 */
export default function HowItWorks() {
  return (
    <section className="section how" id="how-it-works">
      <div className="container">
        <div className="how__grid">
          <div className="how__copy">
            <p className="eyebrow eyebrow--light reveal">{HOW_IT_WORKS.eyebrow}</p>
            <h2 className="h2 how__title reveal">{HOW_IT_WORKS.title}</h2>

            <ol className="how__steps">
              {HOW_IT_WORKS.steps.map((step) => (
                <li className="how__step reveal" key={step.n}>
                  <span className="how__n">{step.n}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="how__cta reveal">
              {/* Campaign: the one button that leaves for vectorai360.com, in a
                  new tab. Only this one - the hero, header and closing CTAs all
                  still point at #register. */}
              <a
                className="btn btn--accent btn--lg"
                href={HOW_IT_WORKS.cta.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {HOW_IT_WORKS.cta.label}
                <ArrowRight size={18} />
              </a>
            </div>
          </div>

          <figure className="shot shot--app how__shot reveal">
            <img
              src={HOW_IT_WORKS.image.src}
              alt={HOW_IT_WORKS.image.alt}
              width={HOW_IT_WORKS.image.width}
              height={HOW_IT_WORKS.image.height}
              loading="lazy"
              fetchPriority="low"
              decoding="async"
            />
            {HOW_IT_WORKS.image.sample ? <span className="shot__chip">Sample screen</span> : null}
          </figure>
        </div>
      </div>
    </section>
  )
}
