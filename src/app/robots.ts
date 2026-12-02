import type { MetadataRoute } from "next";
import { PIXVARSE_BRAND } from "@/data/brand";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = PIXVARSE_BRAND.siteUrl;
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
