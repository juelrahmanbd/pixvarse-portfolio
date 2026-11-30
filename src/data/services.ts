export interface ServiceOrSolutionPage {
  slug: string;
  kind: "service" | "solution";
  category: "Design" | "Development" | "Growth" | "Solution";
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
    slug: "web-design",
    kind: "service",
    category: "Design",
    eyebrow: "WEB DESIGN AGENCY",
    headline: "Make your value clear from the first visit.",
    subheadline:
      "Web design that makes complex products clear. We combine messaging, responsive website design, product illustrations, and a reusable design system to help your team launch consistent pages.",
    ctaLabel: "Talk about your website design",
    heroTheme: "magenta",
    sectionTitle: "Designed for clarity. Ready for the next stage.",
    sectionLead: "A clear story. A system to build on.",
    deliverables: [
      {
        number: "01",
        title: "Messaging workshop",
        description:
          "Positioning alignment with founders and GTM leads so every headline lands with ICP buyers.",
        bullets: ["ICP objection mapping", "Hero & value prop hierarchy", "Competitor differentiation"],
      },
      {
        number: "02",
        title: "Structure and wireframes",
        description:
          "Conversion-engineered page blueprints before visual polish begins.",
        bullets: ["Information architecture", "High-intent buyer flows", "Interactive wireframe prototypes"],
      },
      {
        number: "03",
        title: "Responsive page designs",
        description:
          "Desktop, tablet, and mobile layouts crafted with architectural precision.",
        bullets: ["Breakpoint-tested grids", "Interactive states", "Accessible contrast & typography"],
      },
      {
        number: "04",
        title: "A reusable Figma system",
        description:
          "Tokenized typography, color, spacing, and modular components ready for rapid scaling.",
        bullets: ["Design tokens", "Auto-layout component kit", "Editorial guidelines"],
      },
      {
        number: "05",
        title: "Product illustrations and 3D visuals",
        description:
          "Bespoke UI mockups, abstract diagrams, and technical storytelling graphics.",
        bullets: ["Simplified product UI", "Dithered & vector graphics", "Motion-ready layers"],
      },
    ],
    phases: [
      { step: "PHASE 01", title: "Discovery & Positioning", duration: "Week 1", description: "Audit current funnel leaks, align narrative, and map core buyer pages." },
      { step: "PHASE 02", title: "Visual System & Key Templates", duration: "Weeks 2–4", description: "Design homepage, product pages, pricing, and core illustration style." },
      { step: "PHASE 03", title: "Component Library & Handoff", duration: "Weeks 5–6", description: "Complete responsive variants, interactive specs, and build-ready Figma system." },
    ],
    metrics: [
      { value: "+176%", label: "Average conversion lift across recent redesigns" },
      { value: "6 wks", label: "Typical concept-to-launch velocity" },
      { value: "200+", label: "Modular components shipped per enterprise system" },
    ],
    faqs: [
      {
        question: "How long does a full B2B SaaS website redesign take?",
        answer: "Most engagements run 5 to 8 weeks from positioning kickoff to production launch, depending on total page count and CMS complexity.",
      },
      {
        question: "Do you handle copywriting and messaging or only visuals?",
        answer: "We lead messaging architecture and conversion copywriting alongside design so words and layout reinforce each other from day one.",
      },
      {
        question: "What happens after the new website goes live?",
        answer: "Teams typically transition into our Website Growth & CRO retainer to ship new campaign pages, run A/B tests, and optimize conversion funnels.",
      },
    ],
  },
  {
    slug: "branding",
    kind: "service",
    category: "Design",
    eyebrow: "BRANDING AGENCY",
    headline: "A brand that matches your ambition.",
    subheadline:
      "Strategic visual identities, typography systems, and brand guidelines built for fast-moving B2B startups and category-defining SaaS companies.",
    ctaLabel: "Elevate your brand",
    heroTheme: "indigo",
    sectionTitle: "Distinctive in a sea of generic SaaS.",
    sectionLead: "Built to perform across web, product, and paid.",
    deliverables: [
      {
        number: "01",
        title: "Visual identity & wordmark",
        description: "Logo architecture, geometric marks, and distinctive brand signatures.",
        bullets: ["Primary & secondary marks", "Grid & clearspace rules", "Favicon & social avatars"],
      },
      {
        number: "02",
        title: "Color & typographic system",
        description: "High-contrast digital palettes tuned for dark and light product surfaces.",
        bullets: ["WCAG-compliant contrast tokens", "Display & UI type pairing", "Data visualization palette"],
      },
      {
        number: "03",
        title: "Brand playbook & templates",
        description: "Practical guidelines your marketing and product teams can apply immediately.",
        bullets: ["Pitch deck templates", "Social & ad creative kits", "Art direction rules"],
      },
    ],
    phases: [
      { step: "PHASE 01", title: "Brand Strategy & Territory", duration: "Week 1", description: "Define category positioning, brand personality, and visual territories." },
      { step: "PHASE 02", title: "Identity Exploration", duration: "Weeks 2–3", description: "Craft logo concepts, typography systems, and signature graphic treatments." },
      { step: "PHASE 03", title: "System & Collateral", duration: "Week 4", description: "Package tokens, Figma brand library, pitch deck, and social templates." },
    ],
    metrics: [
      { value: "3×", label: "Higher brand recall in competitive categories" },
      { value: "4 wks", label: "End-to-end identity sprint" },
      { value: "100%", label: "Digital-first Figma & CSS token parity" },
    ],
    faqs: [
      {
        question: "Can you refresh our existing brand without a full rename?",
        answer: "Yes. Many Series A and B clients come to us for a brand evolution—keeping equity in the core mark while upgrading typography, UI language, and web presence.",
      },
      {
        question: "Do we receive full source files and usage rights?",
        answer: "Yes, every engagement delivers organized Figma libraries, SVG/vector master files, and complete guidelines.",
      },
    ],
  },
  {
    slug: "ad-design",
    kind: "service",
    category: "Design",
    eyebrow: "AD DESIGN & CREATIVE SERVICES",
    headline: "Fresh ideas. On-brand ads. Ready to run.",
    subheadline:
      "High-velocity LinkedIn, Meta, and programmatic ad creative paired with message-matched landing pages that convert paid clicks into pipeline.",
    ctaLabel: "Launch an ad sprint",
    heroTheme: "magenta",
    sectionTitle: "Creative built for paid performance.",
    sectionLead: "Stop losing CAC to stale templates.",
    deliverables: [
      {
        number: "01",
        title: "Multi-angle ad concepts",
        description: "Pain-point, comparison, social-proof, and product-UI variations built to test.",
        bullets: ["Static & carousel formats", "LinkedIn & Meta specs", "Hook & headline variations"],
      },
      {
        number: "02",
        title: "Dedicated landing pages",
        description: "Zero-distraction pages aligned 1:1 with each campaign promise.",
        bullets: ["Message-matched hero", "Tailored proof & CTAs", "Sub-second load performance"],
      },
      {
        number: "03",
        title: "Rapid creative iteration",
        description: "Weekly batches informed by CTR, CPL, and pipeline conversion data.",
        bullets: ["50+ assets per sprint", "Modular Figma ad builder", "Motion ad cutdowns"],
      },
    ],
    phases: [
      { step: "PHASE 01", title: "Campaign Audit & Angles", duration: "Days 1–3", description: "Review winning/losing ads and map 4–5 fresh creative hooks." },
      { step: "PHASE 02", title: "Production Sprint", duration: "Days 4–10", description: "Produce static, carousel, and motion ad variants + matching landing page." },
      { step: "PHASE 03", title: "Test & Scale Winners", duration: "Ongoing", description: "Analyze performance and double down on top-converting angles." },
    ],
    metrics: [
      { value: "50+", label: "Ad variants shipped in a 2-week sprint" },
      { value: "-38%", label: "Typical drop in cost per qualified demo" },
      { value: "1:1", label: "Ad-to-landing-page message match" },
    ],
    faqs: [
      {
        question: "Which ad channels do you design for?",
        answer: "Primarily LinkedIn, Meta (Instagram/Facebook), Reddit, and Google Display/YouTube for B2B SaaS and developer-tool audiences.",
      },
      {
        question: "Can our team edit the ad templates afterwards?",
        answer: "Yes, we deliver cleanly structured Figma component frames so your marketing team can swap copy or metrics anytime.",
      },
    ],
  },
  {
    slug: "motion-video-design",
    kind: "service",
    category: "Design",
    eyebrow: "MOTION DESIGN & PRODUCT VIDEO AGENCY",
    headline: "Your product. In motion. Made clear.",
    subheadline:
      "Product launch films, interactive Lottie/Rive web animations, and crisp UI walkthroughs that turn complex software into an instant aha moment.",
    ctaLabel: "Bring your product to life",
    heroTheme: "indigo",
    sectionTitle: "Motion with purpose, never decoration.",
    sectionLead: "Engineered for 60fps web playback and social launches.",
    deliverables: [
      {
        number: "01",
        title: "Product launch videos",
        description: "60–90 second narrative films combining abstracted UI, kinetic type, and sound.",
        bullets: ["Script & storyboard", "Custom UI choreography", "Multi-aspect exports"],
      },
      {
        number: "02",
        title: "Interactive web motion",
        description: "Lightweight Lottie, GSAP, and CSS choreography embedded directly in your pages.",
        bullets: ["Scroll-linked storytelling", "Hover micro-interactions", "Reduced-motion fallbacks"],
      },
      {
        number: "03",
        title: "Feature explainer loops",
        description: "Crisp looping product demos inside Bento cards without heavy video bloat.",
        bullets: ["60fps crisp rendering", "WebM/MP4 optimization", "Poster frame design"],
      },
    ],
    phases: [
      { step: "PHASE 01", title: "Script & Storyboard", duration: "Week 1", description: "Distill product mechanics into a tight visual beat-by-beat script." },
      { step: "PHASE 02", title: "Styleframes & Motion Test", duration: "Week 2", description: "Lock typography, pacing, and UI abstraction look." },
      { step: "PHASE 03", title: "Animation, Sound & Web Export", duration: "Weeks 3–4", description: "Render master reels and lightweight web-ready loops." },
    ],
    metrics: [
      { value: "60fps", label: "Hardware-accelerated web motion standards" },
      { value: "<400KB", label: "Optimized UI loop footprint" },
      { value: "2.4×", label: "Higher page engagement on animated product sections" },
    ],
    faqs: [
      {
        question: "Will motion videos slow down our Core Web Vitals?",
        answer: "No. We compress web loops aggressively, serve clean poster frames, and use GPU-composited GSAP/CSS transforms for UI animations.",
      },
    ],
  },
  {
    slug: "website-development",
    kind: "service",
    category: "Development",
    eyebrow: "WEBSITE DEVELOPMENT AGENCY",
    headline: "Fast to launch. Easy to run. Built to grow.",
    subheadline:
      "Production-grade Next.js, Astro, and Webflow engineering with clean semantic HTML, 95+ Lighthouse scores, and zero-friction marketing autonomy.",
    ctaLabel: "Discuss your build",
    heroTheme: "charcoal",
    sectionTitle: "Engineering that marketing teams love.",
    sectionLead: "Component-driven architecture built for speed.",
    deliverables: [
      {
        number: "01",
        title: "Component-based architecture",
        description: "Strict TypeScript, reusable sections, and predictable CMS bindings.",
        bullets: ["Modular page builder", "Design token sync", "Zero layout drift"],
      },
      {
        number: "02",
        title: "Core Web Vitals optimization",
        description: "Sub-second LCP, minimal CLS, and optimized asset delivery.",
        bullets: ["95+ Lighthouse mobile & desktop", "Modern image pipelines", "Edge caching ready"],
      },
      {
        number: "03",
        title: "Analytics & CRM integrations",
        description: "Clean event tracking across PostHog, GA4, HubSpot, and Segment.",
        bullets: ["Consent-aware tracking", "UTM & attribution capture", "Zero-drop form routing"],
      },
    ],
    phases: [
      { step: "PHASE 01", title: "Architecture & Token Setup", duration: "Week 1", description: "Configure repo, CMS schemas, design tokens, and CI checks." },
      { step: "PHASE 02", title: "Core Templates & Motion", duration: "Weeks 2–3", description: "Build responsive pages, interactive components, and GSAP/Motion effects." },
      { step: "PHASE 03", title: "QA, Performance & Launch", duration: "Week 4", description: "Cross-browser Playwright testing, SEO redirects, and zero-downtime launch." },
    ],
    metrics: [
      { value: "98", label: "Target Mobile Lighthouse Performance score" },
      { value: "1.1s", label: "Target Largest Contentful Paint (LCP)" },
      { value: "0", label: "Console or hydration errors in production" },
    ],
    faqs: [
      {
        question: "Do you build in Webflow, Next.js, or Astro?",
        answer: "We specialize in all three—recommending Webflow Enterprise or Sanity + Next.js/Astro based on your team's engineering capacity and publishing workflow.",
      },
    ],
  },
  {
    slug: "webflow-development",
    kind: "service",
    category: "Development",
    eyebrow: "ENTERPRISE WEBFLOW DEVELOPMENT AGENCY",
    headline: "Webflow that keeps pace with your marketing team.",
    subheadline:
      "Official Webflow Enterprise Partner building scalable, Client-First component systems, localization workflows, and custom code integrations.",
    ctaLabel: "Build on Webflow Enterprise",
    heroTheme: "indigo",
    sectionTitle: "Enterprise governance meets marketing speed.",
    sectionLead: "Ship new landing pages in hours, not sprints.",
    deliverables: [
      {
        number: "01",
        title: "Client-First & Variables system",
        description: "Clean class naming and Webflow Variables synced 1:1 with Figma.",
        bullets: ["Global token variables", "Component slots & props", "Editor-safe guardrails"],
      },
      {
        number: "02",
        title: "Custom JavaScript & APIs",
        description: "Interactive pricing calculators, HubSpot forms, and dynamic filtering.",
        bullets: ["Algolia / Finsweet filtering", "Custom GSAP animations", "SSO & localization support"],
      },
      {
        number: "03",
        title: "Team enablement & docs",
        description: "Recorded Loom walkthroughs and a living styleguide inside Webflow.",
        bullets: ["Component documentation", "SEO & schema checklists", "Publishing QA workflow"],
      },
    ],
    phases: [
      { step: "PHASE 01", title: "Styleguide & CMS Schema", duration: "Week 1", description: "Define variables, typography scale, and relational CMS collections." },
      { step: "PHASE 02", title: "Component & Page Build", duration: "Weeks 2–4", description: "Build responsive templates, custom interactions, and dynamic CMS views." },
      { step: "PHASE 03", title: "QA & Team Training", duration: "Week 5", description: "Accessibility audit, redirect mapping, and live team onboarding." },
    ],
    metrics: [
      { value: "10×", label: "Faster landing page deployment for marketing" },
      { value: "208", label: "Reusable modules in enterprise builds" },
      { value: "100%", label: "Client-First & WCAG-aware markup" },
    ],
    faqs: [
      {
        question: "Can you integrate Webflow with HubSpot, Marketo, or Sanity?",
        answer: "Yes. We routinely connect Webflow frontends with HubSpot forms, Segment/PostHog telemetry, and headless data sources.",
      },
    ],
  },
  {
    slug: "website-migration",
    kind: "service",
    category: "Development",
    eyebrow: "WEBSITE MIGRATION AGENCY",
    headline: "Move your website forward without losing momentum.",
    subheadline:
      "Zero-traffic-loss migrations from WordPress, HubSpot, Contentful, or legacy stacks to modern Webflow, Astro, or Next.js architectures.",
    ctaLabel: "Plan your migration",
    heroTheme: "charcoal",
    sectionTitle: "469+ records moved. Zero broken links.",
    sectionLead: "Rigorous URL parity, 301 redirect mapping, and schema preservation.",
    deliverables: [
      {
        number: "01",
        title: "Full URL & SEO crawl",
        description: "Inventory every indexed URL, backlink target, and metadata tag before moving a pixel.",
        bullets: ["301 redirect matrix", "Canonical & hreflang parity", "Structured JSON-LD migration"],
      },
      {
        number: "02",
        title: "Automated content transformation",
        description: "Clean rich-text, tables, code blocks, and media assets migrated cleanly.",
        bullets: ["Zero broken image URLs", "Slug preservation", "Author & taxonomy mapping"],
      },
      {
        number: "03",
        title: "Post-launch search monitoring",
        description: "Real-time 404 tracking and Search Console verification after cutover.",
        bullets: ["Automated link integrity tests", "Sitemap regeneration", "Core Web Vitals validation"],
      },
    ],
    phases: [
      { step: "PHASE 01", title: "Crawl & Redirect Blueprint", duration: "Week 1", description: "Export all URLs, organic traffic pages, and CMS fields." },
      { step: "PHASE 02", title: "Target Build & Content Import", duration: "Weeks 2–4", description: "Recreate templates, import records, and sanitize HTML." },
      { step: "PHASE 03", title: "Pre-Flight QA & Cutover", duration: "Week 5", description: "Verify 100% redirect rules and monitor post-launch indexing." },
    ],
    metrics: [
      { value: "100%", label: "Redirect & metadata parity verified" },
      { value: "0%", label: "Unintended organic traffic drop" },
      { value: "3×", label: "Faster page load post-migration" },
    ],
    faqs: [
      {
        question: "How do you protect our SEO rankings during migration?",
        answer: "We map every legacy URL with tested 301 redirects, preserve H1/meta structures and structured data, and validate zero 404s via automated crawls pre- and post-launch.",
      },
    ],
  },
  {
    slug: "website-growth",
    kind: "service",
    category: "Growth",
    eyebrow: "WEBSITE GROWTH AGENCY",
    headline: "Get more from your website. Every month.",
    subheadline:
      "An embedded senior design, development, and growth squad on retainer—shipping new pages, product launches, and conversion upgrades every single week.",
    ctaLabel: "Start a growth retainer",
    heroTheme: "indigo",
    sectionTitle: "Your website is a product, not a brochure.",
    sectionLead: "Continuous shipping without hiring 4 full-time roles.",
    deliverables: [
      {
        number: "01",
        title: "Dedicated senior pod",
        description: "Web designer, developer, and CRO strategist aligned in your Slack.",
        bullets: ["Weekly sprint cadence", "Async Loom reviews", "Predictable monthly throughput"],
      },
      {
        number: "02",
        title: "Campaign & feature launches",
        description: "New solution pages, comparison pages, and launch microsites shipped fast.",
        bullets: ["Sales enablement pages", "Interactive calculators", "Localized landing pages"],
      },
      {
        number: "03",
        title: "Ongoing site health",
        description: "Performance tuning, accessibility fixes, and CMS expansions.",
        bullets: ["Monthly analytics review", "Funnel bottleneck fixes", "Design system upkeep"],
      },
    ],
    phases: [
      { step: "WEEK 1", title: "Onboarding & Backlog Triage", duration: "Days 1–5", description: "Audit analytics, prioritize highest-leverage pages, and set sprint cadence." },
      { step: "WEEKLY", title: "Design, Build & Ship", duration: "Every Week", description: "Two-day turnaround loops from Figma frame to live production URL." },
      { step: "MONTHLY", title: "Growth & Attribution Review", duration: "Monthly", description: "Review pipeline impact and recalibrate next month's roadmap." },
    ],
    metrics: [
      { value: "48h", label: "Average turnaround for new landing modules" },
      { value: "+88%", label: "More traffic driven toward signup" },
      { value: "1 team", label: "Strategy, design, dev, and CRO combined" },
    ],
    faqs: [
      {
        question: "How does a Grafit retainer work day-to-day?",
        answer: "We join your Slack, maintain a prioritized Notion/Linear board, and run weekly syncs while shipping continuously.",
      },
    ],
  },
  {
    slug: "cro",
    kind: "service",
    category: "Growth",
    eyebrow: "CONVERSION RATE OPTIMIZATION (CRO) AGENCY",
    headline: "More qualified leads. From the traffic you already have.",
    subheadline:
      "Data-backed experimentation, PostHog funnel diagnostics, and high-impact A/B tests that turn existing SaaS visitors into booked demos.",
    ctaLabel: "Audit your conversion funnel",
    heroTheme: "emerald",
    sectionTitle: "Fix leaks before buying more traffic.",
    sectionLead: "Hypothesis-driven testing backed by clean analytics.",
    deliverables: [
      {
        number: "01",
        title: "Funnel & heatmap diagnostics",
        description: "Identify exact drop-off steps across pricing, demo forms, and key landing pages.",
        bullets: ["PostHog & GA4 event audit", "Session replay analysis", "Form friction scoring"],
      },
      {
        number: "02",
        title: "Prioritized test roadmap",
        description: "ICE-scored experiments targeting high-intent commercial pages first.",
        bullets: ["Hero clarity tests", "Pricing & packaging tests", "Social proof placement"],
      },
      {
        number: "03",
        title: "Full implementation & QA",
        description: "We design, code, and deploy every experiment variant without taxing your devs.",
        bullets: ["A/B & multivariate tests", "Statistical significance tracking", "Winner rollout to core site"],
      },
    ],
    phases: [
      { step: "PHASE 01", title: "Telemetry & Friction Audit", duration: "Weeks 1–2", description: "Instrument missing events and pinpoint high-leverage drop-offs." },
      { step: "PHASE 02", title: "Experiment Sprints", duration: "Ongoing", description: "Launch 2–4 structured tests per month across key conversion paths." },
      { step: "PHASE 03", title: "Compound Winners", duration: "Quarterly", description: "Promote winning patterns across every template on the site." },
    ],
    metrics: [
      { value: "+75%", label: "Sales-form conversion lift achieved for Viktor" },
      { value: "3×", label: "More qualified demos in 6 weeks for Gentrace" },
      { value: "100%", label: "Instrumented in PostHog / GA4" },
    ],
    faqs: [
      {
        question: "What traffic volume do we need for A/B testing?",
        answer: "Even with moderate B2B traffic, high-contrast structural tests, form optimization, and micro-conversion tracking deliver clear directional wins quickly.",
      },
    ],
  },
  {
    slug: "seo-optimization",
    kind: "service",
    category: "Growth",
    eyebrow: "SEO & AEO AGENCY",
    headline: "Be found wherever your buyers look for answers.",
    subheadline:
      "Technical SEO, programmatic landing architectures, and Answer Engine Optimization (AEO) built for both Google Search and AI assistants like ChatGPT, Claude, and Perplexity.",
    ctaLabel: "Grow organic & AI visibility",
    heroTheme: "charcoal",
    sectionTitle: "Built for search engines and answer engines.",
    sectionLead: "Structured authority that captures high-intent demand.",
    deliverables: [
      {
        number: "01",
        title: "Technical SEO & schema",
        description: "Clean crawl budget, semantic hierarchy, and rich JSON-LD structured data.",
        bullets: ["Core Web Vitals tuning", "Organization, FAQ & Article schema", "Internal linking graph"],
      },
      {
        number: "02",
        title: "Programmatic & BOFU hubs",
        description: "Comparison, integration, and use-case templates that capture ready-to-buy intent.",
        bullets: ["Competitor comparison pages", "Industry solution hubs", "Glossary & template libraries"],
      },
      {
        number: "03",
        title: "Answer Engine Optimization (AEO)",
        description: "Entity clarity, verifiable citations, and llms.txt structuring for AI citations.",
        bullets: ["LLM-readable TL;DR blocks", "Entity & benchmark tables", "Citation tracking"],
      },
    ],
    phases: [
      { step: "PHASE 01", title: "Technical & Entity Audit", duration: "Week 1", description: "Diagnose indexing gaps, cannibalization, and AI citation baselines." },
      { step: "PHASE 02", title: "Template & Content Architecture", duration: "Weeks 2–4", description: "Launch structured comparison and solution templates." },
      { step: "PHASE 03", title: "Authority & Iteration", duration: "Ongoing", description: "Expand topic clusters and track rankings across search & LLMs." },
    ],
    metrics: [
      { value: "3×", label: "Higher organic pipeline traffic" },
      { value: "AEO", label: "Citation-ready content architecture" },
      { value: "100%", label: "Schema & technical crawl compliance" },
    ],
    faqs: [
      {
        question: "How is AEO different from traditional SEO?",
        answer: "AEO structures clear factual claims, comparison matrices, TL;DR summaries, and entity schema so generative engines accurately cite your brand when buyers research solutions.",
      },
    ],
  },
  {
    slug: "ai-workflows",
    kind: "service",
    category: "Growth",
    eyebrow: "AI WORKFLOW AUTOMATION SERVICES",
    headline: "Power up your workflows with AI. Keep the final say.",
    subheadline:
      "Context-aware AI pipelines connecting your product docs, CRM, and CMS—helping marketing teams draft, localize, and ship high-quality pages 5× faster with human editorial control.",
    ctaLabel: "Automate your growth stack",
    heroTheme: "indigo",
    sectionTitle: "Product-context AI, never generic slop.",
    sectionLead: "Human-in-the-loop systems built around your brand voice.",
    deliverables: [
      {
        number: "01",
        title: "Context-aware CMS pipelines",
        description: "Feed product changelogs, sales calls, and positioning docs straight into structured drafts.",
        bullets: ["Sanity & Webflow API hooks", "Claude-powered drafting", "Brand tone guardrails"],
      },
      {
        number: "02",
        title: "Programmatic page generation",
        description: "Scale localized, integration, and industry pages with structured QA.",
        bullets: ["Schema validation", "Automated internal linking", "Human review queues"],
      },
      {
        number: "03",
        title: "llms.txt & agent endpoints",
        description: "Make your website legible to AI shopping and research agents.",
        bullets: ["Clean Markdown mirrors", "Structured product specs", "Automated freshness sync"],
      },
    ],
    phases: [
      { step: "PHASE 01", title: "Context & Stack Mapping", duration: "Week 1", description: "Connect knowledge bases, positioning rules, and target CMS schemas." },
      { step: "PHASE 02", title: "Workflow Engineering", duration: "Weeks 2–3", description: "Build prompts, validation checks, and CMS publishing bridges." },
      { step: "PHASE 03", title: "Team Rollout & Tuning", duration: "Week 4", description: "Train editors and refine output quality against real conversions." },
    ],
    metrics: [
      { value: "5×", label: "Faster structured page production" },
      { value: "100%", label: "Human approval before publish" },
      { value: "Claude", label: "Official Anthropic implementation partner" },
    ],
    faqs: [
      {
        question: "Will AI-assisted workflows publish generic content automatically?",
        answer: "Never. We build human-in-the-loop workflows grounded in your proprietary product context, with strict schema and editorial approval gates.",
      },
    ],
  },
];

export const SOLUTION_PAGES: ServiceOrSolutionPage[] = [
  {
    slug: "ai-native-website",
    kind: "solution",
    category: "Solution",
    eyebrow: "AI-NATIVE WEBSITE",
    headline: "A website built to scale.",
    subheadline:
      "We launch a fast website on a coded design system, clean analytics and an AI-ready CMS. Not just a new site, a growth asset your team can build on from day one.",
    ctaLabel: "See the three phases",
    heroTheme: "indigo",
    sectionTitle: "Your website should be a growth asset. Right now it is a bottleneck.",
    sectionLead: "Performance by default. Built as a system. AI-ready from day one.",
    deliverables: [
      {
        number: "01",
        title: "Performance by default",
        description: "98+ Lighthouse scores, 1.1s LCP, and resilient edge-ready architecture.",
        bullets: ["Sub-second page transitions", "Clean semantic DOM", "Zero bloated scripts"],
      },
      {
        number: "02",
        title: "Built as a system",
        description: "Every section is a composable block so marketing launches pages without waiting on engineering.",
        bullets: ["Tokenized Figma-to-code", "Reusable page templates", "Consistent responsive grids"],
      },
      {
        number: "03",
        title: "AI-ready from day one",
        description: "Structured schemas, clean Markdown/JSON context, and PostHog funnel instrumentation built in.",
        bullets: ["PostHog funnel tracking", "469+ migration redirects", "AEO structured schema"],
      },
    ],
    phases: [
      { step: "PHASE 01", title: "Homepage and foundations", duration: "Weeks 1–2", description: "Messaging hierarchy, visual design system, and flagship homepage architecture." },
      { step: "PHASE 02", title: "High-intent pages and custom design", duration: "Weeks 3–4", description: "Product, solutions, pricing, and interactive conversion flows." },
      { step: "PHASE 03", title: "Content pages and migration at scale", duration: "Weeks 5–6", description: "CMS collections, 301 redirects, QA testing, and analytics launch." },
    ],
    metrics: [
      { value: "98", label: "Mobile Lighthouse Performance" },
      { value: "469/469", label: "Records & redirects migrated cleanly" },
      { value: "6 wks", label: "Typical full system launch" },
    ],
    faqs: [
      {
        question: "How is this different from a regular website project?",
        answer: "Instead of delivering static one-off pages that break as soon as you add a new product line, we build a documented, analytics-instrumented system built for weekly growth.",
      },
      {
        question: "Which platform will you build on?",
        answer: "We build primarily on Webflow Enterprise, Next.js + Sanity, or Astro depending on your team's stack and publishing speed requirements.",
      },
      {
        question: "Can you migrate our existing content?",
        answer: "Yes. Every migration includes full URL inventory, 301 redirect mapping, and zero-loss CMS import.",
      },
    ],
  },
  {
    slug: "growth-cro",
    kind: "solution",
    category: "Solution",
    eyebrow: "WEBSITE GROWTH + CRO",
    headline: "Websites that keep converting.",
    subheadline:
      "Turn launch momentum into compounding pipeline with continuous experimentation, funnel diagnostics, and weekly page shipping.",
    ctaLabel: "Grow your conversion rate",
    heroTheme: "emerald",
    sectionTitle: "Launch is day one, not the finish line.",
    sectionLead: "One embedded team handling analytics, hypotheses, design, and build.",
    deliverables: [
      {
        number: "01",
        title: "Conversion diagnostics",
        description: "Pinpoint why high-intent visitors drop before booking a demo.",
        bullets: ["PostHog & GA4 funnel telemetry", "Scroll & click depth review", "Form field drop-off audit"],
      },
      {
        number: "02",
        title: "Weekly A/B testing",
        description: "Continuous hypothesis sprints across hero messaging, pricing, and CTAs.",
        bullets: ["Rapid test design & build", "Clean experiment QA", "Statistical readout"],
      },
      {
        number: "03",
        title: "New GTM pages on demand",
        description: "Comparison, vertical, and product launch pages shipped every sprint.",
        bullets: ["48h modular landing turnarounds", "Sales-aligned messaging", "Zero dev bottleneck"],
      },
    ],
    phases: [
      { step: "PHASE 01", title: "Telemetry & Baseline", duration: "Week 1", description: "Validate event tracking and establish funnel conversion benchmarks." },
      { step: "PHASE 02", title: "Quick-Win Fixes", duration: "Weeks 2–3", description: "Eliminate obvious mobile, copy, and form friction immediately." },
      { step: "PHASE 03", title: "Compounding Experimentation", duration: "Monthly", description: "Run structured tests and scale winning patterns across the site." },
    ],
    metrics: [
      { value: "+176%", label: "Conversion lift on flagship rebuilds" },
      { value: "+75%", label: "Higher sales-form completion" },
      { value: "Weekly", label: "Shipping & testing cadence" },
    ],
    faqs: [
      {
        question: "Do we need an internal developer to run experiments?",
        answer: "No. Our senior designers and engineers implement, QA, and ship every test variant directly.",
      },
    ],
  },
  {
    slug: "ads",
    kind: "solution",
    category: "Solution",
    eyebrow: "ADS DESIGN & LANDING PAGES",
    headline: "Ads that make your product click.",
    subheadline:
      "Cohesive paid creative and dedicated high-converting landing pages engineered by one team so every dollar of ad spend lands on a page built to close.",
    ctaLabel: "Build your next campaign",
    heroTheme: "magenta",
    sectionTitle: "Stop sending paid clicks to generic homepages.",
    sectionLead: "Consistent message match from LinkedIn & Meta feed to booked demo.",
    deliverables: [
      {
        number: "01",
        title: "Paid social creative sprints",
        description: "High-contrast static, carousel, and motion ads built to stop B2B scrolls.",
        bullets: ["50+ creative variations", "Multiple ICP hooks", "Platform-native framing"],
      },
      {
        number: "02",
        title: "Campaign landing pages",
        description: "Focused landing pages tailored to the exact promise of each ad group.",
        bullets: ["Zero nav leakage", "Targeted proof & metrics", "Frictionless demo capture"],
      },
      {
        number: "03",
        title: "Full-funnel iteration",
        description: "Creative refreshes informed by actual downstream qualified pipeline.",
        bullets: ["CTR & CVR pairing", "Creative fatigue prevention", "Weekly variant drops"],
      },
    ],
    phases: [
      { step: "PHASE 01", title: "Offer & Angle Mapping", duration: "Week 1", description: "Align ad hooks, audience segments, and landing page conversion goals." },
      { step: "PHASE 02", title: "Creative & Landing Build", duration: "Week 2", description: "Produce ad batches and launch dedicated message-matched landing pages." },
      { step: "PHASE 03", title: "Optimize & Scale", duration: "Ongoing", description: "Refresh top performers and expand winning campaign funnels." },
    ],
    metrics: [
      { value: "50", label: "Ads delivered in 2 weeks" },
      { value: "3.2%", label: "Average paid social CTR benchmark" },
      { value: "+75%", label: "Higher sales-form conversion" },
    ],
    faqs: [
      {
        question: "Do you run media buying or focus on creative & landing pages?",
        answer: "We specialize in the creative, messaging, and landing page conversion engine—working seamlessly alongside your internal growth lead or paid media buyer.",
      },
    ],
  },
];

export const ALL_SERVICES_AND_SOLUTIONS = [...SERVICE_PAGES, ...SOLUTION_PAGES];
