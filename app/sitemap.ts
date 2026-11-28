import type { MetadataRoute } from "next";
import { lastModified, publicRoutes, siteUrl } from "@/lib/seo";

/** Static sitemap — hidden pages (/equipment-and-lanes) are deliberately absent. */
export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route === "/contact" ? 0.8 : 0.6,
  }));
}
