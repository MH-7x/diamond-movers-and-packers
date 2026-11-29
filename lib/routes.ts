import { areaGroups, services } from "./site-config";

/** Every indexable page. /thank-you/ is left out on purpose. */
export const routes: string[] = [
  "/",
  "/services/",
  ...services.map((item) => item.href),
  "/areas-we-serve/",
  ...areaGroups.flatMap((group) => group.links.map((item) => item.href)),
  "/pricing/",
  "/about/",
  "/contacts/",
  "/privacy-policy/",
];

/** The date written into each page's structured data. Update both when pages change. */
export const lastModified = "2026-11-29";
