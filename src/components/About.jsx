import { ABOUT } from '../data/pages.js'
import PageHero from './PageHero.jsx'
import { ArrowRight, Check, Globe, Shield, Target } from './icons.jsx'

const BELIEF_ICONS = [Target, Shield, Check, Globe]
const AUDIENCE_ICONS = [Globe, Target, Check]

/**
 * The About page.
 *
 * Most of it is argument rather than biography. A visitor reading an About
 * page on a site like this wants to know whether the people behind it are
 * going to tell them the truth, so the sections that matter are the ones
 * stating beliefs and naming what we will not claim.
 *
 * The drawn charts this page used to carry were illustrations and have been
 * removed along with the ones on the homepage. The whole site is now free of
 * invented charts, which is also why there is no illustration disclaimer left
 * anywhere to read.
 */
export default function About() {
  return (
    <>
      <PageHero eyebrow={ABOUT.hero.eyebrow} title={ABOUT.hero.title} lead={ABOUT.hero.lead} />

      <section className="section about-story">
        <div className="container about-story__wrap">
          <h2 className="h2 reveal">{ABOUT.story.title}</h2>
          {ABOUT.story.paragraphs.map((p) => (
            <p className="reveal" key={p}>
              {p}
            </p>
          ))}
        </div>
      </section>

      <section className="section about-beliefs">
        <div className="container">
          <h2 className="h2 reveal">{ABOUT.beliefs.title}</h2>
          <ul className="beliefs">
            {ABOUT.beliefs.items.map((item, i) => {
              const Icon = BELIEF_ICONS[i]
              return (
                <li className="belief reveal" key={item.title}>
                  <span className="belief__icon">
                    <Icon size={21} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="section about-audience">
        <div className="container">
          <div className="section-head reveal">
            <h2 className="h2">{ABOUT.audience.title}</h2>
            <p className="lead">{ABOUT.audience.lead}</p>
          </div>

          <ul className="audience">
            {ABOUT.audience.items.map((item, i) => {
              const Icon = AUDIENCE_ICONS[i]
              return (
                <li className="audience__card reveal" key={item.title}>
                  <span className="audience__icon">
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

      <section className="section about-honesty">
        <div className="container about-honesty__grid">
          <div className="about-honesty__copy reveal">
            <h2 className="h2">{ABOUT.honesty.title}</h2>
            {ABOUT.honesty.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="about-cta reveal">
            <h3 className="about-cta__title">{ABOUT.cta.title}</h3>
            <p>{ABOUT.cta.text}</p>
            <div className="about-cta__actions">
              <a className="btn btn--primary" href={ABOUT.cta.primary.href} data-scroll={ABOUT.cta.primary.scroll}>
                {ABOUT.cta.primary.label}
                <ArrowRight size={17} />
              </a>
              <a className="btn btn--ghost" href={ABOUT.cta.secondary.href}>
                {ABOUT.cta.secondary.label}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
