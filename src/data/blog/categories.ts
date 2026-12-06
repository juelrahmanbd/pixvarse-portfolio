import type { BlogCategory, BlogCategorySlug } from "./types";

export const BLOG_CATEGORIES: BlogCategory[] = [
  {
    slug: "digital-architecture",
    name: "Digital Architecture",
    description:
      "Technical guides on web engineering, CMS vs modern React architectures, e-commerce systems, Core Web Vitals, and Technical SEO.",
    seoTitle: "Digital Architecture Articles | Pixvarse Editorial",
    metaDescription:
      "Explore Pixvarse engineering guides on Custom WordPress vs Next.js, E-commerce systems, Core Web Vitals, and Technical SEO.",
  },
  {
    slug: "software-and-saas",
    name: "Software & SaaS",
    description:
      "Deep dives into SaaS product engineering, MVP validation, multi-tenant architecture, application security, and scalable web software.",
    seoTitle: "Software & SaaS Engineering Articles | Pixvarse Editorial",
    metaDescription:
      "Read Pixvarse insights on SaaS product development, MVP validation, scalable web application architecture, performance, and security.",
  },
  {
    slug: "ai-and-automation",
    name: "AI & Automation",
    description:
      "Practical architecture for integrating AI workflows, autonomous agents, and reliable business process automation into real operations.",
    seoTitle: "AI & Business Automation Articles | Pixvarse Editorial",
    metaDescription:
      "Learn how AI automation and AI agents compare to traditional workflows, and how modern businesses operationalize AI systems.",
  },
  {
    slug: "design-and-growth",
    name: "Design & Growth",
    description:
      "Strategic perspectives on conversion-driven digital experiences, UI/UX design systems, and evaluating technology partners.",
    seoTitle: "Design & Growth Strategy Articles | Pixvarse Editorial",
    metaDescription:
      "Pixvarse perspectives on conversion-focused websites, scalable UI/UX design systems, and choosing the right technology partner.",
  },
];

export function getBlogCategory(slug: string): BlogCategory | undefined {
  return BLOG_CATEGORIES.find((c) => c.slug === (slug as BlogCategorySlug));
}
