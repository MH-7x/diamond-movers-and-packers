// JSON-LD from diamond/movers-and-packers-in-jvc.md.
// FAQ text must stay identical to the visible FAQ text in page.tsx.
// Update the dates when the site goes live or the page changes.

export const schema = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://diamondmoversandpackers.ae/movers-and-packers-in-jvc/#webpage",
    "url": "https://diamondmoversandpackers.ae/movers-and-packers-in-jvc/",
    "name": "Movers and Packers in JVC Dubai | Diamond Movers",
    "description": "Movers and packers in JVC Dubai. Apartment, townhouse and villa moves with lift bookings and permits handled. Fixed written quote, 055 8472004.",
    "isPartOf": {
      "@id": "https://diamondmoversandpackers.ae/#website"
    },
    "about": {
      "@id": "https://diamondmoversandpackers.ae/#organization"
    },
    "primaryImageOfPage": {
      "@type": "ImageObject",
      "url": "https://diamondmoversandpackers.ae/images/movers-in-jvc-dubai.webp"
    },
    "inLanguage": "en",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "breadcrumb": {
      "@id": "https://diamondmoversandpackers.ae/movers-and-packers-in-jvc/#breadcrumb"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://diamondmoversandpackers.ae/movers-and-packers-in-jvc/#breadcrumb",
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
        "name": "JVC"
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://diamondmoversandpackers.ae/movers-and-packers-in-jvc/#service",
    "name": "Movers and Packers in JVC",
    "serviceType": "Moving and packing services",
    "description": "Apartment, townhouse and villa moving in JVC (Jumeirah Village Circle), including service lift booking, building permit coordination and community access planning.",
    "url": "https://diamondmoversandpackers.ae/movers-and-packers-in-jvc/",
    "provider": {
      "@id": "https://diamondmoversandpackers.ae/#organization"
    },
    "areaServed": {
      "@type": "Place",
      "name": "JVC",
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
      "name": "Moving services in JVC",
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
            "name": "Villa and townhouse moving"
          }
        }
      ]
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://diamondmoversandpackers.ae/movers-and-packers-in-jvc/#faq",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How much does a move in JVC cost?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A move in JVC typically costs AED 700–5,500 or more. A studio typically costs AED 650–1,100 transport-only, a 1-bedroom AED 1,000–1,800, a 2-bedroom AED 1,800–3,000, and a 3-bedroom AED 2,800–4,500. With full packing, those ranges rise to AED 1,000–1,600, AED 1,500–2,400, AED 2,500–3,800, and AED 3,800–5,500. The exact price is confirmed in writing after a survey, because floor, lift access, and building rules change it."
        }
      },
      {
        "@type": "Question",
        "name": "How Much Notice Do You Need In JVC?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "For most moves, three to five days. Same-day moves may be possible if access is available. Call 055 8472004."
        }
      },
      {
        "@type": "Question",
        "name": "Do You Move On Weekends?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, subject to the building’s rules and your permit."
        }
      },
      {
        "@type": "Question",
        "name": "Can You Move Me If My Building Has No Service Lift?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We add carriers and protect the lift. Tell us the floor."
        }
      },
      {
        "@type": "Question",
        "name": "Do You Dismantle Furniture?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, beds, wardrobes, tables and wall units."
        }
      },
      {
        "@type": "Question",
        "name": "Is Packing Material Included?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "It depends on the service. Ask for it to be listed in your quote."
        }
      },
      {
        "@type": "Question",
        "name": "Do You Charge Extra For Stairs?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Ask us. The quote should say how stairs are handled."
        }
      },
      {
        "@type": "Question",
        "name": "Can You Move A Single Sofa Or Bed?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Small moves are available."
        }
      },
      {
        "@type": "Question",
        "name": "What If My Unit Is Not Ready When The Truck Arrives?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We can hold your items in storage or on the truck for a short time. Waiting time may be charged, so confirm handover early."
        }
      },
      {
        "@type": "Question",
        "name": "Do You Offer Storage?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, short and long term."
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
        "name": "Can You Move Me To Another Emirate?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Sharjah, Ajman, Abu Dhabi and beyond."
        }
      },
      {
        "@type": "Question",
        "name": "How Do I Get A Quote?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Call or WhatsApp 055 8472004 with your building name, floor, date and large items."
        }
      }
    ]
  }
];
