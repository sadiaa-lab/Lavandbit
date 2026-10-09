// The review page, from the operator's brief.
//
// A "is this a scam" page published by the company itself has to be careful
// about one thing above all: it cannot look like praise. The brief's editor
// note says as much, and the page is written to it. The cons section is real,
// the verdict names the thing that matters, and nothing claims a rating.
//
// Dropped: the broker partner and ASIC licence claims, "256-bit SSL", the
// dedicated account manager, every fee and withdrawal timeframe (all
// bracketed), the official domain and support address, and the "registered
// platform" line in the FAQ. None of it could be confirmed.

export default {
  route: 'review',
  meta: {
    title: 'Is Lavandbit Scam Or Legit? Honest Review 2026',
    description:
      'Is Lavandbit scam or legit? An honest review: how it works, the AU$250 deposit, the pros and cons, and how to spot fake Lavandbit sites.',
    keywords: 'Lavandbit review, is Lavandbit scam, is Lavandbit legit, Lavandbit Australia',
    ogImageAlt: 'Is Lavandbit scam or legit? An honest review',
  },
  mark: { family: 'blocks', accent: 'lime' },
  hero: {
    eyebrow: 'Review',
    title: 'Lavandbit Review: An Honest Look At The AI Trading Platform',
    lead: 'Thinking about trying Lavandbit? This page answers the questions most Australians ask before they sign up: what it is, how it works, what it costs, and how to check it is safe. We also cover the downsides, because trading always carries risk and you deserve the full picture.',
    points: ['Written by us, about us', 'Cons included', 'No star ratings'],
    cta: { label: 'Register Free With Lavandbit', scroll: '#register' },
  },
  sections: [
    {
      type: 'table',
      eyebrow: 'Quick Summary',
      title: 'Lavandbit At A Glance',
      columns: ['Feature', 'Details'],
      rows: [
        ['Platform type', 'Browser based AI trading platform'],
        ['Available in', 'Australia'],
        ['Minimum deposit', 'AU$250'],
        ['Markets', 'Crypto, forex, stocks, commodities, indices'],
        ['Trading modes', 'Automated mode and Signal mode'],
        ['App needed?', 'No, it runs in any web browser'],
        ['Registration fee', 'Free'],
        ['Trading costs', 'Charged by the broker on each trade'],
      ],
      note: 'Published by Lavandbit about Lavandbit. There are no star ratings or customer testimonials on this page, because we have no verified ones to publish.',
    },
    {
      type: 'prose',
      eyebrow: 'The Basics',
      title: 'What Is Lavandbit?',
      paragraphs: [
        'Lavandbit is an AI trading platform built for Australians. It uses machine learning to scan price charts, market news and trends around the clock, then turns that data into clear trade signals.',
        'You can act on those signals yourself, or let the platform place trades automatically within limits you set.',
      ],
    },
    {
      type: 'steps',
      eyebrow: 'How It Works',
      title: 'How Does Lavandbit Work?',
      steps: [
        { n: '01', title: 'Register For Free', text: 'Fill in a short form with your name, email and phone number. It takes under 2 minutes.' },
        { n: '02', title: 'Verify Your Identity', text: 'Every account is verified before it can trade. You will need photo ID and proof of address.' },
        { n: '03', title: 'Fund Your Account', text: 'Deposit a minimum of AU$250 to start. Nothing is charged at sign up.' },
        { n: '04', title: 'Choose Your Mode And Set Limits', text: 'Pick Automated or Signal mode. Set your stop loss, take profit and daily limits.' },
        { n: '05', title: 'Track And Adjust', text: 'Watch every trade on your dashboard. Pause, change settings or request a withdrawal at any time.' },
      ],
    },
    {
      type: 'cards',
      eyebrow: 'Features',
      title: 'Key Features In This Review',
      items: [
        { icon: 'clock', title: 'Around The Clock Scanning', text: 'The AI keeps watching markets while you work or sleep, so you get alerts on moves you might miss.' },
        { icon: 'target', title: 'Two Ways To Trade', text: 'Automated mode suits busy people. Signal mode suits those who want to approve every trade.' },
        { icon: 'scale', title: 'Risk Controls You Set', text: 'Stop loss, take profit and daily limits keep the AI inside your comfort zone.' },
        { icon: 'devices', title: 'No App Download', text: 'Lavandbit works on desktop, tablet and phone through your browser.' },
        { icon: 'chat', title: 'Support You Can Reach', text: 'Message us through the contact page and a person replies, not a bot.' },
      ],
    },
    {
      type: 'table',
      eyebrow: 'Both Sides',
      title: 'Lavandbit Pros And Cons',
      lead: 'This is the section that matters most on a review page, and the cons are not decoration.',
      columns: ['Pros', 'Cons'],
      rows: [
        ['Free registration', 'Trading can lose money, even with AI'],
        ['Low AU$250 starting deposit', 'Australian users only'],
        ['Automated and manual options', 'No mobile app, browser only'],
        ['Beginner friendly dashboard', 'AI signals are not guaranteed to be right'],
        ['Runs on any device', 'Broker spreads and fees apply to trades'],
      ],
    },
    {
      type: 'checklist',
      eyebrow: 'What It Costs',
      title: 'Lavandbit Fees And Minimum Deposit',
      lead: 'What we can state plainly, and what you should check before you deposit.',
      items: [
        { icon: 'check', title: 'Registration: free.', text: 'There is no charge to open an account.' },
        { icon: 'coins', title: 'Minimum deposit: AU$250.', text: 'That is the smallest amount you can open with, not an amount you are pushed toward.' },
        { icon: 'receipt', title: 'Trading costs:', text: 'spreads and commissions are charged on each trade by the broker holding your account. Read their fee schedule before you deposit.' },
      ],
    },
    {
      type: 'checklist',
      eyebrow: 'Trust',
      title: 'Is Lavandbit Scam Or Legit?',
      lead: 'Many people search "is Lavandbit a scam" before signing up, and for good reason. Online trading has many fake platforms, and checking before you deposit is smart. Instead of asking you to just trust us, here is how to check every point yourself.',
      items: [
        { icon: 'alert', title: 'No guaranteed profits.', text: 'Any platform that promises guaranteed returns is a red flag. Lavandbit does not, and we will not.' },
        { icon: 'receipt', title: 'Start small.', text: 'Begin with the AU$250 minimum and request a withdrawal before you add more. How a platform handles a withdrawal tells you more than any review.' },
        { icon: 'lock', title: 'You are never asked to share access.', text: 'We never ask for your password, your bank PIN, or remote access to your computer.' },
        { icon: 'check', title: 'Check the address bar.', text: 'Only use this website. Bookmark it rather than clicking links in messages.' },
      ],
    },
    {
      type: 'checklist',
      eyebrow: 'Fraud Watch',
      title: 'Scam Warning Signs: Fake Sites And Impersonators',
      lead: 'Popular brand names get copied. Scammers may build clone websites, run fake ads or call people while pretending to be from Lavandbit. Watch for these:',
      items: [
        { icon: 'globe', title: 'A Different Web Address', text: 'The address in front of you is not this one. Bookmark our site rather than following a link from a message or an ad.' },
        { icon: 'scale', title: 'Promised Profits', text: 'Anyone promising guaranteed or fixed daily profits is not us. No honest platform can promise that.' },
        { icon: 'receipt', title: 'Pressure To Deposit', text: 'Being pushed to send more money quickly, or before an offer ends. Real account setup does not work that way.' },
        { icon: 'devices', title: 'Remote Access Requests', text: 'Anyone asking to control your computer, through AnyDesk, TeamViewer or anything similar.' },
        { icon: 'coins', title: 'Gift Cards Or Crypto Payments', text: 'A request to pay in gift cards, or in crypto to a personal wallet, is always a scam.' },
        { icon: 'alert', title: 'A Lavandbit App', text: 'There is no Lavandbit app on the App Store or Google Play. Anything using our name there is not ours.' },
      ],
    },
    {
      type: 'steps',
      eyebrow: 'If It Happens',
      title: 'What To Do If You Spot A Fake Lavandbit Site',
      steps: [
        { n: '01', title: 'Stop All Contact', text: 'Do not send any money, and do not share any more information.' },
        { n: '02', title: 'Contact Your Bank', text: 'Straight away, if you have already paid anything. The sooner they know, the more they can do.' },
        { n: '03', title: 'Report It', text: 'Report it to Scamwatch at scamwatch.gov.au and to ReportCyber at cyber.gov.au.' },
        { n: '04', title: 'Tell Us', text: 'Message us through the contact page so we can warn other users.' },
      ],
    },
    {
      type: 'prose',
      eyebrow: 'No App',
      title: 'Is There A Lavandbit App?',
      paragraphs: [
        'No. There is no Lavandbit app to download from the App Store or Google Play. Lavandbit runs fully in your web browser. If you see an app using our name, it is not ours.',
      ],
    },
    {
      type: 'checklist',
      eyebrow: 'Who It Suits',
      title: 'Who Should Use Lavandbit?',
      lead: 'This section is here to help you rule yourself out, which is more useful than a list of reasons to sign up.',
      items: [
        { icon: 'clock', title: 'It may suit you if you', text: 'are new to trading and want simple signals, are busy and cannot watch markets all day, or want to start small with AU$250.' },
        { icon: 'alert', title: 'It may not suit you if you', text: 'cannot afford to lose the money you deposit, want guaranteed or fixed returns, or live outside Australia.' },
      ],
    },
    {
      type: 'prose',
      eyebrow: 'The Verdict',
      title: 'Final Verdict',
      paragraphs: [
        'Lavandbit offers an easy way for Australians to try AI assisted trading. It has a low starting deposit, works in the browser, and gives you a choice between automated and manual trading.',
        'The main thing to remember is that no AI can remove risk. Start small, set your limits, and only trade money you can afford to lose.',
      ],
    },
  ],
  faq: {
    title: 'Lavandbit Review FAQs',
    items: [
      {
        q: 'Is Lavandbit A Scam?',
        a: 'Lavandbit is a technology platform, not a broker. It does not hold client funds and it does not promise returns. To stay safe, only use this website, and never share your password or give anyone remote access to your computer.',
      },
      {
        q: 'Is Lavandbit Legit?',
        a: 'The most reliable way to judge any platform is to test it. Start with the smallest deposit it accepts, request a withdrawal, and see how it is handled before you commit more.',
      },
      {
        q: 'How Much Do I Need To Start With Lavandbit?',
        a: 'The minimum deposit is AU$250. Registration is free.',
      },
      {
        q: 'Can I Withdraw My Money From Lavandbit?',
        a: 'Yes. You can request a withdrawal from your dashboard at any time. How quickly one is processed depends on the account you hold and its terms, so read those before you deposit.',
      },
      {
        q: 'Is Lavandbit Available Outside Australia?',
        a: 'No. Lavandbit currently serves Australian users only.',
      },
      {
        q: 'Does Lavandbit Guarantee Profits?',
        a: 'No. AI helps with speed and analysis, but all trading carries risk of loss.',
      },
    ],
  },
  cta: {
    title: 'Ready When You Are',
    text: 'Registration is free and takes under 2 minutes. Nothing trades until you set your rules, and you can stop at any point.',
    label: 'Create My Free Account',
    scroll: '#register',
  },
  related: [
    { label: 'How Lavandbit Works', text: 'The four steps, and what the AI does behind them.', href: '/how-it-works' },
    { label: 'Risk Management Tools', text: 'The limits that keep the AI inside your comfort zone.', href: '/risk-management-tools' },
    { label: 'Risk Disclosure', text: 'The downside, written plainly.', href: '/risk-disclosure' },
  ],
}
