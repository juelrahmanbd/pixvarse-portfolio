export const PIXVARSE_BRAND = {
  name: "PIXVARSE",
  shortName: "Pixvarse",
  tagline: "Flagship WordPress, Web & Software Engineering Agency",
  headline: "Built for teams scaling on the web.",
  subheadline:
    "Pixvarse designs, engineers, and optimizes high-performing WordPress platforms, custom web applications, software systems, and growth foundations for ambitious businesses and partner agencies.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://pixvarse.com",
  repositoryUrl: "https://github.com/juelrahmanbd/pixvarse-portfolio",
  location: {
    city: "Dhaka",
    country: "Bangladesh",
    display: "Dhaka, Bangladesh",
    coverage: "Serving clients & agency partners globally",
  },
  contact: {
    primaryEmail: "contact@pixvarse.com",
    supportEmail: "support@pixvarse.com",
    whatsappDisplay: "+880 1304555973",
    whatsappUrl: "https://wa.me/8801304555973",
    mailtoPrimary: "mailto:contact@pixvarse.com",
    mailtoSupport: "mailto:support@pixvarse.com",
  },
  founder: {
    name: "Juel Rahman",
    role: "Founder & CEO of Pixvarse",
    tagline: "Founder-Led Engineering. Built Without Agency Bloat.",
    // Replace public/assets/images/founder-portrait.svg with your final portrait (.jpg/.webp/.png)
    // and update portraitSrc below when ready.
    portraitSrc: "/assets/images/founder-portrait.svg",
    portraitAlt: "Juel Rahman — Founder & CEO of Pixvarse (Replaceable Portrait Slot)",
    shortBio:
      "Juel Rahman is the Founder & CEO of Pixvarse, a digital development and technology agency based in Dhaka, Bangladesh. Specializing in custom WordPress architecture, Elementor, Divi 5, WooCommerce, Laravel, React, Next.js, and technical SEO, Juel leads direct engineering partnerships for businesses and digital agencies worldwide.",
    extendedBio: [
      "Pixvarse was founded with a straightforward premise: businesses and partner agencies deserve direct access to senior engineering execution without layers of account-manager dilution or bloated template code.",
      "With hands-on expertise spanning custom WordPress theme & plugin engineering, Elementor Pro, Divi & Divi 5 ecosystems, WooCommerce storefronts, Laravel APIs, and modern React/Next.js frontends, Pixvarse delivers maintainable platforms engineered for Core Web Vitals speed, security hardening, and long-term search visibility.",
      "From clean corporate websites to full-stack web applications and AI-assisted workflows, every engagement is built to be owned, scaled, and operated by your team with confidence.",
    ],
    focusAreas: [
      "Custom WordPress, Gutenberg & ACF Pro Architecture",
      "Elementor Pro, Divi & Divi 5 Systematized Builds",
      "WooCommerce & Conversion-Focused Business Websites",
      "React, Next.js, TypeScript & Laravel Applications",
      "Technical SEO, Core Web Vitals & Security Hardening",
      "White-Label Technical Partnerships for Digital Agencies",
    ],
    confirmationFields: [
      { label: "Portrait Photograph", value: "Placeholder active — upload Juel Rahman portrait to public/assets/images/" },
      { label: "Years Active / Team Headcount", value: "Pending Founder confirmation before adding numeric claims" },
      { label: "Named Client Testimonials", value: "Pending Founder approval before publishing client names" },
    ],
  },
  socials: {
    github: "https://github.com/juelrahmanbd",
    whatsapp: "https://wa.me/8801304555973",
  },
  legal: {
    copyright: `© ${new Date().getFullYear()} Pixvarse. All rights reserved. Dhaka, Bangladesh.`,
  },
};
