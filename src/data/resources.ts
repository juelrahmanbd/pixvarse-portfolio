export interface BlogArticle {
  slug: string;
  tag: "SAAS" | "WEB DESIGN" | "DEVELOPMENT" | "CRO" | "MIGRATION" | "AI";
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  tldr: string[];
  sections: {
    id: string;
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  faqs: { question: string; answer: string }[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "high-converting-saas-website-pages",
    tag: "SAAS",
    title: "20 High-Converting SaaS Website Pages: Actionable Tips for Marketers",
    excerpt:
      "Your SaaS website isn't just a digital business card. It's your most hardworking sales rep — the one that never sleeps, never calls in sick, and consistently turns visitors into pipeline.",
    author: "Editorial Team",
    date: "April 29, 2025",
    readTime: "9 min read",
    tldr: [
      "Treat your homepage, pricing, comparison, and demo pages as one unified conversion sequence.",
      "Show abstracted product UI above the fold so buyers grasp workflow mechanics in under 5 seconds.",
      "Pair paid ad angles with dedicated, zero-distraction landing pages instead of routing traffic to the root homepage.",
    ],
    sections: [
      {
        id: "why-pages-fail",
        heading: "Why most SaaS websites leak qualified pipeline",
        paragraphs: [
          "Most B2B teams pour months into product engineering and paid distribution, only to drop prospects onto vague headlines that never explain who the product is for or how it fits into their stack.",
          "High-converting SaaS sites resolve buyer skepticism systematically: crisp category framing in the hero, immediate visual proof of the workflow, quantifiable customer outcomes, and a frictionless next step.",
        ],
        bullets: [
          "Lead with the buyer's operational bottleneck rather than internal feature jargon.",
          "Place recognizable customer logos and verifiable metrics within the first scroll.",
          "Keep navigation focused on high-intent paths: Solutions, Work, Pricing, and Demo.",
        ],
      },
      {
        id: "anatomy-of-winners",
        heading: "Anatomy of the highest-converting B2B templates",
        paragraphs: [
          "Across 150+ SaaS launches, three page archetypes consistently generate the highest demo-to-close velocity: Solution Hubs, Competitor Comparison Pages, and Interactive ROI/Pricing Pages.",
        ],
        bullets: [
          "Solution pages: map 1:1 to a buyer persona's job-to-be-done.",
          "Comparison matrices: give honest, scannable feature and migration breakdowns.",
          "Pricing clarity: anchor value tiers transparently with enterprise security callouts.",
        ],
      },
    ],
    faqs: [
      {
        question: "Which SaaS page should we optimize first for immediate pipeline lift?",
        answer: "Start with your highest-traffic commercial pages—typically the Homepage hero, Demo/Contact page, and top Paid Search landing pages.",
      },
      {
        question: "How many form fields convert best on a B2B demo form?",
        answer: "Keep visible required fields to 3–5 essentials (work email, need/use case, budget or team size) and enrich firmographics automatically behind the scenes.",
      },
    ],
  },
  {
    slug: "best-saas-web-design-agencies",
    tag: "WEB DESIGN",
    title: "6 Best SaaS Web Design Agencies in 2026",
    excerpt:
      "How to evaluate specialized B2B SaaS design and growth partners based on conversion impact, system scalability, and post-launch shipping velocity.",
    author: "Editorial Team",
    date: "November 5, 2026",
    readTime: "8 min read",
    tldr: [
      "Look beyond Dribbble aesthetics—audit conversion lifts, CMS modularity, and Lighthouse scores.",
      "Prioritize agencies that combine messaging, design systems, engineering, and CRO under one roof.",
      "Verify whether your marketing team can launch new pages independently after handoff.",
    ],
    sections: [
      {
        id: "evaluation-criteria",
        heading: "How we evaluated B2B SaaS web design agencies",
        paragraphs: [
          "Choosing a web partner for a growth-stage software company requires evaluating engineering rigor and commercial instinct equally. Beautiful mockups fail if they take four months to build and break Core Web Vitals.",
        ],
        bullets: [
          "Demonstrated B2B SaaS and developer-tool domain fluency.",
          "Component-based Webflow Enterprise or Next.js/Sanity architecture.",
          "Integrated CRO, analytics instrumentation, and paid landing page speed.",
        ],
      },
      {
        id: "grafit-approach",
        heading: "1. Grafit: Best end-to-end growth design partner",
        paragraphs: [
          "Grafit pairs Swiss editorial craft with measurable CRO execution—building modular design systems, high-velocity ad creative, and AI-ready CMS pipelines in 6-week launch sprints.",
        ],
      },
    ],
    faqs: [
      {
        question: "What does a typical B2B SaaS website redesign cost?",
        answer: "Specialized agency engagements typically range from $20k to $75k+ depending on page count, custom illustrations, CMS migration scope, and ongoing CRO retainers.",
      },
    ],
  },
  {
    slug: "best-webflow-design-agencies",
    tag: "WEB DESIGN",
    title: "7 Best Webflow Design Agencies in 2026",
    excerpt:
      "A practical breakdown of enterprise-ready Webflow agencies built for fast-moving marketing teams.",
    author: "Editorial Team",
    date: "October 28, 2026",
    readTime: "7 min read",
    tldr: [
      "Webflow Enterprise shines when paired with strict Client-First class naming and tokenized Figma variables.",
      "Always ask to inspect a live production Lighthouse mobile score and component library documentation.",
    ],
    sections: [
      {
        id: "what-to-look-for",
        heading: "What separates an Enterprise Webflow Partner from freelancers",
        paragraphs: [
          "An enterprise Webflow build is a software architecture project. Without disciplined Variables, component slots, and clean JavaScript boundaries, marketing teams end up afraid to edit pages.",
        ],
      },
    ],
    faqs: [
      {
        question: "What’s the difference between a Webflow Partner and Enterprise Partner?",
        answer: "Enterprise Partners are vetted by Webflow for high-scale migrations, security governance, localization, and complex multi-team CMS implementations.",
      },
    ],
  },
  {
    slug: "best-b2b-webflow-agencies",
    tag: "DEVELOPMENT",
    title: "6 Best B2B Webflow Agencies in 2026",
    excerpt:
      "Comparing top Webflow engineering teams specializing in high-growth B2B tech, localization, and scalable CMS builds.",
    author: "Engineering Team",
    date: "October 28, 2026",
    readTime: "6 min read",
    tldr: [
      "Clean CMS architecture lets content teams launch comparison and integration hubs without developer tickets.",
    ],
    sections: [
      {
        id: "cms-velocity",
        heading: "Why B2B teams standardize on modular Webflow systems",
        paragraphs: [
          "When product launches happen monthly, marketing teams need self-serve section composition with design guardrails baked into every block.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can Webflow scale past 500+ CMS pages?",
        answer: "Yes—Enterprise tiers support thousands of CMS items, localized directories, and reverse-proxy routing cleanly.",
      },
    ],
  },
  {
    slug: "website-migration-checklist",
    tag: "MIGRATION",
    title: "Enterprise Website Migration: A Step-by-Step Guide (2026)",
    excerpt:
      "How to migrate hundreds of pages from WordPress or HubSpot without losing search rankings, backlink equity, or analytics continuity.",
    author: "Engineering Team",
    date: "September 14, 2026",
    readTime: "10 min read",
    tldr: [
      "Freeze URL structures where possible and pre-test every 301 redirect rule in staging.",
      "Verify canonical tags, OpenGraph metadata, and JSON-LD schema parity before DNS cutover.",
    ],
    sections: [
      {
        id: "pre-flight",
        heading: "Phase 1: Crawl & URL Parity Inventory",
        paragraphs: [
          "Before designing a single template, export every indexed URL, organic landing page, and inbound backlink target so zero ranking assets get orphaned during cutover.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does search recovery take after a clean migration?",
        answer: "With tested 1:1 redirects and faster Core Web Vitals, most clean migrations experience zero traffic dip and often see ranking gains within 2–4 weeks.",
      },
    ],
  },
  {
    slug: "best-b2b-saas-growth-agencies",
    tag: "CRO",
    title: "Best B2B SaaS Growth & CRO Agencies Compared",
    excerpt:
      "Why pairing website engineering with continuous experimentation outperforms siloed creative vendors.",
    author: "Growth Team",
    date: "August 22, 2026",
    readTime: "7 min read",
    tldr: [
      "Growth bottlenecks rarely sit inside one channel—they happen in the handoff between ad, landing page, and demo form.",
    ],
    sections: [
      {
        id: "unified-funnel",
        heading: "Closing the gap between paid clicks and booked demos",
        paragraphs: [
          "When one team owns ad creative, landing page design, and PostHog funnel analytics, iteration cycles shrink from months to days.",
        ],
      },
    ],
    faqs: [
      {
        question: "How quickly can CRO tests show meaningful pipeline impact?",
        answer: "High-leverage fixes to hero clarity and demo form friction often deliver measurable lifts within the first 30 days.",
      },
    ],
  },
];

export function getBlogArticleBySlug(slug: string): BlogArticle {
  const exact = BLOG_ARTICLES.find((a) => a.slug === slug);
  if (exact) return exact;
  const readableTitle = slug
    .split("-")
    .map((w) => (w.length <= 3 && ["seo", "aeo", "cro", "b2b", "ai"].includes(w) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");
  return {
    slug,
    tag: slug.includes("migration") ? "MIGRATION" : slug.includes("webflow") ? "DEVELOPMENT" : "SAAS",
    title: readableTitle,
    excerpt: `Practical B2B SaaS playbook covering ${readableTitle.toLowerCase()}—structured for growth, design, and engineering teams.`,
    author: "Grafit Editorial",
    date: "October 2026",
    readTime: "6 min read",
    tldr: [
      `Actionable framework for ${readableTitle.toLowerCase()} aligned with conversion goals.`,
      "Built for marketing autonomy, sub-second performance, and clean analytics.",
    ],
    sections: [
      {
        id: "overview",
        heading: "Strategic Overview",
        paragraphs: [
          `High-performing B2B tech teams approach ${readableTitle.toLowerCase()} as a repeatable system rather than a one-off checklist.`,
          "By aligning positioning, modular UI components, and PostHog funnel tracking, every release compounds pipeline velocity.",
        ],
      },
      {
        id: "execution",
        heading: "Execution Checklist",
        paragraphs: [
          "Start with clear conversion baselines, ship modularly, and validate across desktop and mobile breakpoints.",
        ],
        bullets: [
          "Audit buyer intent and existing funnel drop-offs.",
          "Establish reusable design tokens and semantic CMS schemas.",
          "Measure post-launch conversion and iterate weekly.",
        ],
      },
    ],
    faqs: [
      {
        question: "How can Grafit help implement this for our team?",
        answer: "Book a strategy call via our Contact page to review your current stack and map a 6-week sprint.",
      },
    ],
  };
}

export interface SaasShowcaseItem {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  stack: string[];
  accent: string;
  highlights: string[];
}

export const SAAS_CATEGORIES = [
  "AI",
  "Automation",
  "Customer Service",
  "Data",
  "Design",
  "E-commerce",
  "Education",
  "Finance",
  "Healthcare",
  "Human Resources",
  "Management",
  "Marketing",
] as const;

export const SAAS_SHOWCASE_ITEMS: SaasShowcaseItem[] = [
  { slug: "0x", name: "0x", category: "Finance", tagline: "Developer infrastructure for decentralized liquidity and token swaps.", stack: ["Webflow", "Custom JS", "Dark UI"], accent: "#6366F1", highlights: ["Crisp developer docs integration", "Interactive API benchmark cards"] },
  { slug: "accelo", name: "Accelo", category: "Management", tagline: "Client work operations platform unifying quotes, projects, and billing.", stack: ["Webflow", "CMS", "Light UI"], accent: "#3B82F6", highlights: ["Role-based navigation", "Clean modular comparison grid"] },
  { slug: "adonis", name: "Adonis", category: "Healthcare", tagline: "Autonomous revenue intelligence and billing automation for healthcare providers.", stack: ["Webflow", "Lottie", "Minimal UI"], accent: "#10B981", highlights: ["Trust-first enterprise layout", "High-contrast data callouts"] },
  { slug: "alice-ai", name: "Alice AI", category: "AI", tagline: "Personal AI assistant workspace built for speed and privacy.", stack: ["Webflow", "Motion", "Dark UI"], accent: "#EC4899", highlights: ["Interactive prompt showcase", "Minimalist bento cards"] },
  { slug: "almanac", name: "Almanac", category: "Management", tagline: "Async document collaboration and workflow approvals for modern teams.", stack: ["Webflow", "GSAP", "Light UI"], accent: "#8B5CF6", highlights: ["Interactive template previews", "Crisp typography scale"] },
  { slug: "amplemarket", name: "Amplemarket", category: "Marketing", tagline: "AI-powered outbound sales intelligence and multichannel sequencing.", stack: ["Webflow", "Interactive UI", "Light UI"], accent: "#F59E0B", highlights: ["Persona-segmented solutions", "Abstracted CRM product mockups"] },
  { slug: "antimetal", name: "Antimetal", category: "Automation", tagline: "Automated AWS cloud cost optimization with zero engineering overhead.", stack: ["Webflow", "Three.js", "Dark UI"], accent: "#6366F1", highlights: ["Subtle geometric canvas hero", "Interactive savings calculator"] },
  { slug: "clay", name: "Clay", category: "Data", tagline: "Creative data enrichment and AI research workflows for GTM teams.", stack: ["Webflow", "Motion", "Bento UI"], accent: "#10B981", highlights: ["Playful yet structured table UI", "Programmatic template hub"] },
  { slug: "customer-io", name: "Customer.io", category: "Customer Service", tagline: "Automated cross-channel customer messaging powered by behavioral data.", stack: ["Webflow", "Enterprise CMS"], accent: "#06B6D4", highlights: ["Visual workflow builder diagrams", "Enterprise trust architecture"] },
  { slug: "deel", name: "Deel", category: "Human Resources", tagline: "Global payroll, compliance, and contractor management platform.", stack: ["Webflow", "Localization"], accent: "#3B82F6", highlights: ["Country-specific guide pages", "Clean calculator flows"] },
  { slug: "figma-kits", name: "DesignOps Hub", category: "Design", tagline: "Collaborative design token governance for multi-brand product teams.", stack: ["Webflow", "Variables"], accent: "#EC4899", highlights: ["Live token previewer", "Editorial grid layout"] },
  { slug: "eduflow", name: "Eduflow", category: "Education", tagline: "Collaborative cohort learning platform for modern academies.", stack: ["Webflow", "CMS"], accent: "#818CF8", highlights: ["Interactive curriculum blocks", "Clean student outcomes"] },
  { slug: "recharge", name: "Recharge", category: "E-commerce", tagline: "Subscription growth and retention engine for DTC brands.", stack: ["Webflow", "CRO"], accent: "#14B8A6", highlights: ["ROI case study layout", "Modular partner directory"] },
  { slug: "viktor-ai", name: "Viktor", category: "AI", tagline: "Your AI coworker embedded across Slack, docs, and workflows.", stack: ["Webflow", "Custom JS", "Dark/Light"], accent: "#818CF8", highlights: ["High-velocity landing system", "Interactive workflow cards"] },
  { slug: "oneleet-sec", name: "Oneleet", category: "Automation", tagline: "Security-first SOC 2 compliance and continuous penetration testing.", stack: ["Webflow", "CRO", "Dark UI"], accent: "#10B981", highlights: ["High-contrast conversion path", "Audit readiness breakdowns"] },
  { slug: "gentrace-ai", name: "Gentrace", category: "AI", tagline: "Continuous evaluation and observability for LLM applications.", stack: ["Webflow", "SVG Motion"], accent: "#A855F7", highlights: ["Clean trace pipeline visuals", "Series A narrative clarity"] },
  { slug: "posthog-oss", name: "PostHog", category: "Data", tagline: "All-in-one product analytics, feature flags, and session replay.", stack: ["Custom", "Docs-first"], accent: "#F59E0B", highlights: ["Developer-authentic copy", "Interactive pricing calculator"] },
  { slug: "linear-ops", name: "Linear", category: "Management", tagline: "Purpose-built tool for planning and building software products.", stack: ["Next.js", "Motion"], accent: "#6366F1", highlights: ["Keyboard-first micro-interactions", "Precision monochrome dark theme"] },
  { slug: "inven-ai", name: "Inven", category: "AI", tagline: "AI-native deal sourcing platform uncovering private market targets.", stack: ["Webflow", "Enterprise CMS"], accent: "#818CF8", highlights: ["Series A conversion storytelling", "Crisp search preview blocks"] },
  { slug: "eigenpal-docs", name: "EigenPal", category: "Automation", tagline: "Intelligent document processing workflows for modern operations.", stack: ["Webflow", "Product UI"], accent: "#A855F7", highlights: ["YC launch clarity", "Structured API workflow cards"] },
  { slug: "attention-rev", name: "Attention", category: "Marketing", tagline: "Revenue AI turning live sales calls into automated CRM updates.", stack: ["Webflow", "Motion"], accent: "#6366F1", highlights: ["Interactive transcript visuals", "Series B growth architecture"] },
  { slug: "ramp-fin", name: "Ramp", category: "Finance", tagline: "Corporate cards and automated spend management built to save time.", stack: ["Next.js", "Motion"], accent: "#10B981", highlights: ["ROI savings calculator", "Modular finance product pages"] },
  { slug: "framer-edu", name: "LearnUI", category: "Education", tagline: "Interactive design systems curriculum for product teams.", stack: ["Webflow", "CMS"], accent: "#3B82F6", highlights: ["Lesson progression tracker", "Clean cohort showcase"] },
  { slug: "gorgias-cx", name: "Gorgias", category: "Customer Service", tagline: "Conversational AI helpdesk built for modern e-commerce brands.", stack: ["Webflow", "CRO"], accent: "#14B8A6", highlights: ["Ticket deflection calculator", "Shopify integration hub"] },
  { slug: "attio-crm", name: "Attio", category: "Data", tagline: "Data-driven CRM built for the next generation of GTM teams.", stack: ["Next.js", "Canvas"], accent: "#818CF8", highlights: ["Live interactive data model graph", "Ultra-clean bento cards"] },
  { slug: "vanta-trust", name: "Vanta", category: "Healthcare", tagline: "Automated security and HIPAA/SOC 2 compliance monitoring.", stack: ["Webflow", "Enterprise"], accent: "#6366F1", highlights: ["Trust center showcase", "Framework comparison matrix"] },
  { slug: "lattice-hr", name: "Lattice", category: "Human Resources", tagline: "People management, OKRs, and performance reviews in one platform.", stack: ["Webflow", "Localization"], accent: "#10B981", highlights: ["Role-specific solution pages", "Interactive ROI framing"] },
];

export function getSaasItemBySlug(slug: string): SaasShowcaseItem {
  const exact = SAAS_SHOWCASE_ITEMS.find((i) => i.slug === slug);
  if (exact) return exact;
  const name = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  return {
    slug,
    name,
    category: "AI",
    tagline: `Curated B2B SaaS web design showcase featuring ${name}'s modular layout and conversion architecture.`,
    stack: ["Webflow", "Component System", "Responsive"],
    accent: "#6366F1",
    highlights: ["Clean typographic hierarchy", "Conversion-focused hero structure", "Modular CMS collections"],
  };
}
