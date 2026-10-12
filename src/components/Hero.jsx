import { HERO } from '../data/home.js'
import RegistrationForm from './RegistrationForm.jsx'
import { ArrowRight, Check } from './icons.jsx'

/**
 * Section 1 of the brief, with the registration form in it.
 *
 * The band is a real trading photograph behind a gradient scrim, with the
 * copy on the side the scrim keeps dark and the form on the other. The
 * photograph is decorative and is hidden from assistive technology, because it
 * carries no information the copy does not.
 *
 * The form lives here, at #register, and nowhere else on this page. One form
 * means one set of firstName, lastName, email, phone, agree and company ids;
 * a second copy is invalid markup and breaks the password managers and the
 * audit harness that select on those exact ids. Every "create account" link
 * on the site scrolls to this one.
 *
 * The full risk band sits further down the page. Because the form is up here
 * and the band is not, a short caution sits directly under the button, so the
 * downside is within a glance of it rather than a screen and a half away.
 */
export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__media" aria-hidden="true">
        <img
          src={HERO.image.src}
          srcSet={HERO.image.srcSet}
          sizes={HERO.image.sizes}
          alt=""
          width={HERO.image.width}
          height={HERO.image.height}
          fetchPriority="low"
          decoding="async"
        />
      </div>
      <div className="hero__scrim" aria-hidden="true" />

      <div className="container">
        <div className="hero__grid">
          <div className="hero__inner">
            <p className="eyebrow reveal">{HERO.eyebrow}</p>
            <h1 className="hero__title reveal">{HERO.title}</h1>
            <p className="hero__lead reveal">{HERO.lead}</p>

            <ul className="hero__quick reveal">
              {HERO.points.map((item) => (
                <li key={item}>
                  <Check size={15} />
                  {item}
                </li>
              ))}
            </ul>

            <div className="hero__actions reveal">
              <a className="btn btn--primary btn--lg" href="/" data-scroll={HERO.primaryCta.scroll}>
                {HERO.primaryCta.label}
                <ArrowRight size={18} />
              </a>
              <a className="btn btn--ghost btn--lg" href="/" data-scroll={HERO.secondaryCta.scroll}>
                {HERO.secondaryCta.label}
              </a>
            </div>

            <p className="hero__note reveal">{HERO.note}</p>
          </div>

          <div className="hero__form reveal" id="register">
            <RegistrationForm />
            <p className="hero__caution">
              {HERO.caution.text}{' '}
              <a href={HERO.caution.link.href}>{HERO.caution.link.label}</a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
