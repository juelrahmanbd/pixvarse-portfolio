export const HERO_DATA = {
  eyebrow: "GROWTH DESIGN AND DEVELOPMENT FOR B2B TECH",
  headline: "Growth design for category leaders.",
  subheadline:
    "We design, build and grow websites, landing pages and ad creative for B2B tech teams. One team does all three, and keeps shipping after launch.",
  ctaLabel: "Let’s talk growth",
  ctaHref: "/contact",
  annotations: [
    { label: "Websites", x: 23, y: 27, stemH: 38, href: "/solutions/ai-native-website" },
    { label: "Growth & CRO", x: 45, y: 12, stemH: 40, href: "/solutions/growth-cro" },
    { label: "Ads & landings", x: 69, y: 16, stemH: 36, href: "/solutions/ads" },
  ],
};

export const TRUSTED_LOGOS_GRID = {
  row1: [
    { name: "{callstack}", badge: "CASE STUDY", href: "/case-studies/callstack", type: "case-study" as const },
    { name: "viktor", badge: "CASE STUDY", href: "/case-studies/viktor", type: "case-study" as const },
    { name: "TRUSTED BY MARKET LEADERS", badge: "", href: "/clients", type: "label" as const },
    { name: "Juicebox", badge: "PROJECT", href: "/case-studies/jace-ai", type: "case-study" as const },
    { name: "Attention", badge: "PROJECT", href: "/projects/attention", type: "project" as const },
  ],
  row2: [
    { name: "clay", badge: "MILESTONE", href: "/fundraising", type: "milestone" as const },
    { name: "inven", badge: "MILESTONE", href: "/fundraising", type: "milestone" as const },
    { name: "oneleet", badge: "PROJECT", href: "/projects/oneleet", type: "project" as const },
    { name: "EigenPal", badge: "PROJECT", href: "/projects/eigenpal", type: "project" as const },
    { name: "agenus", badge: "CLIENT", href: "/clients", type: "client" as const },
    { name: "gentrace", badge: "CASE STUDY", href: "/case-studies/gentrace", type: "case-study" as const },
  ],
};

export const WHO_WE_ARE_DATA = {
  eyebrow: "WHO WE ARE",
  headline: "Your end-to-end web team.",
  statementParts: [
    { type: "text" as const, content: "We build your " },
    { type: "highlight" as const, content: "AI-native website", href: "/solutions/ai-native-website" },
    { type: "text" as const, content: ", run the " },
    { type: "highlight" as const, content: "CRO tests", href: "/solutions/growth-cro" },
    { type: "text" as const, content: " and design the " },
    { type: "highlight" as const, content: "ads + landings", href: "/solutions/ads" },
    { type: "text" as const, content: ", so one message holds from first click to signup." },
  ],
};

export const SERVICES_BENTO = [
  {
    id: "revamp",
    title: "Website revamp",
    description: "Make your website as strong as your product.",
    ctaLabel: "Revamp your website",
    href: "/solutions/ai-native-website",
    mockupType: "before-after" as const,
  },
  {
    id: "growth-cro",
    title: "Growth & CRO",
    description: "Keep your website moving with your business.",
    ctaLabel: "Grow your website",
    href: "/solutions/growth-cro",
    mockupType: "cro-analytics" as const,
  },
  {
    id: "ads-landings",
    title: "Ads & landing pages",
    description: "A consistent path from first click to conversion.",
    ctaLabel: "Build your next campaign",
    href: "/solutions/ads",
    mockupType: "ads-landing" as const,
  },
];

export const SUCCESS_STORIES_HOME = {
  eyebrow: "SUCCESS STORIES",
  headline: "Work that moved the numbers.",
  description:
    "From a stronger foundation to a faster campaign launch. See what we’ve built with the teams moving their categories forward.",
  ctaLabel: "All success stories",
  ctaHref: "/case-studies",
  cards: [
    {
      slug: "viktor",
      metric: "+75% sales-form conversion.",
      summary: "One team for the website, the landing pages and the ads.",
      brand: "viktor",
      theme: "light-indigo" as const,
      href: "/case-studies/viktor",
      tag: "AI COWORKER",
      mockupMetric: "75% Lift",
    },
    {
      slug: "jace-ai",
      metric: "50 ads. Two weeks.",
      summary: "An ad creative sprint for a high-velocity AI platform.",
      brand: "Juicebox",
      theme: "violet-dark" as const,
      href: "/case-studies/jace-ai",
      tag: "PAID CREATIVE",
      mockupMetric: "50 Variants",
    },
    {
      slug: "callstack",
      metric: "+176% more conversions.",
      summary: "A category leader’s website, rebuilt in six weeks.",
      brand: "{callstack}",
      theme: "deep-charcoal" as const,
      href: "/case-studies/callstack",
      tag: "ENTERPRISE WEB",
      mockupMetric: "208 Modules",
    },
  ],
};

export const GROWTH_ENGINE_PHASES = [
  {
    id: "stop-at-website",
    headline: "Most agencies stop at the website.",
    description:
      "Growth leaks everywhere else, and every problem lands back on your desk.",
    points: [
      { title: "No ownership", detail: "Launch day passes and optimization stalls." },
      { title: "Broken handoffs", detail: "Ads promise one thing; landing pages say another." },
      { title: "Disconnected metrics", detail: "Traffic rises while qualified pipeline stays flat." },
    ],
    chartNodes: [
      { label: "Launch", value: 32, status: "warn" },
      { label: "Handoff Gap", value: 24, status: "drop" },
      { label: "Ad Mismatch", value: 29, status: "drop" },
      { label: "Stalled Funnel", value: 21, status: "drop" },
    ],
  },
  {
    id: "take-over-engine",
    headline: "We take over the entire engine.",
    description:
      "Strategy, paid, data, web and testing. Owned end to end by one senior team.",
    points: [
      { title: "Proactive by default", detail: "We fix friction before you have to ask." },
      { title: "Full ownership", detail: "One team, accountable for the number. Not for the deliverable." },
      { title: "Senior expertise", detail: "Consulting and execution in one embedded squad." },
    ],
    chartNodes: [
      { label: "Audit & System", value: 44, status: "up" },
      { label: "Conversion Path", value: 62, status: "up" },
      { label: "Ad Alignment", value: 78, status: "up" },
      { label: "Compounding CRO", value: 94, status: "peak" },
    ],
  },
  {
    id: "deliver-growth",
    headline: "You set the goals. We deliver the growth.",
    description:
      "Weekly experiments, new campaign pages, and measurable pipeline lift every sprint.",
    points: [
      { title: "Weekly shipping", detail: "New landing pages and creative variants live every week." },
      { title: "Clean telemetry", detail: "PostHog & GA4 attribution from first ad click to booked demo." },
      { title: "Scalable CMS", detail: "Modular blocks your marketing team can deploy in hours." },
    ],
    chartNodes: [
      { label: "Week 2", value: 52, status: "up" },
      { label: "Week 6", value: 74, status: "up" },
      { label: "Week 10", value: 88, status: "up" },
      { label: "Quarter End", value: 112, status: "peak" },
    ],
  },
];

export const TESTIMONIALS_HOME = [
  {
    id: "callstack",
    company: "{callstack}",
    quote:
      "Thanks to Grafit, our site finally scales with us. The component-based system and clear documentation mean our marketing team can spin up new pages in hours. I'd recommend them to any tech company that wants to move fast without compromising on quality.",
    author: "Mike Grabowski",
    role: "Founder & CTO at Callstack",
    caseStudyHref: "/case-studies/callstack",
    metricValue: "+176%",
    metricLabel: "More conversions.",
    metricSub: "A website rebuilt in six weeks.",
  },
  {
    id: "viktor",
    company: "viktor",
    quote:
      "Grafit is the only agency I know that can handle the full web & growth design stack — landing pages, ads, emails, and CRO experiments without losing brand sharpness as we scaled from viral launch to Series A.",
    author: "Fryderyk Wiatrowski",
    role: "Co-founder at Viktor.com",
    caseStudyHref: "/case-studies/viktor",
    metricValue: "+75%",
    metricLabel: "Sales-form conversion.",
    metricSub: "Unified web + paid creative.",
  },
  {
    id: "icproject",
    company: "IC Project",
    quote:
      "Rebuilding our product storytelling and modular page architecture let our growth team launch localized campaigns in a fraction of the time while doubling qualified trial signups.",
    author: "Michał Szczepaniak",
    role: "Head of Growth at IC Project",
    caseStudyHref: "/case-studies/icproject",
    metricValue: "3.2×",
    metricLabel: "Faster campaign shipping.",
    metricSub: "Modular component library.",
  },
];

export const WHY_GRAFIT_BENTO = {
  eyebrow: "WHY GRAFIT",
  headline: "Built for teams with more ahead.",
  orbitNodes: ["Growth", "Campaigns", "Design", "Development"],
  stats: {
    conversionLift: "+176%",
    conversionCaption: "CONVERSIONS WHEN WEB BECOMES YOUR ENGINE",
    projectsCount: "150+",
    projectsCaption: "SAAS PROJECTS LAUNCHED",
    fundingTotal: "$500M+",
    fundingCaption: "RAISED BY OUR CLIENTS",
    partnersCount: "3",
    partnersCaption: "OFFICIAL PLATFORM PARTNERS",
  },
  partners: ["PostHog", "Sanity", "Claude"],
  inGoodCompany: ["clay", "Juicebox", "viktor", "oneleet"],
};

export const OUR_APPROACH_STEPS = [
  {
    id: "growth-goal",
    title: "Start from the growth goal",
    description:
      "We start with your go-to-market, not a moodboard: who buys, what they need to believe, and which page has to do the work.",
    illustration: "/assets/illustrations/approach-1.svg",
  },
  {
    id: "one-team",
    title: "One team, one system",
    description:
      "Designers, Webflow/Next.js engineers, and CRO strategists operate in a single shared sprint so strategy never gets diluted across vendors.",
    illustration: "/assets/illustrations/approach-2.svg",
  },
  {
    id: "ai-native",
    title: "AI-native by default",
    description:
      "Structured CMS schemas, clean semantic markup, and llms-ready architecture built so both human buyers and AI answer engines understand your product.",
    illustration: "/assets/illustrations/approach-3.svg",
  },
  {
    id: "experiments",
    title: "Experiments over opinions",
    description:
      "Every headline, pricing table, and hero flow is instrumented with funnel telemetry so winners scale and guesswork gets cut fast.",
    illustration: "/assets/illustrations/approach-4.svg",
  },
  {
    id: "marketing-team",
    title: "Built for your marketing team",
    description:
      "Instead of locking pages behind developer queues, we ship documented component libraries your team can compose in minutes.",
    illustration: "/assets/illustrations/approach-5.svg",
  },
  {
    id: "post-launch",
    title: "Growth doesn’t stop at launch",
    description:
      "Launch is day one. We stay embedded to iterate on landing pages, paid ad creative, and conversion bottlenecks as your category evolves.",
    illustration: "/assets/illustrations/approach-6.svg",
  },
];

export const RESOURCES_HOME = {
  eyebrow: "RESOURCES",
  headline: "Insights to help you succeed",
  featuredPost: {
    title: "6 Best SaaS Web Design Agencies in 2026",
    href: "/blog/best-saas-web-design-agencies",
    tag: "WEB DESIGN",
  },
  cards: [
    {
      label: "BLOG",
      title: "Ideas for your next stage of growth, from the team building it.",
      href: "/blog",
    },
    {
      label: "CASE STUDIES",
      title: "See what we’ve built with category leaders.",
      href: "/case-studies",
    },
  ],
  fundings: [
    { badge: "ACQUISITION", value: "500M PLN", company: "Callstack" },
    { badge: "SERIES A", value: "€12.75M", company: "Inven" },
    { badge: "SERIES A", value: "$8M", company: "Gentrace" },
    { badge: "SEED", value: "$6M", company: "EigenPal" },
  ],
};

export const FINAL_CTA_HOME = {
  badge: "AVAILABLE FOR Q4",
  headline: "Ready to power up your growth?",
  subheadline:
    "Join 150+ leading B2B tech brands that trust us with their brand, website and CRO.",
  ctaLabel: "Let’s talk growth",
  ctaHref: "/contact",
  trustedLogos: ["viktor", "inven", "clay", "{callstack}"],
};
