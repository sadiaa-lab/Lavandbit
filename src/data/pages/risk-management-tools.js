// =========================================================
// Landing page copy: Risk Management Tools
// =========================================================
// Built from the operator's Risk Management Tools brief, brand changed to
// Lavandbit. Content left out, per the operator's rules:
//   * the ASIC research paragraph and its 91% figure for falling retail
//     losses. The point that good risk controls matter stands without the
//     number, so it was kept and the figure removed.
//   * the trailing stop and news filter rows, both still marked as needing
//     confirmation in the brief.
//   * the whole Platform Protections section: the ASIC leverage limits, the
//     negative balance protection line, the licensed broker line and the
//     client money wording. The one part that survives, the full trade log,
//     now sits inside the toolkit table.
//   * every account manager mention: the risk profile lead, the closing
//     copy, the FAQ answer and the review tip.
//   * the FAQ on losing more than you deposit, whose answer rests on
//     negative balance protection.
// House rules: no dashes in visible copy, Title Case on headings, and no
// figures beyond the operator's AU$250 minimum and the brief's own worked
// examples. The position sizing table is labelled as a worked example.
// =========================================================

export default {
  route: 'risk-management-tools',

  meta: {
    title: 'Trading Risk Management Tools | Lavandbit',
    description:
      'Stop loss, take profit, daily loss limits and a one click kill switch come built into Lavandbit. See how they work, then start trading with protection.',
    keywords:
      'trading risk management tools, stop loss, how to manage trading risk, position sizing, Lavandbit',
    ogImageAlt: 'Trading risk management tools with Lavandbit',
  },

  mark: { family: 'compass', accent: 'blue' },

  hero: {
    eyebrow: 'Risk Management',
    title: 'Trading Risk Management Tools: Stay In Control Of Every Trade',
    lead: 'Great trading isn’t about winning every trade. It’s about making sure the losing ones stay small. Lavandbit gives you simple, powerful risk management tools, and the AI follows them on every single trade.',
    points: [
      'Stop loss and take profit on every trade',
      'Daily loss limits that pause trading automatically',
      'One click kill switch',
    ],
    cta: { label: 'Start Trading With Protection Built In', scroll: '#register' },
  },

  sections: [
    {
      type: 'prose',
      eyebrow: 'Why It Matters',
      title: 'Why Risk Management Matters',
      paragraphs: [
        'Most retail clients lose money trading CFDs. That is the reality this platform is built around, and it is why the tools that keep losses small matter more than the ones that chase wins.',
        'Good risk controls make a real difference. That is why trading risk management tools are built into Lavandbit from the start, not added as an extra.',
      ],
    },

    {
      type: 'table',
      eyebrow: 'Toolkit',
      title: 'Your Risk Management Toolkit',
      lead: 'Every tool below is built into your account, and the AI follows it on every trade.',
      columns: ['Tool', 'What It Does', 'Why It Helps'],
      rows: [
        ['Stop Loss', 'Closes a trade at a set price if it moves against you', 'Caps the loss on each trade'],
        ['Take Profit', 'Closes a trade when your target is reached', 'Locks in gains before they disappear'],
        ['Risk Per Trade', 'Limits how much of your balance each trade can risk', 'Stops one bad trade from hurting your account'],
        ['Daily Loss Limit', 'Pauses trading once losses hit your set amount', 'Prevents a bad day turning into a bad month'],
        ['Max Open Trades', 'Caps how many trades run at once', 'Avoids overexposure'],
        ['Leverage Control', 'Lets you choose lower leverage than the maximum', 'Reduces the size of swings'],
        ['Kill Switch', 'Stops all automated trading in one click', 'Full control, any time'],
        ['Trade Log', 'Records why every trade was opened and how it was managed', 'Lets you review the AI’s decisions instead of guessing'],
      ],
    },

    {
      type: 'table',
      eyebrow: 'Position Sizing',
      title: 'How Position Sizing Works',
      lead: 'Position sizing means deciding how big each trade should be based on how much you are willing to lose. Many traders follow the 1% rule: never risk more than 1% of their balance on a single trade.',
      columns: ['Example', 'Value'],
      rows: [
        ['Account Balance', 'AU$1,000'],
        ['Risk Per Trade (1%)', 'AU$10'],
        ['Distance To Stop Loss', '2%'],
        ['Position Size', 'AU$500'],
      ],
      note: 'The numbers above are a worked example, not a forecast. Lavandbit does this maths for you: set your risk per trade, and the AI sizes every position to match.',
    },

    {
      type: 'prose',
      eyebrow: 'Risk And Reward',
      title: 'Understanding Risk And Reward',
      paragraphs: [
        'Every Lavandbit trade has a planned risk, measured to the stop loss, and a planned reward, measured to the take profit. With a 1:2 risk to reward ratio, you aim to make AU$20 for every AU$10 you risk.',
        'That means you don’t need to win every trade to stay on track. Results are never guaranteed, and costs apply.',
      ],
    },

    {
      type: 'table',
      eyebrow: 'Risk Profiles',
      title: 'Choose A Risk Profile That Fits You',
      lead: 'Not sure where to start? These example settings are a useful guide.',
      columns: ['Setting', 'Conservative', 'Balanced', 'Active'],
      rows: [
        ['Risk Per Trade', '0.5%', '1%', '2%'],
        ['Daily Loss Limit', '2% of balance', '3% of balance', '5% of balance'],
        ['Max Open Trades', '2', '4', '6'],
        ['Leverage', 'Low', 'Medium', 'Higher'],
        ['Mode', 'Signal mode', 'Signal or Automated', 'Automated'],
      ],
      note: 'These are examples to guide you, not recommendations. Set limits you understand before you switch on automation.',
    },

    {
      type: 'prose',
      eyebrow: 'Diversification',
      title: 'Spread Your Risk',
      paragraphs: [
        'Don’t rely on one market. Crypto, forex, gold and shares often react differently to the same news.',
        'Trading a mix, in small sizes, can help smooth out the ups and downs.',
      ],
    },

    {
      type: 'checklist',
      eyebrow: 'Before You Start',
      title: 'Risk Checklist Before You Switch On Automation',
      items: [
        { icon: 'alert', title: 'Stop Loss Is Set On Every Trade.', text: 'Decide your exit before you enter.' },
        { icon: 'shield', title: 'Risk Per Trade Is 1% To 2% Or Less.', text: 'Small enough that one loss changes nothing.' },
        { icon: 'clock', title: 'A Daily Loss Limit Is In Place.', text: 'So a bad day pauses instead of snowballing.' },
        { icon: 'check', title: 'Leverage Is Set To A Level You Understand.', text: 'If you can’t explain it, lower it.' },
        { icon: 'sliders', title: 'You Know Where The Kill Switch Is.', text: 'One click stops all automated trading.' },
        { icon: 'scale', title: 'You Review Your Results At Least Once A Week.', text: 'Adjust your settings as you learn what suits you.' },
      ],
    },
  ],

  faq: {
    title: 'Risk Management FAQs',
    items: [
      {
        q: 'What Are The Most Important Trading Risk Management Tools?',
        a: 'A stop loss, a sensible risk per trade and a daily loss limit. Together, they keep single losses small and stop a bad day from snowballing.',
      },
      {
        q: 'Does A Stop Loss Always Close At My Exact Price?',
        a: 'Not always. In fast markets or price gaps, a trade can close at a worse price. This is called slippage.',
      },
      {
        q: 'Can I Change My Risk Settings Later?',
        a: 'Yes. You can update your limits any time from your dashboard.',
      },
      {
        q: 'What Is The 1% Rule In Trading?',
        a: 'It means never risking more than 1% of your account balance on one trade, so a string of losses doesn’t wipe you out.',
      },
    ],
  },

  cta: {
    title: 'Trade With AI, On Your Terms',
    text: 'Create a free account and set your risk limits before your first trade. Nothing trades until your rules are in place.',
    label: 'Create My Free Account',
    scroll: '#register',
  },

  related: [
    {
      label: 'Automated Trading',
      text: 'See how the engine trades inside your limits.',
      href: '/automated-trading',
    },
    {
      label: 'Risk Disclosure',
      text: 'What trading actually risks, written to be read.',
      href: '/risk-disclosure',
    },
    {
      label: 'How Lavandbit Works',
      text: 'The full picture, from sign up to your first trade.',
      href: '/how-it-works',
    },
  ],
}
