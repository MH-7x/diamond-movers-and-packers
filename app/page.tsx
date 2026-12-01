import { CtaBand } from "@/components/CtaBand";
import { Faq, FaqList } from "@/components/FaqList";
import { FiveStepProcess, Step } from "@/components/FiveStepProcess";
import { Header } from "@/components/Header";
import { HoursContact } from "@/components/HoursContact";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { OfficeMap } from "@/components/OfficeMap";
import { PhonePlate } from "@/components/PhonePlate";
import { PriceRow, PriceTable } from "@/components/PriceTable";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { Reviews } from "@/components/Reviews";
import { ArtIcon, SubjectIcon } from "@/components/Art";
import { Section } from "@/components/Section";
import { SiteImage } from "@/components/SiteImage";
import { TrustBand } from "@/components/TrustBand";
import {
  googleReviewsUrl,
  mapsPlaceUrl,
  telUrl,
  whatsappUrl,
} from "@/lib/links";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site-config";
import { homeFaq, homeWebPage } from "./home-schema";

export const metadata = pageMetadata({
  title: "Movers and Packers in Dubai | Diamond Movers & Packers",
  description:
    "Looking for movers and packers in Dubai? Diamond Movers offers expert packing, house moving and office relocation at honest, written prices.",
  path: "/",
});

// Layout helpers used only on this page
const split = "grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12";
const columns = "mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3";
const card = "rounded-card border border-line bg-white p-5";
const marked = "marked border-t border-line py-5";
const darkCard = "rounded-card bg-elevated p-5";
const areaCard =
  "flex flex-col overflow-hidden rounded-card border border-line bg-white";
const areaText = "grow p-4";
const serviceCard =
  "flex flex-col overflow-hidden rounded-card border border-line bg-white";
const photoCard =
  "flex flex-col overflow-hidden rounded-card border border-line bg-white";
const headCard =
  "overflow-hidden rounded-card border border-line bg-white [&>h3]:bg-ink [&>h3]:p-5 [&>h3]:text-white [&>p]:p-5";
const sizes = "(min-width: 64rem) 18rem, (min-width: 40rem) 50vw, 100vw";
const photoSizes = "(min-width: 64rem) 24rem, (min-width: 48rem) 50vw, 100vw";

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <>
      <Header current="/" />

      <main id="main">
        {/* Hero: the quote form overlaps the photo band on wide screens */}
        <section
          aria-labelledby="hero-title"
          className="grid grid-cols-1 lg:grid-cols-[minmax(1.5rem,1fr)_minmax(0,42rem)_3rem_minmax(22rem,28rem)_minmax(1.5rem,1fr)] lg:grid-rows-[auto_1fr]"
        >
          <div className="relative col-start-1 row-start-1 bg-ink max-lg:aspect-[1.91/1] lg:col-end-[-1]">
            <SiteImage
              src="diamond-movers-and-packers-og-default.webp"
              alt="Diamond Movers and Packers crew loading a wrapped sofa into a branded pickup truck"
              ratio="1.91/1"
              sizes="100vw"
              priority
              backdrop
              className="rounded-none!"
            />
            <div className="absolute inset-0 max-lg:hidden lg:bg-linear-to-r lg:from-black lg:via-black/85 lg:to-black/40" />
          </div>

          <div className="relative col-start-1 row-start-2 bg-soft px-4 py-9 text-ink md:px-6 lg:col-start-2 lg:row-start-1 lg:self-center lg:bg-transparent lg:px-0 lg:py-12 lg:text-white lg:[--focus:var(--color-accent)] lg:[--trust-icon:var(--color-primary)]">
            <p className="eyebrow text-primary-text lg:text-primary">Welcome to Diamond Movers and Packers</p>
            <h1 id="hero-title" className="max-sm:text-[1.75rem]">
              Professional Movers and Packers in Dubai
              <span className="max-sm:hidden">
                {" "}
                – Safe &amp; Stress-Free Relocation
              </span>
            </h1>
            <p className="mt-4 max-w-[38rem] lg:text-lg">
              Moving in Dubai doesn&apos;t have to be stressful. As trusted
              movers in Dubai, we make every relocation smooth, safe, and
              hassle-free — whether you&apos;re moving from a high-rise in Dubai
              Marina, a villa in Arabian Ranches, or an office in Business Bay.
              <span className="max-sm:hidden">
                {" "}
                From careful packing to secure transport and on-time delivery,
                our experienced team handles it all, so you can move with
                complete peace of mind.
              </span>
            </p>
            <CtaBand className="mt-6">
              <a href="#prices" className="link xs:ml-2">
                See price guide
              </a>
            </CtaBand>
          </div>

          <div className="relative px-4 pt-9 max-lg:row-start-3 md:px-6 lg:col-start-4 lg:row-span-2 lg:row-start-1 lg:self-start lg:px-0 lg:py-12">
            <QuoteForm
              searchParams={searchParams}
              className="mx-auto max-w-xl lg:shadow-float"
            />
          </div>

          <div className="px-4 py-9 max-lg:row-start-4 md:px-6 lg:col-start-2 lg:row-start-2 lg:self-center lg:px-0 lg:py-12">
            <p className="font-heading text-xl leading-normal font-semibold">
              We provide professional, reliable, and affordable movers and
              packers services across Dubai, handling everything from careful
              packing to safe transportation and furniture setup. Our goal is
              simple: make your move smooth, secure, and hassle-free.
            </p>
            <p className="mt-4 max-w-prose">
              With years of experience helping families and businesses relocate
              across the city, we&apos;ve perfected the process so you can focus
              on settling into your new home or office.
            </p>
          </div>
        </section>

        <TrustBand>
          <li>11+ Years Experience (Since 2015)</li>
          <li>12,000+ Successful Moves</li>
          <li>Licensed &amp; Insured | Goods-in-Transit Cover</li>
          <li>Same-Day Service Available</li>
        </TrustBand>

        <div className="wrap py-12">
          <div className="on-dark grid gap-5 rounded-card p-5 md:p-9 lg:grid-cols-2 lg:items-center lg:gap-12">
            <p className="font-heading text-3xl leading-tight font-bold md:text-4xl">
              <strong>One written price, fixed on the day.</strong>
            </p>
            <div>
              <p className="text-lg">
                Send us two addresses and a date and we will come back the same
                day with an itemised quote. Stairs, distance and building access
                are priced in that figure, not added to it afterwards. Our team
                speaks English, Arabic, Hindi and Urdu.
              </p>
              <a href="/services/" className="btn btn-primary mt-5">
                View Our Moving Services
              </a>
            </div>
          </div>
        </div>

        <Section labelledBy="services-title" tone="soft">
          <h2 id="services-title" className="max-w-3xl">
            Professional Movers and Packers in Dubai for Every Type of
            Relocation
          </h2>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className={serviceCard}>
              <SiteImage
                src="home-movers-and-packers-dubai.webp"
                alt="Home movers and packers handling a family relocation in Dubai"
                ratio="3/2"
                sizes={sizes}
                className="rounded-none!"
              />
              <div className="grow p-4">
                <SubjectIcon
                  text="Home & Apartment Moving Services"
                  className="mb-3 size-12"
                />
                <h3>Home &amp; Apartment Moving Services</h3>
                <p className="mt-2">
                  We handle packing, loading, transportation, unloading, and
                  furniture placement so you can settle into your new home
                  faster and with less disruption.
                </p>
              </div>
              <a
                href="/home-movers-and-packers-in-dubai/"
                className="card-link"
              >
                View Home Moving
              </a>
            </div>
            <div className={serviceCard}>
              <SiteImage
                src="villa-movers-dubai.webp"
                alt="Villa movers in Dubai carrying wrapped furniture from a large home"
                ratio="3/2"
                sizes={sizes}
                className="rounded-none!"
              />
              <div className="grow p-4">
                <SubjectIcon
                  text="Villa Relocation Services"
                  className="mb-3 size-12"
                />
                <h3>Villa Relocation Services</h3>
                <p className="mt-2">
                  Our team manages large household moves with careful planning,
                  secure packing, and organised transportation for a smooth
                  villa relocation.
                </p>
              </div>
              <a href="/villa-movers-in-dubai/" className="card-link">
                View Villa Moving
              </a>
            </div>
            <div className={serviceCard}>
              <SiteImage
                src="office-movers-dubai.webp"
                alt="Office movers in Dubai relocating workstations and equipment"
                ratio="3/2"
                sizes={sizes}
                className="rounded-none!"
              />
              <div className="grow p-4">
                <SubjectIcon
                  text="Office & Commercial Moving Services"
                  className="mb-3 size-12"
                />
                <h3>Office &amp; Commercial Moving Services</h3>
                <p className="mt-2">
                  We relocate offices, retail spaces, and commercial properties
                  efficiently to help reduce downtime and keep your operations
                  moving.
                </p>
              </div>
              <a href="/office-movers-in-dubai/" className="card-link">
                View Office Moving
              </a>
            </div>
            <div className={serviceCard}>
              <SiteImage
                src="furniture-movers-dubai.webp"
                alt="Furniture movers in Dubai handling large household items"
                ratio="3/2"
                sizes={sizes}
                className="rounded-none!"
              />
              <div className="grow p-4">
                <SubjectIcon
                  text="Furniture Moving Services"
                  className="mb-3 size-12"
                />
                <h3>Furniture Moving Services</h3>
                <p className="mt-2">
                  From sofas and wardrobes to office furniture and specialty
                  items, we transport furniture safely using proper protection
                  and handling techniques.
                </p>
              </div>
              <a href="/furniture-movers-in-dubai/" className="card-link">
                View Furniture Moving
              </a>
            </div>
            <div className={serviceCard}>
              <SiteImage
                src="apartment-movers-dubai.webp"
                alt="Apartment movers in Dubai moving furniture from a high-rise building"
                ratio="3/2"
                sizes={sizes}
                className="rounded-none!"
              />
              <div className="grow p-4">
                <SubjectIcon
                  text="Local Moving Services"
                  className="mb-3 size-12"
                />
                <h3>Local Moving Services</h3>
                <p className="mt-2">
                  Whether you&apos;re moving across the street or to another
                  Dubai community, we provide reliable local moving services
                  tailored to your schedule.
                </p>
              </div>
              <a href="/apartment-movers-in-dubai/" className="card-link">
                View Apartment Moving
              </a>
            </div>
            <div className="on-dark flex flex-col justify-center rounded-card p-5">
              <h3>Same-Day Moving Services</h3>
              <p className="mt-2">
                Need to move quickly? Our same-day moving service helps
                customers handle urgent relocations without sacrificing safety
                or organisation.
              </p>
              <a href="/contacts/" className="btn btn-dark mt-5">
                Request Same-Day Move
              </a>
            </div>
            <div className={serviceCard}>
              <SiteImage
                src="packing-and-unpacking-services-dubai.webp"
                alt="Packing and unpacking services in Dubai for household belongings"
                ratio="3/2"
                sizes={sizes}
                className="rounded-none!"
              />
              <div className="grow p-4">
                <SubjectIcon
                  text="Packing & Unpacking Services"
                  className="mb-3 size-12"
                />
                <h3>Packing &amp; Unpacking Services</h3>
                <p className="mt-2">
                  Professional packing, labelling, and unpacking for homes,
                  offices, and valuable belongings.
                </p>
              </div>
              <a
                href="/packing-and-unpacking-services-in-dubai/"
                className="card-link"
              >
                View Packing Services
              </a>
            </div>
            <div className={serviceCard}>
              <SiteImage
                src="storage-services-dubai.webp"
                alt="Storage services in Dubai for household and office belongings"
                ratio="3/2"
                sizes={sizes}
                className="rounded-none!"
              />
              <div className="grow p-4">
                <SubjectIcon
                  text="Storage Solutions"
                  className="mb-3 size-12"
                />
                <h3>Storage Solutions</h3>
                <p className="mt-2">
                  Secure short- and long-term storage for furniture, household
                  items, and business belongings.
                </p>
              </div>
              <a href="/storage-solutions-in-dubai/" className="card-link">
                View Storage Solutions
              </a>
            </div>
            <div className={serviceCard}>
              <SiteImage
                src="cargo-services-dubai.webp"
                alt="Cargo services in Dubai for household and commercial shipments"
                ratio="3/2"
                sizes={sizes}
                className="rounded-none!"
              />
              <div className="grow p-4">
                <SubjectIcon text="Cargo Services" className="mb-3 size-12" />
                <h3>Cargo Services</h3>
                <p className="mt-2">
                  Safe cargo transportation for household goods, furniture,
                  business items, and commercial shipments.
                </p>
              </div>
              <a href="/cargo-services-in-dubai/" className="card-link">
                View Cargo Services
              </a>
            </div>
            <div className="on-dark grid overflow-hidden rounded-card sm:col-span-2 md:grid-cols-2 lg:col-span-3">
              <div className="flex flex-col justify-center p-5 md:p-7">
                <h3>Room Shifting &amp; Single Item Moves</h3>
                <p className="mt-2">
                  Not every move is a whole property. We also shift a single
                  room, a bed and wardrobe, a fridge, or one sofa, with the same
                  wrapping and the same crew. Single large items usually fall
                  between AED 140 and 240 depending on access and distance.
                </p>
                <a
                  href={whatsappUrl}
                  className="btn btn-primary mt-5 self-start"
                >
                  Request a Single Item Move
                </a>
              </div>
              <SiteImage
                src="single-item-furniture-move.webp"
                alt="Movers transporting a single large item of furniture"
                ratio="3/2"
                sizes={photoSizes}
                className="self-center rounded-none!"
              />
            </div>
          </div>
          <a href={whatsappUrl} className="btn btn-primary mt-6 max-xs:w-full">
            <Icon name="whatsapp" />
            Schedule Your Move Today
          </a>
        </Section>

        <Section labelledBy="solutions-title">
          <div className={split}>
            <h2 id="solutions-title">
              Complete Packing and Moving Solutions Under One Roof
            </h2>
            <div className="max-w-prose">
              <p>
                A successful move depends on more than transportation alone.
                Proper packing, safe loading, secure transportation, and
                organised unpacking all play an important role in protecting
                your belongings.
              </p>
              <p className="mt-4">
                Our complete moving solutions cover every stage of the
                relocation process, helping customers save time while reducing
                the risks commonly associated with moving.
              </p>
            </div>
          </div>

          {/* The ledger: what the written price covers and what it does not */}
          <div className="mt-9 grid items-start gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div className="overflow-hidden rounded-card border border-line">
              <p
                id="includes-title"
                className="on-dark p-5 font-heading text-xl font-bold"
              >
                What every Diamond move includes
              </p>
              <ul
                aria-labelledby="includes-title"
                className="check-list px-5 pb-2 [&>li:first-child]:border-t-0"
              >
                <li>
                  Survey and an itemised written quote that does not change on
                  moving day
                </li>
                <li>
                  All packing materials — cartons, bubble wrap, furniture
                  blankets, stretch film, edge protectors and labels
                </li>
                <li>
                  Floor runners, door and banister protection, and service lift
                  padding
                </li>
                <li>
                  Furniture dismantling before the move and reassembly after it
                </li>
                <li>
                  Loading, transport and unloading by our own trained crew
                </li>
                <li>
                  Building paperwork from our side: trade licence, truck plates,
                  crew details, lift booking
                </li>
                <li>Goods-in-transit insurance cover</li>
                <li>
                  Flattened boxes and used wrap taken away after unpacking, on
                  request
                </li>
              </ul>
            </div>
            <div className="overflow-hidden rounded-card border border-line bg-soft">
              <p
                id="excludes-title"
                className="on-dark p-5 font-heading text-xl font-bold"
              >
                What sits outside our price
              </p>
              <ul
                aria-labelledby="excludes-title"
                className="check-list dash-list px-5 pb-2 [&>li:first-child]:border-t-0"
              >
                <li>
                  Building deposits, lift fees and NOC charges, which are set by
                  your building, not by us
                </li>
                <li>SEWA or DEWA connection and disconnection fees</li>
                <li>
                  Storage, if your dates do not line up — quoted separately
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-9 grid items-stretch gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <HoursContact lead="Available" />
            <ul className="grid grid-cols-2 gap-5">
              <li className="on-dark flex flex-col justify-center rounded-card p-5">
                <strong className="font-heading text-3xl font-bold">
                  3,000+
                </strong>{" "}
                <span>Commercial Moves</span>
              </li>
              <li className="on-dark flex flex-col justify-center rounded-card p-5">
                <strong className="font-heading text-3xl font-bold">
                  9,000+
                </strong>{" "}
                <span>Residential Moves</span>
              </li>
            </ul>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <div className={photoCard}>
              <SiteImage
                src="professional-packing-service-uae.webp"
                alt="Mover wrapping household items in bubble wrap before a move"
                ratio="3/2"
                sizes={photoSizes}
                className="rounded-none!"
              />
              <div className="p-5">
                <h3>Professional Packing Services</h3>
                <p className="mt-2">
                  Packing is one of the most important parts of any move. We use
                  quality packing materials to protect furniture, electronics,
                  kitchenware, decorative items, and personal belongings.
                </p>
                <p className="mt-3">
                  Each box is packed carefully and labelled clearly to make
                  unpacking easier at the destination.
                </p>
              </div>
            </div>
            <div className={photoCard}>
              <SiteImage
                src="furniture-dismantling-and-reassembly.webp"
                alt="Movers dismantling a wardrobe for transport during a UAE relocation"
                ratio="3/2"
                sizes={photoSizes}
                className="rounded-none!"
              />
              <div className="p-5">
                <h3>Furniture Dismantling &amp; Reassembly</h3>
                <p className="mt-2">
                  Large furniture items are often safer to move when dismantled
                  properly. Our team disassembles beds, wardrobes, office
                  workstations, shelving units, and other bulky furniture before
                  transportation.
                </p>
                <p className="mt-3">
                  After delivery, we reassemble furniture and place it according
                  to your requirements.
                </p>
              </div>
            </div>
            <div className={photoCard}>
              <SiteImage
                src="loading-furniture-into-moving-truck.webp"
                alt="Movers loading wrapped furniture into a moving truck"
                ratio="3/2"
                sizes={photoSizes}
                className="rounded-none!"
              />
              <div className="p-5">
                <h3>Loading &amp; Unloading Services</h3>
                <p className="mt-2">
                  Moving heavy items requires experience and proper lifting
                  techniques. Our trained crew handles loading and unloading
                  carefully to protect both your belongings and the property
                  itself.
                </p>
                <p className="mt-3">
                  We use organised loading methods that help prevent shifting
                  during transportation.
                </p>
              </div>
            </div>
            <div className={photoCard}>
              <SiteImage
                src="diamond-movers-moving-truck-on-road-uae.webp"
                alt="Diamond Movers and Packers pickup truck on a UAE road during a house move"
                ratio="3/2"
                sizes={photoSizes}
                className="rounded-none!"
              />
              <div className="p-5">
                <h3>Safe Transportation</h3>
                <p className="mt-2">
                  Transportation is a critical stage of every move. Our moving
                  trucks are equipped to carry household goods, office
                  equipment, and furniture safely across Dubai.
                </p>
                <p className="mt-3">
                  Careful route planning and secure loading procedures help
                  ensure that belongings arrive in good condition.
                </p>
              </div>
            </div>
            <div className={photoCard}>
              <SiteImage
                src="unpacking-and-furniture-placement.webp"
                alt="Movers unpacking boxes and placing furniture in a new home"
                ratio="3/2"
                sizes={photoSizes}
                className="rounded-none!"
              />
              <div className="p-5">
                <h3>Unpacking &amp; Furniture Placement</h3>
                <p className="mt-2">
                  Many customers prefer assistance after arriving at their new
                  property. Our team can unpack boxes, position furniture, and
                  help organise major items to make settling in easier.
                </p>
                <p className="mt-3">
                  This service helps reduce the time and effort required after
                  moving day.
                </p>
              </div>
            </div>
            <div className={photoCard}>
              <SiteImage
                src="secure-storage-facility-uae.webp"
                alt="Household furniture and boxes in a secure storage facility"
                ratio="3/2"
                sizes={photoSizes}
                className="rounded-none!"
              />
              <div className="p-5">
                <h3>Temporary Storage Solutions</h3>
                <p className="mt-2">
                  Sometimes move-in and move-out dates do not align perfectly.
                  Our storage solutions provide a secure place to keep
                  furniture, household goods, and office equipment until you are
                  ready to receive them.
                </p>
                <p className="mt-3">
                  Flexible storage options are available for both short-term and
                  longer-term requirements.
                </p>
              </div>
            </div>
          </div>
          <a href={whatsappUrl} className="btn btn-primary mt-9 max-xs:w-full">
            <Icon name="whatsapp" />
            Request Packing &amp; Moving Services
          </a>
        </Section>

        <Section labelledBy="trust-title" tone="dark">
          <div className={split}>
            <h2 id="trust-title">
              Why Dubai Residents Trust Movers and Packers Dubai
            </h2>
            <div className="max-w-prose">
              <p>
                Choosing movers is about more than finding the lowest price.
                Customers want a Dubai movers and packers company that
                communicates clearly, arrives on time, and handles belongings
                with care.
              </p>
              <p className="mt-4">
                Our focus on planning, professionalism, and customer support has
                helped us become one of the best moving companies in Dubai for
                residential and commercial relocations.
              </p>
            </div>
          </div>
          <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <li className="rounded-card bg-elevated p-5">
              <span className="flex size-12 items-center justify-center rounded-btn bg-primary text-ink">
                <ArtIcon name="crew" className="size-8" />
              </span>
              <h3 className="mt-4 text-lg">Experienced &amp; Trained Moving Crew</h3>
              <p className="mt-2 text-sm text-white/80">
                Our movers are trained to handle different types of relocations,
                from small apartment moves to large villa and office projects.
                Experience helps reduce mistakes and improve efficiency
                throughout the moving process.
              </p>
            </li>
            <li className="rounded-card bg-elevated p-5">
              <span className="flex size-12 items-center justify-center rounded-btn bg-primary text-ink">
                <ArtIcon name="truck" className="size-8" />
              </span>
              <h3 className="mt-4 text-lg">Modern Fleet of Moving Trucks</h3>
              <p className="mt-2 text-sm text-white/80">
                Reliable transportation is essential for a successful move. Our
                fleet is maintained regularly and equipped to transport
                furniture, appliances, office equipment, and household items
                safely.
              </p>
            </li>
            <li className="rounded-card bg-elevated p-5">
              <span className="flex size-12 items-center justify-center rounded-btn bg-primary text-ink">
                <ArtIcon name="boxes" className="size-8" />
              </span>
              <h3 className="mt-4 text-lg">Premium Packing Materials</h3>
              <p className="mt-2 text-sm text-white/80">
                Strong packing materials provide better protection during
                transportation. We use moving blankets, protective wraps,
                durable cartons, and other packing supplies designed to reduce
                the risk of damage.
              </p>
            </li>
            <li className="rounded-card bg-elevated p-5">
              <span className="flex size-12 items-center justify-center rounded-btn bg-primary text-ink">
                <ArtIcon name="price" className="size-8" />
              </span>
              <h3 className="mt-4 text-lg">Transparent Pricing With No Hidden Charges</h3>
              <p className="mt-2 text-sm text-white/80">
                Customers deserve clear and honest pricing. We provide detailed
                moving estimates based on the size and requirements of the
                relocation so there are no unexpected surprises.
              </p>
            </li>
            <li className="rounded-card bg-elevated p-5">
              <span className="flex size-12 items-center justify-center rounded-btn bg-primary text-ink">
                <ArtIcon name="clock" className="size-8" />
              </span>
              <h3 className="mt-4 text-lg">On-Time Moving &amp; Delivery</h3>
              <p className="mt-2 text-sm text-white/80">
                Many moves depend on building schedules, lease agreements, and
                office deadlines. Our team works according to agreed timelines
                to help customers stay on schedule.
              </p>
            </li>
            <li className="rounded-card bg-elevated p-5">
              <span className="flex size-12 items-center justify-center rounded-btn bg-primary text-ink">
                <ArtIcon name="support" className="size-8" />
              </span>
              <h3 className="mt-4 text-lg">Dedicated Customer Support</h3>
              <p className="mt-2 text-sm text-white/80">
                Good communication makes moving easier. Our support team remains
                available throughout the relocation process to answer questions
                and provide updates when needed.
              </p>
            </li>
            <li className="rounded-card bg-elevated p-5">
              <span className="flex size-12 items-center justify-center rounded-btn bg-primary text-ink">
                <ArtIcon name="fragile" className="size-8" />
              </span>
              <h3 className="mt-4 text-lg">Careful Handling of Fragile Items</h3>
              <p className="mt-2 text-sm text-white/80">
                Fragile belongings require extra attention. Glassware,
                electronics, artwork, mirrors, and decorative items are packed
                and handled using methods designed to improve protection during
                transportation.
              </p>
            </li>
            <li className="rounded-card bg-elevated p-5">
              <span className="flex size-12 items-center justify-center rounded-btn bg-primary text-ink">
                <ArtIcon name="clipboard" className="size-8" />
              </span>
              <h3 className="mt-4 text-lg">Customised Relocation Plans</h3>
              <p className="mt-2 text-sm text-white/80">
                Every relocation is different. We create moving plans based on
                property size, access requirements, moving distance, special
                items, and customer preferences to ensure a more organised
                experience.
              </p>
            </li>
          </ul>
        </Section>

        <Section labelledBy="reviews-title" tone="soft">
          <div className="grid items-center gap-9 lg:grid-cols-2">
            <div className="rounded-card border border-line bg-white p-5 md:p-9">
              <Reviews>
                <p className="eyebrow">Testimonials</p>
                <h2 id="reviews-title">What Our Customers Say</h2>
                <p className="mt-6 font-semibold">Customer Reviews</p>
                <p className="mt-2 max-w-prose">
                  Many of our customers come through referrals and repeat
                  business because of our reliable service, careful handling,
                  and professional approach.
                </p>
                <p className="mt-6 font-semibold">Google Reviews</p>
                <p className="mt-2 max-w-prose">
                  Our Google reviews reflect the experiences of homeowners,
                  tenants, and businesses who have trusted us with their
                  relocation projects.
                </p>
                <p className="mt-4">
                  You can read our reviews on our{" "}
                  <a href={googleReviewsUrl} className="link">
                    Google Business Profile
                  </a>
                  .
                </p>
              </Reviews>
            </div>
            <SiteImage
              src="diamond-movers-crew-and-truck-uae.webp"
              alt="Diamond Movers and Packers crew standing with their branded moving pickup truck"
              ratio="3/2"
            />
          </div>
        </Section>

        <Section labelledBy="challenges-title">
          <div className={split}>
            <h2 id="challenges-title">
              Moving Challenges in Dubai — And How We Solve Them
            </h2>
            <p className="max-w-prose">
              Moving in Dubai comes with unique challenges that many people only
              discover on moving day. Different communities have different
              rules, access requirements, and scheduling restrictions. Our
              experience across Dubai helps us prepare for these situations
              before they become problems.
            </p>
          </div>

          <div className="mt-9 grid items-start gap-x-12 gap-y-6 lg:grid-cols-2">
            <SiteImage
              src="apartment-move-high-rise-uae.webp"
              alt="Apartment movers carrying furniture through a high-rise building"
              ratio="3/2"
            />
            <div>
              <div className={marked}>
                <h3>High-Rise Apartment Relocations</h3>
                <p className="mt-2">
                  Many apartment buildings in Dubai Marina, Downtown Dubai, and
                  Business Bay have strict moving schedules and elevator booking
                  requirements.
                </p>
                <p className="mt-3">
                  Our team coordinates these requirements in advance to help
                  prevent delays and keep the move running smoothly.
                </p>
              </div>
              <div className={marked}>
                <h3>Villa Community Moving Restrictions</h3>
                <p className="mt-2">
                  Many villa communities require advance notice for moving
                  trucks and contractor access. Security procedures can vary
                  between communities such as Arabian Ranches, Dubai Hills
                  Estate, and Emirates Hills.
                </p>
                <p className="mt-3">
                  We help coordinate access requirements to avoid last-minute
                  issues on moving day.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid items-start gap-x-12 gap-y-6 lg:grid-cols-2">
            <SiteImage
              src="movers-loading-service-elevator.webp"
              alt="Movers loading wrapped furniture into a building service elevator"
              ratio="3/2"
              className="lg:order-2"
            />
            <div>
              <div className={marked}>
                <h3>Building Access &amp; Elevator Coordination</h3>
                <p className="mt-2">
                  Service elevators, loading bays, and building management
                  approvals often play a major role in apartment relocations.
                </p>
                <p className="mt-3">
                  Our team plans these logistics beforehand so moving activities
                  can proceed efficiently and safely.
                </p>
              </div>
              <div className={marked}>
                <h3>Heavy Furniture Transportation</h3>
                <p className="mt-2">
                  Large wardrobes, dining tables, sectional sofas, and oversized
                  furniture often require special handling.
                </p>
                <p className="mt-3">
                  We use proper lifting techniques, protective materials, and
                  furniture dismantling methods to move bulky items safely.
                </p>
              </div>
              <div className={marked}>
                <h3>Last-Minute Moving Requests</h3>
                <p className="mt-2">
                  Unexpected property handovers, tenancy deadlines, and urgent
                  business relocations sometimes require quick action.
                </p>
                <p className="mt-3">
                  Our same-day and urgent moving services help customers
                  complete relocations within tight timeframes whenever
                  possible.
                </p>
              </div>
              <div className={marked}>
                <h3>Parking &amp; Loading Zone Management</h3>
                <p className="mt-2">
                  Limited parking can create challenges in busy areas throughout
                  Dubai. Finding suitable truck access is often essential for
                  efficient loading and unloading.
                </p>
                <p className="mt-3">
                  Our team assesses access conditions before moving day and
                  plans accordingly.
                </p>
              </div>
            </div>
          </div>
        </Section>

        <Section labelledBy="dubai-areas-title" tone="soft">
          <div className="grid items-start gap-9 lg:grid-cols-2">
            <div>
              <h2 id="dubai-areas-title">Areas We Serve Across Dubai</h2>
              <p className="mt-4 max-w-prose">
                Our moving services are available throughout Dubai. Whether you
                are relocating a home, apartment, villa, or office, our team can
                provide professional moving support across major residential and
                commercial communities.
              </p>
              <a href="/areas-we-serve/" className="link mt-3">
                See All Areas We Serve
              </a>
              <ul className="mt-5 grid gap-3 xs:grid-cols-2">
                <li>
                  <a
                    href="/movers-and-packers-in-abu-dhabi/"
                    className="btn btn-dark w-full"
                  >
                    Movers in Abu Dhabi
                  </a>
                </li>
                <li>
                  <a
                    href="/movers-and-packers-in-sharjah/"
                    className="btn btn-dark w-full"
                  >
                    Movers in Sharjah
                  </a>
                </li>
                <li>
                  <a
                    href="/movers-and-packers-in-ajman/"
                    className="btn btn-dark w-full"
                  >
                    Movers in Ajman
                  </a>
                </li>
                <li>
                  <a
                    href="/movers-and-packers-in-al-ain/"
                    className="btn btn-dark w-full"
                  >
                    Movers in Al Ain
                  </a>
                </li>
                <li>
                  <a
                    href="/movers-and-packers-in-ras-al-khaimah/"
                    className="btn btn-dark w-full"
                  >
                    Movers in Ras Al Khaimah
                  </a>
                </li>
                <li>
                  <a
                    href="/movers-and-packers-in-fujairah/"
                    className="btn btn-dark w-full"
                  >
                    Movers in Fujairah
                  </a>
                </li>
              </ul>
            </div>
            <SiteImage
              src="movers-in-dubai-marina.webp"
              alt="Diamond Movers and Packers handling an apartment move in Dubai Marina"
              ratio="3/2"
            />
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <div className={areaCard}>
              <div className={areaText}>
                <h3>Dubai Marina</h3>
                <p className="mt-2">
                  We assist residents moving into and out of high-rise towers,
                  serviced apartments, and waterfront properties throughout
                  Dubai Marina.
                </p>
              </div>
              <a
                href="/movers-and-packers-in-dubai-marina/"
                className="card-link"
              >
                Movers in Dubai Marina
              </a>
            </div>
            <div className={areaCard}>
              <div className={areaText}>
                <h3>Downtown Dubai</h3>
                <p className="mt-2">
                  From luxury apartments near Burj Khalifa to residential towers
                  along Sheikh Mohammed Bin Rashid Boulevard, we provide
                  complete relocation services across Downtown Dubai.
                </p>
              </div>
              <a
                href="/movers-and-packers-in-downtown-dubai/"
                className="card-link"
              >
                Movers in Downtown Dubai
              </a>
            </div>
            <div className={areaCard}>
              <div className={areaText}>
                <h3>Business Bay</h3>
                <p className="mt-2">
                  Our team regularly handles apartment relocations, office
                  moves, and commercial projects throughout Business Bay.
                </p>
              </div>
              <a
                href="/movers-and-packers-in-business-bay/"
                className="card-link"
              >
                Movers in Business Bay
              </a>
            </div>
            <div className={areaCard}>
              <div className={areaText}>
                <h3>Palm Jumeirah</h3>
                <p className="mt-2">
                  Moving within Palm Jumeirah often requires additional planning
                  due to access routes and premium residential properties. We
                  provide careful handling for high-value furniture and
                  household items.
                </p>
              </div>
              <a href="/movers-and-packers-in-jumeirah/" className="card-link">
                Movers in Jumeirah
              </a>
            </div>
            <div className={areaCard}>
              <div className={areaText}>
                <h3>Jumeirah Village Circle (JVC)</h3>
                <p className="mt-2">
                  JVC continues to be one of Dubai&apos;s fastest-growing
                  residential communities. We frequently assist families and
                  professionals moving within and around the area.
                </p>
              </div>
              <a href="/movers-and-packers-in-jvc/" className="card-link">
                Movers in JVC
              </a>
            </div>
            <div className={areaCard}>
              <div className={areaText}>
                <h3>Jumeirah Village Triangle (JVT)</h3>
                <p className="mt-2">
                  From villas to townhouses and residential buildings, we
                  provide moving services tailored to the needs of JVT
                  residents.
                </p>
              </div>
              <a href="/areas-we-serve/" className="card-link">
                See All Areas We Serve
              </a>
            </div>
            <div className={areaCard}>
              <div className={areaText}>
                <h3>Dubai Hills Estate</h3>
                <p className="mt-2">
                  Dubai Hills Estate features a mix of luxury villas,
                  apartments, and family homes. Our team manages relocations of
                  all sizes throughout the community.
                </p>
              </div>
              <a
                href="/movers-and-packers-in-dubai-hills-estate/"
                className="card-link"
              >
                Movers in Dubai Hills
              </a>
            </div>
            <div className={areaCard}>
              <div className={areaText}>
                <h3>Arabian Ranches</h3>
                <p className="mt-2">
                  Villa relocations in Arabian Ranches often involve larger
                  households and extensive furniture collections. We provide
                  organised moving solutions designed for family homes.
                </p>
              </div>
              <a
                href="/movers-and-packers-in-arabian-ranches/"
                className="card-link"
              >
                Movers in Arabian Ranches
              </a>
            </div>
            <div className={areaCard}>
              <div className={areaText}>
                <h3>Al Barsha</h3>
                <p className="mt-2">
                  Our moving services cover apartments, villas, and commercial
                  properties across Al Barsha and nearby neighbourhoods.
                </p>
              </div>
              <a href="/movers-and-packers-in-al-barsha/" className="card-link">
                Movers in Al Barsha
              </a>
            </div>
            <div className={areaCard}>
              <div className={areaText}>
                <h3>Mirdif</h3>
                <p className="mt-2">
                  We assist homeowners and tenants moving into and out of
                  villas, townhouses, and residential compounds throughout
                  Mirdif.
                </p>
              </div>
              <a href="/movers-and-packers-in-mirdif/" className="card-link">
                Movers in Mirdif
              </a>
            </div>
            <div className={areaCard}>
              <div className={areaText}>
                <h3>Dubai Silicon Oasis</h3>
                <p className="mt-2">
                  Whether you are relocating a family home or an office space,
                  our team provides dependable moving services across Dubai
                  Silicon Oasis.
                </p>
              </div>
              <a href="/areas-we-serve/" className="card-link">
                See All Areas We Serve
              </a>
            </div>
            <div className={areaCard}>
              <div className={areaText}>
                <h3>Emirates Hills</h3>
                <p className="mt-2">
                  High-value homes require additional care and planning. We
                  provide professional relocation services designed to protect
                  furniture, artwork, electronics, and personal belongings.
                </p>
              </div>
              <a href="/areas-we-serve/" className="card-link">
                See All Areas We Serve
              </a>
            </div>
          </div>
        </Section>

        <Section labelledBy="sharjah-areas-title" tone="orange">
          <div className={split}>
            <div>
              <h2 id="sharjah-areas-title">Areas We Serve Across Sharjah</h2>
              <p className="mt-4 max-w-prose">
                Our Sharjah crews work from our base in Al Naba&apos;a, covering
                apartment towers, villa communities, and new developments across
                the emirate — as well as daily moves between Sharjah and Dubai.
              </p>
            </div>
            <ul className="grid grid-cols-2 content-start gap-3 md:grid-cols-3">
              <li>
                <a
                  href="/movers-and-packers-in-al-majaz-sharjah/"
                  className="btn h-full w-full justify-start bg-white text-ink hover:bg-soft"
                >
                  Movers in Al Majaz
                </a>
              </li>
              <li>
                <a
                  href="/movers-and-packers-in-al-nahda-sharjah/"
                  className="btn h-full w-full justify-start bg-white text-ink hover:bg-soft"
                >
                  Al Nahda
                </a>
              </li>
              <li>
                <a
                  href="/movers-and-packers-in-al-khan-sharjah/"
                  className="btn h-full w-full justify-start bg-white text-ink hover:bg-soft"
                >
                  Al Khan
                </a>
              </li>
              <li>
                <a
                  href="/movers-and-packers-in-al-taawun-sharjah/"
                  className="btn h-full w-full justify-start bg-white text-ink hover:bg-soft"
                >
                  Al Taawun
                </a>
              </li>
              <li>
                <a
                  href="/movers-and-packers-in-al-qasimia-sharjah/"
                  className="btn h-full w-full justify-start bg-white text-ink hover:bg-soft"
                >
                  Al Qasimia
                </a>
              </li>
              <li>
                <a
                  href="/movers-and-packers-in-muweilah-sharjah/"
                  className="btn h-full w-full justify-start bg-white text-ink hover:bg-soft"
                >
                  Muweilah
                </a>
              </li>
              <li>
                <a
                  href="/movers-and-packers-in-university-city-sharjah/"
                  className="btn h-full w-full justify-start bg-white text-ink hover:bg-soft"
                >
                  University City
                </a>
              </li>
              <li>
                <a
                  href="/movers-and-packers-in-al-mamzar-sharjah/"
                  className="btn h-full w-full justify-start bg-white text-ink hover:bg-soft"
                >
                  Al Mamzar
                </a>
              </li>
              <li>
                <a
                  href="/movers-and-packers-in-al-suyoh-sharjah/"
                  className="btn h-full w-full justify-start bg-white text-ink hover:bg-soft"
                >
                  Al Suyoh
                </a>
              </li>
              <li>
                <a
                  href="/movers-and-packers-in-tilal-city-sharjah/"
                  className="btn h-full w-full justify-start bg-white text-ink hover:bg-soft"
                >
                  Tilal City
                </a>
              </li>
              <li>
                <a
                  href="/movers-and-packers-in-aljada-sharjah/"
                  className="btn h-full w-full justify-start bg-white text-ink hover:bg-soft"
                >
                  Aljada
                </a>
              </li>
              <li>
                <a
                  href="/movers-and-packers-in-al-rahmaniya-sharjah/"
                  className="btn h-full w-full justify-start bg-white text-ink hover:bg-soft"
                >
                  Al Rahmaniya
                </a>
              </li>
            </ul>
          </div>
        </Section>

        <Section labelledBy="process-title" tone="soft">
          <div className="grid items-end gap-9 lg:grid-cols-2">
            <SiteImage
              src="moving-survey-and-consultation.webp"
              alt="Moving consultant surveying a home and preparing a written quote"
              ratio="3/2"
            />
            <h2 id="process-title">Our Simple 5-Step Moving Process</h2>
          </div>
          <div className="mt-9">
            <FiveStepProcess>
              <Step title="Step 1: Request a Free Quote">
                Share your moving details by phone, WhatsApp, or online form.
              </Step>
              <Step title="Step 2: Schedule a Home Survey">
                We assess the move and identify any special requirements.
              </Step>
              <Step title="Step 3: Packing & Preparation">
                Our team carefully packs and prepares your belongings.
              </Step>
              <Step title="Step 4: Safe Transportation">
                Items are loaded securely and transported to the new location.
              </Step>
              <Step title="Step 5: Unloading & Setup">
                We unload, assemble furniture, and place items where needed.
              </Step>
            </FiveStepProcess>
          </div>
          <HoursContact lead="Available" className="mt-9" />
        </Section>

        <Section id="prices" labelledBy="prices-title">
          <div className={split}>
            <div>
              <p className="eyebrow">Packages</p>
              <h2 id="prices-title">Affordable Moving Prices in Dubai</h2>
            </div>
            <p className="max-w-prose">
              Moving costs can vary depending on the size and complexity of the
              relocation. The goal is not simply to find the cheapest option but
              to receive reliable service that protects your belongings and
              avoids unexpected expenses. As a planning guide, most Dubai moves
              fall between AED 650 and AED 6,500, with larger villas and offices
              above that. Your final Diamond price is confirmed in writing after
              a free survey — the ranges below are not a fixed quote.
            </p>
          </div>

          <div className="mt-9 overflow-hidden rounded-card border border-line bg-white max-sm:px-4">
            <PriceTable
              caption="Typical moving prices, crew size and time on site"
              firstColumn="Property"
            >
              <PriceRow
                name="Studio"
                price="AED 650 – 1,100"
                crew="2 movers"
                time="2 – 4 hours"
              />
              <PriceRow
                name="1 bedroom"
                price="AED 850 – 1,650"
                crew="2 – 3 movers"
                time="3 – 5 hours"
              />
              <PriceRow
                name="2 bedrooms"
                price="AED 1,400 – 2,700"
                crew="3 movers"
                time="4 – 6 hours"
              />
              <PriceRow
                name="3 bedrooms"
                price="AED 2,000 – 4,200"
                crew="3 – 4 movers"
                time="5 – 8 hours"
              />
              <PriceRow
                name="3 bedroom villa"
                price="AED 3,200 – 5,500"
                crew="4 movers"
                time="6 – 9 hours"
              />
              <PriceRow
                name="5 bedroom villa"
                price="AED 6,500 – 9,000+"
                crew="4 – 6 movers"
                time="8 – 10 hours+"
              />
              <PriceRow
                name="Small office"
                price="AED 900 – 2,300"
                crew="2 – 3 movers"
                time="3 – 6 hours"
              />
              <PriceRow
                name="Medium office"
                price="AED 2,800 – 5,000"
                crew="4 movers"
                time="6 – 9 hours"
              />
              <PriceRow
                name="Large office"
                price="AED 5,500 – 14,000+"
                crew="5 – 8 movers"
                time="1 – 2 days"
              />
              <PriceRow
                name="Single large item"
                price="AED 140 – 240"
                crew="2 movers"
                time="1 – 2 hours"
              />
            </PriceTable>
          </div>
          <p className="mt-4 max-w-prose font-semibold">
            Prices assume ground or lift access. If your building has no working
            service lift we say so in the quote and price the stair carry there,
            rather than asking for extra on the day.
          </p>

          <div className="mt-9 grid gap-5 md:grid-cols-2">
            <div className={card}>
              <h3>Studio Apartment Moving Costs</h3>
              <p className="mt-2">
                Studio moves are generally the most affordable option because
                they involve fewer items and shorter moving times. A typical
                studio move in Dubai falls between AED 650–1,100, including a
                crew, truck, and standard packing materials. Very basic
                &apos;starting from&apos; offers in the market go as low as AED
                299–499, but those are floors for minimal service, not a typical
                full move.
              </p>
            </div>
            <div className={card}>
              <h3>1 Bedroom Apartment Moving Costs</h3>
              <p className="mt-2">
                The cost of moving a one-bedroom apartment depends on furniture
                volume, packing requirements, building access, and travel
                distance. A typical 1-bedroom move falls between AED 850–1,650.
                Price moves within the range based on furniture volume, floor
                and lift access, and distance.
              </p>
            </div>
            <div className={card}>
              <h3>2-3 Bedroom Apartment Moving Costs</h3>
              <p className="mt-2">
                Larger apartments require additional labour, packing materials,
                and transportation capacity, which can affect overall pricing. A
                typical 2-bedroom move falls between AED 1,400–2,700 and a
                3-bedroom apartment between AED 2,000–4,200. Larger apartments
                cost more mainly because of volume, crew size, and time on site.
                Dismantling and reassembly of beds and wardrobes can move the
                price toward the top of the range.
              </p>
            </div>
            <div className={card}>
              <h3>Villa Moving Costs</h3>
              <p className="mt-2">
                Villa relocations typically involve more furniture, outdoor
                items, and longer loading times. The final cost depends on
                property size and relocation requirements. A typical 3-bedroom
                villa move falls between AED 3,200–5,500, with 5-bedroom villas
                from AED 6,500 up to AED 9,000+. Villa moves are priced by villa
                size and item count rather than by room count alone.
              </p>
            </div>
            <div className={card}>
              <h3>Office Relocation Costs</h3>
              <p className="mt-2">
                Office moving costs vary based on workstation numbers,
                equipment, furniture volume, moving schedules, and operational
                requirements. A typical small office move falls between AED
                900–2,300, a medium office between AED 2,800–5,000, and a large
                office between AED 5,500–14,000+. Office pricing depends on
                desks, IT equipment, and how much downtime the move must avoid.
                Multi-floor and large corporate moves are priced only after a
                survey.
              </p>
            </div>
            <div className={card}>
              <h3>Factors That Affect Moving Costs</h3>
              <p className="mt-2">
                Several factors can influence the final moving price:
              </p>
              <ul className="check-list mt-2">
                <li>Distance between locations</li>
                <li>Property size</li>
                <li>Packing requirements</li>
                <li>Floor level and elevator access</li>
                <li>Fragile or specialty items</li>
                <li>Furniture dismantling and assembly</li>
                <li>Storage requirements</li>
                <li>Urgent or same-day moving requests</li>
              </ul>
              <p className="mt-3">
                Timing also matters — weekends and month-end are usually
                pricier, mid-week and mid-month usually cheaper. Building NOC or
                lift deposits, where a building requires them, are normally
                separate and refundable.
              </p>
            </div>
          </div>
          <HoursContact lead="Available" className="mt-6" />
        </Section>

        <Section labelledBy="furniture-title" tone="soft">
          <div className={split}>
            <h2 id="furniture-title">
              Furniture Movers Dubai – Safe Handling for Valuable Items
            </h2>
            <div className="max-w-prose">
              <p>
                Furniture is often the most valuable and difficult part of any
                move. Large items require proper protection, careful lifting,
                and secure transportation to prevent scratches, dents, or damage
                during relocation.
              </p>
              <p className="mt-4">
                <em>
                  Our Dubai movers handle everything from single furniture items
                  to complete household and office furniture relocations.
                </em>
              </p>
            </div>
          </div>
          <div className={columns}>
            <div className={card}>
              <p className="inline-block rounded-btn bg-ink px-3 py-1 font-heading text-xl font-bold text-primary">
                01
              </p>
              <h3 className="mt-4">Bedroom Furniture Moving</h3>
              <p className="mt-2">
                Bedroom furniture often includes beds, wardrobes, dressers, side
                tables, and storage units. These items are carefully dismantled
                when required and packed for safe transportation.
              </p>
              <p className="mt-3">
                Our team ensures all components, fittings, and accessories
                remain organised throughout the move.
              </p>
            </div>
            <div className={card}>
              <p className="inline-block rounded-btn bg-ink px-3 py-1 font-heading text-xl font-bold text-primary">
                02
              </p>
              <h3 className="mt-4">Living Room Furniture Relocation</h3>
              <p className="mt-2">
                Sofas, coffee tables, TV units, display cabinets, and
                entertainment systems require special attention during loading
                and transportation.
              </p>
              <p className="mt-3">
                Protective wrapping helps keep furniture clean and protected
                while moving between locations.
              </p>
            </div>
            <div className={card}>
              <p className="inline-block rounded-btn bg-ink px-3 py-1 font-heading text-xl font-bold text-primary">
                03
              </p>
              <h3 className="mt-4">Office Furniture Moving</h3>
              <p className="mt-2">
                Office furniture often includes desks, workstations, filing
                cabinets, conference tables, and storage systems.
              </p>
              <p className="mt-3">
                Our team helps businesses relocate office furniture efficiently
                while minimising disruption to daily operations.
              </p>
            </div>
            <div className={card}>
              <p className="inline-block rounded-btn bg-ink px-3 py-1 font-heading text-xl font-bold text-primary">
                04
              </p>
              <h3 className="mt-4">Dining Room Furniture Moving</h3>
              <p className="mt-2">
                Dining tables, chairs, glass tops, and decorative furniture
                pieces are packed carefully before transport. Extra protection
                is used for fragile surfaces and delicate materials.
              </p>
            </div>
            <div className={card}>
              <p className="inline-block rounded-btn bg-ink px-3 py-1 font-heading text-xl font-bold text-primary">
                05
              </p>
              <h3 className="mt-4">Fragile &amp; Antique Item Handling</h3>
              <p className="mt-2">
                Certain items require additional care due to their age, value,
                or delicate construction. Antique furniture, artwork, mirrors,
                and decorative pieces are packed using specialised protection
                methods.
              </p>
            </div>
            <div className={card}>
              <p className="inline-block rounded-btn bg-ink px-3 py-1 font-heading text-xl font-bold text-primary">
                06
              </p>
              <h3 className="mt-4">
                Large Furniture Assembly &amp; Installation
              </h3>
              <p className="mt-2">
                Some furniture cannot be transported in one piece. We dismantle
                large items before moving and reassemble them after delivery to
                ensure proper installation at the new location.
              </p>
            </div>
          </div>
        </Section>

        <Section labelledBy="materials-title">
          <div className={split}>
            <div>
              <p className="eyebrow">our services</p>
              <h2 id="materials-title">
                Packing Materials &amp; Safety Standards We Follow
              </h2>
            </div>
            <p className="max-w-prose">
              Good packing materials play an important role in protecting
              belongings during relocation. We use quality supplies and proven
              packing methods to improve safety throughout the moving process.
            </p>
          </div>
          <div className={columns}>
            <div className={headCard}>
              <h3>Bubble Wrap Protection</h3>
              <p>
                Bubble wrap helps protect glass items, electronics, artwork,
                kitchenware, and fragile belongings from impacts during
                transportation.
              </p>
            </div>
            <div className={headCard}>
              <h3>Heavy-Duty Carton Boxes</h3>
              <p>
                Strong moving cartons provide reliable protection for household
                goods, office supplies, documents, and personal belongings.
              </p>
            </div>
            <div className={headCard}>
              <h3>Furniture Blankets &amp; Covers</h3>
              <p>
                Furniture blankets and protective covers help reduce scratches,
                dust, and surface damage while furniture is being moved.
              </p>
            </div>
            <div className={headCard}>
              <h3>Fragile Item Labelling</h3>
              <p>
                Proper labelling helps movers identify delicate items and handle
                them with extra care throughout loading, transportation, and
                unloading.
              </p>
            </div>
            <div className={headCard}>
              <h3>Secure Loading Techniques</h3>
              <p>
                Our team follows organised loading procedures that help prevent
                items from shifting inside the moving vehicle.
              </p>
            </div>
            <div className={headCard}>
              <h3>Damage Prevention Procedures</h3>
              <p>
                Every move follows practical safety procedures designed to
                reduce common relocation risks. Careful packing, secure loading,
                and proper lifting methods all contribute to protecting customer
                belongings.
              </p>
            </div>
          </div>
        </Section>

        <Section labelledBy="projects-title" tone="soft">
          <div className={split}>
            <div>
              <h2 id="projects-title">Our Recent Moving Projects in Dubai</h2>
              <p className="mt-4 max-w-prose">
                Over the years, we have completed residential and commercial
                relocations across Dubai. Our experience covers everything from
                studio apartments to large villas and office facilities.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <div className={card}>
                <h3>Apartment Relocations</h3>
                <p className="mt-2">
                  We regularly assist residents moving between communities such
                  as Dubai Marina, Downtown Dubai, JVC, JVT, and Dubai Silicon
                  Oasis.
                </p>
              </div>
              <div className={card}>
                <h3>Villa Relocations</h3>
                <p className="mt-2">
                  Our villa moving projects include relocations throughout
                  Arabian Ranches, Dubai Hills Estate, Emirates Hills, Palm
                  Jumeirah, and other residential communities.
                </p>
              </div>
              <div className={card}>
                <h3>Office Relocations</h3>
                <p className="mt-2">
                  Businesses across Business Bay, Downtown Dubai, and other
                  commercial districts trust our team for organised office
                  relocation services.
                </p>
              </div>
              <div className={card}>
                <h3>Furniture Installations</h3>
                <p className="mt-2">
                  Many projects involve furniture assembly, room setup, and
                  workspace installation after delivery. This helps customers
                  settle into their new property more quickly.
                </p>
              </div>
            </div>
          </div>
          <a href="/contacts/" className="btn btn-primary mt-6 max-xs:w-full">
            Get a Free Moving Quote
          </a>

          <div className="on-dark mt-12 grid items-center gap-9 rounded-card p-5 md:p-9 lg:grid-cols-2">
            <SiteImage
              src="areas-we-serve-uae-coverage.webp"
              alt="Diamond Movers and Packers serving Dubai, Sharjah and the wider UAE"
              ratio="1.91/1"
            />
            <div>
              <h4>How Can You Get a Quote in Dubai?</h4>
              <p className="mt-3">
                If you&apos;re looking for a{" "}
                <strong>free moving quote in Dubai</strong>, simply contact
                Diamond Movers and Packers and share your moving requirements
                with our support team. You can send your pickup location,
                destination, and basic details about the items you need to move.
                Our team is available to assist you with your moving and packing
                requirements and provide a quotation based on your needs.
              </p>
              <p className="mt-4 mb-2 font-semibold">
                Request a Free Moving Quote
              </p>
              <PhonePlate large />
            </div>
          </div>
        </Section>

        <Section labelledBy="tips-title">
          <div className={split}>
            <div>
              <h2 id="tips-title">Moving Tips &amp; Relocation Guides</h2>
              <p className="mt-4 max-w-prose">
                Proper planning can make a significant difference during a move.
                These practical moving tips help homeowners, tenants, and
                businesses prepare for relocation more effectively.
              </p>
            </div>
            <div>
              <div className={marked}>
                <h3>Common Mistakes People Make When Moving in Dubai</h3>
                <p className="mt-2">
                  Many people underestimate the time required for packing and
                  preparation. Waiting until the last minute often leads to
                  unnecessary stress and forgotten items.
                </p>
                <p className="mt-3">
                  Booking movers early and creating a moving plan can help avoid
                  common problems.
                </p>
              </div>
              <div className={marked}>
                <h3>Moving Checklist for a Stress-Free Relocation</h3>
                <p className="mt-2">
                  A simple moving checklist helps keep everything organised.
                  Important tasks include updating utility services, notifying
                  relevant parties, packing essential items, and confirming
                  moving schedules.
                </p>
              </div>
              <div className={marked}>
                <h3>How to Prepare Your Home Before Moving Day</h3>
                <p className="mt-2">
                  Preparing your property before movers arrive can save time.
                  Organising belongings, separating unwanted items, and
                  identifying fragile objects helps improve efficiency on moving
                  day.
                </p>
              </div>
              <div className={marked}>
                <h3>How Early Should You Book the Best Movers in Dubai?</h3>
                <p className="mt-2">
                  For most residential relocations, booking at least one to two
                  weeks in advance is recommended. During busy periods, earlier
                  booking may provide more scheduling flexibility.
                </p>
              </div>
              <div className={marked}>
                <h3>How to Protect Fragile Furniture During a Move?</h3>
                <p className="mt-2">
                  Fragile furniture should be wrapped, padded, and secured
                  properly before transportation. Removing loose parts and using
                  protective materials can significantly reduce the risk of
                  damage.
                </p>
              </div>
            </div>
          </div>
        </Section>

        <Section labelledBy="seasons-title" tone="soft">
          <div className={split}>
            <h2 id="seasons-title">
              Moving in Dubai Through Summer, Ramadan and Month-End
            </h2>
            <p className="max-w-prose">
              Timing changes a Dubai move more than most people expect. Three
              periods need planning.
            </p>
          </div>
          <div className="mt-9 grid gap-5 lg:grid-cols-3">
            <div className={headCard}>
              <h3>Moving During the Summer Months</h3>
              <p>
                Between June and September, loading in open sun is hard on both
                the crew and your belongings. We start early, usually at 7:00
                AM, so the heaviest carrying is finished before midday. Candles,
                cosmetics, electronics and anything else that warps or melts
                travels wrapped and goes into the new property first rather than
                sitting in a hot vehicle. Expect more water breaks on a summer
                move, and allow a little more time overall.
              </p>
            </div>
            <div className={headCard}>
              <h3>Moving During Ramadan</h3>
              <p>
                Moves run through Ramadan, with the schedule shifted. Mornings
                and the hours after Iftar work best, and many buildings change
                their approved moving windows for the month. We check your
                building&apos;s Ramadan hours when we book the lift. Crews fast,
                so we plan shorter continuous stretches and larger teams on big
                jobs to keep the finish time the same.
              </p>
            </div>
            <div className={headCard}>
              <h3>Avoiding the Month-End Rush</h3>
              <p>
                Most tenancies in Dubai end at month-end, so the last and first
                few days of the month are the busiest in the calendar and the
                most expensive across the market. If your dates are flexible, a
                mid-week move in the middle of the month is cheaper, easier to
                book, and far easier to get a service lift slot for. If you have
                to move at month-end, book two to three weeks ahead rather than
                one.
              </p>
            </div>
          </div>
          <div className="on-dark mt-9 grid gap-6 rounded-card p-5 md:grid-cols-3 md:p-7">
            <div className="rounded-card bg-elevated p-4">
              <h4>Best Movers and Packers Dubai</h4>
              <p className="mt-1">Quality Moving Solutions</p>
            </div>
            <div className="rounded-card bg-elevated p-4">
              <h4>24/7 Support</h4>
              <p className="mt-1">Always Here to Help</p>
            </div>
            <div className="rounded-card bg-elevated p-4">
              <h4>Well Experienced</h4>
              <p className="mt-1">11+ Years of Experience (Since 2015)</p>
            </div>
          </div>
        </Section>

        <Section labelledBy="faq-title">
          <div className={split}>
            <div>
              <h2 id="faq-title">FAQs</h2>
              <PhonePlate large className="mt-5" />
            </div>
            <FaqList>
              <Faq question="How much do movers and packers cost in Dubai?">
                <p>
                  Most homes cost between AED 650 and AED 6,500 in Dubai,
                  depending on size and service level. A studio typically starts
                  around AED 650, a 1-bedroom around AED 850, a 2-bedroom around
                  AED 1,400, and a villa from around AED 3,200. The exact price
                  for your move is confirmed in writing after a free survey.
                  Contact us for a personalised estimate.
                </p>
              </Faq>
              <Faq question="Do you provide packing materials?">
                <p>
                  Yes. We provide packing materials including cartons,
                  protective wraps, furniture covers, and other supplies
                  required for safe transportation.
                </p>
              </Faq>
              <Faq question="Can you move villas and apartments?">
                <p>
                  Yes. We provide moving services for apartments, villas,
                  townhouses, residential compounds, and other property types
                  throughout Dubai.
                </p>
              </Faq>
              <Faq question="Do you offer same-day moving services?">
                <p>
                  Yes. Same-day moving services may be available depending on
                  scheduling and project requirements.
                </p>
              </Faq>
              <Faq question="How long does a typical move take?">
                <p>
                  The duration depends on the size of the move, property access,
                  packing requirements, and travel distance. Smaller moves may
                  take only a few hours, while larger relocations may require a
                  full day.
                </p>
              </Faq>
              <Faq question="Are my belongings insured during the move?">
                <p>
                  Yes. We carry goods-in-transit cover, and the details are
                  confirmed with your written quote. Our team also follows
                  careful handling procedures designed to protect your
                  belongings throughout the relocation.
                </p>
              </Faq>
              <Faq question="Do you provide furniture dismantling and assembly?">
                <p>
                  Yes. We dismantle and reassemble beds, wardrobes, office
                  furniture, workstations, and other large items when required.
                </p>
              </Faq>
              <Faq question="Which areas of Dubai do you serve?">
                <p>
                  We provide moving services across Dubai including Dubai
                  Marina, Downtown Dubai, Business Bay, Palm Jumeirah, JVC, JVT,
                  Dubai Hills Estate, Arabian Ranches, Al Barsha, Mirdif, Dubai
                  Silicon Oasis, Emirates Hills, and surrounding communities.
                </p>
              </Faq>
              <Faq question="Does the price change on moving day?">
                <p>
                  No. The itemised figure in your written quote is the figure
                  you pay. Stairs, distance, floor level and door-side packing
                  are priced into it during the survey. The only costs outside
                  our quote are charges set by your building, such as a lift
                  deposit or an NOC fee, and we tell you those may apply before
                  you book.
                </p>
              </Faq>
              <Faq question="Which languages does your team speak?">
                <p>
                  Our crews and office team speak English, Arabic, Hindi and
                  Urdu, so you can explain what you need in whichever of those
                  you prefer.
                </p>
              </Faq>
            </FaqList>
          </div>
        </Section>

        <Section labelledBy="final-title" tone="dark">
          <div className={split}>
            <div>
              <h2 id="final-title">Get Your Free Moving Quote Today</h2>
              <p className="mt-4">
                <em>
                  Planning a move in Dubai? As trusted movers in Dubai, our team
                  is ready to help with professional packing, transportation,
                  furniture moving, office relocation, and storage solutions.
                </em>
              </p>
              <p className="mt-4">
                Whether you are moving a studio apartment, family villa, office
                space, or commercial property, we can create a relocation plan
                that fits your requirements and schedule.
              </p>
              <p className="mt-4">
                Contact us today to discuss your move and receive a free
                quotation.
              </p>
            </div>
            <div className="grid content-start gap-x-6 gap-y-6 md:grid-cols-2">
              <div className={`${darkCard} md:col-span-2`}>
                <p className="font-heading text-lg font-semibold">
                  Contact Form
                </p>
                <p className="mt-1">
                  Request a free moving estimate by submitting your details
                  through our online contact form.
                </p>
              </div>
              <div className={`${darkCard} flex flex-col items-start`}>
                <p className="font-heading text-lg font-semibold">
                  Phone Number
                </p>
                <p className="mt-1 mb-4">
                  Speak directly with our team to discuss your moving
                  requirements and receive immediate assistance.
                </p>
                <a href={telUrl} className="btn btn-outline mt-auto w-full">
                  <Icon name="phone" />
                  {site.phoneDisplay}
                </a>
              </div>
              <div className={`${darkCard} flex flex-col items-start`}>
                <p className="font-heading text-lg font-semibold">
                  WhatsApp Button
                </p>
                <p className="mt-1 mb-4">
                  Send us photos, moving details, and questions through WhatsApp
                  for a faster response.
                </p>
                <a
                  href={whatsappUrl}
                  className="btn btn-primary mt-auto w-full"
                >
                  <Icon name="whatsapp" />
                  {site.whatsappDisplay}
                </a>
              </div>
              <div className={darkCard}>
                <h3>Service Areas</h3>
                <p className="mt-2">
                  We proudly serve customers across Dubai, Sharjah, and
                  surrounding communities.
                </p>
              </div>
              <div className={darkCard}>
                <h3>Emergency Moving Requests</h3>
                <p className="mt-2">
                  Need urgent assistance? Contact our team to check availability
                  for same-day and short-notice relocations.
                </p>
              </div>
            </div>
          </div>
        </Section>
      </main>

      <JsonLd data={homeWebPage} />
      <JsonLd data={homeFaq} />
    </>
  );
}
