import type { Metadata } from "next";
import { TruckScene } from "@/components/Art";
import { CtaBand } from "@/components/CtaBand";
import { Header } from "@/components/Header";
import { site } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Thank You | ${site.name}`,
  robots: { index: false, follow: true },
};

export default function ThankYou() {
  return (
    <>
      <Header />
      <main id="main" className="wrap py-12">
        <TruckScene className="mb-6 w-64 rounded-card bg-ink p-4" />
        <h1>Thank you. Your request has been sent.</h1>
        <p className="mt-4 max-w-prose">
          We will contact you shortly to discuss your request. If you have any
          questions in the meantime, please call us at{" "}
          <a href={`tel:${site.phoneHref}`} className="link">
            {site.phoneDisplay}
          </a>
          .
        </p>
        <CtaBand trust={false} className="mt-6" />
        <a href="/" className="link mt-4">
          Back to the homepage
        </a>
      </main>
    </>
  );
}
