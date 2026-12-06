import type { MetadataRoute } from "next";
import {
  corePages,
  servicePages,
  solutionPages,
  caseStudyPages,
  projectPages,
  careerPages,
  blogCategoryPages,
  blogPostPages,
  saasShowcasePages,
} from "@/lib/grafit-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://pixvarse.com";
  const allRoutes = [
    ...Object.values(corePages).map((p) => p.route),
    ...Object.values(servicePages).map((p) => p.route),
    ...Object.values(solutionPages).map((p) => p.route),
    ...Object.values(caseStudyPages).map((p) => p.route),
    ...Object.values(projectPages).map((p) => p.route),
    ...Object.values(careerPages).map((p) => p.route),
    ...Object.values(blogCategoryPages).map((p) => p.route),
    ...Object.values(blogPostPages).map((p) => p.route),
    ...Object.values(saasShowcasePages).map((p) => p.route),
  ];

  return allRoutes.map((route) => ({
    url: `${baseUrl}${route === "/" ? "" : route}`,
    lastModified: new Date(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
