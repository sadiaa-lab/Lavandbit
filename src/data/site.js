// =========================================================
// Brand level facts: name, origin, navigation, footer.
// =========================================================
// Everything here is structural. No performance figures, no customer counts,
// no ratings and no licence numbers appear anywhere on this site, because we
// do not have verified ones to publish. A missing detail is honest. An
// invented one is not, and the operator has asked for no placeholder tokens
// either, so an unset value simply renders as nothing.
// =========================================================

export const BRAND = 'Lavandbit'

// The origin every absolute URL derives from: canonicals, og:url, JSON-LD ids,
// sitemap.xml and the build's head writer. Retyping it in five places is how
// one copy drifts, so it is imported rather than repeated.
export const SITE = 'https://lavandbit-au.com'

// The domain as it is displayed to a visitor, without the scheme.
export const DOMAIN = 'lavandbit-au.com'

// Where the sign up form posts. Offer name is what routes the lead to this
// brand at the relay; omit it and the lead lands in a shared default funnel.
// Same relay host as the brand's reference site, confirmed by the operator.
export const RELAY_ENDPOINT = 'https://meridianc-au.com/homeMailAction.php'
export const OFFER_NAME = 'Lavandbit-Site'

// The visitor's IP is added by the relay itself, never read or sent by the
// browser. The password is a template constant that ships in the public bundle
// of every site built on this template, not a secret.
export const ACCOUNT_PASSWORD = 'Lh23s3'

// Header and footer navigation. `scroll` marks the links that point at a
// section on the homepage rather than a page of their own, so the router
// knows to go home first when they are clicked from /about and friends.
//
// How It Works and Markets came out of here at the operator's request. Both
// are still in the footer, and both still exist on the homepage.
export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact Us', href: '/contact' },
]

export const FOOTER = {
  blurb:
    'Lavandbit is an AI trading platform built for Australian traders. Set your rules once, let the engine watch the markets, and stay in control of every trade.',
  // Every footer column lists pages and nothing else. Trading Modes, Markets
  // and Create Free Account came out at the operator's request on 2026-10-12.
  // How It Works moved up into Learn, and the legal pages replaced the
  // Platform column, so the set is now three columns of three.
  columns: [
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '/about' },
        { label: 'Contact Us', href: '/contact' },
        { label: 'FAQ', href: '/faq' },
      ],
    },
    {
      title: 'Learn',
      links: [
        { label: 'How It Works', href: '/how-it-works' },
        { label: 'Why Invest', href: '/why-invest' },
        { label: 'Is Lavandbit Legit?', href: '/review' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Terms & Conditions', href: '/terms' },
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Risk Disclosure', href: '/risk-disclosure' },
      ],
    },
  ],
  // Empty on purpose: the legal links are a column of their own now, and they
  // used to sit on the copyright line as well. The Footer renders no legal
  // nav at all when this is empty, so nothing is listed twice.
  legal: [],
  // Sits above the copyright on every page. Short enough to be read, which is
  // the point: a risk warning nobody finishes is not a warning.
  //
  // Wording from the operator's homepage brief. Note it deliberately does not
  // use contractions, unlike the rest of the site: a risk warning leaning
  // towards the formal reads as a warning rather than as marketing, and this
  // is the one paragraph on every page that has to land as a warning.
  riskNote:
    'Trading crypto, forex and CFDs involves high risk and may not suit every investor. You could lose some or all of your deposit. Past performance does not guarantee future results. Lavandbit does not provide financial advice. Please read our Risk Disclosure and Terms before trading.',
  copyright: `© ${new Date().getFullYear()} Lavandbit. All rights reserved.`,
}
