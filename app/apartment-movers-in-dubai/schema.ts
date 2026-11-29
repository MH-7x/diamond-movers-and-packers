// JSON-LD copied from diamond/apartment-movers-in-dubai.md.
// FAQ text must stay identical to the visible FAQ text in page.tsx.
// Update the dates when the site goes live or the page changes.

export const schema = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://diamondmoversandpackers.ae/apartment-movers-in-dubai/#webpage",
    "url": "https://diamondmoversandpackers.ae/apartment-movers-in-dubai/",
    "name": "Apartment Movers in Dubai | Diamond Movers & Packers",
    "description": "Apartment movers in Dubai. We book the service lift and handle the move-in permit. Fixed written quote from AED 650. Call 055 8472004.",
    "isPartOf": {
      "@id": "https://diamondmoversandpackers.ae/#website"
    },
    "about": {
      "@id": "https://diamondmoversandpackers.ae/#organization"
    },
    "primaryImageOfPage": {
      "@type": "ImageObject",
      "url": "https://diamondmoversandpackers.ae/images/apartment-movers-dubai.webp"
    },
    "inLanguage": "en",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "breadcrumb": {
      "@id": "https://diamondmoversandpackers.ae/apartment-movers-in-dubai/#breadcrumb"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://diamondmoversandpackers.ae/apartment-movers-in-dubai/#breadcrumb",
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
        "name": "Apartment Movers in Dubai"
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://diamondmoversandpackers.ae/apartment-movers-in-dubai/#service",
    "name": "Apartment Movers in Dubai",
    "serviceType": "Apartment moving and packing",
    "description": "Apartment moving in Dubai for studios to four-bedroom flats, including service lift booking, building move-in permit coordination, packing, dismantling and reassembly.",
    "url": "https://diamondmoversandpackers.ae/apartment-movers-in-dubai/",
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
      "name": "Apartment moving services in Dubai",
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
            "name": "Temporary storage"
          }
        }
      ]
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://diamondmoversandpackers.ae/apartment-movers-in-dubai/#faq",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How Much Does Apartment Moving Cost In Dubai?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "An apartment move in Dubai, transport only, typically costs AED 650–1,100 for a studio, AED 1,000–1,800 for a 1-bedroom, AED 1,800–3,000 for a 2-bedroom, and AED 2,800–4,500 for a 3-bedroom. With full packing, add AED 300–1,500 depending on size. The exact price is confirmed after a free survey."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need an NOC before moving out?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Many buildings and communities require move-out approvals or NOC documentation before a relocation can proceed. Requirements vary by building management."
        }
      },
      {
        "@type": "Question",
        "name": "How do I book the service elevator?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Service elevator booking procedures vary by building. Property management or building administration can usually assist with scheduling."
        }
      },
      {
        "@type": "Question",
        "name": "Can you move apartments on weekends?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Weekend apartment moving services are available, subject to scheduling and building regulations."
        }
      },
      {
        "@type": "Question",
        "name": "Do apartment movers dismantle furniture?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Diamond Movers and Packers can dismantle, transport, and reassemble large furniture items when required."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide packing materials?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We provide cartons, bubble wrap, furniture covers, and other packing materials required for apartment relocations."
        }
      },
      {
        "@type": "Question",
        "name": "Can I book same-day apartment movers?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Same-day apartment moving services may be available depending on scheduling and availability."
        }
      },
      {
        "@type": "Question",
        "name": "Are my belongings insured during an apartment move?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Insurance options can be discussed during the quotation process. Our team follows careful packing and handling procedures designed to help protect belongings throughout relocation."
        }
      }
    ]
  }
];
