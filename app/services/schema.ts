// JSON-LD copied from diamond/services.md.
// FAQ text must stay identical to the visible FAQ text in page.tsx.
// Update the dates when the site goes live or the page changes.
import { site } from "@/lib/site-config";

export const schema = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${site.url}/services/#webpage`,
    "url": `${site.url}/services/`,
    "name": "Moving and Packing Services in Dubai | Diamond",
    "description": "All Diamond Movers and Packers services in Dubai and Sharjah: home, villa, apartment, office, furniture, packing, storage and cargo. 055 8472004.",
    "isPartOf": {
      "@id": `${site.url}/#website`
    },
    "about": {
      "@id": `${site.url}/#organization`
    },
    "primaryImageOfPage": {
      "@type": "ImageObject",
      "url": `${site.url}/images/moving-services-dubai-overview.webp`
    },
    "inLanguage": "en",
    "datePublished": "2026-12-02",
    "dateModified": "2026-12-02",
    "breadcrumb": {
      "@id": `${site.url}/services/#breadcrumb`
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${site.url}/services/#breadcrumb`,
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
        "name": "Services"
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.url}/services/#service`,
    "name": "Moving and Packing Services in Dubai",
    "serviceType": "Moving and packing services",
    "description": "The full range of Diamond Movers and Packers services across Dubai and Sharjah, covering home, villa, apartment and office relocation, furniture moving, packing and unpacking, storage and cargo.",
    "url": `${site.url}/services/`,
    "provider": {
      "@id": `${site.url}/#organization`
    },
    "areaServed": {
      "@type": "City",
      "name": "Dubai",
      "containedInPlace": {
        "@type": "Country",
        "name": "United Arab Emirates"
      }
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "All moving services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Home Movers and Packers in Dubai"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Villa Movers in Dubai"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Apartment Movers in Dubai"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Office Movers in Dubai"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Furniture Movers in Dubai"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Packing and Unpacking Services in Dubai"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Storage Solutions in Dubai"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Cargo Services in Dubai"
          }
        }
      ]
    }
  }
];
