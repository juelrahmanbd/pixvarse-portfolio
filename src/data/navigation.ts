export interface NavServiceItem {
  label: string;
  href: string;
  description: string;
  iconKey:
    | "layout"
    | "gem"
    | "megaphone"
    | "film"
    | "code"
    | "layers"
    | "shuffle"
    | "wrench"
    | "trending"
    | "search"
    | "cpu";
}

export interface MegaMenuColumn {
  heading: string;
  items: NavServiceItem[];
}

export const ANNOUNCEMENT_BAR = {
  text: "The next decade of web, defined",
  ctaLabel: "Read our manifesto",
  href: "/manifesto",
};

export const SERVICES_MEGA_MENU: MegaMenuColumn[] = [
  {
    heading: "DESIGN",
    items: [
      {
        label: "Web Design",
        href: "/services/web-design",
        description: "Conversion-focused SaaS websites & modular Figma systems.",
        iconKey: "layout",
      },
      {
        label: "Branding",
        href: "/services/branding",
        description: "Distinctive B2B identities built to scale with category leaders.",
        iconKey: "gem",
      },
      {
        label: "Ads & Creatives",
        href: "/services/ad-design",
        description: "High-velocity paid social creative & dedicated landing pages.",
        iconKey: "megaphone",
      },
      {
        label: "Motion Design / Product Video",
        href: "/services/motion-video-design",
        description: "Interactive UI demos, launch films, and micro-motion systems.",
        iconKey: "film",
      },
    ],
  },
  {
    heading: "DEVELOPMENT",
    items: [
      {
        label: "Website Development",
        href: "/services/website-development",
        description: "Fast, accessible, component-driven web engineering.",
        iconKey: "code",
      },
      {
        label: "Enterprise Webflow Development",
        href: "/services/webflow-development",
        description: "Scalable Webflow Enterprise architecture for marketing velocity.",
        iconKey: "layers",
      },
      {
        label: "Website Migration",
        href: "/services/website-migration",
        description: "Zero-SEO-loss CMS & framework migrations with full QA.",
        iconKey: "shuffle",
      },
    ],
  },
  {
    heading: "GROWTH",
    items: [
      {
        label: "Website Growth",
        href: "/services/website-growth",
        description: "Dedicated retainers shipping new pages and tests weekly.",
        iconKey: "wrench",
      },
      {
        label: "CRO & Experimentation + Analytics",
        href: "/services/cro",
        description: "A/B testing, PostHog funnels, and conversion rate lifts.",
        iconKey: "trending",
      },
      {
        label: "SEO & AEO",
        href: "/services/seo-optimization",
        description: "Technical search and AI answer engine optimization.",
        iconKey: "search",
      },
      {
        label: "AI Workflows",
        href: "/services/ai-workflows",
        description: "Agent-native content pipelines and growth automation.",
        iconKey: "cpu",
      },
    ],
  },
];

export const OUR_WORK_MEGA_MENU = {
  links: [
    { label: "Case Studies", href: "/case-studies", iconKey: "sparkles" as const },
    { label: "Projects", href: "/projects", iconKey: "compass" as const },
    { label: "Clients", href: "/clients", iconKey: "users" as const },
  ],
  featuredCaseStudy: {
    brand: "Viktor",
    tags: ["AI", "SAAS"],
    summary:
      "Websites, landing pages and ads that kept pace from viral launch to a $75M Series A.",
    href: "/case-studies/viktor",
    metrics: [
      { value: "+88%", label: "more traffic driven toward signup" },
      { value: "+75%", label: "higher sales-form conversion" },
    ],
  },
};

export const COMPANY_MEGA_MENU = {
  companyLinks: [
    { label: "Careers", href: "/careers", iconKey: "compass" as const },
    { label: "Manifesto", href: "/manifesto", iconKey: "file" as const },
  ],
  jobLinks: [
    { label: "Growth Expert", href: "/careers/growth-expert" },
    { label: "Marketing Lead", href: "/careers/marketing-lead" },
    { label: "Senior Project Manager", href: "/careers/senior-project-manager" },
    { label: "Senior Web Designer", href: "/careers/senior-web-designer" },
  ],
  teamHotspots: [
    { name: "Growth Strategy", role: "Positioning & CRO", x: 32, y: 37 },
    { name: "Product & Web", role: "Design Systems", x: 50, y: 50 },
    { name: "Engineering", role: "Webflow & Next.js", x: 68, y: 37 },
    { name: "Paid & Motion", role: "Campaign Creative", x: 34, y: 64 },
    { name: "AI Workflows", role: "Context Systems", x: 66, y: 64 },
  ],
};

export const RESOURCES_MEGA_MENU = {
  links: [
    { label: "Blog", href: "/blog", iconKey: "newspaper" as const },
    { label: "Partners", href: "/partners", iconKey: "handshake" as const },
    { label: "SaaS Showcase", href: "/saas-showcase", iconKey: "gallery" as const },
    { label: "Fundraisings", href: "/fundraising", iconKey: "coins" as const },
  ],
  featuredStory: {
    tag: "SAAS",
    title: "20 High-Converting SaaS Website Pages: Actionable Tips for Marketers",
    excerpt:
      "Your SaaS website isn't just a digital business card. It's your most hardworking sales rep — the one that never sleeps...",
    author: "Editorial Team",
    date: "April 29, 2025",
    href: "/blog/high-converting-saas-website-pages",
  },
  latestFundraising: [
    {
      company: "Clay",
      amount: "255M",
      detail: "USD combined · Series B expansion, C & D",
      href: "/fundraising",
    },
    {
      company: "{callstack}",
      amount: "500M",
      detail: "PLN acquisition",
      href: "/fundraising",
    },
    {
      company: "Juicebox",
      amount: "80M",
      detail: "USD Series B",
      href: "/fundraising",
    },
  ],
};

export const FOOTER_COLUMNS = [
  {
    title: "SOLUTIONS",
    links: [
      { label: "Website revamp", href: "/solutions/ai-native-website" },
      { label: "Website growth & CRO", href: "/solutions/growth-cro" },
      { label: "Ads & landing pages", href: "/solutions/ads" },
      { label: "AI workflows", href: "/services/ai-workflows" },
    ],
  },
  {
    title: "OUR WORK",
    links: [
      { label: "Callstack", href: "/case-studies/callstack" },
      { label: "Viktor", href: "/case-studies/viktor" },
      { label: "IC Project", href: "/case-studies/icproject" },
      { label: "All success stories", href: "/case-studies" },
    ],
  },
  {
    title: "GRAFIT",
    links: [
      { label: "Who we are", href: "/clients" },
      { label: "Our manifesto", href: "/manifesto" },
      { label: "Careers", href: "/careers" },
      { label: "Start a project", href: "/contact" },
    ],
  },
  {
    title: "EXPLORE",
    links: [
      { label: "Insights", href: "/blog" },
      { label: "Partners", href: "/partners" },
      { label: "Client milestones", href: "/fundraising" },
      { label: "SaaS Showcase", href: "/saas-showcase" },
    ],
  },
  {
    title: "CHANNELS",
    links: [
      { label: "Case Studies", href: "/case-studies" },
      { label: "Projects", href: "/projects" },
      { label: "Web Design", href: "/services/web-design" },
      { label: "CRO & Analytics", href: "/services/cro" },
    ],
  },
];

export const AI_SUMMARY_PROMPTS = [
  { name: "Search", href: "/blog" },
  { name: "Workflows", href: "/services/ai-workflows" },
  { name: "Manifesto", href: "/manifesto" },
  { name: "Showcase", href: "/saas-showcase" },
  { name: "Contact", href: "/contact" },
];
