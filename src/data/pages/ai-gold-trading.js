// =========================================================
// Landing page copy: AI Gold Trading
// =========================================================
// Built from the operator's AI Gold Trading brief, brand changed to
// Lavandbit. Content left out, per the operator's rules:
//   * the record high of around US$5,595 an ounce and the 26% fall. The hero
//     and the risks section keep the point about big moves, not the numbers.
//   * the World Gold Council central bank tonnage and the Australian
//     production figures.
//   * the whole ASIC leverage section: the 20:1 cap, the AU$5,000 position
//     example and the negative balance protection line.
//   * the broker name and AFSL number in the legal section.
//   * the "short trades" hero point and the unconfirmed instrument list,
//     both carried placeholders.
// House rules: no dashes in visible copy, Title Case on headings, no figures
// beyond the operator's AU$250 minimum, contractions in the copy.
// =========================================================

export default {
  route: 'ai-gold-trading',

  meta: {
    title: 'AI Gold Trading in Australia | Lavandbit',
    description:
      'Trade gold’s big moves with an AI that tracks rates, the US dollar and news around the clock. Risk limits and a low AU$250 start. Register free.',
    keywords:
      'AI gold trading, gold trading Australia, XAU/USD, gold price AUD, how to invest in gold Australia, Lavandbit',
    ogImageAlt: 'AI gold trading in Australia with Lavandbit',
  },

  mark: { family: 'compass', accent: 'light' },

  hero: {
    eyebrow: 'Gold Markets',
    title: 'AI Gold Trading In Australia: Trade Gold’s Big Moves Smarter',
    lead: 'Gold has had a wild year. Sharp rises and sharp reversals bring opportunity and risk in both directions. Lavandbit’s AI tracks the forces behind gold, from interest rates to the US dollar to world news, and trades inside the limits you set.',
    points: [
      'Trade gold in USD (XAU/USD) or AUD (XAU/AUD)',
      'Start from AU$250, with no vault or storage needed',
      'Stop loss and daily limits on every trade',
    ],
    cta: { label: 'Start Trading Gold With AI', scroll: '#register' },
  },

  sections: [
    {
      type: 'prose',
      eyebrow: 'The Basics',
      title: 'What Is AI Gold Trading?',
      paragraphs: [
        'AI gold trading uses artificial intelligence to analyse the gold market and place or suggest trades. The AI studies gold prices, interest rates, the US dollar, inflation data and news, then spots patterns and creates buy or sell signals. You trade price moves without buying or storing physical gold.',
      ],
    },

    {
      type: 'cards',
      eyebrow: 'Why Gold',
      title: 'Why Gold Is In The Spotlight',
      lead: 'Gold reacts to the biggest forces in the world economy, and that keeps it in view:',
      items: [
        {
          icon: 'bars',
          title: 'Big Price Swings',
          text: 'Gold has moved sharply in both directions, and volatility creates trading opportunities.',
        },
        {
          icon: 'building',
          title: 'Central Banks Are Buying',
          text: 'Central banks around the world have been adding to their gold reserves, which supports demand.',
        },
        {
          icon: 'shield',
          title: 'A Safe Haven Asset',
          text: 'Investors often turn to gold during market stress, inflation or conflict.',
        },
        {
          icon: 'globe',
          title: 'An Australian Story',
          text: 'Australia has a long history of gold mining, and it remains a major producer.',
        },
      ],
    },

    {
      type: 'table',
      eyebrow: 'Drivers',
      title: 'What Moves The Gold Price?',
      lead: 'Gold reacts to several forces at once. That is hard for a person to track, but easy for AI:',
      columns: ['Driver', 'Typical Effect On Gold'],
      rows: [
        ['US Interest Rates', 'Higher rates often pressure gold, while rate cuts can lift it'],
        ['The US Dollar', 'A stronger US dollar usually weighs on the gold price'],
        ['Inflation', 'High inflation tends to support demand for gold'],
        ['Geopolitical Risk', 'Wars and crises often push investors toward gold'],
        ['Central Bank Buying', 'Large purchases support long term demand'],
        ['AUD/USD For Australians', 'A weaker AUD can raise the gold price in AUD terms'],
      ],
    },

    {
      type: 'steps',
      eyebrow: 'How It Works',
      title: 'How Lavandbit’s AI Trades Gold',
      lead: 'Every trade passes five checks before it goes out.',
      steps: [
        {
          n: '01',
          title: 'Tracks Key Data',
          text: 'Central bank decisions, inflation reports, jobs data and the US dollar index.',
        },
        {
          n: '02',
          title: 'Reads The Chart',
          text: 'Trends, support and resistance, and momentum across timeframes.',
        },
        {
          n: '03',
          title: 'Watches The News',
          text: 'Geopolitical events and shifts in risk appetite.',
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
      title: 'Gold Markets You Can Trade',
      lead: 'Trade the gold price in two currencies, plus silver beside it.',
      items: [
        {
          icon: 'ingot',
          title: 'XAU/USD',
          text: 'Gold priced in US dollars, the global benchmark.',
        },
        {
          icon: 'coins',
          title: 'XAU/AUD',
          text: 'Gold priced in Australian dollars.',
        },
        {
          icon: 'drop',
          title: 'XAG/USD (Silver)',
          text: 'Silver, which often moves with gold and swings harder.',
        },
      ],
    },

    {
      type: 'table',
      eyebrow: 'Compared',
      title: 'Ways To Invest In Gold In Australia: Compared',
      lead: 'There is no single best way. Each of these options suits a different goal:',
      columns: ['Question', 'Physical Gold', 'Gold ETF', 'Gold Mining Shares', 'Trading Gold With AI'],
      rows: [
        ['Own real gold?', 'Yes', 'Indirectly', 'No', 'No'],
        ['Storage needed?', 'Yes', 'No', 'No', 'No'],
        ['Profit if price falls?', 'No', 'No', 'No', 'Possible'],
        ['Trading hours', 'Dealer hours', 'ASX hours', 'ASX hours', 'Almost around the clock'],
        ['Leverage', 'No', 'No', 'No', 'Yes, with higher risk'],
        ['Best for', 'Long term holding', 'Simple exposure', 'Company growth', 'Active trading'],
      ],
      note: 'Physical gold and ETFs suit long term holders. Trading gold with AI suits people who want to act on price moves, and who understand the higher risk that comes with leverage.',
    },

    {
      type: 'prose',
      eyebrow: 'Hours',
      title: 'Gold Trading Hours In Australia (AEST)',
      paragraphs: [
        'Gold trades almost 24 hours a day, Monday to Friday, much like forex. The most active time is usually 11pm to 3am AEST, when the London and New York sessions overlap and big US data is released. The AI keeps watching through these hours while you sleep. Times shift slightly with daylight saving.',
      ],
    },

    {
      type: 'checklist',
      eyebrow: 'Risk',
      title: 'Risks Of Trading Gold With AI',
      lead: 'AI can help, but gold carries real risk. Know these before you start:',
      items: [
        {
          icon: 'alert', title: 'Sharp Reversals Happen.',
          text: 'Gold can fall sharply after a strong run. Always set a stop loss.',
        },
        {
          icon: 'scale', title: 'News Shocks Move Gold Fast.',
          text: 'Rate decisions or world events can move gold in minutes. Keep position sizes small.',
        },
        {
          icon: 'target', title: 'Leverage Cuts Both Ways.',
          text: 'Use lower leverage while you learn.',
        },
        {
          icon: 'check', title: 'No AI Is Perfect.',
          text: 'Past results do not guarantee future returns.',
        },
        {
          icon: 'shield', title: 'Watch For Scams.',
          text: 'Avoid gold bots that promise guaranteed profit. Learn to spot fakes in our Review.',
        },
      ],
    },

    {
      type: 'prose',
      eyebrow: 'Legal',
      title: 'Is AI Gold Trading Legal In Australia?',
      lead: 'Yes. Australians can trade gold with AI tools.',
      paragraphs: [
        'Gold trading is regulated in Australia, and brokers that offer these products to Australians must be properly licensed. Always check a provider before you deposit.',
        'Signals and analysis from a trading platform are general information, not personal advice.',
      ],
    },

    {
      type: 'steps',
      eyebrow: 'Get Started',
      title: 'Start Trading Gold With AI In 3 Steps',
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
          title: 'Choose Your Market',
          text: 'Choose XAU/USD or XAU/AUD, set your limits and let the AI watch the market.',
        },
      ],
    },
  ],

  faq: {
    title: 'Frequently Asked Questions',
    items: [
      {
        q: 'Is AI Gold Trading Profitable?',
        a: 'It can be, but it is never guaranteed. AI helps with speed and discipline, yet gold can move sharply against any trade. Always use a stop loss.',
      },
      {
        q: 'Do I Own Physical Gold When I Trade With Lavandbit?',
        a: 'No. You trade gold price movements through CFDs. You don’t own, store or insure any physical gold.',
      },
      {
        q: 'How Much Do I Need To Start Trading Gold?',
        a: 'The minimum deposit is AU$250.',
      },
      {
        q: 'What Is XAU/USD?',
        a: 'XAU/USD is the price of one ounce of gold in US dollars. It is the main global benchmark for gold.',
      },
      {
        q: 'What Is The Best Time To Trade Gold In Australia?',
        a: 'Usually 11pm to 3am AEST, when London and New York overlap and trading volume peaks.',
      },
      {
        q: 'Do I Pay Tax On Gold Trading Profits In Australia?',
        a: 'Generally, yes. Gains may be taxed as income or capital gains depending on your situation. Speak with a registered tax agent.',
      },
    ],
  },

  cta: {
    title: 'Ready To Trade Gold With AI?',
    text: 'Register free, start from AU$250 and let the AI watch the gold market around the clock.',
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
      label: 'AI Forex Trading',
      text: 'Follow every currency session, even while you sleep.',
      href: '/ai-forex-trading',
    },
    {
      label: 'Why Invest With Lavandbit',
      text: 'What the platform does and who it suits.',
      href: '/why-invest',
    },
  ],
}
