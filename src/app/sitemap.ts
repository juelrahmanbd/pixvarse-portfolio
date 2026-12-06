import type { MetadataRoute } from "next";
import {
  corePages,
  servicePages,
  solutionPages,
  caseStudyPages,
  projectPages,
  careerPages,
  saasShowcasePages,
} from "@/lib/grafit-data";
import { BLOG_ARTICLES } from "@/data/blog/articles";
import { BLOG_CATEGORIES } from "@/data/blog/categories";
import { PIXVARSE_BRAND } from "@/data/brand";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = PIXVARSE_BRAND.siteUrl;
  const allRoutes = [
    ...Object.values(corePages).map((p) => p.route),
    ...Object.values(servicePages).map((p) => p.route),
    "/services/wordpress-development",
    ...Object.values(solutionPages).map((p) => p.route),
    ...Object.values(caseStudyPages).map((p) => p.route),
    ...Object.values(projectPages).map((p) => p.route),
    ...Object.values(careerPages).map((p) => p.route),
    ...BLOG_CATEGORIES.map((c) => `/blog/category/${c.slug}`),
    ...BLOG_ARTICLES.map((a) => `/blog/${a.slug}`),
    ...Object.values(saasShowcasePages).map((p) => p.route),
  ];

  return [...new Set(allRoutes)].map((route) => ({
    url: `${baseUrl}${route === "/" ? "" : route}`,
    lastModified: new Date(),
    changeFrequency: route === "/" || route === "/blog" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route.startsWith("/blog/") ? 0.85 : 0.8,
  }));
}
