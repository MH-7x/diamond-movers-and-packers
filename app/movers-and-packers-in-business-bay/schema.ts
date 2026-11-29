// JSON-LD from diamond/movers-and-packers-in-business-bay.md.
// FAQ text must stay identical to the visible FAQ text in page.tsx.
// Update the dates when the site goes live or the page changes.

export const schema = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://diamondmoversandpackers.ae/movers-and-packers-in-business-bay/#webpage",
    "url": "https://diamondmoversandpackers.ae/movers-and-packers-in-business-bay/",
    "name": "Movers and Packers in Business Bay | Diamond",
    "description": "Movers and packers in Business Bay for apartments and offices. Evening moves, lift bookings handled, fixed written quote. Call 055 8472004.",
    "isPartOf": {
      "@id": "https://diamondmoversandpackers.ae/#website"
    },
    "about": {
      "@id": "https://diamondmoversandpackers.ae/#organization"
    },
    "primaryImageOfPage": {
      "@type": "ImageObject",
      "url": "https://diamondmoversandpackers.ae/images/movers-in-business-bay.webp"
    },
    "inLanguage": "en",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "breadcrumb": {
      "@id": "https://diamondmoversandpackers.ae/movers-and-packers-in-business-bay/#breadcrumb"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://diamondmoversandpackers.ae/movers-and-packers-in-business-bay/#breadcrumb",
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
        "name": "Business Bay"
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://diamondmoversandpackers.ae/movers-and-packers-in-business-bay/#service",
    "name": "Movers and Packers in Business Bay",
    "serviceType": "Moving and packing services",
    "description": "Apartment and office moving in Business Bay, including high-rise residential moves, commercial relocations, service lift booking and out-of-hours scheduling.",
    "url": "https://diamondmoversandpackers.ae/movers-and-packers-in-business-bay/",
    "provider": {
      "@id": "https://diamondmoversandpackers.ae/#organization"
    },
    "areaServed": {
      "@type": "Place",
      "name": "Business Bay",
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
      "name": "Moving services in Business Bay",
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
            "name": "Office relocation"
          }
        }
      ]
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://diamondmoversandpackers.ae/movers-and-packers-in-business-bay/#faq",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How much does a move in Business Bay cost?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A move in Business Bay typically costs AED 140–14,000 or more. Apartments typically cost AED 650–4,200 transport-only depending on size, a single item AED 140–240, a small office AED 900–2,300, a medium office AED 4,500–9,000 standard, and a large office AED 6,000–15,000. A full office floor, and a shop, clinic, or showroom unit, are quoted after a survey. The exact price is confirmed in writing after a survey, and after the lift, loading bay, and permit are confirmed."
        }
      },
      {
        "@type": "Question",
        "name": "How Much Notice Do You Need For An Office Move?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "For a small office, one to two weeks. For a larger office, three to four weeks so we can survey and plan. Call 055 8472004 to check availability."
        }
      },
      {
        "@type": "Question",
        "name": "Can You Move Us After Office Hours?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, where the building allows it. We schedule crews to your permitted window."
        }
      },
      {
        "@type": "Question",
        "name": "Do You Pack Confidential Files?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Boxes are sealed and counted, and we deliver them to your named contact. Tell us if you need extra handling for sensitive material."
        }
      },
      {
        "@type": "Question",
        "name": "Can You Handle IT Equipment?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We move it carefully, and your IT provider disconnects and reconnects. We label cables and equipment."
        }
      },
      {
        "@type": "Question",
        "name": "Do You Move Furniture From Serviced Apartments?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Only what belongs to you. Furnished units have landlord-owned furniture that stays. We move your personal items."
        }
      },
      {
        "@type": "Question",
        "name": "What If My Building Does Not Allow Evening Moves?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We plan a daytime slot with extra crew to shorten the lift phase."
        }
      },
      {
        "@type": "Question",
        "name": "Will You Dismantle Office Partitions And Workstations?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We dismantle and reassemble desks, tables and modular workstations."
        }
      },
      {
        "@type": "Question",
        "name": "Is Salik Or Parking Included In The Quote?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Ask for it in writing. A good quote states what is included."
        }
      },
      {
        "@type": "Question",
        "name": "Do You Offer Storage For Office Items?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Short and long-term storage with delivery on request."
        }
      },
      {
        "@type": "Question",
        "name": "Can You Move A Single Item Or A Small Load?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Small moves and single items can be booked."
        }
      },
      {
        "@type": "Question",
        "name": "What Areas Near Business Bay Do You Also Serve?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Downtown Dubai, DIFC, Al Quoz, Al Barsha, Jumeirah, Dubai Hills and JVC."
        }
      },
      {
        "@type": "Question",
        "name": "How Do I Request A Quote?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Call or WhatsApp 055 8472004 with the tower, floor, date and a list of large items."
        }
      }
    ]
  }
];
