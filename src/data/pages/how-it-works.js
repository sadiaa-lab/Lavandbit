// =========================================================
// Landing page copy: How It Works
// =========================================================
// Built from the operator's How It Works brief, rewritten for Lavandbit.
//
// Left out of the brief, because none of it could be verified:
//   * the account manager call step, with its 24 hour timeframe
//   * the partner broker, and the line about the broker holding the money
//   * the deposit methods, custody and withdrawal time rows of the table
//   * any figure other than the operator's AU$250 minimum
// The brief's own editor note says to keep only what is true, and the audit
// suite asserts that each of those stays out.
//
// House rules: no dashes of any kind in visible copy, Title Case on every
// heading word, contractions in the marketing voice, and no invented figures.
// =========================================================

export default {
  route: 'how-it-works',

  meta: {
    title: 'How Lavandbit Works | AI Trading In Three Steps',
    description:
      'From a free sign up to your first AI trade: what the engine does, how the two modes differ, and the limits you set. Register free in two minutes.',
    keywords:
      'how does Lavandbit work, Lavandbit how it works, how AI trading works, AI trading platform Australia',
    ogImageAlt: 'How Lavandbit works, from free sign up to your first AI trade',
  },

  mark: { family: 'orbit', accent: 'lime' },

  hero: {
    eyebrow: 'Step By Step',
    title: 'How Does Lavandbit Work? A Plain English Walkthrough',
    lead: 'Lavandbit watches the markets, studies the data and writes the trade idea. You decide the limits the engine works inside, and you can pause it whenever you like. Here is the whole process, start to finish.',
    points: ['Free to register', 'A minimum deposit of AU$250', 'You set every limit'],
    cta: { label: 'Create My Free Account', scroll: '#register' },
  },

  sections: [
    {
      type: 'steps',
      eyebrow: 'Get Started',
      title: 'Getting Started In Three Steps',
      lead: 'The setting up is the short part. The engine does the rest of the waiting.',
      steps: [
        {
          n: '01',
          title: 'Create Your Free Account',
          text: 'Fill in the short form with your name, email and Australian phone number. Registration costs nothing and takes about two minutes.',
        },
        {
          n: '02',
          title: 'Put Funds In Your Account',
          text: 'The minimum deposit is AU$250. However much you start with, the rule is the same: only money you could lose without it changing your week.',
        },
        {
          n: '03',
          title: 'Choose A Mode And Set Your Limits',
          text: 'Pick Automated or Signal mode. Set your stop loss, take profit and daily limit, and the engine goes to work inside those rules.',
        },
      ],
    },

    {
      type: 'cards',
      eyebrow: 'Behind The Scenes',
      title: 'What The Engine Does Behind The Scenes',
      lead: 'One pass through these five steps is what produces a single trade idea. The loop runs all day and all night, whether or not you are watching.',
      items: [
        {
          icon: 'radar',
          title: 'Reads The Market',
          text: 'Live prices, charts, trading volume and market news across crypto, forex, stocks, commodities and indices.',
        },
        {
          icon: 'bars',
          title: 'Looks For Patterns',
          text: 'Machine learning models study trends, momentum and the shapes that repeat in price data, without getting tired.',
        },
        {
          icon: 'sliders',
          title: 'Checks Your Rules',
          text: 'Every idea is filtered through your limits and the markets you switched on. Anything outside them is dropped.',
        },
        {
          icon: 'target',
          title: 'Writes A Signal',
          text: 'A clear buy or sell idea, with a suggested entry, a stop loss and a take profit attached to it.',
        },
        {
          icon: 'bolt',
          title: 'Acts Or Waits',
          text: 'In Automated mode the engine places the trade. In Signal mode it shows you the idea and waits for your answer.',
        },
      ],
    },

    {
      type: 'table',
      eyebrow: 'Compared',
      tint: true,
      image: {
        src: '/images/lavandbit/trade-anywhere.webp',
        width: 1100,
        height: 825,
        alt: 'Someone checking a price chart on a laptop and a phone',
      },
      title: 'Automated Mode And Signal Mode Compared',
      lead: 'Two ways to work with the same engine, and the switch between them takes one click.',
      columns: ['Aspect', 'Automated Mode', 'Signal Mode'],
      rows: [
        ['Who Places The Trade', 'The engine, inside your limits', 'You, after reading the signal'],
        ['Time It Asks Of You', 'Almost none', 'A few minutes a day'],
        ['Best For', 'Busy weeks and first steps', 'Hands on decision making'],
        ['Can You Switch', 'At any time', 'At any time'],
      ],
    },

    {
      type: 'checklist',
      eyebrow: 'Your Rules',
      title: 'The Limits The Engine Works Inside',
      lead: 'None of these settings are hidden behind a support ticket. They sit on your dashboard, and you can change them whenever you want.',
      items: [
        {
          icon: 'alert',
          title: 'Stop Loss.',
          text: 'Closes a trade if the price moves too far against you, so one bad call does not become a bad month.',
        },
        {
          icon: 'target',
          title: 'Take Profit.',
          text: 'Closes a trade when it reaches the level you chose, rather than hoping for one more good day.',
        },
        {
          icon: 'clock',
          title: 'Daily Limit.',
          text: 'Caps how much the engine can put to work in a single day.',
        },
        {
          icon: 'globe',
          title: 'Market Choice.',
          text: 'Switch whole markets on or off. If you would rather the engine left crypto alone, it does.',
        },
        {
          icon: 'bolt',
          title: 'The Pause Button.',
          text: 'One click stops all automated trading. Your open positions stay visible so you can manage them yourself.',
        },
      ],
    },

    {
      type: 'feature',
      tint: true,
      eyebrow: 'The Dashboard',
      title: 'Everything Runs In A Browser Tab',
      lead: 'There is no app to download and nothing to install.',
      paragraphs: [
        'Open Lavandbit on a desktop, a laptop, a tablet or a phone, and you get the same dashboard: your balance, your open positions, the signals the engine has written and every trade it has taken.',
        'Because it lives in the browser, there is no update to install before you can check on a position, and no second device that falls out of step with the first.',
      ],
      image: {
        src: '/images/lavandbit/app-fund.webp',
        width: 900,
        height: 1172,
        alt: 'A phone showing a funded account with a balance and sample figures',
      },
    },
  ],

  faq: {
    title: 'How It Works: Questions',
    items: [
      {
        q: 'What Does Lavandbit Actually Do?',
        a: 'It watches market data, writes trade ideas from what it finds, and either places those trades inside your limits or shows them to you to approve.',
      },
      {
        q: 'Is There An App To Download?',
        a: 'No. Lavandbit runs in your web browser on any device, so there is nothing to install and nothing to keep updated.',
      },
      {
        q: 'How Much Do I Need To Start?',
        a: 'The minimum deposit is AU$250. Registration itself is free.',
      },
      {
        q: 'Can I Stop The Automated Trading?',
        a: 'Yes. The pause button stops all automated trading with one click, and your open positions stay visible on the dashboard.',
      },
      {
        q: 'Does The Engine Ever Lose Money?',
        a: 'Yes, and any platform telling you otherwise is not being straight with you. The engine follows your rules faithfully. It cannot promise that those rules will win.',
      },
    ],
  },

  cta: {
    title: 'Ready To See It Work?',
    text: 'Registration is free, takes about two minutes, and nothing trades until you have set your own limits.',
    label: 'Create My Free Account',
    scroll: '#register',
  },

  related: [
    {
      label: 'Is Lavandbit Legit?',
      text: 'Our own review, including where it falls short.',
      href: '/review',
    },
    {
      label: 'Why Invest With Lavandbit?',
      text: 'What AI assisted trading changes, and what it does not.',
      href: '/why-invest',
    },
    {
      label: 'Risk Disclosure',
      text: 'The downside, written so it can be understood.',
      href: '/risk-disclosure',
    },
  ],
}
