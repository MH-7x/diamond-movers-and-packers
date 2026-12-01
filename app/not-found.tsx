import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { mainNav, services, site } from "@/lib/site-config";
import { telUrl, whatsappUrl } from "@/lib/links";

export const metadata: Metadata = {
  title: `Page not found | ${site.name}`,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="bg-soft py-12 md:py-20">
        <div className="wrap">
          <p className="font-heading text-6xl font-bold text-primary-text md:text-8xl">
            404
          </p>
          <h1 className="mt-3">We could not find that page</h1>
          <p className="mt-4 max-w-prose">
            The link may be old or mistyped. Use one of these pages, or call us
            and we will help you directly.
          </p>
          <div className="actions mt-6">
            <a href="/" className="btn btn-primary">
              Back to the homepage
            </a>
            <a href={telUrl} className="btn btn-dark">
              <Icon name="phone" />
              {site.phoneDisplay}
            </a>
            <a href={whatsappUrl} className="btn btn-outline">
              <Icon name="whatsapp" />
              WhatsApp
            </a>
          </div>
          <div className="mt-12 grid gap-9 md:grid-cols-2">
            <nav aria-label="Main pages">
              <h2 className="text-xl">Main pages</h2>
              <ul className="mt-2">
                {mainNav.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="link">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Our services">
              <h2 className="text-xl">Our services</h2>
              <ul className="mt-2">
                {services.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="link">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </main>
    </>
  );
}
