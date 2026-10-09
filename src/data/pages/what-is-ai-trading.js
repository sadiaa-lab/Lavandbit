// =========================================================
// What Is AI Trading - content page data.
// =========================================================
// Source: the operator's brief for /what-is-ai-trading. The brand is
// Lavandbit throughout, not the Zephgain name in the document.
//
// Dropped from the brief, on the operator's standing instruction:
//   * the byline and "reviewed by" lines. There is no named author or
//     reviewer, so no byline is published
//   * every market statistic: the scam loss figure, the retail investor
//     survey figures and the regulator's Gen Z figure. Each point that
//     still stands without its number is kept, unattributed
//   * the ASX volume estimate in the comparison section
//   * the licence check step and the licensed broker checklist item, along
//     with the "company name, ABN and address" wording that went with them
//   * the promised account manager in the closing call to action
//
// House rules as everywhere: no dashes in visible text, Title Case headings,
// contractions, and AU$250 as the only hard figure.
// =========================================================

export default {
  route: 'what-is-ai-trading',

  meta: {
    title: 'What Is AI Trading? How It Works, Pros And Risks',
    description:
      'What is AI trading and how does it work? A plain English guide to the benefits, the risks and how it differs from algorithmic trading. Start with AU$250.',
    keywords:
      'what is AI trading, how does AI trading work, AI trading explained, AI vs algorithmic trading, is AI trading legit',
    ogImageAlt: 'A plain English guide to what AI trading is and how it works',
  },

  mark: { family: 'layers', accent: 'light' },

  hero: {
    eyebrow: 'Education',
    title: 'What Is AI Trading? A Plain English Guide For 2026',
    lead: 'You’ve probably heard that AI is changing how people invest. But what does AI trading actually mean, how does it work, and is it right for you? This guide explains it all in simple terms, including the parts most platforms don’t talk about.',
    points: [
      'The definition, in plain words',
      'How it differs from algorithmic trading',
      'The real risks, not just the upside',
      'How to pick a platform you can trust',
    ],
    cta: { label: 'Create My Free Account', scroll: '#register' },
  },

  sections: [
    {
      type: 'prose',
      eyebrow: 'The Definition',
      title: 'What Is AI Trading?',
      paragraphs: [
        'AI trading is the use of artificial intelligence to analyse financial markets and make or suggest trades. AI models study large amounts of data, such as prices, news, economic reports and market sentiment, to find patterns. They then create trade signals or place trades automatically, based on rules the trader sets.',
        'In short, AI does the research and the watching. You set the goals and the limits.',
      ],
    },
    {
      type: 'steps',
      eyebrow: 'The Process',
      title: 'How Does AI Trading Work?',
      steps: [
        {
          n: '01',
          title: 'Data Collection',
          text: 'The AI gathers live prices, volume, company results, economic data and news.',
        },
        {
          n: '02',
          title: 'Analysis',
          text: 'Machine learning models look for patterns that have often come before price moves.',
        },
        {
          n: '03',
          title: 'Signal',
          text: 'When a setup appears, the AI creates a trade idea with an entry, a stop loss and a target.',
        },
        {
          n: '04',
          title: 'Execution',
          text: 'The trade is placed automatically, or sent to you to approve.',
        },
        {
          n: '05',
          title: 'Learning',
          text: 'Results feed back into the model, so it can adjust to changing markets.',
        },
      ],
    },
    {
      type: 'table',
      eyebrow: 'The Tools',
      title: 'Types Of AI Used In Trading',
      columns: ['AI Type', 'What It Does In Trading'],
      rows: [
        ['Machine Learning', 'Finds patterns in past price and volume data'],
        ['Natural Language Processing (NLP)', 'Reads news, reports and social posts to measure market mood'],
        ['Deep Learning', 'Handles very large, complex data sets with many layers of analysis'],
        ['Reinforcement Learning', 'Learns by trial and error which actions lead to better results'],
        ['Large Language Models (LLMs)', 'Summarise news and explain market events in plain English'],
      ],
    },
    {
      type: 'table',
      eyebrow: 'The Comparison',
      title: 'How AI Trading Compares To Algorithmic And Manual Trading',
      columns: ['How They Compare', 'Manual Trading', 'Algorithmic Trading', 'AI Trading'],
      rows: [
        ['Who Decides', 'The trader', 'Fixed computer rules', 'Machine learning models'],
        ['Adapts To New Conditions', 'Yes, but slowly', 'No, rules stay fixed', 'Yes, models can adjust'],
        ['Speed', 'Minutes to hours', 'Milliseconds', 'Seconds or faster'],
        ['Emotion', 'Fear and greed can creep in', 'None', 'None'],
        ['Data It Can Handle', 'A few charts at a time', 'Set data inputs', 'Huge, mixed data: prices, news, sentiment'],
      ],
      note: 'Algorithmic trading is already the norm for professionals. AI trading takes it further, by letting the system learn and adapt.',
    },
    {
      type: 'cards',
      eyebrow: 'Adoption',
      title: 'Who Uses AI Trading Today?',
      items: [
        {
          icon: 'building',
          title: 'Big Institutions',
          text: 'Banks, hedge funds and market makers use AI for speed and scale.',
        },
        {
          icon: 'bars',
          title: 'Everyday Investors',
          text: 'More and more retail investors use AI tools to help with investment decisions.',
        },
        {
          icon: 'globe',
          title: 'Younger Australians',
          text: 'AI tools are part of how many younger Australians think about money, and it pays to check what they tell you.',
        },
      ],
    },
    {
      type: 'table',
      eyebrow: 'Both Sides',
      title: 'Benefits And Risks Of AI Trading',
      columns: ['Benefits', 'Risks'],
      rows: [
        ['Watches markets 24/7', 'Can lose money, sometimes quickly'],
        ['Removes emotional decisions', 'Models can fail when markets change suddenly'],
        ['Processes huge amounts of data', 'Overfitting: looks great on past data, weak live'],
        ['Fast reactions to news', 'Leverage magnifies losses'],
        ['Applies risk rules every time', 'Fake AI bots and scams are common'],
      ],
    },
    {
      type: 'table',
      eyebrow: 'Myth Busting',
      title: 'AI Trading Myths And Facts',
      columns: ['Myth', 'Fact'],
      rows: [
        ['AI Trading Guarantees Profits', 'No system can guarantee profits. Treat any such claim as a red flag.'],
        ['AI Can Predict The Market', 'AI finds probabilities, not certainties.'],
        ['You Need To Be A Coder', 'Modern platforms let you use AI without writing any code.'],
        ['It Is Set And Forget', 'You still need to set limits and review results regularly.'],
      ],
    },
    {
      type: 'checklist',
      eyebrow: 'Trust',
      title: 'Is AI Trading Legit And Legal In Australia?',
      lead: 'Yes. AI trading is legal in Australia and used across the market. But not every platform is legitimate, and many scams use AI trading as a hook. A platform worth your money should:',
      items: [
        {
          icon: 'check', title: 'Be Open About Who Runs It',
          text: 'You can find out who is behind the platform before you sign up.',
        },
        {
          icon: 'globe', title: 'Never Promise Guaranteed Returns',
          text: 'A promise like that says more about the platform than about the market.',
        },
        {
          icon: 'alert', title: 'Let You Set Your Own Risk Limits',
          text: 'Stop losses, daily limits and a clear way to stop trading.',
        },
        {
          icon: 'sliders', title: 'Let You Stop And Leave',
          text: 'You can pause trading and request your money back from your account.',
        },
        {
          icon: 'shield', title: 'Explain Fees And Risks Openly',
          text: 'Nothing important is buried or left out.',
        },
      ],
    },
    {
      type: 'steps',
      eyebrow: 'Choosing Well',
      title: 'How To Choose An AI Trading Platform',
      steps: [
        {
          n: '01',
          title: 'Check Who Is Behind It',
          text: 'Find out who runs the platform, and how to reach them.',
        },
        {
          n: '02',
          title: 'Look For Real Risk Controls',
          text: 'A stop loss, daily limits and a kill switch you can use yourself.',
        },
        {
          n: '03',
          title: 'Check The Transparency',
          text: 'Can you see why each trade was made, explained in plain words?',
        },
        {
          n: '04',
          title: 'Start Small',
          text: 'The minimum deposit here is AU$250, so you can test the platform before committing more.',
        },
        {
          n: '05',
          title: 'Test The Support',
          text: 'Ask a question before you sign up, and see how the answer comes back.',
        },
      ],
    },
    {
      type: 'table',
      eyebrow: 'Terms',
      title: 'AI Trading Glossary',
      columns: ['Term', 'Meaning'],
      rows: [
        ['Signal', 'A trade idea: buy or sell, with an entry, a stop loss and a target'],
        ['Stop Loss', 'An order that closes a trade to limit your loss'],
        ['Take Profit', 'An order that closes a trade at your profit target'],
        ['Leverage', 'Using borrowed funds to open a bigger position'],
        ['Backtesting', 'Testing a strategy on past market data'],
        ['Overfitting', 'When a model fits past data too closely and fails live'],
        ['Sentiment Analysis', 'Measuring market mood from news and social posts'],
        ['Slippage', 'The difference between the expected price and the price you get'],
      ],
    },
  ],

  faq: {
    title: 'Frequently Asked Questions',
    items: [
      {
        q: 'What Is AI Trading In Simple Words?',
        a: 'It is when a computer program uses artificial intelligence to study the markets and suggest or place trades for you, based on rules you set.',
      },
      {
        q: 'Does AI Trading Actually Work?',
        a: 'It can help traders be faster and more disciplined, but it does not remove risk. Results vary, and losses are part of trading.',
      },
      {
        q: 'What Is The Difference Between AI Trading And A Trading Bot?',
        a: 'A basic trading bot follows fixed rules. AI trading uses machine learning, so it can adapt as market conditions change.',
      },
      {
        q: 'Can Beginners Use AI Trading?',
        a: 'Yes, as long as they start small, use stop losses and choose a platform that is open about how it works.',
      },
      {
        q: 'How Much Money Do I Need For AI Trading?',
        a: 'It depends on the platform. On Lavandbit, the minimum deposit is AU$250.',
      },
    ],
  },

  cta: {
    title: 'Ready To Try AI Trading?',
    text: 'New to trading? Start with our step by step AI Trading for Beginners guide. Or create a free Lavandbit account and set your own rules from the first day.',
    label: 'Create My Free Account',
    scroll: '#register',
  },

  related: [
    {
      label: 'AI Trading For Beginners',
      text: 'The step by step guide, from your first deposit to your first trade.',
      href: '/ai-trading-for-beginners',
    },
    {
      label: 'Risk Management Tools',
      text: 'How stop losses, limits and kill switches protect your balance.',
      href: '/risk-management-tools',
    },
    {
      label: 'Lavandbit Review',
      text: 'How this platform measures up on transparency and controls.',
      href: '/review',
    },
  ],
}
