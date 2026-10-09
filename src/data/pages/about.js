// About Us, from the operator's brief.
//
// Two sections of that brief are not here and are worth naming, because their
// absence is a decision rather than an oversight:
//
//   Who Is Behind Lavandbit - needs real names, roles, photos and LinkedIn
//   profiles. None were supplied, and a team section with placeholders in it
//   is worse than no team section.
//
//   Lavandbit at a Glance - a table of company name, ABN, registered
//   address, broker partner, support hours and contact details. None supplied.
//
// The brief's own editor note says: "If a detail can't be confirmed, remove
// that line rather than leave it vague." Both sections come back the moment
// the operator has the details.
//
// Also dropped: the ACCC scam loss figures (unverifiable), the licensed broker
// and AFSL claims, "256-bit SSL" (the connection is encrypted, which is what
// the page says), and the promised account manager on Australian hours.

export default {
  route: 'about',
  meta: {
    title: 'About Lavandbit | Australia’s AI Trading Platform',
    description:
      'About Lavandbit: who we are, how we protect Australian investors, and why we built simple, transparent AI trading. Read our story.',
    keywords: 'about Lavandbit, Lavandbit company, AI trading platform Australia, is Lavandbit legit',
    ogImageAlt: 'About Lavandbit',
  },
  mark: { family: 'compass', accent: 'lime' },
  hero: {
    eyebrow: 'About Us',
    title: 'About Lavandbit: Making AI Trading Clear And Safe For Australians',
    lead: 'Lavandbit is an Australian focused AI trading platform. We built it for one reason: to give everyday people access to the same kind of data driven trading tools that big investors use, without the jargon, the hype or the hidden catches.',
    points: ['Built for Australians', 'Plain English signals', 'You keep control'],
    cta: { label: 'Register Free', scroll: '#register' },
  },
  sections: [
    {
      type: 'feature',
      eyebrow: 'Our Story',
      title: 'Our Story',
      paragraphs: [
        'Lavandbit started because of a gap in the market. Professional traders had powerful AI tools. Everyday Australians had confusing apps, endless charts and, too often, risky get rich quick offers.',
        'We set out to build something different: a platform that does the heavy research with AI, keeps the investor in control and is honest about risk from day one.',
        'Today Lavandbit helps Australians trade crypto, forex, stocks, commodities and indices from one simple, browser based dashboard.',
      ],
      image: {
        src: '/images/lavandbit/about-story.webp',
        width: 1100,
        height: 825,
        alt: 'Three colleagues talking through financial charts in an office',
      },
    },
    {
      type: 'feature',
      tint: true,
      eyebrow: 'Our Mission',
      title: 'Our Mission',
      lead: 'To make smart, AI assisted trading simple, transparent and accessible for every Australian.',
      paragraphs: [
        'That means a minimum deposit of AU$250 and signals written in plain English, clear fees, and a platform you can reach a person through when something needs explaining.',
      ],
      image: {
        src: '/images/lavandbit/about-mission.webp',
        width: 1100,
        height: 825,
        alt: 'A laptop showing an open cryptocurrency price chart',
      },
    },
    {
      type: 'cards',
      eyebrow: 'Our Values',
      title: 'What We Believe In',
      lead: 'Four things we hold ourselves to. If we ever stop doing them, this page stops being true.',
      items: [
        {
          icon: 'receipt',
          title: 'Transparency First',
          text: 'No hidden fees, no fake promises. We show the risks as clearly as the benefits.',
        },
        {
          icon: 'sliders',
          title: 'You Stay In Control',
          text: 'The AI works for you, inside the limits you set. You can pause, change or withdraw at any time.',
        },
        {
          icon: 'shield',
          title: 'Safety Over Speed',
          text: 'We would rather grow slowly with happy, well informed users than fast with surprised ones.',
        },
        {
          icon: 'chat',
          title: 'Plain Words',
          text: 'If a sentence needs a glossary, it needs rewriting. Nothing on this site is here to sound clever.',
        },
      ],
    },
    {
      type: 'checklist',
      icon: 'shield',
      eyebrow: 'Safety',
      title: 'How Lavandbit Protects Australian Investors',
      lead: 'These are the things we can promise, because they are how the platform is built.',
      items: [
        {
          icon: 'check', title: 'Identity Checks.',
          text: 'Every account is verified before it can trade, which is what stops fraud and money laundering.',
        },
        {
          icon: 'lock', title: 'An Encrypted Connection.',
          text: 'Everything you send us travels encrypted, and your documents are stored securely.',
        },
        {
          icon: 'chat', title: 'No Pressure Selling.',
          text: 'Our team will never push you to deposit more than you are comfortable with.',
        },
        {
          icon: 'shield', title: 'No Access To Your Device.',
          text: 'We never ask for your passwords, your bank PIN, or remote access to your computer.',
        },
      ],
    },
    {
      type: 'checklist',
      icon: 'alert',
      tone: 'warning',
      eyebrow: 'Fraud Watch',
      title: 'Our Stand Against Investment Scams',
      lead: 'Investment scams cost Australians a great deal of money every year, and the people who run them borrow the names of real platforms to look credible. We take that seriously.',
      items: [
        {
          icon: 'globe', title: 'Only Use This Website.',
          text: 'Fake sites copy trusted brand names. Bookmark ours rather than following a link in a message or an ad.',
        },
        {
          icon: 'chat', title: 'Treat An Unexpected Call As Suspect.',
          text: 'Anyone can say they are from Lavandbit. If you did not ask for the call, do not act on it.',
        },
        {
          icon: 'lock', title: 'We Never Ask For Access.',
          text: 'Not your password, not your bank PIN, and not remote access to your computer. Anyone who does is not us.',
        },
        {
          icon: 'coins', title: 'We Never Take Payment In Gift Cards Or Crypto.',
          text: 'Not to a personal wallet, and not for anything. That request is always a scam.',
        },
        {
          icon: 'target', title: 'Check Before You Send Money.',
          text: 'If something feels wrong, stop. Report it to Scamwatch at scamwatch.gov.au, and contact your bank straight away if you have already paid.',
        },
      ],
    },
    {
      type: 'checklist',
      icon: 'check',
      eyebrow: 'Our Promise',
      title: 'Our Promise To You',
      lead: 'Four things we commit to on every account, on every page, whether or not anyone is checking.',
      items: [
        { icon: 'alert', title: 'The Risks Come First.', text: 'We will always tell you the risks before you invest.' },
        { icon: 'scale', title: 'No Guaranteed Profits. Ever.', text: 'We will never promise returns, and we will never imply them.' },
        { icon: 'receipt', title: 'Withdrawals Stay Simple.', text: 'We will make withdrawals clear and straightforward.' },
        { icon: 'lock', title: 'Your Data Stays Yours.', text: 'We will treat your data and your money with care.' },
      ],
    },
  ],
  faq: {
    title: 'About Lavandbit: FAQs',
    items: [
      {
        q: 'Who Owns Lavandbit?',
        a: 'Lavandbit is an Australian focused technology company. This page describes how we operate and what we hold ourselves to.',
      },
      {
        q: 'Where Is Lavandbit Based?',
        a: 'Lavandbit serves Australian users, and the platform is built around the Australian market and the Australian trading day.',
      },
      {
        q: 'Is Lavandbit Regulated?',
        a: 'Lavandbit is a technology platform. It provides software and market information. It does not provide financial advice and it does not hold itself out as a licensed adviser.',
      },
      {
        q: 'How Can I Contact Lavandbit?',
        a: 'Use the form on our contact page. A person reads what you send and comes back to you.',
      },
      {
        q: 'Does Lavandbit Give Financial Advice?',
        a: 'No. Lavandbit provides AI tools and general information only. Consider speaking with a licensed financial adviser before investing.',
      },
    ],
  },
  cta: {
    title: 'Join Lavandbit Today',
    text: 'See how AI assisted trading can work for you. Registration is free and takes under 2 minutes.',
    label: 'Create My Free Account',
    scroll: '#register',
  },
  related: [
    { label: 'Frequently Asked Questions', text: 'The questions people ask before they sign up.', href: '/faq' },
    { label: 'Risk Disclosure', text: 'What trading can cost you, written so it can be understood.', href: '/risk-disclosure' },
    { label: 'Contact Us', text: 'Ask us anything before you sign up.', href: '/contact' },
  ],
}
