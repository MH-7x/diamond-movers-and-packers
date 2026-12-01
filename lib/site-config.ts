/**
 * Canonical business facts (diamond/_root-shared.md §1) and navigation (§5).
 * Every component reads from here so nothing drifts.
 */
export const site = {
  name: "Diamond Movers and Packers",
  gbpName: "Diamond Movers & Packers",
  url: (process.env.SITE_URL || "https://diamondmoversandpackers.ae").replace(
    /\/+$/,
    "",
  ),
  description:
    "Licensed moving and storage company based in Al Naba'a, Sharjah, serving Dubai, Sharjah and the wider UAE with home, villa, apartment and office relocation, packing, storage and cargo services.",
  street: "Al Around Street, Al Naba'a",
  city: "Sharjah",
  region: "Sharjah",
  country: "AE",
  countryName: "United Arab Emirates",
  geo: { lat: 25.3665226, lng: 55.3974837 },
  phoneHref: "+971558472004",
  phoneDisplay: "055 8472004",
  whatsappHref: "+971558472004",
  whatsappDisplay: "+971558472004",
  whatsappMessage:
    "Hello Diamond Movers and Packers, I would like to get a free moving quote.",
  email: "diamondmoversandpackers.ae@gmail.com",
  hours: { opens: "07:00", closes: "23:00" },
  hoursDisplay: "7:00 AM – 11:00 PM",
  founded: 2015,
  yearsInBusiness: 11,
  movesCompleted: "12,000+",
  commercialProjects: "3,000+",
  licenceNo: null as string | null,
  placeId: "ChIJNyKndnVbXz4RSH0IXd-HT-s",
  cid: "16955920515481501000",
  priceRange: "AED 650 - AED 14000",
  socials: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com",
    tiktok: null as string | null,
    x: "https://twitter.com/",
    linkedin: "https://www.linkedin.com",
    youtube: null as string | null,
  },
  reviews: [] as { name: string; area: string; quote: string }[],
} as const;

export type NavLink = { label: string; href: string };

export const services: NavLink[] = [
  {
    label: "Home Movers and Packers in Dubai",
    href: "/home-movers-and-packers-in-dubai/",
  },
  { label: "Villa Movers in Dubai", href: "/villa-movers-in-dubai/" },
  { label: "Apartment Movers in Dubai", href: "/apartment-movers-in-dubai/" },
  { label: "Office Movers in Dubai", href: "/office-movers-in-dubai/" },
  { label: "Furniture Movers in Dubai", href: "/furniture-movers-in-dubai/" },
  {
    label: "Packing and Unpacking Services in Dubai",
    href: "/packing-and-unpacking-services-in-dubai/",
  },
  { label: "Storage Solutions in Dubai", href: "/storage-solutions-in-dubai/" },
  { label: "Cargo Services in Dubai", href: "/cargo-services-in-dubai/" },
];

const area = (label: string, slug: string): NavLink => ({
  label,
  href: `/movers-and-packers-in-${slug}/`,
});

export const areaGroups: { title: string; links: NavLink[] }[] = [
  {
    title: "Dubai communities",
    links: [
      area("Dubai Marina", "dubai-marina"),
      area("Business Bay", "business-bay"),
      area("Downtown Dubai", "downtown-dubai"),
      area("JVC", "jvc"),
      area("Dubai Hills Estate", "dubai-hills-estate"),
      area("Arabian Ranches", "arabian-ranches"),
      area("Al Barsha", "al-barsha"),
      area("Jumeirah", "jumeirah"),
      area("Mirdif", "mirdif"),
      area("Deira", "deira"),
      area("Al Quoz", "al-quoz"),
    ],
  },
  {
    title: "Sharjah communities",
    links: [
      area("Al Majaz", "al-majaz-sharjah"),
      area("Al Nahda", "al-nahda-sharjah"),
      area("Al Khan", "al-khan-sharjah"),
      area("Al Taawun", "al-taawun-sharjah"),
      area("Al Qasimia", "al-qasimia-sharjah"),
      area("Muweilah", "muweilah-sharjah"),
      area("University City", "university-city-sharjah"),
      area("Al Mamzar", "al-mamzar-sharjah"),
      area("Al Suyoh", "al-suyoh-sharjah"),
      area("Tilal City", "tilal-city-sharjah"),
      area("Aljada", "aljada-sharjah"),
      area("Al Rahmaniya", "al-rahmaniya-sharjah"),
    ],
  },
  {
    title: "Other emirates",
    links: [
      area("Sharjah", "sharjah"),
      area("Abu Dhabi", "abu-dhabi"),
      area("Ajman", "ajman"),
      area("Al Ain", "al-ain"),
      area("Ras Al Khaimah", "ras-al-khaimah"),
      area("Fujairah", "fujairah"),
    ],
  },
];

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services/" },
  { label: "Areas We Serve", href: "/areas-we-serve/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contacts/" },
] as const;

export type NavSection = (typeof mainNav)[number]["href"];

export const movingTypes = [
  "Apartment Move",
  "Villa Move",
  "Office or Commercial Move",
  "Furniture or Single Item",
  "Packing Only",
  "Storage",
  "Cargo or Shipping",
  "Other",
] as const;
