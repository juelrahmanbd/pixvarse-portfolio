import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticleView } from "@/components/blog/BlogArticleView";
import {
  BLOG_ARTICLES,
  getArticleBySlug,
  getRelatedArticles,
} from "@/data/blog/articles";
import { getBlogCategory } from "@/data/blog/categories";
import { PIXVARSE_BRAND } from "@/data/brand";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  const canonical = `${PIXVARSE_BRAND.siteUrl}/blog/${article.slug}`;
  return {
    title: article.seoTitle,
    description: article.metaDescription,
    keywords: [article.primaryKeyword, ...article.supportingKeywords],
    authors: [{ name: PIXVARSE_BRAND.founder.name }],
    alternates: { canonical },
    openGraph: {
      title: article.seoTitle,
      description: article.metaDescription,
      url: canonical,
      type: "article",
      publishedTime: article.publishedAt,
      authors: [PIXVARSE_BRAND.founder.name],
      images: [{ url: article.coverImage, width: 1200, height: 630, alt: article.coverAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.seoTitle,
      description: article.metaDescription,
      images: [article.coverImage],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();
  const category = getBlogCategory(article.categorySlug)!;
  const related = getRelatedArticles(article);
  const canonical = `${PIXVARSE_BRAND.siteUrl}/blog/${article.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: article.title,
        description: article.metaDescription,
        image: `${PIXVARSE_BRAND.siteUrl}${article.coverImage}`,
        datePublished: article.publishedAt,
        dateModified: article.publishedAt,
        author: {
          "@type": "Person",
          name: PIXVARSE_BRAND.founder.name,
          jobTitle: PIXVARSE_BRAND.founder.title,
          image: `${PIXVARSE_BRAND.siteUrl}${PIXVARSE_BRAND.founder.image}`,
        },
        publisher: {
          "@type": "Organization",
          name: PIXVARSE_BRAND.displayName,
          url: PIXVARSE_BRAND.siteUrl,
          logo: {
            "@type": "ImageObject",
            url: `${PIXVARSE_BRAND.siteUrl}/icon-512.png`,
          },
        },
        mainEntityOfPage: canonical,
        articleSection: category.name,
        keywords: [article.primaryKeyword, ...article.supportingKeywords].join(", "),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: PIXVARSE_BRAND.siteUrl },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${PIXVARSE_BRAND.siteUrl}/blog` },
          {
            "@type": "ListItem",
            position: 3,
            name: category.name,
            item: `${PIXVARSE_BRAND.siteUrl}/blog/category/${category.slug}`,
          },
          { "@type": "ListItem", position: 4, name: article.title, item: canonical },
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
      <BlogArticleView
        article={article}
        category={category}
        relatedArticles={related}
      />
    </>
  );
}
