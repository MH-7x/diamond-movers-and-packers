// JSON-LD copied from diamond/villa-movers-in-dubai.md.
// FAQ text must stay identical to the visible FAQ text in page.tsx.
// Update the dates when the site goes live or the page changes.

export const schema = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://diamondmoversandpackers.ae/villa-movers-in-dubai/#webpage",
    "url": "https://diamondmoversandpackers.ae/villa-movers-in-dubai/",
    "name": "Villa Movers in Dubai | Diamond Movers and Packers",
    "description": "Villa movers in Dubai for 3 to 7 bedroom homes. Full-day crews, garden furniture handled, fixed written quote. Call 055 8472004 for a free survey.",
    "isPartOf": {
      "@id": "https://diamondmoversandpackers.ae/#website"
    },
    "about": {
      "@id": "https://diamondmoversandpackers.ae/#organization"
    },
    "primaryImageOfPage": {
      "@type": "ImageObject",
      "url": "https://diamondmoversandpackers.ae/images/villa-movers-dubai.webp"
    },
    "inLanguage": "en",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "breadcrumb": {
      "@id": "https://diamondmoversandpackers.ae/villa-movers-in-dubai/#breadcrumb"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://diamondmoversandpackers.ae/villa-movers-in-dubai/#breadcrumb",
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
        "name": "Villa Movers in Dubai"
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://diamondmoversandpackers.ae/villa-movers-in-dubai/#service",
    "name": "Villa Movers in Dubai",
    "serviceType": "Villa moving and packing",
    "description": "Villa moving in Dubai for three to seven bedroom homes, including garden and outdoor furniture, multi-floor carries, full packing, dismantling and reassembly, and community permit coordination.",
    "url": "https://diamondmoversandpackers.ae/villa-movers-in-dubai/",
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
      "name": "Villa moving services in Dubai",
      "itemListElement": [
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
            "name": "Garden and outdoor furniture moving"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Full villa packing"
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
            "name": "Store room and garage clearance"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Temporary storage"
          }
        }
      ]
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://diamondmoversandpackers.ae/villa-movers-in-dubai/#faq",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How Much Does Villa Moving Cost In Dubai?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A villa move in Dubai typically costs AED 3,200–5,500 for a 3-bedroom villa before packing, AED 4,500–6,500 for a 4-bedroom villa before packing, and AED 6,500–9,000 for a 5-bedroom villa before packing. With full packing, add roughly 30–50%. The exact price is confirmed after a free survey that includes the garage, storeroom, and garden."
        }
      },
      {
        "@type": "Question",
        "name": "How long does it take to move a villa?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The duration varies depending on the size of the property and the complexity of the move. Larger villas generally require more time for packing, transportation, and setup."
        }
      },
      {
        "@type": "Question",
        "name": "Do villa movers dismantle and reassemble furniture?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Diamond Movers and Packers can dismantle, transport, and reassemble large furniture items as part of the relocation process."
        }
      },
      {
        "@type": "Question",
        "name": "Can you move garden furniture and outdoor items?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Our team can assist with transporting outdoor furniture, patio sets, decorative garden items, and other outdoor belongings."
        }
      },
      {
        "@type": "Question",
        "name": "How far in advance should I book villa movers?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Booking in advance is recommended, especially during busy moving periods. However, same-day and urgent moving services may also be available depending on scheduling."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide packing materials?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We provide cartons, bubble wrap, furniture covers, protective materials, and other packing supplies required for villa relocations."
        }
      },
      {
        "@type": "Question",
        "name": "Do you offer same-day villa moving services?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Same-day villa moving services may be available depending on location, move size, and scheduling availability."
        }
      }
    ]
  }
];
