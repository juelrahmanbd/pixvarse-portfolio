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
  "Write clean, maintainable code over quick shortcuts.",
  "Treat design craft, speed, and accessibility with equal rigor.",
  "Communicate transparently with direct engineering ownership.",
  "Keep learning across WordPress Core, React, Next.js, and Laravel.",
];

export const JOB_ROLES: JobRole[] = [
  {
    slug: "wordpress-engineer",
    title: "Senior WordPress Engineer",
    type: "PROJECT / FULL-TIME COLLABORATION",
    salary: "Competitive · Experience-Based",
    location: "DHAKA, BANGLADESH / REMOTE",
    postedAt: "Open Collaborations",
    intro:
      "At Pixvarse, WordPress is engineered like real software. Join our team in Dhaka or remotely to craft custom Gutenberg/ACF Pro themes, clean Elementor & Divi 5 builds, WooCommerce platforms, and hardened security setups.",
    responsibilities: [
      "Build bespoke WordPress themes and reusable Gutenberg / ACF Pro blocks from Figma specs.",
      "Systematize Elementor Pro, Divi, and Divi 5 websites with strict Core Web Vitals targets.",
      "Develop custom plugins, WooCommerce hooks, REST integrations, and staging-safe updates.",
    ],
    requirements: [
      "Strong command of PHP, WordPress Core hooks/filters, ACF Pro, WooCommerce, and CSS/JS.",
      "Experience building responsive, accessible sites without bloated third-party plugin stacks.",
      "Clear Git workflow and attention to cross-browser responsive fidelity.",
    ],
    benefits: [
      "Direct collaboration with Founder & CEO Juel Rahman on international client and agency builds.",
      "Flexible hybrid/remote cadence from Dhaka, Bangladesh.",
    ],
    process: [
      "01. Portfolio & Git code sample review",
      "02. Technical WordPress architecture call",
      "03. Practical implementation walkthrough",
    ],
  },
  {
    slug: "fullstack-developer",
    title: "Full-Stack Web Developer (Next.js / Laravel)",
    type: "PROJECT / FULL-TIME COLLABORATION",
    salary: "Competitive · Experience-Based",
    location: "DHAKA, BANGLADESH / REMOTE",
    postedAt: "Open Collaborations",
    intro:
      "Architect modern React, Next.js, TypeScript, and Laravel applications for growing businesses and SaaS teams partnering with Pixvarse.",
    responsibilities: [
      "Develop accessible, strict TypeScript frontends with Next.js App Router and Tailwind CSS.",
      "Build maintainable Laravel APIs, database schemas (MySQL/PostgreSQL), and webhook bridges.",
      "Collaborate on security hardening, Core Web Vitals optimization, and clean production deployments.",
    ],
    requirements: [
      "Practical production experience in React, Next.js, TypeScript, and Laravel/PHP.",
      "Strong understanding of relational database design and RESTful API integration.",
    ],
    benefits: [
      "Ownership across real production platforms rather than rigid assembly-line tasks.",
      "Opportunity to learn AI integration and technical SEO alongside full-stack delivery.",
    ],
    process: [
      "01. GitHub/portfolio review",
      "02. Full-stack technical conversation",
      "03. Collaboration trial sprint",
    ],
  },
  {
    slug: "senior-web-designer",
    title: "UI/UX & Web Designer",
    type: "PROJECT / COLLABORATION",
    salary: "Competitive · Experience-Based",
    location: "DHAKA, BANGLADESH / REMOTE",
    postedAt: "Open Collaborations",
    intro:
      "Design clear, conversion-focused Figma websites, corporate design systems, WooCommerce storefronts, and SaaS interfaces built directly for clean code handoff.",
    responsibilities: [
      "Translate business goals into structured wireframes, responsive layouts, and Figma design systems.",
      "Collaborate closely with WordPress and Next.js engineers so live builds match visual intent faithfully.",
    ],
    requirements: [
      "Strong portfolio of business websites, e-commerce, and SaaS UI systems in Figma.",
      "Solid grasp of grid discipline, typography hierarchy, and mobile usability.",
    ],
    benefits: [
      "Your designs are implemented cleanly with genuine engineering respect — never butchered.",
      "Flexible Dhaka or remote collaboration model.",
    ],
    process: [
      "01. Figma portfolio walkthrough",
      "02. Product & UI critique chat",
      "03. Initial design collaboration",
    ],
  },
  {
    slug: "growth-expert",
    title: "Technical SEO & CRO Specialist",
    type: "PROJECT / COLLABORATION",
    salary: "Competitive · Experience-Based",
    location: "DHAKA, BANGLADESH / REMOTE",
    postedAt: "Open Collaborations",
    intro:
      "Lead technical SEO audits, WordPress schema optimization, Core Web Vitals remediation, and landing-page conversion improvements for Pixvarse clients.",
    responsibilities: [
      "Audit crawlability, JSON-LD schema, canonical hygiene, and internal linking across WordPress & Next.js sites.",
      "Partner with engineers to optimize LCP, CLS, and form conversion rates.",
    ],
    requirements: [
      "Hands-on command of Google Search Console, schema markup, and WordPress SEO architecture.",
      "Understanding of conversion copywriting and landing page user flows.",
    ],
    benefits: [
      "Direct technical execution — SEO improvements are shipped cleanly into code.",
      "Flexible international schedule.",
    ],
    process: [
      "01. Audit sample & intro",
      "02. Technical SEO walkthrough",
      "03. Onboarding with Pixvarse leadership",
    ],
  },
];

export const MANIFESTO_SECTIONS = [
  {
    id: "problem",
    label: "01 // WHY PIXVARSE EXISTS",
    heading: "Great businesses shouldn’t be held back by slow, bloated websites.",
    paragraphs: [
      "Too many companies launch on brittle page-builder templates stuffed with thirty conflicting plugins — slow on mobile, fragile to update, and difficult for search engines to parse cleanly.",
      "Equally frustrating are multi-layer agencies where feedback passes through account managers who never touch a line of code.",
      "Pixvarse was built in Dhaka, Bangladesh by Founder & CEO Juel Rahman to replace agency bureaucracy with direct, senior-led web and software engineering.",
    ],
  },
  {
    id: "wordpress-craft",
    label: "02 // WORDPRESS ENGINEERED PROPERLY",
    heading: "WordPress is our flagship craft — treated as serious software.",
    paragraphs: [
      "When built properly, WordPress is unmatched in editorial ownership, flexibility, and SEO capability. Whether through bespoke Gutenberg/ACF Pro custom themes, systematized Elementor Pro and Divi 5 builds, or tailored WooCommerce stores, our standard stays identical: clean code, lean assets, hardened security.",
      "Paired with full-stack Next.js, React, TypeScript, and Laravel capabilities, we choose the exact right architecture for your business — never forcing every problem into the wrong tool.",
    ],
  },
  {
    id: "partnership",
    label: "03 // LONG-TERM PARTNERSHIP",
    heading: "Clean code ownership and dependable post-launch care.",
    paragraphs: [
      "Every Pixvarse client receives clean version-controlled deliverables, clear documentation, and straightforward ongoing support for maintenance, security updates, migrations, and technical SEO.",
      "From Dhaka to global partner agencies and ambitious companies worldwide, our commitment is reliable execution that earns long-term trust.",
    ],
  },
];

export const PARTNERS_LIST = [
  {
    name: "Creative & Design Agencies",
    category: "White-Label Engineering Partner",
    description:
      "We turn your Figma and Adobe XD designs into clean custom WordPress, Elementor Pro, Divi 5, WooCommerce, or Next.js builds matching your exact quality bar.",
    badge: "AGENCY PARTNER",
  },
  {
    name: "WordPress & Visual Builders",
    category: "Core Ecosystem Specialization",
    description:
      "Deep production fluency across WordPress Core, ACF Pro, Gutenberg, Elementor Pro, Divi & Divi 5, and WooCommerce architectures.",
    badge: "FLAGSHIP STACK",
  },
  {
    name: "Modern JavaScript & PHP Stack",
    category: "Full-Stack Software Engineering",
    description:
      "React, Next.js App Router, TypeScript strict mode, Laravel MVC, MySQL, PostgreSQL, and clean RESTful API integrations.",
    badge: "CUSTOM SOFTWARE",
  },
  {
    name: "Hosting, Cloud & Performance",
    category: "Deployment & Technical SEO",
    description:
      "Clean CI/CD workflows via GitHub, Hostinger, Cloudflare DNS, Core Web Vitals optimization, and zero-downtime site migrations.",
    badge: "INFRASTRUCTURE",
  },
];

export const STARTUP_SOLUTIONS_TRACKS = [
  {
    track: "MVP & Launch Websites",
    scope: "Custom WordPress / Next.js",
    deliverable: "Conversion-ready launch site + clean UI system",
    focus: "Business Websites & SaaS",
    readiness: "Fast turnaround with clean code ownership",
  },
  {
    track: "Custom Web Applications",
    scope: "React + Next.js + Laravel",
    deliverable: "Tailored dashboards, portals & REST APIs",
    focus: "Custom Software & SaaS",
    readiness: "Built cleanly around proprietary business logic",
  },
  {
    track: "E-Commerce Launch",
    scope: "WooCommerce Engineering",
    deliverable: "Custom storefront, product UX & gateway setup",
    focus: "E-Commerce & Retail",
    readiness: "Mobile-first checkout & Product schema ready",
  },
  {
    track: "Modernization & Migration",
    scope: "Speed + 301 SEO + Security",
    deliverable: "Upgrade bloated legacy sites into clean builds",
    focus: "Growing Companies",
    readiness: "Zero-downtime transition preserving SEO equity",
  },
];
