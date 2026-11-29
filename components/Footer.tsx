import { mapsEmbedUrl, mapsPlaceUrl, telUrl, whatsappUrl } from "@/lib/links";
import { areaGroups, mainNav, services, site } from "@/lib/site-config";
import { RoadScene } from "./Art";
import { Logo } from "./Logo";
import { OfficeMap } from "./OfficeMap";

const link =
  "flex min-h-12 items-center text-sm hover:underline hover:decoration-primary hover:underline-offset-4";
const title = "mb-3 font-heading font-semibold";

export function Footer() {
  const [mailbox, domain] = site.email.split("@");
  const socials = Object.entries(site.socials).filter(
    (entry) => entry[1] !== null,
  );

  return (
    <footer className="bg-black text-white [--focus:var(--color-accent)]">
      <RoadScene />
      <div className="wrap grid gap-9 py-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-3 text-sm">{site.description}</p>
          {socials.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-3">
              {socials.map(([name, url]) => (
                <li key={name}>
                  <a href={url!} className={`${link} capitalize`}>
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <p className={title}>Contact</p>
          <address className="text-sm leading-relaxed not-italic">
            {site.street}, {site.city}, {site.countryName}
          </address>
          <ul className="mt-2">
            <li>
              <a href={telUrl} className={link}>
                Phone: {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={whatsappUrl} className={link}>
                WhatsApp: {site.whatsappDisplay}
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
                Get directions on Google Maps
              </a>
            </li>
          </ul>
          <p className="mt-2 text-sm">
            Open daily {site.hoursDisplay} · Enquiries answered 24/7
          </p>
          {site.licenceNo && (
            <p className="mt-2 text-sm">Licence No. {site.licenceNo}</p>
          )}
        </div>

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

        <nav aria-label="Quick links">
          <p className={title}>Quick links</p>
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
      </div>

      <nav aria-label="Areas we serve" className="wrap">
        <div className="border-t border-elevated py-9">
          <p className={title}>Areas We Serve</p>
          <div className="grid gap-6 md:grid-cols-3">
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
        <p className="wrap py-4 text-sm">© {site.name}</p>
      </div>
    </footer>
  );
}
