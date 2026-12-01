export interface JobRole {
  slug: string;
  title: string;
  type: string;
  salary: string;
  location: string;
  postedAt: string;
  intro: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  process: string[];
}

export const CAREERS_VALUES = [
  "Dream big & take risks.",
  "Don't settle for the status quo.",
  "Push boundaries & aim high.",
  "Constantly seek out new knowledge.",
];

export const JOB_ROLES: JobRole[] = [
  {
    slug: "senior-web-designer",
    title: "Senior Web Designer",
    type: "FULL-TIME, B2B",
    salary: "15 000 – 21 000 PLN + VAT",
    location: "HYBRID / REMOTE (EU)",
    postedAt: "23/6/2026",
    intro:
      "We're Grafit. We’re building digital experiences for tech companies. As a Senior Web Designer, you'll be crafting high-converting websites and design systems for innovative B2B SaaS brands.",
    responsibilities: [
      "Own end-to-end website design from wireframe architecture to Figma design systems.",
      "Collaborate directly with B2B SaaS founders, product marketers, and engineers.",
      "Translate complex technical products into crisp visual storytelling and abstracted UI mockups.",
      "Partner with CRO strategists to design rapid A/B experiments and ad creative systems.",
    ],
    requirements: [
      "4+ years designing B2B SaaS websites, design systems, and conversion-focused landing pages.",
      "Deep mastery of Figma Variables, Auto-Layout, and responsive grid systems.",
      "Strong typographic sensibility and understanding of motion choreography.",
      "Fluent English for client workshops and async Loom communication.",
    ],
    benefits: [
      "B2B contract with paid time off and flexible async-first hours.",
      "Work directly with category-leading YC, Series A–D, and enterprise tech teams.",
      "Annual learning & hardware budget + team offsites in sunny Europe.",
    ],
    process: [
      "01. Portfolio & async intro review",
      "02. 45-min design walkthrough call",
      "03. Paid collaborative design challenge",
      "04. Founders alignment & offer",
    ],
  },
  {
    slug: "senior-project-manager",
    title: "Senior Project Manager",
    type: "FULL-TIME, B2B",
    salary: "16 000 – 22 000 PLN + VAT",
    location: "HYBRID / REMOTE (EU)",
    postedAt: "23/6/2026",
    intro:
      "Lead multi-disciplinary squads of designers, Webflow/Next.js engineers, and growth strategists delivering flagship B2B SaaS builds on crisp timelines.",
    responsibilities: [
      "Own client communication, sprint velocity, and delivery quality across 3–4 concurrent accounts.",
      "Run weekly growth standups, scope triage, and milestone sign-offs.",
      "Spot blockers early and keep design, dev, and QA moving in tight lockstep.",
    ],
    requirements: [
      "4+ years managing web design, Webflow/React builds, or growth retainers in an agency or SaaS team.",
      "Sharp operational fluency in Linear, Notion, Slack, and Figma.",
      "Confident stakeholder management with US & EU tech executives.",
    ],
    benefits: [
      "Autonomous leadership role with zero micromanagement.",
      "Competitive B2B compensation, paid vacation, and team retreats.",
    ],
    process: [
      "01. Application review",
      "02. Ops & delivery deep dive",
      "03. Scenario workshop with leads",
      "04. Final founders chat",
    ],
  },
  {
    slug: "growth-expert",
    title: "Growth Expert",
    type: "FULL-TIME, B2B",
    salary: "14 000 – 20 000 PLN + VAT",
    location: "REMOTE (EU)",
    postedAt: "18/6/2026",
    intro:
      "Own PostHog telemetry, CRO experiment roadmaps, and full-funnel conversion optimization for ambitious B2B SaaS brands.",
    responsibilities: [
      "Audit funnels across GA4, PostHog, and session replays to uncover conversion leaks.",
      "Write crisp experiment hypotheses and partner with designers/devs to ship weekly tests.",
      "Report clear pipeline impact directly to client Heads of Growth and CMOs.",
    ],
    requirements: [
      "Proven track record lifting B2B SaaS landing page and demo-form conversion rates.",
      "Hands-on fluency with PostHog, GA4, Hotjar/Clarity, and A/B testing frameworks.",
      "Strong copywriting instincts for headlines, CTAs, and objection handling.",
    ],
    benefits: [
      "Direct ownership of measurable growth outcomes across multiple SaaS categories.",
      "AI tooling stipend and flexible B2B setup.",
    ],
    process: [
      "01. CV & case metrics review",
      "02. Funnel teardown exercise",
      "03. Team interview & offer",
    ],
  },
  {
    slug: "marketing-lead",
    title: "Marketing Lead",
    type: "FULL-TIME, B2B",
    salary: "15 000 – 21 000 PLN + VAT",
    location: "HYBRID / REMOTE",
    postedAt: "15/6/2026",
    intro:
      "Shape Grafit's own demand engine—turning our client wins, AI workflows, and design craft into inbound pipeline from category-leading B2B tech teams.",
    responsibilities: [
      "Own Grafit's content, SEO/AEO, founder LinkedIn narrative, and case study launches.",
      "Build repeatable distribution systems across newsletter, partner co-marketing, and SaaS Showcase.",
      "Track inbound pipeline quality from first touch to discovery call.",
    ],
    requirements: [
      "3+ years leading B2B SaaS or high-end agency marketing.",
      "Sharp editorial taste and ability to write for founders and CMOs without fluff.",
      "Hands-on experience with AI-assisted content & Webflow CMS workflows.",
    ],
    benefits: [
      "Direct collaboration with founders and world-class creative team.",
      "Budget to test bold brand & demand experiments.",
    ],
    process: [
      "01. Application & writing samples",
      "02. Strategy call with founders",
      "03. 90-day growth plan chat",
    ],
  },
];

export const MANIFESTO_SECTIONS = [
  {
    id: "problem",
    label: "01 // THE BROKEN STATUS QUO",
    heading: "Your website doesn't know your product. And it can't keep up.",
    paragraphs: [
      "Context is scattered. Analytics sit in seven tabs. Sales calls live in transcripts. Positioning sits in a Q2 pitch deck that nobody opens anymore.",
      "When you plug generic AI into a website that wasn't architected for context, you just get faster slop. The problem isn't the AI—it's the architecture.",
      "Speed dies before the page ships. Every new landing page gets trapped in a six-week relay between Notion, Figma, engineering tickets, QA, and deploy. By the time it ships, the campaign window is gone.",
    ],
  },
  {
    id: "system",
    label: "02 // THE NEW ARCHITECTURE",
    heading: "Your next website is a living system.",
    paragraphs: [
      "A modern B2B website isn't a static brochure rebuilt every three years. It is a coded design system connected directly to product context, conversion telemetry, and modular CMS schemas.",
      "Every component carries clear semantic structure—legible to human buyers, search crawlers, and AI answer engines simultaneously.",
    ],
  },
  {
    id: "agentic",
    label: "03 // AGENTIC OPERATIONS",
    heading: "Agent-native + context-aware.",
    paragraphs: [
      "Built from your real product context. Operated with AI workflows under human editorial control. Instrumented so every test teaches your team what actually converts.",
      "That is how one compact marketing team ships at the speed of a category leader.",
    ],
  },
];

export const PARTNERS_LIST = [
  {
    name: "FletchPMM",
    category: "Positioning & Messaging",
    description: "Helping B2B startups nail homepage positioning and product marketing clarity before design begins.",
    badge: "GTM PARTNER",
  },
  {
    name: "Valueships",
    category: "Pricing & Monetization",
    description: "Data-driven SaaS pricing, packaging, and willingness-to-pay research.",
    badge: "PRICING PARTNER",
  },
  {
    name: "Scalerrs",
    category: "SaaS SEO & Content",
    description: "Revenue-focused organic search strategy and BOFU content engines for B2B tech.",
    badge: "SEO PARTNER",
  },
  {
    name: "Verbatim Labs",
    category: "Founder Content",
    description: "Editorial ghostwriting and executive LinkedIn growth systems for tech founders.",
    badge: "CONTENT PARTNER",
  },
  {
    name: "Workflows.io",
    category: "RevOps & Automation",
    description: "HubSpot, Clay, and GTM data engineering connecting website intent to outbound.",
    badge: "REVOPS PARTNER",
  },
  {
    name: "Hey Digital",
    category: "Paid Acquisition",
    description: "Dedicated B2B SaaS paid search and paid social media buying paired with Grafit landing pages.",
    badge: "PAID MEDIA PARTNER",
  },
];

export const FUNDRAISING_MILESTONES = [
  { company: "Clay", amount: "$255M", round: "Series B Expansion, C & D", category: "GTM Data Platform", year: "2025–2026" },
  { company: "{callstack}", amount: "500M PLN", round: "Strategic Private Equity Acquisition", category: "React Native & AI Engineering", year: "2026" },
  { company: "Juicebox", amount: "$80M", round: "Series B", category: "AI Talent Intelligence", year: "2026" },
  { company: "Viktor", amount: "$75M", round: "Series A (Accel)", category: "AI Coworker", year: "2026" },
  { company: "Attention", amount: "$31M", round: "Series B", category: "Revenue AI", year: "2025" },
  { company: "Inven", amount: "€12.75M", round: "Series A", category: "Private Market AI", year: "2025" },
  { company: "Gentrace", amount: "$8M", round: "Series A", category: "LLM Evaluation", year: "2025" },
  { company: "EigenPal", amount: "$6M", round: "Seed (Y Combinator)", category: "Document AI", year: "2025" },
];
