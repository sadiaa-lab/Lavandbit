// =========================================================
// AI Trading For Beginners - content page data.
// =========================================================
// Source: the operator's brief for /ai-trading-for-beginners. The brand is
// Lavandbit throughout, not the Zephgain name in the document.
//
// Dropped from the brief, on the operator's standing instruction:
//   * the author byline and "last updated" line (there is no named author,
//     so no byline is published)
//   * every ASIC, AFSL and licence reference: the licensed platform step, the
//     checklist item about the broker's licence, the FAQ answer and the
//     regulator attribution in the expectations section
//   * the promised account manager call: the weekly review step, the first
//     week plan and the closing CTA all mention one
//   * the account balance arithmetic table, which invents money figures
//   * "[and demo account, if available]", an unconfirmed detail
//
// House rules as everywhere: no dashes in visible text, Title Case headings,
// contractions, and AU$250 as the only hard figure.
// =========================================================

export default {
  route: 'ai-trading-for-beginners',

  meta: {
    title: 'AI Trading For Beginners: Start Safely In 7 Steps',
    description:
      'New to AI trading? Learn how to start safely in 7 simple steps: what it takes, which markets suit beginners and the mistakes to avoid. Register free.',
    keywords:
      'AI trading for beginners, how to start AI trading, AI trading for beginners Australia, how much money to start trading, beginner guide to AI trading',
    ogImageAlt: 'A beginner guide to AI trading on Lavandbit, in 7 steps',
  },

  mark: { family: 'path', accent: 'blue' },

  hero: {
    eyebrow: 'Beginner Guide',
    title: 'AI Trading For Beginners: How To Start Safely In 7 Steps',
    lead: 'You don’t need a finance degree or coding skills to start trading with AI. But you do need a plan. This guide walks you through what a beginner should know, from your first deposit to your first trade, without the hype.',
    points: [
      'Start from AU$250',
      'A stop loss on every trade',
      'Approve every trade at first',
      'No jargon, no hype',
    ],
    cta: { label: 'Start Free, Register In 2 Minutes', scroll: '#register' },
  },

  sections: [
    {
      type: 'prose',
      eyebrow: 'Quick Answer',
      title: 'Is AI Trading Good For Beginners?',
      paragraphs: [
        'Yes. AI trading can be a good starting point for beginners, because the AI does the heavy research and follows rules without emotion.',
        'The keys are to start small, use a stop loss on every trade, approve trades yourself at first, and pick a platform that is open about how it works. AI makes trading easier, but it does not remove risk.',
      ],
    },
    {
      type: 'steps',
      eyebrow: 'The Roadmap',
      title: 'Your 7 Step Roadmap To Start AI Trading',
      steps: [
        {
          n: '01',
          title: 'Learn The Basics',
          text: 'Understand a few key terms first: signal, stop loss, take profit and leverage. Our What Is AI Trading guide explains them in plain English.',
        },
        {
          n: '02',
          title: 'Decide How Much You Can Afford To Lose',
          text: 'Only trade money you could lose without it affecting your bills, savings or lifestyle. On Lavandbit, you can start with AU$250.',
        },
        {
          n: '03',
          title: 'Choose A Platform You Can Check',
          text: 'Look for a platform that is clear about how it works, what it costs and what the risks are. Avoid anyone who promises guaranteed profits.',
        },
        {
          n: '04',
          title: 'Start In Signal Mode',
          text: 'Let the AI suggest trades while you approve each one. You’ll learn how it thinks before handing over more control.',
        },
        {
          n: '05',
          title: 'Set Your Risk Limits',
          text: 'Set a stop loss on every trade, a daily loss limit and a small risk per trade. Our Risk Management Tools guide covers the detail.',
        },
        {
          n: '06',
          title: 'Pick One Or Two Markets',
          text: 'Focus on markets you understand. Spreading across too many markets too soon makes it harder to learn.',
        },
        {
          n: '07',
          title: 'Review Weekly, Then Adjust',
          text: 'Check your results once a week. Look at why each trade opened and how it closed before you change any of your settings.',
        },
      ],
    },
    {
      type: 'prose',
      eyebrow: 'Money',
      title: 'How Much Money Do You Need To Start?',
      paragraphs: [
        'You can start AI trading on Lavandbit with AU$250. Only deposit money you could lose without it changing anything in your life.',
        'A common habit is to risk just a small share of your balance on any one trade, often 1 to 2%. Small risk per trade means a few losses in a row won’t wipe out your account, and you’ll have time to learn.',
      ],
    },
    {
      type: 'table',
      eyebrow: 'Markets',
      title: 'Which Markets Suit Beginners?',
      columns: ['Market', 'Volatility', 'Hours', 'Beginner Notes'],
      rows: [
        ['Major Forex (AUD/USD)', 'Lower to medium', '24/5', 'Steady, with plenty of learning material'],
        ['Gold (XAU/USD)', 'Medium', '24/5', 'Popular, and it reacts to clear news events'],
        ['Indices (ASX 200)', 'Medium', 'Market hours', 'Spreads risk across many companies'],
        ['Shares', 'Medium to high', 'Market hours', 'Watch out for earnings gaps'],
        ['Crypto', 'High', '24/7', 'Big swings, so start very small'],
      ],
      note: 'Whichever you choose, start with one or two and learn how they behave before adding more.',
    },
    {
      type: 'table',
      eyebrow: 'Week One',
      title: 'Your First Week: A Simple Plan',
      columns: ['Day', 'What To Do'],
      rows: [
        ['Day 1', 'Register and complete the account checks'],
        ['Day 2', 'Explore the dashboard and see how the tools fit together'],
        ['Day 3', 'Deposit, then set your stop loss, daily limit and risk per trade'],
        ['Day 4', 'Turn on Signal mode for one or two markets'],
        ['Day 5', 'Approve your first small trade and watch how it is managed'],
        ['Day 6 And 7', 'Review every trade: why it opened, how it closed, what you learned'],
      ],
    },
    {
      type: 'checklist',
      eyebrow: 'Mistakes',
      title: '7 Beginner Mistakes To Avoid',
      items: [
        {
          icon: 'alert', title: 'Trading Money You Can’t Afford To Lose',
          text: 'Only trade with money that would not be missed if it were gone.',
        },
        {
          icon: 'shield', title: 'Skipping The Stop Loss Just This Once',
          text: 'One trade without a stop loss is all it takes to do real damage.',
        },
        {
          icon: 'clock', title: 'Using High Leverage Too Soon',
          text: 'Leverage multiplies losses as well as gains. Understand it before you use it.',
        },
        {
          icon: 'scale', title: 'Chasing Losses',
          text: 'Trading bigger to win money back is how small losses turn into big ones.',
        },
        {
          icon: 'sliders', title: 'Switching On Full Automation On Day One',
          text: 'Start with Signal mode and approve each trade yourself.',
        },
        {
          icon: 'radar', title: 'Checking Every Five Minutes',
          text: 'Watching every tick leads to emotional decisions. Review weekly instead.',
        },
        {
          icon: 'globe', title: 'Trusting Guaranteed Profit Bots',
          text: 'Anyone promising guaranteed profits is telling you something about themselves, not about the market.',
        },
      ],
    },
    {
      type: 'prose',
      eyebrow: 'Honesty',
      title: 'Set Realistic Expectations',
      paragraphs: [
        'Trading is risky, and most retail clients lose money trading CFDs. AI can help you stay disciplined and save time, but it can’t promise profits.',
        'Think of your first months as learning time. Early success means following your plan and protecting your balance, not making big gains.',
      ],
    },
    {
      type: 'checklist',
      eyebrow: 'Before You Start',
      title: 'Beginner Checklist Before Your First Trade',
      items: [
        {
          icon: 'alert', title: 'Money I Can Afford To Lose',
          text: 'I’m only trading with money that would not change my life if it were gone.',
        },
        {
          icon: 'shield', title: 'A Stop Loss On Every Trade',
          text: 'I set it before the trade opens, not after the market moves.',
        },
        {
          icon: 'clock', title: 'A Small Risk Per Trade',
          text: 'I’m risking 1 to 2% of my balance or less on each trade.',
        },
        {
          icon: 'scale', title: 'A Daily Loss Limit',
          text: 'I know the point where trading stops for the day.',
        },
        {
          icon: 'sliders', title: 'A Way To Pause',
          text: 'I know how to stop trading and step away from the screen.',
        },
      ],
    },
  ],

  faq: {
    title: 'Frequently Asked Questions',
    items: [
      {
        q: 'Can A Complete Beginner Use AI Trading?',
        a: 'Yes. AI trading works best on platforms built for new traders, like Lavandbit, with guided setup, Signal mode and clear risk controls.',
      },
      {
        q: 'What Is The Best AI Trading Platform For Beginners In Australia?',
        a: 'Look for a low minimum deposit, simple risk controls, real human support and honest marketing that never promises guaranteed profits.',
      },
      {
        q: 'How Much Should A Beginner Invest?',
        a: 'Only what you can afford to lose. Many beginners start with the AU$250 minimum and grow slowly from there.',
      },
      {
        q: 'How Long Does It Take To Learn?',
        a: 'Most people understand the basics in a few weeks, but building good habits takes months. Review your trades weekly.',
      },
      {
        q: 'Should Beginners Use Automated Trading?',
        a: 'Start with Signal mode so you learn how the AI works, then consider Automated mode once you’re comfortable with your settings.',
      },
    ],
  },

  cta: {
    title: 'Start Your AI Trading Journey Today',
    text: 'Create your free account in 2 minutes, set your risk limits, and place your first trade with a clear plan.',
    label: 'Create My Free Account',
    scroll: '#register',
  },

  related: [
    {
      label: 'What Is AI Trading?',
      text: 'The plain English guide to the terms this page uses.',
      href: '/what-is-ai-trading',
    },
    {
      label: 'Risk Management Tools',
      text: 'How stop losses, daily limits and position sizes work.',
      href: '/risk-management-tools',
    },
    {
      label: 'AI Trading Signals',
      text: 'What Signal mode sends you, and how to read it.',
      href: '/ai-trading-signals',
    },
  ],
}
