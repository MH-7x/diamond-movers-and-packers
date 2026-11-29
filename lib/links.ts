import { site } from "./site-config";

export const telUrl = `tel:${site.phoneHref}`;

/** The single prefilled WhatsApp deep link used everywhere (_root-shared.md §8). */
export const whatsappUrl = `https://wa.me/${site.whatsappHref.replace("+", "")}?text=${encodeURIComponent(site.whatsappMessage)}`;

export const mapsPlaceUrl = `https://www.google.com/maps/place/?q=place_id:${site.placeId}`;

export const mapsCidUrl = `https://www.google.com/maps/place/?cid=${site.cid}`;

/** Keyless embed: needs no Google API key. */
export const mapsEmbedUrl = `https://maps.google.com/maps?cid=${site.cid}&hl=en&z=16&output=embed`;

export const googleReviewsUrl = `https://search.google.com/local/reviews?placeid=${site.placeId}`;
