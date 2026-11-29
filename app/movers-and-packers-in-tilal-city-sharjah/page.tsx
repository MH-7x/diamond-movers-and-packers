import {
  Actions,
  AreaPage,
  Chapter,
  ContactStrip,
  Stop,
  Stops,
} from "@/components/Area";
import { DataTable } from "@/components/DataTable";
import { Faq, FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { NearbyAreas } from "@/components/NearbyAreas";
import { SiteImage } from "@/components/SiteImage";
import { TrustLine } from "@/components/TrustLine";
import { googleReviewsUrl, telUrl, whatsappUrl } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata";
import { schema } from "./schema";

const path = "/movers-and-packers-in-tilal-city-sharjah/";

export const metadata = pageMetadata({
  title: "Movers and Packers in Tilal City Sharjah | Diamond",
  description:
    "Need movers and packers in Tilal City Sharjah? New villa handovers, community NOCs and construction-zone access handled. Fixed written quote.",
  path,
  image: {
    url: "/images/movers-in-tilal-city-sharjah.webp",
    alt: "Movers delivering furniture to a new villa in Tilal City, Sharjah",
  },
});

export default function Page({
  searchParams,
}: PageProps<"/movers-and-packers-in-tilal-city-sharjah">) {
  return (
    <>
      <AreaPage
        path={path}
        searchParams={searchParams}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Areas We Serve", href: "/areas-we-serve/" },
          {
            label: "Movers and Packers in Sharjah",
            href: "/movers-and-packers-in-sharjah/",
          },
          {
            label: "Tilal City",
            href: "/movers-and-packers-in-tilal-city-sharjah/",
          },
        ]}
        title="Movers in Tilal City Sharjah – New Villa Handovers in a Live Build Zone"
        image={{
          src: "movers-in-tilal-city-sharjah.webp",
          alt: "Movers delivering furniture to a new villa in Tilal City, Sharjah",
          ratio: "3/2",
        }}
        intro={
          <>
            <p>
              Tilal City is Sharjah&apos;s first large-scale freehold plotted
              community, and a lot of it is still being built. That makes moving
              here a different job from moving into an established villa
              district: the villa is usually brand new, the furniture is often
              arriving flat-packed the same week, and the route to your plot may
              have changed since the last time anyone drove it.
            </p>
            <p>
              We confirm the live access with community management the day
              before, protect the new finishes before we carry anything in, and
              bring a crew sized for a large home.
            </p>
            <Actions>
              <a href={whatsappUrl} className="btn btn-primary">
                Get a Free Quote
              </a>
              <a href={telUrl} className="btn btn-dark">
                Call Now
              </a>
            </Actions>
            <TrustLine className="mt-4" />
          </>
        }
        contents={
          <>
            <li>
              <a href="#what-is-the-fastest-way-to-move-in-tilal-city">
                What is the fastest way to move in Tilal City?
              </a>
            </li>
            <li>
              <a href="#why-is-moving-in-tilal-city-different-from-elsewhere-in-sharjah">
                Why is moving in Tilal City different from elsewhere in Sharjah?
              </a>
            </li>
            <li>
              <a href="#which-zones-of-tilal-city-do-we-cover">
                Which zones of Tilal City do we cover?
              </a>
            </li>
            <li>
              <a href="#what-services-do-we-provide-in-tilal-city">
                What services do we provide in Tilal City?
              </a>
            </li>
            <li>
              <a href="#permits-and-access-in-tilal-city">
                Permits and access in Tilal City
              </a>
            </li>
            <li>
              <a href="#how-much-do-movers-cost-in-tilal-city-sharjah">
                How much do movers cost in Tilal City, Sharjah?
              </a>
            </li>
            <li>
              <a href="#what-our-quote-includes">What our quote includes</a>
            </li>
            <li>
              <a href="#our-moving-process-in-tilal-city">
                Our moving process in Tilal City
              </a>
            </li>
            <li>
              <a href="#common-problems-in-tilal-city-and-how-to-avoid-them">
                Common problems in Tilal City and how to avoid them
              </a>
            </li>
            <li>
              <a href="#why-choose-diamond-movers-and-packers-in-tilal-city">
                Why choose Diamond Movers and Packers in Tilal City
              </a>
            </li>
            <li>
              <a href="#what-tilal-city-customers-say">
                What Tilal City customers say
              </a>
            </li>
            <li>
              <a href="#frequently-asked-questions-about-movers-in-tilal-city">
                Frequently asked questions about movers in Tilal City
              </a>
            </li>
          </>
        }
      >
        <Chapter
          id="what-is-the-fastest-way-to-move-in-tilal-city"
          title="What is the fastest way to move in Tilal City?"
        >
          <p>
            Start the community permit early, tell us which zone you are in, and
            let us confirm the route the day before. Access, not volume, is what
            delays moves here.
          </p>
          <Stops>
            <Stop title="What does a Tilal City move actually involve?">
              <p>
                A three or four-bedroom villa takes six to ten hours with four
                or five movers. The larger homes run into a second day. On top
                of the normal villa work — multi-floor carries, garden
                furniture, dismantling and reassembly — there are two extra
                tasks that are close to universal here: protecting brand-new
                finishes, and assembling new flat-packed furniture alongside
                your own.
              </p>
            </Stop>
          </Stops>
          <ContactStrip call="Tell us your Tilal City zone" />
        </Chapter>

        <Chapter
          id="why-is-moving-in-tilal-city-different-from-elsewhere-in-sharjah"
          title="Why is moving in Tilal City different from elsewhere in Sharjah?"
        >
          <Stops>
            <Stop title="Most moves are first occupancy">
              <p>
                Tilal City was planned as a freehold plotted community: around
                1,447 plots across villa and townhouse land, residential
                building plots and mixed-use parcels, on roughly 25 million
                square feet, with close to half the area given to communal
                facilities. It was the first community in Sharjah to offer
                freehold to all nationalities, and the first to offer 100-year
                leaseholds to non-Arab residents.
              </p>
              <p>
                Practically, that means people here have usually bought a plot
                and built, or bought new. So the typical move is not
                flat-to-flat. It is a household arriving in a villa nobody has
                lived in, with some furniture coming from the old home and some
                arriving boxed from a showroom.
              </p>
              <p>
                New finishes mark easily and are very visible in an empty house.
                Floor runners, door-frame padding and banister protection go in
                before the first item crosses the threshold, every time.
              </p>
            </Stop>
            <Stop title="The community is still being built around you">
              <p>
                Construction is ongoing across several zones. Road layouts
                shift, some streets are not yet surfaced, signage is incomplete
                and contractor traffic uses the same access roads.
              </p>
              <p>
                A route that worked a month ago may be closed today. We check
                the live route with community management the day before the move
                rather than trusting a map, and we build a margin into the
                arrival time. This is the single most common cause of a late
                start in Tilal City, and it is avoidable.
              </p>
            </Stop>
            <Stop title="The villas are large, and sized by plot not bedrooms">
              <p>
                Plots run from 8,000 up to 28,000 square feet. Homes go up to
                seven bedrooms and over 8,000 square feet, some with indoor
                pools. Buildings are typically ground plus one.
              </p>
              <p>
                Bedroom count is a poor guide to the work here. A five-bedroom
                villa on a 20,000 square foot plot with a large garden, a store
                room and a staff room holds far more than a five-bedroom
                townhouse elsewhere. We survey and quote on item count and
                access, not on the bedroom number.
              </p>
            </Stop>
            <Stop title="Community approval replaces building management">
              <p>
                There is no service lift and no building NOC. What there is, in
                most cases, is community management requiring a move-in or
                move-out permit and gate access, and often requiring the new
                tenancy or title to be registered first.
              </p>
              <p>
                That is lighter paperwork than a tower but a longer lead time,
                because community offices work to their own schedule. Start it a
                week to ten days out.
              </p>
            </Stop>
            <Stop title="Services are close, which helps on a long day">
              <p>
                University Hospital Sharjah, Royal Hospital Sharjah, Thumbay
                Hospital and Aster Clinic are all within roughly ten to fifteen
                minutes, and Emirates Road runs alongside the community for the
                drive in. On a one or two-day villa move with a large crew, that
                proximity is more useful than it sounds.
              </p>
            </Stop>
          </Stops>
        </Chapter>

        <Chapter
          id="which-zones-of-tilal-city-do-we-cover"
          title="Which zones of Tilal City do we cover?"
        >
          <Stops>
            <Stop title="Shams">
              <p>
                One of the earlier zones, with a mix of completed homes and
                plots still in progress.
              </p>
            </Stop>
            <Stop title="Naseem Residence and Naseem Villas">
              <p>
                Residential plots developed for detached and semi-detached
                villas, with the usual community parks, mosque and centre
                provision. A high share of first-occupancy moves.
              </p>
            </Stop>
            <Stop title="Almass Villas">
              <p>
                Villas and townhouses, including some of the largest homes in
                the community. Survey-only pricing for the bigger plots.
              </p>
            </Stop>
            <Stop title="Masaar and Morooj">
              <p>
                The greener, forested development areas alongside Tilal City,
                with villas running to five and six bedrooms and private pools
                in parts. Access here is generally better established.
              </p>
              <p>
                Also covered: the Al Juwaiza surrounds and the Emirates Road
                approach.
              </p>
              <p>
                Neighbouring districts we also cover:{" "}
                <a href="/movers-and-packers-in-al-suyoh-sharjah/">Al Suyoh</a>{" "}
                ·{" "}
                <a href="/movers-and-packers-in-al-rahmaniya-sharjah/">
                  Al Rahmaniya
                </a>{" "}
                ·{" "}
                <a href="/movers-and-packers-in-muweilah-sharjah/">Muweilah</a>{" "}
                · <a href="/movers-and-packers-in-aljada-sharjah/">Aljada</a>
              </p>
            </Stop>
          </Stops>
        </Chapter>

        <Chapter
          id="what-services-do-we-provide-in-tilal-city"
          title="What services do we provide in Tilal City?"
        >
          <SiteImage
            src="villa-relocation-uae.webp"
            alt="Movers relocating furniture from a large family villa"
            ratio="3/2"
          />
          <Stops>
            <Stop title="Villa moving">
              <p>
                Three to seven-bedroom homes. Four to eight movers, multi-floor
                carries, garden and terrace furniture, store and staff rooms,
                one to two day scheduling.
              </p>
            </Stop>
            <Stop title="First occupancy move-ins">
              <p>
                The core of our work here. New-finish protection, coordination
                with furniture deliveries, and assembly of flat-packed items
                alongside reassembly of your own furniture.
              </p>
            </Stop>
            <Stop title="Furniture assembly and reassembly">
              <p>
                Beds, wardrobes, dining tables and shelving, whether they came
                off our truck or out of a showroom box. Fittings bagged per
                item.
              </p>
            </Stop>
            <Stop title="Packing and unpacking">
              <p>
                Full or partial. On a villa this size we label by room and by
                floor, and unpack in the order you want the house usable.
              </p>
            </Stop>
            <Stop title="Garden and outdoor furniture handling">
              <p>
                Patio sets, loungers, barbecues, planters and play equipment.
                Wrapped separately, loaded last, placed outside first at the
                other end.
              </p>
            </Stop>
            <Stop title="Storage">
              <p>
                Short and long term. Genuinely useful here, because handover
                dates in a community still under construction slip more often
                than they do elsewhere.
              </p>
            </Stop>
          </Stops>
          <ContactStrip
            call="Arrange your new villa move-in"
            whatsapp="Send your handover and delivery dates"
          />
        </Chapter>

        <Chapter
          id="permits-and-access-in-tilal-city"
          title="Permits and access in Tilal City"
        >
          <p>
            <strong>Community permit:</strong> most zones require a move-in or
            move-out NOC from community management, plus gate access and an
            approved route. Several planned Sharjah communities require this
            even for villas.
          </p>
          <p>
            <strong>Registration first:</strong> many communities will not issue
            the move-in permit until the new tenancy or title is registered,
            which chains the two dates together.
          </p>
          <p>
            <strong>Live route confirmation:</strong> our own step, and the one
            that matters most here. We contact community management the day
            before to confirm which roads are open to your plot.
          </p>
          <p>
            <strong>SEWA:</strong> arrange disconnection and connection in
            advance.
          </p>
          <p>
            Our side of any application is the trade licence copy, truck plate
            numbers, crew details and the confirmed date and time. The permit is
            issued in your name, so you or your agent applies.
          </p>
          <SiteImage
            src="room-protection-floor-and-door-covers.webp"
            alt="Floor runners and door protectors fitted before a move begins"
            ratio="3/2"
          />
        </Chapter>

        <Chapter
          id="how-much-do-movers-cost-in-tilal-city-sharjah"
          title="How much do movers cost in Tilal City, Sharjah?"
          kind="price"
        >
          <DataTable caption="How much do movers cost in Tilal City, Sharjah?: table 1">
            <thead>
              <tr>
                <th scope="col">Property</th>
                <th scope="col">Typical range</th>
                <th scope="col">Crew</th>
                <th scope="col">Time on site</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">3 bedroom villa or townhouse</th>
                <td>AED 3,200 – 5,500</td>
                <td>4 movers</td>
                <td>6 – 9 hours</td>
              </tr>
              <tr>
                <th scope="row">4 bedroom villa</th>
                <td>AED 4,500 – 7,000</td>
                <td>4 – 5 movers</td>
                <td>7 – 10 hours</td>
              </tr>
              <tr>
                <th scope="row">5 bedroom villa</th>
                <td>AED 6,500 – 9,000+</td>
                <td>4 – 6 movers</td>
                <td>8 – 10 hours+</td>
              </tr>
              <tr>
                <th scope="row">6 to 7 bedroom villa</th>
                <td>Survey only</td>
                <td>6 – 8 movers</td>
                <td>1 – 2 days</td>
              </tr>
              <tr>
                <th scope="row">First occupancy, furniture assembly only</th>
                <td>AED 600 – 2,000</td>
                <td>2 – 3 movers</td>
                <td>3 – 6 hours</td>
              </tr>
              <tr>
                <th scope="row">Garden and outdoor furniture only</th>
                <td>AED 400 – 1,200</td>
                <td>2 – 3 movers</td>
                <td>2 – 4 hours</td>
              </tr>
              <tr>
                <th scope="row">Single large item</th>
                <td>AED 140 – 240</td>
                <td>2 movers</td>
                <td>1 – 2 hours</td>
              </tr>
            </tbody>
          </DataTable>
          <p>
            Planning ranges, not a fixed quote. The figure we put in writing
            after a free survey is the figure you pay. Villas above five
            bedrooms are survey-only, because plot size and item count drive the
            day here far more than bedroom count does.
          </p>
          <Stops>
            <Stop title="Which packages we offer">
              <DataTable caption="Which packages we offer: table 2">
                <thead>
                  <tr>
                    <th scope="col">Package</th>
                    <th scope="col">What you get</th>
                    <th scope="col">Best for</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Transport only</th>
                    <td>
                      Truck, crew, blanket wrapping, loading, transport,
                      unloading
                    </td>
                    <td>You have packed your own boxes</td>
                  </tr>
                  <tr>
                    <th scope="row">Packing and moving</th>
                    <td>
                      Transport only, plus all packing materials, fragile
                      packing, dismantling and reassembly
                    </td>
                    <td>Most moves in this area</td>
                  </tr>
                  <tr>
                    <th scope="row">Full service</th>
                    <td>
                      Packing and moving, plus unpacking, room setup, AC
                      uninstall and reinstall, packing waste taken away
                    </td>
                    <td>Short notice, or you are at work during the move</td>
                  </tr>
                </tbody>
              </DataTable>
            </Stop>
          </Stops>
          <ContactStrip
            call="Ask about your Tilal City moving price"
            whatsapp="Share your villa size and zone"
          />
        </Chapter>

        <Chapter id="what-our-quote-includes" title="What our quote includes">
          <SiteImage
            src="furniture-dismantling-and-reassembly.webp"
            alt="Movers dismantling a wardrobe for transport during a UAE relocation"
            ratio="3/2"
          />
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
              Our side of the community permit paperwork, plus gate access and
              route approval
            </li>
            <li>Goods-in-transit insurance cover</li>
            <li>
              Flattened boxes and used wrap taken away after unpacking, on
              request
            </li>
          </ul>
          <p>
            Outside the price: deposits, lift fees and NOC charges set by your
            building or community; SEWA connection and disconnection fees;
            storage if your dates do not line up.
          </p>
          <Stops>
            <Stop title="Affordable villa moving in Tilal City without the usual trade-offs">
              <p>
                Pack your own boxes and take transport only — on a home this
                size the box count is high and the saving is real. Coordinate
                your showroom deliveries for the same day as the move so one
                crew handles both rather than paying twice for assembly. Move
                mid-week. Clear the store room before the day.
              </p>
              <p>
                What we will not do is quote a seven-bedroom villa from a phone
                call, send a flat-sized crew, or leave the garden and the
                assembly out of the number and add them later.
              </p>
            </Stop>
          </Stops>
        </Chapter>

        <Chapter
          id="our-moving-process-in-tilal-city"
          title="Our moving process in Tilal City"
        >
          <ol>
            <li>
              <strong>Free quote</strong> — tell us the zone, the villa size,
              the number of floors and roughly how much is outdoors or arriving
              new.
            </li>
            <li>
              <strong>Survey and written quote</strong> — we walk the house, the
              staircase, the garden and the store room, and check the plot
              access, then put an itemised price in writing with crew size and
              hours stated.
            </li>
            <li>
              <strong>Permits and route</strong> — community permit and gate
              access arranged; live route confirmed with management the day
              before.
            </li>
            <li>
              <strong>Protection and packing</strong> — floor, skirting,
              door-frame and banister protection fitted, materials delivered,
              furniture dismantled and wrapped.
            </li>
            <li>
              <strong>Loading and transport</strong> — loaded in planned order,
              outdoor items last, second run or second day scheduled where the
              volume needs it.
            </li>
            <li>
              <strong>Assembly, placement and walk-through</strong> — your
              furniture reassembled, new flat-pack assembled, garden items
              placed outside, boxes delivered by room and floor, then checked
              with you.
            </li>
          </ol>
        </Chapter>

        <Chapter
          id="common-problems-in-tilal-city-and-how-to-avoid-them"
          title="Common problems in Tilal City and how to avoid them"
        >
          <Stops>
            <Stop title="The access road to the plot was closed">
              <p>
                The most common delay here. We confirm the live route with
                community management the day before.
              </p>
            </Stop>
            <Stop title="New flooring was marked on the first day of occupancy">
              <p>
                Protection goes down before anything comes through.
                Non-negotiable on a new villa.
              </p>
            </Stop>
            <Stop title="Furniture deliveries and the move landed on different days">
              <p>
                Two crews, two charges. Coordinate them into one day and tell
                us.
              </p>
            </Stop>
            <Stop title="The community permit was not issued in time">
              <p>
                Community offices work to their own timetable, and many need the
                tenancy registered first. Start a week to ten days out.
              </p>
            </Stop>
            <Stop title="A large villa was quoted from a bedroom count">
              <p>Plots here go to 28,000 square feet. Let us survey.</p>
            </Stop>
          </Stops>
          <ContactStrip
            call="Confirm the access route before the day"
            whatsapp="Send your location pin and gate details"
          />
        </Chapter>

        <Chapter
          id="why-choose-diamond-movers-and-packers-in-tilal-city"
          title="Why choose Diamond Movers and Packers in Tilal City"
        >
          <ul>
            <li>
              <strong>We confirm the live route the day before.</strong> In a
              community still under construction, that is the difference between
              starting on time and not starting at all.
            </li>
            <li>
              <strong>
                We protect new finishes before we carry anything in.
              </strong>
            </li>
            <li>
              <strong>We assemble new furniture as well as moving yours</strong>
              , so one crew covers both.
            </li>
            <li>
              <strong>We are based in Sharjah</strong>, on Al Around Street in
              Al Naba&apos;a.
            </li>
            <li>
              <strong>One written price, fixed on the day.</strong> Including
              the stair carry if a lift is down.
            </li>
            <li>
              <strong>We deal with building and community management.</strong>{" "}
              Licence, plates, crew details, lift slot.
            </li>
            <li>
              <strong>11 years in business, 12,000+ moves completed.</strong>{" "}
              Since 2015.
            </li>
            <li>
              <strong>Licensed and insured.</strong> Goods-in-transit cover
              included, not left to you to arrange.
            </li>
            <li>
              <strong>English, Arabic, Hindi and Urdu</strong> spoken by the
              crew and the office.
            </li>
            <li>
              <strong>Open 7:00 AM to 11:00 PM daily</strong>, enquiries
              answered 24/7.
            </li>
          </ul>
        </Chapter>

        <Chapter
          id="what-tilal-city-customers-say"
          title="What Tilal City customers say"
        >
          <p>
            Our reviews are on our{" "}
            <a href={googleReviewsUrl}>Google Business Profile</a>.
          </p>
          <SiteImage
            src="diamond-movers-crew-and-truck-uae.webp"
            alt="Diamond Movers and Packers crew standing with their branded moving pickup truck"
            ratio="3/2"
          />
        </Chapter>

        <Chapter
          id="frequently-asked-questions-about-movers-in-tilal-city"
          title="Frequently asked questions about movers in Tilal City"
          kind="faq"
        >
          <FaqList>
            <Faq question="How much does a villa move in Tilal City cost?">
              <p>
                A three-bedroom villa usually falls between AED 3,200 and 5,500,
                a four-bedroom between AED 4,500 and 7,000, and a five-bedroom
                from AED 6,500 upwards. Tilal City villas run large — some are
                seven bedrooms and over 8,000 square feet — so anything above
                five bedrooms is priced only after a survey.
              </p>
            </Faq>
            <Faq question="Do I need a permit to move into Tilal City?">
              <p>
                In most cases yes, from community management rather than a
                building. Planned Sharjah communities commonly require an NOC or
                move-in permit even for villas, and many will not issue it until
                the new tenancy or title is registered. We supply our trade
                licence, truck plates and crew details for the application and
                confirm gate access before the day.
              </p>
            </Faq>
            <Faq question="Parts of Tilal City are still under construction. Does that affect the move?">
              <p>
                Yes, and it is the main thing to plan for here. Road layouts
                change, some streets are unsurfaced, signage is incomplete and
                construction traffic competes for the same access. We confirm
                the live route to your plot with community management the day
                before rather than relying on a map, because a route that worked
                last month may be closed now.
              </p>
            </Faq>
            <Faq question="Do you handle first occupancy moves into a brand-new villa?">
              <p>
                Yes, and most of our Tilal City work is exactly that. People
                here have often built or bought the villa new, so the move
                combines your existing furniture with flat-packed deliveries
                arriving the same week. We protect new flooring, skirting and
                door frames before anything comes through, and we assemble new
                furniture as well as reassembling yours.
              </p>
            </Faq>
            <Faq question="Which zones of Tilal City do you cover?">
              <p>
                All of them — Shams, the Naseem Residence and Naseem Villas
                zones, Almass Villas, and the Masaar and Morooj areas. The zones
                are at different stages of completion, so tell us which one you
                are in and we will plan the access accordingly.
              </p>
            </Faq>
            <Faq question="Can you move large or custom-built villas?">
              <p>
                Yes. Plots here run from 8,000 up to 28,000 square feet and some
                homes have seven bedrooms and indoor pools. Those are one to two
                day jobs with six to eight movers and more than one truck run.
                We survey before quoting rather than working from bedroom count
                alone.
              </p>
            </Faq>
            <Faq question="Does the price change on moving day?">
              <p>
                No. The itemised figure in your written quote is what you pay,
                including a stair carry if the service lift turns out to be
                unavailable. The only charges outside our quote are the ones
                your building or community sets, such as a lift deposit or an
                NOC fee, and we flag those before you book.
              </p>
            </Faq>
            <Faq question="Do you provide packing materials?">
              <p>
                Yes. Cartons, bubble wrap, furniture blankets, stretch film,
                edge protectors and labels are included when packing is part of
                your quote. We can also drop materials to you in advance if you
                want to pack some items yourself.
              </p>
            </Faq>
            <Faq question="Will you dismantle and reassemble my furniture?">
              <p>
                Yes. Beds, wardrobes, dining tables, shelving and office desks
                are dismantled before the move and reassembled at the new
                property. Fittings are bagged and labelled per item so nothing
                goes missing.
              </p>
            </Faq>
            <Faq question="Can you move my split or window air conditioner?">
              <p>
                Yes. Tenant-owned split and window units are common in Sharjah,
                so uninstall and reinstall is quoted as part of the job rather
                than added later. Tell us how many units you have and what type
                when you request your quote.
              </p>
            </Faq>
            <Faq question="How much notice do you need for a Tilal City move?">
              <p>
                Seven to ten days in a normal week, and two to three weeks at
                month-end when leases turn over. We do take same-day and
                next-day jobs when a crew and, where one is needed, a lift slot
                are both free.
              </p>
            </Faq>
            <Faq question="Is my move insured?">
              <p>
                Yes. We carry goods-in-transit cover and the details are
                confirmed with your written quote. You do not need to arrange
                your own third-party cover.
              </p>
            </Faq>
            <Faq question="Can you move me from Tilal City to Dubai or another emirate?">
              <p>
                Yes. We run the Sharjah to Dubai route daily, and we also move
                to Ajman, Abu Dhabi, Al Ain, Ras Al Khaimah and Fujairah. Both
                ends need their own paperwork, and we handle our side at each.
              </p>
            </Faq>
            <Faq question="Do you offer storage?">
              <p>
                Yes. Short and long term storage is available when your move-out
                and move-in dates do not line up. Items are inventoried, wrapped
                and stored covered, and we deliver them to your new address when
                you are ready.
              </p>
            </Faq>
            <Faq question="How do I get a quote for a Tilal City move?">
              <p>
                Call or WhatsApp 055 8472004, or use the form on this page. Send
                us your building or villa address, the property size, where you
                are moving to and your preferred date. Photos of large furniture
                help us quote accurately first time.
              </p>
            </Faq>
          </FaqList>
          <NearbyAreas
            heading="Nearby Areas We Serve"
            links={[
              {
                label: "Al Suyoh",
                href: "/movers-and-packers-in-al-suyoh-sharjah/",
              },
              {
                label: "Al Rahmaniya",
                href: "/movers-and-packers-in-al-rahmaniya-sharjah/",
              },
              {
                label: "Muweilah",
                href: "/movers-and-packers-in-muweilah-sharjah/",
              },
              {
                label: "Aljada",
                href: "/movers-and-packers-in-aljada-sharjah/",
              },
              {
                label: "University City",
                href: "/movers-and-packers-in-university-city-sharjah/",
              },
              {
                label: "All Sharjah areas",
                href: "/movers-and-packers-in-sharjah/",
              },
            ]}
          />
          <ContactStrip
            call="Book your Tilal City move"
            whatsapp="Request your written Tilal City quote"
          />
        </Chapter>
      </AreaPage>
      <JsonLd data={schema} />
    </>
  );
}
