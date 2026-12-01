import type { MetadataRoute } from "next";
import { sitemapEntries } from "@/lib/routes";
import { site } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapEntries.map((entry) => ({
    url: `${site.url}${entry.path}`,
    lastModified: entry.lastmod,
    changeFrequency: entry.changefreq,
    priority: entry.priority,
    ...(entry.image && { images: [`${site.url}/images/${entry.image}`] }),
  }));
}
