// JSON-LD from diamond/movers-and-packers-in-sharjah.md.
// FAQ text must stay identical to the visible FAQ text in page.tsx.
// Update the dates when the site goes live or the page changes.

export const schema = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://diamondmoversandpackers.ae/movers-and-packers-in-sharjah/#webpage",
    "url": "https://diamondmoversandpackers.ae/movers-and-packers-in-sharjah/",
    "name": "Movers and Packers in Sharjah | Diamond Movers",
    "description": "Movers and packers in Sharjah based in Al Naba'a. NOCs, lift bookings and daily Dubai runs handled. Fixed written quote, call 055 8472004.",
    "isPartOf": {
      "@id": "https://diamondmoversandpackers.ae/#website"
    },
    "about": {
      "@id": "https://diamondmoversandpackers.ae/#organization"
    },
    "primaryImageOfPage": {
      "@type": "ImageObject",
      "url": "https://diamondmoversandpackers.ae/images/movers-in-sharjah-emirate.webp"
    },
    "inLanguage": "en",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "breadcrumb": {
      "@id": "https://diamondmoversandpackers.ae/movers-and-packers-in-sharjah/#breadcrumb"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://diamondmoversandpackers.ae/movers-and-packers-in-sharjah/#breadcrumb",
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
        "name": "Sharjah"
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://diamondmoversandpackers.ae/movers-and-packers-in-sharjah/#service",
    "name": "Movers and Packers in Sharjah",
    "serviceType": "Moving and packing services",
    "description": "Home, villa, apartment and office moving in Sharjah, including packing, furniture dismantling and reassembly, storage and inter-emirate relocation across the UAE.",
    "url": "https://diamondmoversandpackers.ae/movers-and-packers-in-sharjah/",
    "provider": {
      "@id": "https://diamondmoversandpackers.ae/#organization"
    },
    "areaServed": {
      "@type": "City",
      "name": "Sharjah",
      "containedInPlace": {
        "@type": "Country",
        "name": "United Arab Emirates"
      }
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Moving services in Sharjah",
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
            "name": "Sharjah to Dubai moving"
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
            "name": "Short and long term storage"
          }
        }
      ]
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://diamondmoversandpackers.ae/movers-and-packers-in-sharjah/#faq",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How much do movers charge in Sharjah?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A move in Sharjah typically costs AED 140–14,000 or more. Local apartments typically cost AED 650–4,200 transport-only depending on size, a single item AED 140–240, a 3-bedroom villa AED 3,200–5,500 before packing, and a Dubai-to-Sharjah move AED 1,200–1,800 for a 1-bedroom and AED 2,000–3,000 for a 2-bedroom. The exact price is confirmed in a written quote after a short assessment."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide packing materials?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Cartons, bubble wrap, foam, furniture blankets, tape and covers are available with our packing service."
        }
      },
      {
        "@type": "Question",
        "name": "Can you move me from Dubai to Sharjah in one day?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Most apartment moves can be completed in a single day, depending on inventory and access. Larger villas and offices may need extra time or a second crew."
        }
      },
      {
        "@type": "Question",
        "name": "Are my belongings insured during the move?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Ask us for details of the cover that applies to your move. We can confirm the terms in writing before booking. Diamond Movers and Packers is licensed and insured."
        }
      },
      {
        "@type": "Question",
        "name": "Do you dismantle and reassemble furniture?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Beds, wardrobes, tables and office furniture are dismantled, protected and reassembled at the new property."
        }
      },
      {
        "@type": "Question",
        "name": "Do you offer same-day movers in Sharjah?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, subject to availability. Call or WhatsApp us early in the day with your addresses and inventory."
        }
      },
      {
        "@type": "Question",
        "name": "Which areas of Sharjah do you cover?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We cover Al Majaz, Al Khan, Al Nahda, Al Taawun, Muwaileh, University City, Aljada, Tilal City, Al Zahia, Al Qasimia, Rolla and the industrial and free zone areas."
        }
      },
      {
        "@type": "Question",
        "name": "Can you move my office in Sharjah?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We relocate workstations, storage, IT equipment and retail fixtures, and we can work outside business hours."
        }
      },
      {
        "@type": "Question",
        "name": "Do you store furniture?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Short term and long term storage is available on request."
        }
      },
      {
        "@type": "Question",
        "name": "Can I get a quote using photos?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Send photos of each room and the access route on WhatsApp at 055 8472004, and we will estimate the move."
        }
      },
      {
        "@type": "Question",
        "name": "How do I book?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Call, message on WhatsApp, or use the contact form with your addresses, date and property type."
        }
      }
    ]
  }
];
