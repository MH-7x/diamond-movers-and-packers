import { ArtIcon, CartonScene, TruckScene } from "@/components/Art";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PackageRow, PackagesTable } from "@/components/PackagesTable";
import { QuoteBand } from "@/components/ServicePage";
import { SiteImage } from "@/components/SiteImage";
import { telUrl, whatsappUrl } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata";
import { photos } from "@/lib/photos";
import { schema } from "./schema";

const path = "/about/";

export const metadata = pageMetadata({
  title: "About Diamond Movers and Packers | Sharjah & Dubai",
  description:
    "Diamond Movers and Packers has moved homes and offices since 2015. Based in Al Naba'a, Sharjah, serving Dubai and the UAE. 12,000+ moves completed.",
  path,
  image: {
    url: "/images/about-diamond-movers-and-packers.webp",
    alt: "Diamond Movers and Packers team preparing for a day of moving jobs",
  },
});

export default function Page({ searchParams }: PageProps<"/about">) {
  return (
    <>
      <Header current="/about/" quoteHref="#quote" />
      <main id="main" className="about">
        <div className="about-hero on-dark">
          <div className="wrap">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "About", href: path },
              ]}
            />
            <div className="about-lead">
              <div>
                <h1>About Diamond Movers and Packers</h1>
                <p className="about-intro">
                  For over 11 years, Diamond Movers and Packers has been helping
                  families and businesses relocate across Dubai and the UAE.
                  What began as a local moving service has grown into a trusted
                  company serving homeowners, tenants, and commercial clients
                  throughout the region.
                </p>
                <a href={whatsappUrl} className="btn btn-primary">
                  <Icon name="whatsapp" />
                  Get a Free Moving Quote
                </a>
                <p>
                  With more than 12,000 successful moves completed, we provide
                  residential moving, office relocation, packing, storage, and
                  cargo services designed to make moving simpler and more
                  organised.
                </p>
              </div>
              <div className="about-photo">
                <SiteImage
                  src="about-diamond-movers-and-packers.webp"
                  alt="Diamond Movers and Packers team preparing for a day of moving jobs"
                  ratio="3/2"
                  priority
                  sizes="(min-width: 64rem) 34rem, 100vw"
                />
              </div>
            </div>
          </div>
        </div>

        {/* The facts, laid out like the label on a packed carton */}
        <section aria-labelledby="trusted" className="about-label-band">
          <div className="wrap">
            <div className="about-label">
              <h2 id="trusted">Trusted by Customers Across the UAE</h2>
              <ul>
                <li>
                  <ArtIcon name="clipboard" className="mb-3 size-10" />
                  11+ Years of Industry Experience (Since 2015)
                </li>
                <li>
                  <ArtIcon name="truck" className="mb-3 size-10" />
                  12,000+ Successful Moves Completed
                </li>
                <li>
                  <ArtIcon name="shield" className="mb-3 size-10" />
                  Licensed &amp; Insured Moving Services
                </li>
                <li>
                  <ArtIcon name="office" className="mb-3 size-10" />
                  Residential &amp; Commercial Relocation Experts
                </li>
                <li>
                  <ArtIcon name="pin" className="mb-3 size-10" />
                  Serving Dubai and Major UAE Cities
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="company" className="about-section">
          <div className="wrap about-who">
            <div className="about-prose">
              <p className="about-kicker">Who We Are</p>
              <h2 id="company">Sharjah-Based Moving and Logistics Company</h2>
              <p>
                <a href="/">Diamond Movers and Packers</a> is a Sharjah-based
                moving and logistics company serving customers across the UAE.
                We help individuals, families, and businesses relocate safely
                with practical moving solutions tailored to their requirements.
              </p>
              <p>
                From small apartment moves to large office relocations, our team
                manages every stage of the process, including packing,
                transportation, furniture assembly, storage, and cargo support.
              </p>
              <p>
                Over the years, our focus on reliability, transparency, and
                customer satisfaction has helped us build long-term
                relationships with clients throughout Dubai and beyond.
              </p>
            </div>
            <p className="about-figure">
              <TruckScene className="mx-auto mb-5 w-56" />
              <strong>3,000+</strong> <span>Commercial Projects</span>
            </p>
          </div>
        </section>

        <section aria-labelledby="story" className="about-story">
          {/* 2015 to today, drawn as a stretch of road */}
          <div aria-hidden="true" className="about-route">
            <div className="wrap">
              <span>2015</span>
              <span>Today</span>
            </div>
          </div>
          <div className="wrap about-split">
            <div className="about-media">
              <SiteImage
                src="diamond-movers-sharjah-base.webp"
                alt="Diamond Movers and Packers pickup truck at the company base in Sharjah"
                ratio="3/2"
                sizes="(min-width: 64rem) 36rem, 100vw"
              />
            </div>
            <div className="about-prose">
              <p className="about-kicker">Our Story</p>
              <h2 id="story">A Decade of Moving Customers Forward</h2>
              <p>
                For more than a decade, Diamond Movers and Packers has been
                helping customers navigate one of life’s biggest transitions,
                moving to a new home or workplace.
              </p>
              <p>
                As demand for reliable relocation services grew, so did our
                team, capabilities, and service areas. Today, we support
                residential and commercial moves across Dubai, Abu Dhabi, Ajman,
                Al Ain, and other UAE cities.
              </p>
              <p>
                While our services have expanded over the years, our approach
                remains the same: provide dependable moving solutions, clear
                communication, and a smooth customer experience from start to
                finish.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="what-we-do" className="about-section">
          <div className="wrap">
            <div className="about-head">
              <h2 id="what-we-do">What We Do</h2>
              <p>
                Diamond Movers and Packers provides residential, commercial,
                packing, storage, furniture moving, and cargo services across
                Dubai and the UAE. Whether you’re relocating a home, moving an
                office, or transporting goods between cities, our team offers
                practical solutions tailored to your requirements.
              </p>
            </div>
            <div className="about-manifest">
              <div className="about-line">
                <ArtIcon name="villa" />
                <h3>Home Moving Services</h3>
                <p>
                  We help families relocate houses, townhouses, and residential
                  properties with organised packing, transportation, unloading,
                  and furniture setup services.
                </p>
                <a
                  href="/home-movers-and-packers-in-dubai/"
                  className="btn btn-outline"
                >
                  View Home Moving
                </a>
              </div>
              <div className="about-line">
                <ArtIcon name="tower" />
                <h3>Apartment Moving Services</h3>
                <p>
                  Our apartment movers assist residents with packing, loading,
                  transportation, and building access coordination for smooth
                  apartment relocations throughout Dubai.
                </p>
                <a
                  href="/apartment-movers-in-dubai/"
                  className="btn btn-outline"
                >
                  View Apartment Moving
                </a>
              </div>
              <div className="about-line">
                <ArtIcon name="villa" />
                <h3>Villa Relocation Services</h3>
                <p>
                  Villa moves often involve larger volumes of furniture and
                  household belongings. Our team helps plan and manage villa
                  relocations efficiently from start to finish.
                </p>
                <a href="/villa-movers-in-dubai/" className="btn btn-outline">
                  View Villa Moving
                </a>
              </div>
              <div className="about-line">
                <ArtIcon name="office" />
                <h3>Office &amp; Commercial Relocation</h3>
                <p>
                  We assist businesses with office moves, workspace relocations,
                  furniture transportation, and commercial moving projects while
                  helping minimise operational disruption.
                </p>
                <a href="/office-movers-in-dubai/" className="btn btn-outline">
                  View Office Moving
                </a>
              </div>
              <div className="about-line">
                <ArtIcon name="sofa" />
                <h3>Furniture Moving Services</h3>
                <p>
                  From beds and wardrobes to office furniture and specialty
                  items, we transport furniture carefully and can also provide
                  dismantling and reassembly services.
                </p>
                <a
                  href="/furniture-movers-in-dubai/"
                  className="btn btn-outline"
                >
                  View Furniture Moving
                </a>
              </div>
              <div className="about-line">
                <ArtIcon name="boxes" />
                <h3>Packing &amp; Storage Solutions</h3>
                <p>
                  We provide professional packing services using quality
                  materials to help protect belongings during transportation.
                  Secure storage options are also available for short-term and
                  long-term requirements.
                </p>
                <a
                  href="/packing-and-unpacking-services-in-dubai/"
                  className="btn btn-outline"
                >
                  View Packing Services
                </a>
              </div>
              <div className="about-line">
                <ArtIcon name="cargo" />
                <h3>Cargo &amp; Logistics Services</h3>
                <p>
                  Our cargo services support the transportation of household
                  goods, commercial products, equipment, and other items across
                  Dubai and the UAE.
                </p>
                <a href="/cargo-services-in-dubai/" className="btn btn-outline">
                  View Cargo Services
                </a>
              </div>
              <div className="about-line">
                <ArtIcon name="route" />
                <h3>Local &amp; Intercity Moving</h3>
                <p>
                  Whether you’re moving within Dubai or relocating to Abu Dhabi,
                  Ajman, Al Ain, Sharjah, or other UAE cities, our team can help
                  manage the process efficiently.
                </p>
                <a href="/areas-we-serve/" className="btn btn-outline">
                  View Areas We Serve
                </a>
              </div>
            </div>
            <p className="mt-9">
              <a href={whatsappUrl} className="btn btn-primary">
                <Icon name="whatsapp" />
                Schedule Your Move Today
              </a>
            </p>
          </div>
        </section>

        <section aria-labelledby="why" className="about-why on-dark">
          <div className="wrap">
            <div className="about-why-grid">
              <div className="about-why-head">
                <h2 id="why">
                  Why Customers Choose Diamond Movers and Packers
                </h2>
                <p>
                  Choosing a moving company is about more than transportation.
                  Customers want a team they can rely on to manage their move
                  efficiently and professionally.
                </p>
              </div>
              <div>
                <ArtIcon name="clipboard" className="mb-3 size-12" />
                <h3>11+ Years of Industry Experience (Since 2015)</h3>
                <p>
                  With over a decade of experience, we understand the planning
                  and coordination required for successful residential and
                  commercial relocations.
                </p>
              </div>
              <div>
                <ArtIcon name="crew" className="mb-3 size-12" />
                <h3>Trained Moving Professionals</h3>
                <p>
                  Our team is trained to handle furniture, appliances, office
                  equipment, and fragile items using safe and organised moving
                  practices.
                </p>
              </div>
              <div>
                <ArtIcon name="price" className="mb-3 size-12" />
                <h3>Affordable &amp; Transparent Pricing</h3>
                <p>
                  We provide clear quotations based on the actual requirements
                  of the move, helping customers understand exactly what is
                  included.
                </p>
              </div>
              <div>
                <ArtIcon name="shield" className="mb-3 size-12" />
                <h3>Safe Handling of Belongings</h3>
                <p>
                  From packing and loading to transportation and delivery, we
                  follow procedures designed to reduce the risk of damage during
                  relocation.
                </p>
              </div>
              <div>
                <ArtIcon name="clock" className="mb-3 size-12" />
                <h3>On-Time Service Across the UAE</h3>
                <p>
                  We understand the importance of schedules, property handovers,
                  and business operations. That’s why we work hard to complete
                  moves according to agreed timelines.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="cities" className="about-section">
          <div className="wrap">
            <div className="about-head">
              <h2 id="cities">Serving Dubai and Major UAE Cities</h2>
              <p>
                Diamond Movers and Packers proudly serves customers throughout
                Dubai and other major cities across the UAE.
              </p>
            </div>
            <ul className="about-cities">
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
            <p className="mt-7">
              Whether you’re moving locally or relocating between cities, our
              team is ready to help.
            </p>
          </div>
        </section>

        <section aria-labelledby="team" className="about-team">
          <div className="wrap about-split">
            <div className="about-prose">
              <p className="about-kicker">Our Dedicated Team</p>
              <h2 id="team">
                Trained Professionals Who Handle Your Move With Care
              </h2>
              <p>
                Our team is trained to handle furniture, appliances, office
                equipment, and fragile items using safe and organised moving
                practices.
              </p>
              <p>
                From packing and loading to transportation, unloading, and
                furniture setup, our moving professionals work carefully to keep
                your relocation organised and efficient.
              </p>
              <div className="actions">
                <a href={whatsappUrl} className="btn btn-dark">
                  <Icon name="whatsapp" />
                  Meet the Team
                </a>
                <a href="/contacts/" className="btn btn-outline">
                  Contact Us
                </a>
              </div>
            </div>
            <div className="about-media">
              <SiteImage
                {...photos.crewAndTruck}
                sizes="(min-width: 64rem) 36rem, 100vw"
              />
            </div>
          </div>
        </section>

        <section aria-labelledby="values" className="about-section">
          <div className="wrap about-values">
            <h2 id="values">Our Values</h2>
            <div>
              <p className="about-values-intro">
                Our values shape the way we work and the service we provide to
                every customer.
              </p>
              <div className="about-value">
                <h3>
                  <ArtIcon name="clock" className="size-9" />
                  Reliability
                </h3>
                <p>
                  We believe customers should be able to depend on their moving
                  company from the initial inquiry to the final delivery.
                </p>
              </div>
              <div className="about-value">
                <h3>
                  <ArtIcon name="shield" className="size-9" />
                  Safety
                </h3>
                <p>
                  Protecting belongings, properties, and people remains a
                  priority throughout every stage of the move.
                </p>
              </div>
              <div className="about-value">
                <h3>
                  <ArtIcon name="price" className="size-9" />
                  Transparency
                </h3>
                <p>
                  Clear communication and honest pricing help customers make
                  informed decisions without unexpected surprises.
                </p>
              </div>
              <div className="about-value">
                <h3>
                  <ArtIcon name="support" className="size-9" />
                  Customer Support
                </h3>
                <p>
                  We remain available to answer questions, provide updates, and
                  assist customers throughout their relocation journey.
                </p>
              </div>
              <div className="about-value">
                <h3>
                  <ArtIcon name="crew" className="size-9" />
                  Professionalism
                </h3>
                <p>
                  Punctuality, organisation, and respectful service are
                  standards we strive to maintain on every project.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="commitment" className="about-commitment">
          <div className="wrap">
            <div className="about-split">
              <div className="about-prose">
                <h2 id="commitment">Our Commitment to Every Customer</h2>
                <p>
                  Every move deserves proper planning, attention to detail, and
                  dependable support.
                </p>
                <p>
                  Whether you’re relocating a home, office, or commercial space,
                  our goal is to provide a service that is organised, efficient,
                  and tailored to your needs.
                </p>
                <p>
                  We are committed to delivering a positive moving experience
                  while helping customers settle into their new location with
                  confidence.
                </p>
              </div>
              <div className="about-media">
                <SiteImage
                  {...photos.survey}
                  sizes="(min-width: 64rem) 36rem, 100vw"
                />
              </div>
            </div>

            <div className="about-sheet">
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
            </div>

            <div className="about-sheet">
              <h3>What our quote includes</h3>
              <ul className="check-list about-includes">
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
                <li>
                  Loading, transport and unloading by our own trained crew
                </li>
                <li>
                  Our side of the NOC and permit paperwork, plus the lift or
                  gate booking
                </li>
                <li>Goods-in-transit insurance cover</li>
                <li>
                  Flattened boxes and used wrap taken away after unpacking, on
                  request
                </li>
              </ul>
              <p className="about-note">
                Outside the price: deposits, lift fees and NOC charges set by
                your building or community; DEWA or SEWA connection and
                disconnection fees; storage if your dates do not line up.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="touch" className="about-touch on-dark">
          <div className="wrap about-split">
            <div className="about-prose">
              <h2 id="touch">Get in Touch With Our Team</h2>
              <p>
                Planning a move or looking for storage or cargo services? Our
                team is here to help.
              </p>
              <p>
                Let Diamond Movers and Packers help make your next move simple,
                organised, and stress-free.
              </p>
            </div>
            <div>
              <CartonScene className="mb-5 w-40" />
              <h3>Contact Us Today</h3>
              <ul className="about-actions">
                <li>
                  <a href={whatsappUrl} className="btn about-btn-white">
                    Request a Free Quote
                  </a>
                </li>
                <li>
                  <a href={telUrl} className="btn btn-dark">
                    <Icon name="phone" />
                    Call for Immediate Assistance
                  </a>
                </li>
                <li>
                  <a href={whatsappUrl} className="btn btn-outline">
                    <Icon name="whatsapp" />
                    Contact Us via WhatsApp
                  </a>
                </li>
                <li>Serving Customers Across Dubai and the UAE</li>
              </ul>
            </div>
          </div>
        </section>

        <QuoteBand path={path} searchParams={searchParams} />
      </main>
      <JsonLd data={schema} />
    </>
  );
}
