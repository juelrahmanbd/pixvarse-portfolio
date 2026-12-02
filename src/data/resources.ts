export interface BlogArticle {
  slug: string;
  title: string;
  tag: string;
  readTime: string;
  publishedAt: string;
  author: string;
  excerpt: string;
  coverImage: string;
  sections: { heading: string; body: string }[];
}

export interface StackShowcaseItem {
  slug: string;
  name: string;
  category:
    | "WordPress"
    | "Visual Builders"
    | "E-Commerce"
    | "Frontend"
    | "Backend & APIs"
    | "SEO & Speed"
    | "Security & Care"
    | "AI & Automation";
  tagline: string;
  website: string;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "custom-wordpress-vs-page-builders",
    title: "Custom WordPress Themes vs Elementor & Divi 5: Choosing the Right Architecture",
    tag: "WORDPRESS ENGINEERING",
    readTime: "7 min read",
    publishedAt: "Pixvarse Engineering Guide",
    author: "Juel Rahman",
    excerpt:
      "When should a business choose a bespoke Gutenberg/ACF Pro WordPress theme, versus a clean Elementor Pro or Divi 5 build? Here is the practical engineering tradeoff.",
    coverImage: "/assets/blog/blog-wordpress-arch.jpg",
    sections: [
      {
        heading: "1. When Custom Gutenberg + ACF Pro Wins",
        body: "For corporate websites prioritizing top Core Web Vitals scores, strict brand governance, and lean markup without extra visual-builder scripts, a custom WordPress theme paired with modular ACF Pro or native Gutenberg blocks delivers unmatched speed and stability.",
      },
      {
        heading: "2. When Elementor Pro or Divi 5 Shines",
        body: "When internal marketing teams or partner agencies want visual control over campaign landing pages, global presets, dynamic Theme Builder templates, and clean child-theme extensions allow fast shipping — provided third-party add-on bloat is strictly avoided.",
      },
      {
        heading: "3. Pixvarse’s Clean Engineering Standard",
        body: "Whichever path fits your team, we enforce shallow DOM hierarchy, clean semantic headings, WebP/SVG assets, staging verification, and full Git version control.",
      },
    ],
  },
  {
    slug: "wordpress-speed-and-core-web-vitals-guide",
    title: "How to Fix Slow WordPress Websites & Pass Core Web Vitals",
    tag: "PERFORMANCE & SEO",
    readTime: "6 min read",
    publishedAt: "Pixvarse Technical Guide",
    author: "Juel Rahman",
    excerpt:
      "A practical breakdown of diagnosing render-blocking scripts, unindexed WooCommerce queries, LCP bottlenecks, and layout shift (CLS) in production WordPress builds.",
    coverImage: "/assets/blog/blog-performance-seo.jpg",
    sections: [
      {
        heading: "1. Prune Heavy Plugins Before Adding Caching",
        body: "Caching layers cannot hide bloated database queries or thirty conflicting JavaScript bundles. Removing redundant plugins and replacing heavy sliders with clean CSS/JS boosts speed at the root.",
      },
      {
        heading: "2. Protect LCP & Eliminate CLS",
        body: "Preload primary webfonts safely, give images explicit width and height attributes, prioritize hero media loading, and reserve container space cleanly across desktop and mobile breakpoints.",
      },
    ],
  },
  {
    slug: "woocommerce-architecture-for-higher-conversions",
    title: "Designing High-Converting WooCommerce Storefronts Without Bloat",
    tag: "WOOCOMMERCE",
    readTime: "6 min read",
    publishedAt: "Pixvarse Commerce Guide",
    author: "Juel Rahman",
    excerpt:
      "From responsive product filtering and fast cart drawers to clean Product schema and reliable payment gateways, here is how Pixvarse builds WooCommerce cleanly.",
    coverImage: "/assets/blog/blog-woocommerce-ux.jpg",
    sections: [
      {
        heading: "1. Mobile Shopping UX Matters Most",
        body: "A clear hierarchy for pricing, variations, stock clarity, and friction-free cart drawers keeps mobile shoppers moving smoothly toward checkout completion.",
      },
      {
        heading: "2. Upgrade-Safe Child Theme Overrides",
        body: "By using official WooCommerce hooks and template overrides inside a clean child theme, your storefront keeps custom aesthetics while staying compatible with security updates.",
      },
    ],
  },
  {
    slug: "when-to-choose-nextjs-or-laravel-over-wordpress",
    title: "WordPress vs Next.js vs Laravel: Picking the Right Web Stack",
    tag: "SOFTWARE ARCHITECTURE",
    readTime: "8 min read",
    publishedAt: "Pixvarse Architecture Notes",
    author: "Juel Rahman",
    excerpt:
      "Honest technical guidance on matching your business model to custom WordPress, React/Next.js, or Laravel without over-engineering or under-scoping.",
    coverImage: "/assets/mockups/pixvarse-saas-nextjs.jpg",
    sections: [
      {
        heading: "1. Content & Corporate Publishing -> WordPress",
        body: "When editorial velocity, SEO content marketing, or WooCommerce store operations are core, WordPress gives your team proven autonomy.",
      },
      {
        heading: "2. Custom Applications & Portals -> Next.js & Laravel",
        body: "When building multi-tenant SaaS dashboards, custom customer portals, complex permission matrices, or heavy API orchestration, TypeScript + Next.js or Laravel provides cleaner long-term boundaries.",
      },
    ],
  },
  {
    slug: "website-migration-without-losing-seo",
    title: "Safe WordPress & Website Migrations Without Losing Search Rankings",
    tag: "TECHNICAL SEO",
    readTime: "7 min read",
    publishedAt: "Pixvarse Migration Checklist",
    author: "Juel Rahman",
    excerpt:
      "How to map legacy URLs with 301 redirects, preserve structured JSON-LD schema, test staging environments thoroughly, and cut over DNS with zero downtime.",
    coverImage: "/assets/blog/blog-performance-seo.jpg",
    sections: [
      {
        heading: "1. Snapshot Before Touching DNS",
        body: "Export every indexed URL, title tag, meta description, canonical rule, and structured data type before building the replacement site.",
      },
      {
        heading: "2. Validate Redirects & Search Console",
        body: "Every legacy path needs a verified 301 target before launch day so backlinks and organic traffic flow uninterrupted into the new platform.",
      },
    ],
  },
  {
    slug: "white-label-wordpress-partnerships-for-agencies",
    title: "How Design Agencies Scale Engineering Capacity with White-Label WordPress Partners",
    tag: "AGENCY PARTNERSHIPS",
    readTime: "5 min read",
    publishedAt: "Pixvarse Agency Playbook",
    author: "Pixvarse Team",
    excerpt:
      "How creative and marketing studios partner cleanly with Pixvarse to translate Figma files into clean WordPress, Elementor, Divi 5, and React builds.",
    coverImage: "/assets/images/pixvarse-studio-workspace.jpg",
    sections: [
      {
        heading: "1. Pixel Fidelity & Clean Git Conventions",
        body: "Great design deserves faithful implementation across every desktop, tablet, and mobile breakpoint — delivered with predictable staging links and clear milestones.",
      },
    ],
  },
];

export function getBlogArticleBySlug(slug: string): BlogArticle {
  const existing = BLOG_ARTICLES.find((a) => a.slug === slug);
  if (existing) return existing;

  const readableTitle = slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (l) => l.toUpperCase());

  return {
    slug,
    title: readableTitle,
    tag: "PIXVARSE INSIGHT",
    readTime: "5 min read",
    publishedAt: "Pixvarse Editorial",
    author: "Juel Rahman",
    excerpt: `Practical engineering perspective on ${readableTitle.toLowerCase()} by the Pixvarse team.`,
    coverImage: "/assets/blog/blog-wordpress-arch.jpg",
    sections: [
      {
        heading: "Engineering Perspective",
        body: "Every Pixvarse guide breaks down practical architectural tradeoffs across WordPress, Elementor, Divi 5, WooCommerce, Next.js, Laravel, and Technical SEO.",
      },
    ],
  };
}

export const SHOWCASE_CATEGORIES = [
  "All",
  "WordPress",
  "Visual Builders",
  "E-Commerce",
  "Frontend",
  "Backend & APIs",
  "SEO & Speed",
  "Security & Care",
  "AI & Automation",
] as const;

export const SAAS_SHOWCASE_ITEMS: StackShowcaseItem[] = [
  { slug: "wordpress-core", name: "WordPress Core & Custom Themes", category: "WordPress", tagline: "Lightweight bespoke PHP themes & modular templates", website: "pixvarse.com/services/wordpress-development" },
  { slug: "gutenberg-blocks", name: "Custom Gutenberg Blocks", category: "WordPress", tagline: "Native React-powered editorial blocks with zero bloat", website: "pixvarse.com/services/wordpress-development" },
  { slug: "acf-pro-architecture", name: "ACF Pro Flexible Systems", category: "WordPress", tagline: "Structured corporate CMS schemas & dynamic fields", website: "pixvarse.com/services/wordpress-development" },
  { slug: "custom-plugin-dev", name: "Custom Plugin Engineering", category: "WordPress", tagline: "OOP PHP plugins, nonces, shortcodes & CRM bridges", website: "pixvarse.com/services/wordpress-development" },
  { slug: "elementor-pro", name: "Elementor Pro & Theme Builder", category: "Visual Builders", tagline: "Dynamic loops, global presets & clean asset tuning", website: "pixvarse.com/services/elementor-divi-development" },
  { slug: "divi-architecture", name: "Divi & Divi 5 Systems", category: "Visual Builders", tagline: "Custom child themes, modular presets & agency builds", website: "pixvarse.com/services/elementor-divi-development" },
  { slug: "woocommerce-custom", name: "WooCommerce Storefronts", category: "E-Commerce", tagline: "Custom catalogs, Ajax filtering & fast checkouts", website: "pixvarse.com/services/woocommerce-development" },
  { slug: "payment-gateways", name: "Stripe & Payment Gateways", category: "E-Commerce", tagline: "Subscription billing, checkout webhooks & order sync", website: "pixvarse.com/services/woocommerce-development" },
  { slug: "nextjs-app-router", name: "Next.js App Router", category: "Frontend", tagline: "SSR/SSG React marketing sites and scalable portals", website: "pixvarse.com/services/website-development" },
  { slug: "react-typescript", name: "React & Strict TypeScript", category: "Frontend", tagline: "Maintainable, type-safe UI component libraries", website: "pixvarse.com/services/website-development" },
  { slug: "tailwind-tokens", name: "Tailwind CSS Design Systems", category: "Frontend", tagline: "Tokenized typography, dark/light themes & responsive grids", website: "pixvarse.com/services/web-design" },
  { slug: "framer-motion-gsap", name: "Framer Motion & GSAP", category: "Frontend", tagline: "Reduced-motion safe interactive UI choreography", website: "pixvarse.com/services/motion-video-design" },
  { slug: "laravel-mvc", name: "Laravel MVC Applications", category: "Backend & APIs", tagline: "Custom SaaS backends, RBAC portals & clean architecture", website: "pixvarse.com/services/website-development" },
  { slug: "inertia-react", name: "Inertia.js Monoliths", category: "Backend & APIs", tagline: "Modern React interfaces powered directly by Laravel", website: "pixvarse.com/services/website-development" },
  { slug: "rest-apis-webhooks", name: "REST APIs & Webhooks", category: "Backend & APIs", tagline: "Reliable third-party integrations across CRM & ERP tools", website: "pixvarse.com/services/ai-workflows" },
  { slug: "technical-seo-schema", name: "Technical SEO & JSON-LD", category: "SEO & Speed", tagline: "Organization, LocalBusiness, Service & FAQ structured data", website: "pixvarse.com/services/seo-optimization" },
  { slug: "core-web-vitals", name: "Core Web Vitals Tuning", category: "SEO & Speed", tagline: "LCP, INP & CLS optimization across mobile and desktop", website: "pixvarse.com/services/seo-optimization" },
  { slug: "cro-landing-pages", name: "Conversion Landing Pages", category: "SEO & Speed", tagline: "Focused funnel flows paired cleanly with paid campaigns", website: "pixvarse.com/services/cro" },
  { slug: "security-hardening", name: "WordPress Security Hardening", category: "Security & Care", tagline: "Permissions, firewall rules & safe core/plugin staging", website: "pixvarse.com/services/website-growth" },
  { slug: "safe-site-migrations", name: "Zero-Downtime Migrations", category: "Security & Care", tagline: "301 redirect mapping and clean legacy cleanup", website: "pixvarse.com/services/website-migration" },
  { slug: "ai-api-workflows", name: "AI & Workflow Automation", category: "AI & Automation", tagline: "Guardrailed LLM pipelines & automated operations bridges", website: "pixvarse.com/services/ai-workflows" },
];

export function getSaasItemBySlug(slug: string): StackShowcaseItem {
  const existing = SAAS_SHOWCASE_ITEMS.find((i) => i.slug === slug);
  if (existing) return existing;
  return {
    slug,
    name: slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()),
    category: "WordPress",
    tagline: "Core Pixvarse engineering capability.",
    website: "pixvarse.com/services",
  };
}
