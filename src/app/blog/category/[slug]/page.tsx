import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogIndexClient } from "@/components/blog/BlogIndexClient";
import { getArticlesByCategory } from "@/data/blog/articles";
import { BLOG_CATEGORIES, getBlogCategory } from "@/data/blog/categories";
import { PIXVARSE_BRAND } from "@/data/brand";

export function generateStaticParams() {
  return BLOG_CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = getBlogCategory(slug);
  if (!cat) return {};
  const canonical = `${PIXVARSE_BRAND.siteUrl}/blog/category/${cat.slug}`;
  return {
    title: cat.seoTitle,
    description: cat.metaDescription,
    alternates: { canonical },
    openGraph: {
      title: cat.seoTitle,
      description: cat.metaDescription,
      url: canonical,
      images: [{ url: PIXVARSE_BRAND.ogImage, width: 1200, height: 630 }],
      type: "website",
    },
  };
}

export default async function BlogCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = getBlogCategory(slug);
  if (!cat) notFound();
  const articles = getArticlesByCategory(cat.slug);
  return (
    <BlogIndexClient
      articles={articles}
      categories={BLOG_CATEGORIES}
      activeCategory={cat}
    />
  );
}
