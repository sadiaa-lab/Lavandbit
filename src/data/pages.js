// =========================================================
// Copy for every page other than the homepage.
// =========================================================
// Same house rules as home.js: no dashes in visible text, no invented
// figures, no placeholders left in the markup, Title Case headings, plain
// English, and "you" far more often than "we".
//
// The legal pages describe how this website actually behaves. If the site
// changes - a tag is added, an endpoint moves, a third party is introduced -
// these pages have to change in the same commit, or they stop being true.
// =========================================================

// ---------------------------------------------------------
// About Us
// ---------------------------------------------------------
export const ABOUT = {
  hero: {
    eyebrow: 'About Us',
    title: 'About Lavandbit',
    lead: 'We built Lavandbit because most trading tools quietly assume you have hours to spare. Most people don’t.',
  },
  story: {
    title: 'Why We Built It',
    paragraphs: [
      'Trading has always rewarded attention. The people who do well are usually the ones who can sit with the charts, read the news as it lands and act without hesitating.',
      'That is a hard thing to do when you have a job, a family, or both. So most people end up trading in the gaps, grabbing a look at the market on the train and hoping for the best.',
      'Lavandbit exists to close that gap. The engine does the watching. You do the deciding.',
    ],
  },
  beliefs: {
    title: 'Four Things We Believe',
    items: [
      {
        title: 'Automation Should Be Explainable',
        text: 'If you can’t say why a trade was taken, you can’t judge whether it was a good decision. Every action in your account comes with its reason attached.',
      },
      {
        title: 'Risk Comes First, Not Last',
        text: 'Your limits get set before anything trades, and they’re yours to change. We’d rather slow a sign up down than let somebody deposit money they can’t afford to lose.',
      },
      {
        title: 'Plain Words Beat Clever Ones',
        text: 'You won’t find invented statistics or jargon on this site. Where we can’t verify something, we leave it out rather than dress it up.',
      },
      {
        title: 'You Stay In Charge',
        text: 'Automation is a tool, not a contract. You can take the wheel back at any moment and nothing about the platform fights you for it.',
      },
    ],
  },
  audience: {
    title: 'Who Lavandbit Is For',
    lead: 'It tends to suit people in three situations.',
    items: [
      {
        title: 'You Are New To This',
        text: 'You want to be in the market without learning every indicator first. You can lean on the engine and pick things up as you go.',
      },
      {
        title: 'You Have A Day Job',
        text: 'You can read a chart, but you can’t sit in front of one at 3am. The engine covers the sessions you can’t.',
      },
      {
        title: 'You Already Trade',
        text: 'You have your own approach and want a platform that will execute it consistently instead of letting your own nerves get involved.',
      },
    ],
  },
  honesty: {
    title: 'What We Won’t Tell You',
    paragraphs: [
      'We won’t tell you that automation removes risk. It doesn’t. It removes some of the hesitation and some of the missed sessions, and that is all.',
      'We won’t publish a made up success rate. If a number can’t be checked, it doesn’t belong on this site.',
      'And we won’t pretend to be your financial adviser. We build the platform. What you do with it, and how much risk you take, stays your call.',
    ],
  },
  cta: {
    title: 'Have A Look Around',
    text: 'Read how the engine makes a decision, see which markets you can trade, and open an account when you are ready.',
    primary: { label: 'Create Your Free Account', scroll: '#register', href: '/' },
    secondary: { label: 'Read The FAQ', href: '/faq' },
  },
}

// ---------------------------------------------------------
// Contact Us
// ---------------------------------------------------------
export const CONTACT = {
  hero: {
    eyebrow: 'Contact Us',
    title: 'Contact Lavandbit',
    lead: 'Questions about your account, the platform, or how any of it works? Send us your details and we will come back to you.',
  },
  form: {
    title: 'Send Us Your Details',
    text: 'Use the same short form as the homepage. Tell us what you need in the notes and we will answer the right question the first time.',
  },
  expects: {
    title: 'What To Expect',
    items: [
      {
        title: 'A Real Reply',
        text: 'A person reads what you send. If your question needs an answer we can’t give, we’ll say so rather than guess.',
      },
      {
        title: 'A Straight Answer',
        text: 'If the answer is no, you’ll get a no. We’d rather be clear than keep you guessing.',
      },
      {
        title: 'No Pressure',
        text: 'Asking a question doesn’t commit you to anything. You can walk away at the end of it with nothing but the answer.',
      },
    ],
  },
  before: {
    title: 'Worth Checking First',
    text: 'A lot of what people ask is already written down. These pages answer the most common questions.',
    links: [
      { label: 'Read the FAQ', href: '/faq' },
      { label: 'How Lavandbit works', href: '/', scroll: '#how-it-works' },
      { label: 'The honest risk disclosure', href: '/risk-disclosure' },
    ],
  },
}

// ---------------------------------------------------------
// FAQ - the accordion, and the source of the FAQPage structured data
// ---------------------------------------------------------
export const FAQ = {
  hero: {
    eyebrow: 'FAQ',
    title: 'Frequently Asked Questions',
    lead: 'The questions we get most, answered without the sales voice.',
  },
  groups: [
    {
      title: 'Getting Started',
      items: [
        {
          q: 'What Is Lavandbit?',
          a: 'Lavandbit is a trading platform with an AI engine inside it. You set rules for how you want to trade. The engine reads the market and acts when your rules are met.',
        },
        {
          q: 'Do I Need Trading Experience To Use It?',
          a: 'No. If you can describe how you want to trade in plain language, you can set the engine up. If you already trade, you can keep placing trades by hand and use the same tools.',
        },
        {
          q: 'How Do I Open An Account?',
          a: 'Fill in the form on the homepage or the contact page with your first name, last name, email and phone number. We check your details and set the account up.',
        },
        {
          q: 'How Long Does Sign Up Take?',
          a: 'The form itself asks for four details and a tick of consent. What happens after that depends on the checks your account needs.',
        },
        {
          q: 'What Do You Need From Me At Sign Up?',
          a: 'Your name, your email and your phone number. That is the whole list. We don’t ask for card details or a password on this site.',
        },
        {
          q: 'Is Lavandbit Available In Australia?',
          a: 'Yes. Lavandbit is built for Australian users, and the phone field starts on the Australian country code for that reason.',
        },
      ],
    },
    {
      title: 'How The Platform Works',
      items: [
        {
          q: 'How Does The AI Decide When To Trade?',
          a: 'It reads price, volume, volatility and the wider news flow. It compares what it sees against the rules you set. When a setup matches, it can place the trade. When nothing matches, it does nothing.',
        },
        {
          q: 'Can I Turn The Automation Off?',
          a: 'Yes, whenever you want, from your dashboard. You can take over and trade manually, or stop trading entirely. Nothing trades without rules behind it.',
        },
        {
          q: 'Can I Change My Rules Later?',
          a: 'Yes. Your limits and your market choices are yours to edit at any time. The engine picks up the new rules as soon as you save them.',
        },
        {
          q: 'Which Markets Can I Trade?',
          a: 'Crypto, forex, shares, commodities and indices. The exact list available to you depends on your account and where you live, and you will see it inside your dashboard.',
        },
        {
          q: 'Does It Work On My Phone?',
          a: 'Yes. The dashboard runs in a browser, so it works on a phone, a tablet or a laptop. There is nothing to install.',
        },
        {
          q: 'Is There An App To Download?',
          a: 'No, and there doesn’t need to be. Everything runs in your web browser, so the same account works on every device you own without an install.',
        },
        {
          q: 'Can I Switch Between Automated And Manual Trading?',
          a: 'Yes, and as often as you like. Automated mode places trades from your rules. Signal mode suggests a trade and waits for you to approve it. The switch takes effect straight away.',
        },
      ],
    },
    {
      title: 'Money And Risk',
      items: [
        {
          q: 'How Much Do I Need To Start?',
          a: 'The minimum deposit is AU$250. Nothing is charged at sign up, and you’ll see the figure clearly before you put anything in.',
        },
        {
          q: 'What Does It Cost?',
          a: 'The fees that apply to you are set out in plain English before you commit, not buried in a schedule afterwards. If something isn’t clear, ask us and we’ll spell it out.',
        },
        {
          q: 'Can I Lose Money?',
          a: 'Yes, and you should assume you might. Trading with leverage means losses can arrive faster than you expect. Never trade with money you need for something else.',
        },
        {
          q: 'Does AI Trading Guarantee A Profit?',
          a: 'No. Nothing does. AI improves speed and analysis, and that is the whole of what it does. The engine follows your rules faithfully, but it can’t promise those rules will win.',
        },
        {
          q: 'Can I Withdraw My Money?',
          a: 'You can request a withdrawal from your dashboard. How quickly one is processed depends on the account you hold and its terms, so it is worth reading those before you deposit rather than after.',
        },
        {
          q: 'Do You Give Financial Advice?',
          a: 'No. Lavandbit is a technology platform. We don’t give financial advice, and we don’t manage your money for you. Decisions about what to trade stay with you.',
        },
      ],
    },
    {
      title: 'Your Information',
      items: [
        {
          q: 'What Happens To The Details I Submit?',
          a: 'They travel over an encrypted connection to our registration service, which passes them on so your account can be set up. We don’t sell them, and we don’t use them for anything else.',
        },
        {
          q: 'Do You Use Cookies Or Tracking On This Site?',
          a: 'We use Google Analytics to count visits and see which pages are read. There are no advertising pixels and no social media trackers. Your country is guessed from your own browser settings to pre fill the phone field, and nothing about that leaves your device.',
        },
        {
          q: 'How Do I Ask You To Delete My Details?',
          a: 'Send us a message through the contact form and say what you want removed. We’ll confirm what we have done with it.',
        },
      ],
    },
  ],
  cta: {
    title: 'Still Not Sure?',
    text: 'Send us the question you actually have. A person reads it, and we would rather give you a straight answer than a brochure.',
    primary: { label: 'Contact Us', href: '/contact' },
  },
}

// ---------------------------------------------------------
// Terms & Conditions
// ---------------------------------------------------------
// Note the register here. The marketing pages use contractions because the
// voice is a person talking to a person. These three documents deliberately
// do not. A clause that says "we don't" is a clause somebody will argue about
// later, and the plain formal form is the right one for text carrying legal
// weight. It is still plain English - no "hereinafter", no "notwithstanding" -
// just uncontracted.
export const TERMS = {
  hero: {
    eyebrow: 'Legal',
    title: 'Terms & Conditions',
    lead: 'The rules that cover your use of this website and the Lavandbit platform.',
  },
  updated: 'Last updated 8 October 2026',
  sections: [
    {
      title: '1. Agreeing To These Terms',
      body: [
        'By using this website or opening a Lavandbit account, you agree to these terms. If you do not agree with any part of them, please do not use the site.',
        'We may update these terms from time to time. The version published here is the version that applies, and the date at the top of this page tells you when it last changed.',
      ],
    },
    {
      title: '2. Who Can Use Lavandbit',
      body: [
        'You must be at least 18 years old to open an account and to trade. By registering, you confirm that you are 18 or over.',
        'You must also be legally allowed to trade the markets you choose from the place you are in. It is your responsibility to check that, not ours.',
      ],
    },
    {
      title: '3. What Lavandbit Is',
      body: [
        'Lavandbit is a technology platform. We provide software that reads market data and can place trades according to rules you set.',
        'We are not a financial adviser, we do not provide financial product advice, and we do not manage money on your behalf. Nothing on this website is a recommendation to buy or sell anything.',
      ],
    },
    {
      title: '4. Your Account',
      body: [
        'You are responsible for the details you give us. They need to be accurate and they need to be yours. Opening an account in someone else’s name is a breach of these terms.',
        'Keep your login details to yourself. Anything that happens through your account is treated as happening with your authority. If you think someone else has your details, tell us straight away.',
      ],
    },
    {
      title: '5. Automation And Your Instructions',
      body: [
        'When you switch automation on, you are instructing the platform to place trades on your behalf when the rules you set are met. Those trades are your trades, and the results are yours.',
        'You can pause or switch off automation at any time. We do not guarantee that any rule, strategy or setting will produce a particular outcome.',
      ],
    },
    {
      title: '6. Risk',
      body: [
        'Trading carries a high level of risk. You can lose some or all of the money in your account, and losses can happen quickly.',
        'Our full risk disclosure sets out what that means in more detail. Read it before you trade, and do not trade with money you cannot afford to lose.',
      ],
    },
    {
      title: '7. Fees',
      body: [
        'The fees that apply to your account are shown to you before you commit to anything. We do not add charges you have not been told about.',
        'Third parties involved in holding or executing your trades may charge their own fees. Those are not ours, and they are set out in the terms you accept with them.',
      ],
    },
    {
      title: '8. Availability',
      body: [
        'We aim to keep the platform running at all times, but we cannot promise it will be free of interruptions. Maintenance, faults and things outside our control can take it offline.',
        'We are not responsible for losses caused by an interruption, a delay or a market that moves while the platform is unavailable.',
      ],
    },
    {
      title: '9. Acceptable Use',
      body: [
        'Do not use this website or the platform to break the law, to interfere with how it works, or to gain access to accounts that are not yours.',
        'We may suspend or close an account where we reasonably believe these terms have been broken.',
      ],
    },
    {
      title: '10. Intellectual Property',
      body: [
        'The Lavandbit name, this website, and everything on it belong to us or are used with permission. You may not copy or redistribute them without our written consent.',
      ],
    },
    {
      title: '11. Limits On Our Responsibility',
      body: [
        'To the extent the law allows, we are not liable for trading losses, lost profits, or indirect losses arising from your use of the platform.',
        'Nothing in these terms excludes any right you have under the Australian Consumer Law that cannot be excluded.',
      ],
    },
    {
      title: '12. Contact',
      body: [
        'If you have a question about these terms, send it through the contact form and we will answer it.',
      ],
    },
  ],
}

// ---------------------------------------------------------
// Privacy Policy
// ---------------------------------------------------------
// This page describes what this site really does. It is written to match:
//   * one JSON POST to the registration relay on sign up, which adds the
//     visitor's IP server side,
//   * Google Analytics (GA4, G-LL1NF2FH3H) supplied by the operator on
//     2026-10-09. It is the ONLY third party script on the site: no
//     advertising pixels, no social trackers, no IP geolocation service,
//   * the phone country hint coming from the browser's own timezone.
// If any of that changes, this page changes with it.
// ---------------------------------------------------------
export const PRIVACY = {
  hero: {
    eyebrow: 'Legal',
    title: 'Privacy Policy',
    lead: 'What we collect, why we collect it, and what we do not do with it.',
  },
  updated: 'Last updated 9 October 2026',
  sections: [
    {
      title: '1. The Short Version',
      body: [
        'We collect the details you type into the registration form, and the standard technical information any website receives when you visit it. We use them to set up your account and to contact you about it.',
        'We do not sell your information. We do not run advertising pixels. The only analytics on this site is Google Analytics, and it is described in section 3.',
      ],
    },
    {
      title: '2. What You Give Us',
      body: [
        'When you fill in the registration or contact form, we receive your first name, last name, email address and phone number, along with your consent to be contacted.',
        'There is nothing else. We do not ask for card details, bank details or a password on this website.',
      ],
    },
    {
      title: '3. What Is Collected Automatically',
      body: [
        'When you submit the form, our registration service receives the request along with the IP address it came from. That IP address is added by the service itself, not read or sent by your browser.',
        'The service records it for security and to prevent the same form being submitted over and over. We do not use it to build a profile of you.',
        'This site also uses Google Analytics, which is run by Google. It records which pages you visit, how long you spend on them, roughly where in the world you are, and the kind of device and browser you used. Google receives your IP address as part of that, and handles it under Google’s own privacy policy.',
        'We use those figures to see which pages are worth keeping and which need rewriting. We do not use them to identify anyone, and the advertising features and data sharing options in Google Analytics are switched off.',
      ],
    },
    {
      title: '4. What This Site Does Not Do',
      body: [
        'This site does not load advertising pixels, and it does not load social media trackers.',
        'This site does not use an IP geolocation service. The country shown next to the phone field is guessed from your browser’s own timezone setting, inside your browser, and that guess is never sent anywhere.',
        'This site does not set advertising cookies. The only cookies are the ones Google Analytics sets, and they are used to tell a returning visit from a new one.',
      ],
    },
    {
      title: '5. Why We Use Your Details',
      body: [
        'To set up and administer your account, and to verify that your details are correct.',
        'To contact you about your account and what happens next.',
        'To meet our legal and regulatory obligations where they apply.',
        'To keep the platform secure and to detect misuse of the registration form.',
        'To understand which pages are read and which are not, using the analytics described above.',
      ],
    },
    {
      title: '6. Who We Share It With',
      body: [
        'Your registration details are passed to the service that administers accounts so that your account can be created. That service handles the information on our behalf.',
        'We may also disclose information where we are required to by law, or where it is necessary to protect our rights or the safety of others.',
        'We do not sell your personal information to anyone.',
      ],
    },
    {
      title: '7. How Long We Keep It',
      body: [
        'We keep your details for as long as your account is open, and afterwards for as long as we are required to for legal, accounting and regulatory reasons.',
        'When that period ends, the information is deleted or made anonymous.',
      ],
    },
    {
      title: '8. Keeping It Secure',
      body: [
        'Your details travel over an encrypted connection, and access to them is limited to the people who need it to run your account.',
        'No system is perfectly secure. If something goes wrong and your information is affected, we will tell you in line with our obligations.',
      ],
    },
    {
      title: '9. Your Choices',
      body: [
        'You can ask to see the information we hold about you, ask for it to be corrected, or ask for it to be deleted. Send the request through the contact form.',
        'You can also ask us to stop contacting you. If you do, we will still get in touch where we have to for legal or account reasons.',
      ],
    },
    {
      title: '10. Contact',
      body: [
        'If you have a question about this policy or about your information, send it through the contact form and we will answer it.',
      ],
    },
  ],
}

// ---------------------------------------------------------
// Risk Disclosure
// ---------------------------------------------------------
export const RISK_DISCLOSURE = {
  hero: {
    eyebrow: 'Legal',
    title: 'Risk Disclosure',
    lead: 'What trading actually risks, written so that it can be understood rather than skipped.',
  },
  warnings: [
    {
      title: 'You Can Lose More Than You Expect',
      text: 'Trading with leverage means a small move in the market can produce a large move in your account, in either direction. Losses can arrive faster than you can react to them.',
    },
    {
      title: 'Automation Does Not Remove Risk',
      text: 'An automated system follows the rules it is given. It cannot tell whether those rules are wise, and it cannot protect you from a market that behaves in a way nobody expected.',
    },
    {
      title: 'Past Performance Means Nothing',
      text: 'How a market behaved last month tells you nothing about what it will do next. Any figure describing past results is history, not a forecast.',
    },
    {
      title: 'Markets Can Gap And Halt',
      text: 'Prices can jump between the level you expected and the level you get. Trading can be suspended. In fast markets, the order you placed may not be the order you receive.',
    },
    {
      title: 'You May Be Asked To Top Up',
      text: 'If the market moves against a leveraged position, you can be asked to add money to keep it open. If you cannot or will not, the position can be closed at a loss you did not choose. That request arrives when the market is already moving against you, which is why the limits people set in calm moments matter most.',
    },
    {
      title: 'Not Suitable For Everyone',
      text: 'Trading is not a suitable activity for everyone. If you are unsure whether it suits your situation, speak to someone qualified to advise you on it.',
    },
  ],
  sections: [
    {
      title: 'Before You Start',
      body: [
        'Only trade with money you can afford to lose. Never fund an account with borrowed money, with your rent, or with money you need for anything else in your life.',
        'Think about what losing that money would actually mean for you, and be honest with yourself about the answer.',
        'Start with the smallest amount you would be comfortable losing completely, and only add more once you have seen what a losing run feels like. The first deposit is not a test of the platform. It is a test of how you handle a red number.',
      ],
    },
    {
      title: 'Costs Apply Whether You Win Or Lose',
      body: [
        'Every trade carries a cost, whether the market moves your way or not. Those costs are small one at a time and they add up over a month of trading, and they are charged on losing trades exactly as they are on winning ones.',
        'Before you deposit, read the terms of the account you are opening and make sure you understand what each trade costs you. If anything there is unclear, ask before you fund the account rather than after.',
      ],
    },
    {
      title: 'What Lavandbit Does And Does Not Do',
      body: [
        'Lavandbit provides a technology platform. The engine reads market data and places trades according to rules you set.',
        'We do not provide financial advice. We do not tell you what to trade, how much to risk, or which markets suit you. We do not manage your money for you. Every trading decision on your account is yours.',
      ],
    },
    {
      title: 'If You Are Unsure',
      body: [
        'If anything on this page is unclear, or if you are not certain that trading suits your circumstances, take independent advice before you open an account.',
        'Doing nothing is a legitimate choice, and it is always available to you.',
      ],
    },
  ],
}

// ---------------------------------------------------------
// Thank You - the post registration page
// ---------------------------------------------------------
// Noindex and no canonical, so it is not a landing page and has nothing to
// sell. It answers the one question the visitor now has: what happens next,
// and what to do if nothing arrives.
export const THANK_YOU = {
  eyebrow: 'Registration Received',
  title: 'You Are In. Here Is What Happens Next.',
  lead: 'Thanks for signing up to Lavandbit. Your details have reached us and your account is being set up.',
  steps: [
    {
      n: '01',
      title: 'We Check Your Details',
      text: 'Someone checks that everything came through correctly. If anything is missing, we will ask you for it rather than leave you waiting.',
    },
    {
      n: '02',
      title: 'You Get Your Dashboard',
      text: 'Once the account is ready, you get access to your dashboard and the markets you chose. Nothing trades until you set your rules.',
    },
    {
      n: '03',
      title: 'You Set Your Rules',
      text: 'Take your time here. Decide your risk limits before you decide anything else, and change them whenever you want.',
    },
  ],
  note: 'Nothing has been charged, and we will never ask for card details by email or over the phone. If a message asks you for either, it is not from us.',
  cta: { label: 'Back To The Homepage', href: '/', scroll: '#top' },
  faqCta: { label: 'Read The FAQ', href: '/faq' },
}

// ---------------------------------------------------------
// 404
// ---------------------------------------------------------
// Ships as dist/404.html and is served with a real 404 status by the rules in
// vercel.json, never as a fallback that returns the homepage at HTTP 200. A
// soft 404 tells a crawler that every broken URL is a real page.
export const NOT_FOUND = {
  eyebrow: 'Error 404',
  title: 'That Page Is Not Here',
  lead: 'The link you followed doesn’t lead anywhere on this site. It may have been moved, or it may never have existed.',
  cta: { label: 'Back To The Homepage', href: '/' },
  links: [
    { label: 'About Us', href: '/about' },
    { label: 'Read The FAQ', href: '/faq' },
    { label: 'Contact Us', href: '/contact' },
  ],
}
