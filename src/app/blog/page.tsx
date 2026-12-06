import type { Metadata } from "next";
import { BlogIndexClient } from "@/components/blog/BlogIndexClient";
import { BLOG_ARTICLES } from "@/data/blog/articles";
import { BLOG_CATEGORIES } from "@/data/blog/categories";
import { PIXVARSE_BRAND } from "@/data/brand";

export const metadata: Metadata = {
  title: "Editorial Blog — Engineering, Software & AI Insights",
  description:
    "Original engineering guides, SaaS architecture insights, AI automation strategies, and UI/UX design system perspectives from Pixvarse.",
  alternates: { canonical: `${PIXVARSE_BRAND.siteUrl}/blog` },
  openGraph: {
    title: "Pixvarse Editorial Blog — Engineering, Software & AI Insights",
    description:
      "Original engineering guides, SaaS architecture insights, AI automation strategies, and UI/UX design system perspectives from Pixvarse.",
    url: `${PIXVARSE_BRAND.siteUrl}/blog`,
    images: [{ url: PIXVARSE_BRAND.ogImage, width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pixvarse Editorial Blog",
    description:
      "Engineering, SaaS, AI automation, and digital product insights from Pixvarse.",
    images: [PIXVARSE_BRAND.ogImage],
  },
};

export default function BlogPage() {
  return (
    <BlogIndexClient
      articles={BLOG_ARTICLES}
      categories={BLOG_CATEGORIES}
    />
  );
}
