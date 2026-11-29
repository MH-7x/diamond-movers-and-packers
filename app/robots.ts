import type { MetadataRoute } from "next";
import { site } from "@/lib/site-config";

/** /thank-you/ stays crawlable so its noindex tag can be read. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
