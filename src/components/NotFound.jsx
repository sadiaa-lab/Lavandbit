import { NOT_FOUND } from '../data/pages.js'
import { ArrowRight } from './icons.jsx'

/**
 * The 404 body.
 *
 * This ships as dist/404.html and is served with a real 404 status by the
 * rules in vercel.json, never as a fallback returning the homepage at HTTP
 * 200. A soft 404 tells a crawler that every broken URL is a real page and
 * tells a visitor they landed somewhere they did not.
 *
 * It carries no canonical, because a 404 has no canonical URL to point at.
 *
 * The band reuses the hero's photograph and scrim treatment, so a lost
 * visitor lands on something that still looks like the site rather than on a
 * bare page, and the one gold digit in the middle of the 404 is the only
 * colour on it that asks for attention. A collapsed version of this page
 * (code, eyebrow, title, one link) is deliberately not what this is: the
 * whole point of a 404 is to hand the visitor somewhere else to go.
 *
 * `.notfound__code` is also what the audit harness looks for to tell this
 * page apart from a soft 404, so the class stays.
 */
export default function NotFound() {
  return (
    <section className="notfound">
      <div className="notfound__media" aria-hidden="true">
        <img
          src="/images/lavandbit/hero-market.webp"
          alt=""
          width={1600}
          height={900}
          decoding="async"
        />
      </div>
      <div className="notfound__scrim" aria-hidden="true" />

      <div className="container notfound__wrap">
        <p className="notfound__code">
          4<span className="notfound__code-zero">0</span>4
        </p>
        <p className="eyebrow eyebrow--light reveal">{NOT_FOUND.eyebrow}</p>
        <h1 className="notfound__title reveal">{NOT_FOUND.title}</h1>
        <p className="notfound__lead reveal">{NOT_FOUND.lead}</p>

        <div className="notfound__actions reveal">
          <a className="btn btn--accent btn--lg" href={NOT_FOUND.cta.href}>
            {NOT_FOUND.cta.label}
            <ArrowRight size={18} />
          </a>
        </div>

        <nav className="notfound__links reveal" aria-label="Popular pages">
          {NOT_FOUND.links.map((link) => (
            <a className="btn btn--ghost" href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </section>
  )
}
