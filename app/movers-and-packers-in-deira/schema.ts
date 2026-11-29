// JSON-LD from diamond/movers-and-packers-in-deira.md.
// FAQ text must stay identical to the visible FAQ text in page.tsx.
// Update the dates when the site goes live or the page changes.

export const schema = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://diamondmoversandpackers.ae/movers-and-packers-in-deira/#webpage",
    "url": "https://diamondmoversandpackers.ae/movers-and-packers-in-deira/",
    "name": "Movers and Packers in Deira | Diamond Movers",
    "description": "Movers and packers in Deira for homes, shops and offices. Narrow street access and stair carries priced upfront. Fixed written quote, 055 8472004.",
    "isPartOf": {
      "@id": "https://diamondmoversandpackers.ae/#website"
    },
    "about": {
      "@id": "https://diamondmoversandpackers.ae/#organization"
    },
    "primaryImageOfPage": {
      "@type": "ImageObject",
      "url": "https://diamondmoversandpackers.ae/images/movers-in-deira-dubai.webp"
    },
    "inLanguage": "en",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "breadcrumb": {
      "@id": "https://diamondmoversandpackers.ae/movers-and-packers-in-deira/#breadcrumb"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://diamondmoversandpackers.ae/movers-and-packers-in-deira/#breadcrumb",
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
        "name": "Areas We Serve",
        "item": "https://diamondmoversandpackers.ae/areas-we-serve/"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Deira"
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://diamondmoversandpackers.ae/movers-and-packers-in-deira/#service",
    "name": "Movers and Packers in Deira",
    "serviceType": "Moving and packing services",
    "description": "Apartment, shop and office moving in Deira, covering older high-density buildings with narrow street access, stair carries and ground-floor retail units.",
    "url": "https://diamondmoversandpackers.ae/movers-and-packers-in-deira/",
    "provider": {
      "@id": "https://diamondmoversandpackers.ae/#organization"
    },
    "areaServed": {
      "@type": "Place",
      "name": "Deira",
      "containedInPlace": {
        "@type": "City",
        "name": "Dubai",
        "containedInPlace": {
          "@type": "Country",
          "name": "United Arab Emirates"
        }
      }
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Moving services in Deira",
      "itemListElement": [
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
            "name": "Service lift booking and permit coordination"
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
            "name": "Furniture dismantling and reassembly"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Room shifting and single item moves"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Short and long term storage"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Shop and small office moving"
          }
        }
      ]
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://diamondmoversandpackers.ae/movers-and-packers-in-deira/#faq",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How much does a move in Deira cost?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A move in Deira typically costs AED 150–5,500 or more. A single item typically costs AED 140–240, a small set AED 300–600, a studio AED 650–1,100 transport-only, a 1-bedroom AED 1,000–1,800, a 2-bedroom AED 1,800–3,000, and a 3-bedroom AED 2,800–4,500. With full packing, apartment ranges rise to AED 1,000–1,600, AED 1,500–2,400, AED 2,500–3,800, and AED 3,800–5,500. Shop relocations are quoted after a survey and stock count. The exact price is confirmed in writing after a survey, with floor and stairs stated."
        }
      },
      {
        "@type": "Question",
        "name": "How Much Notice Do You Need?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "For small moves, one to three days. For shops and offices, one to two weeks. Call 055 8472004 to check availability."
        }
      },
      {
        "@type": "Question",
        "name": "Can You Move On Weekends And At Night?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, subject to building or street rules."
        }
      },
      {
        "@type": "Question",
        "name": "Do You Move Furniture Up And Down Stairs?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Tell us the number of floors."
        }
      },
      {
        "@type": "Question",
        "name": "Can You Move A Single Item?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes."
        }
      },
      {
        "@type": "Question",
        "name": "Do You Dismantle Furniture?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes."
        }
      },
      {
        "@type": "Question",
        "name": "Can You Move A Shop Overnight?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, where access allows."
        }
      },
      {
        "@type": "Question",
        "name": "Do You Provide Packing Materials?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes."
        }
      },
      {
        "@type": "Question",
        "name": "Do You Offer Storage?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes."
        }
      },
      {
        "@type": "Question",
        "name": "Is My Move Insured?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Diamond Movers and Packers is licensed and insured, and insurance options are discussed during your quotation. Ask for the policy in writing."
        }
      },
      {
        "@type": "Question",
        "name": "Can You Move Me From Deira To Sharjah Or Ajman?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes."
        }
      },
      {
        "@type": "Question",
        "name": "How Do I Request A Quote?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Call or WhatsApp 055 8472004 with your building, floor and date."
        }
      }
    ]
  }
];
