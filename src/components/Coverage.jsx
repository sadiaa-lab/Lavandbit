import { COVERAGE } from '../data/home.js'

/**
 * Section 6 of the brief: the five markets, as a row of cards with real
 * photographs rather than a table.
 *
 * The table said the same thing, but it said it as text, and this is the
 * section where a reader decides whether the platform covers what they want
 * to trade. Each card pairs the market with a photograph of it and the
 * instruments behind it, and the heading per market keeps the structure
 * readable without one.
 */
export default function Coverage() {
  return (
    <section className="section markets" id="markets">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">{COVERAGE.eyebrow}</p>
          <h2 className="h2">{COVERAGE.title}</h2>
          <p className="lead">{COVERAGE.lead}</p>
        </div>

        <ul className="markets__grid">
          {COVERAGE.markets.map((market) => (
            <li className="market-card reveal" key={market.key}>
              <div className="market-card__shot">
                <img
                  src={market.image.src}
                  alt={market.image.alt}
                  width={720}
                  height={540}
                  loading="lazy"
                  fetchPriority="low"
                  decoding="async"
                />
              </div>
              <div className="market-card__body">
                <h3>{market.title}</h3>
                <p>{market.examples}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
