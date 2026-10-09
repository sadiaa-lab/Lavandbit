import PageHero from './PageHero.jsx'
import RegistrationForm from './RegistrationForm.jsx'
import { ArrowRight, Check, Chat, Clock, Shield } from './icons.jsx'

/**
 * Contact, from the operator's brief.
 *
 * The brief is built around contact channels: phone, email, live chat,
 * registered address, support hours and a complaints address. None of those
 * details were supplied, and a contact page listing an address nobody can
 * reach is worse than one that offers the route that actually works.
 *
 * So the page leads with the form, which is the one channel the site really
 * has, and says plainly that a person reads it. Everything that survived from
 * the brief is the part that does not depend on an unpublished detail: what
 * happens after you get in touch, where to look for a quick answer, and how to
 * tell a real message from a fake one.
 *
 * The form here is the same RegistrationForm component as the homepage, not a
 * copy of it - see the note at the top of that file.
 */

const AFTER = [
  {
    icon: Chat,
    title: 'A Person Reads It',
    text: 'Your message goes to a person, not a queue and not a bot. Tell us what you need and we will answer the actual question.',
  },
  {
    icon: Clock,
    title: 'We Come Back To You',
    text: 'We reply as quickly as we can. If your question needs an answer we cannot give, we will say so rather than guess.',
  },
  {
    icon: Shield,
    title: 'No Pressure, Ever',
    text: 'Asking a question does not commit you to anything. There is no sales script and nobody will push you toward a deposit.',
  },
]

const SELF_HELP = [
  { label: 'How Lavandbit Works', text: 'From sign up to your first trade, in three steps.', href: '/', scroll: '#how-it-works' },
  { label: 'Read The FAQ', text: 'Answers grouped by topic, including the awkward ones.', href: '/faq' },
  { label: 'Read The Risk Disclosure', text: 'What trading can cost you, written so it can be understood.', href: '/risk-disclosure' },
]

const SAFETY = [
  { text: 'We never ask for your password, your bank PIN, or remote access to your computer.' },
  { text: 'We never ask for payment in gift cards, or in crypto to a personal wallet.' },
  { text: 'We never promise guaranteed or fixed returns. Any message that does is not from us.' },
  { text: 'Only use this website. Bookmark it rather than following links in messages.' },
]

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact Lavandbit: Talk To A Real Person"
        lead="Questions about getting started, your account, or how any of it works? Send us your details and we will come back to you."
        mark={{ family: 'compass', accent: 'lime' }}
        points={['A person replies', 'No obligation', 'Australian users']}
      />

      <section className="section contact" id="contact-form-section">
        <div className="container contact__grid">
          <div className="contact__form reveal">
            <h2 className="h2 contact__form-title">Send Us Your Details</h2>
            <p className="contact__form-text">
              Use the same short form as the homepage. Tell us what you need in the notes and we will
              answer the right question the first time.
            </p>
            <RegistrationForm id="contact-form" compact />
          </div>

          <div className="contact__side">
            <h2 className="contact__side-title reveal">What Happens After You Get In Touch</h2>
            <ul className="expects">
              {AFTER.map((item) => {
                const Icon = item.icon
                return (
                  <li className="expects__item reveal" key={item.title}>
                    <span className="expects__icon">
                      <Icon size={19} />
                    </span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </section>

      <section className="lp-section lp-section--tint">
        <div className="container">
          <header className="lp-head lp-head--center reveal">
            <p className="eyebrow">Quick Answers</p>
            <h2 className="h2">Before You Write To Us</h2>
            <p className="lead">A lot of what people ask is already written down.</p>
          </header>
          <ul className="lp-related__list lp-related__list--three">
            {SELF_HELP.map((link) => (
              <li className="reveal" key={link.label}>
                <a href={link.href} {...(link.scroll ? { 'data-scroll': link.scroll } : {})}>
                  <span>
                    <strong>{link.label}</strong>
                    <small>{link.text}</small>
                  </span>
                  <ArrowRight size={17} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="lp-section">
        <div className="container lp-wrap">
          <header className="lp-head reveal">
            <p className="eyebrow">Fraud Watch</p>
            <h2 className="h2">How To Know It Is Really Us</h2>
            <p className="lead">
              Scammers sometimes pretend to be trusted companies, including this one. These four
              things are true of every real message from Lavandbit.
            </p>
          </header>
          <ul className="lp-checklist">
            {SAFETY.map((item) => (
              <li className="reveal" key={item.text}>
                <Check size={17} />
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
          <p className="lp-note reveal">
            If someone contacts you pretending to be Lavandbit, report it to Scamwatch at
            scamwatch.gov.au, and contact your bank straight away if you have sent money.
          </p>
        </div>
      </section>
    </>
  )
}
