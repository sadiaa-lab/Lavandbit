// =========================================================
// Landing page copy: Review
// =========================================================
// Built from the operator's review brief. This page is published by
// Lavandbit, so it has to be honest about that and about the downsides; a
// review that only lists the good parts is an advert with a review headline.
//
// Left out of the brief, because none of it could be verified:
//   * the star ratings, review counts and "verified user" testimonials
//   * the broker partner row, and the broker's licence number, which the
//     brief left as a bracketed blank
//   * the account manager, in the summary table and the process steps
//   * the demo mode mention
// House rules: no dashes in visible copy, Title Case headings, contractions,
// no invented figures.
// =========================================================

export default {
  route: 'review',

  meta: {
    title: 'Is Lavandbit Legit Or A Scam? An Honest Review',
    description:
      'A straight look at Lavandbit: what it does, what it costs, where it falls short, and the checks worth making before you deposit. Register free.',
    keywords:
      'Lavandbit review, is Lavandbit legit, is Lavandbit a scam, Lavandbit Australia, AI trading platform review',
    ogImageAlt: 'An honest review of the Lavandbit AI trading platform',
  },

  mark: { family: 'blocks', accent: 'lime' },

  hero: {
    eyebrow: 'Review',
    title: 'Lavandbit Review: An Honest Look At The Platform',
    lead: 'You are reading a review published by Lavandbit itself, so treat it the way you would treat any company writing about its own product. It sets out what the platform does, what it costs, where it falls short, and how to check that you are dealing with us and not an impersonator.',
    points: ['Published by Lavandbit', 'Downsides included', 'No ratings, no testimonials'],
    cta: { label: 'Create My Free Account', scroll: '#register' },
  },

  sections: [
    {
      type: 'table',
      eyebrow: 'The Short Version',
      title: 'Lavandbit At A Glance',
      lead: 'The facts, without the sales page around them.',
      columns: ['Detail', 'Answer'],
      rows: [
        ['What It Is', 'A browser based AI trading platform'],
        ['Who It Is For', 'Australian residents, 18 and over'],
        ['Minimum Deposit', 'AU$250'],
        ['Markets', 'Crypto, forex, stocks, commodities and indices'],
        ['Trading Modes', 'Automated mode and Signal mode'],
        ['App Needed', 'No. It runs in any web browser'],
        ['Registration Fee', 'Free'],
        ['Support', 'The contact form on this site, answered by a person'],
      ],
      note: 'No rating, no review score and no user count appears on this page. We have no verified figures to put in them, and inventing them would defeat the point of a review.',
    },

    {
      type: 'prose',
      eyebrow: 'The Basics',
      title: 'What Is Lavandbit?',
      paragraphs: [
        'Lavandbit is a technology platform that watches market data and turns what it finds into trade ideas. You can approve those ideas yourself, or let the engine place them inside limits you set.',
        'It is built for people who want market exposure without spending every evening reading charts. It is not a fund, it does not manage your money for you, and it does not promise an outcome.',
      ],
    },

    {
      type: 'steps',
      eyebrow: 'The Process',
      title: 'How It Works, In Five Steps',
      steps: [
        {
          n: '01',
          title: 'Register For Free',
          text: 'Fill in a short form with your name, email and phone number. It takes about two minutes.',
        },
        {
          n: '02',
          title: 'Verify Your Identity',
          text: 'Accounts are verified before they can trade. You will be asked for photo identification and proof of address.',
        },
        {
          n: '03',
          title: 'Fund Your Account',
          text: 'Deposit a minimum of AU$250. Registration itself costs nothing, and nothing trades before you are funded.',
        },
        {
          n: '04',
          title: 'Set Your Limits',
          text: 'Choose Automated or Signal mode, then set your stop loss, take profit and daily limit.',
        },
        {
          n: '05',
          title: 'Track And Adjust',
          text: 'Every trade stays visible on your dashboard. Change your settings, pause the engine or request a withdrawal from the same screen.',
        },
      ],
    },

    {
      type: 'cards',
      eyebrow: 'What Stands Out',
      tint: true,
      title: 'The Parts Worth Knowing About',
      lead: 'Four things this platform does well, judged against the alternatives rather than against a sales brochure.',
      items: [
        {
          icon: 'clock',
          title: 'It Does Not Sleep',
          text: 'Crypto trades through the night and forex runs around the clock on weekdays. The engine keeps reading the market while you are asleep or at work.',
        },
        {
          icon: 'scale',
          title: 'Rules Before Impulse',
          text: 'The engine works inside limits you set in a calm moment. That is the part of trading most people find hardest to do by hand.',
        },
        {
          icon: 'devices',
          title: 'No App To Keep Updated',
          text: 'It runs in a browser on a desktop, laptop, tablet or phone. Nothing to install, nothing to update.',
        },
        {
          icon: 'chat',
          title: 'A Person Answers',
          text: 'Messages from the contact page reach a person rather than an autoresponder.',
        },
      ],
    },

    {
      type: 'checklist',
      icon: 'alert',
      tone: 'warning',
      eyebrow: 'The Downsides',
      title: 'Where Lavandbit Falls Short',
      lead: 'A review without this section is not a review. These are the honest limitations, and they matter as much as the features above.',
      items: [
        {
          icon: 'alert',
          title: 'There Is No Demo Account.',
          text: 'You cannot practise with virtual money here. The smallest honest way to test the platform is to start with the minimum deposit and see how the first weeks feel.',
        },
        {
          icon: 'clock',
          title: 'Support Is Not A Phone Line.',
          text: 'Help arrives through the contact form. There is no support number to call at midnight.',
        },
        {
          icon: 'globe',
          title: 'Australian Residents Only.',
          text: 'The platform is built around the Australian market and is not offered to residents elsewhere.',
        },
        {
          icon: 'scale',
          title: 'No Guarantees, Ever.',
          text: 'Automation makes the process faster and more disciplined. It does not make it safe. You can lose money on this platform exactly as you can anywhere else.',
        },
      ],
    },

    {
      type: 'feature',
      eyebrow: 'Fraud Watch',
      title: 'How To Tell Us From A Fake',
      lead: 'Investment scams borrow the names of real platforms. Four habits that keep you safe.',
      paragraphs: [
        'Only use this website, and bookmark it rather than following links from messages or adverts. A convincing copy of a real site is one of the oldest tricks there is.',
        'We will never ask for your password, your bank PIN or remote access to your computer. We will never ask you to pay in gift cards or send crypto to a personal wallet, and we will never promise a guaranteed return. Anyone who does any of those things is not us.',
      ],
      image: {
        src: '/images/lavandbit/screen-analysis.webp',
        width: 1600,
        height: 760,
        alt: 'A tablet on a desk showing an open price chart',
      },
    },
  ],

  faq: {
    title: 'Review: Common Questions',
    items: [
      {
        q: 'Is Lavandbit A Scam?',
        a: 'Lavandbit is a technology platform. It does not promise fixed returns, and it says plainly on this site that trading carries risk. The fair question is not whether a platform is a scam in the abstract, but whether it behaves honestly when you test it. Start with the smallest amount it accepts, request a withdrawal, and judge what happens.',
      },
      {
        q: 'Why Does This Review Not Have A Star Rating?',
        a: 'Because the company selling the product would be the one awarding it. There is no independent score behind a rating like that, so there is not one here.',
      },
      {
        q: 'How Much Do I Need To Start?',
        a: 'The minimum deposit is AU$250. Registration is free.',
      },
      {
        q: 'Can I Withdraw My Money?',
        a: 'Yes. You request a withdrawal from your dashboard at any time. How quickly one is processed depends on the account you hold and its terms, so read those before you deposit rather than after.',
      },
      {
        q: 'Can I Use Lavandbit Outside Australia?',
        a: 'No. Lavandbit is built for Australian users.',
      },
      {
        q: 'Does Lavandbit Guarantee Profits?',
        a: 'No, and no honest platform does. AI improves the speed and the consistency of the analysis. It cannot remove the risk of loss.',
      },
    ],
  },

  cta: {
    title: 'Decided You Want A Look?',
    text: 'Registration is free and takes about two minutes. Nothing trades until you have set your own rules, and you can stop at any point.',
    label: 'Create My Free Account',
    scroll: '#register',
  },

  related: [
    {
      label: 'How Lavandbit Works',
      text: 'The whole process, from sign up to your first trade.',
      href: '/how-it-works',
    },
    {
      label: 'Why Invest With Lavandbit?',
      text: 'What AI assisted trading changes, and what it does not.',
      href: '/why-invest',
    },
    {
      label: 'Risk Disclosure',
      text: 'The downside, written so it can be understood.',
      href: '/risk-disclosure',
    },
  ],
}
