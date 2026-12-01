import type { Metadata } from "next";
import { SubjectIcon } from "@/components/Art";
import { Block } from "@/components/Article";
import { ContactActions } from "@/components/ContactActions";
import { CtaBand } from "@/components/CtaBand";
import { DataTable } from "@/components/DataTable";
import { Header } from "@/components/Header";
import { HoursContact } from "@/components/HoursContact";
import { JsonLd } from "@/components/JsonLd";
import { PackageRow, PackagesTable } from "@/components/PackagesTable";
import { PageHero } from "@/components/PageHero";
import { PhonePlate } from "@/components/PhonePlate";
import { QuoteBand } from "@/components/ServicePage";
import { SiteImage } from "@/components/SiteImage";
import { TrustBand } from "@/components/TrustBand";
import { whatsappUrl } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata";
import { photos } from "@/lib/photos";
import { schema } from "./schema";

const path = "/services/";

export const metadata: Metadata = pageMetadata({
  title: "Moving and Packing Services in Dubai | Diamond",
  description:
    "All Diamond Movers and Packers services in Dubai and Sharjah: home, villa, apartment, office, furniture, packing, storage and cargo. 055 8472004.",
  path,
  image: {
    url: `/images/${photos.servicesHero.src}`,
    alt: photos.servicesHero.alt,
  },
});

type TileProps = {
  photo: { src: string; alt: string; ratio: string };
  title: string;
  /** Completes "Read More" for screen readers and search engines. */
  about: string;
  href: string;
  children: React.ReactNode;
};

/** Photo-topped service card. */
function ServiceTile({ photo, title, about, href, children }: TileProps) {
  return (
    <div className="flex flex-col overflow-hidden rounded-card border border-line bg-white text-ink">
      <SiteImage
        {...photo}
        sizes="(min-width: 64rem) 24rem, (min-width: 40rem) 50vw, 100vw"
        className="rounded-none!"
      />
      <div className="grow p-5">
        <SubjectIcon text={title} className="mb-3 size-12" />
        <h3>{title}</h3>
        <p className="mt-3">{children}</p>
      </div>
      <a href={href} className="card-link">
        <span>
          Read More<span className="sr-only"> about {about}</span>
        </span>
      </a>
    </div>
  );
}

const tiles = "grid gap-5 sm:grid-cols-2 lg:grid-cols-3";

export default function Page({ searchParams }: PageProps<"/services">) {
  return (
    <>
      <Header current="/services/" quoteHref="#quote" />
      <main id="main">
        <PageHero
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Services", href: path },
          ]}
          title="Professional Moving and Packing Services in Dubai"
          image={photos.servicesHero}
        >
          <p>
            Relocating in Dubai doesn’t have to be complicated.{" "}
            <a
              href="/"
              className="underline decoration-primary decoration-2 underline-offset-4"
            >
              Diamond Movers and Packers
            </a>{" "}
            offers complete professional moving services under one roof, from
            home and apartment relocations to villa moves, office shifts,
            furniture transportation, packing, storage, and cargo solutions
            across Dubai and the UAE.
          </p>
          <CtaBand label="Get a Free Moving Quote" className="mt-6" />
          <p className="mb-2 font-semibold">call to ask a question</p>
          <PhonePlate />
          <p>
            With over 11 years of experience and more than 12,000 successful
            moves, we help families and businesses move safely, efficiently, and
            with minimal stress.
          </p>
        </PageHero>

        <TrustBand title="Why Customers Trust Diamond Movers and Packers">
          <li>11+ Years of Professional Moving Experience (Since 2015)</li>
          <li>12,000+ Successful Relocations Completed</li>
          <li>Fully Licensed &amp; Insured Services</li>
          <li>Expert Teams for Residential &amp; Commercial Moves</li>
          <li>Transparent Pricing with No Hidden Fees</li>
          <li>Flexible Scheduling Including Same-Day Options</li>
          <li>Comprehensive Services Under One Roof</li>
          <li>Dedicated Support Before, During &amp; After Your Move</li>
        </TrustBand>

        <div className="flow">
          <Block title="Residential Moving Services" label="Our services">
            <p>
              Moving to a new home requires planning, coordination, and reliable
              support. We provide residential moving services for families,
              homeowners, and tenants relocating within Dubai and other UAE
              cities.
            </p>
            <div className={tiles}>
              <ServiceTile
                photo={photos.homeHero}
                title="Home Movers in Dubai"
                about="home movers and packers in Dubai"
                href="/home-movers-and-packers-in-dubai/"
              >
                Our home moving service is designed for complete household
                relocations, helping families move their belongings to a new
                property with less stress and fewer disruptions
              </ServiceTile>
              <ServiceTile
                photo={photos.apartmentHero}
                title="Apartment Movers in Dubai"
                about="apartment movers in Dubai"
                href="/apartment-movers-in-dubai/"
              >
                Apartment moves often involve elevators, building regulations,
                parking access, and limited loading areas. Our apartment moving
                service helps residents relocate smoothly within Dubai.
              </ServiceTile>
              <ServiceTile
                photo={photos.villaHero}
                title="Villa Movers in Dubai"
                about="villa movers in Dubai"
                href="/villa-movers-in-dubai/"
              >
                Villa relocations typically involve larger properties, more
                furniture, and additional planning. Our villa moving service
                supports families relocating to or from villas across Dubai.
              </ServiceTile>
            </div>
          </Block>

          {/* Two single-service sections share one row as feature panels */}
          <div className="bg-white py-12">
            <div className="wrap grid gap-5 lg:grid-cols-2">
              <section
                aria-labelledby="commercial-title"
                className="on-dark flex flex-col overflow-hidden rounded-card"
              >
                <SiteImage
                  {...photos.officeHero}
                  sizes="(min-width: 64rem) 36rem, 100vw"
                  className="rounded-none!"
                />
                <div className="flex grow flex-col p-5 md:p-7">
                  <h2 id="commercial-title" className="text-2xl">
                    Commercial Moving Services
                  </h2>
                  <p className="mt-3">
                    Businesses need moving solutions that help minimise downtime
                    and keep operations running smoothly. Our commercial moving
                    services support office relocations and business moves
                    throughout Dubai.
                  </p>
                  <h3 className="mt-6">Office Movers in Dubai</h3>
                  <p className="mt-3 mb-5">
                    We assist businesses with office relocations, workstation
                    moves, furniture transfers, and workplace transitions across
                    Dubai’s major business districts.
                  </p>
                  <a
                    href="/office-movers-in-dubai/"
                    className="btn btn-primary mt-auto self-start"
                  >
                    Read More
                    <span className="sr-only">
                      {" "}
                      about office movers in Dubai
                    </span>
                  </a>
                </div>
              </section>
              <section
                aria-labelledby="furniture-title"
                className="on-dark flex flex-col overflow-hidden rounded-card"
              >
                <SiteImage
                  {...photos.furnitureHero}
                  sizes="(min-width: 64rem) 36rem, 100vw"
                  className="rounded-none!"
                />
                <div className="flex grow flex-col p-5 md:p-7">
                  <h2 id="furniture-title" className="text-2xl">
                    Furniture Moving Services
                  </h2>
                  <p className="mt-3">
                    Not every customer needs a complete relocation service. Many
                    simply need help transporting furniture from one location to
                    another.
                  </p>
                  <h3 className="mt-6">Furniture Movers in Dubai</h3>
                  <p className="mt-3 mb-5">
                    We move sofas, beds, wardrobes, dining tables, office
                    furniture, and other large items for residential and
                    commercial customers throughout Dubai.
                  </p>
                  <a
                    href="/furniture-movers-in-dubai/"
                    className="btn btn-dark mt-auto self-start"
                  >
                    Read More
                    <span className="sr-only">
                      {" "}
                      about furniture movers in Dubai
                    </span>
                  </a>
                </div>
              </section>
            </div>
          </div>

          <Block
            title="Additional Moving & Support Services"
            label="Our services"
            kind="why"
          >
            <p>
              We also provide supporting services that can make the moving
              process easier and more convenient.
            </p>
            <div className={tiles}>
              <ServiceTile
                photo={photos.packing}
                title="Packing & Unpacking Services"
                about="packing and unpacking services in Dubai"
                href="/packing-and-unpacking-services-in-dubai/"
              >
                Save time and reduce moving stress with professional packing and
                unpacking assistance for homes, apartments, villas, and offices.
              </ServiceTile>
              <ServiceTile
                photo={photos.storageHero}
                title="Storage Solutions"
                about="storage solutions in Dubai"
                href="/storage-solutions-in-dubai/"
              >
                Need extra space during a relocation? We offer flexible storage
                options for household belongings, furniture, and business
                assets.
              </ServiceTile>
              <ServiceTile
                photo={photos.loading}
                title="Cargo Services"
                about="cargo services in Dubai"
                href="/cargo-services-in-dubai/"
              >
                Our cargo services provide dependable transportation solutions
                for personal belongings, commercial goods, furniture, and other
                items across the UAE.
              </ServiceTile>
            </div>
          </Block>

          <Block title="Areas We Serve Across the UAE" kind="pricing">
            <p>
              Diamond Movers and Packers proudly serves customers throughout:
            </p>
            <p className="emirates">
              <span>Dubai.</span> <span>Abu Dhabi.</span> <span>Sharjah.</span>{" "}
              <span>Ajman.</span> <span>Al Ain.</span>{" "}
              <span>Ras Al Khaimah.</span> <span>Fujairah.</span>{" "}
              <span>Umm Al Quwain.</span>
            </p>
            <p>
              Whether you’re moving locally or relocating to another emirate,
              our team can help with a solution that fits your needs.
            </p>
            <HoursContact lead="Available" prompt="call to ask a question" />
            <DataTable caption="Starting prices by service">
              <thead>
                <tr>
                  <th scope="col">Service</th>
                  <th scope="col">Starts from</th>
                  <th scope="col">Typical crew</th>
                  <th scope="col">Page</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Single item or part load</th>
                  <td>AED 140</td>
                  <td>2 movers</td>
                  <td>
                    <a href="/furniture-movers-in-dubai/">Furniture movers</a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Studio or one-room move</th>
                  <td>AED 250</td>
                  <td>2 movers</td>
                  <td>
                    <a href="/apartment-movers-in-dubai/">Apartment movers</a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Apartment move</th>
                  <td>AED 650</td>
                  <td>2 – 4 movers</td>
                  <td>
                    <a href="/apartment-movers-in-dubai/">Apartment movers</a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Home or house move</th>
                  <td>AED 650</td>
                  <td>2 – 6 movers</td>
                  <td>
                    <a href="/home-movers-and-packers-in-dubai/">Home movers</a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Villa move</th>
                  <td>AED 2,200</td>
                  <td>3 – 8 movers</td>
                  <td>
                    <a href="/villa-movers-in-dubai/">Villa movers</a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Office move</th>
                  <td>AED 900</td>
                  <td>2 – 8 movers</td>
                  <td>
                    <a href="/office-movers-in-dubai/">Office movers</a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Packing, added to a move</th>
                  <td>AED 300</td>
                  <td>2 – 5 packers</td>
                  <td>
                    <a href="/packing-and-unpacking-services-in-dubai/">
                      Packing services
                    </a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Storage, per month</th>
                  <td>AED 200</td>
                  <td>—</td>
                  <td>
                    <a href="/storage-solutions-in-dubai/">Storage services</a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Cargo, within Dubai</th>
                  <td>AED 140</td>
                  <td>2 movers</td>
                  <td>
                    <a href="/cargo-services-in-dubai/">Cargo services</a>
                  </td>
                </tr>
              </tbody>
            </DataTable>
            <p>
              Every figure is a starting point for the smallest job in that
              category. The written quote after a free survey is what you pay.
            </p>

            <h3>Which packages we offer</h3>
            <PackagesTable caption="Moving packages">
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
            <ul>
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
          </Block>

          <Block title="Get Your Free Moving Quote Today" kind="cta">
            <p>Looking for reliable movers in Dubai?</p>
            <p>
              Whether you need home movers, apartment movers, villa movers,
              office movers, furniture movers, storage solutions, or cargo
              services, Diamond Movers and Packers is ready to assist.
            </p>
            <p>
              <a href="/contacts/">Contact our team</a> today to discuss your
              requirements and receive a personalised moving quotation.
            </p>
            <h3>Contact Us Today</h3>
            <ContactActions />
            <p>
              Let Diamond Movers and Packers help make your next move simple,
              organised, and stress-free.
            </p>
            <p>
              <a href={whatsappUrl}>WhatsApp us</a>
            </p>
          </Block>

          <QuoteBand path={path} searchParams={searchParams} />
        </div>
      </main>
      <JsonLd data={schema} />
    </>
  );
}
