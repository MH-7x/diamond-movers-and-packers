// JSON-LD from diamond/about.md.
// Update the dates when the site goes live or the page changes.
import { site } from "@/lib/site-config";

export const schema = [
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${site.url}/about/#webpage`,
    "url": `${site.url}/about/`,
    "name": "About Diamond Movers and Packers | Sharjah & Dubai",
    "description": "Diamond Movers and Packers has moved homes and offices since 2015. Based in Al Naba'a, Sharjah, serving Dubai and the UAE. 12,000+ moves completed.",
    "isPartOf": {
      "@id": `${site.url}/#website`
    },
    "about": {
      "@id": `${site.url}/#organization`
    },
    "primaryImageOfPage": {
      "@type": "ImageObject",
      "url": `${site.url}/images/about-diamond-movers-and-packers.webp`
    },
    "inLanguage": "en",
    "datePublished": "2026-12-02",
    "dateModified": "2026-12-02",
    "breadcrumb": {
      "@id": `${site.url}/about/#breadcrumb`
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${site.url}/about/#breadcrumb`,
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": `${site.url}/`
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "About"
      }
    ]
  }
];
