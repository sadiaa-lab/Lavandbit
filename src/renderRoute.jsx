import Seo from './components/Seo.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import { LegalProvider } from './components/LegalModal.jsx'
import LandingPage from './components/LandingPage.jsx'

import Hero from './components/Hero.jsx'
import TrustStrip from './components/TrustStrip.jsx'
import WhatIs from './components/WhatIs.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import WhyChoose from './components/WhyChoose.jsx'
import Coverage from './components/Coverage.jsx'
import Modes from './components/Modes.jsx'
import Safe from './components/Safe.jsx'
import Audience from './components/Audience.jsx'
import RiskBand from './components/RiskBand.jsx'
import FaqTeaser from './components/FaqTeaser.jsx'
import ClosingCta from './components/ClosingCta.jsx'

import Contact from './components/Contact.jsx'
import FaqPage from './components/FaqPage.jsx'
import Terms from './components/Terms.jsx'
import Privacy from './components/Privacy.jsx'
import RiskDisclosure from './components/RiskDisclosure.jsx'
import ThankYou from './components/ThankYou.jsx'
import NotFound from './components/NotFound.jsx'

import { LANDING_PAGES } from './data/pages/index.js'

// =========================================================
// The page tree for a given route
// =========================================================
// Used twice: by the client, where App picks the route and renders it, and by
// the build, where renderToString runs over the same function to produce the
// static HTML. Keeping it to one function is what guarantees the baked markup
// hydrates without a mismatch.
//
// Fourteen content pages render through LandingPage, driven by their own data
// module, so each page's section order and mark come from the page rather than
// from a component. Contact and the FAQ have components of their own, because
// a live form and a set of grouped questions with a jump row are structures
// the shared renderer does not cover.
//
// The homepage section order, as the operator asked for it:
//
//   Hero (with the form), Trust strip, What is it, How it works, Why choose,
//   Markets, Modes, Safety, Who it is for, Risk band, FAQ, Closing CTA
//
// Three deliberate departures from the brief, each worth keeping written
// down:
//
//   * The form is here once, at #register, and it lives in the hero. One form
//     means one set of firstName, lastName, email, phone, agree and company
//     ids; the brief's hero form plus a second one at the end would be two,
//     which is invalid markup and breaks anything selecting on those ids.
//   * The risk band stays on the page, further down, and a short caution sits
//     directly under the form button so the downside is within a glance of it.
//     The operator moved the form into the hero, which puts it above the
//     band; the caution is what keeps the rule's intent.
//   * The FAQ sits before the closing band rather than last.
// =========================================================

const Layout = ({ routeName, children }) => (
  <LegalProvider>
    <Seo route={routeName} />
    <a className="skip-link" href="#main">
      Skip to content
    </a>
    <Header route={routeName} />
    <main id="main">{children}</main>
    <Footer />
  </LegalProvider>
)

const HOME = (
  <>
    <Hero />
    <TrustStrip />
    <WhatIs />
    <HowItWorks />
    <WhyChoose />
    <Coverage />
    <Modes />
    <Safe />
    <Audience />
    <RiskBand />
    <FaqTeaser />
    <ClosingCta />
  </>
)

const SPECIAL = {
  home: HOME,
  contact: <Contact />,
  faq: <FaqPage />,
  terms: <Terms />,
  privacy: <Privacy />,
  'risk-disclosure': <RiskDisclosure />,
  'thank-you': <ThankYou />,
  404: <NotFound />,
}

export function renderRoute(route) {
  if (route in SPECIAL) {
    return <Layout routeName={route}>{SPECIAL[route]}</Layout>
  }

  const page = LANDING_PAGES[route]
  if (page) {
    return (
      <Layout routeName={route}>
        <LandingPage page={page} />
      </Layout>
    )
  }

  // An unknown route key is a wiring mistake rather than a bad URL, and it
  // should say so at build time rather than render an empty shell.
  throw new Error(`renderRoute: no page for route "${route}"`)
}
