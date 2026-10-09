// =========================================================
// Landing page copy: Why Invest
// =========================================================
// Built from the operator's Why Invest brief, brand changed to Lavandbit.
// Content left out, per the operator's rules:
//   * the 33% cryptocurrency ownership figure and the Independent Reserve
//     index it came from. The point that crypto has gone mainstream in
//     Australia survived; the number and the source did not.
//   * the whole Investor Protection section: the broker partner, the AFSL
//     number, the ASIC leverage limits, negative balance protection, the
//     margin close out line and the "funds are held by the broker" wording.
//     The section existed only to carry claims we cannot publish.
//   * the dedicated account manager and the Australian support hours in
//     benefit 7, which is now a straightforward Australian focus.
//   * the account manager mention in the weekly review tip and in the
//     beginner FAQ answer.
//   * negative balance protection from the "can I lose money" FAQ answer.
//   * the review link from the brief, remapped to /review.
// House rules: no dashes in visible copy, Title Case on headings, and no
// figures beyond the operator's AU$250 minimum and the brief's own numbers.
// =========================================================

export default {
  route: 'why-invest',

  meta: {
    title: 'Why Invest With Lavandbit? Benefits Of AI Trading',
    description:
      'Why invest with Lavandbit? See the benefits of AI trading for Australians: 24/7 market scanning, rule based trades, a low AU$250 start. Register free.',
    keywords:
      'why invest with Lavandbit, benefits of AI trading, is AI trading worth it Australia, AI investing Australia',
    ogImageAlt: 'Why invest with Lavandbit, the benefits of AI trading in Australia',
  },

  mark: { family: 'pulse', accent: 'blue' },

  hero: {
    eyebrow: 'Why Lavandbit',
    title: 'Why Invest With Lavandbit? Smarter Trading, Built For Australians',
    lead: 'Markets never sleep, but you have to. Lavandbit gives everyday Australians an AI that watches the markets around the clock, spots opportunities fast and trades inside the limits you choose. Here is why AI assisted trading is worth a closer look.',
    cta: { label: 'Start Free In Two Minutes', scroll: '#register' },
  },

  sections: [
    {
      type: 'prose',
      eyebrow: 'Market Context',
      title: 'Why Australians Are Turning To AI Trading',
      paragraphs: [
        'Investing has changed. Crypto and other markets have moved into the mainstream in Australia.',
        'Markets also move faster than they used to, and most people simply don’t have hours each day to watch charts.',
        'That is where AI trading comes in. Instead of reacting late or trading on gut feeling, AI tools process huge amounts of market data in seconds and turn it into clear, rule based decisions.',
      ],
    },

    {
      type: 'cards',
      eyebrow: 'The Benefits',
      title: '7 Reasons To Invest With Lavandbit',
      lead: 'Here is what the platform does for you, in plain terms.',
      items: [
        {
          icon: 'scale',
          title: 'Trades Without Emotion',
          text: 'Fear and greed cause many trading mistakes, like panic selling or chasing a hype coin. The AI follows data and your rules, not emotions.',
        },
        {
          icon: 'clock',
          title: 'Watches The Markets 24/7',
          text: 'Crypto trades all day, every day. Forex runs around the clock on weekdays. Lavandbit keeps scanning while you work, sleep or spend time with family.',
        },
        {
          icon: 'bolt',
          title: 'Faster Than Manual Trading',
          text: 'The AI analyses prices, volume, trends and news in seconds. That speed helps you act on moves a person might spot too late.',
        },
        {
          icon: 'coins',
          title: 'Start Small With AU$250',
          text: 'You don’t need a large portfolio. A minimum deposit of AU$250 lets you test AI trading with an amount you are comfortable with.',
        },
        {
          icon: 'globe',
          title: 'Diversify Across 5 Markets',
          text: 'Crypto, forex, stocks, commodities like gold and indices like the ASX 200, all from one account. Spreading your trades can help reduce reliance on any single market.',
        },
        {
          icon: 'sliders',
          title: 'You Stay In Full Control',
          text: 'Set your stop loss, take profit and daily limits. Choose Automated or Signal mode. Pause trading any time with one click.',
        },
        {
          icon: 'building',
          title: 'Built For Australians',
          text: 'Lavandbit is made for Australian users, with deposits in AUD and a website written in plain English.',
        },
      ],
    },

    {
      type: 'table',
      eyebrow: 'Compared',
      title: 'Manual Trading Vs Investing With Lavandbit AI',
      columns: ['Aspect', 'Manual Trading', 'Lavandbit AI'],
      rows: [
        ['Market Watching', 'Only when you are free', '24/7, automatically'],
        ['Speed', 'Minutes to hours', 'Seconds'],
        ['Emotion', 'Fear and greed can creep in', 'Rule based decisions'],
        ['Data Analysed', 'A few charts at a time', 'Thousands of data points'],
        ['Time Needed', 'Hours each day', 'A few minutes a day'],
        ['Risk Limits', 'Easy to ignore', 'Applied to every trade'],
      ],
    },

    {
      type: 'prose',
      eyebrow: 'Honest Expectations',
      title: 'What Lavandbit Can And Can’t Do',
      lead: 'We believe honest expectations make better investors, so here is the truth.',
      paragraphs: [
        'Lavandbit can save you hours of research and chart watching. It can help you avoid emotional, impulsive trades, apply your risk rules to every single trade, and give you a simple way to start.',
        'But it can’t guarantee profits. No AI can, and no person can. It can’t remove market risk, because some trades will lose money. And it can’t replace personal financial advice.',
      ],
    },

    {
      type: 'checklist',
      eyebrow: 'Smart Start',
      title: '5 Smart Ways To Start Investing With AI',
      items: [
        { icon: 'receipt', title: 'Start With The Minimum.', text: 'Begin with AU$250 and grow only when you are comfortable.' },
        { icon: 'alert', title: 'Always Set A Stop Loss.', text: 'Decide how much you are willing to lose before every trade.' },
        { icon: 'scale', title: 'Spread Your Trades.', text: 'Don’t put everything into one market or one coin.' },
        { icon: 'devices', title: 'Try Signal Mode First.', text: 'Approve trades yourself while you learn how the AI thinks.' },
        { icon: 'sliders', title: 'Review Weekly.', text: 'Check your results and adjust your settings as you go.' },
      ],
    },

    {
      type: 'cards',
      eyebrow: 'Who It’s For',
      title: 'Who Is Lavandbit Best For?',
      items: [
        {
          icon: 'target',
          title: 'Beginners',
          text: 'You want guided, simple trade ideas as you learn.',
        },
        {
          icon: 'clock',
          title: 'Busy Professionals',
          text: 'You can’t watch markets all day, and you shouldn’t have to.',
        },
        {
          icon: 'coins',
          title: 'Crypto Investors',
          text: 'You want a smarter, round the clock approach to a market that never sleeps.',
        },
        {
          icon: 'bolt',
          title: 'Experienced Traders',
          text: 'You want faster data and automation that follows your own rules.',
        },
      ],
    },
  ],

  faq: {
    title: 'Why Invest With Lavandbit: FAQs',
    items: [
      {
        q: 'Why Invest With Lavandbit Instead Of Trading Myself?',
        a: 'Lavandbit watches markets 24/7, analyses data in seconds and follows your rules without emotion. It saves time and helps you stay disciplined.',
      },
      {
        q: 'Is AI Trading Worth It In Australia?',
        a: 'For many people it is a useful tool, especially if they are short on time. But it is not a shortcut to guaranteed profit. Start small and set clear limits.',
      },
      {
        q: 'Is Lavandbit Good For Beginners?',
        a: 'Yes. The dashboard is simple, and setup is guided. You can approve every trade yourself while you learn.',
      },
      {
        q: 'How Much Should I Invest?',
        a: 'Start with an amount you can afford to lose. The minimum is AU$250.',
      },
      {
        q: 'Can I Lose Money With Lavandbit?',
        a: 'Yes. All trading carries risk. Stop loss settings help limit losses, but they cannot remove risk.',
      },
    ],
  },

  cta: {
    title: 'Ready To Invest Smarter?',
    text: 'Join Australians using AI to make clearer, faster trading decisions. Registration is free and takes about two minutes.',
    label: 'Create My Free Account',
    scroll: '#register',
  },

  related: [
    {
      label: 'How Lavandbit Works',
      text: 'The full process, from sign up to your first trade.',
      href: '/how-it-works',
    },
    {
      label: 'Lavandbit Review',
      text: 'Read our full review of the platform.',
      href: '/review',
    },
    {
      label: 'Demo Account',
      text: 'Try the platform with virtual funds first.',
      href: '/demo-account',
    },
  ],
}
