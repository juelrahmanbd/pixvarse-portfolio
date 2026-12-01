export const HERO_DATA = {
  eyebrow: "PIXVARSE — DIGITAL DEVELOPMENT & WORDPRESS AGENCY",
  headline: "Built for teams scaling on the web.",
  subheadline:
    "We architect flagship WordPress platforms, custom web applications, software systems, and conversion-focused growth engines — direct senior execution from Dhaka to the world.",
  ctaLabel: "Let’s build together",
  ctaHref: "/contact",
  annotations: [
    { label: "WordPress Flagship", x: 23, y: 27, stemH: 38, href: "/services/wordpress-development" },
    { label: "Custom Web & Software", x: 45, y: 12, stemH: 40, href: "/services/website-development" },
    { label: "SEO, CRO & Growth", x: 69, y: 16, stemH: 36, href: "/services/seo-optimization" },
  ],
};

export const TRUSTED_LOGOS_GRID = {
  row1: [
    { name: "WordPress", logoSrc: "/assets/logos/tech/wordpress.svg", badge: "FLAGSHIP CORE", href: "/services/wordpress-development", type: "service" as const },
    { name: "Elementor Pro", logoSrc: "/assets/logos/tech/elementor.svg", badge: "VISUAL BUILDER", href: "/services/elementor-divi-development", type: "service" as const },
    { name: "CORE TECHNOLOGY STACK & CAPABILITIES", logoSrc: "", badge: "", href: "/services", type: "label" as const },
    { name: "Divi 5", logoSrc: "/assets/logos/tech/divi5.svg", badge: "THEME SYSTEMS", href: "/services/elementor-divi-development", type: "service" as const },
    { name: "WooCommerce", logoSrc: "/assets/logos/tech/woocommerce.svg", badge: "E-COMMERCE", href: "/services/woocommerce-development", type: "service" as const },
  ],
  row2: [
    { name: "Next.js", logoSrc: "/assets/logos/tech/nextjs.svg", badge: "MODERN WEB", href: "/services/website-development", type: "service" as const },
    { name: "React", logoSrc: "/assets/logos/tech/react.svg", badge: "UI SYSTEMS", href: "/services/web-design", type: "service" as const },
    { name: "Laravel", logoSrc: "/assets/logos/tech/laravel.svg", badge: "CUSTOM SAAS", href: "/services/website-development", type: "service" as const },
    { name: "TypeScript", logoSrc: "/assets/logos/tech/typescript.svg", badge: "TYPE-SAFE", href: "/services/website-development", type: "service" as const },
    { name: "Tailwind CSS", logoSrc: "/assets/logos/tech/tailwind.svg", badge: "DESIGN TOKENS", href: "/services/web-design", type: "service" as const },
    { name: "Technical SEO", logoSrc: "/assets/logos/tech/technical-seo.svg", badge: "SEARCH & SPEED", href: "/services/seo-optimization", type: "service" as const },
  ],
};

export const WHO_WE_ARE_DATA = {
  eyebrow: "WHAT WE ENGINEER",
  headline: "Your dedicated web & software partner.",
  statementParts: [
    { type: "text" as const, content: "We build your " },
    { type: "highlight" as const, content: "WordPress platform", href: "/services/wordpress-development" },
    { type: "text" as const, content: ", engineer " },
    { type: "highlight" as const, content: "custom web & SaaS", href: "/services/website-development" },
    { type: "text" as const, content: ", and tune " },
    { type: "highlight" as const, content: "SEO + conversions", href: "/services/seo-optimization" },
    { type: "text" as const, content: " with clean maintainable code from launch onward." },
  ],
};

export const SERVICES_BENTO = [
  {
    id: "wordpress-flagship",
    title: "Flagship WordPress Engineering",
    description: "Custom themes, Gutenberg & ACF Pro, Elementor, Divi 5, WooCommerce, and speed hardening.",
    ctaLabel: "Explore WordPress",
    href: "/services/wordpress-development",
    mockupType: "before-after" as const,
  },
  {
    id: "custom-software",
    title: "Custom Web, SaaS & Applications",
    description: "Scalable Next.js, React, TypeScript, Laravel APIs, and AI workflow automation tailored to your logic.",
    ctaLabel: "Explore engineering",
    href: "/services/website-development",
    mockupType: "cro-experiment" as const,
  },
  {
    id: "seo-cro-growth",
    title: "Technical SEO, Redesigns & Growth",
    description: "Conversion-focused websites, landing pages, Core Web Vitals tuning, and continuous maintenance.",
    ctaLabel: "Explore growth & SEO",
    href: "/services/seo-optimization",
    mockupType: "ads-alignment" as const,
  },
];

export const SUCCESS_STORIES = [
  {
    id: "wordpress-corporate-portal",
    theme: "indigo" as const,
    headline: "Modular WordPress Architecture.",
    summary: "Demo Showcase: Custom WordPress theme + 18 ACF Pro blocks engineered for zero layout shift and fast publishing.",
    brand: "Architecture Specimen",
    href: "/case-studies/corporate-consulting-platform",
    previewTitle: "Clean Gutenberg & ACF Pro blocks without heavy bloat.",
    previewMetric: "Custom Theme · WordPress Core",
    url: "wordpress-showcase.pixvarse.com",
    bgClass: "bg-gradient-to-br from-[#27274d] via-[#4a48b8] to-[#818cf8]",
  },
  {
    id: "elementor-divi-system",
    theme: "dark-violet" as const,
    headline: "Elementor & Divi 5 Systems.",
    summary: "Demo Showcase: Reusable visual design systems that empower marketing teams while keeping assets lean.",
    brand: "Builder Showcase",
    href: "/case-studies/creative-agency-portfolio-platform",
    previewTitle: "Launch campaign pages cleanly inside Elementor Pro or Divi 5.",
    previewCta: "Inspect architecture",
    url: "systems-showcase.pixvarse.com",
    bgClass: "bg-[radial-gradient(circle_at_top_right,#3b1d5e,#141418_70%)]",
  },
  {
    id: "laravel-react-saas",
    theme: "dark-slate" as const,
    headline: "Custom Web & Laravel Systems.",
    summary: "Demo Showcase: Full-stack React, TypeScript, and Laravel applications with RESTful APIs and clean UX.",
    brand: "Application Showcase",
    href: "/case-studies/modern-saas-analytics-interface",
    previewTitle: "Bespoke portals and dashboards built around real business logic.",
    statA: "React / Next.js",
    statB: "Laravel / APIs",
    url: "app-showcase.pixvarse.com",
    bgClass: "bg-[radial-gradient(circle_at_top_left,#1e2538,#111114_75%)]",
  },
];

export const GROWTH_ENGINE_PHASES = [
  {
    id: "wordpress-first",
    headline: "Your WordPress site shouldn't fight your team.",
    description:
      "We replace fragile plugin piles with clean custom themes, ACF Pro / Gutenberg blocks, Elementor, or Divi 5 systems engineered for longevity.",
    points: [
      { title: "Bespoke themes & blocks", detail: "Clean PHP, modular templates, and safe editorial controls." },
      { title: "WooCommerce & business sites", detail: "Fast storefronts, landing pages, and corporate builds." },
      { title: "Security & maintenance", detail: "Hardened logins, staging workflows, and proactive care." },
    ],
    chartNodes: [
      { label: "Audit & Cleanup", value: 42, status: "up" },
      { label: "Custom Theme / Builder", value: 64, status: "up" },
      { label: "Core Web Vitals", value: 86, status: "up" },
      { label: "Hardened Production", value: 98, status: "peak" },
    ],
  },
  {
    id: "one-partner",
    headline: "One senior engineering partner across the stack.",
    description:
      "Design, WordPress, Next.js, Laravel, technical SEO, and conversion optimization operating cleanly under direct founder leadership.",
    points: [
      { title: "Direct founder communication", detail: "Work directly with Juel Rahman’s engineering team." },
      { title: "Full code ownership", detail: "Zero vendor lock-in; clean Git repositories you control." },
    ],
    chartNodes: [
      { label: "Discovery", value: 48, status: "up" },
      { label: "UI/UX System", value: 68, status: "up" },
      { label: "Clean Codebase", value: 88, status: "up" },
      { label: "Global Launch", value: 96, status: "peak" },
    ],
  },
  {
    id: "continuous-care",
    headline: "Reliable post-launch growth, security & SEO.",
    description:
      "After launch, Pixvarse protects your uptime, tunes technical SEO, and ships landing pages as your business scales.",
    points: [
      { title: "Technical SEO architecture", detail: "Clean schema, crawl hierarchy, and fast mobile rendering." },
      { title: "Migration without SEO loss", detail: "301 redirect mapping and safe database transitions." },
      { title: "Ongoing retainers", detail: "Predictable updates, CRO tests, and feature releases." },
    ],
    chartNodes: [
      { label: "Schema & Speed", value: 56, status: "up" },
      { label: "Landing Velocity", value: 74, status: "up" },
      { label: "Conversion Clarity", value: 90, status: "up" },
      { label: "Sustained Scale", value: 100, status: "peak" },
    ],
  },
];

// Truthful Client Partnership Pillars (replaces fabricated third-party testimonials until founder approves real quotes)
export const PARTNERSHIP_PILLARS_HOME = [
  {
    id: "direct-access",
    tabLabel: "Direct Access",
    company: "Direct Engineering",
    quote:
      "When you partner with Pixvarse, you collaborate directly with the engineers architecting your platform — eliminating lost requirements, middle-layer delays, and bloated handoffs.",
    author: "Juel Rahman",
    role: "Founder & CEO · Dhaka, Bangladesh",
    caseStudyHref: "/services/wordpress-development",
    metricValue: "WP + Stack",
    metricLabel: "Flagship Craft.",
    metricSub: "WordPress, Next.js & Laravel.",
  },
  {
    id: "wordpress-craft",
    tabLabel: "WordPress Core",
    company: "Flagship WordPress",
    quote:
      "From custom Gutenberg and ACF Pro themes to systematized Elementor Pro, Divi 5, and WooCommerce builds, we structure WordPress so non-technical teams can publish quickly without slowing down the site.",
    author: "WordPress Practice",
    role: "Themes · Builders · WooCommerce · Security",
    caseStudyHref: "/services/elementor-divi-development",
    metricValue: "Clean Code",
    metricLabel: "Zero Bloat.",
    metricSub: "Built for Core Web Vitals.",
  },
  {
    id: "ip-ownership",
    tabLabel: "Code Ownership",
    company: "Full Ownership & Care",
    quote:
      "Every Pixvarse build is delivered with clean Git version control, structured documentation, and clear maintainability — plus ongoing maintenance, technical SEO, and migration support whenever you need it.",
    author: "Global Partnerships",
    role: "Agencies & Growing Businesses",
    caseStudyHref: "/contact",
    metricValue: "100%",
    metricLabel: "Client Ownership.",
    metricSub: "Transparent milestones & support.",
  },
];

export const WHY_PIXVARSE_BENTO = {
  eyebrow: "WHY PIXVARSE",
  headline: "Built for businesses that value clean execution.",
  orbitNodes: ["WordPress", "UI/UX", "Software", "SEO & Growth"],
  stats: {
    flagshipMetric: "WP Core",
    flagshipCaption: "CUSTOM THEMES, ELEMENTOR, DIVI 5 & WOOCOMMERCE",
    serviceCount: "14+",
    serviceCaption: "PRESERVED DIGITAL CAPABILITIES UNDER ONE ROOF",
    deliveryFocus: "Global",
    deliveryCaption: "BASED IN DHAKA, BANGLADESH · SERVING CLIENTS WORLDWIDE",
    pillarsCount: "4",
    pillarsCaption: "CORE STACK PILLARS WE BUILD IN PRODUCTION",
  },
  stackBadges: [
    { name: "WordPress", src: "/assets/logos/stack-wordpress.svg" },
    { name: "Elementor & Divi", src: "/assets/logos/stack-elementor-divi.svg" },
    { name: "WooCommerce", src: "/assets/logos/stack-woocommerce.svg" },
    { name: "Next.js & Laravel", src: "/assets/logos/stack-nextjs-laravel.svg" },
  ],
  capabilitiesStrip: ["WordPress", "Elementor", "Divi 5", "Next.js"],
};

export const OUR_APPROACH_STEPS = [
  {
    id: "architecture-first",
    title: "Architecture before templates",
    description:
      "Every website starts with clean information architecture, conversion clarity, and the right technical stack — whether custom WordPress, Divi 5, Elementor, or Next.js.",
    illustration: "/assets/illustrations/approach-1.svg",
  },
  {
    id: "wordpress-done-right",
    title: "WordPress without bloat",
    description:
      "We treat WordPress as serious software engineering: modular ACF/Gutenberg blocks, lean scripts, hardened security, and clean database queries.",
    illustration: "/assets/illustrations/approach-2.svg",
  },
  {
    id: "direct-execution",
    title: "Direct founder-led execution",
    description:
      "No endless account-manager relays. You work directly with senior engineering leadership in Dhaka serving international schedules smoothly.",
    illustration: "/assets/illustrations/approach-3.svg",
  },
  {
    id: "seo-speed-default",
    title: "Performance & SEO by default",
    description:
      "Semantic HTML, structured JSON-LD schema, responsive image pipelines, and Core Web Vitals optimization are built in from day one.",
    illustration: "/assets/illustrations/approach-4.svg",
  },
  {
    id: "team-autonomy",
    title: "Easy for your team to manage",
    description:
      "Instead of locking simple edits behind developer tickets, we structure clean CMS components so your team can update pages safely.",
    illustration: "/assets/illustrations/approach-5.svg",
  },
  {
    id: "long-term-care",
    title: "Security, care & ongoing growth",
    description:
      "From staging-tested WordPress maintenance and migrations to CRO landing pages and API integrations, we stay with you post-launch.",
    illustration: "/assets/illustrations/approach-6.svg",
  },
];

export const RESOURCES_HOME = {
  eyebrow: "RESOURCES & GUIDES",
  headline: "Practical engineering insights from Pixvarse",
  featuredPost: {
    title: "Custom WordPress Themes vs Page Builders: Choosing the Right Architecture",
    href: "/blog/custom-wordpress-vs-page-builders",
    tag: "WORDPRESS ENGINEERING",
  },
  cards: [
    {
      label: "INSIGHTS",
      title: "Guides on WordPress performance, Divi 5, Next.js, and technical SEO.",
      href: "/blog",
    },
    {
      label: "SHOWCASES",
      title: "Inspect sample architectures across WordPress, WooCommerce, and SaaS.",
      href: "/case-studies",
    },
  ],
  serviceSpotlights: [
    { badge: "FLAGSHIP", value: "WordPress", title: "Custom Themes, Plugins & Security" },
    { badge: "BUILDERS", value: "Divi 5 + Elementor", title: "Modular Visual Systems" },
    { badge: "COMMERCE", value: "WooCommerce", title: "High-Converting Stores" },
    { badge: "SOFTWARE", value: "Next.js & Laravel", title: "Custom Web Applications" },
  ],
};

export const FINAL_CTA_HOME = {
  badge: "DHAKA, BANGLADESH · SERVING GLOBALLY",
  headline: "Let’s build something together.",
  subheadline:
    "Need a flagship WordPress platform, custom web application, or reliable white-label development partner? Reach out directly via email or WhatsApp.",
  ctaLabel: "Start your project",
  ctaHref: "/contact",
  trustedLogos: ["WordPress", "Elementor Pro", "Divi 5", "Next.js"],
};
