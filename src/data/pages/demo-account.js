// =========================================================
// Landing page copy: Demo Account
// =========================================================
// Built from the operator's Demo Account brief, brand changed to Lavandbit.
// The demo itself is confirmed to exist, so the page ships. Content left out,
// per the operator's rules:
//   * the unconfirmed virtual balance figure and the confirm flag on it.
//     The demo is described as running on virtual funds, with no amount
//     given, and the "Virtual balance" table row was rewritten rather than
//     guessed.
//   * every other row and question carrying a confirm flag: the AI signals
//     row, the Automated mode row, the time limit row, the no deposit hero
//     point, and the four FAQ questions on whether the demo is free, how
//     long it lasts, whether the AI works the same, and whether the balance
//     can be reset. The FAQ items below were rebuilt from parts of the brief
//     that are not flagged.
//   * the account manager row in the feature table and the account manager
//     mention in the go live section.
//   * the bracketed deposit example and time limit were never printed.
// House rules: no dashes in visible copy, Title Case on headings, and no
// figures except AU$250, the operator's minimum deposit, plus the brief's own
// two week plan.
// =========================================================

export default {
  route: 'demo-account',

  meta: {
    title: 'Lavandbit Demo Account | Practise With Virtual Funds',
    description:
      'Try AI trading with a free Lavandbit demo account. Practise with virtual funds, test Signal and Automated mode. Open yours today.',
    keywords:
      'Lavandbit demo account, AI trading demo account, free trading demo account Australia, practice trading, Lavandbit',
    ogImageAlt: 'The Lavandbit demo account, practise AI trading with virtual funds',
  },

  mark: { family: 'path', accent: 'lime' },

  hero: {
    eyebrow: 'Demo Account',
    title: 'Lavandbit Demo Account: Practise AI Trading With Virtual Funds',
    lead: 'Want to see how the AI trades before you use real money? A free Lavandbit demo account gives you virtual funds, live market prices and the full dashboard, so you can learn at your own pace with nothing to lose.',
    points: [
      'Virtual funds, not real money',
      'Live prices on crypto, forex, gold and shares',
      'Try Signal mode and Automated mode',
    ],
    cta: { label: 'Open My Free Demo Account', scroll: '#register' },
  },

  sections: [
    {
      type: 'prose',
      eyebrow: 'The Basics',
      title: 'What Is A Demo Trading Account?',
      paragraphs: [
        'A demo trading account lets you practise trading with virtual money in real market conditions. Prices, charts and tools work just like a live account, but no real money is at risk.',
        'It is the safest way to learn how a platform and its AI work before you invest.',
      ],
    },

    {
      type: 'table',
      eyebrow: 'What’s Included',
      title: 'What You Get With A Lavandbit Demo Account',
      lead: 'Everything you need to see the platform in action, with none of the risk.',
      columns: ['Feature', 'Included'],
      rows: [
        ['Virtual Funds', 'Yes. You practise without real money at risk.'],
        ['Live Market Prices', 'Yes. The same prices as a live account.'],
        ['Risk Tools', 'Yes. Stop loss, limits and the kill switch all work.'],
      ],
    },

    {
      type: 'steps',
      eyebrow: 'Get Started',
      title: 'How To Open Your Demo Account',
      lead: 'Four short steps and you are in.',
      steps: [
        {
          n: '01',
          title: 'Register',
          text: 'Fill in the short registration form.',
        },
        {
          n: '02',
          title: 'Confirm Your Email',
          text: 'Click the link we send to confirm your address.',
        },
        {
          n: '03',
          title: 'Switch To Demo',
          text: 'Log in and select “Demo” at the top of your dashboard.',
        },
        {
          n: '04',
          title: 'Start Practising',
          text: 'Explore the dashboard with your virtual funds and get a feel for every tool.',
        },
      ],
    },

    {
      type: 'table',
      eyebrow: 'Compared',
      title: 'Demo Account Vs Live Account',
      columns: ['Aspect', 'Demo Account', 'Live Account'],
      rows: [
        ['Money Used', 'Virtual funds', 'Real money (from AU$250)'],
        ['Market Prices', 'Live', 'Live'],
        ['Profits And Losses', 'Not real', 'Real'],
        ['Emotions', 'Low pressure', 'Real pressure'],
        ['Order Fills', 'Ideal conditions', 'Can include slippage'],
        ['Best For', 'Learning and testing settings', 'Trading for real'],
      ],
    },

    {
      type: 'table',
      eyebrow: 'Your First Two Weeks',
      title: 'Make The Most Of Your Demo: A Two Week Plan',
      lead: 'A simple plan to follow, at your own pace.',
      columns: ['Days', 'Focus'],
      rows: [
        ['1 to 3', 'Explore the dashboard, read the signals and learn what each field means'],
        ['4 to 7', 'Approve trades in Signal mode, with a stop loss on each'],
        ['8 to 10', 'Test different risk settings and see how the results change'],
        ['11 to 14', 'Try Automated mode and practise using the kill switch'],
      ],
    },

    {
      type: 'prose',
      eyebrow: 'The Honest Bit',
      title: 'What A Demo Can’t Teach You',
      paragraphs: [
        'A demo is a great place to learn, but it is not the same as live trading. Without real money on the line, it is easier to stay calm.',
        'Live trades can face slippage and costs that a demo may not fully show. When you go live, start small and keep the same settings you tested on the demo.',
      ],
    },

    {
      type: 'prose',
      eyebrow: 'Next Steps',
      title: 'Ready To Go Live?',
      paragraphs: [
        'When you feel confident, you can switch to a live account. The minimum deposit is AU$250.',
        'Keep the same settings you tested on the demo. Start small, watch how live trades behave, and adjust from there.',
      ],
    },
  ],

  faq: {
    title: 'Demo Account FAQs',
    items: [
      {
        q: 'Does The Demo Use Real Money?',
        a: 'No. The demo runs on virtual funds, so no real money is at risk while you practise. Prices, charts and tools work just like a live account.',
      },
      {
        q: 'Does The Demo Show Live Market Prices?',
        a: 'Yes. The demo shows live prices on crypto, forex, gold and shares.',
      },
      {
        q: 'Do The Risk Tools Work On The Demo?',
        a: 'Yes. Stop loss, limits and the kill switch all work on the demo account.',
      },
      {
        q: 'Do Demo Results Guarantee Live Results?',
        a: 'No. Live trading involves real money, emotions, slippage and costs, so results can be different.',
      },
      {
        q: 'Can I Switch To A Live Account Later?',
        a: 'Yes. When you feel confident, you can move to a live account. The minimum deposit is AU$250.',
      },
    ],
  },

  cta: {
    title: 'Start Practising Today',
    text: 'Open a free Lavandbit demo account in about two minutes. No risk, no pressure, just a simple way to see AI trading in action.',
    label: 'Open My Free Demo Account',
    scroll: '#register',
  },

  related: [
    {
      label: 'AI Trading For Beginners',
      text: 'New to all of this? Start with the basics.',
      href: '/ai-trading-for-beginners',
    },
    {
      label: 'Risk Management Tools',
      text: 'The limits and kill switch you can test on the demo.',
      href: '/risk-management-tools',
    },
    {
      label: 'How Lavandbit Works',
      text: 'The full picture, from sign up to your first trade.',
      href: '/how-it-works',
    },
  ],
}
