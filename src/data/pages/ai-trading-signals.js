// =========================================================
// AI Trading Signals - content page data.
// =========================================================
// Source: the operator's brief for /ai-trading-signals. The brand is
// Lavandbit throughout, not the Zephgain name in the document.
//
// Dropped from the brief, on the operator's standing instruction:
//   * the sample signal's entry, stop loss, take profit, risk and reward
//     ratio and confidence rating. The card keeps its shape, without the
//     numbers or the rating
//   * the ASIC warning about fake groups and the advice to check the ASIC
//     Professional Register (the scam warning itself stays, unattributed)
//   * the "90% win rate" figure and the "1:2" arithmetic example in the
//     accuracy section
//   * the comparison row about who is behind a provider, which carried a
//     named company, an ABN and a licensed broker partner
//   * the volatility filter layer, which carried an unconfirmed [confirm]
//   * the optional link to a signal history page, which the brief marks as
//     conditional and there is nothing verified to point it at
//   * the "[confirm list]" note on the markets answer. The answer itself
//     uses the markets the page already names elsewhere
//
// House rules as everywhere: no dashes in visible text, Title Case headings,
// contractions, and AU$250 as the only hard figure.
// =========================================================

export default {
  route: 'ai-trading-signals',

  meta: {
    title: 'AI Trading Signals: Crypto, Forex And Gold | Lavandbit',
    description:
      'Get AI trading signals for crypto, forex and gold, each with a clear entry, a stop loss and a target. Delivered to your dashboard. Start from AU$250.',
    keywords:
      'AI trading signals, trading signals Australia, forex signals, crypto signals, gold signals, Lavandbit signals',
    ogImageAlt: 'AI trading signals for crypto, forex and gold on the Lavandbit dashboard',
  },

  mark: { family: 'pulse', accent: 'lime' },

  hero: {
    eyebrow: 'AI Trading Signals',
    title: 'AI Trading Signals: Clear Trade Ideas, Straight To Your Dashboard',
    lead: 'Most traders don’t fail from a lack of ideas. They fail from unclear ideas and no plan for risk. Every Lavandbit signal comes with an entry, a stop loss, a take profit and the reason behind it. Signals go straight to your dashboard, not a random chat group, and you decide what happens next.',
    points: [
      'Signals for crypto, forex, gold and indices',
      'An entry, a stop loss and a target on every signal',
      'Act in one click, or let the AI trade for you',
      'Start from AU$250',
    ],
    cta: { label: 'Start Receiving Signals Free', scroll: '#register' },
  },

  sections: [
    {
      type: 'prose',
      eyebrow: 'The Basics',
      title: 'What Are AI Trading Signals?',
      paragraphs: [
        'AI trading signals are trade ideas created by artificial intelligence. The AI analyses prices, chart patterns, economic data and market news, then suggests when to buy or sell an asset.',
        'A good signal includes an entry price, a stop loss to limit losses and a take profit target.',
      ],
    },
    {
      type: 'table',
      eyebrow: 'The Card',
      title: 'Anatomy Of A Lavandbit Signal',
      lead: 'This is the shape of a signal on your dashboard.',
      columns: ['Field', 'What It Shows'],
      rows: [
        ['Market', 'The asset the signal is for, like gold or a major currency pair'],
        ['Direction', 'Whether the AI expects the price to rise or fall'],
        ['Entry', 'The price level where the trade should open'],
        ['Stop Loss', 'The level that closes the trade to cap the loss'],
        ['Take Profit', 'The level that closes the trade to lock in the gain'],
        ['Risk And Reward', 'How much is being risked against how much is being targeted'],
        ['AI Confidence', 'How strong the setup looks, based on the data behind it'],
        ['Why', 'The reason behind the idea, in plain words'],
        ['Valid Until', 'How long the idea stays live before it expires'],
      ],
      note: 'This is an illustration of the layout, not a real trade or a recommendation.',
    },
    {
      type: 'cards',
      eyebrow: 'Reading It',
      title: 'How To Read A Trading Signal',
      items: [
        {
          icon: 'exchange',
          title: 'Direction',
          text: 'Buy means the AI expects the price to rise. Sell means it expects a fall.',
        },
        {
          icon: 'target',
          title: 'Entry',
          text: 'The price level where the trade should open.',
        },
        {
          icon: 'shield',
          title: 'Stop Loss',
          text: 'Where the trade closes to cap your loss if the idea is wrong.',
        },
        {
          icon: 'coins',
          title: 'Take Profit',
          text: 'Where the trade closes to lock in gains if the idea is right.',
        },
        {
          icon: 'scale',
          title: 'Risk And Reward',
          text: 'How much you’re risking against what you’re aiming to make.',
        },
        {
          icon: 'radar',
          title: 'Confidence And Reason',
          text: 'How strong the setup looks, and why. Nothing happens in a black box.',
        },
      ],
    },
    {
      type: 'checklist',
      eyebrow: 'The Analysis',
      title: 'Where Our Signals Come From',
      lead: 'Each signal combines layers of analysis that the AI reads together.',
      items: [
        {
          icon: 'chat', title: 'Technical Analysis',
          text: 'Trends, support and resistance, momentum and volume.',
        },
        {
          icon: 'lock', title: 'Economic Calendar',
          text: 'RBA and US Fed decisions, inflation and jobs data.',
        },
        {
          icon: 'alert', title: 'Market Sentiment',
          text: 'News headlines and the wider risk on or risk off mood.',
        },
      ],
    },
    {
      type: 'table',
      eyebrow: 'Alerts',
      title: 'Types Of Signals You’ll Receive',
      columns: ['Signal Type', 'What It Tells You'],
      rows: [
        ['Buy Or Sell Signal', 'A new trade idea with an entry, a stop loss and a target'],
        ['Breakout Alert', 'Price has broken a key level'],
        ['Trend Alert', 'A new trend may be forming'],
        ['Exit Alert', 'The AI suggests closing or adjusting an open trade'],
        ['Risk Alert', 'Big news or high volatility is coming up'],
      ],
    },
    {
      type: 'cards',
      eyebrow: 'Your Call',
      title: 'Act On Signals Your Way',
      items: [
        {
          icon: 'sliders',
          title: 'Signal Mode: You Decide',
          text: 'Review each signal and place it with one click, change the size, or skip it.',
        },
        {
          icon: 'bolt',
          title: 'Automated Mode: The AI Acts',
          text: 'Let the AI place signals automatically, inside the risk rules you set.',
        },
        {
          icon: 'radar',
          title: 'Instant Alerts',
          text: 'New signals show up on your dashboard straight away, so you never have to sit and watch the market.',
        },
      ],
    },
    {
      type: 'table',
      eyebrow: 'Trust',
      title: 'How Lavandbit Signals Differ From Chat App Groups',
      lead: 'Fake trading groups are common on chat apps. Scammers pose as expert traders, post fake wins, and push people to fake platforms or pump and dump shares. Here is the difference.',
      columns: ['What To Compare', 'Chat App Signal Groups', 'Lavandbit Signals'],
      rows: [
        ['Where Signals Arrive', 'Public or private chat groups', 'Your own private dashboard'],
        ['Risk Controls', 'Rarely included', 'A stop loss and a target on every signal'],
        ['Track Record', 'Screenshots, easy to fake', 'A full trade log in your account'],
        ['Pressure To Deposit', 'Common', 'Never'],
      ],
      note: 'If a provider promises guaranteed profits, that is your signal to walk away.',
    },
    {
      type: 'checklist',
      eyebrow: 'Scam Watch',
      title: 'Red Flags Of Fake Signal Providers',
      items: [
        {
          icon: 'check', title: 'Guaranteed Profit Claims',
          text: 'Anyone promising guaranteed profits or a fixed win rate is selling you something.',
        },
        {
          icon: 'alert', title: 'Strangers In Your Messages',
          text: 'Invites to chat groups from people you have never met.',
        },
        {
          icon: 'shield', title: 'Pressure To Act Fast',
          text: 'Urgency, or a fee you have to pay before you can withdraw, are both warning signs.',
        },
        {
          icon: 'building', title: 'No Company Details',
          text: 'No company name, no address and no way to check who you are dealing with.',
        },
      ],
    },
    {
      type: 'prose',
      eyebrow: 'Honesty',
      title: 'How Accurate Are AI Trading Signals?',
      paragraphs: [
        'No signal is right every time, and anyone who claims otherwise is not being honest. What matters is how wins and losses balance out over time.',
        'When the wins are larger than the losses, a trader can lose plenty of trades and still come out ahead before costs. That is why every Lavandbit signal includes a stop loss and a clear target.',
      ],
    },
    {
      type: 'cards',
      eyebrow: 'Good Habits',
      title: 'Tips For Using Trading Signals Well',
      items: [
        {
          icon: 'shield',
          title: 'Never Skip The Stop Loss',
          text: 'It is your safety net, every single time.',
        },
        {
          icon: 'scale',
          title: 'Risk A Small Share Per Trade',
          text: 'A common limit is 1 to 2% of your balance on each trade.',
        },
        {
          icon: 'clock',
          title: 'Don’t Chase Late Signals',
          text: 'If the price has moved far past entry, let it go.',
        },
        {
          icon: 'sliders',
          title: 'Stick To Markets You Understand',
          text: 'Turn the rest off in your settings.',
        },
        {
          icon: 'target',
          title: 'Review Weekly, Not Every Hour',
          text: 'A weekly look beats watching every tick.',
        },
      ],
    },
    {
      type: 'prose',
      eyebrow: 'The Rules',
      title: 'Are Trading Signals Legal In Australia?',
      paragraphs: [
        'Yes. Trading signals are legal in Australia. Signals that are general information can be shared widely.',
        'Signals tailored to a person’s own financial situation are a different thing altogether, because they can amount to personal financial advice. Lavandbit signals are general information only and do not consider your personal circumstances.',
      ],
    },
  ],

  faq: {
    title: 'Frequently Asked Questions',
    items: [
      {
        q: 'Do AI Trading Signals Really Work?',
        a: 'They can help you find clearer setups faster, but none are right every time. They work best with a stop loss, small position sizes and a steady plan.',
      },
      {
        q: 'Are Lavandbit Signals Free?',
        a: 'Signals are included with your Lavandbit account. Registration is free, and the minimum deposit to trade is AU$250.',
      },
      {
        q: 'Which Markets Do You Send Signals For?',
        a: 'Crypto like Bitcoin and Ethereum, forex pairs like AUD/USD, gold and silver, and major indices.',
      },
      {
        q: 'How Many Signals Will I Get?',
        a: 'It depends on market conditions and the markets you choose. The AI only sends signals when a setup meets its rules, so quiet days may have few or none.',
      },
      {
        q: 'Can I Get Signals Without Auto Trading?',
        a: 'Yes. In Signal mode, you receive every signal and decide whether to place the trade yourself.',
      },
      {
        q: 'Are Telegram Trading Signal Groups Safe?',
        a: 'Many are not. Scammers use chat app groups to promote fake platforms and pump and dump schemes, so always check who is behind a provider before you trust it.',
      },
    ],
  },

  cta: {
    title: 'Start Getting AI Signals In 3 Steps',
    text: 'Register free in 2 minutes. Fund your account from AU$250. Then pick your markets and start receiving signals on your dashboard.',
    label: 'Create My Free Account',
    scroll: '#register',
  },

  related: [
    {
      label: 'Automated Trading',
      text: 'Let the AI place the trades within the rules you set.',
      href: '/automated-trading',
    },
    {
      label: 'How It Works',
      text: 'The full process behind every signal.',
      href: '/how-it-works',
    },
    {
      label: 'AI Crypto Trading',
      text: 'See how signals and automation work in crypto markets.',
      href: '/ai-crypto-trading',
    },
  ],
}
