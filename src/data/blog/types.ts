export type BlogCategorySlug =
  | "digital-architecture"
  | "software-and-saas"
  | "ai-and-automation"
  | "design-and-growth";

export interface BlogCategory {
  slug: BlogCategorySlug;
  name: string;
  description: string;
  seoTitle: string;
  metaDescription: string;
}

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  subSections?: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  bullets?: string[];
  callout?: {
    title: string;
    body: string;
  };
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface BlogArticle {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  supportingKeywords: string[];
  categorySlug: BlogCategorySlug;
  tags: string[];
  publishedAt: string;
  readingTimeMinutes: number;
  coverImage: string;
  coverAlt: string;
  excerpt: string;
  featured?: boolean;
  sections: BlogSection[];
  conclusion: string;
  ctaTitle: string;
  ctaDescription: string;
  relatedSlugs: string[];
}
