import type { BlogArticle, BlogCategorySlug } from "./types";
import { DESIGN_GROWTH_ARTICLES } from "./articles-design-growth";
import { DIGITAL_ARCH_ARTICLES } from "./articles-digital-arch";
import { SOFTWARE_SAAS_ARTICLES } from "./articles-software-saas";
import { AI_AUTOMATION_ARTICLES } from "./articles-ai-automation";

export const BLOG_ARTICLES: BlogArticle[] = [
  ...DESIGN_GROWTH_ARTICLES,
  ...DIGITAL_ARCH_ARTICLES,
  ...SOFTWARE_SAAS_ARTICLES,
  ...AI_AUTOMATION_ARTICLES,
].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}

export function getArticlesByCategory(categorySlug: BlogCategorySlug): BlogArticle[] {
  return BLOG_ARTICLES.filter((a) => a.categorySlug === categorySlug);
}

export function getRelatedArticles(article: BlogArticle): BlogArticle[] {
  const mapped = article.relatedSlugs
    .map((s) => getArticleBySlug(s))
    .filter((a): a is BlogArticle => Boolean(a && a.slug !== article.slug));
  if (mapped.length >= 3) return mapped.slice(0, 3);
  const fallback = BLOG_ARTICLES.filter(
    (a) => a.slug !== article.slug && !mapped.some((m) => m.slug === a.slug)
  );
  return [...mapped, ...fallback].slice(0, 3);
}
