// =========================================================
// Landing page copy: How It Works
// =========================================================
// Built from the operator's How It Works brief, brand changed to Lavandbit.
// Content left out, per the operator's rules:
//   * the whole account manager call step, with its 24 hour timeframe. The
//     getting started process went from four steps to three, and the title
//     and meta description no longer promise four.
//   * the partner broker line and the "your money is held by the broker"
//     wording in the funding step.
//   * the deposit methods row, the where funds are held row and the
//     withdrawal time row from the deposits and withdrawals table, all
//     bracketed in the brief. Minimum deposit and the withdrawal request row
//     survive, which is most of that table gone.
//   * the unconfirmed verification timeframe in the FAQ, replaced with a
//     plain answer that promises nothing.
//   * the account manager mentions in the FAQ, the closing copy and the
//     setup help.
//   * the review link from the brief, remapped to /review.
// House rules: no dashes in visible copy, Title Case on headings, and no
// figures beyond the operator's AU$250 minimum and the brief's own two
// minutes.
// =========================================================

export default {
  route: 'how-it-works',

  meta: {
    title: 'How Does Lavandbit Work? AI Trading Explained',
    description:
      'See how Lavandbit works, from free sign up to your first AI trade. Learn what the AI does and how to set your risk limits. Register free.',
    keywords:
      'how does Lavandbit work, Lavandbit how it works, how AI trading works, Lavandbit',
    ogImageAlt: 'How Lavandbit works, from sign up to your first AI trade',
  },

  mark: { family: 'orbit', accent: 'light' },

  hero: {
    eyebrow: 'Step By Step',
    title: 'How Does Lavandbit Work? AI Trading Made Simple',
    lead: 'Lavandbit does the hard part of trading for you. It watches the markets, studies the data and spots possible trades. You stay in control of your money, your limits and every setting. Here is exactly how Lavandbit works, step by step.',
    cta: { label: 'Register Free In Two Minutes', scroll: '#register' },
  },

  sections: [
    {
      type: 'steps',
      eyebrow: 'Get Started',
      title: 'Getting Started With Lavandbit In 3 Steps',
      lead: 'The whole setup takes about two minutes of your time.',
      steps: [
        {
          n: '01',
          title: 'Create Your Free Account',
          text: 'Fill in the short form with your name, email and Australian phone number. Registration is free and takes about two minutes.',
        },
        {
          n: '02',
          title: 'Fund Your Account',
          text: 'The minimum deposit is AU$250. Your balance is ready to trade once the funds arrive.',
        },
        {
          n: '03',
          title: 'Choose A Mode And Start Trading',
          text: 'Pick Automated mode or Signal mode, set your risk limits, and the AI gets to work. You can track every trade from your dashboard.',
        },
      ],
    },

    {
      type: 'cards',
      eyebrow: 'Behind The Scenes',
      title: 'What The Lavandbit AI Does Behind The Scenes',
      lead: 'Here is what happens every time the AI looks for a trade. The loop runs 24/7, so the platform keeps watching even when you are not.',
      items: [
        {
          icon: 'radar',
          title: 'Collects Data',
          text: 'Live prices, charts, volume and market news from across crypto, forex, stocks and commodities.',
        },
        {
          icon: 'bars',
          title: 'Analyses Patterns',
          text: 'Machine learning models look for trends, momentum and price patterns.',
        },
        {
          icon: 'sliders',
          title: 'Checks Your Rules',
          text: 'Every idea is filtered through your risk limits and your chosen markets.',
        },
        {
          icon: 'target',
          title: 'Creates A Signal',
          text: 'A clear buy or sell idea with a suggested entry, stop loss and take profit.',
        },
        {
          icon: 'bolt',
          title: 'Acts Or Alerts',
          text: 'In Automated mode it places the trade. In Signal mode it waits for your approval.',
        },
      ],
    },

    {
      type: 'table',
      eyebrow: 'Compared',
      tint: true,
      image: {
        src: '/images/workspace.jpg',
        width: 1200,
        height: 900,
        alt: 'A workspace with laptops open on a shared table',
      },
      title: 'Automated Mode Vs Signal Mode',
      lead: 'Two ways to trade, and you can switch between them at any time.',
      columns: ['Aspect', 'Automated Mode', 'Signal Mode'],
      rows: [
        ['Who Places Trades', 'The AI, within your limits', 'You, after reviewing the signal'],
        ['Time Needed', 'Very little', 'A few minutes a day'],
        ['Best For', 'Busy people and beginners', 'People who want full control'],
        ['Can You Switch?', 'Yes, at any time', 'Yes, at any time'],
      ],
    },

    {
      type: 'checklist',
      eyebrow: 'Your Rules',
      title: 'You Stay In Control Of Risk',
      lead: 'The AI only works inside the rules you set. You can adjust these at any time:',
      items: [
        { icon: 'alert', title: 'Stop Loss.', text: 'Closes a trade if the price moves too far against you.' },
        { icon: 'clock', title: 'Take Profit.', text: 'Locks in gains when a price target is hit.' },
        { icon: 'sliders', title: 'Daily Limit.', text: 'Caps how much can be traded each day.' },
        { icon: 'coins', title: 'Market Choice.', text: 'Turn markets on or off, such as crypto only.' },
        { icon: 'shield', title: 'Pause Button.', text: 'Stops all automated trading with one click.' },
      ],
    },

    {
      type: 'cards',
      eyebrow: 'The Dashboard',
      title: 'Your Lavandbit Dashboard',
      lead: 'Everything is in one simple, browser based dashboard. No app download needed.',
      items: [
        {
          icon: 'devices',
          title: 'Runs In Your Browser',
          text: 'Open it on a phone, a tablet or a laptop. Nothing to install.',
        },
        {
          icon: 'clock',
          title: 'Trades In Real Time',
          text: 'Open and closed trades, kept up to date as they happen.',
        },
        {
          icon: 'receipt',
          title: 'Your Balance And History',
          text: 'Account balance and trade history in one place.',
        },
        {
          icon: 'sliders',
          title: 'Signals And Settings',
          text: 'See current AI signals and change your settings.',
        },
        {
          icon: 'exchange',
          title: 'Deposits And Withdrawals',
          text: 'Send a request any time from your dashboard.',
        },
      ],
    },

    {
      type: 'table',
      eyebrow: 'Funding',
      image: {
        src: '/images/markets.jpg',
        width: 1200,
        height: 900,
        alt: 'City lights across a continent seen from orbit at night',
      },
      title: 'How Deposits And Withdrawals Work',
      columns: ['Item', 'Details'],
      rows: [
        ['Minimum Deposit', 'AU$250'],
        ['Withdrawals', 'Request any time from your dashboard'],
      ],
    },

    {
      type: 'checklist',
      eyebrow: 'Before You Start',
      title: 'What You Need To Get Started',
      items: [
        { icon: 'globe', title: 'Be 18 Or Older.', text: 'Lavandbit accounts are for Australian residents.' },
        { icon: 'check', title: 'A Photo ID.', text: 'A driver licence or passport is fine.' },
        { icon: 'alert', title: 'Proof Of Address.', text: 'A recent bill or bank statement will do.' },
        { icon: 'receipt', title: 'A Minimum Deposit Of AU$250.', text: 'That is the starting amount for a live account.' },
        { icon: 'devices', title: 'A Device With A Web Browser.', text: 'No app to install.' },
      ],
    },
  ],

  faq: {
    title: 'How Lavandbit Works: FAQs',
    items: [
      {
        q: 'How Does Lavandbit Work?',
        a: 'Lavandbit uses AI to scan markets 24/7 and create trade signals. You either approve each trade yourself or let the platform trade automatically within your limits.',
      },
      {
        q: 'Do I Need Trading Experience?',
        a: 'No. The platform is built for beginners, and setup is guided. You can approve every trade yourself while you learn.',
      },
      {
        q: 'How Long Does It Take To Start?',
        a: 'Registration takes about two minutes. After that, how quickly you are ready depends on the checks your account needs.',
      },
      {
        q: 'Can I Stop The AI At Any Time?',
        a: 'Yes. You can pause automated trading or switch to Signal mode whenever you want.',
      },
      {
        q: 'Does The AI Always Make Profitable Trades?',
        a: 'No. AI improves speed and analysis, but some trades will lose money. Always set limits and only trade what you can afford to lose.',
      },
    ],
  },

  cta: {
    title: 'Ready To See How Lavandbit Works For You?',
    text: 'Sign up free, set your limits, and decide if AI trading fits your goals. There is no cost to register.',
    label: 'Start My Free Registration',
    scroll: '#register',
  },

  related: [
    {
      label: 'Lavandbit Review',
      text: 'Read our full review of the platform.',
      href: '/review',
    },
    {
      label: 'Risk Management Tools',
      text: 'See the limits every trade runs inside.',
      href: '/risk-management-tools',
    },
    {
      label: 'What Is AI Trading?',
      text: 'The plain English answer, without the hype.',
      href: '/what-is-ai-trading',
    },
  ],
}
