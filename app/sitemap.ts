import type { MetadataRoute } from "next";
import { lastModified, routes } from "@/lib/routes";
import { site } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({ url: `${site.url}${path}`, lastModified }));
}
