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

const path = "/movers-and-packers-in-al-majaz-sharjah/";

export const metadata = pageMetadata({
  title: "Movers and Packers in Al Majaz Sharjah | Diamond",
  description:
    "Need movers and packers in Al Majaz Sharjah? We handle tower lift bookings, NOCs and apartment moves across Al Majaz 1, 2 and 3. Get a free quote.",
  path,
  image: {
    url: "/images/movers-in-al-majaz-sharjah.webp",
    alt: "Movers handling a high-rise apartment move in Al Majaz, Sharjah",
  },
});

export default function Page({
  searchParams,
}: PageProps<"/movers-and-packers-in-al-majaz-sharjah">) {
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
            label: "Al Majaz",
            href: "/movers-and-packers-in-al-majaz-sharjah/",
          },
        ]}
        title="Movers in Al Majaz Sharjah – High-Rise Moves Without Lift Delays or Damage"
        image={{
          src: "movers-in-al-majaz-sharjah.webp",
          alt: "Movers handling a high-rise apartment move in Al Majaz, Sharjah",
          ratio: "3/2",
        }}
        intro={
          <>
            <p>
              Al Majaz is a tower district. Almost every move here runs through
              a lobby, a service lift and a building manager, and the move
              succeeds or fails on whether those three were arranged before the
              truck arrived. We move apartments, offices and single items across
              Al Majaz 1, 2 and 3, and we handle the lift booking and the
              building paperwork as part of the job.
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
              <a href="#what-is-the-fastest-way-to-move-in-al-majaz">
                What is the fastest way to move in Al Majaz?
              </a>
            </li>
            <li>
              <a href="#why-is-moving-in-al-majaz-different-from-moving-elsewhere-in-sharjah">
                Why is moving in Al Majaz different from moving elsewhere in
                Sharjah?
              </a>
            </li>
            <li>
              <a href="#which-areas-around-al-majaz-do-we-cover">
                Which areas around Al Majaz do we cover?
              </a>
            </li>
            <li>
              <a href="#what-services-do-we-provide-in-al-majaz">
                What services do we provide in Al Majaz?
              </a>
            </li>
            <li>
              <a href="#how-do-you-get-a-move-out-noc-and-book-a-lift-in-al-majaz">
                How do you get a move-out NOC and book a lift in Al Majaz?
              </a>
            </li>
            <li>
              <a href="#how-much-do-movers-cost-in-al-majaz-sharjah">
                How much do movers cost in Al Majaz, Sharjah?
              </a>
            </li>
            <li>
              <a href="#what-is-our-al-majaz-moving-process">
                What is our Al Majaz moving process?
              </a>
            </li>
            <li>
              <a href="#what-should-you-do-before-your-al-majaz-move-day">
                What should you do before your Al Majaz move day?
              </a>
            </li>
            <li>
              <a href="#movers-and-packers-al-majaz-common-problems-and-how-to-avoid-them">
                Movers and packers Al Majaz: common problems and how to avoid
                them
              </a>
            </li>
            <li>
              <a href="#moving-from-al-majaz-to-dubai-or-other-emirates">
                Moving from Al Majaz to Dubai or other emirates
              </a>
            </li>
            <li>
              <a href="#why-choose-diamond-movers-and-packers-for-an-al-majaz-move">
                Why choose Diamond Movers and Packers for an Al Majaz move?
              </a>
            </li>
            <li>
              <a href="#what-al-majaz-customers-say">
                What Al Majaz customers say
              </a>
            </li>
            <li>
              <a href="#frequently-asked-questions-about-movers-in-al-majaz">
                Frequently asked questions about movers in Al Majaz
              </a>
            </li>
          </>
        }
      >
        <Chapter
          id="what-is-the-fastest-way-to-move-in-al-majaz"
          title="What is the fastest way to move in Al Majaz?"
        >
          <p>
            Book seven to ten days ahead, get your move-out NOC from building
            management, and reserve the service lift for a two to three hour
            window. Those three steps account for most of the delay in an Al
            Majaz move. Everything else, the packing, the carrying and the
            drive, is predictable.
          </p>
          <p>
            Send us your building name, floor and property size and we will tell
            you what your specific tower asks for. We have worked in the Al
            Majaz towers often enough to know which ones hold a deposit, which
            ones restrict moving hours, and which ones have a service lift you
            cannot rely on.
          </p>
          <Stops>
            <Stop title="What does an Al Majaz move actually involve?">
              <p>
                A typical 1 or 2-bedroom Al Majaz apartment takes four to seven
                hours door to door. The crew arrives, fits floor runners and
                lift padding, wraps and dismantles furniture, carries everything
                down through the booked lift, loads the truck, drives to the new
                address and reverses the process. If the new property is also in
                Sharjah, you are usually finished the same day.
              </p>
              <p>
                What stretches that timeline is almost always access, not
                volume. A fifteenth-floor flat with one working lift shared with
                residents takes longer than a much larger flat on the third
                floor with a clear service lift.
              </p>
            </Stop>
          </Stops>
          <ContactStrip call="Tell us your Al Majaz tower name" />
        </Chapter>

        <Chapter
          id="why-is-moving-in-al-majaz-different-from-moving-elsewhere-in-sharjah"
          title="Why is moving in Al Majaz different from moving elsewhere in Sharjah?"
        >
          <Stops>
            <Stop title="How does the building affect the move?">
              <p>
                Al Majaz is the second most searched area in Sharjah for renting
                apartments, and the stock is a mix of high-rise and low-rise
                towers running from studios up to four-bedroom flats. Buildings
                like Mabrooka Towers, Crystal Plaza, Al Majaz Gardens and Dar Al
                Majaz each have their own management, their own approved moving
                hours, and their own view on deposits.
              </p>
              <p>
                That means there is no single Al Majaz procedure. There is a
                procedure per building. We ask for your building name early for
                exactly this reason.
              </p>
            </Stop>
            <Stop title="What happens when the service lift is out of order?">
              <p>
                This is the Al Majaz problem that catches people out. Several
                towers in the area run with lifts out of service for long
                stretches, and residents openly report buildings where one or
                two of five lifts are usually down. A move planned on the
                assumption of a dedicated service lift can lose two hours
                waiting for a car that is also carrying residents and shopping.
              </p>
              <p>
                We confirm lift status with building management the day before,
                not on the morning. If only one lift is working, we plan the
                carry order around sharing it. If none is working, we quote the
                job as a stair carry from the beginning. What we do not do is
                arrive, discover the problem, and ask you for more money.
              </p>
            </Stop>
            <Stop title="What is traffic like around Al Majaz on moving day?">
              <p>
                Al Majaz sits at the centre of Sharjah, next to Al Qasba and the
                Khalid Lagoon waterfront, and peak-hour congestion is the most
                common complaint residents make about the area. Mid-morning,
                roughly 9:30 to 11:30, is the easiest window for getting a truck
                in and out. Early afternoon also works. The late-afternoon Dubai
                commute is the window to avoid, particularly if your move
                crosses into Dubai.
              </p>
            </Stop>
            <Stop title="Where does the truck park?">
              <p>
                Most Al Majaz buildings have dedicated parking inside the
                building, which helps, but the visitor and loading positions are
                often tight and sometimes need to be reserved through security
                along with the lift. For waterfront buildings near Al Majaz
                Waterfront and Al Qasba the kerbside options are narrower and
                busier. We check the loading position when we survey, and we
                bring a pickup rather than a large truck where access is
                restricted.
              </p>
            </Stop>
          </Stops>
        </Chapter>

        <Chapter
          id="which-areas-around-al-majaz-do-we-cover"
          title="Which areas around Al Majaz do we cover?"
        >
          <p>
            We cover all three Al Majaz sub-communities and the districts
            immediately around them:
          </p>
          <ul>
            <li>Al Majaz 1, Al Majaz 2 and Al Majaz 3</li>
            <li>Al Majaz Waterfront and Al Qasba</li>
            <li>Al Buhairah and the Khalid Lagoon frontage</li>
            <li>
              <a href="/movers-and-packers-in-al-qasimia-sharjah/">
                Al Qasimia
              </a>
              , Al Nud and Al Mahatah
            </li>
            <li>
              <a href="/movers-and-packers-in-al-khan-sharjah/">Al Khan</a> and{" "}
              <a href="/movers-and-packers-in-al-taawun-sharjah/">Al Taawun</a>
            </li>
            <li>Abu Shagara and Rolla</li>
          </ul>
          <p>
            If you are moving between Al Majaz and another part of Sharjah, that
            is a short local job and usually finishes in a single day.
          </p>
          <Stops>
            <Stop title="Movers in Al Majaz 1">
              <p>
                A mix of low-rise, mid-rise and high-rise blocks running from
                studios up to four-bedroom flats. Mabrooka Towers and the
                Crystal Plaza complex sit here, and Crystal Plaza carries
                commercial units alongside the apartments, so we handle shop and
                office moves in this part as well as homes. There are also
                several hotel apartment buildings, which means a steady flow of
                part-load moves in and out of furnished units.
              </p>
            </Stop>
            <Stop title="Movers in Al Majaz 2">
              <p>
                The waterfront section, built around Al Majaz Waterfront and
                running towards Al Qasba and the Khalid Lagoon. Buildings here
                tend to be managed more tightly, with firmer rules on lift
                booking, approved moving hours and damage deposits. Loading
                positions near the promenade are narrow and busy, which is why
                we bring a pickup rather than a large truck to most jobs in this
                part of the district.
              </p>
            </Stop>
            <Stop title="Movers in Al Majaz 3">
              <p>
                The most affordable of the three, with studios through to
                four-bedroom flats and buildings like Al Majaz Gardens. Most
                blocks here have dedicated resident parking inside the building,
                which makes truck positioning easier than in Al Majaz 2. This is
                where we do the highest volume of studio and one-bedroom moves
                in the district.
              </p>
            </Stop>
          </Stops>
        </Chapter>

        <Chapter
          id="what-services-do-we-provide-in-al-majaz"
          title="What services do we provide in Al Majaz?"
        >
          <SiteImage
            src="professional-packing-service-uae.webp"
            alt="Mover wrapping household items in bubble wrap before a move"
            ratio="3/2"
          />
          <Stops>
            <Stop title="Apartment moving">
              <p>
                Studios through to four-bedroom flats. Packing, dismantling,
                lift coordination, transport, reassembly and placement. This is
                the bulk of what we do in Al Majaz.
              </p>
            </Stop>
            <Stop title="Room shifting and studio moves">
              <p>
                Al Majaz has a lot of studios and shared flats, and plenty of
                moves here are one room rather than a whole property. We shift a
                single room, a bed and wardrobe, or one large item, with the
                same wrapping and the same lift booking process. A single large
                item is usually AED 140 to 240.
              </p>
            </Stop>
            <Stop title="Packing and unpacking">
              <p>
                Full or partial packing with cartons, bubble wrap, furniture
                blankets and labels. We can pack everything, or just the kitchen
                and the fragile items while you handle clothes and books.
              </p>
            </Stop>
            <Stop title="Furniture dismantling and reassembly">
              <p>
                Beds, wardrobes, dining tables and shelving come apart before
                the move and go back together at the new address. Fittings are
                bagged and labelled per item.
              </p>
            </Stop>
            <Stop title="Office and showroom moves">
              <p>
                Al Majaz Waterfront and the surrounding buildings hold offices,
                shops and showrooms alongside the apartments. We move desks,
                workstations, filing, display units and stock, usually in the
                evening so the business loses as little trading time as
                possible.
              </p>
            </Stop>
            <Stop title="Storage">
              <p>
                Short and long term storage for when move-out and move-in dates
                do not meet. Items are inventoried, wrapped and stored covered.
              </p>
            </Stop>
            <Stop title="Same-day and short-notice moves">
              <p>
                We work 7:00 AM to 11:00 PM daily. If a handover moves or a
                tenancy ends sooner than planned, call us and we will tell you
                honestly whether a crew and a lift slot can be arranged.
              </p>
            </Stop>
          </Stops>
          <ContactStrip
            call="Pick the service your Al Majaz flat needs"
            whatsapp="Send your property size and floor"
          />
        </Chapter>

        <Chapter
          id="how-do-you-get-a-move-out-noc-and-book-a-lift-in-al-majaz"
          title="How do you get a move-out NOC and book a lift in Al Majaz?"
        >
          <SiteImage
            src="movers-loading-service-elevator.webp"
            alt="Movers loading wrapped furniture into a building service elevator"
            ratio="3/2"
          />
          <Stops>
            <Stop title="What paperwork does a move usually need?">
              <p>
                Most Sharjah buildings want a move-out NOC from the landlord or
                building management before anything leaves the flat. It confirms
                your SEWA and maintenance or service charges are settled, and
                security will refuse to let a crew load without it. On the
                move-in side, many buildings will not issue the permit until the
                new tenancy is registered, so the two dates are linked.
              </p>
              <p>
                From our side, the application usually needs our trade licence
                copy, truck plate numbers, crew details and the confirmed date
                and time. We send those to you or straight to building
                management. The NOC itself is issued to you as the tenant, so it
                has to be applied for in your name.
              </p>
            </Stop>
            <Stop title="When should you request the lift?">
              <p>
                As soon as your date is fixed. Service lifts in Al Majaz towers
                are rarely available to movers without a prior booking, and
                slots are typically two to three hours. At month-end the slots
                go early. Give building management your preferred window and a
                backup.
              </p>
            </Stop>
            <Stop title="What deposits or charges might the building ask for?">
              <p>
                Some Al Majaz buildings hold a refundable damage deposit for the
                duration of the move. Others charge a fixed lift or moving fee.
                A few ask for both. These are the building&apos;s charges, not
                ours, and they sit outside our quote. We tell you upfront that
                they may apply so the number in your head matches the number you
                end up paying.
              </p>
            </Stop>
          </Stops>
        </Chapter>

        <Chapter
          id="how-much-do-movers-cost-in-al-majaz-sharjah"
          title="How much do movers cost in Al Majaz, Sharjah?"
          kind="price"
        >
          <DataTable caption="How much do movers cost in Al Majaz, Sharjah?: table 1">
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
                <th scope="row">Office or showroom</th>
                <td>AED 900 – 5,000</td>
                <td>3 – 4 movers</td>
                <td>4 – 9 hours</td>
              </tr>
              <tr>
                <th scope="row">Single large item</th>
                <td>AED 140 – 240</td>
                <td>2 movers</td>
                <td>1 – 2 hours</td>
              </tr>
              <tr>
                <th scope="row">Al Majaz to Dubai, 1 bedroom</th>
                <td>AED 1,100 – 1,700</td>
                <td>2 – 3 movers</td>
                <td>5 – 7 hours</td>
              </tr>
              <tr>
                <th scope="row">Al Majaz to Dubai, 2 bedrooms</th>
                <td>AED 1,800 – 2,900</td>
                <td>3 movers</td>
                <td>6 – 9 hours</td>
              </tr>
            </tbody>
          </DataTable>
          <p>
            These are planning ranges, not a fixed quote. The figure we put in
            writing after a free survey is the figure you pay. Add roughly an
            hour per two floors if the service lift is unavailable and the job
            becomes a stair carry — we state that in the quote rather than on
            the day.
          </p>
          <Stops>
            <Stop title="Affordable moving in Al Majaz without the usual trade-offs">
              <p>
                Cheaper is possible, and sometimes sensible. If you are happy to
                pack your own boxes, a transport-only job costs noticeably less
                than a full-service move. Mid-week and mid-month dates are
                cheaper than month-end. A smaller load moved in two pickup runs
                can beat one larger truck. What we will not do is quote low by
                leaving the stairs, the air conditioners or the packing
                materials out of the number and raising it once the crew is in
                your flat.
              </p>
              <DataTable caption="Affordable moving in Al Majaz without the usual trade-offs: table 2">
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
                      packing, furniture dismantling and reassembly
                    </td>
                    <td>Most Al Majaz apartment moves</td>
                  </tr>
                  <tr>
                    <th scope="row">Full service</th>
                    <td>
                      Packing and moving, plus unpacking, room setup, AC
                      uninstall and reinstall, and packing waste taken away
                    </td>
                    <td>Short notice, or you are away for the move</td>
                  </tr>
                </tbody>
              </DataTable>
            </Stop>
            <Stop title="What should an Al Majaz moving quote include?">
              <p>A quote worth comparing states all of these:</p>
              <ul>
                <li>Crew size and truck size</li>
                <li>
                  Whether packing materials are included, and how many cartons
                </li>
                <li>
                  Floor level and whether the price assumes a working service
                  lift
                </li>
                <li>What happens to the price if the lift is unavailable</li>
                <li>Furniture dismantling and reassembly</li>
                <li>
                  Air conditioner uninstall and reinstall, if your units are
                  tenant-owned
                </li>
                <li>
                  Any stair-carry charge, stated as a figure rather than
                  &quot;to be decided&quot;
                </li>
              </ul>
            </Stop>
            <Stop title="Why do very cheap quotes fail in Al Majaz?">
              <p>
                The cheapest quotes in this area are usually priced on the
                assumption of a working service lift and no stairs. In a
                district where lifts are frequently out of service, that
                assumption breaks often. The crew arrives, finds a stair carry,
                and asks for cash per flight before continuing.
              </p>
              <p>
                The other common gap is air conditioners. Tenant-owned split and
                window units are normal in Sharjah, and a quote that ignores
                them is incomplete by a few hundred dirhams.
              </p>
              <p>
                We price the access conditions we actually find during the
                survey, including the possibility that the lift will not be
                available.
              </p>
            </Stop>
          </Stops>
          <ContactStrip
            call="Ask about your Al Majaz moving price"
            whatsapp="Share your building details for a quote"
          />
        </Chapter>

        <Chapter
          id="what-is-our-al-majaz-moving-process"
          title="What is our Al Majaz moving process?"
        >
          <ol>
            <li>
              <strong>Free quote</strong> — send your building, floor, property
              size, destination and date by phone, WhatsApp or the form on this
              page.
            </li>
            <li>
              <strong>Survey and written quote</strong> — we look at the flat,
              the lift, the corridor and the loading position, then put an
              itemised price in writing.
            </li>
            <li>
              <strong>Building coordination</strong> — we supply the licence,
              plates and crew details for your NOC, and book the service lift
              slot with management.
            </li>
            <li>
              <strong>Packing and protection</strong> — materials arrive, floor
              runners and door and lift padding go in, furniture is dismantled
              and wrapped.
            </li>
            <li>
              <strong>Loading and transport</strong> — carried down through the
              booked lift, loaded in planned order, driven on a route chosen
              around the traffic window.
            </li>
            <li>
              <strong>Unloading, reassembly and walk-through</strong> —
              furniture reassembled and placed, boxes in the right rooms, and a
              check with you before the crew leaves.
            </li>
          </ol>
        </Chapter>

        <Chapter
          id="what-should-you-do-before-your-al-majaz-move-day"
          title="What should you do before your Al Majaz move day?"
          kind="timeline"
        >
          <Stops>
            <Stop title="Two to three weeks before">
              <p>
                Confirm your moving date and book the crew. Request the move-out
                NOC from building management and ask what the lift booking
                procedure is. Start clearing what you are not taking.
              </p>
            </Stop>
            <Stop title="One week before">
              <p>
                Confirm the lift slot in writing. Register the new tenancy if
                the move-in permit depends on it. Arrange SEWA disconnection at
                the old address and connection at the new one. Decide what you
                are packing yourself.
              </p>
            </Stop>
            <Stop title="The day before">
              <p>
                Check with building management that the service lift is working
                and the slot still stands. Charge your phone, set aside
                documents, medicines, keys and valuables to carry yourself.
                Empty and defrost the fridge.
              </p>
            </Stop>
            <Stop title="On the day">
              <p>
                Be reachable. Confirm the NOC is with security before the crew
                starts. Walk the crew through the flat and point out anything
                fragile or valuable. Keep a box of essentials for the first
                night with you rather than on the truck.
              </p>
            </Stop>
          </Stops>
        </Chapter>

        <Chapter
          id="movers-and-packers-al-majaz-common-problems-and-how-to-avoid-them"
          title="Movers and packers Al Majaz: common problems and how to avoid them"
        >
          <Stops>
            <Stop title="The lift booking is missing">
              <p>
                Security turns the crew away and the slot is gone. Confirm the
                booking in writing and check it the day before.
              </p>
            </Stop>
            <Stop title="Only one lift is working">
              <p>
                The most frequent Al Majaz problem. Ask management for the
                actual lift status before the move, not the theoretical number
                of lifts in the building, and make sure your quote says what
                happens if the service lift is unavailable.
              </p>
            </Stop>
            <Stop title="The truck cannot reach the entrance">
              <p>
                Visitor parking is full or the loading position is occupied.
                Reserve the loading position with security when you book the
                lift.
              </p>
            </Stop>
            <Stop title="Furniture does not fit the lift">
              <p>
                Large wardrobes, long sofas and three-door fridges sometimes
                will not go in. Measure, or tell us the items so we plan
                dismantling or a stair carry in advance.
              </p>
            </Stop>
            <Stop title="The building asks for extra charges">
              <p>
                Deposits and lift fees vary by building and are separate from
                the moving price. Ask management what applies before the day so
                it is not a surprise.
              </p>
            </Stop>
            <Stop title="Damage to the lift or corridors">
              <p>
                A scratch in a shared area can trigger a chargeback against your
                deposit. Padding and floor runners go in before anything is
                carried, every time.
              </p>
            </Stop>
          </Stops>
          <ContactStrip
            call="Check your lift plan before moving day"
            whatsapp="Tell us how your building lifts are running"
          />
        </Chapter>

        <Chapter
          id="moving-from-al-majaz-to-dubai-or-other-emirates"
          title="Moving from Al Majaz to Dubai or other emirates"
        >
          <SiteImage
            src="inter-emirate-moving-dubai-to-sharjah.webp"
            alt="Movers handling a move between Dubai and Sharjah"
            ratio="3/2"
          />
          <Stops>
            <Stop title="Can we move you from Al Majaz to Dubai?">
              <p>
                Yes, and it is one of our most common jobs. Al Majaz sits a
                straightforward drive from the Dubai border, and we run these
                moves daily. A 1-bedroom Al Majaz to Dubai move typically falls
                between AED 1,100 and 1,700, and a 2-bedroom between AED 1,800
                and 2,900.
              </p>
              <p>
                Both ends need their own paperwork. Sharjah buildings want the
                move-out NOC, and Dubai buildings generally want a move-in
                permit with your Ejari, your ID, our trade licence and a booked
                lift slot. We handle our side at both ends. Timing matters on
                this route, so we schedule the drive outside the commuter peaks.
              </p>
              <p>
                We also move from Al Majaz to{" "}
                <a href="/movers-and-packers-in-ajman/">Ajman</a>,{" "}
                <a href="/movers-and-packers-in-abu-dhabi/">Abu Dhabi</a>,{" "}
                <a href="/movers-and-packers-in-al-ain/">Al Ain</a>,{" "}
                <a href="/movers-and-packers-in-ras-al-khaimah/">
                  Ras Al Khaimah
                </a>{" "}
                and <a href="/movers-and-packers-in-fujairah/">Fujairah</a>.
              </p>
            </Stop>
            <Stop title="Can we store items if you are moving countries?">
              <p>
                Yes. If you are leaving the UAE or waiting on a new property, we
                can store your belongings short or long term and deliver them
                when you are ready. Items are inventoried and wrapped before
                they go into storage.
              </p>
            </Stop>
          </Stops>
        </Chapter>

        <Chapter
          id="why-choose-diamond-movers-and-packers-for-an-al-majaz-move"
          title="Why choose Diamond Movers and Packers for an Al Majaz move?"
        >
          <ul>
            <li>
              <strong>We are based in Sharjah.</strong> Our office is on Al
              Around Street in Al Naba&apos;a, a short drive from Al Majaz.
              Local crews, not a Dubai company treating Sharjah as an
              out-of-area job.
            </li>
            <li>
              <strong>Written, itemised quotes.</strong> Including what happens
              if the lift is unavailable.
            </li>
            <li>
              <strong>We deal with building management.</strong> Licence,
              plates, crew details and the lift slot.
            </li>
            <li>
              <strong>Trained crews and proper materials.</strong> Floor
              runners, door and lift padding, furniture blankets, correct
              lifting technique.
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
          id="what-al-majaz-customers-say"
          title="What Al Majaz customers say"
        >
          <p>
            Our reviews are on our{" "}
            <a href={googleReviewsUrl}>Google Business Profile</a>, and we are
            happy to put you in touch with a recent customer in the area if that
            helps you decide.
          </p>
          <SiteImage
            src="diamond-movers-crew-and-truck-uae.webp"
            alt="Diamond Movers and Packers crew standing with their branded moving pickup truck"
            ratio="3/2"
          />
        </Chapter>

        <Chapter
          id="frequently-asked-questions-about-movers-in-al-majaz"
          title="Frequently asked questions about movers in Al Majaz"
          kind="faq"
        >
          <FaqList>
            <Faq question="How much does a move in Al Majaz cost?">
              <p>
                A studio in Al Majaz usually falls between AED 650 and 1,100, a
                1-bedroom between AED 850 and 1,650, a 2-bedroom between AED
                1,400 and 2,700, and a 3-bedroom between AED 2,000 and 4,200.
                Floor level, lift availability and the amount of packing you
                want are what move the price inside those ranges. We confirm the
                figure in writing after a free survey.
              </p>
            </Faq>
            <Faq question="Does the price change on moving day?">
              <p>
                No. The itemised figure in your written quote is what you pay,
                including the stair carry if the service lift turns out to be
                unavailable. The only charges outside our quote are the ones
                your building sets, such as a lift deposit or an NOC fee, and we
                flag those before you book.
              </p>
            </Faq>
            <Faq question="Which Al Majaz buildings do you work in?">
              <p>
                All of them, across Al Majaz 1, 2 and 3 — including Mabrooka
                Towers, Crystal Plaza, Al Majaz Gardens, Dar Al Majaz and the
                hotel apartment buildings near the waterfront. Tell us your
                building name when you ask for a quote and we will tell you what
                that specific building asks for, since the lift booking
                procedure and deposit rules differ from one tower to the next.
              </p>
            </Faq>
            <Faq question="How much notice do you need for an Al Majaz move?">
              <p>
                Seven to ten days is comfortable for a normal week. At
                month-end, when leases turn over, allow two to three weeks. We
                do take same-day and next-day jobs in Al Majaz when a crew and a
                lift slot are both free.
              </p>
            </Faq>
            <Faq question="Do you arrange the move-out NOC for me?">
              <p>
                The NOC is issued to you, not to us, so you or your agent
                applies for it. We supply everything the application needs from
                our side: trade licence copy, truck plate numbers, crew details
                and the exact date and time. We also deal with building
                management directly to book the service lift.
              </p>
            </Faq>
            <Faq question="What happens if the service lift is broken on moving day?">
              <p>
                This is common in Al Majaz, where several towers run with one or
                two lifts out of service. We check lift status with building
                management the day before. If only one lift is working we plan
                around sharing it with residents, and if none is working we
                price and resource the job as a stair carry from the start
                rather than stopping halfway to renegotiate.
              </p>
            </Faq>
            <Faq question="Can you move me at night or at the weekend?">
              <p>
                We work from 7:00 AM to 11:00 PM every day, so evening and
                weekend slots are available. Some Al Majaz buildings restrict
                moves to set hours, so the building&apos;s approved window
                decides the start time.
              </p>
            </Faq>
            <Faq question="Do you provide packing boxes in Al Majaz?">
              <p>
                Yes. Cartons, bubble wrap, furniture blankets, stretch film,
                edge protectors and labels are all included when packing is part
                of your quote. We can also drop materials to you in advance if
                you want to pack some items yourself.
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
                than added later. Tell us the number and type of units when you
                request your quote.
              </p>
            </Faq>
            <Faq question="Can you move a piano, safe or large appliance?">
              <p>
                Yes, with the right crew size and equipment. Heavy items need to
                be confirmed before the move so we can bring appliance trolleys
                and straps, and check that the lift and corridors take the
                dimensions.
              </p>
            </Faq>
            <Faq question="How do you protect the building during the move?">
              <p>
                We fit floor runners, wrap door frames and banisters, and pad
                the service lift walls before anything is carried. Most Al Majaz
                buildings hold a damage deposit, and this is what gets it
                returned.
              </p>
            </Faq>
            <Faq question="Do you offer storage for Al Majaz residents?">
              <p>
                Yes. Short and long term storage is available when your move-out
                and move-in dates do not line up. Items are inventoried, wrapped
                and stored covered, and we deliver them to your new address when
                you are ready.
              </p>
            </Faq>
            <Faq question="Is my move insured?">
              <p>
                Yes. We carry goods-in-transit cover and the details are
                confirmed with your written quote.
              </p>
            </Faq>
            <Faq question="Can you move only part of my apartment?">
              <p>
                Yes. Part loads and single items are quoted separately, usually
                between AED 140 and 240 for one large item depending on access
                and distance.
              </p>
            </Faq>
            <Faq question="How do I get a quote for an Al Majaz move?">
              <p>
                Call or WhatsApp 055 8472004, or use the form on this page. Send
                us your building name, floor, the property size, where you are
                moving to and your preferred date. Photos of large furniture
                help us quote accurately first time.
              </p>
            </Faq>
          </FaqList>
          <NearbyAreas
            heading="Nearby Areas We Serve"
            links={[
              {
                label: "Al Qasimia",
                href: "/movers-and-packers-in-al-qasimia-sharjah/",
              },
              {
                label: "Al Khan",
                href: "/movers-and-packers-in-al-khan-sharjah/",
              },
              {
                label: "Al Taawun",
                href: "/movers-and-packers-in-al-taawun-sharjah/",
              },
              {
                label: "Al Nahda",
                href: "/movers-and-packers-in-al-nahda-sharjah/",
              },
              {
                label: "Al Mamzar",
                href: "/movers-and-packers-in-al-mamzar-sharjah/",
              },
              {
                label: "All Sharjah areas",
                href: "/movers-and-packers-in-sharjah/",
              },
            ]}
          />
          <ContactStrip
            call="Book your Al Majaz tower move"
            whatsapp="Request your written Al Majaz quote"
          />
        </Chapter>
      </AreaPage>
      <JsonLd data={schema} />
    </>
  );
}
