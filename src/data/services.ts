export interface ServiceOrSolutionPage {
  slug: string;
  kind: "service" | "solution";
  category: "WordPress" | "Design" | "Development" | "Growth" | "Solution";
  flagship?: boolean;
  eyebrow: string;
  headline: string;
  subheadline: string;
  ctaLabel: string;
  heroTheme: "magenta" | "indigo" | "emerald" | "charcoal";
  sectionTitle: string;
  sectionLead: string;
  deliverables: {
    number: string;
    title: string;
    description: string;
    bullets: string[];
  }[];
  phases: {
    step: string;
    title: string;
    duration: string;
    description: string;
  }[];
  metrics: { value: string; label: string }[];
  faqs: { question: string; answer: string }[];
}

export const SERVICE_PAGES: ServiceOrSolutionPage[] = [
  {
    slug: "wordpress-development",
    kind: "service",
    category: "WordPress",
    flagship: true,
    eyebrow: "FLAGSHIP SERVICE // WORDPRESS ENGINEERING",
    headline: "Custom WordPress built for speed, security, and scale.",
    subheadline:
      "Pixvarse architects bespoke WordPress themes, Gutenberg & ACF Pro block libraries, custom plugins, corporate websites, and security-hardened CMS platforms without bloated templates.",
    ctaLabel: "Discuss your WordPress project",
    heroTheme: "indigo",
    sectionTitle: "WordPress engineered like modern software.",
    sectionLead: "Zero plugin bloat. Total team autonomy.",
    deliverables: [
      {
        number: "01",
        title: "Custom WordPress & Theme Development",
        description:
          "Clean, lightweight custom PHP & block themes coded specifically around your brand design and editorial workflows.",
        bullets: ["Custom Gutenberg & ACF Pro blocks", "Reusable corporate page templates", "Clean semantic HTML5 & Tailwind integration"],
      },
      {
        number: "02",
        title: "Business & Corporate Websites",
        description:
          "Scalable multi-page company platforms with structured resource libraries, case studies, and career portals.",
        bullets: ["Custom post types & taxonomies", "Multilingual-ready structure", "Clear role permissions"],
      },
      {
        number: "03",
        title: "Custom Plugin & API Engineering",
        description:
          "Bespoke WordPress plugins, CRM webhooks, REST API integrations, and third-party automation without fragile hacks.",
        bullets: ["Clean OOP PHP & nonces", "CRM, Stripe & webhook bridges", "Custom admin dashboards"],
      },
      {
        number: "04",
        title: "Performance, SEO & Security Hardening",
        description:
          "Sub-second asset delivery, database indexing, schema markup, and production security protocols from launch onward.",
        bullets: ["Core Web Vitals tuning (LCP/CLS/INP)", "Hardened auth & least-privilege roles", "Staging & scheduled maintenance"],
      },
    ],
    phases: [
      { step: "PHASE 01", title: "Architecture & Content Modeling", duration: "Sprint 1", description: "Map custom post types, ACF/Gutenberg blocks, URL redirects, and performance targets." },
      { step: "PHASE 02", title: "Custom Theme & Plugin Build", duration: "Sprints 2–3", description: "Engineer responsive templates, custom blocks, integrations, and mobile breakpoints." },
      { step: "PHASE 03", title: "Hardening, SEO & Launch", duration: "Sprint 4", description: "Audit Core Web Vitals, apply security hardening, verify schema, and hand over documentation." },
    ],
    metrics: [
      { value: "Clean Code", label: "Custom PHP & block architecture without bloated dependencies" },
      { value: "100% Owned", label: "Full Git repository & intellectual property ownership" },
      { value: "Global Support", label: "Direct founder-led delivery from Dhaka, Bangladesh" },
    ],
    faqs: [
      {
        question: "Do you build custom themes from scratch or use page builders?",
        answer: "Both. We recommend custom Gutenberg/ACF Pro themes when maximum speed and strict design systems matter, and clean Elementor Pro or Divi 5 builds when marketing teams want visual drag-and-drop control.",
      },
      {
        question: "Can you rescue or redesign a slow existing WordPress website?",
        answer: "Yes. We audit heavy plugins, replace brittle shortcodes with lightweight custom blocks, optimize database queries, and preserve SEO URLs during redesigns.",
      },
      {
        question: "Do you provide ongoing WordPress maintenance and security updates?",
        answer: "Yes. We offer staging-tested core/plugin updates, backups, uptime checks, and security hardening retainers.",
      },
    ],
  },
  {
    slug: "elementor-divi-development",
    kind: "service",
    category: "WordPress",
    flagship: true,
    eyebrow: "FLAGSHIP SERVICE // ELEMENTOR, DIVI & DIVI 5",
    headline: "Systematized Elementor & Divi 5 builds without slowdowns.",
    subheadline:
      "We partner with growing businesses and international agencies to turn Figma designs into pixel-accurate Elementor Pro, Divi, and Divi 5 websites with disciplined asset performance.",
    ctaLabel: "Start an Elementor or Divi project",
    heroTheme: "magenta",
    sectionTitle: "Visual flexibility paired with disciplined engineering.",
    sectionLead: "Built for both marketing velocity and speed.",
    deliverables: [
      {
        number: "01",
        title: "Elementor Pro & Theme Builder Systems",
        description:
          "Dynamic headers, footers, loop grids, custom ACF integrations, and clean global typography/color variables.",
        bullets: ["Elementor Loop Grid & dynamic tags", "Custom CSS extending native widgets", "Minimal add-on plugin footprint"],
      },
      {
        number: "02",
        title: "Divi & Divi 5 Architecture",
        description:
          "Modular Divi child themes, custom preset libraries, and forward-ready Divi 5 builds engineered cleanly for agency teams.",
        bullets: ["Global design presets & layout packs", "Custom child-theme PHP & hooks", "Clean responsive mobile scaling"],
      },
      {
        number: "03",
        title: "Asset Pruning & Speed Optimization",
        description:
          "Selective script loading, critical CSS tuning, and WebP/SVG pipelines so visual builders stay lean.",
        bullets: ["Render-blocking script cleanup", "Zero layout shift across mobile", "Clean agency white-label handoff"],
      },
    ],
    phases: [
      { step: "PHASE 01", title: "Figma Audit & Global Tokens", duration: "Days 1–3", description: "Configure global fonts, colors, container widths, and reusable component presets." },
      { step: "PHASE 02", title: "Template & Dynamic Loop Build", duration: "Days 4–12", description: "Build Theme Builder templates, custom ACF bindings, and responsive desktop/tablet/mobile views." },
      { step: "PHASE 03", title: "Speed Pass & Agency QA", duration: "Days 13–15", description: "Trim unused builder payloads, validate forms, and prepare clean editor handoff." },
    ],
    metrics: [
      { value: "Divi 5 Ready", label: "Clean modular styling aligned with modern Divi & Elementor standards" },
      { value: "White-Label", label: "Agency-friendly workflows, staging previews, and clean commits" },
      { value: "Lean Stack", label: "Minimal third-party add-ons for safer updates and faster loads" },
    ],
    faqs: [
      {
        question: "Do you work as a white-label WordPress partner for agencies?",
        answer: "Yes. We frequently partner with design and marketing agencies worldwide to convert Figma designs cleanly into Elementor Pro, Divi, Divi 5, or custom ACF builds.",
      },
      {
        question: "How do you prevent Elementor or Divi websites from becoming slow?",
        answer: "We avoid piling on heavy third-party widget packs, keep DOM nesting shallow, tune global presets instead of inline overrides, and configure proper caching and image formats.",
      },
    ],
  },
  {
    slug: "woocommerce-development",
    kind: "service",
    category: "WordPress",
    flagship: true,
    eyebrow: "FLAGSHIP SERVICE // WOOCOMMERCE & E-COMMERCE",
    headline: "Conversion-focused WooCommerce stores engineered cleanly.",
    subheadline:
      "Bespoke WooCommerce storefronts, tailored checkout flows, payment gateway integrations, and performance optimization designed to make online buying effortless.",
    ctaLabel: "Launch your WooCommerce store",
    heroTheme: "emerald",
    sectionTitle: "Fast catalogs, clear product UX, dependable checkouts.",
    sectionLead: "Built for mobile shoppers and easy inventory operations.",
    deliverables: [
      {
        number: "01",
        title: "Custom WooCommerce Storefronts",
        description:
          "Branded product templates, fast faceted filtering, slide-out carts, and responsive mobile buying journeys.",
        bullets: ["Tailored PDP & collection pages", "Clean ajax filtering & search", "Brand-consistent cart drawer"],
      },
      {
        number: "02",
        title: "Checkout, Payments & ERP Integrations",
        description:
          "Clean configuration of Stripe, SSLCommerz/local or global gateways, shipping rules, and CRM/ERP webhooks.",
        bullets: ["Frictionless checkout layout", "Automated order emails & status hooks", "Tax & shipping logic"],
      },
      {
        number: "03",
        title: "Store Speed & Security Hardening",
        description:
          "Cart-fragment optimization, database indexing for larger SKU catalogs, and hardened transaction security.",
        bullets: ["Fast product search queries", "Safe staging updates", "Core Web Vitals store tuning"],
      },
    ],
    phases: [
      { step: "PHASE 01", title: "Store & Catalog Blueprint", duration: "Week 1", description: "Structure product attributes, payment/shipping flows, and UX wireframes." },
      { step: "PHASE 02", title: "Theme & Checkout Engineering", duration: "Weeks 2–3", description: "Develop responsive catalog, product detail, and streamlined checkout templates." },
      { step: "PHASE 03", title: "Gateway Testing & Launch", duration: "Week 4", description: "Verify test orders, tax rules, SEO product schema, and live deployment." },
    ],
    metrics: [
      { value: "Mobile First", label: "Touch-ready product cards, galleries, and clean checkout flows" },
      { value: "Clean Schema", label: "Structured Product & Offer schema for search visibility" },
      { value: "Safe Updates", label: "Staging-verified WooCommerce & extension maintenance" },
    ],
    faqs: [
      {
        question: "Can you customize WooCommerce templates without breaking future updates?",
        answer: "Yes. We follow official WooCommerce template override hooks and clean child-theme architecture so core updates stay safe.",
      },
      {
        question: "Do you migrate stores from Shopify or legacy CMS platforms to WooCommerce?",
        answer: "Yes, we handle structured product, customer, and 301 SEO URL migrations.",
      },
    ],
  },
  {
    slug: "web-design",
    kind: "service",
    category: "Design",
    eyebrow: "WEB DESIGN & UI/UX",
    headline: "Make your value clear from the first visit.",
    subheadline:
      "Conversion-focused web design and UI/UX architecture that simplifies complex offers into responsive interfaces and reusable design systems.",
    ctaLabel: "Talk about web design",
    heroTheme: "magenta",
    sectionTitle: "Designed for clarity. Built to convert.",
    sectionLead: "Clear messaging hierarchy paired with clean visual craft.",
    deliverables: [
      {
        number: "01",
        title: "Discovery & Messaging Structure",
        description: "Positioning clarity and page-flow mapping so visitors immediately understand what you offer and how to start.",
        bullets: ["Audience & buyer mapping", "Clear value hierarchy", "Conversion-driven CTAs"],
      },
      {
        number: "02",
        title: "Wireframes & Responsive UI/UX",
        description: "Desktop, tablet, and mobile interfaces designed cleanly before a line of production code is written.",
        bullets: ["Information architecture", "Interactive prototypes", "WCAG-conscious typography & contrast"],
      },
      {
        number: "03",
        title: "Reusable Design Systems in Figma",
        description: "Tokenized colors, spacing scales, and modular component kits ready for WordPress or Next.js builds.",
        bullets: ["Design tokens", "Auto-layout component kits", "Developer handoff documentation"],
      },
    ],
    phases: [
      { step: "PHASE 01", title: "Positioning & Wireframes", duration: "Week 1", description: "Audit user journeys and define key page structure." },
      { step: "PHASE 02", title: "Visual Direction & Key Pages", duration: "Weeks 2–3", description: "Craft high-fidelity desktop and mobile UI systems." },
      { step: "PHASE 03", title: "Component Kit & Handoff", duration: "Week 4", description: "Finalize responsive states and transition smoothly into engineering." },
    ],
    metrics: [
      { value: "Figma Systems", label: "Tokenized, clean UI files built for direct code translation" },
      { value: "Responsive", label: "Tested across desktop, tablet, and compact mobile breakpoints" },
      { value: "Build-Ready", label: "Designed specifically with clean WordPress & React execution in mind" },
    ],
    faqs: [
      {
        question: "Do you handle both UI/UX design and development?",
        answer: "Yes. Keeping design and engineering inside Pixvarse eliminates handoff delays and ensures the live website matches the visual design faithfully.",
      },
    ],
  },
  {
    slug: "branding",
    kind: "service",
    category: "Design",
    eyebrow: "BRANDING & VISUAL IDENTITY",
    headline: "A visual identity built for modern digital businesses.",
    subheadline:
      "Strategic logos, typographic systems, color architecture, and brand guidelines tailored for software companies, agencies, and growing corporate brands.",
    ctaLabel: "Elevate your brand identity",
    heroTheme: "indigo",
    sectionTitle: "Cohesive across web, product, and campaigns.",
    sectionLead: "Distinctive geometry and practical digital rules.",
    deliverables: [
      {
        number: "01",
        title: "Logomark & Wordmark Architecture",
        description: "Crisp SVG-native primary marks, compact favicons, and dark/light adaptations.",
        bullets: ["Primary & compact marks", "Clearspace & scaling rules", "Web-ready vector exports"],
      },
      {
        number: "02",
        title: "Digital Color & Type Tokens",
        description: "Accessible color pairings and web-optimized typography scales engineered for UI clarity.",
        bullets: ["Dark & light theme palettes", "UI & display font pairing", "Contrast verification"],
      },
      {
        number: "03",
        title: "Brand Guidelines & Digital Assets",
        description: "Practical documentation and reusable social/OG templates your team can use immediately.",
        bullets: ["Brand usage kit", "Open Graph & social templates", "Slide & proposal layouts"],
      },
    ],
    phases: [
      { step: "PHASE 01", title: "Brand Audit & Direction", duration: "Week 1", description: "Define positioning territory and visual benchmarks." },
      { step: "PHASE 02", title: "Identity Concepts & Typography", duration: "Weeks 2–3", description: "Explore logo geometry, palettes, and UI tokens." },
      { step: "PHASE 03", title: "Vector Kit & Playbook", duration: "Week 4", description: "Deliver clean SVG/Figma assets ready for immediate launch." },
    ],
    metrics: [
      { value: "Vector Native", label: "Resolution-independent SVG systems engineered for high-DPI screens" },
      { value: "UI First", label: "Designed directly for modern web interfaces, navbars, and favicons" },
      { value: "Clean Handoff", label: "Structured style guides your internal or partner teams can apply right away" },
    ],
    faqs: [
      {
        question: "Can Pixvarse refresh our brand alongside a website redesign?",
        answer: "Yes — combining identity refinement with a new WordPress or Next.js website ensures typography, color, and UI work seamlessly together.",
      },
    ],
  },
  {
    slug: "ad-design",
    kind: "service",
    category: "Design",
    eyebrow: "PAID CREATIVE & LANDING PAGES",
    headline: "Conversion-focused ad creatives and dedicated landing pages.",
    subheadline:
      "Cohesive campaign landing pages paired with high-clarity social and display creative built to guide paid traffic cleanly to inquiry or signup.",
    ctaLabel: "Launch conversion landing pages",
    heroTheme: "magenta",
    sectionTitle: "Consistent message from first click to inquiry.",
    sectionLead: "Fast standalone pages engineered to convert.",
    deliverables: [
      {
        number: "01",
        title: "Campaign Landing Pages",
        description: "Fast, focused landing pages built cleanly inside WordPress, Elementor, Divi 5, or Next.js.",
        bullets: ["Matched headline-to-ad continuity", "Zero navigation distractions", "Validated lead forms"],
      },
      {
        number: "02",
        title: "Paid Social & Display Creative",
        description: "Static and animated campaign templates structured for quick creative testing across channels.",
        bullets: ["Meta, LinkedIn & Google Display sizes", "Clear value props & UI previews", "Modular Figma templates"],
      },
    ],
    phases: [
      { step: "PHASE 01", title: "Offer & Angle Mapping", duration: "Days 1–3", description: "Align messaging angles with buyer objections." },
      { step: "PHASE 02", title: "Creative & Page Build", duration: "Days 4–10", description: "Design creatives and engineer responsive landing pages." },
      { step: "PHASE 03", title: "Tracking & Iteration", duration: "Ongoing", description: "Verify conversion events and refine winners." },
    ],
    metrics: [
      { value: "Message Match", label: "Tight continuity between ad creative, headline, and form CTA" },
      { value: "Fast Load", label: "Lean landing page payloads so paid clicks don’t bounce waiting" },
      { value: "Reusable Kits", label: "Modular campaign sections your marketing team can duplicate fast" },
    ],
    faqs: [
      {
        question: "Can landing pages be built directly inside our existing WordPress site?",
        answer: "Yes, we build clean reusable campaign templates using custom blocks, Elementor, or Divi so you can launch new campaigns fast.",
      },
    ],
  },
  {
    slug: "motion-video-design",
    kind: "service",
    category: "Design",
    eyebrow: "MOTION DESIGN & INTERACTIVE UI",
    headline: "Purposeful motion that explains products clearly.",
    subheadline:
      "Smooth UI transitions, interactive micro-motion, product walkthrough reels, and GPU-friendly web animations engineered without sacrificing performance.",
    ctaLabel: "Discuss motion & interactive UI",
    heroTheme: "charcoal",
    sectionTitle: "Tactile, responsive, and reduced-motion friendly.",
    sectionLead: "Interactive engineering powered by Framer Motion & WebGL.",
    deliverables: [
      {
        number: "01",
        title: "Interactive UI & Scroll Systems",
        description: "Framer Motion transitions, sticky narrative modules, and smooth hover states tailored for clarity.",
        bullets: ["Reduced-motion compliant", "60fps compositor properties", "Micro-interaction polish"],
      },
      {
        number: "02",
        title: "Lightweight Web Graphics & Reels",
        description: "Optimized WebM loops, SVG animations, and custom canvas visuals hosted cleanly with zero heavy dependencies.",
        bullets: ["Self-hosted WebM assets", "Custom shader / canvas headers", "SVG icon choreography"],
      },
    ],
    phases: [
      { step: "PHASE 01", title: "Storyboard & Motion Specs", duration: "Week 1", description: "Define interaction goals where motion clarifies product value." },
      { step: "PHASE 02", title: "Implementation & Tuning", duration: "Week 2", description: "Implement GPU-safe animations and asset compression." },
      { step: "PHASE 03", title: "Device & Reduced-Motion QA", duration: "Week 3", description: "Verify smooth playback across desktop and mobile." },
    ],
    metrics: [
      { value: "A11y Safe", label: "Full prefers-reduced-motion support across every animated module" },
      { value: "Self-Hosted", label: "Lean local WebM, SVG, and WebGL assets with zero heavy third-party players" },
      { value: "CWV Safe", label: "Tuned to protect Core Web Vitals and prevent layout shift" },
    ],
    faqs: [
      {
        question: "Will animations slow down my WordPress or Next.js website?",
        answer: "No. We prioritize transform/opacity animations, lightweight SVGs, and progressive fallbacks so speed stays fast.",
      },
    ],
  },
  {
    slug: "website-development",
    kind: "service",
    category: "Development",
    eyebrow: "CUSTOM WEB & SOFTWARE ENGINEERING",
    headline: "Custom web applications, SaaS platforms, and APIs built cleanly.",
    subheadline:
      "When off-the-shelf templates aren’t enough, Pixvarse engineers modern web applications, custom software, SaaS dashboards, and APIs using React, Next.js, TypeScript, and Laravel.",
    ctaLabel: "Discuss custom web software",
    heroTheme: "indigo",
    sectionTitle: "Full-stack reliability tailored to your business logic.",
    sectionLead: "React, Next.js, TypeScript, Laravel & clean APIs.",
    deliverables: [
      {
        number: "01",
        title: "Next.js, React & TypeScript Frontends",
        description:
          "Server-rendered marketing platforms, multi-route portals, and interactive web applications typed cleanly in TypeScript.",
        bullets: ["App Router SSR/SSG speed", "Accessible reusable components", "Technical SEO built into routing"],
      },
      {
        number: "02",
        title: "Laravel & Backend Systems",
        description:
          "Structured MVC architectures, customer portals, subscription billing, and normalized MySQL/PostgreSQL schemas.",
        bullets: ["Laravel & Inertia.js monoliths", "Role-based access & security", "Queue workers & background jobs"],
      },
      {
        number: "03",
        title: "REST APIs & Third-Party Integrations",
        description:
          "Clean integration with Stripe, CRMs, ERPs, payment gateways, authentication providers, and external webhooks.",
        bullets: ["Documented REST endpoints", "Webhook reliability & validation", "Automated testing & monitoring"],
      },
    ],
    phases: [
      { step: "PHASE 01", title: "System & Schema Architecture", duration: "Week 1", description: "Define data models, API contracts, auth boundaries, and technical stack." },
      { step: "PHASE 02", title: "Iterative Core Engineering", duration: "Weeks 2–4", description: "Deliver tested frontend and backend sprints with continuous staging previews." },
      { step: "PHASE 03", title: "QA, Security & Production Deploy", duration: "Week 5", description: "Run automated browser/type checks, configure CI/CD, and deploy cleanly." },
    ],
    metrics: [
      { value: "Strict TS", label: "Type-safe frontend contracts minimizing runtime production bugs" },
      { value: "Clean MVC", label: "Maintainable Laravel & Next.js architecture any senior engineer can extend" },
      { value: "Full Ownership", label: "Zero proprietary lock-in; complete source code ownership" },
    ],
    faqs: [
      {
        question: "How do I choose between WordPress and a custom Next.js or Laravel build?",
        answer: "We recommend WordPress when marketing content velocity, CMS publishing, or WooCommerce is central; we recommend Next.js or Laravel when complex application state, custom user portals, or multi-tenant SaaS workflows are required.",
      },
    ],
  },
  {
    slug: "webflow-development",
    kind: "service",
    category: "Development",
    eyebrow: "WEBFLOW & COMPONENT CMS",
    headline: "Clean Webflow builds with structured CMS architecture.",
    subheadline:
      "Component-driven Webflow development with clean class naming, accessible interactions, and semantic CMS collections.",
    ctaLabel: "Discuss Webflow development",
    heroTheme: "charcoal",
    sectionTitle: "Modular visual CMS engineered cleanly.",
    sectionLead: "Structured naming, clean interactions, and speed.",
    deliverables: [
      {
        number: "01",
        title: "Structured Class & Component Systems",
        description: "Maintainable Webflow builds using clean naming conventions so marketing teams never break layouts.",
        bullets: ["Consistent Client-First styling", "Reusable global components", "Accessible nav & modals"],
      },
      {
        number: "02",
        title: "CMS Collections & SEO Setup",
        description: "Clean collection schemas, dynamic Open Graph tags, XML sitemaps, and clean redirects.",
        bullets: ["Dynamic templates", "Technical SEO controls", "Custom JS enhancements where needed"],
      },
    ],
    phases: [
      { step: "PHASE 01", title: "Style Guide & Tokens", duration: "Days 1–3", description: "Configure global spacing, typography, and color tokens." },
      { step: "PHASE 02", title: "Page & CMS Engineering", duration: "Weeks 1–2", description: "Build responsive pages, collections, and lightweight motion." },
      { step: "PHASE 03", title: "Speed & Launch QA", duration: "Week 3", description: "Verify links, breakpoints, and SEO meta tags." },
    ],
    metrics: [
      { value: "Organized CSS", label: "Clean global class architecture built for non-technical editors" },
      { value: "Cross-Platform", label: "Also experienced migrating between Webflow, WordPress, and Next.js" },
      { value: "QA Tested", label: "Responsive & accessibility checks across modern browsers" },
    ],
    faqs: [
      {
        question: "Should we stay on Webflow or migrate to WordPress / Next.js?",
        answer: "We advise objectively based on your budget, editor team, and custom integration requirements — and execute either option cleanly.",
      },
    ],
  },
  {
    slug: "website-migration",
    kind: "service",
    category: "Development",
    eyebrow: "WORDPRESS & WEBSITE MIGRATION",
    headline: "Upgrade or migrate platforms with zero downtime and SEO safety.",
    subheadline:
      "Safe migrations into custom WordPress, WooCommerce, Elementor, Divi 5, or Next.js — preserving URL structure, 301 redirects, search rankings, and data integrity.",
    ctaLabel: "Plan a safe migration",
    heroTheme: "indigo",
    sectionTitle: "Seamless platform transitions with full QA verification.",
    sectionLead: "Zero broken URLs. Zero lost traffic.",
    deliverables: [
      {
        number: "01",
        title: "URL Inventory & 301 Redirect Mapping",
        description: "Full crawl before migration so every high-value URL and backlink transitions cleanly.",
        bullets: ["Complete URL & slug audit", "Clean 301 redirect rules", "Canonical & sitemap validation"],
      },
      {
        number: "02",
        title: "Content, Media & Database Migration",
        description: "Structured extraction from legacy builders, Wix, Squarespace, Shopify, or older WordPress setups.",
        bullets: ["Shortcode cleanup", "Clean WebP/SVG media re-imports", "Staging environment verification"],
      },
      {
        number: "03",
        title: "DNS Cutover & Post-Launch Monitoring",
        description: "Zero-downtime deployment checklist, Search Console verification, and 404 monitoring.",
        bullets: ["Pre-launch parity audit", "SSL & DNS transition", "Post-launch crawl verification"],
      },
    ],
    phases: [
      { step: "PHASE 01", title: "Crawl & Redirect Blueprint", duration: "Week 1", description: "Snapshot existing rankings, URLs, metadata, and media assets." },
      { step: "PHASE 02", title: "Staging Build & Content Transfer", duration: "Weeks 2–3", description: "Re-architect target platform cleanly and import structured content." },
      { step: "PHASE 03", title: "Verification & Zero-Downtime Switch", duration: "Week 4", description: "Verify every redirect, form, and schema block at launch." },
    ],
    metrics: [
      { value: "301 Guarded", label: "Every legacy path mapped to preserve earned search equity" },
      { value: "Staging First", label: "Complete parallel build verified before touching production DNS" },
      { value: "Cleanup Bonus", label: "Removes legacy plugin bloat and broken shortcodes during transition" },
    ],
    faqs: [
      {
        question: "Will migrating to a custom WordPress theme hurt our Google rankings?",
        answer: "Not when executed properly. By mapping 301 redirects, preserving metadata/schema, and improving page speed, migrations often strengthen organic performance.",
      },
    ],
  },
  {
    slug: "website-growth",
    kind: "service",
    category: "Growth",
    eyebrow: "WORDPRESS MAINTENANCE, SECURITY & GROWTH",
    headline: "Keep your website fast, secure, and continuously improving.",
    subheadline:
      "Proactive WordPress maintenance, security hardening, Core Web Vitals monitoring, bug fixes, and ongoing feature shipping under one dependable retainer.",
    ctaLabel: "Protect & grow your website",
    heroTheme: "emerald",
    sectionTitle: "Dependable ongoing care after launch day.",
    sectionLead: "Staging updates, backups, security, and fast turnaround.",
    deliverables: [
      {
        number: "01",
        title: "WordPress Core, Theme & Plugin Maintenance",
        description: "Updates tested safely in staging first so production websites never suffer surprise white-screens or layout regressions.",
        bullets: ["Staging verification before live updates", "Compatibility conflict prevention", "Off-site encrypted backups"],
      },
      {
        number: "02",
        title: "Security Hardening & Uptime Protection",
        description: "Firewall alignment, least-privilege permissions, malware monitoring, and XML-RPC/login hardening.",
        bullets: ["Hardened wp-config & headers", "24/7 uptime checks", "Rapid incident recovery"],
      },
      {
        number: "03",
        title: "Continuous Feature & Page Shipping",
        description: "Need new landing pages, layout tweaks, or speed enhancements every month? Your retainer covers them smoothly.",
        bullets: ["Dedicated monthly engineering hours", "Direct email & WhatsApp escalation", "Monthly health reports"],
      },
    ],
    phases: [
      { step: "PHASE 01", title: "Baseline Security & Speed Audit", duration: "Week 1", description: "Clean backups, patch vulnerabilities, and document plugin stack." },
      { step: "PHASE 02", title: "Hardening & Backup Automation", duration: "Week 2", description: "Configure automated restore points, caching, and uptime alerts." },
      { step: "PHASE 03", title: "Monthly Care & Shipping", duration: "Ongoing", description: "Staging-tested updates, Core Web Vitals checks, and continuous improvements." },
    ],
    metrics: [
      { value: "Staging Safe", label: "Plugin & core updates verified before touching your live website" },
      { value: "Hardened", label: "Proactive security headers, backup schedules, and malware hygiene" },
      { value: "Direct Access", label: "Clear communication via contact@pixvarse.com and WhatsApp" },
    ],
    faqs: [
      {
        question: "Do you maintain WordPress sites built by other agencies?",
        answer: "Yes. We start with a full security, plugin, and Core Web Vitals audit, stabilize the environment, and take over clean ongoing maintenance.",
      },
    ],
  },
  {
    slug: "cro",
    kind: "service",
    category: "Growth",
    eyebrow: "CONVERSION RATE OPTIMIZATION (CRO)",
    headline: "Turn more existing website visitors into qualified leads.",
    subheadline:
      "Clear messaging hierarchies, friction-free contact flows, A/B layout refinements, and conversion-focused landing pages engineered to make every visitor count.",
    ctaLabel: "Improve your conversion rate",
    heroTheme: "magenta",
    sectionTitle: "Better clarity, fewer leaks, stronger inquiries.",
    sectionLead: "Practical UX fixes backed by analytics.",
    deliverables: [
      {
        number: "01",
        title: "Funnel & UX Friction Audits",
        description: "Identify where mobile visitors drop off, clarify confusing offers, and simplify high-intent forms.",
        bullets: ["Above-the-fold clarity review", "Mobile tap-target & form tuning", "Analytics & goal tracking"],
      },
      {
        number: "02",
        title: "Conversion-Focused Page Iteration",
        description: "Ship sharper hero messaging, comparison sections, and trust-clarifying layouts in quick sprints.",
        bullets: ["Hypothesis-driven layout updates", "Clean CTA hierarchy", "Checkout & lead-flow refinement"],
      },
    ],
    phases: [
      { step: "PHASE 01", title: "Audit & Friction Map", duration: "Week 1", description: "Review core landing pages, mobile journeys, and form drop-offs." },
      { step: "PHASE 02", title: "Redesign & Implementation", duration: "Weeks 2–3", description: "Ship clearer layouts, faster loads, and improved form UX." },
      { step: "PHASE 03", title: "Measure & Refine", duration: "Ongoing", description: "Monitor goal completions and iterate continuously." },
    ],
    metrics: [
      { value: "Friction-Free", label: "Clear forms, mobile speed, and direct WhatsApp/Email contact fallback" },
      { value: "Design + Code", label: "Changes designed and shipped directly inside your production stack" },
      { value: "Measurable", label: "Clean event tracking across CTAs, forms, and checkout funnels" },
    ],
    faqs: [
      {
        question: "Do we need huge traffic before investing in CRO?",
        answer: "No. Fixing unclear messaging, slow mobile pages, and clunky contact forms boosts conversion quality immediately at any traffic level.",
      },
    ],
  },
  {
    slug: "seo-optimization",
    kind: "service",
    category: "Growth",
    eyebrow: "WORDPRESS SEO & TECHNICAL SEO",
    headline: "Search architecture engineered for visibility and speed.",
    subheadline:
      "WordPress SEO, Core Web Vitals optimization, clean HTML semantics, structured JSON-LD schema, internal linking, and answer-engine readiness built into the foundation.",
    ctaLabel: "Audit your technical SEO",
    heroTheme: "emerald",
    sectionTitle: "Clean codebases earn stronger organic visibility.",
    sectionLead: "Technical precision paired with clear content structure.",
    deliverables: [
      {
        number: "01",
        title: "WordPress & Technical SEO Foundation",
        description:
          "Clean permalink structures, canonical tags, XML sitemaps, robots directives, and crawl-budget hygiene.",
        bullets: ["Canonical & indexation cleanup", "Rank Math / Yoast clean configuration", "Duplicate/thin-page resolution"],
      },
      {
        number: "02",
        title: "Structured Schema (JSON-LD) & On-Page Clarity",
        description:
          "Organization, LocalBusiness, Service, Article, and FAQ schema implemented cleanly so search and AI engines parse your offer accurately.",
        bullets: ["Rich Organization & Service schema", "Semantic H1–H3 heading hierarchy", "Internal link architecture"],
      },
      {
        number: "03",
        title: "Core Web Vitals Speed Optimization",
        description:
          "Font subsetting, script deferral, image optimization, and server caching tuned to meet green Core Web Vitals thresholds.",
        bullets: ["LCP & CLS remediation", "Clean responsive images", "Minify & defer unused assets"],
      },
    ],
    phases: [
      { step: "PHASE 01", title: "Crawl & Vitals Diagnostic", duration: "Week 1", description: "Audit indexation, schema errors, metadata gaps, and page speed bottlenecks." },
      { step: "PHASE 02", title: "Technical Remediation", duration: "Week 2", description: "Fix heading hierarchy, inject clean JSON-LD schema, and tune asset payloads." },
      { step: "PHASE 03", title: "Search Console & Growth Verification", duration: "Ongoing", description: "Validate clean sitemaps, monitor impressions, and support content scaling." },
    ],
    metrics: [
      { value: "Clean Schema", label: "Structured Organization, LocalBusiness, Service & FAQ JSON-LD" },
      { value: "CWV Focused", label: "Performance engineering that helps both rankings and user retention" },
      { value: "Zero Stuffing", label: "Natural, human-first service copy aligned with buyer search intent" },
    ],
    faqs: [
      {
        question: "Do you handle technical WordPress SEO fixes directly or just send spreadsheets?",
        answer: "We implement technical fixes directly in your WordPress theme, CMS configuration, headers, and caching setup — not just static PDFs.",
      },
    ],
  },
  {
    slug: "ai-workflows",
    kind: "service",
    category: "Growth",
    eyebrow: "AI INTEGRATION, AUTOMATION & APIS",
    headline: "Practical AI integration and workflow automation that saves time.",
    subheadline:
      "Connect your website, WordPress CMS, CRMs, APIs, and internal tools with clean automation workflows and AI-assisted systems built around real business operations.",
    ctaLabel: "Automate your workflows",
    heroTheme: "indigo",
    sectionTitle: "Real engineering utility — zero hype.",
    sectionLead: "APIs, webhooks, and AI tools integrated cleanly.",
    deliverables: [
      {
        number: "01",
        title: "Custom API & Webhook Integrations",
        description: "Sync lead forms, WooCommerce orders, SaaS subscriptions, and CRM records automatically.",
        bullets: ["REST & webhook middleware", "Automated lead routing", "Reliable error logging"],
      },
      {
        number: "02",
        title: "AI-Assisted Website & Content Workflows",
        description: "Practical LLM integrations for structured content drafting, search/support assistants, and internal operations.",
        bullets: ["Guardrailed API prompts", "Structured CMS workflows", "Human-in-the-loop review"],
      },
    ],
    phases: [
      { step: "PHASE 01", title: "Workflow & API Mapping", duration: "Week 1", description: "Identify manual bottlenecks and verify API endpoints." },
      { step: "PHASE 02", title: "Integration & Guardrails", duration: "Weeks 2–3", description: "Build reliable server-side bridges and rate-limited AI endpoints." },
      { step: "PHASE 03", title: "Monitoring & Docs", duration: "Week 4", description: "Deliver clear runbooks and team training." },
    ],
    metrics: [
      { value: "Server-Safe", label: "API keys & secrets kept strictly server-side behind clean validation" },
      { value: "Composable", label: "Works cleanly alongside WordPress, Laravel, Next.js, and modern CRMs" },
      { value: "Maintainable", label: "Logged, predictable automation instead of fragile point-and-click tangles" },
    ],
    faqs: [
      {
        question: "Can you integrate custom AI features or automations into an existing WordPress site?",
        answer: "Yes. We build clean custom plugins or Next.js/Laravel API microservices that connect securely with your WordPress site.",
      },
    ],
  },
];

export const SOLUTION_PAGES: ServiceOrSolutionPage[] = [
  {
    slug: "ai-native-website",
    kind: "solution",
    category: "Solution",
    flagship: true,
    eyebrow: "SOLUTION // CUSTOM WORDPRESS & WEB SOLUTIONS",
    headline: "A modern website system built around your business.",
    subheadline:
      "Whether powered by custom WordPress (Gutenberg/ACF Pro, Elementor, Divi 5) or Next.js, we design and build fast, modular corporate websites your team can grow effortlessly.",
    ctaLabel: "Scope your website solution",
    heroTheme: "indigo",
    sectionTitle: "Flagship WordPress or headless Next.js — tailored cleanly.",
    sectionLead: "Designed, built, hardened, and documented under one partner.",
    deliverables: [
      {
        number: "01",
        title: "Messaging, UI/UX & Component System",
        description: "Cohesive visual language across desktop and mobile built around clear buyer journeys.",
        bullets: ["Conversion hierarchy", "Reusable block/component library", "Accessible responsive views"],
      },
      {
        number: "02",
        title: "WordPress Flagship or Next.js Production Build",
        description: "Clean code architecture without plugin bloat, complete with technical SEO schema and Core Web Vitals optimization.",
        bullets: ["Custom WordPress / Elementor / Divi 5 or Next.js", "Schema & metadata readiness", "Staging-to-production QA"],
      },
    ],
    phases: [
      { step: "STAGE 01", title: "Discovery & Architecture", duration: "Week 1", description: "Align on positioning, stack choice, and URL map." },
      { step: "STAGE 02", title: "UI System & Engineering", duration: "Weeks 2–4", description: "Build modular blocks, pages, forms, and interactive states." },
      { step: "STAGE 03", title: "Speed, Security & Launch", duration: "Week 5", description: "Audit Core Web Vitals, test devices, and deploy cleanly." },
    ],
    metrics: [
      { value: "WordPress + Web", label: "Pick the exact CMS or custom codebase your team works best in" },
      { value: "SEO Ready", label: "Semantic structure, fast LCP, and structured JSON-LD built in" },
      { value: "Direct Team", label: "Senior execution without multi-layer agency delays" },
    ],
    faqs: [
      {
        question: "Do you handle domain, hosting, and production deployment too?",
        answer: "Yes. We assist cleanly with staging, Git deployment workflows, Hostinger/cloud setup, Cloudflare DNS, and SSL configuration.",
      },
    ],
  },
  {
    slug: "growth-cro",
    kind: "solution",
    category: "Solution",
    eyebrow: "SOLUTION // MAINTENANCE, SEO & CRO GROWTH",
    headline: "Keep your platform fast, secure, and converting post-launch.",
    subheadline:
      "Combining WordPress maintenance, security hardening, technical SEO improvements, and ongoing landing-page iteration in one dependable partnership.",
    ctaLabel: "Discuss ongoing care & growth",
    heroTheme: "emerald",
    sectionTitle: "Continuous engineering care instead of one-off neglect.",
    sectionLead: "Security updates, SEO hygiene, and speed protected every month.",
    deliverables: [
      {
        number: "01",
        title: "Security, Backups & Staging Care",
        description: "Consistent updates, firewall rules, and restore points protecting business uptime.",
        bullets: ["Staging-tested plugin updates", "Malware & uptime monitoring", "Database optimization"],
      },
      {
        number: "02",
        title: "Technical SEO & Conversion Tuning",
        description: "Ongoing Core Web Vitals improvements, schema expansions, and landing page refinements.",
        bullets: ["Search visibility hygiene", "Form & funnel polish", "Priority support via email & WhatsApp"],
      },
    ],
    phases: [
      { step: "STAGE 01", title: "Full Technical Audit", duration: "Week 1", description: "Baseline speed, security, SEO, and conversion bottlenecks." },
      { step: "STAGE 02", title: "Stabilization & Hardening", duration: "Week 2", description: "Resolve immediate technical debt and configure automated backups." },
      { step: "STAGE 03", title: "Continuous Monthly Sprints", duration: "Ongoing", description: "Ship improvements and protect performance reliably." },
    ],
    metrics: [
      { value: "Zero Bloat", label: "Audit & prune unnecessary scripts slowing down conversions" },
      { value: "Hardened", label: "Routine security patches & off-site backups managed for you" },
      { value: "Responsive", label: "Direct communication channels via contact@pixvarse.com & WhatsApp" },
    ],
    faqs: [
      {
        question: "Can we start with an audit before committing to a retainer?",
        answer: "Yes — we can audit your current WordPress or custom site first and give you a transparent prioritized roadmap.",
      },
    ],
  },
  {
    slug: "ads",
    kind: "solution",
    category: "Solution",
    eyebrow: "SOLUTION // CONVERSION LANDING PAGES & CAMPAIGNS",
    headline: "Focused landing pages engineered to convert paid & organic clicks.",
    subheadline:
      "Fast, mobile-first campaign pages paired with clean ad visuals, clear inquiry forms, and instant WhatsApp/email connection paths.",
    ctaLabel: "Build campaign landing pages",
    heroTheme: "magenta",
    sectionTitle: "Focused messaging that earns inquiries.",
    sectionLead: "Built cleanly inside your WordPress or Next.js stack.",
    deliverables: [
      {
        number: "01",
        title: "Dedicated Campaign Templates",
        description: "Reusable high-converting page blocks aligned clearly with your paid search or social campaigns.",
        bullets: ["Focused hero & proof structure", "Fast mobile form interactions", "WhatsApp & email fallbacks"],
      },
      {
        number: "02",
        title: "Tracking & Speed Compliance",
        description: "Lean assets and verified analytics hooks so ad spend turns into measurable pipeline.",
        bullets: ["Fast mobile FCP/LCP", "Clean goal event triggers", "Cross-device browser QA"],
      },
    ],
    phases: [
      { step: "STAGE 01", title: "Campaign Blueprint", duration: "Days 1–3", description: "Structure offer positioning and CTA flow." },
      { step: "STAGE 02", title: "Responsive Page Build", duration: "Days 4–10", description: "Build modular landing pages ready for instant duplication." },
      { step: "STAGE 03", title: "Launch & Conversion QA", duration: "Days 11–14", description: "Test all form validations and analytics events." },
    ],
    metrics: [
      { value: "Fast Mobile", label: "Optimized for social and mobile ad traffic where milliseconds matter" },
      { value: "Reusable", label: "Launch additional campaign variations cleanly without rebuilding" },
      { value: "Direct Leads", label: "Structured forms paired cleanly with Email & WhatsApp actions" },
    ],
    faqs: [
      {
        question: "How quickly can a new landing page go live?",
        answer: "Once base campaign templates are structured inside your WordPress or Next.js setup, new campaign variations typically ship in days.",
      },
    ],
  },
];

export const ALL_SERVICE_AND_SOLUTION_SLUGS = [
  ...SERVICE_PAGES,
  ...SOLUTION_PAGES,
];

export function getServiceOrSolutionBySlug(slug: string): ServiceOrSolutionPage | undefined {
  return ALL_SERVICE_AND_SOLUTION_SLUGS.find((item) => item.slug === slug);
}
