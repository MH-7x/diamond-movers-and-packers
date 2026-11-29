// JSON-LD copied from diamond/furniture-movers-in-dubai.md.
// FAQ text must stay identical to the visible FAQ text in page.tsx.
// Update the dates when the site goes live or the page changes.

export const schema = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://diamondmoversandpackers.ae/furniture-movers-in-dubai/#webpage",
    "url": "https://diamondmoversandpackers.ae/furniture-movers-in-dubai/",
    "name": "Furniture Movers in Dubai | Diamond Movers & Packers",
    "description": "Furniture movers in Dubai for single items or a full house. Dismantling, wrapping and reassembly included. From AED 140. Call 055 8472004.",
    "isPartOf": {
      "@id": "https://diamondmoversandpackers.ae/#website"
    },
    "about": {
      "@id": "https://diamondmoversandpackers.ae/#organization"
    },
    "primaryImageOfPage": {
      "@type": "ImageObject",
      "url": "https://diamondmoversandpackers.ae/images/furniture-movers-dubai.webp"
    },
    "inLanguage": "en",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "breadcrumb": {
      "@id": "https://diamondmoversandpackers.ae/furniture-movers-in-dubai/#breadcrumb"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://diamondmoversandpackers.ae/furniture-movers-in-dubai/#breadcrumb",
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
        "name": "Services",
        "item": "https://diamondmoversandpackers.ae/services/"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Furniture Movers in Dubai"
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://diamondmoversandpackers.ae/furniture-movers-in-dubai/#service",
    "name": "Furniture Movers in Dubai",
    "serviceType": "Furniture moving",
    "description": "Furniture moving in Dubai for single items, part loads and full households, including dismantling, protective wrapping, transport, reassembly and installation.",
    "url": "https://diamondmoversandpackers.ae/furniture-movers-in-dubai/",
    "provider": {
      "@id": "https://diamondmoversandpackers.ae/#organization"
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
      "name": "Furniture moving services in Dubai",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Single item furniture moving"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Part load furniture moving"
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
            "name": "Appliance moving"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Fragile and antique furniture handling"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Furniture storage"
          }
        }
      ]
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://diamondmoversandpackers.ae/furniture-movers-in-dubai/#faq",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How Much Does Furniture Moving Cost In Dubai?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A single item typically costs AED 140–240, apartment furniture for 1–2 bedrooms AED 1,200–2,500, a full 3-bedroom home AED 2,500–4,500, and a villa with 4+ bedrooms AED 4,500–8,500. Send photos or a list of items, floor, and lift access for an exact written quote."
        }
      },
      {
        "@type": "Question",
        "name": "Can you move a single piece of furniture?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Diamond Movers and Packers can assist with moving individual furniture items such as sofas, beds, wardrobes, dining tables, and office furniture."
        }
      },
      {
        "@type": "Question",
        "name": "Do you dismantle and reassemble furniture?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Furniture that requires dismantling can be taken apart before relocation and reassembled at the destination."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide packing materials?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Protective materials and moving supplies can be provided based on the requirements of the furniture being relocated."
        }
      },
      {
        "@type": "Question",
        "name": "Can you move furniture from high-rise apartments?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We regularly assist customers moving furniture from apartment buildings throughout Dubai, including properties with elevator access requirements."
        }
      },
      {
        "@type": "Question",
        "name": "Do you offer same-day furniture moving?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Same-day furniture moving services may be available depending on scheduling and availability."
        }
      },
      {
        "@type": "Question",
        "name": "Can you move office furniture?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We provide furniture relocation services for offices, workstations, meeting rooms, and commercial workspaces."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide temporary storage?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Storage solutions can be arranged for customers who need temporary furniture storage before delivery or installation."
        }
      }
    ]
  }
];
