// =========================================================
// Automated Trading - content page data.
// =========================================================
// Source: the operator's brief for /automated-trading. The brand is
// Lavandbit throughout, not the Zephgain name in the document.
//
// Dropped from the brief, on the operator's standing instruction:
//   * the whole "market proof" section. Every line in it is a quoted market
//     statistic (the ASX and SPI 200 volume estimates, the global market
//     forecast), so the section existed only to carry figures that cannot
//     be published. The point it closed on, that automation is no longer
//     only for the big end of town, moved into the hero lead
//   * the ASIC kill switch deadline, the leverage item with the broker name
//     and AFSL number, and the closing advice to check who holds your funds
//   * the AU$50 daily limit example. The settings table keeps its shape,
//     with the example column reworded so no money figure is invented
//   * the news filter safeguard and the trailing stop claim, both marked
//     [confirm] in the brief
//
// House rules as everywhere: no dashes in visible text, Title Case headings,
// contractions, and AU$250 as the only hard figure.
// =========================================================

export default {
  route: 'automated-trading',

  meta: {
    title: 'Automated Trading Platform For Australians | Lavandbit',
    description:
      'An automated trading platform built for Australians. Set your rules, let the AI trade for you and stop any time with one click. Start from AU$250.',
    keywords:
      'automated trading platform, automated trading Australia, auto trading, algorithmic trading, automated trading software',
    ogImageAlt: 'The Lavandbit automated trading platform, trading while you are away',
  },

  mark: { family: 'orbit', accent: 'lime' },

  hero: {
    eyebrow: 'Automated Trading',
    title: 'The Automated Trading Platform That Works While You Don’t',
    lead: 'Big investors stopped clicking buy and sell by hand years ago. Lavandbit brings that same automation to everyday Australians: you set the rules, the AI does the watching and trading, and you can switch it off with one click.',
    points: [
      'Fully automated or signal mode',
      'Your rules and limits on every trade',
      'A one click kill switch',
      'Start from AU$250',
    ],
    cta: { label: 'Start Automated Trading Free', scroll: '#register' },
  },

  sections: [
    {
      type: 'prose',
      eyebrow: 'The Basics',
      title: 'What Is An Automated Trading Platform?',
      paragraphs: [
        'An automated trading platform is software that opens, manages and closes trades for you, based on rules you set. You decide the conditions, such as how much to risk and which markets to trade.',
        'The platform then watches the market and places trades automatically when those conditions are met, without you needing to click.',
      ],
    },
    {
      type: 'table',
      eyebrow: 'The Options',
      title: 'Types Of Automated Trading, Compared',
      columns: ['How They Compare', 'Rule Based Bot Or EA', 'Copy Trading', 'AI Automated Trading (Lavandbit)'],
      rows: [
        ['How Trades Are Chosen', 'Fixed if this, then that rules', 'Copies another trader', 'Machine learning reads live data'],
        ['Adapts To The Market', 'No, the rules stay the same', 'Depends on the trader', 'Yes, it adjusts as conditions change'],
        ['Skill Needed', 'Setup, sometimes coding', 'Picking the right trader', 'Low, with guided setup'],
        ['Your Control', 'Edit the code or the settings', 'Limited', 'Full risk settings and a kill switch'],
        ['Main Risk', 'Rules stop working', 'The trader has a bad run', 'No AI is right every time'],
      ],
      note: 'Every type carries risk, and none of them can promise a result.',
    },
    {
      type: 'steps',
      eyebrow: 'The Lifecycle',
      title: 'What Happens During An Automated Trade',
      lead: 'Every automated trade follows the same path, from your rules to your dashboard.',
      steps: [
        {
          n: '01',
          title: 'You Set The Rules',
          text: 'Markets, risk per trade, daily limits and trading hours.',
        },
        {
          n: '02',
          title: 'The AI Finds A Setup',
          text: 'It scans prices, trends and news across your chosen markets.',
        },
        {
          n: '03',
          title: 'The Trade Opens',
          text: 'Only if it passes every one of your rules.',
        },
        {
          n: '04',
          title: 'The Trade Is Managed',
          text: 'A stop loss and a take profit are set as the trade opens.',
        },
        {
          n: '05',
          title: 'The Trade Closes And Is Logged',
          text: 'Every result appears on your dashboard, with the reason it was opened.',
        },
      ],
    },
    {
      type: 'table',
      eyebrow: 'The Settings',
      title: 'Your Automation, Your Rules',
      lead: 'Automation does not mean giving up control. These are the settings you can adjust at any time.',
      columns: ['Setting', 'What It Controls', 'Example'],
      rows: [
        ['Risk Per Trade', 'How much of your balance each trade can risk', 'A small share of your balance'],
        ['Daily Loss Limit', 'Pauses trading if losses hit a set amount', 'An amount you choose in advance'],
        ['Max Open Trades', 'How many trades can run at once', 'A number you set, even just one'],
        ['Markets', 'Which assets the AI can trade', 'Gold and AUD/USD, for example'],
        ['Trading Hours', 'When automation is active', 'Overnight, or whenever suits you'],
        ['Kill Switch', 'Stops all automated trading instantly', 'One click'],
      ],
      note: 'You can change any of these at any time, and nothing trades outside them.',
    },
    {
      type: 'cards',
      eyebrow: 'Safeguards',
      title: 'Built In Safeguards On Every Account',
      items: [
        {
          icon: 'bolt',
          title: 'One Click Kill Switch',
          text: 'Stop all automated trading instantly, from your first day.',
        },
        {
          icon: 'clock',
          title: 'Automatic Pause',
          text: 'Trading stops on its own when your daily loss limit is reached.',
        },
        {
          icon: 'receipt',
          title: 'Full Trade Log',
          text: 'See what the AI did and why, so nothing happens in a black box.',
        },
      ],
    },
    {
      type: 'table',
      eyebrow: 'Honesty',
      title: 'Automated Trading, Pros And Cons',
      columns: ['Pros', 'Cons'],
      rows: [
        ['Trades 24/7 without you watching', 'Losses can happen while you’re away'],
        ['Removes fear and greed from decisions', 'Needs sensible settings to work well'],
        ['Reacts in seconds', 'Sudden news can still cause slippage'],
        ['Follows your rules every time', 'Past results don’t guarantee future returns'],
        ['Saves hours each week', 'Not a set and forget money machine'],
      ],
    },
    {
      type: 'cards',
      eyebrow: 'Fit Check',
      title: 'Is Automated Trading Right For You?',
      lead: 'It can suit one person and be a poor fit for the next. Both are worth knowing before you deposit.',
      items: [
        {
          icon: 'clock',
          title: 'You Have Little Time',
          text: 'The engine can do the watching for you.',
        },
        {
          icon: 'sliders',
          title: 'You Struggle To Stick To A Plan',
          text: 'Automation applies your rules without wobbling.',
        },
        {
          icon: 'globe',
          title: 'You Want Overnight Coverage',
          text: 'Markets keep moving while you sleep.',
        },
        {
          icon: 'coins',
          title: 'You Will Start Small',
          text: 'AU$250 is enough to begin, and reviewing weekly is the right pace.',
        },
        {
          icon: 'scale',
          title: 'Not For You If The Money Matters',
          text: 'Never deposit money you need for anything else.',
        },
        {
          icon: 'target',
          title: 'Not For You If You Want Fixed Returns',
          text: 'Nothing here can promise a set result.',
        },
        {
          icon: 'radar',
          title: 'Not For You If You Never Check In',
          text: 'A weekly look at your dashboard is still part of it.',
        },
      ],
    },
    {
      type: 'checklist',
      eyebrow: 'Mistakes',
      title: '5 Automated Trading Mistakes To Avoid',
      items: [
        {
          icon: 'check', title: 'Treating It As Set And Forget',
          text: 'Check your dashboard at least once a week.',
        },
        {
          icon: 'target', title: 'Using Too Much Leverage',
          text: 'Start low and increase only with experience.',
        },
        {
          icon: 'alert', title: 'Skipping The Daily Limit',
          text: 'Always set a loss limit before you switch automation on.',
        },
        {
          icon: 'radar', title: 'Watching Too Many Markets At Once',
          text: 'Start with one to three markets you understand.',
        },
        {
          icon: 'shield', title: 'Believing Guaranteed Profit Bots',
          text: 'Any system promising fixed returns is a red flag.',
        },
      ],
    },
    {
      type: 'prose',
      eyebrow: 'The Rules',
      title: 'Is Automated Trading Legal In Australia?',
      paragraphs: [
        'Yes. Automated and algorithmic trading is legal in Australia, and it is widely used. That does not make every platform a good one.',
        'Before you deposit, look at how a platform explains its fees, its risks and its controls. Walk away from anything that promises guaranteed profits, and never trade with money you can’t afford to lose.',
      ],
    },
  ],

  faq: {
    title: 'Frequently Asked Questions',
    items: [
      {
        q: 'Is Automated Trading Profitable?',
        a: 'It can be, but profit is never guaranteed. Automation helps you trade with discipline and speed, but results depend on market conditions and your settings.',
      },
      {
        q: 'What Is The Best Automated Trading Platform In Australia?',
        a: 'The best one for you gives you full risk controls and a kill switch, shows its fees clearly, offers real support and never promises guaranteed profits.',
      },
      {
        q: 'Can I Start Automated Trading With AU$250?',
        a: 'Yes. AU$250 is the minimum deposit on Lavandbit. Use a small risk per trade so your balance can handle normal ups and downs.',
      },
      {
        q: 'Is Automated Trading The Same As Algorithmic Trading?',
        a: 'They’re closely related. Algorithmic trading uses computer rules to place trades. Automated trading is the wider term, and AI trading adds machine learning so the rules can adapt.',
      },
      {
        q: 'Does Automated Trading Run 24/7?',
        a: 'Crypto can be traded 24/7. Forex, gold and indices trade around 24 hours on weekdays. You can also limit automation to set hours.',
      },
      {
        q: 'Can I Turn Automation Off?',
        a: 'Yes. Use the kill switch to stop all automated trading at once, or switch to Signal mode to approve each trade yourself.',
      },
    ],
  },

  cta: {
    title: 'Switch On Automated Trading In 3 Steps',
    text: 'Register free in 2 minutes. Fund your account from AU$250. Then set your rules, switch on Automated mode and let the AI work.',
    label: 'Create My Free Account',
    scroll: '#register',
  },

  related: [
    {
      label: 'How It Works',
      text: 'The full sign up process, step by step.',
      href: '/how-it-works',
    },
    {
      label: 'AI Trading Signals',
      text: 'Prefer to approve each trade yourself? Signal mode does that.',
      href: '/ai-trading-signals',
    },
    {
      label: 'Lavandbit Review',
      text: 'How the platform measures up, and how to spot fakes.',
      href: '/review',
    },
  ],
}
