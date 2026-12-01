export interface CaseStudy {
  slug: string;
  brand: string;
  category: string;
  tags: string[];
  headline: string;
  summary: string;
  themeColor: "indigo" | "violet" | "emerald" | "charcoal" | "magenta";
  metrics: { value: string; label: string }[];
  quote: {
    text: string;
    author: string;
    role: string;
  };
  intro: string;
  meetClient: string;
  challenge: string;
  solution: string[];
  outcome: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "callstack",
    brand: "{callstack}",
    category: "Developer Tools & AI Engineering",
    tags: ["WEB DESIGN", "WEBFLOW ENTERPRISE", "DESIGN SYSTEM"],
    headline:
      "6 weeks. 176% more conversions. A component-based build for Callstack that drives growth.",
    summary:
      "Rebuilding a global React Native and AI engineering leader's digital flagship in 6 weeks with 208 reusable components.",
    themeColor: "indigo",
    metrics: [
      { value: "176%", label: "Conversion rate boost" },
      { value: "208", label: "Reusable components powering a scalable design system" },
      { value: "34 → 90", label: "Mobile Lighthouse score improvement" },
    ],
    quote: {
      text: "Thanks to Grafit, our site finally scales with us. The component-based system and clear documentation mean our marketing team can spin up new pages in hours. I'd recommend them to any tech company that wants to move fast without compromising on quality.",
      author: "Mike Grabowski",
      role: "Founder & CTO at Callstack",
    },
    intro:
      "Callstack needed a digital flagship matching their standing as a global React Native and AI engineering consultancy—and a CMS system their marketing team could iterate on daily.",
    meetClient:
      "Callstack partners with enterprise engineering organizations worldwide to architect cross-platform mobile and AI software products.",
    challenge:
      "Their previous website suffered from slow mobile performance (34 Lighthouse score), fragmented templates, and engineering bottlenecks whenever marketing needed a new landing page.",
    solution: [
      "Audited conversion drop-offs across enterprise service and open-source pages.",
      "Designed a crisp dark/light technical design system with 208 modular Figma and Webflow components.",
      "Migrated content seamlessly with zero SEO loss and boosted mobile Lighthouse from 34 to 90+.",
    ],
    outcome:
      "Within weeks of launch, Callstack achieved a 176% conversion rate increase and enabled non-technical marketers to launch campaign pages in hours.",
  },
  {
    slug: "viktor",
    brand: "viktor",
    category: "AI Coworker / SaaS",
    tags: ["WEB DESIGN", "ADS", "CRO"],
    headline:
      "viktor.com: growth design from viral launch to $75M Series A",
    summary:
      "One embedded team for the website, dedicated landing pages, and paid ad creative—driving +75% sales-form conversion.",
    themeColor: "violet",
    metrics: [
      { value: "+75%", label: "Higher sales-form conversion" },
      { value: "+88%", label: "More traffic driven toward signup" },
      { value: "$75M", label: "Series A milestone supported" },
    ],
    quote: {
      text: "Grafit is the only agency I know that can handle the full web & growth design stack — landing pages, ads, emails design.",
      author: "Fryderyk Wiatrowski",
      role: "Co-founder at Viktor.com",
    },
    intro:
      "As Viktor scaled rapidly from viral AI launch into enterprise adoption, their website and paid acquisition needed to move in lockstep.",
    meetClient:
      "Viktor builds AI coworkers that integrate directly into modern workplace channels to automate cross-functional operations.",
    challenge:
      "Paid social traffic was outgrowing early landing pages, creating friction between ad promises and product onboarding.",
    solution: [
      "Unified brand positioning across homepage, product tour, and paid landing flows.",
      "Launched continuous CRO tests on hero messaging and interactive sales forms.",
      "Shipped high-velocity ad creative sprints directly aligned with landing page hooks.",
    ],
    outcome:
      "Sales-form conversion jumped +75% and high-intent traffic toward signup grew +88% ahead of their $75M Series A announcement.",
  },
  {
    slug: "gentrace",
    brand: "gentrace",
    category: "AI Evaluation & Observability",
    tags: ["BRANDING", "WEB DESIGN", "CRO"],
    headline:
      "Gentrace’s Series A brand transformation drove 3× more demos in 6 weeks",
    summary:
      "Repositioning an AI evaluation platform for enterprise AI teams with crisp product storytelling and funnel clarity.",
    themeColor: "emerald",
    metrics: [
      { value: "3×", label: "More qualified demos in 6 weeks" },
      { value: "$8M", label: "Series A launch milestone" },
      { value: "6 wks", label: "Brand + website sprint" },
    ],
    quote: {
      text: "Grafit translated deeply technical LLM evaluation workflows into a crisp story that enterprise engineering leaders immediately understood.",
      author: "Doug Safreno",
      role: "Co-founder at Gentrace",
    },
    intro:
      "Ahead of their Series A announcement, Gentrace needed an elevated brand and high-converting web platform tailored for engineering VPs.",
    meetClient:
      "Gentrace helps AI engineering teams test, evaluate, and observe generative AI pipelines in production.",
    challenge:
      "Complex evaluation primitives were buried in dense copy, slowing down demo conversion from organic and outbound traffic.",
    solution: [
      "Crafted visual product diagrams turning trace/eval workflows into scannable UI blocks.",
      "Rebuilt information architecture around buyer use cases and enterprise trust.",
      "Streamlined demo booking path with clear social proof and benchmark data.",
    ],
    outcome:
      "Qualified demo requests tripled within six weeks of the Series A brand and site rollout.",
  },
  {
    slug: "jace-ai",
    brand: "Juicebox",
    category: "AI Recruiting & Talent Intelligence",
    tags: ["AD DESIGN", "LANDING PAGES", "MOTION"],
    headline:
      "From strong product to category dominance: 50 ads in two weeks",
    summary:
      "High-velocity creative sprint and conversion landing architecture supporting rapid enterprise adoption and $80M Series B momentum.",
    themeColor: "magenta",
    metrics: [
      { value: "50", label: "Ad variants shipped in 2 weeks" },
      { value: "$80M", label: "Series B growth stage" },
      { value: "2.8×", label: "Paid social CTR improvement" },
    ],
    quote: {
      text: "Shipping 50 crisp, on-brand ad variants in two weeks let us test five new positioning angles without sacrificing visual quality.",
      author: "Growth Team",
      role: "AI Talent Platform",
    },
    intro:
      "Category leaders win paid feeds through creative velocity and sharp product framing—not repetitive static templates.",
    meetClient:
      "An AI-native recruiting intelligence platform trusted by fast-scaling talent teams.",
    challenge:
      "Creative fatigue on LinkedIn and Meta was driving up acquisition costs during an aggressive hiring and pipeline push.",
    solution: [
      "Produced 50 modular static, carousel, and motion ad creatives across 5 ICP pain points.",
      "Paired top campaign clusters with focused conversion landing pages.",
      "Established a reusable Figma ad system for rapid weekly refreshes.",
    ],
    outcome:
      "Unlocked fresh winning ad hooks in days, slashing cost-per-qualified-lead while scaling spend.",
  },
  {
    slug: "icproject",
    brand: "IC Project",
    category: "B2B Project Management SaaS",
    tags: ["WEB DESIGN", "WEBFLOW", "GROWTH"],
    headline:
      "A component system that lets marketing ship new pages fast.",
    summary:
      "Transforming a multi-market B2B SaaS website into a modular conversion engine with localized campaign agility.",
    themeColor: "charcoal",
    metrics: [
      { value: "3.2×", label: "Faster campaign page shipping" },
      { value: "+64%", label: "Trial signup conversion lift" },
      { value: "120+", label: "Modular blocks deployed" },
    ],
    quote: {
      text: "Our marketing team went from waiting weeks for page updates to launching tailored vertical campaigns in a single afternoon.",
      author: "Michał Szczepaniak",
      role: "Head of Growth at IC Project",
    },
    intro:
      "IC Project needed a scalable digital architecture to communicate complex project management workflows clearly across multiple industries.",
    meetClient:
      "IC Project delivers collaborative project, resource, and financial management software for mid-market teams.",
    challenge:
      "Rigid legacy templates prevented the growth team from running vertical-specific landing tests.",
    solution: [
      "Built a clean modular design system with interactive product feature previews.",
      "Restructured pricing and trial flows to reduce friction.",
      "Delivered comprehensive Webflow component documentation for internal editors.",
    ],
    outcome:
      "Marketing shipping velocity increased 3.2× alongside a 64% lift in qualified trial signups.",
  },
];

export interface ProjectItem {
  slug: string;
  name: string;
  headline: string;
  deliverables: string[];
  industry: string;
  year: string;
  summary: string;
  impact: string;
  accent: string;
}

export const PROJECTS_LIST: ProjectItem[] = [
  {
    slug: "grid",
    name: "Grid",
    headline: "Visual identity & high-converting SaaS web architecture for Grid",
    deliverables: ["Web Design", "Design System", "Webflow"],
    industry: "FinTech / Spreadsheets",
    year: "2026",
    summary: "Modernized product storytelling and interactive calculation blocks for financial modeling teams.",
    impact: "+54% demo pipeline",
    accent: "#6366F1",
  },
  {
    slug: "frontal",
    name: "Frontal",
    headline: "A new website for Frontal, migrated and scaled without losing momentum",
    deliverables: ["Web Design", "Migration", "SEO"],
    industry: "Enterprise AI",
    year: "2026",
    summary: "66+ pages and templates rebuilt with zero SEO drop and instant marketing publishing.",
    impact: "66 pages in 7 wks",
    accent: "#EC4899",
  },
  {
    slug: "attention",
    name: "Attention",
    headline: "Category-defining web platform for AI revenue intelligence",
    deliverables: ["Web Design", "Motion", "CRO"],
    industry: "RevOps AI",
    year: "2025",
    summary: "Supported Attention's Series B momentum with crisp interactive product walkthroughs.",
    impact: "2.1× demo lift",
    accent: "#818CF8",
  },
  {
    slug: "oneleet",
    name: "Oneleet",
    headline: "New website and CRO engine for security-first compliance",
    deliverables: ["Web Design", "Ad Design", "CRO"],
    industry: "Cybersecurity / SOC 2",
    year: "2025",
    summary: "Turned complex compliance automation into a clear visual journey with high-intent conversion paths.",
    impact: "+92% qualified leads",
    accent: "#10B981",
  },
  {
    slug: "scalestack",
    name: "Scalestack",
    headline: "New website for the #1 Clay & GTM automation agency going upmarket",
    deliverables: ["Branding", "Web Design", "Webflow"],
    industry: "GTM Engineering",
    year: "2025",
    summary: "Elevated enterprise positioning and interactive workflow architecture.",
    impact: "2.5× enterprise inquiries",
    accent: "#F59E0B",
  },
  {
    slug: "mustakbal",
    name: "Mustakbal",
    headline: "Clean architectural web experience for next-gen venture studio",
    deliverables: ["Branding", "Web Design", "Development"],
    industry: "Venture & Tech",
    year: "2025",
    summary: "Bilingual editorial layout pairing Swiss precision with fluid micro-interactions.",
    impact: "98 Lighthouse score",
    accent: "#6366F1",
  },
  {
    slug: "eigenpal",
    name: "EigenPal",
    headline: "YC-backed document AI launch website & growth system",
    deliverables: ["Web Design", "Product Visuals", "CRO"],
    industry: "Document AI (YC)",
    year: "2025",
    summary: "Launched crisp developer and enterprise landing experiences supporting their $6M seed milestone.",
    impact: "$6M Seed supported",
    accent: "#A855F7",
  },
  {
    slug: "medisensonic",
    name: "Medisensonic",
    headline: "Medical hardware & deep-tech investor and product showcase",
    deliverables: ["Web Design", "3D Visuals", "Webflow"],
    industry: "MedTech",
    year: "2024",
    summary: "Translated sensor hardware breakthroughs into an intuitive digital narrative.",
    impact: "3× investor engagement",
    accent: "#06B6D4",
  },
  {
    slug: "playmore",
    name: "Playmore",
    headline: "High-energy interactive consumer & creator web platform",
    deliverables: ["Motion", "Web Design", "Frontend"],
    industry: "Creator Tech",
    year: "2024",
    summary: "Smooth scroll choreography and bold typographic hierarchy.",
    impact: "+68% session duration",
    accent: "#EC4899",
  },
  {
    slug: "popcorn",
    name: "Popcorn",
    headline: "Playful yet high-converting SaaS launch & paid creative kit",
    deliverables: ["Branding", "Ad Design", "Webflow"],
    industry: "Product Analytics",
    year: "2025",
    summary: "Built cohesive product launch video loops, social ads, and modular landing pages.",
    impact: "40+ launch assets",
    accent: "#F97316",
  },
  {
    slug: "quarterhill",
    name: "Quarterhill",
    headline: "Enterprise intelligence & mobility systems web modernization",
    deliverables: ["Webflow Enterprise", "Migration", "UX"],
    industry: "Enterprise Mobility",
    year: "2025",
    summary: "Consolidated multi-subsidiary web properties into one fast, accessible design system.",
    impact: "450+ pages migrated",
    accent: "#3B82F6",
  },
  {
    slug: "revenuebase",
    name: "RevenueBase",
    headline: "B2B data accuracy platform repositioned for enterprise GTM teams",
    deliverables: ["Web Design", "SEO", "CRO"],
    industry: "B2B Data",
    year: "2025",
    summary: "Created high-intent data comparison pages and interactive ROI estimators.",
    impact: "+81% organic demos",
    accent: "#10B981",
  },
  {
    slug: "suppmatch",
    name: "Suppmatch",
    headline: "AI health-tech marketplace UX and rapid conversion landing pages",
    deliverables: ["Web Design", "Ads", "Webflow"],
    industry: "HealthTech AI",
    year: "2025",
    summary: "Clear buyer matching flow built for mobile-first paid acquisition.",
    impact: "+49% signup completion",
    accent: "#818CF8",
  },
];

export type ClientSegment = "Startups" | "Scaleup" | "Enterprise" | "Consulting";

export interface ClientDirectoryItem {
  name: string;
  segment: ClientSegment;
  industry: string;
  description: string;
  scope: string[];
  href?: string;
}

export const CLIENTS_DIRECTORY: ClientDirectoryItem[] = [
  { name: "Callstack", segment: "Enterprise", industry: "Developer Tools", description: "Global React Native & AI engineering consultancy.", scope: ["Web Design", "Webflow Enterprise"], href: "/case-studies/callstack" },
  { name: "Viktor", segment: "Scaleup", industry: "AI Coworker", description: "AI workplace automation platform backed by Accel.", scope: ["Web Design", "Ads", "CRO"], href: "/case-studies/viktor" },
  { name: "Clay", segment: "Enterprise", industry: "GTM Data Platform", description: "Creative data enrichment and automated outbound workflows.", scope: ["Web Growth", "Landing Pages"], href: "/fundraising" },
  { name: "Juicebox", segment: "Scaleup", industry: "AI Recruiting", description: "PeopleGPT talent search engine powering modern recruiting teams.", scope: ["Ad Creative", "Landing Pages"], href: "/case-studies/jace-ai" },
  { name: "Attention", segment: "Scaleup", industry: "Revenue AI", description: "AI sales assistant automating CRM hygiene and call intelligence.", scope: ["Web Design", "Motion"], href: "/projects/attention" },
  { name: "Oneleet", segment: "Scaleup", industry: "Cybersecurity", description: "All-in-one SOC 2, penetration testing, and security compliance.", scope: ["Web Design", "CRO", "Ads"], href: "/projects/oneleet" },
  { name: "Gentrace", segment: "Startups", industry: "AI Evaluation", description: "Testing and observability platform for production LLM apps.", scope: ["Branding", "Web Design"], href: "/case-studies/gentrace" },
  { name: "EigenPal", segment: "Startups", industry: "Document AI", description: "YC-backed intelligent document processing for enterprise ops.", scope: ["Web Design", "Product UI"], href: "/projects/eigenpal" },
  { name: "Inven", segment: "Scaleup", industry: "M&A AI", description: "AI-native deal sourcing platform for private market investors.", scope: ["Web Growth", "Design System"] },
  { name: "IC Project", segment: "Scaleup", industry: "Work Management", description: "Modular B2B project and finance management SaaS.", scope: ["Web Design", "Webflow"], href: "/case-studies/icproject" },
  { name: "Frontal", segment: "Startups", industry: "AI Operations", description: "Next-generation operational intelligence platform.", scope: ["Migration", "Web Design"], href: "/projects/frontal" },
  { name: "Scalestack", segment: "Consulting", industry: "GTM Agency", description: "Premier Clay & revenue automation partner.", scope: ["Branding", "Webflow"], href: "/projects/scalestack" },
  { name: "RevenueBase", segment: "Scaleup", industry: "B2B Data", description: "Verified B2B contact and firmographic intelligence database.", scope: ["SEO", "CRO", "Web Design"], href: "/projects/revenuebase" },
  { name: "Quarterhill", segment: "Enterprise", industry: "Intelligent Mobility", description: "Publicly traded ITS and tolling technology leader.", scope: ["Webflow Enterprise", "Migration"], href: "/projects/quarterhill" },
  { name: "Agenus", segment: "Enterprise", industry: "Biotech", description: "Immuno-oncology clinical research pioneer.", scope: ["Web Design", "Architecture"] },
  { name: "Grid", segment: "Scaleup", industry: "FinTech SaaS", description: "Spreadsheet-powered calculation and modeling engine.", scope: ["Web Design", "Design System"], href: "/projects/grid" },
  { name: "Sturdy", segment: "Startups", industry: "Customer Intelligence", description: "AI platform turning customer support signals into retention insights.", scope: ["Web Design", "Webflow"] },
  { name: "Nurosym", segment: "Scaleup", industry: "HealthTech", description: "Clinically validated neuromodulation wearable technology.", scope: ["CRO", "Landing Pages"] },
  { name: "Medisensonic", segment: "Startups", industry: "MedTech", description: "Non-invasive diagnostic medical hardware.", scope: ["Web Design", "3D Visuals"], href: "/projects/medisensonic" },
  { name: "Mustakbal", segment: "Consulting", industry: "Venture Studio", description: "Strategic venture builder and advisory group.", scope: ["Branding", "Webflow"], href: "/projects/mustakbal" },
  { name: "Popcorn", segment: "Startups", industry: "Analytics", description: "Self-serve product telemetry for growing software teams.", scope: ["Branding", "Ads"], href: "/projects/popcorn" },
  { name: "Playmore", segment: "Startups", industry: "Creator SaaS", description: "Interactive media publishing toolkit.", scope: ["Motion", "Web Design"], href: "/projects/playmore" },
  { name: "Suppmatch", segment: "Startups", industry: "Health AI", description: "Personalized wellness intelligence platform.", scope: ["Web Design", "Ads"], href: "/projects/suppmatch" },
  { name: "FletchPMM", segment: "Consulting", industry: "Product Marketing", description: "B2B SaaS positioning and homepage messaging consultancy.", scope: ["Partner Ecosystem", "Webflow"] },
  { name: "Valueships", segment: "Consulting", industry: "Pricing Strategy", description: "Monetization and pricing architecture advisory for SaaS.", scope: ["Web Design", "CRO"] },
  { name: "Scalerrs", segment: "Consulting", industry: "SaaS SEO", description: "Organic acquisition agency for B2B software leaders.", scope: ["Webflow", "SEO Templates"] },
  { name: "Hey Digital", segment: "Consulting", industry: "Paid Acquisition", description: "Performance marketing partner for high-growth SaaS.", scope: ["Landing Pages", "Ad Creative"] },
  { name: "Verbatim Labs", segment: "Consulting", industry: "Content Engine", description: "Founder-led organic content systems.", scope: ["Web Design", "Brand"] },
];
