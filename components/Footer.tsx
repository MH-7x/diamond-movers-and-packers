import { mapsEmbedUrl, mapsPlaceUrl, telUrl, whatsappUrl } from "@/lib/links";
import { areaGroups, mainNav, services, site } from "@/lib/site-config";
import { RoadScene } from "./Art";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { OfficeMap } from "./OfficeMap";

const link =
  "flex min-h-12 items-center text-sm text-white/80 hover:text-white hover:underline hover:decoration-primary hover:decoration-2 hover:underline-offset-4";
const title = "mb-2 font-heading font-semibold text-white";

const socialNames = ["facebook", "instagram", "x", "pinterest"] as const;

export function Footer() {
  const [mailbox, domain] = site.email.split("@");
  const socials = socialNames.flatMap((name) =>
    site.socials[name] ? ([[name, site.socials[name]]] as const) : [],
  );

  return (
    <footer className="bg-black text-white [--focus:var(--color-accent)]">
      <RoadScene />

      {/* One clear next step before the directory of links */}
      <div className="wrap pt-12">
        <div className="flex flex-col gap-6 rounded-card bg-ink p-6 md:flex-row md:items-center md:justify-between md:p-9">
          <div className="max-w-xl">
            <p className="font-heading text-2xl font-bold md:text-3xl">
              Planning a move? Get a written price today.
            </p>
            <p className="mt-2 text-white/80">
              Send two addresses and a date. We reply with an itemised quote.
            </p>
          </div>
          <div className="flex flex-col gap-3 xs:flex-row md:shrink-0">
            <a href={whatsappUrl} className="btn btn-primary">
              <Icon name="whatsapp" />
              WhatsApp Us
            </a>
            <a
              href={telUrl}
              className="btn border-white text-white hover:border-primary"
            >
              <Icon name="phone" />
              {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <div className="wrap grid gap-x-12 gap-y-9 py-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr]">
        <div>
          <Logo tone="light" className="h-11" />
          <p className="mt-4 max-w-sm text-sm text-white/80">
            {site.description}
          </p>
          {socials.length > 0 && (
            <ul className="mt-3 flex gap-3">
              {socials.map(([name, url]) => (
                <li key={name}>
                  <a
                    href={url!}
                    aria-label={`Diamond Movers on ${name}`}
                    className="flex size-12 items-center justify-center rounded-full bg-elevated hover:bg-primary hover:text-ink"
                  >
                    <Icon name={name} className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Quick links">
          <p className={title}>Company</p>
          <ul>
            {mainNav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={link}>
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href="/pricing/" className={link}>
                Pricing
              </a>
            </li>
            <li>
              <a href="/privacy-policy/" className={link}>
                Privacy Policy
              </a>
            </li>
          </ul>
        </nav>

        <nav aria-label="Services">
          <p className={title}>Services</p>
          <ul>
            {services.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={link}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={title}>Contact</p>
          <address className="text-sm leading-relaxed text-white/80 not-italic">
            {site.street}, {site.city}, {site.countryName}
          </address>
          <ul className="mt-2">
            <li>
              <a href={telUrl} className={link}>
                <Icon name="phone" className="mr-3 size-4 text-primary" />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={whatsappUrl} className={link}>
                <Icon name="whatsapp" className="mr-3 size-4 text-primary" />
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className={`${link} wrap-anywhere`}
              >
                <span>
                  {mailbox}
                  <wbr />@{domain}
                </span>
              </a>
            </li>
            <li>
              <a href={mapsPlaceUrl} className={link}>
                Get directions
              </a>
            </li>
          </ul>
          <p className="mt-2 flex items-center gap-2 text-sm text-white/80">
            <Icon name="clock" className="size-4 text-primary" />
            Open 24 Hours
          </p>
          {site.licenceNo && (
            <p className="mt-2 text-sm text-white/80">
              Licence No. {site.licenceNo}
            </p>
          )}
        </div>
      </div>

      <nav aria-label="Areas we serve" className="wrap">
        <div className="border-t border-elevated py-9">
          <p className={title}>Areas we serve</p>
          <div className="mt-3 grid gap-9 md:grid-cols-3">
            {areaGroups.map((group) => (
              <div key={group.title}>
                <p className="mb-1 text-sm font-semibold text-primary">
                  {group.title}
                </p>
                <ul
                  aria-label={group.title}
                  className="grid grid-cols-2 gap-x-4"
                >
                  {group.links.map((item) => (
                    <li key={item.href}>
                      <a href={item.href} className={link}>
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </nav>

      {/* Hidden when the page already shows the office map */}
      <div className="wrap pb-12 [body:has(main_[data-office-map])_&]:hidden">
        <OfficeMap src={mapsEmbedUrl} />
      </div>

      <div className="border-t border-elevated">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 py-4 text-sm text-white/80">
          <p>2026 © All Rights {site.name}</p>
          <a
            href="/privacy-policy/"
            className="inline-flex min-h-12 items-center hover:underline"
          >
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
