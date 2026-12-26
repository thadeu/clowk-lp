export const en = {
  htmlLang: 'en',
  ogLocale: 'en_US',
  languageName: 'English',
  switchLabel: 'Português',
  switchAria: 'Ver em português',

  site: {
    title: 'Clowk — Small tools that each do one job well',
    description:
      'Clowk makes small tools: auth for sign-in, ndb for search on NDJSON, voodu for deploys, anway for background jobs, cronota for NFS-e, 1billion for email and bitspeak to learn English.',
  },

  nav: {
    products: 'Products',
    family: 'How they fit',
    docs: 'Docs',
    signIn: 'Sign in',
    start: 'Get started',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },

  footer: {
    tagline: 'Small tools that each do one job well.',
    products: 'Products',
    docs: 'Docs',
    company: 'Company',
    support: 'Support',
    terms: 'Terms',
    privacy: 'Privacy',
    rights: 'All rights reserved.',
  },

  home: {
    pill: 'Seven products · one family',
    title: 'Small tools that each do one job well.',
    lead: 'Sign-in for every stack, search on plain NDJSON, deploys from one HCL file, background jobs without Redis, NFS-e on a schedule, transactional email and a game to learn English. Each one does one job, and they work well together.',
    seeProducts: 'See the products',
    startAuth: 'Start free with auth',
    hosting: { self: 'Self-hosted', hosted: 'Hosted by Clowk' } as Record<string, string>,
    endTitle: 'Start with one. Add the next when you need it.',
    endLead: 'auth is free to start, with no card. The self-hosted tools install with one command.',
    productsTitle: 'The products',
    productsLead: 'Each product has its own page here and its own site or docs.',
    notPublic: 'Runs inside the Clowk apps first. Opens to the public later.',
    about: (name: string) => `About ${name} →`,
    familyLead: 'We build on our own tools: cronota is a real app that runs on four of them.',
    runsOn: 'runs on',
    usedBy: { 'sign-in': 'sign-in', deploys: 'deploys', jobs: 'jobs', email: 'email' } as Record<string, string>,
    waysTitle: 'One way of working',
    ways: [
      { title: 'Your servers or ours', text: 'ndb, voodu and anway install with one command on a box you control. auth, cronota, 1billion and bitspeak are hosted by Clowk.' },
      { title: 'Small on purpose', text: 'One binary or one app, configured in one file. No cluster to babysit.' },
      { title: 'Docs for people and agents', text: 'Short pages in plain words, written for developers and for AI agents.' },
    ],
  },

  product: {
    breadcrumb: 'Products',
    by: 'by Clowk',
    github: 'View on GitHub',
    install: 'Install',
    features: 'What you get',
    more: 'More from Clowk',
    questions: 'Questions',
    readDocs: 'Read the docs',
    appStore: 'iPhone and iPad',
    endTitle: (name: string) => `Ready to try ${name}?`,
  },

  code: {
    eyebrow: 'Integrate in minutes',
    title: 'A few lines in the stack you already use',
    lead: 'Works with your existing stack. No new abstractions to learn.',
    more: 'Need more detail?',
    readDocs: 'Read the docs →',
  },

  sdk: {
    title: 'One broker, every runtime',
    leadBefore: 'All packages depend on',
    leadAfter: "for token verification. Framework packages are thin wrappers that adapt core to each framework's conventions.",
    packages: {
      '@clowk/core': 'Runtime-agnostic foundation. JWT verification, HTTP client, SDK resources. Works on Node.js, Bun, Deno, and Cloudflare Workers.',
      '@clowk/sdk': 'User-facing convenience package. Re-exports everything from @clowk/core under a clean import path.',
      '@clowk/react': 'ClowkProvider, SignInButton, SignUpButton, SignOutButton, useAuth hook. Redirect-based — no embedded UI.',
      '@clowk/nextjs': 'Server-side middleware for route protection, auth() helper for Server Components, plus React components re-exported.',
      '@clowk/express': 'Express middleware. Extracts and verifies JWT from query param, cookie, or Authorization header.',
      '@clowk/hono': "Hono middleware. Same behavior as Express, adapted for Hono's API. Works on Workers, Bun, Deno, and Node.js.",
    } as Record<string, string>,
  },

  pricing: {
    eyebrow: 'Pricing',
    title: 'Two plans. No per-user bill.',
    lead: 'Authentication priced by what you build, not by how many people sign in. Your user count never appears on the invoice.',
    mostTeams: 'Most teams',
    questions: 'Questions about the plans? Write to',
    plans: [
      {
        name: 'Free',
        tagline: 'Everything you need to ship authentication.',
        price: '$0',
        cadence: 'forever',
        cta: 'Start building',
        features: [
          '1 app',
          '1 production instance',
          'Google sign-in',
          'Email and password',
          'Unlimited users — no per-MAU billing',
          'Every SDK: React, Next.js, Express, Hono, Rails',
          '1 webhook endpoint',
        ],
      },
      {
        name: 'Pro',
        tagline: 'For teams running more than one thing.',
        price: '$9.99',
        cadence: 'per organization, per month',
        cta: 'Upgrade to Pro',
        features: [
          'Unlimited apps',
          'Unlimited production instances',
          'Google, GitHub, X and Apple sign-in',
          'Email and password',
          'Unlimited users — no per-MAU billing',
          'Every SDK: React, Next.js, Express, Hono, Rails',
          'Unlimited webhook endpoints',
        ],
      },
    ],
  },

  docs: {
    titleSuffix: 'Clowk auth docs',
    menu: 'Menu',
    openSidebar: 'Open sidebar',
    closeSidebar: 'Close sidebar',
    back: 'Back to Clowk',
  },

  notFound: {
    title: 'Page not found',
    text: "The page you're looking for doesn't exist or has been moved.",
    back: 'Back to home',
  },

  privacy: {
    title: 'Privacy Policy — Clowk',
    description: 'The main data Clowk auth keeps when you sign in to an app, why, for how long, who gets it and how to delete it.',
  },

  terms: {
    title: 'Terms of Service — Clowk',
    description: 'The Clowk terms of service: what the auth service does, your account, acceptable use, data protection, payments and the legal information.',
  },
};

export type Dictionary = typeof en;
