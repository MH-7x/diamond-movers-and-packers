// JSON-LD copied from diamond/cargo-services-in-dubai.md.
// FAQ text must stay identical to the visible FAQ text in page.tsx.
// Update the dates when the site goes live or the page changes.

export const schema = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://diamondmoversandpackers.ae/cargo-services-in-dubai/#webpage",
    "url": "https://diamondmoversandpackers.ae/cargo-services-in-dubai/",
    "name": "Cargo Services in Dubai | Diamond Movers & Packers",
    "description": "Cargo services in Dubai for household and commercial shipments. Palletising, documentation and inter-emirate delivery. Call 055 8472004.",
    "isPartOf": {
      "@id": "https://diamondmoversandpackers.ae/#website"
    },
    "about": {
      "@id": "https://diamondmoversandpackers.ae/#organization"
    },
    "primaryImageOfPage": {
      "@type": "ImageObject",
      "url": "https://diamondmoversandpackers.ae/images/cargo-services-dubai.webp"
    },
    "inLanguage": "en",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "breadcrumb": {
      "@id": "https://diamondmoversandpackers.ae/cargo-services-in-dubai/#breadcrumb"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://diamondmoversandpackers.ae/cargo-services-in-dubai/#breadcrumb",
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
        "name": "Cargo Services in Dubai"
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://diamondmoversandpackers.ae/cargo-services-in-dubai/#service",
    "name": "Cargo Services in Dubai",
    "serviceType": "Cargo and freight forwarding",
    "description": "Cargo services in Dubai for household goods and commercial shipments, including palletising, protective packing, documentation support, inter-emirate delivery and onward freight handling.",
    "url": "https://diamondmoversandpackers.ae/cargo-services-in-dubai/",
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
      "name": "Cargo services in Dubai",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Household cargo"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Commercial cargo"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Palletising and crating"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Inter-emirate delivery"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Documentation support"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Warehouse and bulk handling"
          }
        }
      ]
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://diamondmoversandpackers.ae/cargo-services-in-dubai/#faq",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What cargo services do you offer?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We provide household cargo, furniture transportation, commercial cargo, office equipment transportation, appliance delivery, and door-to-door cargo services across Dubai and the UAE."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide door-to-door cargo delivery?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Our door-to-door cargo service includes collection, transportation, and delivery according to customer requirements."
        }
      },
      {
        "@type": "Question",
        "name": "Can you transport furniture?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We transport sofas, beds, wardrobes, dining sets, office furniture, outdoor furniture, and other large household items."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide commercial cargo services?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We assist businesses with transporting inventory, office equipment, workplace furniture, promotional materials, and commercial goods."
        }
      },
      {
        "@type": "Question",
        "name": "How much do cargo services cost in Dubai?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Cargo cost from Dubai depends on route, mode, and weight or volume. Examples: Dubai to India by air from AED 12 per kg and by sea LCL from AED 6 per kg, Dubai to Muscat household furniture AED 300 per cubic metre door-to-door, and local Dubai cargo AED 250–500 per 3-ton trip. Send your route, item list, weight or volume, and delivery address for an exact written quote."
        }
      },
      {
        "@type": "Question",
        "name": "Which UAE locations do you serve?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We provide cargo services throughout Dubai and deliver to Abu Dhabi, Sharjah, Ajman, and other locations across the UAE."
        }
      },
      {
        "@type": "Question",
        "name": "How quickly can cargo be delivered?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Delivery timelines depend on the type of cargo, delivery location, and scheduling requirements. Specific delivery estimates can be provided during consultation."
        }
      },
      {
        "@type": "Question",
        "name": "Can I book cargo services for a single item?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We assist with both single-item deliveries and larger cargo transportation projects."
        }
      }
    ]
  }
];
