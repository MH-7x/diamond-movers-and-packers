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

const path = "/movers-and-packers-in-al-khan-sharjah/";

export const metadata = pageMetadata({
  title: "Movers and Packers in Al Khan Sharjah | Diamond",
  description:
    "Need movers and packers in Al Khan Sharjah? Waterfront tower and Corniche villa moves, lift bookings and NOCs handled. Fixed written quote.",
  path,
  image: {
    url: "/images/movers-in-al-khan-sharjah.webp",
    alt: "Movers relocating a waterfront apartment in Al Khan, Sharjah",
  },
});

export default function Page({
  searchParams,
}: PageProps<"/movers-and-packers-in-al-khan-sharjah">) {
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
          { label: "Al Khan", href: "/movers-and-packers-in-al-khan-sharjah/" },
        ]}
        title="Movers in Al Khan Sharjah – Waterfront Towers and Corniche Villas"
        image={{
          src: "movers-in-al-khan-sharjah.webp",
          alt: "Movers relocating a waterfront apartment in Al Khan, Sharjah",
          ratio: "3/2",
        }}
        intro={
          <>
            <p>
              Al Khan is two moving jobs in one district. The apartment towers
              sit inland and along the lagoon, the detached villas sit on the
              waterfront, and the newer Maryam Island buildings run to a
              completely different standard of building management than the
              older blocks around them. We cover all of it, and we check which
              kind of move yours is before we quote.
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
              <a href="#what-is-the-fastest-way-to-move-in-al-khan">
                What is the fastest way to move in Al Khan?
              </a>
            </li>
            <li>
              <a href="#why-is-moving-in-al-khan-different-from-elsewhere-in-sharjah">
                Why is moving in Al Khan different from elsewhere in Sharjah?
              </a>
            </li>
            <li>
              <a href="#which-parts-of-al-khan-do-we-cover">
                Which parts of Al Khan do we cover?
              </a>
            </li>
            <li>
              <a href="#what-services-do-we-provide-in-al-khan">
                What services do we provide in Al Khan?
              </a>
            </li>
            <li>
              <a href="#how-do-you-get-a-move-out-noc-and-book-a-lift-in-al-khan">
                How do you get a move-out NOC and book a lift in Al Khan?
              </a>
            </li>
            <li>
              <a href="#how-much-do-movers-cost-in-al-khan-sharjah">
                How much do movers cost in Al Khan, Sharjah?
              </a>
            </li>
            <li>
              <a href="#what-our-quote-includes">What our quote includes</a>
            </li>
            <li>
              <a href="#our-moving-process-in-al-khan">
                Our moving process in Al Khan
              </a>
            </li>
            <li>
              <a href="#common-problems-in-al-khan-and-how-to-avoid-them">
                Common problems in Al Khan and how to avoid them
              </a>
            </li>
            <li>
              <a href="#why-choose-diamond-movers-and-packers-in-al-khan">
                Why choose Diamond Movers and Packers in Al Khan
              </a>
            </li>
            <li>
              <a href="#what-al-khan-customers-say">
                What Al Khan customers say
              </a>
            </li>
            <li>
              <a href="#frequently-asked-questions-about-movers-in-al-khan">
                Frequently asked questions about movers in Al Khan
              </a>
            </li>
          </>
        }
      >
        <Chapter
          id="what-is-the-fastest-way-to-move-in-al-khan"
          title="What is the fastest way to move in Al Khan?"
        >
          <p>
            Tell us the building name first. In this district that single piece
            of information changes the plan more than the size of your flat
            does.
          </p>
          <p>
            Al Khan sits on Sharjah&apos;s western edge where the Al Khan Lagoon
            meets the Gulf, and the Corniche runs from the Sharjah Aquarium down
            to the Maritime Museum. Along that stretch you have newer managed
            developments, decades-old apartment towers, and private waterfront
            villas, often within a few hundred metres of each other. Each needs
            a different approach to permits, lifts and truck positioning.
          </p>
          <Stops>
            <Stop title="What does an Al Khan move actually involve?">
              <p>
                A one or two-bedroom apartment here takes four to six hours door
                to door if it stays within Sharjah. A Corniche villa usually
                takes most of a day, sometimes with a second truck run. The crew
                protects the route, wraps and dismantles, carries out through
                the booked lift or the front door, loads, drives and reverses
                the process at the other end.
              </p>
            </Stop>
          </Stops>
          <ContactStrip call="Tell us your Al Khan tower or villa" />
        </Chapter>

        <Chapter
          id="why-is-moving-in-al-khan-different-from-elsewhere-in-sharjah"
          title="Why is moving in Al Khan different from elsewhere in Sharjah?"
        >
          <SiteImage
            src="apartment-move-high-rise-uae.webp"
            alt="Apartment movers carrying furniture through a high-rise building"
            ratio="3/2"
          />
          <Stops>
            <Stop title="Maryam Island and the older towers are not the same job">
              <p>
                This is the distinction that matters here. Maryam Island, with
                Jawaher Residences and Aysha Residence, is recent managed stock:
                a formal permit process, defined loading bays, working service
                lifts and set time slots. A move there runs to a schedule, and
                the schedule is usually kept.
              </p>
              <p>
                The older Al Khan towers — Beach Towers, Al Marwa, Future Tower
                and the blocks along Al Khan Street — are managed building by
                building. Procedures are looser, lifts are less dependable, and
                the damage deposit is more likely to be held in cash. Neither is
                harder than the other, but they need different planning, and a
                mover who treats them the same will be late at one of them.
              </p>
            </Stop>
            <Stop title="Waterfront buildings enforce their rules">
              <p>
                Al Khan&apos;s lagoon and beach frontage is premium, and
                building management here is among the stricter in Sharjah.
                Expect a damage deposit, firm moving hours, and a real
                inspection of the lift and corridors afterwards. Padding and
                floor protection are not optional if you want the deposit back,
                so we fit them on every job here as standard.
              </p>
            </Stop>
            <Stop title="The district is both villa and apartment">
              <p>
                Most detached homes sit along the waterfront while the towers
                fill the inland parts. That means a single street can hold a
                two-bedroom flat move and a five-bedroom villa move on the same
                morning. We size the crew and the truck to the property rather
                than the postcode.
              </p>
            </Stop>
            <Stop title="Who lives here, and what that means for timing">
              <p>
                Al Khan draws long-term expat professionals in finance,
                healthcare and education, and a lot of households where one
                partner works in Sharjah and the other in Dubai. Al Ittihad Road
                gives a direct run into Dubai and the airport is around twenty
                minutes off-peak. Practically, that means most moves here are
                scheduled around two commutes rather than one, and weekend
                mornings are in heavy demand. Book early for a Friday or
                Saturday.
              </p>
            </Stop>
          </Stops>
        </Chapter>

        <Chapter
          id="which-parts-of-al-khan-do-we-cover"
          title="Which parts of Al Khan do we cover?"
        >
          <ul>
            <li>
              Maryam Island, including Jawaher Residences and Aysha Residence
            </li>
            <li>The Al Khan Lagoon tower strip and Al Khan Street</li>
            <li>Al Khan Corniche and the waterfront villas</li>
            <li>The Al Khan Beach surrounds and the approach to Al Qasba</li>
            <li>Inland blocks running towards Al Majaz and Al Qasimia</li>
          </ul>
          <p>
            Neighbouring districts we also cover:{" "}
            <a href="/movers-and-packers-in-al-majaz-sharjah/">Al Majaz</a> ·{" "}
            <a href="/movers-and-packers-in-al-taawun-sharjah/">Al Taawun</a> ·{" "}
            <a href="/movers-and-packers-in-al-qasimia-sharjah/">Al Qasimia</a>{" "}
            · <a href="/movers-and-packers-in-al-mamzar-sharjah/">Al Mamzar</a>
          </p>
        </Chapter>

        <Chapter
          id="what-services-do-we-provide-in-al-khan"
          title="What services do we provide in Al Khan?"
        >
          <SiteImage
            src="professional-packing-service-uae.webp"
            alt="Mover wrapping household items in bubble wrap before a move"
            ratio="3/2"
          />
          <Stops>
            <Stop title="Apartment moving">
              <p>
                Studios to four-bedroom flats in both the newer developments and
                the older towers. Packing, dismantling, lift coordination,
                transport, reassembly and placement.
              </p>
            </Stop>
            <Stop title="Villa and waterfront home moving">
              <p>
                Corniche and lagoon-side villas, with garden and terrace
                furniture, larger volumes and a crew sized for a full day.
              </p>
            </Stop>
            <Stop title="Packing and unpacking">
              <p>
                Full or partial. Fragile, glass and artwork packing matters more
                than average here, given the household profile.
              </p>
            </Stop>
            <Stop title="Furniture dismantling and reassembly">
              <p>
                Beds, wardrobes, dining tables and shelving apart before, back
                together after.
              </p>
            </Stop>
            <Stop title="Office and retail moving">
              <p>
                There are commercial units along the Corniche and in the
                mixed-use buildings. We move these in the evening to protect
                trading hours.
              </p>
            </Stop>
            <Stop title="Room shifting and single item moves">
              <p>
                One room, a bed and wardrobe, or one large item. Usually AED 140
                to 240 for a single item.
              </p>
            </Stop>
            <Stop title="Storage">
              <p>
                Short and long term, for when move-out and move-in dates do not
                meet.
              </p>
            </Stop>
          </Stops>
          <ContactStrip
            call="Plan your Al Khan apartment or villa move"
            whatsapp="Send your property type and size"
          />
        </Chapter>

        <Chapter
          id="how-do-you-get-a-move-out-noc-and-book-a-lift-in-al-khan"
          title="How do you get a move-out NOC and book a lift in Al Khan?"
        >
          <p>
            Most buildings want a move-out NOC before anything leaves the
            property. It confirms your SEWA and service charges are settled, and
            security will refuse to let a crew load without it. On the move-in
            side, many buildings will not issue the permit until the new tenancy
            is registered, so the two dates are linked.
          </p>
          <p>
            From our side the application needs our trade licence copy, truck
            plate numbers, crew details and the confirmed date and time. We send
            those to you or straight to building management, and we book the
            service lift slot directly. Slots are typically two to three hours
            and go early at month-end.
          </p>
          <p>
            Waterfront buildings here are more likely than average to ask for a
            refundable damage deposit, and some add a fixed moving or lift fee.
            Those are the building&apos;s charges, not ours, and they sit
            outside our quote. We tell you they may apply before you book.
          </p>
          <SiteImage
            src="movers-loading-service-elevator.webp"
            alt="Movers loading wrapped furniture into a building service elevator"
            ratio="3/2"
          />
        </Chapter>

        <Chapter
          id="how-much-do-movers-cost-in-al-khan-sharjah"
          title="How much do movers cost in Al Khan, Sharjah?"
          kind="price"
        >
          <DataTable caption="How much do movers cost in Al Khan, Sharjah?: table 1">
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
                <th scope="row">Studio</th>
                <td>AED 650 – 1,100</td>
                <td>2 movers</td>
                <td>2 – 4 hours</td>
              </tr>
              <tr>
                <th scope="row">1 bedroom</th>
                <td>AED 850 – 1,650</td>
                <td>2 – 3 movers</td>
                <td>3 – 5 hours</td>
              </tr>
              <tr>
                <th scope="row">2 bedrooms</th>
                <td>AED 1,400 – 2,700</td>
                <td>3 movers</td>
                <td>4 – 6 hours</td>
              </tr>
              <tr>
                <th scope="row">3 bedrooms</th>
                <td>AED 2,000 – 4,200</td>
                <td>3 – 4 movers</td>
                <td>5 – 8 hours</td>
              </tr>
              <tr>
                <th scope="row">3 bedroom Corniche villa</th>
                <td>AED 3,200 – 5,500</td>
                <td>4 movers</td>
                <td>6 – 9 hours</td>
              </tr>
              <tr>
                <th scope="row">5 bedroom villa</th>
                <td>AED 6,500 – 9,000+</td>
                <td>4 – 6 movers</td>
                <td>8 – 10 hours+</td>
              </tr>
              <tr>
                <th scope="row">Office or retail unit</th>
                <td>AED 900 – 5,000</td>
                <td>3 – 4 movers</td>
                <td>4 – 9 hours</td>
              </tr>
              <tr>
                <th scope="row">Al Khan to Dubai, 2 bedrooms</th>
                <td>AED 1,800 – 2,900</td>
                <td>3 movers</td>
                <td>6 – 9 hours</td>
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
            after a free survey is the figure you pay. Add roughly an hour per
            two floors if the service lift is unavailable and the job becomes a
            stair carry — we state that in the quote rather than on the day.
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
            call="Ask about your Al Khan moving cost"
            whatsapp="Share your building name for a quote"
          />
        </Chapter>

        <Chapter id="what-our-quote-includes" title="What our quote includes">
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
            building or community; SEWA connection and disconnection fees;
            storage if your dates do not line up.
          </p>
          <Stops>
            <Stop title="Affordable moving in Al Khan without the usual trade-offs">
              <p>
                Ways to spend less that actually work: pack your own boxes and
                take transport only; move mid-week and mid-month rather than at
                month-end; move a smaller load in two pickup runs instead of
                hiring a bigger truck. What we will not do is quote low by
                leaving the stairs, the air conditioners or the packing
                materials out of the number and raising it once the crew is
                inside.
              </p>
            </Stop>
          </Stops>
        </Chapter>

        <Chapter
          id="our-moving-process-in-al-khan"
          title="Our moving process in Al Khan"
        >
          <ol>
            <li>
              <strong>Free quote</strong> — send your building or villa address,
              property size, destination and date.
            </li>
            <li>
              <strong>Survey and written quote</strong> — we check the property,
              the lift, the corridor and the loading position, then put an
              itemised price in writing.
            </li>
            <li>
              <strong>Building coordination</strong> — licence, plates and crew
              details for your NOC, and the lift slot or loading bay booked with
              management.
            </li>
            <li>
              <strong>Packing and protection</strong> — materials arrive,
              runners and padding go in, furniture is dismantled and wrapped.
            </li>
            <li>
              <strong>Loading and transport</strong> — carried out through the
              booked route, loaded in planned order, driven on a route chosen
              around the traffic window.
            </li>
            <li>
              <strong>Unloading, reassembly and walk-through</strong> —
              reassembled and placed, boxes in the right rooms, checked with you
              before the crew leaves.
            </li>
          </ol>
        </Chapter>

        <Chapter
          id="common-problems-in-al-khan-and-how-to-avoid-them"
          title="Common problems in Al Khan and how to avoid them"
        >
          <Stops>
            <Stop title="The building turned out to be managed differently than expected">
              <p>
                Tell us the building name at quote stage. Maryam Island and the
                older towers need different plans.
              </p>
            </Stop>
            <Stop title="The damage deposit was not returned">
              <p>
                Waterfront buildings inspect. Padding, floor runners and door
                protection go in before anything is carried, every time.
              </p>
            </Stop>
            <Stop title="The loading bay was occupied">
              <p>
                Reserve it with security when you book the lift. On the beach
                side, avoid weekend afternoons.
              </p>
            </Stop>
            <Stop title="Villa garden furniture was not in the quote">
              <p>
                Terrace and garden items add real volume. Mention them during
                the survey.
              </p>
            </Stop>
            <Stop title="Furniture does not fit the lift">
              <p>
                Large wardrobes and long sofas sometimes will not go in. Tell us
                the items so we plan dismantling or a stair carry in advance.
              </p>
            </Stop>
          </Stops>
          <ContactStrip
            call="Check access before your Al Khan move"
            whatsapp="Send your building and parking details"
          />
        </Chapter>

        <Chapter
          id="why-choose-diamond-movers-and-packers-in-al-khan"
          title="Why choose Diamond Movers and Packers in Al Khan"
        >
          <ul>
            <li>
              <strong>We are based in Sharjah</strong>, on Al Around Street in
              Al Naba&apos;a, a short drive from Al Khan. Local crews, not a
              Dubai company treating Sharjah as an out-of-area job.
            </li>
            <li>
              <strong>
                We know which buildings run to a schedule and which do not.
              </strong>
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
          id="what-al-khan-customers-say"
          title="What Al Khan customers say"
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
          id="frequently-asked-questions-about-movers-in-al-khan"
          title="Frequently asked questions about movers in Al Khan"
          kind="faq"
        >
          <FaqList>
            <Faq question="How much does a move in Al Khan cost?">
              <p>
                A studio usually falls between AED 650 and 1,100, a 1-bedroom
                between AED 850 and 1,650, and a 2-bedroom between AED 1,400 and
                2,700. Corniche villas are priced by size and item count,
                typically AED 3,200 to 5,500 for a three-bedroom. We confirm the
                figure in writing after a free survey.
              </p>
            </Faq>
            <Faq question="Is moving in Maryam Island different from the older Al Khan towers?">
              <p>
                Yes, and it is the main thing to know about this area. Maryam
                Island is newer managed stock with a formal permit process,
                defined loading bays and reliable service lifts, so a move there
                runs to a schedule. The older towers along Al Khan Street and
                the lagoon are run building by building, with looser procedures
                and less dependable lifts. We check which you are in before
                quoting.
              </p>
            </Faq>
            <Faq question="Do you move the waterfront villas on the Corniche?">
              <p>
                Yes. Most detached homes in Al Khan sit along the waterfront
                while the apartment towers fill the inland parts, so we handle
                both on this page. Villa moves here mean garden and terrace
                furniture, larger volumes and a bigger crew, and they usually
                take most of a day.
              </p>
            </Faq>
            <Faq question="Do I need a move-out NOC in Al Khan?">
              <p>
                Most Al Khan buildings require one, issued to you by the
                landlord or building management once SEWA and service charges
                are cleared. Waterfront buildings here tend to enforce it
                strictly and several hold a refundable damage deposit for the
                duration of the move. We supply our trade licence, truck plates
                and crew details for the application.
              </p>
            </Faq>
            <Faq question="Where does the truck park in Al Khan?">
              <p>
                Maryam Island and the newer towers have marked loading bays,
                which we reserve with security when we book the lift. The older
                lagoon-side and Corniche positions are narrower and busier, and
                on the beach side the approach roads fill up at weekends. We
                check the loading position during the survey and bring a pickup
                where access is tight.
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
            <Faq question="How much notice do you need for an Al Khan move?">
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
            <Faq question="Can you move me from Al Khan to Dubai or another emirate?">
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
            <Faq question="How do I get a quote for an Al Khan move?">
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
                label: "Al Majaz",
                href: "/movers-and-packers-in-al-majaz-sharjah/",
              },
              {
                label: "Al Taawun",
                href: "/movers-and-packers-in-al-taawun-sharjah/",
              },
              {
                label: "Al Qasimia",
                href: "/movers-and-packers-in-al-qasimia-sharjah/",
              },
              {
                label: "Al Mamzar",
                href: "/movers-and-packers-in-al-mamzar-sharjah/",
              },
              {
                label: "Al Nahda",
                href: "/movers-and-packers-in-al-nahda-sharjah/",
              },
              {
                label: "All Sharjah areas",
                href: "/movers-and-packers-in-sharjah/",
              },
            ]}
          />
          <ContactStrip
            call="Book your Al Khan move"
            whatsapp="Request your written Al Khan quote"
          />
        </Chapter>
      </AreaPage>
      <JsonLd data={schema} />
    </>
  );
}
