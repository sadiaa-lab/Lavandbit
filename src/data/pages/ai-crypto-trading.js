// =========================================================
// Landing page copy: AI Crypto Trading
// =========================================================
// Built from the operator's AI Crypto Trading brief, brand changed to
// Lavandbit. Content left out, per the operator's rules:
//   * the Independent Reserve statistic on how many Australians hold crypto,
//     and the "prices can swing 10% in hours" figure. Both sentences keep
//     their point without the number.
//   * the unconfirmed coin list beyond Bitcoin, Ethereum, Solana and XRP,
//     and the unconfirmed trade history export.
//   * "Dedicated account manager" as a support promise.
//   * the ASIC licence line and the "check who holds your funds" wording.
// House rules: no dashes in visible copy, Title Case on headings, no figures
// beyond the operator's AU$250 minimum, contractions in the copy.
// =========================================================

export default {
  route: 'ai-crypto-trading',

  meta: {
    title: 'AI Crypto Trading in Australia | Lavandbit',
    description:
      'Trade Bitcoin, Ethereum and more with AI built for Australians. 24/7 market scanning, risk limits and a low AU$250 start. Register free.',
    keywords:
      'AI crypto trading, AI crypto trading Australia, crypto trading bot, automated crypto trading, Lavandbit',
    ogImageAlt: 'AI crypto trading in Australia with Lavandbit',
  },

  mark: { family: 'lattice', accent: 'lime' },

  hero: {
    eyebrow: 'Crypto Markets',
    title: 'AI Crypto Trading In Australia: Trade Bitcoin And Altcoins Smarter',
    lead: 'Crypto never closes. Prices can jump or crash at 3am on a Sunday. Lavandbit’s AI watches the crypto market around the clock, spots trading opportunities in seconds and acts inside the limits you set, so you don’t have to stare at charts all day.',
    points: [
      'Bitcoin, Ethereum, Solana and more',
      'AI market scanning, 24/7',
      'Start from AU$250',
      'Stop loss and daily limits on every trade',
    ],
    cta: { label: 'Start Trading Crypto With AI', scroll: '#register' },
  },

  sections: [
    {
      type: 'prose',
      eyebrow: 'The Basics',
      title: 'What Is AI Crypto Trading?',
      paragraphs: [
        'AI crypto trading uses artificial intelligence to analyse cryptocurrency markets and place or suggest trades. The AI studies price charts, trading volume, market news and social sentiment, then spots patterns and creates buy or sell signals. It can trade automatically, or alert you so you decide.',
      ],
    },

    {
      type: 'cards',
      eyebrow: 'Why It Matters',
      title: 'Why AI And Crypto Are A Strong Match',
      lead: 'Crypto is now mainstream in Australia, and it is also one of the hardest markets to trade by hand:',
      items: [
        {
          icon: 'clock',
          title: 'It Never Closes',
          text: 'Crypto runs 24 hours a day, every day of the year. No person can watch it all the time, but AI can.',
        },
        {
          icon: 'bolt',
          title: 'It Moves Fast',
          text: 'Prices can move sharply within hours. AI reacts in seconds.',
        },
        {
          icon: 'radar',
          title: 'The Data Is Endless',
          text: 'Thousands of coins, charts and news posts arrive at once. AI can process it all.',
        },
        {
          icon: 'scale',
          title: 'Emotions Run High',
          text: 'FOMO and panic selling are common. AI follows rules, not feelings.',
        },
      ],
    },

    {
      type: 'steps',
      eyebrow: 'How It Works',
      title: 'How Lavandbit’s AI Trades Crypto',
      lead: 'Every idea passes five checks before it goes out.',
      steps: [
        {
          n: '01',
          title: 'Scans The Market',
          text: 'Tracks live prices, volume and order flow across the major coins.',
        },
        {
          n: '02',
          title: 'Reads Sentiment',
          text: 'Checks news and market mood for signs of hype or fear.',
        },
        {
          n: '03',
          title: 'Finds A Setup',
          text: 'Spots trends, breakouts or reversals using machine learning.',
        },
        {
          n: '04',
          title: 'Applies Your Rules',
          text: 'Filters every idea through your stop loss, take profit and daily limits.',
        },
        {
          n: '05',
          title: 'Acts Or Alerts',
          text: 'Trades automatically in Automated mode, or sends a signal in Signal mode.',
        },
      ],
    },

    {
      type: 'table',
      eyebrow: 'Strategies',
      title: 'Crypto Trading Strategies The AI Uses',
      columns: ['Strategy', 'What It Does', 'Best For'],
      rows: [
        ['Trend Following', 'Rides strong upward or downward moves', 'Clear bull or bear markets'],
        ['Breakout And Momentum', 'Enters when price breaks a key level', 'Fast, news driven moves'],
        ['Range (Grid) Trading', 'Buys low and sells high inside a price range', 'Sideways, choppy markets'],
        ['Dollar Cost Averaging (DCA)', 'Buys in small amounts over time', 'Long term, lower stress investing'],
        ['Sentiment Analysis', 'Reads news and market mood', 'Spotting hype or fear early'],
      ],
    },

    {
      type: 'cards',
      eyebrow: 'Markets',
      title: 'Cryptocurrencies You Can Trade With AI',
      lead: 'The best known coins, watched around the clock.',
      items: [
        {
          icon: 'coins',
          title: 'Bitcoin (BTC)',
          text: 'The largest and most traded cryptocurrency.',
        },
        {
          icon: 'building',
          title: 'Ethereum (ETH)',
          text: 'Powers DeFi, NFTs and smart contracts.',
        },
        {
          icon: 'bolt',
          title: 'Solana (SOL)',
          text: 'A fast, low fee network with high trading volume.',
        },
        {
          icon: 'exchange',
          title: 'XRP',
          text: 'Popular for payments and cross border use.',
        },
      ],
    },

    {
      type: 'table',
      eyebrow: 'Compared',
      title: 'Lavandbit Vs A DIY Crypto Trading Bot',
      lead: 'Many crypto trading bots need coding skills, exchange API keys and hours of setup. Lavandbit is built to be simpler:',
      columns: ['Aspect', 'A DIY Crypto Trading Bot', 'Lavandbit AI'],
      rows: [
        ['Setup', 'API keys, settings and sometimes code', 'Register and go, with guided setup'],
        ['Strategy', 'You build one or buy one', 'The AI chooses based on market conditions'],
        ['Support', 'Forums and help docs', 'Human support from the contact page'],
        ['Risk Controls', 'Easy to configure badly', 'Built in and simple to set'],
        ['Markets', 'Usually crypto only', 'Crypto plus forex, shares, gold and indices'],
      ],
    },

    {
      type: 'checklist',
      eyebrow: 'Risk',
      title: 'Risks Of Trading Crypto With AI',
      lead: 'AI can help, but crypto is still high risk. Know these before you start:',
      items: [
        {
          icon: 'alert', title: 'Volatility Is Extreme.',
          text: 'Prices can fall sharply in minutes. Always use a stop loss.',
        },
        {
          icon: 'shield', title: 'Flash Crashes Happen.',
          text: 'Sudden drops can trigger losses before markets recover. Keep position sizes small.',
        },
        {
          icon: 'check', title: 'No AI Is Perfect.',
          text: 'Strategies that worked in the past may not work in the future.',
        },
        {
          icon: 'clock', title: 'Scams Are Common.',
          text: 'Fake AI crypto bots that promise guaranteed returns are everywhere. Learn how to spot them in our Review.',
        },
        {
          icon: 'receipt', title: 'Build Smart Habits.',
          text: 'Start with the minimum, spread your money across several coins and review your results weekly.',
        },
      ],
    },

    {
      type: 'prose',
      eyebrow: 'Legal And Tax',
      title: 'Is AI Crypto Trading Legal In Australia?',
      lead: 'Yes. Using AI to trade crypto is legal in Australia.',
      paragraphs: [
        'Crypto is regulated in Australia. Exchanges have to register with AUSTRAC, and anyone who gives personal financial advice, including through AI, needs to be properly licensed. Signals from a trading platform are general information, not personal advice.',
        'Crypto is also treated as property for Capital Gains Tax (CGT). Selling crypto for AUD is a taxable event, and swapping one coin for another is taxable too.',
        'Hold a coin for more than a year and you may qualify for a CGT discount. Frequent traders may be treated as running a business and taxed on income. This is general information, not tax advice, so speak with a registered tax agent about your situation.',
      ],
    },

    {
      type: 'steps',
      eyebrow: 'Get Started',
      title: 'Get Started In 3 Simple Steps',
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
          title: 'Choose Your Coins',
          text: 'Pick your coins, set your limits and let the AI get to work.',
        },
      ],
    },
  ],

  faq: {
    title: 'Frequently Asked Questions',
    items: [
      {
        q: 'Does AI Crypto Trading Really Work?',
        a: 'AI can analyse data faster and trade without emotion, which helps many traders stay disciplined. But it cannot predict the market perfectly, and losses still happen.',
      },
      {
        q: 'Is Trading Crypto With AI Good For Beginners?',
        a: 'Yes, if you start small. Signal mode lets you approve each trade while you learn.',
      },
      {
        q: 'How Much Do I Need To Start?',
        a: 'You can start with AU$250 on Lavandbit.',
      },
      {
        q: 'Is A Crypto Trading Bot The Same As AI Trading?',
        a: 'Not always. Basic bots follow fixed rules. AI trading uses machine learning to adapt to changing market conditions.',
      },
      {
        q: 'Can AI Trade Crypto While I Sleep?',
        a: 'Yes. In Automated mode, the AI trades around the clock within your limits.',
      },
      {
        q: 'Do I Pay Tax On Crypto Trading Profits In Australia?',
        a: 'Yes. Gains are generally subject to CGT or income tax. Speak with a registered tax agent for your situation.',
      },
    ],
  },

  cta: {
    title: 'Ready To Trade Crypto With AI?',
    text: 'Register free, start from AU$250 and let the AI watch the market while you get on with your day.',
    label: 'Create My Free Account',
    scroll: '#register',
  },

  related: [
    {
      label: 'AI Forex Trading',
      text: 'See how the AI covers the currency market around the clock.',
      href: '/ai-forex-trading',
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
