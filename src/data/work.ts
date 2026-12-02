export interface CaseStudy {
  slug: string;
  brand: string;
  eyebrow: string;
  headline: string;
  summary: string;
  industry: string;
  services: string[];
  timeline: string;
  heroMetric: { value: string; label: string };
  secondaryMetrics: { value: string; label: string }[];
  mockupImage: string;
  challenge: string;
  solution: string;
  outcomes: string[];
  quote: {
    text: string;
    author: string;
    role: string;
  };
  isDemoShowcase?: boolean;
}

export interface ProjectItem {
  slug: string;
  name: string;
  category: "WordPress" | "Web Applications" | "E-commerce" | "Business Websites" | "Custom Software";
  summary: string;
  services: string[];
  resultMetric: string;
  mockupImage: string;
  featuredCaseStudy?: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "corporate-consulting-platform",
    brand: "Corporate Advisory Portal",
    eyebrow: "DEMO SHOWCASE // CUSTOM WORDPRESS + ACF PRO",
    headline: "Modular WordPress enterprise platform with 18 custom blocks.",
    summary:
      "Architecture specimen demonstrating how Pixvarse replaces bloated commercial themes with lightweight custom WordPress theme engineering, ACF Pro flexible blocks, and sub-second page delivery.",
    industry: "Corporate & Professional Services (Demo Showcase)",
    services: ["Custom WordPress Development", "Gutenberg & ACF Pro", "Technical SEO", "Speed Optimization"],
    timeline: "4–5 weeks reference scope",
    heroMetric: { value: "ACF + Core", label: "Modular custom block library without page-builder bloat" },
    secondaryMetrics: [
      { value: "18+ Blocks", label: "Reusable branded sections for internal marketing autonomy" },
      { value: "CLS 0.00", label: "Zero layout shift across desktop and mobile viewports" },
    ],
    mockupImage: "/assets/mockups/pixvarse-wordpress-corporate.svg",
    challenge:
      "Corporate marketing teams frequently inherit legacy WordPress sites weighed down by conflicting plugins, disorganized shortcodes, and slow mobile rendering that hurt search rankings.",
    solution:
      "Pixvarse designed a clean custom WordPress theme schema using Advanced Custom Fields and native Gutenberg controls, REST-filtered resource archives, and strict WebP/SVG asset optimization.",
    outcomes: [
      "18+ modular on-brand blocks allowing non-technical editors to compose new pages safely.",
      "Clean database schema and zero redundant frontend dependencies.",
      "Hardened security headers, nonce validation, and staging-safe update workflows.",
    ],
    quote: {
      text: "This reference showcase reflects Pixvarse's standard for custom WordPress engineering — replace with approved client case study notes in src/data/work.ts once ready.",
      author: "Pixvarse Engineering Note",
      role: "Architecture Specimen · Customizable Template",
    },
    isDemoShowcase: true,
  },
  {
    slug: "creative-agency-portfolio-platform",
    brand: "Agency & Business System",
    eyebrow: "DEMO SHOWCASE // ELEMENTOR PRO & DIVI 5",
    headline: "Systematized Elementor & Divi 5 visual builder architecture.",
    summary:
      "Architecture specimen showing how visual builders like Elementor Pro and Divi 5 can deliver agency-grade motion, clean global design presets, and fast mobile performance.",
    industry: "Creative Agencies & B2B Services (Demo Showcase)",
    services: ["Elementor Pro", "Divi & Divi 5 Development", "Responsive UI/UX", "White-Label Partner"],
    timeline: "2–3 weeks reference scope",
    heroMetric: { value: "Divi 5 Ready", label: "Clean preset systems and dynamic Theme Builder templates" },
    secondaryMetrics: [
      { value: "Zero Bloat", label: "Minimal third-party widget add-ons for safe long-term updates" },
      { value: "White-Label", label: "Structured for seamless agency team collaboration" },
    ],
    mockupImage: "/assets/mockups/pixvarse-elementor-divi.svg",
    challenge:
      "Default page-builder sites often suffer from inline style overrides, slow CSS/JS bundles, and inconsistent spacing across tablet and mobile breakpoints.",
    solution:
      "Pixvarse structures global color/type presets, Theme Builder single/archive loops bound cleanly to ACF Pro fields, and selectively prunes unused assets.",
    outcomes: [
      "Consistent visual rhythm across desktop, tablet, and compact phones.",
      "Marketing teams publish landing pages quickly while preserving layout integrity.",
      "Ready-to-scale architecture for white-label agency partnerships.",
    ],
    quote: {
      text: "Architecture specimen showing Pixvarse's systematized Elementor Pro and Divi 5 workflow.",
      author: "Pixvarse Engineering Note",
      role: "Visual Builder Specimen · Customizable Template",
    },
    isDemoShowcase: true,
  },
  {
    slug: "lifestyle-apparel-ecommerce-storefront",
    brand: "WooCommerce Storefront",
    eyebrow: "DEMO SHOWCASE // WOOCOMMERCE ENGINEERING",
    headline: "High-converting WooCommerce storefront with clean checkout UX.",
    summary:
      "Architecture specimen demonstrating responsive product discovery, Ajax catalog filtering, custom template overrides, and streamlined mobile checkout built cleanly on WooCommerce.",
    industry: "Retail & E-Commerce (Demo Showcase)",
    services: ["WooCommerce Development", "Custom Child Theme", "Checkout UX", "Technical SEO Schema"],
    timeline: "4 weeks reference scope",
    heroMetric: { value: "Mobile First", label: "Streamlined slide-out cart and low-friction checkout flow" },
    secondaryMetrics: [
      { value: "Clean Schema", label: "Structured Product & Offer JSON-LD for search visibility" },
      { value: "Safe Overrides", label: "Official WooCommerce hook architecture built for safe updates" },
    ],
    mockupImage: "/assets/mockups/pixvarse-woocommerce-store.svg",
    challenge:
      "Many WooCommerce sites bog down under unindexed catalog queries and multi-step checkouts that frustrate mobile shoppers.",
    solution:
      "Pixvarse implements clean child-theme template overrides, asynchronous Ajax variation filtering, lightweight slide-out carts, and server-level caching rules.",
    outcomes: [
      "Fast catalog browsing across attributes, sizes, and price ranges without full reloads.",
      "Gateway-ready checkout configured cleanly for regional and international payments.",
      "Update-safe codebase tested cleanly in staging before production pushes.",
    ],
    quote: {
      text: "Architecture specimen illustrating Pixvarse's custom WooCommerce engineering approach.",
      author: "Pixvarse Engineering Note",
      role: "E-Commerce Specimen · Customizable Template",
    },
    isDemoShowcase: true,
  },
  {
    slug: "modern-saas-analytics-interface",
    brand: "SaaS & Web Application",
    eyebrow: "DEMO SHOWCASE // REACT, NEXT.JS & TYPESCRIPT",
    headline: "Type-safe SaaS web application and interactive analytics UI.",
    summary:
      "Architecture specimen showcasing full-stack React, Next.js App Router, TypeScript strict mode, and responsive data visualization built cleanly for software teams.",
    industry: "Cloud Software & SaaS (Demo Showcase)",
    services: ["React & Next.js", "TypeScript Strict Mode", "UI/UX Architecture", "REST APIs"],
    timeline: "5–6 weeks reference scope",
    heroMetric: { value: "Strict TS", label: "Predictable typed components and SSR/SSG speed" },
    secondaryMetrics: [
      { value: "Accessible", label: "Keyboard-friendly tables, filters, and ARIA semantics" },
      { value: "Modular", label: "Design-token-driven component library for rapid feature scaling" },
    ],
    mockupImage: "/assets/mockups/pixvarse-saas-nextjs.svg",
    challenge:
      "Scaling SaaS products often suffer from fragmented UI patterns, sluggish data tables, and tight coupling between marketing sites and application shells.",
    solution:
      "Pixvarse architects clean TypeScript design systems on Next.js with searchable/sortable client interfaces, clean REST consumers, and optimized server rendering.",
    outcomes: [
      "Instant route transitions and clear visual hierarchy on data-dense views.",
      "Cleanly separated data layers ready for live REST or GraphQL backends.",
      "Full documentation for smooth internal engineering onboarding.",
    ],
    quote: {
      text: "Architecture specimen highlighting Pixvarse's React, Next.js, and TypeScript software engineering.",
      author: "Pixvarse Engineering Note",
      role: "Web Application Specimen · Customizable Template",
    },
    isDemoShowcase: true,
  },
  {
    slug: "logistics-fleet-management-system",
    brand: "Laravel & Operations Engine",
    eyebrow: "DEMO SHOWCASE // LARAVEL, APIS & AUTOMATION",
    headline: "Custom Laravel & REST API operations platform.",
    summary:
      "Architecture specimen illustrating normalized relational database design, role-based portals, webhook automation, and Inertia.js/React interfaces built around real business logic.",
    industry: "Logistics & Business Operations (Demo Showcase)",
    services: ["Laravel Development", "Custom Software", "REST APIs & Webhooks", "Database Architecture"],
    timeline: "6–8 weeks reference scope",
    heroMetric: { value: "Clean MVC", label: "Maintainable Laravel + MySQL/PostgreSQL operational backend" },
    secondaryMetrics: [
      { value: "RBAC Safe", label: "Granular role permissions and CSRF/SQLi/XSS protection" },
      { value: "Queue Ready", label: "Automated background jobs, webhooks, and status alerts" },
    ],
    mockupImage: "/assets/mockups/pixvarse-laravel-automation.svg",
    challenge:
      "Growing operations outgrow spreadsheets and generic SaaS tools, needing custom workflows, permission boundaries, and clean reporting dashboards.",
    solution:
      "Pixvarse engineers dedicated Laravel + Inertia/React monoliths with normalized SQL schemas, clean REST endpoints, and automated notification pipelines.",
    outcomes: [
      "Tailored workflows aligned cleanly with internal team roles.",
      "Reliable webhook and API integrations eliminating manual CSV exports.",
      "Clean Git codebase transferred with full client IP ownership.",
    ],
    quote: {
      text: "Architecture specimen demonstrating Pixvarse's Laravel backend and custom software craft.",
      author: "Pixvarse Engineering Note",
      role: "Custom Software Specimen · Customizable Template",
    },
    isDemoShowcase: true,
  },
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    slug: "corporate-consulting-platform",
    name: "Corporate Advisory & Consulting Portal",
    category: "WordPress",
    summary: "Demo Showcase: Custom WordPress theme with 18 reusable ACF Pro blocks, multi-attribute archive filtering, and strict Core Web Vitals optimization.",
    services: ["Custom WordPress", "ACF Pro", "Technical SEO"],
    resultMetric: "Flagship WordPress Showcase",
    mockupImage: "/assets/mockups/pixvarse-wordpress-corporate.svg",
    featuredCaseStudy: "/case-studies/corporate-consulting-platform",
  },
  {
    slug: "modern-saas-analytics-interface",
    name: "B2B SaaS Metrics & Insights Dashboard",
    category: "Web Applications",
    summary: "Demo Showcase: Responsive React, Next.js, and TypeScript dashboard featuring filterable tables, clean tokens, and REST API readiness.",
    services: ["Next.js", "TypeScript", "UI/UX Systems"],
    resultMetric: "React / Next.js Showcase",
    mockupImage: "/assets/mockups/pixvarse-saas-nextjs.svg",
    featuredCaseStudy: "/case-studies/modern-saas-analytics-interface",
  },
  {
    slug: "creative-agency-portfolio-platform",
    name: "Digital Design Studio Showpiece",
    category: "Business Websites",
    summary: "Demo Showcase: Editorial studio website built cleanly with systematized Elementor Pro templates and lean motion choreography.",
    services: ["Elementor Pro", "Responsive UI", "Performance"],
    resultMetric: "Elementor Pro Showcase",
    mockupImage: "/assets/mockups/pixvarse-elementor-divi.svg",
    featuredCaseStudy: "/case-studies/creative-agency-portfolio-platform",
  },
  {
    slug: "logistics-fleet-management-system",
    name: "Logistics Dispatch & Operations System",
    category: "Custom Software",
    summary: "Demo Showcase: Scalable Laravel and Inertia.js operational platform managing role-based dispatch workflows and API integrations.",
    services: ["Laravel", "REST APIs", "MySQL"],
    resultMetric: "Laravel Backend Showcase",
    mockupImage: "/assets/mockups/pixvarse-laravel-automation.svg",
    featuredCaseStudy: "/case-studies/logistics-fleet-management-system",
  },
  {
    slug: "lifestyle-apparel-ecommerce-storefront",
    name: "Lifestyle Apparel & Goods Storefront",
    category: "E-commerce",
    summary: "Demo Showcase: Custom WooCommerce storefront featuring Ajax product filtering, tailored product UX, and streamlined mobile checkout.",
    services: ["WooCommerce", "Custom Theme", "Checkout UX"],
    resultMetric: "WooCommerce Showcase",
    mockupImage: "/assets/mockups/pixvarse-woocommerce-store.svg",
    featuredCaseStudy: "/case-studies/lifestyle-apparel-ecommerce-storefront",
  },
  {
    slug: "real-estate-properties-showcase",
    name: "Prime Property Portfolio & Directory",
    category: "WordPress",
    summary: "Demo Showcase: Custom WordPress directory built on Divi & Divi 5 architecture with custom post types and structured location filtering.",
    services: ["Divi 5", "WordPress CPT", "Technical SEO"],
    resultMetric: "Divi 5 Showcase",
    mockupImage: "/assets/mockups/pixvarse-elementor-divi.svg",
    featuredCaseStudy: "/case-studies/corporate-consulting-platform",
  },
];

export const CLIENT_SEGMENTS = [
  {
    category: "Direct Business Websites",
    summary: "Fast, conversion-focused corporate websites and WooCommerce storefronts engineered directly under founder leadership.",
    brands: ["Corporate Portals", "Service Businesses", "WooCommerce Retail", "Consulting Firms"],
    caseStudyHref: "/services/wordpress-development",
  },
  {
    category: "Digital & Creative Agency Partners",
    summary: "Dependable white-label engineering translating Figma designs into clean WordPress, Elementor Pro, Divi 5, or Next.js builds.",
    brands: ["White-Label WordPress", "Elementor Pro Systems", "Divi 5 Child Themes", "Figma-to-Code"],
    caseStudyHref: "/services/elementor-divi-development",
  },
  {
    category: "SaaS, Startups & Custom Software",
    summary: "Tailored Next.js, React, TypeScript, Laravel, and API automation architectures built for businesses scaling cleanly.",
    brands: ["SaaS Marketing Sites", "Next.js & React Apps", "Laravel Portals", "AI & API Bridges"],
    caseStudyHref: "/services/website-development",
  },
];
