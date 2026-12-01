// JSON-LD from diamond/movers-and-packers-in-fujairah.md.
// FAQ text must stay identical to the visible FAQ text in page.tsx.
// Update the dates when the site goes live or the page changes.
import { site } from "@/lib/site-config";

export const schema = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${site.url}/movers-and-packers-in-fujairah/#webpage`,
    "url": `${site.url}/movers-and-packers-in-fujairah/`,
    "name": "Movers and Packers in Fujairah | Diamond Movers",
    "description": "Movers and packers in Fujairah for homes, villas and offices. East coast runs with fixed written quotes and transit cover. Call 055 8472004.",
    "isPartOf": {
      "@id": `${site.url}/#website`
    },
    "about": {
      "@id": `${site.url}/#organization`
    },
    "primaryImageOfPage": {
      "@type": "ImageObject",
      "url": `${site.url}/images/movers-in-ras-al-khaimah-and-fujairah.webp`
    },
    "inLanguage": "en",
    "datePublished": "2026-12-02",
    "dateModified": "2026-12-02",
    "breadcrumb": {
      "@id": `${site.url}/movers-and-packers-in-fujairah/#breadcrumb`
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${site.url}/movers-and-packers-in-fujairah/#breadcrumb`,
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
        "name": "Areas We Serve",
        "item": `${site.url}/areas-we-serve/`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Fujairah"
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.url}/movers-and-packers-in-fujairah/#service`,
    "name": "Movers and Packers in Fujairah",
    "serviceType": "Moving and packing services",
    "description": "Home, villa, apartment and office moving in Fujairah, including packing, furniture dismantling and reassembly, storage and inter-emirate relocation across the UAE.",
    "url": `${site.url}/movers-and-packers-in-fujairah/`,
    "provider": {
      "@id": `${site.url}/#organization`
    },
    "areaServed": {
      "@type": "City",
      "name": "Fujairah",
      "containedInPlace": {
        "@type": "Country",
        "name": "United Arab Emirates"
      }
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Moving services in Fujairah",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Home moving"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Villa moving"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Apartment moving"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Office relocation"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Packing and unpacking"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Inter-emirate moving"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Short and long term storage"
          }
        }
      ]
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${site.url}/movers-and-packers-in-fujairah/#faq`,
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How Much Do Movers Cost In Fujairah?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A move in Fujairah typically costs AED 140–14,000 or more. Local apartments typically cost AED 650–4,200 transport-only depending on size, a single item AED 140–240, and a 3-bedroom villa AED 3,200–5,500 before packing. A move between Fujairah and another emirate is quoted as one fixed price for the full route, confirmed in writing before work begins. The exact price is confirmed in a written estimate before you commit."
        }
      },
      {
        "@type": "Question",
        "name": "Do You Move From Dubai To Fujairah?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We handle Dubai to Fujairah and Fujairah to Dubai moves with one crew and one quote."
        }
      },
      {
        "@type": "Question",
        "name": "Is A Fujairah Move A One-Day Or Two-Day Job?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Many apartment moves can be done in a day with an early start. Larger homes may need a two-day plan for safety and comfort."
        }
      },
      {
        "@type": "Question",
        "name": "Do You Provide Packing Materials?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, including cartons, wrap, blankets, tape and covers."
        }
      },
      {
        "@type": "Question",
        "name": "Can You Move Furniture Safely Over Mountain Roads?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We secure loads with straps, blankets and correct stacking for the drive."
        }
      },
      {
        "@type": "Question",
        "name": "Do You Serve Dibba, Khor Fakkan And Kalba?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, with advance notice so we can plan crew and route."
        }
      },
      {
        "@type": "Question",
        "name": "Can You Move Offices In The Fujairah Free Zone?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, after confirming site rules and access."
        }
      },
      {
        "@type": "Question",
        "name": "Are My Belongings Insured?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Ask us for the terms that apply to your move. Diamond Movers and Packers is licensed and insured."
        }
      },
      {
        "@type": "Question",
        "name": "Do You Store Furniture?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Short and long term storage is available on request."
        }
      },
      {
        "@type": "Question",
        "name": "Can You Move Me The Same Day I Call?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Sometimes. Same-day moves depend on crew and truck availability, so call early in the day with your addresses and a rough inventory, and we will tell you straight away whether it is possible."
        }
      },
      {
        "@type": "Question",
        "name": "Do You Help With Unpacking And Furniture Placement?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Tell us when booking and the crew will unpack boxes, place furniture in each room and remove packing waste."
        }
      },
      {
        "@type": "Question",
        "name": "How Do I Get A Quote?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Call or WhatsApp 055 8472004 with your addresses, date and a few photos."
        }
      }
    ]
  }
];
