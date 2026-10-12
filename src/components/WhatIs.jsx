import { WHAT_IS } from '../data/home.js'
import { Check } from './icons.jsx'

/**
 * Section 3 of the brief, with the platform's screen beside the copy.
 *
 * The screen is one of the operator's own mockups, presented in a frame
 * rather than cropped, and it carries the sample chip because the figures on
 * it are illustrative. What the site will not do is draw a chart and present
 * it as market data, which is the line the operator drew when the earlier
 * build's drawn panels came out.
 */
export default function WhatIs() {
  return (
    <section className="section what-is" id="what-is">
      <div className="container">
        <div className="what-is__grid">
          <figure className="shot shot--app what-is__shot reveal">
            <img
              src={WHAT_IS.image.src}
              alt={WHAT_IS.image.alt}
              width={WHAT_IS.image.width}
              height={WHAT_IS.image.height}
              loading="lazy"
              fetchPriority="low"
              decoding="async"
            />
            {WHAT_IS.image.sample ? <span className="shot__chip">Sample screen</span> : null}
          </figure>

          <div className="what-is__text">
            <p className="eyebrow reveal">{WHAT_IS.eyebrow}</p>
            <h2 className="h2 reveal">{WHAT_IS.title}</h2>
            <p className="lead reveal">{WHAT_IS.lead}</p>

            {WHAT_IS.paragraphs.map((paragraph) => (
              <p className="what-is__para reveal" key={paragraph}>
                {paragraph}
              </p>
            ))}

            <ul className="what-is__list reveal">
              {WHAT_IS.points.map((point) => (
                <li key={point}>
                  <span className="what-is__tick" aria-hidden="true">
                    <Check size={13} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
