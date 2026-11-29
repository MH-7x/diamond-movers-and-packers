import { imageExists } from "./images";
import { mapsCidUrl, mapsPlaceUrl } from "./links";
import { site } from "./site-config";

const LOGO_FILE = "diamond-movers-and-packers-logo.webp";

const address = {
  "@type": "PostalAddress",
  streetAddress: site.street,
  addressLocality: site.city,
  addressRegion: site.region,
  addressCountry: site.country,
};

const geo = {
  "@type": "GeoCoordinates",
  latitude: site.geo.lat,
  longitude: site.geo.lng,
};

/**
 * Root graph (_root-shared.md §3), emitted once by the root layout.
 * Page files reference these nodes by @id.
 */
export function rootGraph() {
  // The logo node appears once the file is supplied, so the schema never points
  // at a missing image. Add width and height here when the dimensions are known.
  const hasLogo = imageExists(LOGO_FILE);
  const logoRef = { "@id": `${site.url}/#logo` };
  const socials = Object.values(site.socials).filter((url) => url !== null);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Place",
        "@id": `${site.url}/#place`,
        address,
        geo,
        hasMap: mapsPlaceUrl,
      },
      ...(hasLogo
        ? [
            {
              "@type": "ImageObject",
              "@id": logoRef["@id"],
              url: `${site.url}/images/${LOGO_FILE}`,
              contentUrl: `${site.url}/images/${LOGO_FILE}`,
              caption: site.name,
              inLanguage: "en",
            },
          ]
        : []),
      {
        "@type": ["MovingCompany", "Organization"],
        "@id": `${site.url}/#organization`,
        name: site.name,
        alternateName: site.gbpName,
        url: `${site.url}/`,
        description: site.description,
        telephone: site.phoneHref,
        email: site.email,
        foundingDate: String(site.founded),
        priceRange: site.priceRange,
        currenciesAccepted: "AED",
        address,
        location: { "@id": `${site.url}/#place` },
        geo,
        hasMap: mapsPlaceUrl,
        ...(hasLogo ? { logo: logoRef, image: logoRef } : {}),
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: site.hours.opens,
            closes: site.hours.closes,
          },
        ],
        areaServed: [
          ...["Dubai", "Sharjah", "Ajman", "Abu Dhabi", "Al Ain", "Ras Al Khaimah", "Fujairah"].map(
            (name) => ({ "@type": "City", name }),
          ),
          { "@type": "Country", name: site.countryName },
        ],
        sameAs: [mapsCidUrl, ...socials],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: site.phoneHref,
          contactType: "customer service",
          areaServed: site.country,
          availableLanguage: ["en", "ar", "hi", "ur"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: `${site.url}/`,
        name: site.name,
        publisher: { "@id": `${site.url}/#organization` },
        inLanguage: "en",
      },
    ],
  };
}
