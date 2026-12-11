import type { MetadataRoute } from "next";
import { legalNav, nav, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [...nav, ...legalNav].map((n) => ({
    url: `${site.url}${n.href === "/" ? "" : n.href}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: n.href === "/" ? 1 : legalNav.some((l) => l.href === n.href) ? 0.3 : 0.8,
  }));
}
