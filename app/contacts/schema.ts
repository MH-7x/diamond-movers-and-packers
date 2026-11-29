// JSON-LD from diamond/contacts.md.
// FAQ text must stay identical to the visible FAQ text in page.tsx.
// Update the dates when the site goes live or the page changes.

export const schema = [
  {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": "https://diamondmoversandpackers.ae/contacts/#webpage",
    "url": "https://diamondmoversandpackers.ae/contacts/",
    "name": "Contact Diamond Movers and Packers | 055 8472004",
    "description": "Contact Diamond Movers and Packers for a free moving quote in Dubai or Sharjah. Call or WhatsApp 055 8472004. Open daily 7:00 AM to 11:00 PM.",
    "isPartOf": {
      "@id": "https://diamondmoversandpackers.ae/#website"
    },
    "about": {
      "@id": "https://diamondmoversandpackers.ae/#organization"
    },
    "primaryImageOfPage": {
      "@type": "ImageObject",
      "url": "https://diamondmoversandpackers.ae/images/contact-diamond-movers-and-packers.webp"
    },
    "inLanguage": "en",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "breadcrumb": {
      "@id": "https://diamondmoversandpackers.ae/contacts/#breadcrumb"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://diamondmoversandpackers.ae/contacts/#breadcrumb",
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
        "name": "Contact"
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://diamondmoversandpackers.ae/contacts/#faq",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How quickly can I get a moving quote?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Most inquiries receive a response during business hours. Contact us by phone or WhatsApp for the fastest assistance."
        }
      },
      {
        "@type": "Question",
        "name": "Do you offer same-day moving services?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Same-day moving may be available depending on location, move size, and scheduling availability."
        }
      },
      {
        "@type": "Question",
        "name": "Can I request a site survey before moving?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We can arrange a survey for larger residential and commercial relocations to provide a more accurate quote."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide packing materials?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We provide cartons, protective wrapping, furniture covers, and other packing materials required for safe transportation."
        }
      },
      {
        "@type": "Question",
        "name": "Which areas do you serve?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We provide moving services across Dubai, Abu Dhabi, Sharjah, Ajman, Al Ain, Ras Al Khaimah, Fujairah, Umm Al Quwain, and surrounding areas."
        }
      }
    ]
  }
];
