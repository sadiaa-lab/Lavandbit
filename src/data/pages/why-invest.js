// =========================================================
// Landing page copy: Why Invest
// =========================================================
// Built from the operator's Why Invest brief, rewritten for Lavandbit.
//
// Left out of the brief, because none of it could be verified:
//   * the statistic about how many Australians hold crypto, which came with
//     a citation the operator had not confirmed the right to publish
//   * the account manager, support hours and AUD deposit claims
//   * the ASIC licence section, which the brief itself said to keep only if a
//     partner broker really holds the licence
//   * every profit figure and win rate
// House rules: no dashes in visible copy, Title Case headings, contractions,
// no invented figures. The only number on the page is the operator's AU$250.
// =========================================================

export default {
  route: 'why-invest',

  meta: {
    title: 'Why Invest With Lavandbit? AI Trading In Australia',
    description:
      'What AI assisted trading changes, what it does not, and the seven reasons Australians look at it. The minimum deposit is AU$250. Create your account.',
    keywords:
      'why invest with Lavandbit, benefits of AI trading, is AI trading worth it Australia, AI investing Australia',
    ogImageAlt: 'Why Australians look at AI assisted trading with Lavandbit',
  },

  mark: { family: 'pulse', accent: 'blue' },

  hero: {
    eyebrow: 'The Case For It',
    title: 'Why Invest With Lavandbit? Smarter Trading, Built For Australians',
    lead: 'Markets do not keep office hours, and most people cannot watch them all day. Lavandbit gives you an engine that watches when you cannot, writes the trade idea, and works inside limits you choose. Here is what that changes, and what it does not.',
    points: ['Built for Australian users', 'A minimum deposit of AU$250', 'Your rules, your limits'],
    cta: { label: 'Create My Free Account', scroll: '#register' },
  },

  sections: [
    {
      type: 'prose',
      eyebrow: 'The Shift',
      title: 'Why Australians Are Turning To AI Tools',
      paragraphs: [
        'Investing has changed shape. Markets move faster than they did a decade ago, news arrives in seconds, and the number of markets a person could reasonably follow has grown well past what any one pair of eyes can manage.',
        'At the same time, most people have less free time than they used to. The result is a gap between the trading people would like to do and the trading their evenings allow.',
        'AI assisted trading exists to close that gap. Instead of reacting late, or trading on a feeling, the engine reads far more market data than a person can hold in their head and turns it into a decision that follows rules you set in advance.',
      ],
    },

    {
      type: 'cards',
      eyebrow: 'The Benefits',
      title: 'Seven Reasons To Look At Lavandbit',
      lead: 'Each of these is a change you can actually feel in the first month, rather than a feature on a list.',
      items: [
        {
          icon: 'scale',
          title: 'Decisions Without Emotion',
          text: 'Panic selling and chasing a rising price are the two most expensive habits in trading. The engine follows the data and your rules instead of the mood of the day.',
        },
        {
          icon: 'clock',
          title: 'Coverage Around The Clock',
          text: 'Crypto never closes, and forex runs through the week. The engine keeps reading markets while you work, sleep or spend the evening away from a screen.',
        },
        {
          icon: 'bolt',
          title: 'Speed A Person Cannot Match',
          text: 'Prices, volume, trends and news are processed in seconds rather than after dinner. That speed matters most on the days when the market moves fastest.',
        },
        {
          icon: 'coins',
          title: 'Start Smaller Than You Think',
          text: 'The minimum deposit is AU$250, so you can see how the platform behaves with an amount whose loss would not change anything important.',
        },
        {
          icon: 'globe',
          title: 'Five Markets, One Account',
          text: 'Crypto, forex, stocks, commodities and indices sit side by side on one dashboard, which makes spreading your attention across markets practical.',
        },
        {
          icon: 'sliders',
          title: 'You Keep The Controls',
          text: 'Stop loss, take profit, daily limits and the choice of markets all stay in your hands, and the engine cannot trade outside them.',
        },
        {
          icon: 'target',
          title: 'Built Around Australia',
          text: 'The platform is designed for Australian users, with local markets such as the ASX 200 on the list and support you can reach from this site.',
        },
      ],
    },

    {
      type: 'table',
      eyebrow: 'Compared',
      tint: true,
      title: 'Manual Trading And AI Assisted Trading',
      lead: 'Not a contest, because the two are good at different things. It is a fair picture of where each one struggles.',
      columns: ['Aspect', 'Manual Trading', 'With Lavandbit'],
      rows: [
        ['Market Watching', 'Only when you are free', 'Around the clock'],
        ['Speed Of Reaction', 'Minutes, sometimes hours', 'Seconds'],
        ['Emotional Pull', 'Fear and greed get a vote', 'Rule based decisions'],
        ['Data Considered', 'A few charts at a time', 'A wide sweep of market data'],
        ['Time It Asks', 'Hours each day', 'A few minutes a day'],
        ['Keeping To Limits', 'Easy to talk yourself out of', 'Applied to every trade'],
      ],
    },

    {
      type: 'prose',
      eyebrow: 'Honest Expectations',
      title: 'What The Engine Can And Cannot Do',
      paragraphs: [
        'It can watch more markets than you can, react faster than you can, and keep to a plan without negotiating with itself at eleven at night. Those are real advantages, and they are the reason people use tools like this.',
        'It cannot tell you what the market will do next, it cannot make a losing strategy win, and it cannot remove risk from trading. Anyone offering you those three things is selling something that does not exist.',
        'So the honest framing is this: Lavandbit changes how much of the work gets done and how consistently your rules are followed. Whether that turns into a good outcome still depends on the rules, the market and the amount of risk you chose to carry.',
      ],
    },

    {
      type: 'checklist',
      eyebrow: 'Starting Well',
      title: 'Five Sensible Ways To Begin',
      lead: 'None of this is exciting advice. It is the advice that keeps people in the game long enough to learn something.',
      items: [
        {
          icon: 'receipt',
          title: 'Start With The Minimum.',
          text: 'Begin with AU$250 and add more only once you have watched a full month, including a losing week, go by.',
        },
        {
          icon: 'alert',
          title: 'Decide What Losing Looks Like First.',
          text: 'Pick the amount whose loss would annoy you but not change your plans, then treat that number as the ceiling rather than the starting point.',
        },
        {
          icon: 'target',
          title: 'Set Limits Before The First Trade.',
          text: 'Stop loss, take profit and a daily cap set in a calm moment are worth more than any setting changed in a panicked one.',
        },
        {
          icon: 'bars',
          title: 'Give It Enough Time To Judge.',
          text: 'A week tells you nothing. Judge the process after a stretch that includes both good days and bad ones.',
        },
        {
          icon: 'clock',
          title: 'Keep Adding To What You Learn.',
          text: 'Read the risk disclosure, ask questions through the contact page, and get independent advice before committing money you are unsure about.',
        },
      ],
    },
  ],

  faq: {
    title: 'Why Invest: Common Questions',
    items: [
      {
        q: 'Is AI Trading Worth It In Australia?',
        a: 'It is worth it for people who want market exposure without spending hours on charts, and who understand that the risk stays exactly the same. It is not worth it for anyone hoping that automation removes the chance of loss.',
      },
      {
        q: 'How Much Do I Need To Start With Lavandbit?',
        a: 'The minimum deposit is AU$250, and registration is free.',
      },
      {
        q: 'Do I Need To Understand Charts?',
        a: 'No. Signals arrive written in plain English, and Signal mode lets you read every idea before deciding whether to act on it.',
      },
      {
        q: 'What Happens If I Change My Mind?',
        a: 'You can pause automated trading with one click, change your limits at any time, or request a withdrawal from your dashboard.',
      },
      {
        q: 'Can I Lose Money?',
        a: 'Yes. All trading carries risk, and stop loss settings limit losses rather than remove them. Only ever trade money you can afford to lose.',
      },
    ],
  },

  cta: {
    title: 'Ready To Start Smaller And Smarter?',
    text: 'Registration is free, takes about two minutes, and nothing trades until you have set the rules yourself.',
    label: 'Create My Free Account',
    scroll: '#register',
  },

  related: [
    {
      label: 'How Lavandbit Works',
      text: 'The whole process, from sign up to your first trade.',
      href: '/how-it-works',
    },
    {
      label: 'Is Lavandbit Legit?',
      text: 'Our own review, including where it falls short.',
      href: '/review',
    },
    {
      label: 'Risk Disclosure',
      text: 'The downside, written so it can be understood.',
      href: '/risk-disclosure',
    },
  ],
}
