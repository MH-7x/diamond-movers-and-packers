import type { Metadata, Viewport } from "next";
import { GoogleTagManager } from "@next/third-parties/google";
import { Inter, Poppins } from "next/font/google";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { MobileCtaBar } from "@/components/MobileCtaBar";
import { defaultOgImage } from "@/lib/metadata";
import { rootGraph } from "@/lib/schema";
import { site } from "@/lib/site-config";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  description: site.description,
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
  },
  icons: {
    icon: [
      { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      {
        url: "/icons/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    siteName: site.name,
    locale: "en_US",
    type: "article",
    images: [defaultOgImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#F58711",
  viewportFit: "cover",
};

// Live builds only, so local development does not show up in your reports.
const trackingEnabled = process.env.NODE_ENV === "production";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      suppressHydrationWarning={true}
      lang="en"
      dir="ltr"
      className={`${inter.variable} ${poppins.variable}`}
    >
      {trackingEnabled && <GoogleTagManager gtmId={site.gtmId} />}
      <body className="font-sans antialiased max-md:pb-[calc(4.5rem+env(safe-area-inset-bottom))]">
        {trackingEnabled && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${site.gtmId}`}
              title="Google Tag Manager"
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        <a
          href="#main"
          className="btn btn-primary fixed top-2 left-2 z-50 -translate-y-24 focus:translate-y-0"
        >
          Skip to main content
        </a>
        {children}
        <Footer />
        <MobileCtaBar />
        <JsonLd data={rootGraph()} />
      </body>
    </html>
  );
}
