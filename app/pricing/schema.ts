// Pricing page JSON-LD. FAQ entries are copied from the pages they come from.
// FAQ text must stay identical to the visible FAQ text in page.tsx.

export const schema = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://diamondmoversandpackers.ae/pricing/#webpage",
    "url": "https://diamondmoversandpackers.ae/pricing/",
    "name": "Moving Prices in Dubai | Diamond Movers and Packers",
    "description": "As a planning guide, most Dubai moves fall between AED 650 and AED 6,500. Your price is confirmed in writing after a free survey.",
    "isPartOf": {
      "@id": "https://diamondmoversandpackers.ae/#website"
    },
    "about": {
      "@id": "https://diamondmoversandpackers.ae/#organization"
    },
    "inLanguage": "en",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "breadcrumb": {
      "@id": "https://diamondmoversandpackers.ae/pricing/#breadcrumb"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://diamondmoversandpackers.ae/pricing/#breadcrumb",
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
        "name": "Pricing"
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://diamondmoversandpackers.ae/pricing/#faq",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How much do movers and packers cost in Dubai?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Most homes cost between AED 650 and AED 6,500 in Dubai, depending on size and service level. A studio typically starts around AED 650, a 1-bedroom around AED 850, a 2-bedroom around AED 1,400, and a villa from around AED 3,200. The exact price for your move is confirmed in writing after a free survey. Contact us for a personalised estimate."
        }
      },
      {
        "@type": "Question",
        "name": "Does the price change on moving day?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. The itemised figure in your written quote is the figure you pay. Stairs, distance, floor level and door-side packing are priced into it during the survey. The only costs outside our quote are charges set by your building, such as a lift deposit or an NOC fee, and we tell you those may apply before you book."
        }
      },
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
        "name": "How Much Does Villa Moving Cost In Dubai?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A villa move in Dubai typically costs AED 3,200–5,500 for a 3-bedroom villa before packing, AED 4,500–6,500 for a 4-bedroom villa before packing, and AED 6,500–9,000 for a 5-bedroom villa before packing. With full packing, add roughly 30–50%. The exact price is confirmed after a free survey that includes the garage, storeroom, and garden."
        }
      },
      {
        "@type": "Question",
        "name": "How Much Does Office Moving Cost In Dubai?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A small office typically costs AED 900–2,300, a medium office AED 4,500–9,000 in standard hours, and a large office AED 6,000–15,000. Multi-floor offices are quoted only after a survey. Send your workstation count, floor, building hours, and IT list for an exact written quote."
        }
      }
    ]
  }
];
