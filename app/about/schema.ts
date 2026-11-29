// JSON-LD from diamond/about.md.
// Update the dates when the site goes live or the page changes.

export const schema = [
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": "https://diamondmoversandpackers.ae/about/#webpage",
    "url": "https://diamondmoversandpackers.ae/about/",
    "name": "About Diamond Movers and Packers | Sharjah & Dubai",
    "description": "Diamond Movers and Packers has moved homes and offices since 2015. Based in Al Naba'a, Sharjah, serving Dubai and the UAE. 12,000+ moves completed.",
    "isPartOf": {
      "@id": "https://diamondmoversandpackers.ae/#website"
    },
    "about": {
      "@id": "https://diamondmoversandpackers.ae/#organization"
    },
    "primaryImageOfPage": {
      "@type": "ImageObject",
      "url": "https://diamondmoversandpackers.ae/images/about-diamond-movers-and-packers.webp"
    },
    "inLanguage": "en",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "breadcrumb": {
      "@id": "https://diamondmoversandpackers.ae/about/#breadcrumb"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://diamondmoversandpackers.ae/about/#breadcrumb",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://diamondmoversandpackers.ae/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "About"
      }
    ]
  }
];
