import { Block, Card, Cards, Chip, Chips } from "@/components/Article";
import { CtaBand } from "@/components/CtaBand";
import { Faq, FaqList } from "@/components/FaqList";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { OfficeMap } from "@/components/OfficeMap";
import { PackageRow, PackagesTable } from "@/components/PackagesTable";
import { PageHero } from "@/components/PageHero";
import { QuoteBand } from "@/components/ServicePage";
import { SiteImage } from "@/components/SiteImage";
import { mapsPlaceUrl, telUrl, whatsappUrl } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata";
import { photos } from "@/lib/photos";
import { site } from "@/lib/site-config";
import { schema } from "./schema";

const path = "/areas-we-serve/";

export const metadata = pageMetadata({
  title: "Areas We Serve in Dubai and the UAE | Diamond Movers",
  description:
    "Diamond Movers and Packers serves Dubai, Sharjah and every emirate. Find your area for local prices, building rules and a free quote. 055 8472004.",
  path,
  image: {
    url: "/images/areas-we-serve-uae-coverage.webp",
    alt: "Diamond Movers and Packers serving Dubai, Sharjah and the wider UAE",
  },
});

/** One area card: the link text names the area, as the content words it. */
function Area({
  title,
  href,
  action,
  children,
}: {
  title: string;
  href: string;
  action: string;
  children: React.ReactNode;
}) {
  return (
    <Card title={title} link={{ label: action, href }}>
      <p>{children}</p>
    </Card>
  );
}

export default function Page({ searchParams }: PageProps<"/areas-we-serve">) {
  return (
    <>
      <Header current="/areas-we-serve/" quoteHref="#quote" />
      <main id="main">
        <PageHero
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Areas We Serve", href: path },
          ]}
          title="Areas We Serve in Dubai and the UAE"
          image={{
            src: "areas-we-serve-uae-coverage.webp",
            alt: "Diamond Movers and Packers serving Dubai, Sharjah and the wider UAE",
            ratio: "1.91/1",
          }}
        >
          <p>
            <a
              href="/"
              className="underline decoration-primary decoration-2 underline-offset-4"
            >
              Diamond Movers and Packers
            </a>{" "}
            is based in Al Naba’a, Sharjah, and provides home, villa, apartment
            and office moving, packing and storage across Dubai and the other
            emirates. Choose your area below to see the moving services we offer
            there, or call 055 8472004 for a free quote.
          </p>
          <blockquote className="callout">
            <p>
              <strong>Note:</strong> Cannot see your area? Send your building
              name, floor and date to 055 8472004 on WhatsApp and get a written
              quote.
            </p>
          </blockquote>
          <CtaBand trust={false} label="Get a Free Moving Quote" />
        </PageHero>

        <div className="flow">
          <Block
            title="Moving Services Across Dubai Neighbourhoods"
            kind="areas"
          >
            <p>
              Every neighbourhood has its own building rules, lift bookings and
              access times. These pages explain how we plan moves in each area.
            </p>
            <Cards>
              <Area
                title="Movers and Packers in Dubai Marina"
                href="/movers-and-packers-in-dubai-marina/"
                action="View Dubai Marina Movers"
              >
                Apartment moves, packing, furniture handling, lift bookings and
                building access.
              </Area>
              <Area
                title="Movers and Packers in Business Bay"
                href="/movers-and-packers-in-business-bay/"
                action="View Business Bay Movers"
              >
                Apartment, office, furniture and packing services with safe
                transport and clear quotes.
              </Area>
              <Area
                title="Movers and Packers in Jumeirah Village Circle (JVC)"
                href="/movers-and-packers-in-jvc/"
                action="View JVC Movers"
              >
                Apartment, villa and furniture moves with careful packing and
                planned access.
              </Area>
              <Area
                title="Movers and Packers in Mirdif"
                href="/movers-and-packers-in-mirdif/"
                action="View Mirdif Movers"
              >
                Villa, townhouse and apartment moving with careful packing and
                furniture protection.
              </Area>
              <Area
                title="Movers and Packers in Dubai Hills Estate"
                href="/movers-and-packers-in-dubai-hills-estate/"
                action="View Dubai Hills Estate Movers"
              >
                Villa and apartment relocation with furniture protection and
                professional packing.
              </Area>
              <Area
                title="Movers and Packers in Downtown Dubai"
                href="/movers-and-packers-in-downtown-dubai/"
                action="View Downtown Dubai Movers"
              >
                Apartment, office and furniture moving with planned access and
                safe transport.
              </Area>
              <Area
                title="Movers and Packers in Arabian Ranches"
                href="/movers-and-packers-in-arabian-ranches/"
                action="View Arabian Ranches Movers"
              >
                Villa relocation, furniture packing and inter-emirate moving
                with careful handling.
              </Area>
              <Area
                title="Movers and Packers in Al Barsha"
                href="/movers-and-packers-in-al-barsha/"
                action="View Al Barsha Movers"
              >
                Villa, apartment, home and office moving with furniture
                protection.
              </Area>
              <Area
                title="Movers and Packers in Jumeirah"
                href="/movers-and-packers-in-jumeirah/"
                action="View Jumeirah Movers"
              >
                Villa, home, office and commercial moving with careful packing
                and planned transport.
              </Area>
              <Area
                title="Movers and Packers in Deira"
                href="/movers-and-packers-in-deira/"
                action="View Deira Movers"
              >
                Home, apartment, shop and office relocation with careful packing
                and furniture protection.
              </Area>
              <Area
                title="Movers and Packers in Al Quoz"
                href="/movers-and-packers-in-al-quoz/"
                action="View Al Quoz Movers"
              >
                Home, office, warehouse and furniture moving with safe transport
                and clear quotes.
              </Area>
            </Cards>
          </Block>

          <Block title="What Changes From One Dubai Neighbourhood to Another">
            <p>
              Moving rules and access are not the same in every part of Dubai.
              Knowing what to expect before moving day helps avoid delays, so we
              plan each move around the building or community you are moving
              from and to.
            </p>
            <Cards>
              <Card title="High-Rise Areas: Dubai Marina, Business Bay, Downtown Dubai and JVC">
                <p>
                  Most towers have shared lifts, loading bays and set move-in
                  and move-out times. Many buildings ask residents to book the
                  service lift and the loading area in advance, and some ask for
                  a permit or a refundable deposit from the building management.
                  Parking for a moving truck can be limited, so we plan the
                  truck position and the size of the crew with the building
                  rules in mind.
                </p>
              </Card>
              <Card title="Villa Communities: Mirdif, Arabian Ranches, Dubai Hills Estate and Jumeirah">
                <p>
                  Villa moves usually involve more rooms, larger furniture,
                  gardens and storerooms. Gated communities may need a gate pass
                  or a permit from the community office for the truck and the
                  crew. Planning room by room, and packing furniture, fragile
                  items and outdoor pieces properly, matters more here than in a
                  small apartment.
                </p>
              </Card>
              <Card title="Older and Mixed Areas: Deira, Al Quoz and Al Barsha">
                <p>
                  Streets can be narrower and parking tighter in older
                  neighbourhoods, and buildings may have older lifts or stairs.
                  Al Quoz also has warehouses and workshops, where loading
                  access is different from a residential building. Tell us the
                  building type and floor so we can plan the right crew and
                  equipment.
                </p>
              </Card>
            </Cards>
            <p>
              Before moving day, check with your building management or
              community office about permits, lift booking and any deposit. When
              you ask for a quote, tell us your building name, floor and parking
              situation.
            </p>
          </Block>

          <Block title="Moving Services Across the Other Emirates" kind="areas">
            <p>
              Moving to or from another emirate? We handle packing, loading,
              transport and unloading for moves between emirates.
            </p>
            <Cards>
              <Area
                title="Movers and Packers in Abu Dhabi"
                href="/movers-and-packers-in-abu-dhabi/"
                action="View Abu Dhabi Movers"
              >
                Home, villa, apartment and office moving with professional
                packing and safe transport.
              </Area>
              <Area
                title="Movers and Packers in Sharjah"
                href="/movers-and-packers-in-sharjah/"
                action="View Sharjah Movers"
              >
                Home, villa, apartment, office and furniture moving with careful
                packing and safe transport.
              </Area>
              <Area
                title="Movers and Packers in Ajman"
                href="/movers-and-packers-in-ajman/"
                action="View Ajman Movers"
              >
                Home, villa, apartment and office moving with careful packing
                and free quotes.
              </Area>
              <Area
                title="Movers and Packers in Al Ain"
                href="/movers-and-packers-in-al-ain/"
                action="View Al Ain Movers"
              >
                Home, villa, apartment and office moves with safe packing and
                transport.
              </Area>
              <Area
                title="Movers and Packers in Ras Al Khaimah"
                href="/movers-and-packers-in-ras-al-khaimah/"
                action="View Ras Al Khaimah Movers"
              >
                Home, villa, apartment and office moving with professional
                packing and safe transport.
              </Area>
              <Area
                title="Movers and Packers in Fujairah"
                href="/movers-and-packers-in-fujairah/"
                action="View Fujairah Movers"
              >
                Home, villa, apartment and office moving with professional
                packing and safe transport.
              </Area>
            </Cards>
          </Block>

          <Block title="Moving Between Emirates">
            <p>
              Moves between emirates, for example from Dubai to Sharjah or Abu
              Dhabi, need planning at both ends. We look at access and parking
              at the pickup address and at the new address, and agree a time
              that suits both buildings. To plan the move, please tell us:
            </p>
            <SiteImage
              {...photos.truckOnRoad}
              sizes="(min-width: 64rem) 36rem, 100vw"
            />
            <ul>
              <li>Where you are moving from and to.</li>
              <li>The type of property and the number of rooms.</li>
              <li>Any large, heavy or fragile items.</li>
              <li>Your preferred moving date.</li>
            </ul>
          </Block>

          <Block title="How We Plan a Move in Your Area">
            <p>
              Every move starts with a conversation about your property, the
              access at both addresses and your moving date. We then give you a
              quote, pack and protect your belongings, load and transport them,
              and unload and place furniture where you want it in the new home.
            </p>
          </Block>

          <Block title="Services Available in Every Area">
            <p>
              All of our moving services are available in the areas listed
              above. Choose the service you need:
            </p>
            <Chips>
              <Chip href="/home-movers-and-packers-in-dubai/">
                Home Movers in Dubai
              </Chip>
              <Chip href="/villa-movers-in-dubai/">Villa Movers in Dubai</Chip>
              <Chip href="/apartment-movers-in-dubai/">
                Apartment Movers in Dubai
              </Chip>
              <Chip href="/office-movers-in-dubai/">
                Office Movers in Dubai
              </Chip>
              <Chip href="/furniture-movers-in-dubai/">
                Furniture Movers in Dubai
              </Chip>
              <Chip href="/packing-and-unpacking-services-in-dubai/">
                Packing and Unpacking Services
              </Chip>
              <Chip href="/storage-solutions-in-dubai/">
                Storage Solutions in Dubai
              </Chip>
              <Chip href="/cargo-services-in-dubai/">
                Cargo Services in Dubai
              </Chip>
              <Chip href="/services/">View All Services</Chip>
            </Chips>
          </Block>

          <Block title="Sharjah Communities We Serve" kind="areas">
            <p>
              We are based on Al Around Street in Al Naba’a, Sharjah, so these
              are our closest districts. Each page carries that area’s building
              access rules, permit process and prices.
            </p>
            <Chips>
              <Chip href="/movers-and-packers-in-al-majaz-sharjah/">
                Movers in Al Majaz
              </Chip>
              <Chip href="/movers-and-packers-in-al-nahda-sharjah/">
                Movers in Al Nahda
              </Chip>
              <Chip href="/movers-and-packers-in-al-khan-sharjah/">
                Movers in Al Khan
              </Chip>
              <Chip href="/movers-and-packers-in-al-taawun-sharjah/">
                Movers in Al Taawun
              </Chip>
              <Chip href="/movers-and-packers-in-al-qasimia-sharjah/">
                Movers in Al Qasimia
              </Chip>
              <Chip href="/movers-and-packers-in-muweilah-sharjah/">
                Movers in Muweilah
              </Chip>
              <Chip href="/movers-and-packers-in-university-city-sharjah/">
                Movers in University City
              </Chip>
              <Chip href="/movers-and-packers-in-al-mamzar-sharjah/">
                Movers in Al Mamzar
              </Chip>
              <Chip href="/movers-and-packers-in-al-suyoh-sharjah/">
                Movers in Al Suyoh
              </Chip>
              <Chip href="/movers-and-packers-in-tilal-city-sharjah/">
                Movers in Tilal City
              </Chip>
              <Chip href="/movers-and-packers-in-aljada-sharjah/">
                Movers in Aljada
              </Chip>
              <Chip href="/movers-and-packers-in-al-rahmaniya-sharjah/">
                Movers in Al Rahmaniya
              </Chip>
            </Chips>
          </Block>

          <Block
            title="Frequently Asked Questions About Our Service Areas"
            kind="faq"
          >
            <FaqList>
              <Faq question="Do you cover my area?">
                <p>
                  We cover the Dubai neighbourhoods and the emirates listed on
                  this page. If your area is not listed, contact us with your
                  pickup and drop-off locations and we will confirm whether we
                  can help.
                </p>
              </Faq>
              <Faq question="Do you move between emirates?">
                <p>
                  Yes. We handle moves between Dubai, Abu Dhabi, Sharjah, Ajman,
                  Al Ain, Ras Al Khaimah and Fujairah, including packing,
                  loading, transport and unloading.
                </p>
              </Faq>
              <Faq question="Do I need a permit or lift booking from my building?">
                <p>
                  Many buildings and communities ask for a move-in or move-out
                  permit, a lift booking or a deposit. Rules differ by building,
                  so check with your building management or community office
                  before moving day. Give us your building name and floor and we
                  will plan around the access rules.
                </p>
              </Faq>
              <Faq question="How do I get a quote?">
                <p>
                  Call or WhatsApp 055 8472004, or use our contact page. Tell us
                  your pickup and drop-off locations, the type of property, the
                  number of rooms and your preferred moving date.
                </p>
              </Faq>
              <Faq question="What are your working hours?">
                <p>
                  Our office is open Monday–Sunday, 7:00 AM – 11:00 PM, and our
                  support team is available 24/7.
                </p>
              </Faq>
              <Faq question="Where is your office?">
                <p>
                  Our office is at Al Around Street, Al Naba’a, Sharjah, United
                  Arab Emirates.
                </p>
              </Faq>
            </FaqList>
          </Block>

          <Block title="Cannot See Your Area?" kind="cta">
            <p>
              If your area is not listed, contact us. Tell us your pickup and
              drop-off locations and we will confirm whether we can help and
              send you a quote.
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
              <a href="/contacts/" className="btn btn-outline">
                Get a Free Quote
              </a>
            </div>
          </Block>
        </div>

        <section aria-labelledby="office" className="py-12" data-office-map>
          <div className="wrap grid items-center gap-9 lg:grid-cols-2">
            <div>
              <h2 id="office">Visit Our Office in Al Naba’a, Sharjah</h2>
              <address className="mt-4 not-italic">
                {site.name}, {site.street}, {site.city}, {site.countryName}.
                Open Monday–Sunday, {site.hoursDisplay}.
              </address>
              <div className="actions mt-5">
                <a href={mapsPlaceUrl} className="btn btn-primary">
                  Get Directions
                </a>
                <a href="/contacts/" className="btn btn-outline">
                  Contact Us
                </a>
              </div>
            </div>
            <OfficeMap className="h-80" />
          </div>
          <div className="wrap mt-12 space-y-5">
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
          </div>
        </section>

        <QuoteBand path={path} searchParams={searchParams} />
      </main>
      <JsonLd data={schema} />
    </>
  );
}
