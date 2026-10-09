// =========================================================
// Landing page copy: AI Forex Trading
// =========================================================
// Built from the operator's AI Forex Trading brief, brand changed to
// Lavandbit. Content left out, per the operator's rules:
//   * the BIS and RBA turnover figures, including the 41% AUD/USD share. The
//     point that forex is the largest market stands without them.
//   * the whole ASIC leverage section: the 30:1 and 20:1 caps, the negative
//     balance protection line and the "most retail clients lose money"
//     figure. Leverage still gets a caution in the risks checklist.
//   * the broker name and AFSL number in the legal section.
//   * the unconfirmed pair list beyond the six named pairs.
//   * the leverage FAQ item was rewritten to answer without the ASIC caps.
// Market session times are kept: they are the page's own AU specific content,
// not quoted statistics. House rules: no dashes in visible copy, Title Case on
// headings, no figures beyond AU$250, contractions in the copy.
// =========================================================

export default {
  route: 'ai-forex-trading',

  meta: {
    title: 'AI Forex Trading in Australia | Lavandbit',
    description:
      'Trade AUD/USD, EUR/USD and more with an AI that watches every session overnight. Risk limits built in, and a low AU$250 start. Register free.',
    keywords:
      'AI forex trading, forex trading Australia, automated forex trading, forex trading bot, forex market hours Australia, Lavandbit',
    ogImageAlt: 'AI forex trading in Australia with Lavandbit',
  },

  mark: { family: 'rings', accent: 'blue' },

  hero: {
    eyebrow: 'Forex Markets',
    title: 'AI Forex Trading In Australia: Trade Currencies Smarter, Day And Night',
    lead: 'The biggest forex moves often happen while Australia sleeps, when London and New York are open. Lavandbit’s AI watches every session, reads economic news in real time and trades currency pairs inside the limits you set. You wake up to results, not missed chances.',
    points: [
      'AUD/USD, EUR/USD, USD/JPY and more',
      'Covers the London and New York sessions overnight',
      'Start from AU$250',
      'Stop loss and daily limits on every trade',
    ],
    cta: { label: 'Start Trading Forex With AI', scroll: '#register' },
  },

  sections: [
    {
      type: 'prose',
      eyebrow: 'The Basics',
      title: 'What Is AI Forex Trading?',
      paragraphs: [
        'AI forex trading uses artificial intelligence to analyse currency markets and place or suggest trades. The AI studies price charts, interest rates, economic data and news, then spots patterns in pairs like AUD/USD. It can trade automatically, or send you signals to approve.',
      ],
    },

    {
      type: 'cards',
      eyebrow: 'Why It Fits',
      title: 'Why The Forex Market Suits AI',
      lead: 'Forex is the largest financial market in the world. Its size and speed make it a natural fit for AI:',
      items: [
        {
          icon: 'clock',
          title: 'It Runs Around The Clock',
          text: 'Forex trades 24 hours a day, 5 days a week. AI never needs a break.',
        },
        {
          icon: 'bolt',
          title: 'News Moves Prices Fast',
          text: 'Central bank decisions and jobs data can shift a pair in seconds.',
        },
        {
          icon: 'globe',
          title: 'Many Pairs, Many Signals',
          text: 'AI can track dozens of pairs at once.',
        },
        {
          icon: 'radar',
          title: 'Small Moves Add Up',
          text: 'AI reacts to price changes too quick for most people to catch.',
        },
      ],
    },

    {
      type: 'table',
      eyebrow: 'Market Hours',
      title: 'Forex Market Hours In Australia (AEST)',
      lead: 'The forex market opens at about 8am AEST on Monday and closes at about 8am AEST on Saturday. Here is when each session runs:',
      columns: ['Session', 'Approximate Hours (AEST)', 'What To Expect'],
      rows: [
        ['Sydney', '8:00am to 5:00pm', 'A quieter start, with AUD and NZD pairs active'],
        ['Tokyo', '10:00am to 7:00pm', 'JPY pairs active, overlapping with Sydney'],
        ['London', '6:00pm to 3:00am', 'The highest volatility of the day'],
        ['New York', '11:00pm to 8:00am', 'Big US data releases, and USD pairs move'],
      ],
      note: 'The busiest window is 11pm to 3am AEST, when London and New York overlap. That is exactly when most Australians are asleep, and when the AI keeps working. Times shift slightly with daylight saving.',
    },

    {
      type: 'steps',
      eyebrow: 'How It Works',
      title: 'How Lavandbit’s AI Trades Forex',
      lead: 'Every trade passes five checks before it goes out.',
      steps: [
        {
          n: '01',
          title: 'Tracks The Economic Calendar',
          text: 'Rate decisions, central bank meetings, inflation and jobs reports.',
        },
        {
          n: '02',
          title: 'Reads Price Action',
          text: 'Trends, support and resistance levels across every session.',
        },
        {
          n: '03',
          title: 'Measures Market Mood',
          text: 'News headlines and shifts in risk appetite.',
        },
        {
          n: '04',
          title: 'Applies Your Rules',
          text: 'Every trade must pass your stop loss, take profit and daily limits.',
        },
        {
          n: '05',
          title: 'Acts Or Alerts',
          text: 'Trades automatically in Automated mode, or sends a signal in Signal mode.',
        },
      ],
    },

    {
      type: 'cards',
      eyebrow: 'Markets',
      title: 'Currency Pairs You Can Trade',
      lead: 'Popular pairs, watched across every session.',
      items: [
        {
          icon: 'exchange',
          title: 'AUD/USD',
          text: 'Australia’s most traded pair, tied to commodities and Reserve Bank policy.',
        },
        {
          icon: 'globe',
          title: 'EUR/USD',
          text: 'The world’s most traded pair, with deep liquidity.',
        },
        {
          icon: 'coins',
          title: 'USD/JPY',
          text: 'Moves on interest rate gaps between the US and Japan.',
        },
        {
          icon: 'building',
          title: 'GBP/USD',
          text: 'Active and volatile during the London session.',
        },
        {
          icon: 'scale',
          title: 'NZD/USD',
          text: 'Closely linked to the AUD, and active in the Sydney session.',
        },
        {
          icon: 'bolt',
          title: 'AUD/JPY',
          text: 'A popular risk mood pair in Asian hours.',
        },
      ],
    },

    {
      type: 'table',
      eyebrow: 'Strategies',
      title: 'Forex Strategies The AI Uses',
      columns: ['Strategy', 'What It Does', 'Best For'],
      rows: [
        ['Trend Following', 'Rides strong moves in one direction', 'Clear, steady trends'],
        ['Breakout', 'Enters when price breaks a key level', 'Session opens and big news'],
        ['Range Trading', 'Buys near support and sells near resistance', 'Quiet, sideways markets'],
        ['News And Event Trading', 'Reacts to data like inflation or rate decisions', 'High impact news days'],
        ['Carry Analysis', 'Weighs interest rate differences between currencies', 'Longer term positions'],
      ],
    },

    {
      type: 'checklist',
      eyebrow: 'Risk',
      title: 'Risks Of Trading Forex With AI',
      lead: 'AI can help, but forex carries real risk. Know these before you start:',
      items: [
        {
          icon: 'alert', title: 'Leverage Grows Losses Too.',
          text: 'Use low leverage, especially when you are starting out.',
        },
        {
          icon: 'shield', title: 'News Spikes Can Be Sudden.',
          text: 'Prices can jump on surprise data. Set a stop loss on every trade.',
        },
        {
          icon: 'clock', title: 'Weekend Gaps.',
          text: 'Prices can open far from Friday’s close. Consider closing trades before the weekend.',
        },
        {
          icon: 'check', title: 'No AI Is Perfect.',
          text: 'Past results do not guarantee future returns.',
        },
        {
          icon: 'scale', title: 'Watch For Scams.',
          text: 'Avoid any forex robot that promises fixed or guaranteed profits. Learn how to spot fakes in our Review.',
        },
      ],
    },

    {
      type: 'prose',
      eyebrow: 'Legal',
      title: 'Is AI Forex Trading Legal In Australia?',
      lead: 'Yes. Australians can trade forex with AI tools.',
      paragraphs: [
        'Forex trading is regulated in Australia, and brokers that offer these products to Australians must be properly licensed. Always check a provider before you deposit.',
        'Signals and analysis from a trading platform are general information, not personal advice.',
      ],
    },

    {
      type: 'steps',
      eyebrow: 'Get Started',
      title: 'Start Trading Forex With AI In 3 Steps',
      lead: 'It takes about two minutes to open an account.',
      steps: [
        {
          n: '01',
          title: 'Register Free',
          text: 'Create your account in about two minutes.',
        },
        {
          n: '02',
          title: 'Fund Your Account',
          text: 'Start from AU$250, the minimum deposit.',
        },
        {
          n: '03',
          title: 'Choose Your Pairs',
          text: 'Pick your pairs, set your limits and let the AI watch the markets for you.',
        },
      ],
    },
  ],

  faq: {
    title: 'Frequently Asked Questions',
    items: [
      {
        q: 'Does AI Forex Trading Work?',
        a: 'AI can analyse more data, faster, and trade without emotion. That helps with discipline, but it cannot predict every move. Losses still happen.',
      },
      {
        q: 'What Is The Best Time To Trade Forex In Australia?',
        a: 'The London and New York overlap, roughly 11pm to 3am AEST, is usually the busiest. The AI can trade during those hours while you sleep.',
      },
      {
        q: 'How Much Do I Need To Start Forex Trading With Lavandbit?',
        a: 'The minimum deposit is AU$250.',
      },
      {
        q: 'What Should I Know About Leverage?',
        a: 'Leverage lets you control a bigger position with a smaller deposit, and it grows losses just as fast as profits. Use it carefully, especially when you are starting out.',
      },
      {
        q: 'Is A Forex Trading Bot The Same As AI Trading?',
        a: 'Not quite. Many bots follow fixed rules. AI trading uses machine learning to adapt as market conditions change.',
      },
      {
        q: 'Do I Pay Tax On Forex Profits In Australia?',
        a: 'Generally, yes. Forex gains may be taxed as income or capital gains depending on your situation. Speak with a registered tax agent.',
      },
    ],
  },

  cta: {
    title: 'Ready To Trade Forex With AI?',
    text: 'Register free, start from AU$250 and let the AI watch every session while you sleep.',
    label: 'Create My Free Account',
    scroll: '#register',
  },

  related: [
    {
      label: 'AI Crypto Trading',
      text: 'See how the AI covers crypto markets around the clock.',
      href: '/ai-crypto-trading',
    },
    {
      label: 'AI Gold Trading',
      text: 'Trade gold price moves in USD or AUD.',
      href: '/ai-gold-trading',
    },
    {
      label: 'Why Invest With Lavandbit',
      text: 'What the platform does and who it suits.',
      href: '/why-invest',
    },
  ],
}
