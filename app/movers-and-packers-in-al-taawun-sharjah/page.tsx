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

const path = "/movers-and-packers-in-al-taawun-sharjah/";

export const metadata = pageMetadata({
  title: "Movers and Packers in Al Taawun Sharjah | Diamond",
  description:
    "Need movers and packers in Al Taawun Sharjah? Tower moves with podium parking, lift bookings and NOCs handled. Fixed written quote, 055 8472004.",
  path,
  image: {
    url: "/images/movers-in-al-taawun-sharjah.webp",
    alt: "Movers loading furniture in a tower podium car park in Al Taawun",
  },
});

export default function Page({
  searchParams,
}: PageProps<"/movers-and-packers-in-al-taawun-sharjah">) {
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
            label: "Al Taawun",
            href: "/movers-and-packers-in-al-taawun-sharjah/",
          },
        ]}
        title="Movers in Al Taawun Sharjah – Tower Moves Loaded From the Podium"
        image={{
          src: "movers-in-al-taawun-sharjah.webp",
          alt: "Movers loading furniture in a tower podium car park in Al Taawun",
          ratio: "3/2",
        }}
        intro={
          <>
            <p>
              Al Taawun has something most of Sharjah does not: basement and
              podium parking in most of its towers. That means we can usually
              load your furniture from the lift lobby instead of the kerbside,
              which is the difference between a smooth move and two hours
              fighting Al Taawun Street for a loading position.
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
              <a href="#what-is-the-fastest-way-to-move-in-al-taawun">
                What is the fastest way to move in Al Taawun?
              </a>
            </li>
            <li>
              <a href="#why-is-moving-in-al-taawun-different-from-elsewhere-in-sharjah">
                Why is moving in Al Taawun different from elsewhere in Sharjah?
              </a>
            </li>
            <li>
              <a href="#which-parts-of-al-taawun-do-we-cover">
                Which parts of Al Taawun do we cover?
              </a>
            </li>
            <li>
              <a href="#what-services-do-we-provide-in-al-taawun">
                What services do we provide in Al Taawun?
              </a>
            </li>
            <li>
              <a href="#how-do-you-get-a-move-out-noc-and-book-a-lift-in-al-taawun">
                How do you get a move-out NOC and book a lift in Al Taawun?
              </a>
            </li>
            <li>
              <a href="#how-much-do-movers-cost-in-al-taawun-sharjah">
                How much do movers cost in Al Taawun, Sharjah?
              </a>
            </li>
            <li>
              <a href="#what-our-quote-includes">What our quote includes</a>
            </li>
            <li>
              <a href="#our-moving-process-in-al-taawun">
                Our moving process in Al Taawun
              </a>
            </li>
            <li>
              <a href="#common-problems-in-al-taawun-and-how-to-avoid-them">
                Common problems in Al Taawun and how to avoid them
              </a>
            </li>
            <li>
              <a href="#why-choose-diamond-movers-and-packers-in-al-taawun">
                Why choose Diamond Movers and Packers in Al Taawun
              </a>
            </li>
            <li>
              <a href="#what-al-taawun-customers-say">
                What Al Taawun customers say
              </a>
            </li>
            <li>
              <a href="#frequently-asked-questions-about-movers-in-al-taawun">
                Frequently asked questions about movers in Al Taawun
              </a>
            </li>
          </>
        }
      >
        <Chapter
          id="what-is-the-fastest-way-to-move-in-al-taawun"
          title="What is the fastest way to move in Al Taawun?"
        >
          <p>
            Book the service lift, confirm podium access with security, and
            start at 7:00 AM. Al Taawun&apos;s geography gives you one big
            advantage and one real problem, and the plan is built around both.
          </p>
          <p>
            The advantage is covered loading. The problem is that Al Taawun sits
            almost on the exit for Dubai, so getting a loaded truck out of the
            district between 7:30 and 9:30 is slow.
          </p>
          <Stops>
            <Stop title="What does an Al Taawun move actually involve?">
              <p>
                A one or two-bedroom flat here takes three to six hours door to
                door within Sharjah. Because most carrying happens inside the
                building, the handling time is more predictable than in
                districts where everything goes out to the street. The variable
                is the road.
              </p>
            </Stop>
          </Stops>
          <ContactStrip call="Tell us how your tower handles loading" />
        </Chapter>

        <Chapter
          id="why-is-moving-in-al-taawun-different-from-elsewhere-in-sharjah"
          title="Why is moving in Al Taawun different from elsewhere in Sharjah?"
        >
          <Stops>
            <Stop title="Podium parking changes the whole job">
              <p>
                In most of central Sharjah, a move means carrying furniture
                across a pavement into a truck parked wherever it could fit. In
                Al Taawun, most towers have dedicated basement or podium
                parking, and we can reverse the pickup in and load from the lift
                lobby.
              </p>
              <p>
                That matters more than it sounds. Furniture spends no time in
                direct sun. Rain is irrelevant. The carry from lift to tailgate
                is a few metres instead of fifty. And you are not relying on a
                kerbside position that someone else may have taken.
              </p>
              <p>
                We confirm podium height clearance during the survey, because
                some older ramps will not take a loaded truck, and in those
                buildings we plan a street load instead.
              </p>
            </Stop>
            <Stop title="The Dubai exit is on your doorstep">
              <p>
                Al Taawun is bounded by Al Khan to the north, Al Mamzar to the
                north-west, Al Nahda to the south and the Dubai industrial area
                to the east. Al Ittihad Road and Al Wahda Street both run
                through, which is why residents describe the area as almost on
                the exit for Dubai.
              </p>
              <p>
                Convenient to live in, slow to drive a loaded truck out of. The
                district has a genuine reputation as a traffic bottleneck. We
                schedule the loading inside the morning peak, which the podium
                makes possible, and the drive after it.
              </p>
            </Stop>
            <Stop title="The towers are tall and the units are large">
              <p>
                Al Taawun is dominated by high-rise towers — Al Taawoon Towers,
                Zakhir Towers, Leena Tower, Bin Ham Towers, Al Maha Tower, Reds
                Tower — running from compact studios up to four-bedroom units,
                some with a maid&apos;s room. A four-bedroom tower flat with a
                maid&apos;s room holds more than many townhouses, and it needs a
                crew sized accordingly, not the two movers a &quot;flat
                move&quot; implies.
              </p>
            </Stop>
            <Stop title="Waterfront views, inland access">
              <p>
                Many towers overlook Khalid Lagoon and Al Mamzar Lake, and Al
                Mamzar Beach and the Al Khan Corniche are within walking
                distance. The views sit on the lagoon side; the service access
                sits at the back. We survey from the service side, which is
                where the move actually happens.
              </p>
            </Stop>
          </Stops>
        </Chapter>

        <Chapter
          id="which-parts-of-al-taawun-do-we-cover"
          title="Which parts of Al Taawun do we cover?"
        >
          <ul>
            <li>The Al Taawun Street tower strip</li>
            <li>New Al Taawun Road and the blocks behind it</li>
            <li>
              Lagoon-facing towers overlooking Khalid Lagoon and Al Mamzar Lake
            </li>
            <li>The Expo Centre Sharjah and Al Arab Mall surrounds</li>
            <li>
              Commercial units on tower ground floors and along Al Taawun Street
            </li>
            <li>The Al Taawun Park residential blocks</li>
          </ul>
          <p>
            Neighbouring districts we also cover:{" "}
            <a href="/movers-and-packers-in-al-nahda-sharjah/">Al Nahda</a> ·{" "}
            <a href="/movers-and-packers-in-al-khan-sharjah/">Al Khan</a> ·{" "}
            <a href="/movers-and-packers-in-al-mamzar-sharjah/">Al Mamzar</a> ·{" "}
            <a href="/movers-and-packers-in-al-majaz-sharjah/">Al Majaz</a>
          </p>
        </Chapter>

        <Chapter
          id="what-services-do-we-provide-in-al-taawun"
          title="What services do we provide in Al Taawun?"
        >
          <SiteImage
            src="inter-emirate-moving-dubai-to-sharjah.webp"
            alt="Movers handling a move between Dubai and Sharjah"
            ratio="3/2"
          />
          <Stops>
            <Stop title="Apartment moving">
              <p>
                Studios to four-bedroom units with maid&apos;s rooms. Packing,
                dismantling, lift coordination, podium loading, transport,
                reassembly and placement.
              </p>
            </Stop>
            <Stop title="Sharjah to Dubai and Dubai to Sharjah moves">
              <p>
                Al Taawun&apos;s position makes this routine. Paperwork at both
                ends, one crew, one truck, timed around the crossing.
              </p>
            </Stop>
            <Stop title="Office and ground-floor retail moving">
              <p>
                Businesses on tower ground floors and in the commercial
                buildings along Al Taawun Street. Moved in the evening to
                protect trading hours.
              </p>
            </Stop>
            <Stop title="Packing and unpacking">
              <p>Full or partial, with materials supplied.</p>
            </Stop>
            <Stop title="Furniture dismantling and reassembly">
              <p>
                Beds, wardrobes, dining tables, shelving and office desks.
                Fittings bagged per item.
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
            call="Arrange your Al Taawun moving service"
            whatsapp="Send your Al Taawun tower and floor"
          />
        </Chapter>

        <Chapter
          id="how-do-you-get-a-move-out-noc-and-book-a-lift-in-al-taawun"
          title="How do you get a move-out NOC and book a lift in Al Taawun?"
        >
          <p>
            Most Al Taawun towers want a move-out NOC before anything leaves the
            flat, confirming your SEWA and service charges are settled. Security
            will not release the crew without it. On the move-in side, many
            buildings will not issue the permit until the new tenancy is
            registered.
          </p>
          <p>
            Our side of the application is the trade licence copy, truck plate
            numbers, crew details and the confirmed date and time. We also book
            two things with management rather than one: the service lift slot,
            and the podium or basement loading position. In this district the
            second is as important as the first, and it is the step most movers
            skip.
          </p>
          <p>
            Some towers hold a refundable damage deposit; others charge a fixed
            lift fee. Those are the building&apos;s charges and sit outside our
            quote.
          </p>
          <SiteImage
            src="movers-loading-service-elevator.webp"
            alt="Movers loading wrapped furniture into a building service elevator"
            ratio="3/2"
          />
        </Chapter>

        <Chapter
          id="how-much-do-movers-cost-in-al-taawun-sharjah"
          title="How much do movers cost in Al Taawun, Sharjah?"
          kind="price"
        >
          <DataTable caption="How much do movers cost in Al Taawun, Sharjah?: table 1">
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
                <th scope="row">4 bedrooms with maid&apos;s room</th>
                <td>AED 2,800 – 4,800</td>
                <td>4 movers</td>
                <td>6 – 9 hours</td>
              </tr>
              <tr>
                <th scope="row">Office or retail unit</th>
                <td>AED 900 – 5,000</td>
                <td>3 – 4 movers</td>
                <td>4 – 9 hours</td>
              </tr>
              <tr>
                <th scope="row">Al Taawun to Dubai, 1 bedroom</th>
                <td>AED 1,100 – 1,700</td>
                <td>2 – 3 movers</td>
                <td>5 – 7 hours</td>
              </tr>
              <tr>
                <th scope="row">Al Taawun to Dubai, 2 bedrooms</th>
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
            after a free survey is the figure you pay. Where podium loading is
            available, jobs tend to sit at the lower end of the range, because
            the carry is short and the weather is irrelevant.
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
            call="Ask about your Al Taawun moving price"
            whatsapp="Share your flat size for a quote"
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
            <Stop title="Affordable moving in Al Taawun without the usual trade-offs">
              <p>
                Pack your own boxes and take transport only. Move mid-week and
                mid-month rather than at month-end. Use the podium if your
                building has one, because it genuinely reduces the hours on
                site. What we will not do is quote low by leaving the stairs,
                the air conditioners or the packing materials out of the number
                and raising it once the crew is inside.
              </p>
            </Stop>
          </Stops>
        </Chapter>

        <Chapter
          id="our-moving-process-in-al-taawun"
          title="Our moving process in Al Taawun"
        >
          <ol>
            <li>
              <strong>Free quote</strong> — send your tower name, floor,
              property size, destination and date.
            </li>
            <li>
              <strong>Survey and written quote</strong> — we check the flat, the
              lift, the corridor, and the podium ramp and height clearance, then
              put an itemised price in writing.
            </li>
            <li>
              <strong>Building coordination</strong> — licence, plates and crew
              details for your NOC; service lift slot and podium loading
              position booked with management.
            </li>
            <li>
              <strong>Packing and protection</strong> — materials arrive,
              runners and lift padding go in, furniture is dismantled and
              wrapped.
            </li>
            <li>
              <strong>Loading and transport</strong> — loaded under cover from
              the lift lobby where possible, then driven at a time chosen around
              the Dubai exit traffic.
            </li>
            <li>
              <strong>Unloading, reassembly and walk-through</strong> —
              reassembled and placed, boxes in the right rooms, checked with you
              before the crew leaves.
            </li>
          </ol>
        </Chapter>

        <Chapter
          id="common-problems-in-al-taawun-and-how-to-avoid-them"
          title="Common problems in Al Taawun and how to avoid them"
        >
          <Stops>
            <Stop title="The podium ramp will not take the truck">
              <p>
                Some older ramps have low clearance. We check this at survey and
                bring a smaller vehicle or plan a street load instead.
              </p>
            </Stop>
            <Stop title="The loading position inside was not booked">
              <p>
                Book the podium position at the same time as the lift. Residents
                park in it otherwise.
              </p>
            </Stop>
            <Stop title="The move ran into the Dubai exit peak">
              <p>
                Load inside the peak, drive after it. Book the first slot of the
                day.
              </p>
            </Stop>
            <Stop title="A four-bedroom flat was quoted as a flat">
              <p>
                Large Al Taawun units with maid&apos;s rooms hold more than
                people expect. Let us survey rather than quoting blind.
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
            call="Confirm your lift and podium access"
            whatsapp="Send your loading and lift booking details"
          />
        </Chapter>

        <Chapter
          id="why-choose-diamond-movers-and-packers-in-al-taawun"
          title="Why choose Diamond Movers and Packers in Al Taawun"
        >
          <ul>
            <li>
              <strong>We are based in Sharjah</strong>, on Al Around Street in
              Al Naba&apos;a, minutes from Al Taawun.
            </li>
            <li>
              <strong>We book the podium position, not just the lift.</strong>{" "}
              The step most movers miss here.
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
          id="what-al-taawun-customers-say"
          title="What Al Taawun customers say"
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
          id="frequently-asked-questions-about-movers-in-al-taawun"
          title="Frequently asked questions about movers in Al Taawun"
          kind="faq"
        >
          <FaqList>
            <Faq question="How much does a move in Al Taawun cost?">
              <p>
                A studio usually falls between AED 650 and 1,100, a 1-bedroom
                between AED 850 and 1,650, a 2-bedroom between AED 1,400 and
                2,700, and a 3 or 4-bedroom between AED 2,000 and 4,200. Podium
                parking in most towers here keeps carrying distances short,
                which helps keep jobs at the lower end of the range. We confirm
                the figure in writing after a free survey.
              </p>
            </Faq>
            <Faq question="Can the truck load from inside the building?">
              <p>
                In most Al Taawun towers, yes. Basement or podium parking is one
                of the real advantages of this district — we can usually load
                directly from the lift lobby rather than from the street, which
                protects your furniture from sun and rain and avoids the
                kerbside congestion on Al Taawun Street. We confirm podium
                access and height clearance during the survey.
              </p>
            </Faq>
            <Faq question="What is the best time to move in Al Taawun?">
              <p>
                Start at 7:00 AM. Al Taawun sits almost on the exit for Dubai,
                and Al Ittihad Road and Al Taawun Street both load heavily from
                around 6:30 to 9:30 and again from 5:00 to 9:00. Loading inside
                the podium means the traffic only affects the drive, not the
                carry, but a loaded truck still has to get out.
              </p>
            </Faq>
            <Faq question="Do I need a move-out NOC in Al Taawun?">
              <p>
                Most towers here require one, issued to you by building
                management once SEWA and service charges are cleared. Security
                will not release the crew without it. We supply our trade
                licence, truck plates and crew details for the application, and
                we book the service lift and podium loading position with
                management.
              </p>
            </Faq>
            <Faq question="Do you move the offices on the ground floors?">
              <p>
                Yes. Many Al Taawun towers carry businesses on their ground
                floors and in dedicated commercial buildings along Al Taawun
                Street. We move desks, workstations, filing and stock, usually
                in the evening so the business loses as little trading time as
                possible.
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
            <Faq question="How much notice do you need for an Al Taawun move?">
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
            <Faq question="Can you move me from Al Taawun to Dubai or another emirate?">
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
            <Faq question="How do I get a quote for an Al Taawun move?">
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
                label: "Al Nahda",
                href: "/movers-and-packers-in-al-nahda-sharjah/",
              },
              {
                label: "Al Khan",
                href: "/movers-and-packers-in-al-khan-sharjah/",
              },
              {
                label: "Al Majaz",
                href: "/movers-and-packers-in-al-majaz-sharjah/",
              },
              {
                label: "Al Mamzar",
                href: "/movers-and-packers-in-al-mamzar-sharjah/",
              },
              {
                label: "Al Qasimia",
                href: "/movers-and-packers-in-al-qasimia-sharjah/",
              },
              {
                label: "All Sharjah areas",
                href: "/movers-and-packers-in-sharjah/",
              },
            ]}
          />
          <ContactStrip
            call="Book your Al Taawun tower move"
            whatsapp="Request your written Al Taawun quote"
          />
        </Chapter>
      </AreaPage>
      <JsonLd data={schema} />
    </>
  );
}
