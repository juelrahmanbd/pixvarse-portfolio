import type { MetadataRoute } from "next";
import { SERVICE_PAGES, SOLUTION_PAGES } from "@/data/services";
import { CASE_STUDIES, PROJECTS_LIST } from "@/data/work";
import { JOB_ROLES } from "@/data/company";
import { BLOG_ARTICLES, SAAS_SHOWCASE_ITEMS } from "@/data/resources";
import { PIXVARSE_BRAND } from "@/data/brand";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = PIXVARSE_BRAND.siteUrl;
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/solutions",
    "/case-studies",
    "/projects",
    "/clients",
    "/careers",
    "/manifesto",
    "/contact",
    "/blog",
    "/partners",
    "/fundraising",
    "/saas-showcase",
    "/privacy-policy",
    "/gdpr",
  ];

  const dynamicRoutes = [
    ...SERVICE_PAGES.map((s) => `/services/${s.slug}`),
    ...SOLUTION_PAGES.map((s) => `/solutions/${s.slug}`),
    ...CASE_STUDIES.map((c) => `/case-studies/${c.slug}`),
    ...PROJECTS_LIST.map((p) => `/projects/${p.slug}`),
    ...JOB_ROLES.map((j) => `/careers/${j.slug}`),
    ...BLOG_ARTICLES.map((b) => `/blog/${b.slug}`),
    ...SAAS_SHOWCASE_ITEMS.map((i) => `/saas-showcase/${i.slug}`),
  ];

  return [...staticRoutes, ...dynamicRoutes].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }));
}
