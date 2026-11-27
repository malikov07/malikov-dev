/**
 * English copy — the reference dictionary.
 *
 * `ru.ts` and `uz.ts` are typed against this shape, so adding a key here makes
 * TypeScript demand a translation in both of the others. Keep it that way.
 *
 * Project write-ups (the portfolio) live in `src/lib/projects.ts`, not here:
 * they are content, with their own three languages side by side.
 */
export const en = {
  meta: {
    title: "IT-Network — Websites & Telegram bots, built properly",
    description:
      "Custom websites, Telegram bots and automation. Describe your idea to the assistant, get a fixed price within a day, and pay once you've seen the finished project working.",
    ogDescription:
      "Describe your idea, get a fixed price within a day, pay once you've seen it working.",
  },

  nav: {
    services: "Services",
    projects: "Projects",
    styles: "Styles",
    process: "How it works",
    faq: "FAQ",
    request: "Request a project",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    home: "IT-Network — home",
  },

  hero: {
    eyebrow: "Taking new projects",
    titleLine1: "Websites and Telegram bots,",
    titleBuilt: "built",
    titleProperly: "properly.",
    lead: "Describe what you need in your own words — no technical knowledge required. Within a day you'll have a clear plan and a fixed price.",
    ctaPrimary: "Request a project",
    ctaSecondary: "See projects",
    promiseA: "Pay after delivery",
    promiseB: "Reply within a day",
    promiseC: "Price agreed up front",
    scrollDown: "Scroll down",
  },

  /** The pinned hero's three scenes, shown while the 3D UI comes apart and back together. */
  dive: {
    hint: "Scroll to see how it works",
    scenes: [
      { label: "01 — The idea", text: "You describe it." },
      { label: "02 — The build", text: "I build it." },
      { label: "03 — The result", text: "You see it working. Then you pay." },
    ],
  },

  /** The statement that is read word by word as it scrolls into view. */
  manifesto: {
    eyebrow: "Why it's easy",
    text: "You don't need to speak developer to get something built. Explain your idea the way you'd tell a friend, and I'll turn it into a plan, a fixed price and a product people actually use.",
  },

  /** Words on the moving band under the hero. Short: each is set very large. */
  ticker: [
    "Websites",
    "Telegram bots",
    "Online stores",
    "Mini Apps",
    "Booking",
    "Admin panels",
    "Automation",
    "Integrations",
  ],

  services: {
    eyebrow: "Services",
    title: "Three kinds of work,",
    accent: "one standard.",
    lead: "Whichever you need, the process is the same: you describe it, I plan it, you approve it, and the work starts.",
    start: "Start a request",
    website: {
      title: "Websites",
      body: "Fast sites that work properly on a phone and bring you customers.",
      points: [
        "Landing pages & portfolios",
        "Online stores with payments",
        "Booking and enquiry forms",
        "An admin area you run yourself",
      ],
    },
    bot: {
      title: "Telegram bots",
      body: "Your business inside Telegram — taking orders and answering customers while you rest.",
      points: [
        "Shop & ordering bots",
        "Booking and reminders",
        "Payments inside the chat",
        "Mini Apps with a full interface",
      ],
    },
    other: {
      title: "Everything else",
      body: "Automating repetitive work, connecting services together, or finishing a project that stalled.",
      points: [
        "Automation scripts",
        "Connecting services (APIs)",
        "Collecting & sorting data",
        "Fixing or finishing existing work",
      ],
    },
  },

  /** The homepage gallery of real projects; the full list is /projects. */
  work: {
    eyebrow: "Projects",
    title: "Real projects,",
    accent: "already in use.",
    lead: "Not mock-ups — sites and bots built for real clients and real users. Open any of them to see what it does.",
    open: "View project",
    allTitle: "See every project",
    allBody: "{count} projects — websites, Telegram bots and more, each with screenshots and details.",
    all: "All projects",
  },

  /** The /projects page and each project's own page. */
  projects: {
    metaTitle: "Projects",
    metaDescription:
      "Websites, Telegram bots and other projects built by IT-Network — with screenshots and details of what each one does.",
    eyebrow: "Portfolio",
    title: "Projects I've",
    accent: "built.",
    lead: "Websites, Telegram bots and more — each one made for real users. Open a project to see what it does and which part of it was my work.",
    filterAll: "All",
    filters: {
      website: "Websites",
      telegram_bot: "Telegram bots",
      other: "Other",
    },
    open: "View",
    about: "About the project",
    features: "What it does",
    role: "My part",
    stack: "Built with",
    year: "Year",
    type: "Type",
    links: "Links",
    screens: "Screens",
    similar: "Order something similar",
    back: "All projects",
    next: "Next project",
    ctaTitle: "Need something like this?",
    ctaBody: "Describe your idea — within a day you'll have a reply with a price and a timeline.",
    cta: "Request a project",
  },

  styles: {
    eyebrow: "Ten styles",
    title: "Pick the look.",
    accent: "No design vocabulary required.",
    lead: "During the chat you'll see these as live previews and just point at the one you like. Not sure? Say so, and I'll choose what suits your business.",
    note: "Drag to spin · Click any style to start a request with it",
    noteTouch: "Swipe to browse · Tap any style to start a request with it",
    requestAria: "Request a project in the {label} style",
  },

  process: {
    eyebrow: "How it works",
    title: "Four steps,",
    accent: "and you pay last.",
    lead: "You see the finished project before you pay for it, so the risk of it going wrong sits with me, not with you.",
    steps: [
      {
        title: "Tell me what you want",
        body: "Open the chat and describe your idea however you like. The assistant asks a few simple questions, shows you design options and writes the brief for you.",
        meta: "About 2 minutes",
      },
      {
        title: "I reply with a price",
        body: "I read the brief properly and come back with a fixed price and a realistic timeline. If it isn't something I can do well, I'll tell you so.",
        meta: "Usually within a day",
      },
      {
        title: "I build it",
        body: "You see progress as it comes together and can ask for changes along the way — not only at the end, when they're expensive.",
        meta: "Timeline agreed up front",
      },
      {
        title: "You check it, then you pay",
        body: "You try the finished project properly. Payment happens only once you're happy with what's in front of you.",
        meta: "No risk for you",
      },
    ],
  },

  faq: {
    eyebrow: "Questions",
    title: "Questions people",
    accent: "actually ask.",
    items: [
      {
        q: "Do I really only pay at the end?",
        a: "Yes. You see the finished project working before any money changes hands. Larger projects are split into stages, and each stage works the same way.",
      },
      {
        q: "What if I don't like the result?",
        a: "Then it isn't finished. Changes during the build are part of the price. If it's genuinely not what we agreed and I can't put it right, you don't pay.",
      },
      {
        q: "How much does a project cost?",
        a: "It depends on what it does — a simple landing page and a full online store are very different jobs. Send a request and you'll get a fixed price before anything starts, and it doesn't change afterwards.",
      },
      {
        q: "I don't know anything technical. Is that a problem?",
        a: "Not at all — the assistant is built for exactly that. Say what you want in plain words. It never asks technical questions, and it shows you pictures instead of design jargon.",
      },
      {
        q: "Who owns the finished project?",
        a: "You do. The code, the design and the accounts are handed over to you at the end. You're never tied to me to keep it running.",
      },
      {
        q: "Can you fix or finish something that already exists?",
        a: 'Often, yes. Pick "Something else" when you start a request and describe what you have and what isn\'t working. If it\'s beyond saving, I\'ll say so honestly.',
      },
      {
        q: "Why are mobile apps closed for now?",
        a: "Because I'd rather do three things well than four things half-way. Mobile apps open once I can hold them to the same standard.",
      },
    ],
  },

  cta: {
    eyebrow: "Ready when you are",
    titleA: "Describe your idea.",
    titleB: "See it before you pay.",
    lead: "Two minutes of questions, no obligation, and a reply from me within a day.",
    button: "Request a project",
  },

  footer: {
    blurb: "Websites, Telegram bots and automation — built carefully and delivered on time.",
    explore: "Explore",
    rights: "All rights reserved.",
    admin: "Admin",
  },

  kinds: {
    heading: "What should we build?",
    lead: "Pick a type and I'll ask a few simple questions — no technical knowledge needed. It takes about two minutes.",
    footnote: "Sending a request is free and doesn't commit you to anything.",
    soon: "Soon",
    website: {
      label: "Website",
      tagline: "Landing pages, stores, dashboards",
      blurb:
        "A site people open in a browser — from a one-page launch site to a full store with payments and an admin area.",
      examples: ["Landing page", "Online store", "Portfolio"],
      starters: [
        "A menu and table booking site for my restaurant",
        "A product catalogue for my shop",
        "A portfolio site about my work",
      ],
    },
    telegram_bot: {
      label: "Telegram bot",
      tagline: "Shops, booking, automation",
      blurb:
        "A bot your customers talk to inside Telegram. Takes orders, answers questions, collects payments and notifies you.",
      examples: ["Shop bot", "Booking bot", "Support bot"],
      starters: [
        "An ordering bot for my clothing shop",
        "A booking bot for my barbershop",
        "A bot that checks people joined my channel",
      ],
    },
    other: {
      label: "Something else",
      tagline: "Scripts, integrations, fixes",
      blurb:
        "Automation scripts, API integrations, collecting data, or fixing and finishing a project that already exists.",
      examples: ["Automation", "Integrations", "Scraper"],
      starters: [
        "Build my Excel reports automatically",
        "Connect my website to Telegram",
        "Fix a project that stopped working",
      ],
    },
    mobile_app: {
      label: "Mobile app",
      tagline: "iOS & Android",
      blurb: "Apps for iOS and Android. Not open for new requests yet — coming soon.",
      examples: ["iOS", "Android", "Flutter"],
      starters: [] as string[],
    },
  },

  chat: {
    headerSuffix: "request",
    headerHint: "Answer in your own words — I'll handle the rest.",
    back: "Back to project types",
    placeholder: "Type your answer…",
    send: "Send",
    privacy: "Your details are only used to reply to this request.",
    greetingWebsite:
      "Hi! Let's work out exactly what kind of website you need.\n\nWhat do you have in mind? Describe it in your own words, with as much or as little detail as you have.",
    greetingBot:
      "Hi! Let's work out what your bot should do.\n\nWhat should it do for you or your customers? Plain words are perfect.",
    greetingOther:
      "Hi! Tell me what you need done.\n\nIt can be a script, an integration, fixing something that's broken, or finishing a project someone else started.",
    greetingSimilar:
      "Hi! You'd like something like «{project}» — great.\n\nWhat should your version do, and who is it for? Describe it however suits you.",
    similarRef: "Similar to the «{project}» project from the portfolio",
    startersTitle: "Or start from an example:",
    stages: ["Idea", "Design", "Details", "Contact", "Budget", "Confirm"],
    errorGeneric: "Something went wrong. Please try again.",
    errorSend: "Could not send your request. Please try again.",
  },

  design: {
    notSure: "Not sure — you pick for me",
    notSureEcho: "I'm not sure — you choose what fits best",
    pickEcho: "I like the {label} style.",
  },

  contact: {
    name: "Your name",
    namePlaceholder: "e.g. Bekzod",
    nameError: "Please add your name.",
    method: "Best way to reach you",
    telegram: "Telegram",
    phone: "Phone",
    email: "Email",
    valueError: "Please add your {method}.",
    when: "When are you free to talk?",
    slots: ["Anytime", "Morning", "Afternoon", "Evening", "Weekends"],
    exactPlaceholder: "More exact? e.g. after 6pm on weekdays (optional)",
    continue: "Continue",
    echo: "My name is {name}. Reach me on {method}: {value}. Best time to talk: {availability}.",
    anytime: "anytime",
  },

  budget: {
    currency: "Currency",
    customPlaceholder: "Or type your own amount…",
    send: "Send",
    dontKnow: "I don't know — you tell me",
    dontKnowEcho: "Honestly, I have no idea what this should cost.",
    dontKnowNote: "Client isn't sure yet",
    bandEcho: "My budget is around {band}.",
  },

  summary: {
    heading: "Your brief",
    project: "Project",
    about: "About",
    features: "Features",
    scope: "Scope",
    style: "Style",
    audience: "For",
    languages: "Languages",
    timing: "Timing",
    likes: "Reference",
    contact: "Contact",
    free: "Best time",
    budget: "Budget",
    budgetUnknown: "Not sure yet — open to a quote",
    budgetNone: "Not stated",
    edit: "Change something",
    confirm: "Looks right — send it",
    sending: "Sending…",
  },

  success: {
    title: "Thank you — your request is in.",
    bodyA: "I'll review it and reply on",
    bodyB: ", usually within a day. Keep this reference in case you want to follow up.",
    copied: "copied",
    nextTitle: "What happens next",
    next: [
      "I read your brief",
      "I reply with a price and a timeline",
      "If we agree, the work starts",
    ],
    done: "Close",
  },
};

// No `as const` above: it would freeze every value to its literal type, and
// the other dictionaries could then never assign a different string.
export type Dictionary = typeof en;
