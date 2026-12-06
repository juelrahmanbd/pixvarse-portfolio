import type { Metadata } from "next";
import Link from "next/link";
import { PIXVARSE_BRAND } from "@/data/brand";

const PAGE_URL = `${PIXVARSE_BRAND.siteUrl}/services/wordpress-development`;

export const metadata: Metadata = {
  title: "WordPress Development | Pixvarse",
  description:
    "Custom WordPress websites and scalable digital experiences built for performance, flexibility, and long-term business growth—including Elementor, Divi, WooCommerce, custom themes/plugins, speed, and security.",
  keywords: [
    "WordPress Development",
    "Custom WordPress Development",
    "Elementor Development",
    "Divi Development",
    "WooCommerce Development",
    "WordPress Plugin Development",
    "WordPress Performance Optimization",
    "WordPress Maintenance",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "WordPress Development | Pixvarse",
    description:
      "Custom WordPress websites and scalable digital experiences built for performance, flexibility, and long-term business growth.",
    url: PAGE_URL,
    images: [{ url: PIXVARSE_BRAND.ogImage, width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WordPress Development | Pixvarse",
    description:
      "Custom WordPress, Elementor, Divi, WooCommerce, plugin engineering, performance, and maintenance by Pixvarse.",
    images: [PIXVARSE_BRAND.ogImage],
  },
};

const CAPABILITIES = [
  {
    num: "01",
    title: "Custom WordPress Website Development",
    summary:
      "Tailored business and corporate websites engineered with clean templates, responsive accessible interfaces, and structured editing workflows.",
    items: [
      "Custom WordPress website development",
      "Business and corporate websites",
      "Custom page templates and theme architecture",
      "Figma to WordPress development",
      "Responsive and accessible interfaces",
      "Custom Gutenberg block-based experiences",
    ],
  },
  {
    num: "02",
    title: "Elementor Development",
    summary:
      "Modular Elementor Pro builds designed for visual flexibility without bloated markup or layout drift.",
    items: [
      "Elementor website development",
      "Elementor Pro implementation",
      "Custom Elementor layouts and templates",
      "Custom widgets and reusable sections",
      "Elementor theme customization",
      "Existing Elementor website improvements",
    ],
  },
  {
    num: "03",
    title: "Divi Development",
    summary:
      "Structured Divi and Divi 5 websites built with reusable global modules and maintainable design systems.",
    items: [
      "Divi website development",
      "Divi 5 implementation",
      "Custom Divi layouts",
      "Reusable global modules and design systems",
      "Divi customization and migration",
    ],
  },
  {
    num: "04",
    title: "WooCommerce Development",
    summary:
      "High-converting WooCommerce stores engineered for clear merchandising, reliable checkout, and operational automation.",
    items: [
      "Custom WooCommerce stores",
      "Product and category architecture",
      "Checkout and cart customization",
      "Payment gateway integration",
      "Shipping and order workflow integrations",
      "Store performance and usability improvements",
    ],
  },
  {
    num: "05",
    title: "Custom WordPress Theme & Plugin Development",
    summary:
      "Clean PHP and WordPress API engineering when off-the-shelf plugins cannot support your business logic.",
    items: [
      "Custom theme and child theme development",
      "Custom plugin development",
      "Custom post types and taxonomies",
      "Advanced Custom Fields (ACF) integration",
      "API and third-party integrations",
      "Custom functionality and automation",
    ],
  },
  {
    num: "06",
    title: "WordPress Migration & Modernization",
    summary:
      "Zero-surprise migrations and architectural upgrades that protect search rankings and URL equity.",
    items: [
      "Website and hosting migration",
      "WordPress redesign and modernization",
      "Existing website architecture improvement",
      "Content migration",
      "URL and SEO preservation",
      "WordPress-to-custom-architecture migration",
    ],
  },
  {
    num: "07",
    title: "WordPress Speed & Performance Optimization",
    summary:
      "Core Web Vitals tuning across caching, database queries, images, and front-end asset loading.",
    items: [
      "Core Web Vitals improvements (LCP, INP, CLS)",
      "Image and media optimization",
      "Caching configuration",
      "Database query and table optimization",
      "CSS/JS asset optimization",
      "Performance troubleshooting",
    ],
  },
  {
    num: "08",
    title: "WordPress Security & Maintenance",
    summary:
      "Proactive hardening, reliable backups, and ongoing technical stewardship to keep production sites stable.",
    items: [
      "WordPress security hardening",
      "Automated backup configuration",
      "Plugin and theme updates",
      "Malware cleanup and recovery",
      "Ongoing maintenance",
      "Technical troubleshooting",
    ],
  },
  {
    num: "09",
    title: "WordPress SEO & Technical Optimization",
    summary:
      "Search-ready site foundations built around clean semantic HTML, crawlability, and structured schema.",
    items: [
      "Technical SEO configuration",
      "Structured data (JSON-LD)",
      "XML sitemaps and indexing hygiene",
      "On-page technical implementation",
      "SEO migration support",
      "Performance and crawlability improvements",
    ],
  },
  {
    num: "10",
    title: "WordPress Integrations & Automation",
    summary:
      "Connect your website directly to CRM, payment, and operational workflows via clean REST APIs and webhooks.",
    items: [
      "CRM integrations",
      "Payment gateway integrations",
      "REST API integrations",
      "Third-party service connections",
      "Form and lead automation",
      "Business workflow automation",
    ],
  },
];

const APPROACH_STEPS = [
  {
    step: "01",
    title: "Architecture & Content Audit",
    body: "We map content types, custom fields, plugin dependencies, URLs, and performance bottlenecks before writing code.",
  },
  {
    step: "02",
    title: "Clean Theme, Builder & Data Modeling",
    body: "Whether custom Gutenberg/ACF, Elementor Pro, or Divi 5, we build reusable sections with strict design consistency and minimal overhead.",
  },
  {
    step: "03",
    title: "Performance, Security & SEO Hardening",
    body: "Every build undergoes Core Web Vitals tuning, caching setup, security hardening, and technical SEO verification before launch.",
  },
  {
    step: "04",
    title: "Seamless Launch & Ongoing Care",
    body: "We handle staging-to-production deployment, redirect checks, team handoff, and long-term maintenance.",
  },
];

const FAQS = [
  {
    q: "Should we choose a custom WordPress theme, Elementor, or Divi?",
    a: "Custom Gutenberg/ACF themes deliver maximum speed and strict design control. Elementor Pro and Divi (including Divi 5) work well when marketing teams want visual page-building autonomy with reusable global modules. We recommend the approach that best matches your editorial workflow and performance goals.",
  },
  {
    q: "Can you improve an existing slow or cluttered WordPress site without rebuilding from scratch?",
    a: "Yes. We frequently audit existing WordPress and WooCommerce sites to remove conflicting plugins, optimize database queries, configure caching, compress assets, and clean up front-end bottlenecks while preserving live URLs.",
  },
  {
    q: "How do you protect SEO during a WordPress redesign or migration?",
    a: "We inventory all existing URLs, set up explicit 301 redirect maps where paths change, preserve canonical tags and structured data, and verify sitemaps and Core Web Vitals before and after launch.",
  },
  {
    q: "Do you build custom WordPress plugins and API integrations?",
    a: "Yes. When business logic goes beyond standard plugins, we engineer lightweight custom plugins, custom post types, ACF architectures, and REST API/webhook integrations with CRMs and payment systems.",
  },
];

export default function WordPressDevelopmentPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "WordPress Development",
        serviceType: "WordPress Development",
        description:
          "Custom WordPress websites and scalable digital experiences built for performance, flexibility, and long-term business growth.",
        url: PAGE_URL,
        provider: {
          "@type": "Organization",
          name: PIXVARSE_BRAND.displayName,
          url: PIXVARSE_BRAND.siteUrl,
          email: PIXVARSE_BRAND.contact.email,
          telephone: PIXVARSE_BRAND.contact.phone,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Dhaka",
            addressCountry: "BD",
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: PIXVARSE_BRAND.siteUrl },
          { "@type": "ListItem", position: 2, name: "WordPress Development", item: PAGE_URL },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main id="main" className="overflow-x-clip">
        {/* Hero Section */}
        <section className="bg-dark-950 text-light-950 pt-36 pb-20 md:pt-44 md:pb-28">
          <div className="mx-auto w-[calc(100%-var(--site--margin,1.5rem)*2)] max-w-[90rem]">
            <div className="max-w-4xl space-y-6">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-light-500"
              >
                <Link href="/" className="hover:text-light-950 transition-colors">
                  Home
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-brand-400">WordPress Development</span>
              </nav>

              <h1 className="text-4xl font-normal tracking-tight text-white sm:text-5xl md:text-6xl leading-[1.06]">
                WordPress Development
              </h1>

              <p className="max-w-3xl text-lg leading-relaxed text-light-700 sm:text-xl">
                Custom WordPress websites and scalable digital experiences built
                for performance, flexibility, and long-term business growth.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center gap-3 bg-light-950 px-6 text-sm font-medium text-dark-950 transition-colors hover:bg-light-800"
                >
                  <span>Start a WordPress project</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <a
                  href={`mailto:${PIXVARSE_BRAND.contact.email}`}
                  className="inline-flex h-11 items-center border border-white/20 px-6 text-sm font-medium text-light-950 transition-colors hover:border-white/50"
                >
                  <span>{PIXVARSE_BRAND.contact.email}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities Grid */}
        <section
          aria-label="WordPress capabilities"
          className="bg-light-950 text-dark-950 py-20 md:py-28 border-b border-black/10"
        >
          <div className="mx-auto w-[calc(100%-var(--site--margin,1.5rem)*2)] max-w-[90rem]">
            <div className="mb-14 max-w-3xl space-y-3">
              <p className="text-xs font-medium uppercase tracking-widest text-brand-600">
                Full-Stack WordPress Engineering
              </p>
              <h2 className="text-3xl font-normal tracking-tight sm:text-4xl md:text-5xl">
                Ten specialized WordPress capabilities under one roof.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {CAPABILITIES.map((cap) => (
                <div
                  key={cap.num}
                  className="flex flex-col justify-between border border-black/10 bg-white p-7 sm:p-8"
                >
                  <div className="space-y-4">
                    <span className="text-xs font-medium uppercase tracking-widest text-brand-600">
                      {cap.num}
                    </span>
                    <h3 className="text-2xl font-medium tracking-tight text-dark-950">
                      {cap.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-dark-600">
                      {cap.summary}
                    </p>
                    <ul className="space-y-2 border-t border-black/10 pt-4 text-sm text-dark-700">
                      {cap.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-1.5 size-1.5 shrink-0 bg-brand-600" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Development Approach & Tech Stack */}
        <section className="bg-dark-950 text-light-950 py-20 md:py-28">
          <div className="mx-auto w-[calc(100%-var(--site--margin,1.5rem)*2)] max-w-[90rem]">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-5">
                <p className="text-xs font-medium uppercase tracking-widest text-brand-400">
                  Development Approach
                </p>
                <h2 className="text-3xl font-normal tracking-tight text-white sm:text-4xl">
                  Engineered for maintainability, not plugin bloat.
                </h2>
                <p className="text-base leading-relaxed text-light-600">
                  We combine clean WordPress core architecture with modern front-end
                  standards so marketing teams can publish quickly without
                  compromising speed, security, or search rankings.
                </p>

                <div className="pt-4">
                  <p className="mb-3 text-xs font-medium uppercase tracking-widest text-light-500">
                    Platform &amp; Technology Expertise
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "WordPress",
                      "Elementor Pro",
                      "Divi & Divi 5",
                      "WooCommerce",
                      "Gutenberg",
                      "ACF Pro",
                      "Custom Plugins",
                      "REST API",
                      "PHP",
                      "Core Web Vitals",
                      "Technical SEO",
                    ].map((tech) => (
                      <span
                        key={tech}
                        className="border border-white/15 px-3 py-1.5 text-xs text-light-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {APPROACH_STEPS.map((st) => (
                  <div
                    key={st.step}
                    className="border border-white/10 bg-dark-900 p-6 space-y-3"
                  >
                    <span className="text-xs font-medium uppercase tracking-widest text-brand-400">
                      Step {st.step}
                    </span>
                    <h3 className="text-xl font-medium text-white">
                      {st.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-light-600">
                      {st.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Related Services & Editorial Reading */}
        <section className="bg-light-950 text-dark-950 py-20 md:py-24 border-b border-black/10">
          <div className="mx-auto w-[calc(100%-var(--site--margin,1.5rem)*2)] max-w-[90rem]">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div className="space-y-5">
                <h2 className="text-2xl font-normal tracking-tight sm:text-3xl">
                  Related Services
                </h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    { href: "/services/website-development", label: "Website Development" },
                    { href: "/services/website-migration", label: "Website Migration" },
                    { href: "/services/seo-optimization", label: "SEO & AEO Optimization" },
                    { href: "/services/website-growth", label: "Website Growth" },
                  ].map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      className="flex items-center justify-between border border-black/10 bg-white p-4 text-sm font-medium text-dark-950 hover:border-brand-600 hover:text-brand-600 transition-colors"
                    >
                      <span>{s.label}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="space-y-5">
                <h2 className="text-2xl font-normal tracking-tight sm:text-3xl">
                  Related Engineering Guides
                </h2>
                <div className="space-y-3">
                  {[
                    {
                      href: "/blog/custom-wordpress-vs-nextjs",
                      label: "Custom WordPress vs Next.js: Choosing the Right Architecture",
                    },
                    {
                      href: "/blog/ecommerce-development-growth-experiences",
                      label: "E-commerce Development: Creating Shopping Experiences That Drive Growth",
                    },
                    {
                      href: "/blog/core-web-vitals-and-technical-seo",
                      label: "Core Web Vitals and Technical SEO: Building Websites That Perform",
                    },
                  ].map((b) => (
                    <Link
                      key={b.href}
                      href={b.href}
                      className="flex items-center justify-between border border-black/10 bg-white p-4 text-sm font-medium text-dark-950 hover:border-brand-600 hover:text-brand-600 transition-colors"
                    >
                      <span>{b.label}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ & CTA */}
        <section className="bg-light-950 text-dark-950 py-20 md:py-24">
          <div className="mx-auto w-[calc(100%-var(--site--margin,1.5rem)*2)] max-w-[90rem]">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs font-medium uppercase tracking-widest text-brand-600">
                  FAQ
                </p>
                <h2 className="text-3xl font-normal tracking-tight sm:text-4xl">
                  Common questions about WordPress projects.
                </h2>
              </div>

              <div className="lg:col-span-7 divide-y divide-black/10 border-y border-black/10">
                {FAQS.map((f) => (
                  <details key={f.q} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium text-dark-950">
                      <span>{f.q}</span>
                      <span className="text-xl text-dark-500 group-open:rotate-45 transition-transform">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-dark-600">
                      {f.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>

            <div className="mt-20 bg-dark-950 p-8 text-light-950 sm:p-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-medium uppercase tracking-widest text-brand-400">
                  {PIXVARSE_BRAND.displayName} · {PIXVARSE_BRAND.location}
                </p>
                <h2 className="text-2xl font-normal text-white sm:text-3xl">
                  Ready to build or modernize your WordPress platform?
                </h2>
                <p className="text-sm text-light-600">
                  Reach out directly via {PIXVARSE_BRAND.contact.email} or{" "}
                  {PIXVARSE_BRAND.contact.phone}, or book a scoping call.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center gap-3 bg-light-950 px-6 text-sm font-medium text-dark-950 hover:bg-light-800 transition-colors"
                >
                  <span>Start a project</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <a
                  href={`tel:${PIXVARSE_BRAND.contact.phone}`}
                  className="inline-flex h-11 items-center border border-white/20 px-6 text-sm font-medium text-light-950 hover:border-white/50 transition-colors"
                >
                  <span>{PIXVARSE_BRAND.contact.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
