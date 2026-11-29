import type { Metadata } from "next";
import { site } from "./site-config";

export const defaultOgImage = {
  url: "/images/diamond-movers-and-packers-og-default.webp",
  alt: "Diamond Movers and Packers crew loading a wrapped sofa into a branded pickup truck",
  width: 1200,
  height: 630,
};

type PageMeta = {
  title: string;
  description: string;
  /** Route with leading and trailing slash, e.g. "/pricing/". */
  path: string;
  image?: { url: string; alt: string; width?: number; height?: number };
};

/** Next replaces the whole openGraph object per page, so root defaults are repeated here. */
export function pageMetadata({ title, description, path, image = defaultOgImage }: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: "en_US",
      type: "article",
      images: [image],
    },
  };
}
