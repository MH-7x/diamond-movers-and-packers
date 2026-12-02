import { telUrl, whatsappUrl } from "@/lib/links";
import {
  areaGroups,
  mainNav,
  services,
  site,
  type NavLink,
  type NavSection,
} from "@/lib/site-config";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { PhonePlate } from "./PhonePlate";

const dropdown =
  "invisible absolute top-full z-30 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-b-card border border-line bg-white text-ink opacity-0 shadow-float group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100";

const dropdownLink =
  "flex min-h-12 items-center rounded-btn px-3 py-1 text-sm hover:bg-soft";

const drawerLink =
  "flex min-h-12 items-center border-b border-line py-2 font-semibold aria-[current=page]:text-primary-text";

function PanelLinks({ links }: { links: NavLink[] }) {
  return links.map((link) => (
    <li key={link.href}>
      <a href={link.href} className={dropdownLink}>
        {link.label}
      </a>
    </li>
  ));
}

function Summary({ children }: { children: React.ReactNode }) {
  return (
    <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 border-b border-line font-semibold [&::-webkit-details-marker]:hidden">
      {children}
      <Icon
        name="chevron"
        className="size-5 text-primary group-open/sub:rotate-180"
      />
    </summary>
  );
}

/** Rendered by each page so the active nav item can be marked without client code. */
const socialNames = ["facebook", "instagram"] as const;

export function Header({
  current,
  quoteHref = "/#quote",
}: {
  current?: NavSection;
  quoteHref?: string;
}) {
  // Icons appear once the profile URLs are filled in site-config.
  const socials = socialNames.flatMap((name) =>
    site.socials[name] ? ([[name, site.socials[name]]] as const) : [],
  );
  const isCurrent = (href: string) => (href === current ? "page" : undefined);

  return (
    <header className="relative z-20 bg-white lg:sticky lg:-top-12">
      <div className="bg-black text-sm text-white [--focus:var(--color-accent)]">
        <div className="wrap flex items-center justify-between gap-x-4">
          <div className="flex items-center gap-x-5">
            <a
              href={telUrl}
              className="inline-flex min-h-12 items-center gap-2 font-semibold hover:text-primary"
            >
              <Icon name="phone" className="size-4 text-primary" />
              {site.phoneDisplay}
            </a>
            <a
              href={whatsappUrl}
              className="inline-flex min-h-12 items-center gap-2 font-semibold hover:text-primary"
            >
              <Icon name="whatsapp" className="size-4 text-primary" />
              <span className="">WhatsApp</span>
            </a>
          </div>
          <div className="flex items-center gap-x-5">
            <p className="max-sm:hidden">We Are Available 24 / 7</p>
            {socials.length > 0 && (
              <ul className="flex items-center max-sm:hidden">
                {socials.map(([name, url]) => (
                  <li key={name}>
                    <a
                      href={url!}
                      aria-label={`Diamond Movers on ${name}`}
                      className="flex size-12 items-center justify-center hover:text-primary"
                    >
                      <Icon name={name} className="size-5" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      <div className="drop-shadow-lg bg-white">
        <div className="wrap flex min-h-20 items-center justify-between gap-4">
          <Logo />

          <nav aria-label="Main" className="max-lg:hidden">
            <ul className="flex items-stretch">
              {mainNav.map((item) => {
                const hasPanel =
                  item.href === "/services/" ||
                  item.href === "/areas-we-serve/";
                return (
                  <li
                    key={item.href}
                    className={`group flex ${item.href === "/services/" ? "relative" : ""}`}
                  >
                    <a
                      href={item.href}
                      aria-current={isCurrent(item.href)}
                      className="flex min-h-20 items-center gap-1 px-3 text-[15px] font-semibold whitespace-nowrap group-hover:text-primary-text aria-[current=page]:text-primary-text aria-[current=page]:underline aria-[current=page]:decoration-primary aria-[current=page]:decoration-4 aria-[current=page]:underline-offset-8"
                    >
                      {item.label}
                      {hasPanel && <Icon name="chevron" className="size-4" />}
                    </a>
                    {item.href === "/services/" && (
                      <ul className={`${dropdown} left-0 w-80 p-3`}>
                        <PanelLinks links={services} />
                      </ul>
                    )}
                    {item.href === "/areas-we-serve/" && (
                      // Positioned against the header so the wide panel never leaves the screen
                      <div
                        className={`${dropdown} inset-x-0 mx-auto grid w-[min(100%-2rem,48rem)] grid-cols-3 gap-4 p-4`}
                      >
                        {areaGroups.map((group) => (
                          <div key={group.title}>
                            <p className="px-3 pb-2 text-sm font-semibold text-primary-text">
                              {group.title}
                            </p>
                            <ul aria-label={group.title}>
                              <PanelLinks links={group.links} />
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={telUrl}
              className="flex min-h-12 items-center gap-3 max-xl:hidden"
            >
              <span className="flex size-12 items-center justify-center rounded-btn bg-black text-primary">
                <Icon name="phone" className="size-6" />
              </span>
              <span className="leading-tight">
                <span className="block text-xs text-muted">Call us today</span>
                <span className="font-heading text-xl font-bold whitespace-nowrap">
                  {site.phoneDisplay}
                </span>
              </span>
            </a>
            <a
              href={quoteHref}
              className="btn btn-primary text-sm whitespace-nowrap max-sm:hidden"
            >
              Get a Free Quote
            </a>
            <button
              type="button"
              popoverTarget="site-menu"
              className="btn btn-dark cursor-pointer px-3 lg:hidden"
            >
              <Icon name="menu" className="size-6" />
              <span className="sr-only">Menu</span>
            </button>
          </div>
        </div>
      </div>

      <div id="site-menu" popover="auto" className="drawer bg-white text-ink">
        <div className="flex min-h-20 items-center justify-between gap-4 border-b border-line px-4">
          <Logo />
          <button
            type="button"
            popoverTarget="site-menu"
            popoverTargetAction="hide"
            className="btn btn-dark cursor-pointer"
          >
            <Icon name="close" />
            Close
          </button>
        </div>
        <nav aria-label="Mobile" className="px-4 pb-12">
          <a href="/" aria-current={isCurrent("/")} className={drawerLink}>
            Home
          </a>
          <details className="group/sub">
            <Summary>Services</Summary>
            <ul className="pl-4">
              <li>
                <a
                  href="/services/"
                  aria-current={isCurrent("/services/")}
                  className={drawerLink}
                >
                  All services
                </a>
              </li>
              {services.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={drawerLink}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </details>
          <details className="group/sub">
            <Summary>Areas We Serve</Summary>
            <div className="pl-4">
              <a
                href="/areas-we-serve/"
                aria-current={isCurrent("/areas-we-serve/")}
                className={drawerLink}
              >
                All areas
              </a>
              {areaGroups.map((group) => (
                <div key={group.title}>
                  <p className="pt-4 text-sm font-semibold text-primary-text">
                    {group.title}
                  </p>
                  <ul
                    aria-label={group.title}
                    className="grid grid-cols-2 gap-x-3"
                  >
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          className={`${drawerLink} h-full text-sm`}
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>
          <a
            href="/about/"
            aria-current={isCurrent("/about/")}
            className={drawerLink}
          >
            About
          </a>
          <a
            href="/contacts/"
            aria-current={isCurrent("/contacts/")}
            className={drawerLink}
          >
            Contact
          </a>
          <div className="mt-6 grid gap-3">
            <PhonePlate className="justify-center" />
            <a href={whatsappUrl} className="btn btn-primary">
              <Icon name="whatsapp" />
              WhatsApp Us
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
