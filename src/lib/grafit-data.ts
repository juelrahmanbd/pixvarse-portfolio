import type { Metadata } from "next";
import type { GrafitPageData, GrafitShellData } from "@/types/grafit";

import shellJson from "@/data/grafit/shell.json";
import coreJson from "@/data/grafit/pages-core.json";
import servicesJson from "@/data/grafit/services.json";
import solutionsJson from "@/data/grafit/solutions.json";
import caseStudiesJson from "@/data/grafit/case-studies.json";
import projectsJson from "@/data/grafit/projects.json";
import careersJson from "@/data/grafit/careers.json";
import blogCategoriesJson from "@/data/grafit/blog-categories.json";
import blogPostsJson from "@/data/grafit/blog-posts.json";
import saasShowcaseJson from "@/data/grafit/saas-showcase.json";

export const grafitShell = shellJson as GrafitShellData;

export const corePages = coreJson as Record<string, GrafitPageData>;
export const servicePages = servicesJson as Record<string, GrafitPageData>;
export const solutionPages = solutionsJson as Record<string, GrafitPageData>;
export const caseStudyPages = caseStudiesJson as Record<string, GrafitPageData>;
export const projectPages = projectsJson as Record<string, GrafitPageData>;
export const careerPages = careersJson as Record<string, GrafitPageData>;
export const blogCategoryPages = blogCategoriesJson as Record<string, GrafitPageData>;
export const blogPostPages = blogPostsJson as Record<string, GrafitPageData>;
export const saasShowcasePages = saasShowcaseJson as Record<string, GrafitPageData>;

export function buildGrafitMetadata(page: GrafitPageData): Metadata {
  return {
    title: page.title,
    description: page.description,
    openGraph: {
      title: page.title,
      description: page.description,
      images: page.ogImage ? [{ url: page.ogImage }] : undefined,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: page.ogImage ? [page.ogImage] : undefined,
    },
  };
}
