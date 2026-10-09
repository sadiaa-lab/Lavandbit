// The FAQ, from the operator's brief.
//
// The brief carries 36 questions in 7 groups. What is here is what survived
// after removing everything that depended on a detail the operator has not
// published: support hours, phone numbers, email addresses, the official
// domain, broker and AFSL details, deposit methods, withdrawal times, fee
// amounts, leverage ratios, and the promised account manager.
//
// That is a large cut, and it is worth being clear about why it is the right
// one. A FAQ is the page people check when they are deciding whether to trust
// a platform with money. An answer that says "usually within X business days"
// with no X, or that names a broker who may not be the broker, is worse than
// no answer at all. Each question below answers something we can actually
// stand behind. See src/data/seo.js, which builds the FAQPage structured data
// from this same array.

export const FAQ_GROUPS = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    items: [
      {
        q: 'What Is Lavandbit?',
        a: 'Lavandbit is a browser based AI trading platform for Australians. It scans crypto, forex, stock, gold and index markets around the clock and turns the data into trade signals, which you can approve yourself or let run automatically within your limits.',
      },
      {
        q: 'Who Can Join Lavandbit?',
        a: 'Anyone 18 or older who lives in Australia can apply. You need a valid photo ID and proof of address to finish verification.',
      },
      {
        q: 'How Do I Sign Up?',
        a: 'Fill in the short form on the homepage with your name, email and phone number. It takes under 2 minutes.',
      },
      {
        q: 'Do I Need Trading Experience?',
        a: 'No. Lavandbit is designed so a beginner can use it. Signal mode lets you approve every trade while you learn.',
      },
      {
        q: 'Is There A Lavandbit App?',
        a: 'No. There is no app to download. Lavandbit works in any web browser on your phone, tablet or computer. Any Lavandbit app in an app store is not ours.',
      },
      {
        q: 'How Do I Contact Lavandbit?',
        a: 'Use the form on our contact page. A person reads what you send and comes back to you.',
      },
    ],
  },
  {
    id: 'account',
    title: 'Account And Verification',
    items: [
      {
        q: 'How Do I Log In To Lavandbit?',
        a: 'Go to this website and click Log In at the top of the page. Use the email and password you set up. Always check the web address before entering your details.',
      },
      {
        q: 'What Documents Do I Need To Verify My Account?',
        a: 'You need a photo ID, such as a driver licence or passport, and a proof of address dated in the last 3 months, such as a utility bill or bank statement.',
      },
      {
        q: 'Why Do I Need To Verify My Identity?',
        a: 'Australian anti money laundering rules require it. Verification protects your account from fraud and stops criminals from misusing the platform.',
      },
      {
        q: 'How Long Does Verification Take?',
        a: 'It depends on how quickly your documents are reviewed and whether they are clear enough to read. If something is missing we will ask you for it rather than leave you waiting.',
      },
      {
        q: 'Can I Have More Than One Account?',
        a: 'No. Each person can hold one Lavandbit account. That helps keep every account secure.',
      },
      {
        q: 'How Do I Close My Account?',
        a: 'Message us through the contact page. We will help you withdraw any remaining balance before the account is closed.',
      },
    ],
  },
  {
    id: 'deposits',
    title: 'Deposits And Withdrawals',
    items: [
      {
        q: 'What Is The Lavandbit Minimum Deposit?',
        a: 'The minimum deposit is AU$250. You can start with that amount and add more later only if you choose to.',
      },
      {
        q: 'How Do I Make A Withdrawal?',
        a: 'Log in, go to your dashboard and request a withdrawal from there. How quickly one is processed depends on the account you hold and its terms, so read those before you deposit rather than after.',
      },
      {
        q: 'Are There Withdrawal Fees?',
        a: 'Fees depend on the account you hold, and they are set out in the terms of that account. Check them before you deposit, and ask us if anything is unclear.',
      },
    ],
  },
  {
    id: 'trading',
    title: 'AI And Trading',
    items: [
      {
        q: 'How Does The AI Decide When To Trade?',
        a: 'It studies live prices, chart patterns, economic data and news. When it spots a setup that fits your risk settings, it creates a signal for you to review or act on.',
      },
      {
        q: 'What Is The Difference Between Automated And Signal Mode?',
        a: 'In Automated mode the AI places trades for you within your limits. In Signal mode you get the trade idea and decide whether to take it. You can switch between them at any time.',
      },
      {
        q: 'What Can I Trade?',
        a: 'Crypto such as Bitcoin and Ethereum, forex pairs such as AUD/USD, shares, gold and silver, and indices such as the ASX 200.',
      },
      {
        q: 'Can I Set My Own Risk Limits?',
        a: 'Yes. You choose your stop loss, take profit, daily limit and which markets the AI is allowed to trade.',
      },
      {
        q: 'Can I Stop The AI At Any Time?',
        a: 'Yes. One click pauses all automated trading. Open trades stay visible on your dashboard so you can manage them yourself.',
      },
      {
        q: 'Does Lavandbit Guarantee Profits?',
        a: 'No. No platform can honestly guarantee profits. AI helps with speed and discipline, but some trades will lose money.',
      },
    ],
  },
  {
    id: 'safety',
    title: 'Safety And Security',
    items: [
      {
        q: 'Is Lavandbit Legit Or A Scam?',
        a: 'Lavandbit is a technology platform. It does not hold client funds and it never promises guaranteed returns. The most reliable way to judge any platform is to start with the smallest deposit it accepts, request a withdrawal, and see how it is handled. We cover the downsides in our own review.',
      },
      {
        q: 'How Is My Data Protected?',
        a: 'Everything you send us travels over an encrypted connection, and your documents are stored securely. You can read the detail in our privacy policy.',
      },
      {
        q: 'How Can I Spot A Fake Lavandbit Website Or Caller?',
        a: 'Only use this website, and bookmark it rather than following links in messages. We never ask for your passwords, bank PINs or remote access to your computer, and we never ask for payment in gift cards or crypto to a personal wallet.',
      },
      {
        q: 'Someone Called Me Claiming To Be From Lavandbit. What Should I Do?',
        a: 'If you are unsure, hang up. Never give details to an inbound caller. If you think it was a scam, report it to Scamwatch at scamwatch.gov.au.',
      },
    ],
  },
  {
    id: 'fees',
    title: 'Fees And Tax',
    items: [
      {
        q: 'Does It Cost Anything To Join Lavandbit?',
        a: 'No. Registration is free. Trading costs, such as spreads, are charged on each trade.',
      },
      {
        q: 'What Trading Fees Will I Pay?',
        a: 'The fees that apply to you are set out in the terms of the account you hold. Read them before you deposit, and ask us if anything is not clear.',
      },
      {
        q: 'Do I Pay Tax On My Trading Profits?',
        a: 'Generally, yes. Profits may be taxed as capital gains or as income, depending on your situation. Lavandbit does not give tax advice, so speak to a registered tax agent about your own circumstances.',
      },
    ],
  },
]

export default {
  route: 'faq',
  meta: {
    title: 'Lavandbit FAQ | AI Trading, Deposits And Safety',
    description:
      'The most common Lavandbit questions answered: how to sign up, the AU$250 minimum deposit, how the AI trades and how to stay safe. Ask us anything else.',
    keywords: 'Lavandbit FAQ, Lavandbit withdrawal, Lavandbit minimum deposit, Lavandbit app, AI trading questions',
    ogImageAlt: 'Frequently asked questions about Lavandbit',
  },
  mark: { family: 'compass', accent: 'blue' },
  hero: {
    eyebrow: 'FAQ',
    title: 'Lavandbit FAQ: Your Questions, Answered',
    lead: 'Got a question before you start? Here are clear, honest answers, grouped by topic. If you cannot find what you need, send us a message and a person will answer it.',
    points: ['Grouped by topic', 'No sales voice', 'Ask us anything else'],
  },
}
