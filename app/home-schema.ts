// JSON-LD for the homepage, copied from diamond/homepage.md.
// FAQ names and answers must stay identical to the visible FAQ text in page.tsx.
// Update the two dates when the site goes live or the page changes.

export const homeWebPage = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://diamondmoversandpackers.ae/#webpage",
  "url": "https://diamondmoversandpackers.ae/",
  "name": "Movers and Packers in Dubai | Diamond Movers & Packers",
  "description": "Looking for movers and packers in Dubai? Diamond Movers offers expert packing, house moving and office relocation at honest, written prices.",
  "isPartOf": {
    "@id": "https://diamondmoversandpackers.ae/#website"
  },
  "about": {
    "@id": "https://diamondmoversandpackers.ae/#organization"
  },
  "primaryImageOfPage": {
    "@type": "ImageObject",
    "url": "https://diamondmoversandpackers.ae/images/diamond-movers-and-packers-og-default.webp",
    "width": 1200,
    "height": 630
  },
  "inLanguage": "en",
  "datePublished": "2026-11-29",
  "dateModified": "2026-11-29"
};

export const homeFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://diamondmoversandpackers.ae/#faq",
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
      "name": "Do you provide packing materials?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. We provide packing materials including cartons, protective wraps, furniture covers, and other supplies required for safe transportation."
      }
    },
    {
      "@type": "Question",
      "name": "Can you move villas and apartments?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. We provide moving services for apartments, villas, townhouses, residential compounds, and other property types throughout Dubai."
      }
    },
    {
      "@type": "Question",
      "name": "Do you offer same-day moving services?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Same-day moving services may be available depending on scheduling and project requirements."
      }
    },
    {
      "@type": "Question",
      "name": "How long does a typical move take?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The duration depends on the size of the move, property access, packing requirements, and travel distance. Smaller moves may take only a few hours, while larger relocations may require a full day."
      }
    },
    {
      "@type": "Question",
      "name": "Are my belongings insured during the move?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. We carry goods-in-transit cover, and the details are confirmed with your written quote. Our team also follows careful handling procedures designed to protect your belongings throughout the relocation."
      }
    },
    {
      "@type": "Question",
      "name": "Do you provide furniture dismantling and assembly?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. We dismantle and reassemble beds, wardrobes, office furniture, workstations, and other large items when required."
      }
    },
    {
      "@type": "Question",
      "name": "Which areas of Dubai do you serve?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We provide moving services across Dubai including Dubai Marina, Downtown Dubai, Business Bay, Palm Jumeirah, JVC, JVT, Dubai Hills Estate, Arabian Ranches, Al Barsha, Mirdif, Dubai Silicon Oasis, Emirates Hills, and surrounding communities."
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
      "name": "Which languages does your team speak?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Our crews and office team speak English, Arabic, Hindi and Urdu, so you can explain what you need in whichever of those you prefer."
      }
    }
  ]
};
