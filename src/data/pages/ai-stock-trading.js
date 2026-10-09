// =========================================================
// Landing page copy: AI Stock Trading
// =========================================================
// Built from the operator's AI Stock Trading brief, brand changed to
// Lavandbit. Content left out, per the operator's rules:
//   * the whole Market Proof table: the ASX Australian Investor Study figure,
//     the ASIC algorithmic trading estimate and the Investing.com survey. The
//     section keeps the point about access and drops every number.
//   * the ASIC leverage section: the 5:1 and 20:1 caps, the negative balance
//     protection line, the broker name and the AFSL number.
//   * the "a share can gap 10% or more" figure and the ASIC pump and dump
//     warning. The point stands without both.
//   * the unconfirmed dividend cash adjustment and the unconfirmed share
//     list beyond the named examples.
// House rules: no dashes in visible copy, Title Case on headings, no figures
// beyond the operator's AU$250 minimum, contractions in the copy.
// =========================================================

export default {
  route: 'ai-stock-trading',

  meta: {
    title: 'AI Stock Trading in Australia | Lavandbit',
    description:
      'Trade ASX and US shares like BHP, CBA, Apple and NVIDIA with AI that reads earnings and news. Risk limits and a low AU$250 start. Register free.',
    keywords:
      'AI stock trading, AI share trading Australia, ASX trading, trade US stocks from Australia, Lavandbit',
    ogImageAlt: 'AI stock trading in Australia with Lavandbit',
  },

  mark: { family: 'blocks', accent: 'lime' },

  hero: {
    eyebrow: 'Share Markets',
    title: 'AI Stock Trading: Trade ASX And US Shares Smarter',
    lead: 'Thousands of listed companies, four earnings seasons a year and news that moves prices in seconds. Keeping up by hand is close to impossible. Lavandbit’s AI scans ASX and US shares for you, flags clear setups and trades inside the limits you set, including on Wall Street while Australia sleeps.',
    points: [
      'ASX blue chips and top US tech shares',
      'AI that reads earnings, news and charts',
      'Start from AU$250',
      'Stop loss and daily limits on every trade',
    ],
    cta: { label: 'Start Trading Shares With AI', scroll: '#register' },
  },

  sections: [
    {
      type: 'prose',
      eyebrow: 'The Basics',
      title: 'What Is AI Stock Trading?',
      paragraphs: [
        'AI stock trading uses artificial intelligence to analyse share markets and place or suggest trades. The AI studies price charts, company earnings, economic data and news sentiment, then spots patterns and creates buy or sell signals. It can trade automatically within your rules, or send you signals to approve.',
      ],
    },

    {
      type: 'prose',
      eyebrow: 'The Shift',
      title: 'Why Investors Are Turning To AI For Shares',
      paragraphs: [
        'Big institutions have used algorithms for years. The difference now is access: AI gives everyday Australians the same kind of fast, data driven analysis.',
        'That matters most during earnings season, when hundreds of companies report and prices can react in seconds.',
      ],
    },

    {
      type: 'table',
      eyebrow: 'Market Hours',
      title: 'Share Market Hours In Australian Time',
      lead: 'Shares trade on two clocks for Australian investors. Here is when each market is open:',
      columns: ['Market', 'Approximate Trading Hours (Sydney Time)', 'Notes'],
      rows: [
        ['ASX', '10:00am to 4:00pm', 'Pre open from 7:00am, with a closing auction at about 4:10pm'],
        ['US (NYSE And Nasdaq)', 'About 11:30pm to 6:00am, or 12:30am to 7:00am', 'Shifts with US and Australian daylight saving'],
      ],
      note: 'The US market opens while most Australians are asleep. The AI can watch and trade US shares overnight, inside your limits.',
    },

    {
      type: 'steps',
      eyebrow: 'How It Works',
      title: 'How Lavandbit’s AI Trades Shares',
      lead: 'Every trade passes five checks before it goes out.',
      steps: [
        {
          n: '01',
          title: 'Tracks Earnings',
          text: 'Results, guidance and surprises during reporting season.',
        },
        {
          n: '02',
          title: 'Reads The Chart',
          text: 'Trends, breakouts, and support and resistance levels.',
        },
        {
          n: '03',
          title: 'Watches Sectors',
          text: 'Spots money moving between sectors like mining, banks and tech.',
        },
        {
          n: '04',
          title: 'Reads The News',
          text: 'Company announcements, rate decisions and market mood.',
        },
        {
          n: '05',
          title: 'Applies Your Rules',
          text: 'Every trade must pass your stop loss, take profit and daily limits.',
        },
      ],
    },

    {
      type: 'cards',
      eyebrow: 'Markets',
      title: 'Popular Shares You Can Trade',
      lead: 'From Australian blue chips to the biggest US names:',
      items: [
        {
          icon: 'building',
          title: 'ASX Blue Chips',
          text: 'Big, liquid Australian companies like BHP, CBA, CSL and Woolworths.',
        },
        {
          icon: 'devices',
          title: 'US Tech',
          text: 'Apple, NVIDIA, Microsoft and Tesla, with high volume and news driven moves.',
        },
        {
          icon: 'bars',
          title: 'Indices',
          text: 'Trade a whole market in one position, like the ASX 200, S&P 500 or Nasdaq 100.',
        },
      ],
    },

    {
      type: 'table',
      eyebrow: 'Compared',
      title: 'Buying Shares Vs Trading Shares With AI',
      lead: 'These are different jobs, so it helps to see them side by side:',
      columns: ['Question', 'Buying Shares', 'A Share ETF', 'Trading Shares With AI'],
      rows: [
        ['Own the shares?', 'Yes', 'Yes, as units in a fund', 'No'],
        ['Dividends', 'Yes', 'Yes', 'No, because you don’t own the shares'],
        ['Voting rights', 'Yes', 'No', 'No'],
        ['Profit if price falls?', 'No', 'No', 'Possible'],
        ['Leverage', 'No', 'No', 'Yes, with higher risk'],
        ['Best for', 'Long term investing', 'Simple, diversified investing', 'Active, short term trading'],
      ],
      note: 'There is no single best option. If you want to own companies for the long term, buying shares or ETFs may suit you better. Trading with AI suits people who want to act on shorter price moves and accept higher risk.',
    },

    {
      type: 'checklist',
      eyebrow: 'Risk',
      title: 'Risks Of Trading Shares With AI',
      lead: 'AI can help, but share trading carries real risk. Know these before you start:',
      items: [
        {
          icon: 'alert', title: 'Earnings Surprises.',
          text: 'A share can gap sharply overnight. Use a stop loss and smaller positions around reporting dates.',
        },
        {
          icon: 'shield', title: 'Overnight Gaps.',
          text: 'Prices can open far from the last close. Think about your exposure before the close.',
        },
        {
          icon: 'clock', title: 'Concentration Risk.',
          text: 'Don’t put everything into one stock or one sector.',
        },
        {
          icon: 'check', title: 'No AI Is Perfect.',
          text: 'Past results do not guarantee future returns.',
        },
        {
          icon: 'scale', title: 'Watch For Scams.',
          text: 'Be wary of AI stock pick groups on WhatsApp or Telegram that urge you to buy a hot stock. Learn more in our Review.',
        },
      ],
    },

    {
      type: 'prose',
      eyebrow: 'Legal',
      title: 'Is AI Stock Trading Legal In Australia?',
      lead: 'Yes. Using AI tools to trade shares is legal in Australia.',
      paragraphs: [
        'Share trading is regulated in Australia, and brokers that offer these products to Australians must be properly licensed. Always check a provider before you deposit.',
        'Signals and analysis from a trading platform are general information, not personal advice.',
      ],
    },

    {
      type: 'steps',
      eyebrow: 'Get Started',
      title: 'Start Trading Shares With AI In 3 Steps',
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
          title: 'Pick Your Shares',
          text: 'Pick your shares, set your limits and let the AI watch the market.',
        },
      ],
    },
  ],

  faq: {
    title: 'Frequently Asked Questions',
    items: [
      {
        q: 'Can AI Predict Stock Prices?',
        a: 'No AI can predict prices perfectly. It can analyse far more data than a person and spot patterns faster, which helps with discipline and timing, but losses still happen.',
      },
      {
        q: 'Can I Trade US Stocks From Australia With Lavandbit?',
        a: 'Yes. You can trade popular US shares like Apple and NVIDIA, and the AI can trade them overnight Australian time.',
      },
      {
        q: 'Do I Get Dividends?',
        a: 'No. If you trade share CFDs, you don’t own the shares, so you don’t receive dividends directly.',
      },
      {
        q: 'How Much Do I Need To Start?',
        a: 'The minimum deposit is AU$250.',
      },
      {
        q: 'Is AI Stock Trading Good For Beginners?',
        a: 'It can be, if you start small, use Signal mode to approve trades and always set a stop loss.',
      },
      {
        q: 'Do I Pay Tax On Share Trading Profits In Australia?',
        a: 'Generally, yes. Profits may be taxed as income or capital gains depending on your situation. Speak with a registered tax agent.',
      },
    ],
  },

  cta: {
    title: 'Ready To Trade Shares With AI?',
    text: 'Register free, start from AU$250 and let the AI scan ASX and US shares for you.',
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
      label: 'AI Gold Trading',
      text: 'Trade gold price moves in USD or AUD.',
      href: '/ai-gold-trading',
    },
  ],
}
