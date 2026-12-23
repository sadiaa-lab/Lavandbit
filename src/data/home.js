// =========================================================
// Homepage copy.
// =========================================================
// Written for Lavandbit from the operator's homepage brief and the flow of
// the brand's reference site. The structure follows the brief; the words are
// Lavandbit's own, not a copy of anyone else's page.
//
// Two things the brief specifies are not published, because the operator
// chose to keep only the claims that could be verified:
//   * "Partnered with regulated brokers" and "Demo mode available" from the
//     trust bar, and the trust bar's own editor note says to keep only what is
//     true for the platform.
//   * "A dedicated account manager will call you" from the hero micro copy.
// The brief's insurance and custody wording in the safety section is dropped
// for the same reason.
//
// House rules this file is still written to:
//   * no dashes of any kind in the visible strings
//   * Title Case on every heading
//   * no invented figures. AU$250 is the operator's own figure.
//   * contractions in the marketing copy
// =========================================================

// ---------------------------------------------------------
// Section 1 - Hero and registration form
// ---------------------------------------------------------
export const HERO = {
  eyebrow: 'AI Trading Platform',
  title: 'Lavandbit: The AI Trading Platform Built For Australia',
  lead: 'Lavandbit reads crypto, forex, stocks and commodities around the clock, then hands you clear signals or trades them for you. You set the rules. It does the watching.',
  // The brief's four points, in Lavandbit's wording.
  points: [
    'AI market scanning, around the clock',
    'Start with AU$250',
    'No app to download',
    'Free registration in under 2 minutes',
  ],
  primaryCta: { label: 'Create My Free Account', scroll: '#register' },
  secondaryCta: { label: 'See How It Works', scroll: '#how-it-works' },
  // The photograph behind the band. Decorative: it is a backdrop, so it is
  // hidden from assistive technology rather than described.
  //
  // Two widths, because this is a full bleed band and a phone does not need
  // the desktop file. It is blurred and scrimmed in CSS on top of that, so
  // the smaller cut is indistinguishable from the larger one.
  image: {
    src: '/images/lavandbit/hero-market.webp',
    srcSet:
      '/images/lavandbit/hero-market-640.webp 640w, /images/lavandbit/hero-market.webp 1200w',
    sizes: '100vw',
    width: 1200,
    height: 675,
  },
  // The short caution under the form. The form sits in the hero, above the
  // full risk band, so the downside has to be within a glance of the button
  // rather than a screen and a half away.
  caution: {
    text: 'Trading carries risk. You can lose money you put in. Read the',
    link: { label: 'Risk Disclosure', href: '/risk-disclosure' },
  },
  // The brief's micro copy, minus the promised account manager call, which
  // could not be verified.
  note: 'Free to register. A real person is one message away from the contact page.',
}

// ---------------------------------------------------------
// Section 2 - Trust bar
// ---------------------------------------------------------
// The brief lists four items and marks two of them with an editor note saying
// to keep only claims that are true. These four are true by construction, so
// the strip carries a full row.
export const TRUST = [
  {
    icon: 'globe',
    title: 'Australian Focused',
    text: 'Built for Australian traders, with support you can reach from the contact page.',
  },
  {
    icon: 'devices',
    title: 'No App Needed',
    text: 'Lavandbit runs in your browser on a desktop, tablet or phone. Nothing to install.',
  },
  {
    icon: 'sliders',
    title: 'Your Rules In Charge',
    text: 'You set stop loss, take profit and daily limits, and the engine works inside them.',
  },
  {
    icon: 'lock',
    title: 'Encrypted Connection',
    text: 'Everything you send travels over an encrypted connection, and is never sold on.',
  },
]

// ---------------------------------------------------------
// Section 3 - What is it
// ---------------------------------------------------------
export const WHAT_IS = {
  eyebrow: 'The Basics',
  title: 'What Is Lavandbit?',
  lead: 'Lavandbit is an AI trading platform made for everyday Australians. It studies price charts, market news and longer term trends, then turns what it finds into plain trade signals you can act on, or let run on their own.',
  paragraphs: [
    'You don’t need years of trading experience to start. Choose your budget and your risk level, and let the engine carry the research that usually eats the evening.',
  ],
  // Three short points under the paragraph, so the section reads as a summary
  // rather than a wall of prose next to a photograph.
  points: [
    'Signals written in plain English, not trader shorthand',
    'Your limits are set by you, not by the engine',
    'Runs in your browser, with nothing to download',
  ],
  image: {
    src: '/images/lavandbit/app-trading.webp',
    width: 900,
    height: 761,
    alt: 'A phone showing a trading screen with a Bitcoin chart and sample figures',
    // The screen carries figures, so the frame says they are samples. A
    // picture of prices is read as live prices until something says
    // otherwise, which is the rule the whole site follows.
    sample: true,
  },
}

// ---------------------------------------------------------
// Section 4 - How it works
// ---------------------------------------------------------
export const HOW_IT_WORKS = {
  eyebrow: 'Getting Started',
  title: 'How Lavandbit AI Works: 3 Simple Steps',
  steps: [
    {
      n: '01',
      title: 'Register Free',
      text: 'Fill in the short form. It takes less than 2 minutes.',
    },
    {
      n: '02',
      title: 'Fund Your Account',
      text: 'Start with a minimum deposit of AU$250.',
    },
    {
      n: '03',
      title: 'Trade With AI',
      text: 'Choose manual signals or automated trading, set your limits, then follow every trade on your dashboard.',
    },
  ],
  // Campaign (2026-12-23): this one button points at https://vectorai360.com/
  // in a new tab. It is the ONLY button on the homepage retargeted this way;
  // every other CTA still scrolls to #register.
  cta: { label: 'Start My Free Registration', href: 'https://vectorai360.com/' },
  image: {
    src: '/images/lavandbit/app-register.webp',
    width: 900,
    height: 1107,
    alt: 'A phone showing a wallet with a balance, recent transactions and sample figures',
    sample: true,
  },
}

// ---------------------------------------------------------
// Section 5 - Why choose
// ---------------------------------------------------------
export const WHY_CHOOSE = {
  eyebrow: 'Why Lavandbit',
  title: 'Why Australians Choose Lavandbit',
  // The photograph that takes one cell of the grid. Real trading imagery, as
  // asked for: a person at a multi screen desk, not an illustration.
  image: {
    src: '/images/lavandbit/trading-desk.webp',
    width: 1100,
    height: 825,
    alt: 'A trader at a desk watching several market screens',
  },
  reasons: [
    {
      icon: 'clock',
      title: 'An Engine That Never Sleeps',
      text: 'Markets move around the clock. Lavandbit keeps scanning while you sleep or work, so nothing has to wait for you.',
    },
    {
      icon: 'shield',
      title: 'Risk Controls You Set',
      text: 'Stop loss, take profit and daily limits stay in your hands. The engine works inside the rules you choose.',
    },
    {
      icon: 'globe',
      title: 'Runs In Your Browser',
      text: 'Desktop, laptop, tablet or phone. Open Lavandbit in a browser and you’re in. Nothing to download.',
    },
    {
      icon: 'target',
      title: 'Plain English Dashboard',
      text: 'Clean charts and clear signals, written the way a person would say them. No jargon to decode.',
    },
    {
      icon: 'chat',
      title: 'Real People On Support',
      // The brief's version promises a dedicated account manager will call
      // every new user. That was dropped as unverifiable, so the card says
      // what the site can actually honour instead.
      text: 'Send a message from the contact page and a person answers, not a bot.',
    },
    {
      icon: 'coins',
      title: 'Five Markets, One Account',
      text: 'Crypto, forex, stocks, commodities and indices, all from a single account.',
    },
  ],
}

// ---------------------------------------------------------
// Section 6 - Markets
// ---------------------------------------------------------
export const COVERAGE = {
  eyebrow: 'Markets',
  title: 'Markets You Can Trade With Lavandbit AI',
  lead: 'Five markets, one account. Each one lists the instruments behind it, so you can see what you are trading before you trade it.',
  columns: { market: 'Market', examples: 'Examples' },
  markets: [
    {
      key: 'crypto',
      title: 'Crypto',
      examples: 'Bitcoin, Ethereum, Solana',
      image: { src: '/images/lavandbit/market-crypto.webp', alt: 'A bitcoin coin resting on a keyboard in front of a price chart' },
    },
    {
      key: 'forex',
      title: 'Forex',
      examples: 'AUD/USD, EUR/USD, GBP/USD',
      image: { src: '/images/lavandbit/market-forex.webp', alt: 'United States banknotes laid out across a desk' },
    },
    {
      key: 'stocks',
      title: 'Stocks',
      examples: 'Tesla, Apple, BHP',
      image: { src: '/images/lavandbit/market-stocks.webp', alt: 'Office towers seen from street level' },
    },
    {
      key: 'commodities',
      title: 'Commodities',
      examples: 'Gold, Silver, Oil',
      image: { src: '/images/lavandbit/market-gold.webp', alt: 'Two gold bars resting on banknotes' },
    },
    {
      key: 'indices',
      title: 'Indices',
      examples: 'ASX 200, S&P 500, NASDAQ',
      image: { src: '/images/lavandbit/market-indices.webp', alt: 'A city skyline lit up at dusk' },
    },
  ],
}

// ---------------------------------------------------------
// Section 7 - Modes
// ---------------------------------------------------------
export const MODES = {
  eyebrow: 'Your Call',
  title: 'Automated Trading Or Manual Signals: You Decide',
  modes: [
    {
      key: 'automated',
      title: 'Automated Mode',
      text: 'The engine opens and closes trades inside the rules you set. Good when your day is already full.',
      tag: 'Hands off',
    },
    {
      key: 'signal',
      title: 'Signal Mode',
      text: 'Lavandbit suggests the trade and you decide whether to take it. Good when you want your hands on the wheel.',
      tag: 'Hands on',
    },
  ],
  note: 'You can switch between the two whenever you like.',
}

// ---------------------------------------------------------
// Section 8 - Safety
// ---------------------------------------------------------
// The brief's four items, minus the two it cannot stand behind: the broker
// partner claim, which names a regulatory relationship, and the custody line
// about where funds are held. What remains is true by construction.
export const SAFE = {
  eyebrow: 'Trust',
  title: 'Is Lavandbit Safe And Legit?',
  lead: 'Trust isn’t something a website can ask for. Here is what Lavandbit actually does.',
  items: [
    {
      icon: 'lock',
      title: 'Your Data',
      text: 'Everything you send travels over an encrypted connection, on every page of this site.',
    },
    {
      icon: 'receipt',
      title: 'Clear Fees',
      text: 'Registration is free, and anything you pay is written out before you commit to it.',
    },
    {
      icon: 'sliders',
      title: 'Full Control',
      text: 'Withdraw or pause trading whenever you want. The account stays yours.',
    },
  ],
}

// ---------------------------------------------------------
// Section 9 - Who it is for
// ---------------------------------------------------------
export const AUDIENCE = {
  eyebrow: 'Who It Suits',
  title: 'Who Is Lavandbit For?',
  people: [
    {
      icon: 'target',
      title: 'Beginners',
      text: 'You want to try trading without spending months learning complex charts.',
    },
    {
      icon: 'clock',
      title: 'Busy Professionals',
      text: 'You can’t watch markets all day, but you’d like a system that does.',
    },
    {
      icon: 'bars',
      title: 'Experienced Traders',
      text: 'You want faster data and automation behind your own strategy.',
    },
    {
      icon: 'globe',
      title: 'Australians',
      text: 'You want a platform built around local markets and local support.',
    },
  ],
}

// ---------------------------------------------------------
// Risk band - above the form, and not from the brief
// ---------------------------------------------------------
// Kept on purpose. The brief has a footer risk disclosure but no band, and the
// standing rule for these sites is that a reader meets the downside before
// being asked for a phone number. Removable in one edit if the operator would
// rather the brief be followed exactly.
export const RISK = {
  eyebrow: 'Read This First',
  title: 'Trading Carries Risk. Here Is The Honest Version.',
  lead: 'You deserve to meet the downside before you sign up, not after the first bad week.',
  points: [
    {
      title: 'You Can Lose Money',
      text: 'Trading with leverage means losses can arrive faster than you expect. That is as true here as it is anywhere else.',
    },
    {
      title: 'Automation Isn’t A Promise',
      text: 'The engine follows your rules faithfully. It can’t promise that those rules will win.',
    },
    {
      title: 'The Past Predicts Nothing',
      text: 'A good month tells you what happened. It says nothing about what comes next.',
    },
    {
      title: 'Only Trade What You Can Lose',
      text: 'Never borrow money to fund an account, and never use money you need for something else.',
    },
    {
      title: 'We Aren’t Your Adviser',
      text: 'Lavandbit is a technology platform. We don’t give financial advice and we don’t manage your money for you.',
    },
  ],
  cta: { label: 'Read The Full Risk Disclosure', href: '/risk-disclosure' },
}

// ---------------------------------------------------------
// Section 10 - FAQ
// ---------------------------------------------------------
export const FAQ_TEASER = {
  eyebrow: 'Questions',
  title: 'Frequently Asked Questions',
  items: [
    {
      q: 'What Is Lavandbit?',
      a: 'Lavandbit is an AI trading platform for Australians. It analyses markets and gives trade signals, or runs automated trades inside the rules you set.',
    },
    {
      q: 'Is There An App?',
      a: 'No download is needed. Lavandbit runs fully in your web browser on any device.',
    },
    {
      q: 'How Much Do I Need To Start?',
      a: 'The minimum deposit is AU$250.',
    },
    {
      q: 'Is Lavandbit Available In Australia?',
      a: 'Yes. Lavandbit is built for Australian users.',
    },
    {
      q: 'Do I Need Trading Experience?',
      a: 'No. The platform is beginner friendly, and you can reach us from the contact page if you get stuck.',
    },
    {
      q: 'Can I Withdraw My Money?',
      a: 'Yes. You can request a withdrawal from your dashboard at any time.',
    },
    {
      q: 'Does AI Trading Guarantee Profits?',
      a: 'No. AI improves speed and analysis, but all trading carries risk. Only trade what you can afford to lose.',
    },
  ],
  cta: { label: 'Read All The Questions', href: '/faq' },
}

// ---------------------------------------------------------
// Section 11 - Final call to action
// ---------------------------------------------------------
export const CLOSING = {
  title: 'Start Trading In Minutes',
  text: 'Registration is free, takes about two minutes, and puts a tireless engine to work behind the rules you set yourself.',
  cta: { label: 'Create My Lavandbit Account', scroll: '#register' },
  // Decorative backdrop, hidden from assistive technology. Full bleed, so it
  // is sized for the band rather than for a card.
  image: { src: '/images/lavandbit/closing-market.webp', width: 1600, height: 900 },
}
