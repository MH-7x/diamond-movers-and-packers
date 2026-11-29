import { ArtIcon } from "@/components/Art";
import { Block, Card, Cards } from "@/components/Article";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { Faq, FaqList } from "@/components/FaqList";
import { ContactForm } from "@/components/forms/ContactForm";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { Header } from "@/components/Header";
import { HoursContact } from "@/components/HoursContact";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { OfficeMap } from "@/components/OfficeMap";
import { PackageRow, PackagesTable } from "@/components/PackagesTable";
import { SiteImage } from "@/components/SiteImage";
import { TrustBand } from "@/components/TrustBand";
import { mapsPlaceUrl, telUrl, whatsappUrl } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site-config";
import { schema } from "./schema";

const path = "/contacts/";

export const metadata = pageMetadata({
  title: "Contact Diamond Movers and Packers | 055 8472004",
  description:
    "Contact Diamond Movers and Packers for a free moving quote in Dubai or Sharjah. Call or WhatsApp 055 8472004. Open daily 7:00 AM to 11:00 PM.",
  path,
  image: {
    url: "/images/contact-diamond-movers-and-packers.webp",
    alt: "Customer discussing moving requirements with Diamond Movers and Packers",
  },
});

const email = (
  <a href={`mailto:${site.email}`} className="wrap-anywhere">
    {site.email}
  </a>
);

const address = (
  <address className="not-italic">
    {site.street}, {site.city}, {site.countryName}
  </address>
);

export default function Page({ searchParams }: PageProps<"/contacts">) {
  return (
    <>
      <Header current="/contacts/" quoteHref="#quote" />
      <main id="main">
        <div className="contact-hero on-dark">
          <div className="wrap">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Contact", href: path },
              ]}
            />
            <div className="contact-lead">
              <div>
                <h1 className="hero-title">
                  Contact Diamond Movers and Packers
                </h1>
                <div className="hero-intro">
                  <p>
                    Planning a move in Dubai or anywhere in the UAE? Our team is
                    ready to help with home moving, apartment relocation, villa
                    shifting, office moves, packing services, storage solutions,
                    and cargo transportation.
                  </p>
                  <CtaBand label="Get a Free Moving Quote" />
                  <p>
                    Contact <a href="/">Diamond Movers and Packers</a> today for
                    a free quote, moving consultation, or service inquiry.
                    Whether you’re moving a home or relocating a business, we’ll
                    help you find the right solution for your requirements.
                  </p>
                </div>
              </div>
              <div className="contact-photo">
                <SiteImage
                  src="contact-diamond-movers-and-packers.webp"
                  alt="Customer discussing moving requirements with Diamond Movers and Packers"
                  ratio="3/2"
                  priority
                  sizes="(min-width: 64rem) 32rem, 100vw"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Three ways to reach the office, lifted over the foot of the hero */}
        <div className="wrap contact-lift">
          <ul aria-label="Reach us" className="contact-ways">
            <li>
              <a href={telUrl}>
                <span className="contact-badge">
                  <ArtIcon name="support" />
                </span>
                <span className="contact-way">Call</span>
                <span className="contact-value">{site.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href={whatsappUrl}>
                <span className="contact-badge text-primary">
                  <Icon name="whatsapp" className="size-12" />
                </span>
                <span className="contact-way">WhatsApp</span>
                <span className="contact-value">{site.whatsappDisplay}</span>
              </a>
            </li>
            <li>
              <a href={mapsPlaceUrl}>
                <span className="contact-badge">
                  <ArtIcon name="pin" />
                </span>
                <span className="contact-way">Visit our office</span>
                <span className="contact-value contact-value-small">
                  {site.street}, {site.city}
                </span>
              </a>
            </li>
          </ul>
        </div>

        <TrustBand title="Trusted by Customers Across the UAE">
          <li>11+ Years of Industry Experience (Since 2015)</li>
          <li>12,000+ Successful Moves Completed</li>
          <li>
            Licensed &amp; Insured Moving Services | Goods-in-Transit Cover
          </li>
          <li>Residential &amp; Commercial Relocation Experts</li>
          <li>Serving Dubai and Major UAE Cities</li>
          <li>Same-Day Moving Available</li>
        </TrustBand>

        <section aria-labelledby="request" className="bg-soft py-12">
          <div className="wrap grid items-start gap-9 lg:grid-cols-2">
            <div className="contact-copy">
              <h2 id="request">Request a Free Moving Quote</h2>
              <p>
                Every move is different. Share your requirements with our team
                and receive a customised quote based on your property type,
                moving date, and service needs.
              </p>
              <blockquote className="callout">
                <p>
                  <strong>Note:</strong> All quotes are free with no obligation.
                  Our team typically responds to inquiries during business
                  hours.
                </p>
              </blockquote>
              <h3>Ready to Plan Your Move?</h3>
              <p>
                Tell us where you’re moving from, where you’re going, and what
                you need to move. Our team will help you plan the right moving
                solution.
              </p>
              <div className="contact-ruled">
                <div>
                  <h4>Email us</h4>
                  <p>{email}</p>
                </div>
                <div>
                  <h4>Address</h4>
                  {address}
                </div>
                <div>
                  <h4>Call Us</h4>
                  <p>
                    <a href={telUrl}>{site.phoneDisplay}</a>
                  </p>
                </div>
              </div>
            </div>
            <QuoteForm searchParams={searchParams} returnTo={path} />
          </div>
        </section>

        <section aria-labelledby="information" className="py-12">
          <div className="wrap grid items-start gap-9 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div className="contact-copy">
              <h2 id="information">Contact Information</h2>
              <p>
                Have a question? Need immediate assistance? Contact our team
                through your preferred method below.
              </p>
              <div className="contact-ruled">
                <div>
                  <h3>Phone Number</h3>
                  <p>Speak directly with our moving specialists.</p>
                  <p>
                    <strong>Phone:</strong>{" "}
                    <a href={telUrl}>{site.phoneDisplay}</a>
                  </p>
                </div>
                <div>
                  <h3>WhatsApp Support</h3>
                  <p>
                    Send photos, moving details, and inquiries for a quick
                    response.
                  </p>
                  <p>
                    <strong>WhatsApp:</strong>{" "}
                    <a href={whatsappUrl}>{site.whatsappDisplay}</a>
                  </p>
                </div>
                <div>
                  <h3>Office Address</h3>
                  <p>
                    Visit our office or contact us for more information about
                    our services.
                  </p>
                  <p>
                    <strong>Address:</strong>
                  </p>
                  {address}
                </div>
                <div>
                  <h3>Email Address</h3>
                  <p>
                    Email your moving requirements and receive a detailed
                    response.
                  </p>
                  <p>
                    <strong>Email:</strong> {email}
                  </p>
                </div>
                <div>
                  <h3>Business Hours</h3>
                  <p>
                    <strong>Monday – Sunday</strong>
                  </p>
                  <p>{site.hoursDisplay}</p>
                </div>
              </div>
            </div>
            <div className="space-y-5 lg:sticky lg:top-24">
              <ContactForm searchParams={searchParams} returnTo={path} />
              <SiteImage
                src="diamond-movers-sharjah-base.webp"
                alt="Diamond Movers and Packers pickup truck at the company base in Sharjah"
                ratio="3/2"
                sizes="(min-width: 64rem) 28rem, 100vw"
              />
            </div>
          </div>
        </section>

        <div className="flow">
          <Block title="Services We Offer" kind="areas">
            <p>
              Diamond Movers and Packers provides complete moving and logistics
              solutions for residential and commercial customers across the UAE.
            </p>
            <Cards>
              <Card
                title="Home Moving"
                link={{
                  label: (
                    <span>
                      Read More
                      <span className="sr-only"> about home moving</span>
                    </span>
                  ),
                  href: "/home-movers-and-packers-in-dubai/",
                }}
              >
                <p>
                  Professional relocation services for houses, townhouses, and
                  family homes
                </p>
              </Card>
              <Card
                title="Apartment Moving"
                link={{
                  label: (
                    <span>
                      Read More
                      <span className="sr-only"> about apartment moving</span>
                    </span>
                  ),
                  href: "/apartment-movers-in-dubai/",
                }}
              >
                <p>
                  Safe apartment moving services with packing, transportation,
                  and furniture setup.
                </p>
              </Card>
              <Card
                title="Villa Relocation"
                link={{
                  label: (
                    <span>
                      Read More
                      <span className="sr-only"> about villa relocation</span>
                    </span>
                  ),
                  href: "/villa-movers-in-dubai/",
                }}
              >
                <p>
                  Complete villa moving solutions for larger residential
                  properties.
                </p>
              </Card>
              <Card
                title="Office Relocation"
                link={{
                  label: (
                    <span>
                      Read More
                      <span className="sr-only"> about office relocation</span>
                    </span>
                  ),
                  href: "/office-movers-in-dubai/",
                }}
              >
                <p>
                  Efficient office and commercial moving services designed to
                  minimise downtime.
                </p>
              </Card>
              <Card
                title="Furniture Moving"
                link={{
                  label: (
                    <span>
                      Read More
                      <span className="sr-only"> about furniture moving</span>
                    </span>
                  ),
                  href: "/furniture-movers-in-dubai/",
                }}
              >
                <p>
                  Careful transportation, dismantling, and reassembly of
                  furniture.
                </p>
              </Card>
              <Card
                title="Packing & Unpacking Services"
                link={{
                  label: (
                    <span>
                      Read More
                      <span className="sr-only">
                        {" "}
                        about packing and unpacking
                      </span>
                    </span>
                  ),
                  href: "/packing-and-unpacking-services-in-dubai/",
                }}
              >
                <p>
                  Professional packing solutions using quality materials for
                  added protection.
                </p>
              </Card>
              <Card
                title="Storage Solutions"
                link={{
                  label: (
                    <span>
                      Read More
                      <span className="sr-only"> about storage solutions</span>
                    </span>
                  ),
                  href: "/storage-solutions-in-dubai/",
                }}
              >
                <p>
                  Secure short-term and long-term storage options for homes and
                  businesses.
                </p>
              </Card>
              <Card
                title="Cargo Services"
                link={{
                  label: (
                    <span>
                      Read More
                      <span className="sr-only"> about cargo services</span>
                    </span>
                  ),
                  href: "/cargo-services-in-dubai/",
                }}
              >
                <p>
                  Reliable cargo transportation and logistics support across the
                  UAE.
                </p>
              </Card>
            </Cards>
            <p>
              <a href={whatsappUrl} className="btn btn-primary">
                <Icon name="whatsapp" />
                Schedule Your Move Today
              </a>
            </p>
          </Block>

          <Block title="Areas We Serve Across the UAE">
            <p>
              Our team proudly serves customers throughout Dubai and major
              cities across the UAE.
            </p>
            <ul className="contact-places">
              <li>
                <a href="/areas-we-serve/">Dubai</a>
              </li>
              <li>
                <a href="/movers-and-packers-in-abu-dhabi/">Abu Dhabi</a>
              </li>
              <li>
                <a href="/movers-and-packers-in-ajman/">Ajman</a>
              </li>
              <li>
                <a href="/movers-and-packers-in-al-ain/">Al Ain</a>
              </li>
              <li>
                <a href="/movers-and-packers-in-sharjah/">Sharjah</a>
              </li>
              <li>
                <a href="/movers-and-packers-in-ras-al-khaimah/">
                  Ras Al Khaimah
                </a>
              </li>
              <li>
                <a href="/movers-and-packers-in-fujairah/">Fujairah</a>
              </li>
              <li>
                <span>Umm Al Quwain</span>
              </li>
            </ul>
            <p>
              Whether you’re moving within the same city or relocating to
              another emirate, our team is ready to assist.
            </p>
          </Block>

          <Block title="Need a Same-Day Move?" kind="cta">
            <p>
              Unexpected move? Property handover approaching? Need urgent
              assistance?
            </p>
            <p>
              Diamond Movers and Packers offers same-day and short-notice moving
              services, subject to availability. Contact our team to discuss
              your requirements and check available moving slots.
            </p>
            <div className="actions">
              <a href={telUrl} className="btn btn-dark">
                <Icon name="phone" />
                Call {site.phoneDisplay}
              </a>
              <a href={whatsappUrl} className="btn btn-primary">
                <Icon name="whatsapp" />
                WhatsApp Us
              </a>
            </div>
          </Block>

          <Block title="FAQs" kind="faq">
            <FaqList>
              <Faq question="How quickly can I get a moving quote?">
                <p>
                  Most inquiries receive a response during business hours.
                  Contact us by phone or WhatsApp for the fastest assistance.
                </p>
              </Faq>
              <Faq question="Do you offer same-day moving services?">
                <p>
                  Yes. Same-day moving may be available depending on location,
                  move size, and scheduling availability.
                </p>
              </Faq>
              <Faq question="Can I request a site survey before moving?">
                <p>
                  Yes. We can arrange a survey for larger residential and
                  commercial relocations to provide a more accurate quote.
                </p>
              </Faq>
              <Faq question="Do you provide packing materials?">
                <p>
                  Yes. We provide cartons, protective wrapping, furniture
                  covers, and other packing materials required for safe
                  transportation.
                </p>
              </Faq>
              <Faq question="Which areas do you serve?">
                <p>
                  We provide moving services across Dubai, Abu Dhabi, Sharjah,
                  Ajman, Al Ain, Ras Al Khaimah, Fujairah, Umm Al Quwain, and
                  surrounding areas.
                </p>
              </Faq>
            </FaqList>
          </Block>
        </div>

        <section aria-labelledby="map" className="py-12" data-office-map>
          <div className="wrap">
            <h2 id="map">Find Us on the Map</h2>
            <div className="my-5 flex flex-wrap items-center justify-between gap-4">
              {address}
              <a href={mapsPlaceUrl} className="btn btn-outline">
                Get directions on Google Maps
              </a>
            </div>
            <OfficeMap className="h-96" />
          </div>
        </section>

        <section aria-labelledby="ready" className="bg-soft py-12">
          <div className="wrap contact-copy">
            <h2 id="ready">Ready to Plan Your Move?</h2>
            <p>
              Whether you’re moving a home, apartment, villa, office, or
              commercial property, our team is ready to help.
            </p>
            <p>
              Contact Diamond Movers and Packers today for a free quote and
              personalised moving assistance.
            </p>
            <h3>Contact Us Today</h3>
            <ul className="grid gap-3 sm:grid-cols-2">
              <li>
                <a href={whatsappUrl} className="btn btn-primary w-full">
                  Request a Free Quote
                </a>
              </li>
              <li>
                <a href={telUrl} className="btn btn-dark w-full">
                  <Icon name="phone" />
                  Call for Immediate Assistance
                </a>
              </li>
              <li>
                <a href={whatsappUrl} className="btn btn-outline w-full">
                  <Icon name="whatsapp" />
                  Contact Us via WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="btn btn-outline w-full"
                >
                  Email Your Moving Requirements
                </a>
              </li>
              <li className="font-semibold sm:col-span-2">
                Serving Customers Across Dubai and the UAE
              </li>
            </ul>
            <p>
              Let Diamond Movers and Packers help make your next move simple,
              organised, and stress-free.
            </p>
            <h3>Which packages we offer</h3>
            <PackagesTable caption="Which packages we offer">
              <PackageRow
                name="Transport only"
                includes="Truck, crew, blanket wrapping, loading, transport, unloading"
                bestFor="You have packed your own boxes"
              />
              <PackageRow
                name="Packing and moving"
                includes="Transport only, plus all packing materials, fragile packing, dismantling and reassembly"
                bestFor="Most moves"
              />
              <PackageRow
                name="Full service"
                includes="Packing and moving, plus unpacking, room setup, AC uninstall and reinstall, packing waste taken away"
                bestFor="Short notice, or you are at work during the move"
              />
            </PackagesTable>
            <h3>What our quote includes</h3>
            <ul className="check-list">
              <li>
                Survey and an itemised written quote that does not change on
                moving day
              </li>
              <li>All packing materials when packing is in scope</li>
              <li>
                Floor runners, door and banister protection, and service lift
                padding where there is a lift
              </li>
              <li>
                Furniture dismantling and reassembly, fittings bagged per item
              </li>
              <li>Loading, transport and unloading by our own trained crew</li>
              <li>
                Our side of the NOC and permit paperwork, plus the lift or gate
                booking
              </li>
              <li>Goods-in-transit insurance cover</li>
              <li>
                Flattened boxes and used wrap taken away after unpacking, on
                request
              </li>
            </ul>
            <p>
              Outside the price: deposits, lift fees and NOC charges set by your
              building or community; DEWA or SEWA connection and disconnection
              fees; storage if your dates do not line up.
            </p>
            <HoursContact lead="Open daily" note="Enquiries answered 24/7" />
          </div>
        </section>
      </main>
      <JsonLd data={schema} />
    </>
  );
}
