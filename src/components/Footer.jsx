import { BRAND, FOOTER } from '../data/site.js'
import Logo from './Logo.jsx'
import { Alert } from './icons.jsx'

/**
 * Site footer.
 *
 * Carries the risk warning on every page rather than only on the risk
 * disclosure, because most visitors never open that page and the warning is
 * the one piece of copy that has to reach them anyway.
 */
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <a href="/" aria-label={`${BRAND} home`}>
              <Logo size={38} />
            </a>
            <p>{FOOTER.blurb}</p>
          </div>

          <div className="site-footer__cols">
            {FOOTER.columns.map((col) => (
              <nav key={col.title} aria-labelledby={`foot-${col.title}`}>
                <h2 id={`foot-${col.title}`} className="site-footer__heading">
                  {col.title}
                </h2>
                <ul>
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        {...(link.scroll ? { 'data-scroll': link.scroll } : {})}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="risk-note" role="note">
          <Alert size={20} />
          <p>{FOOTER.riskNote}</p>
        </div>

        <div className="site-footer__bottom">
          <p>
            {FOOTER.copyright} <span className="site-footer__domain">lavandbit-au.com</span>
          </p>
          {/* The legal links moved into a column of their own, which leaves
              this row holding one line. The list stays a list for the day a
              link comes back to it, and renders only when it has something
              in it. */}
          {FOOTER.legal.length ? (
            <nav aria-label="Legal">
              <ul className="site-footer__legal">
                {FOOTER.legal.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </div>
      </div>
    </footer>
  )
}
