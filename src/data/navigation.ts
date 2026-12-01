import { PIXVARSE_BRAND } from "./brand";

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
  text: "Flagship WordPress, Custom Web & Software Engineering",
  ctaLabel: "Read our vision",
  href: "/manifesto",
};

export const SERVICES_MEGA_MENU: MegaMenuColumn[] = [
  {
    heading: "WORDPRESS & WEB FLAGSHIP",
    items: [
      {
        label: "Custom WordPress Development",
        href: "/services/wordpress-development",
        description: "Flagship custom themes, Gutenberg/ACF Pro, plugins & security.",
        iconKey: "code",
      },
      {
        label: "Elementor & Divi 5 Development",
        href: "/services/elementor-divi-development",
        description: "Systematized Elementor Pro, Divi & Divi 5 modular builds.",
        iconKey: "layers",
      },
      {
        label: "WooCommerce & E-Commerce",
        href: "/services/woocommerce-development",
        description: "High-converting WooCommerce stores & tailored checkout flows.",
        iconKey: "layout",
      },
      {
        label: "WordPress Migration & Hardening",
        href: "/services/website-migration",
        description: "Zero-downtime CMS migrations, speed tuning & SEO safety.",
        iconKey: "shuffle",
      },
    ],
  },
  {
    heading: "DESIGN & CUSTOM SOFTWARE",
    items: [
      {
        label: "Web Design & UI/UX",
        href: "/services/web-design",
        description: "Conversion-focused corporate websites & Figma design systems.",
        iconKey: "layout",
      },
      {
        label: "Custom Web & SaaS Apps",
        href: "/services/website-development",
        description: "React, Next.js, Laravel APIs & custom software architecture.",
        iconKey: "code",
      },
      {
        label: "Branding & Visual Identity",
        href: "/services/branding",
        description: "Cohesive visual systems, typography & brand guidelines.",
        iconKey: "gem",
      },
      {
        label: "Webflow & Motion Systems",
        href: "/services/webflow-development",
        description: "Enterprise Webflow builds & interactive product motion.",
        iconKey: "film",
      },
    ],
  },
  {
    heading: "GROWTH, SEO & AI SYSTEMS",
    items: [
      {
        label: "WordPress Care & Maintenance",
        href: "/services/website-growth",
        description: "Security monitoring, updates & Core Web Vitals retainers.",
        iconKey: "wrench",
      },
      {
        label: "WordPress & Technical SEO",
        href: "/services/seo-optimization",
        description: "Schema architecture, Core Web Vitals & organic growth SEO.",
        iconKey: "search",
      },
      {
        label: "CRO & Experimentation",
        href: "/services/cro",
        description: "Landing page optimization & data-backed conversion lifts.",
        iconKey: "trending",
      },
      {
        label: "AI Integration & Automation",
        href: "/services/ai-workflows",
        description: "API integrations, custom automation & AI workflows.",
        iconKey: "cpu",
      },
    ],
  },
];

export const OUR_WORK_MEGA_MENU = {
  links: [
    { label: "Architecture Showcases", href: "/case-studies", iconKey: "sparkles" as const },
    { label: "Capability Portfolio", href: "/projects", iconKey: "compass" as const },
    { label: "Partnership Standards", href: "/clients", iconKey: "users" as const },
  ],
  featuredCaseStudy: {
    brand: "PIXVARSE SHOWCASE",
    tags: ["WORDPRESS", "FLAGSHIP"],
    summary:
      "Modular WordPress enterprise architecture combining custom Gutenberg/ACF Pro blocks, hardened security, and clean Core Web Vitals engineering.",
    href: "/case-studies/corporate-consulting-platform",
    metrics: [
      { value: "ACF + Core", label: "zero bloated page-builder overhead" },
      { value: "Clean Code", label: "built for speed & team autonomy" },
    ],
  },
};

export const COMPANY_MEGA_MENU = {
  companyLinks: [
    { label: "About & Founder (Juel Rahman)", href: "/about", iconKey: "users" as const },
    { label: "Agency Manifesto", href: "/manifesto", iconKey: "file" as const },
    { label: "Careers & Collaborations", href: "/careers", iconKey: "compass" as const },
    { label: "Start a Project", href: "/contact", iconKey: "sparkles" as const },
  ],
  jobLinks: [
    { label: "WordPress Engineer", href: "/careers/wordpress-engineer" },
    { label: "Full-Stack Web Developer", href: "/careers/fullstack-developer" },
    { label: "UI/UX & Product Designer", href: "/careers/senior-web-designer" },
    { label: "Technical SEO Specialist", href: "/careers/growth-expert" },
  ],
  teamHotspots: [
    { name: "WordPress Core", role: "Themes, Plugins & Security", x: 32, y: 37 },
    { name: "Founder Leadership", role: "Juel Rahman · Dhaka, BD", x: 50, y: 50 },
    { name: "Full-Stack Apps", role: "React, Next.js & Laravel", x: 68, y: 37 },
    { name: "Visual & UI/UX", role: "Elementor, Divi 5 & Figma", x: 34, y: 64 },
    { name: "Growth & SEO", role: "Technical SEO & CRO", x: 66, y: 64 },
  ],
};

export const RESOURCES_MEGA_MENU = {
  links: [
    { label: "Insights & Blog", href: "/blog", iconKey: "newspaper" as const },
    { label: "Agency & Tech Partnerships", href: "/partners", iconKey: "handshake" as const },
    { label: "Architecture Directory", href: "/saas-showcase", iconKey: "gallery" as const },
    { label: "Startup MVP Solutions", href: "/fundraising", iconKey: "coins" as const },
  ],
  featuredStory: {
    tag: "WORDPRESS",
    title: "Custom WordPress Themes vs Page Builders: Choosing the Right Architecture",
    excerpt:
      "How businesses decide between bespoke Gutenberg/ACF themes, Divi 5, and Elementor Pro for long-term speed, maintainability, and SEO.",
    author: "Juel Rahman",
    date: "Pixvarse Editorial",
    href: "/blog/custom-wordpress-vs-page-builders",
  },
  latestFundraising: [
    {
      company: "WordPress Flagship",
      amount: "CORE",
      detail: "Custom themes, Elementor, Divi 5 & WooCommerce",
      href: "/services/wordpress-development",
    },
    {
      company: "Custom Software",
      amount: "WEB",
      detail: "Next.js, React, Laravel & REST API architecture",
      href: "/services/website-development",
    },
    {
      company: "Growth & SEO",
      amount: "CRO",
      detail: "Technical SEO, Core Web Vitals & conversion pages",
      href: "/services/seo-optimization",
    },
  ],
};

export const FOOTER_COLUMNS = [
  {
    title: "FLAGSHIP SERVICES",
    links: [
      { label: "WordPress Development", href: "/services/wordpress-development" },
      { label: "Elementor & Divi 5", href: "/services/elementor-divi-development" },
      { label: "WooCommerce Stores", href: "/services/woocommerce-development" },
      { label: "Web & Custom Software", href: "/services/website-development" },
    ],
  },
  {
    title: "SOLUTIONS",
    links: [
      { label: "Custom WordPress Solutions", href: "/solutions/ai-native-website" },
      { label: "Website Growth & CRO", href: "/solutions/growth-cro" },
      { label: "Landing Pages & Ads", href: "/solutions/ads" },
      { label: "AI & API Automation", href: "/services/ai-workflows" },
    ],
  },
  {
    title: "PIXVARSE",
    links: [
      { label: "About & Founder", href: "/about" },
      { label: "Agency Vision", href: "/manifesto" },
      { label: "All Services", href: "/services" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "PORTFOLIO & INSIGHTS",
    links: [
      { label: "Architecture Showcases", href: "/case-studies" },
      { label: "Project Directory", href: "/projects" },
      { label: "Engineering Blog", href: "/blog" },
      { label: "Tech Showcase", href: "/saas-showcase" },
    ],
  },
  {
    title: "DIRECT CONTACT",
    links: [
      { label: "Start a Project", href: "/contact" },
      { label: PIXVARSE_BRAND.contact.primaryEmail, href: PIXVARSE_BRAND.contact.mailtoPrimary },
      { label: PIXVARSE_BRAND.contact.supportEmail, href: PIXVARSE_BRAND.contact.mailtoSupport },
      { label: `WhatsApp ${PIXVARSE_BRAND.contact.whatsappDisplay}`, href: PIXVARSE_BRAND.contact.whatsappUrl },
    ],
  },
];

export const AI_SUMMARY_PROMPTS = [
  { name: "WordPress", href: "/services/wordpress-development" },
  { name: "Founder", href: "/about" },
  { name: "Showcases", href: "/case-studies" },
  { name: "Insights", href: "/blog" },
  { name: "Contact", href: "/contact" },
];
