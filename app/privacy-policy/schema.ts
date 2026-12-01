// JSON-LD from diamond/privacy-policy.md.
// Update the dates when the site goes live or the page changes.
import { site } from "@/lib/site-config";

export const schema = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${site.url}/privacy-policy/#webpage`,
    "url": `${site.url}/privacy-policy/`,
    "name": "Privacy Policy | Diamond Movers and Packers",
    "description": "How Diamond Movers and Packers collects, uses and protects the personal information you share when requesting a moving quote or service.",
    "isPartOf": {
      "@id": `${site.url}/#website`
    },
    "about": {
      "@id": `${site.url}/#organization`
    },
    "primaryImageOfPage": {
      "@type": "ImageObject",
      "url": `${site.url}/images/diamond-movers-and-packers-og-default.webp`
    },
    "inLanguage": "en",
    "datePublished": "2026-12-02",
    "dateModified": "2026-12-02",
    "breadcrumb": {
      "@id": `${site.url}/privacy-policy/#breadcrumb`
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${site.url}/privacy-policy/#breadcrumb`,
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
        "name": "Privacy Policy"
      }
    ]
  }
];
