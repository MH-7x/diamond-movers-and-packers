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

const path = "/movers-and-packers-in-university-city-sharjah/";

export const metadata = pageMetadata({
  title: "Movers in University City Sharjah | Diamond Movers",
  description:
    "Student and faculty movers in University City Sharjah. Dorm move-ins, single rooms, summer storage and family relocations. From AED 140.",
  path,
  image: {
    url: "/images/movers-in-university-city-sharjah.webp",
    alt: "Movers helping a student move out of accommodation in University City, Sharjah",
  },
});

export default function Page({
  searchParams,
}: PageProps<"/movers-and-packers-in-university-city-sharjah">) {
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
            label: "University City",
            href: "/movers-and-packers-in-university-city-sharjah/",
          },
        ]}
        title="Movers in University City Sharjah – Student Rooms, Summer Storage and Staff Moves"
        image={{
          src: "movers-in-university-city-sharjah.webp",
          alt: "Movers helping a student move out of accommodation in University City, Sharjah",
          ratio: "3/2",
        }}
        intro={
          <>
            <p>
              University City does not move at month-end. It moves at the
              semester changeover, in small loads, and often with a single
              student standing beside a pile of boxes wondering who will take a
              job this size.
            </p>
            <p>
              We will. Two movers and a pickup, priced as the small job it is.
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
              <a href="#what-is-the-fastest-way-to-move-in-university-city">
                What is the fastest way to move in University City?
              </a>
            </li>
            <li>
              <a href="#why-is-moving-in-university-city-different-from-elsewhere-in-sharjah">
                Why is moving in University City different from elsewhere in
                Sharjah?
              </a>
            </li>
            <li>
              <a href="#which-parts-of-university-city-do-we-cover">
                Which parts of University City do we cover?
              </a>
            </li>
            <li>
              <a href="#what-services-do-we-provide-in-university-city">
                What services do we provide in University City?
              </a>
            </li>
            <li>
              <a href="#access-and-delivery-windows-in-university-city">
                Access and delivery windows in University City
              </a>
            </li>
            <li>
              <a href="#how-much-do-movers-cost-in-university-city-sharjah">
                How much do movers cost in University City, Sharjah?
              </a>
            </li>
            <li>
              <a href="#what-our-quote-includes">What our quote includes</a>
            </li>
            <li>
              <a href="#our-moving-process-in-university-city">
                Our moving process in University City
              </a>
            </li>
            <li>
              <a href="#common-problems-in-university-city-and-how-to-avoid-them">
                Common problems in University City and how to avoid them
              </a>
            </li>
            <li>
              <a href="#why-choose-diamond-movers-and-packers-in-university-city">
                Why choose Diamond Movers and Packers in University City
              </a>
            </li>
            <li>
              <a href="#what-university-city-customers-say">
                What University City customers say
              </a>
            </li>
            <li>
              <a href="#frequently-asked-questions-about-movers-in-university-city">
                Frequently asked questions about movers in University City
              </a>
            </li>
          </>
        }
      >
        <Chapter
          id="what-is-the-fastest-way-to-move-in-university-city"
          title="What is the fastest way to move in University City?"
        >
          <p>
            Book two to three weeks ahead if you are moving in the changeover
            weeks, and tell us the residence name so we can arrange the delivery
            window with reception.
          </p>
          <p>
            Most moves here are finished in two to three hours. The limiting
            factor is almost never the volume — it is the access procedure at
            the building and how many other people are moving the same week.
          </p>
          <Stops>
            <Stop title="What does a University City move actually involve?">
              <p>
                A typical student move is boxes, a mattress, a desk, a chair and
                sometimes a small fridge. Two movers, a pickup, two to three
                hours including the drive. A faculty family apartment move is a
                normal three to six hour job.
              </p>
              <p>
                The only thing that makes this district unusual is that nearly
                everything is small, and a lot of movers quietly price small
                jobs as if they were whole-flat moves. We do not.
              </p>
            </Stop>
          </Stops>
          <ContactStrip call="Tell us about your University City move" />
        </Chapter>

        <Chapter
          id="why-is-moving-in-university-city-different-from-elsewhere-in-sharjah"
          title="Why is moving in University City different from elsewhere in Sharjah?"
        >
          <Stops>
            <Stop title="The calendar runs on semesters">
              <p>
                Founded in 1998 and covering roughly 14 square kilometres along
                the Sharjah–Dubai border, University City holds more than 20
                institutions and over 30,000 students. The American University
                of Sharjah, the University of Sharjah, Al Qasimia University,
                Skyline University College and the Sharjah Police Academy are
                all here, alongside University Hospital Sharjah and the Sharjah
                Library.
              </p>
              <p>
                That concentration means the moving calendar is academic. Demand
                spikes at the beginning and end of each semester, when thousands
                of people arrive or leave inside the same fortnight, and goes
                quiet in the middle. Month-end means nothing here.
              </p>
              <p>
                If your dates are flexible, moving a week either side of the
                changeover is cheaper and much easier to book.
              </p>
            </Stop>
            <Stop title="The loads are small and the jobs are short">
              <p>
                Property here is mostly studios and one-bedroom units in
                mid-rise buildings along the institute land and the main roads.
                The district is lower density than central Sharjah, so streets
                are quieter and access is generally easier.
              </p>
              <p>
                Small loads, short carries, quick jobs. The problem students run
                into is movers who will not take a job under a certain size, or
                who apply a whole-flat minimum to four boxes and a mattress. We
                quote by what is actually moving.
              </p>
            </Stop>
            <Stop title="Dormitories and residences have their own rules">
              <p>
                The University of Sharjah runs men&apos;s and women&apos;s
                dormitories, and there is a large purpose-built residence
                complex on the University City side of Aljada with around 2,600
                beds across ten five-storey buildings, running its own shuttle
                to the campuses every half hour.
              </p>
              <p>
                These buildings do not work like apartment towers. They have
                reception desks, access procedures, set delivery windows and in
                some cases restrictions on which entrance can be used. Tell us
                the residence name and we will arrange the slot before the day.
              </p>
            </Stop>
            <Stop title="Storage matters more here than anywhere else">
              <p>
                Students going home for the summer face a choice: pay rent on an
                empty room for three months, or move everything out and move it
                back in September. The second is almost always cheaper, and it
                only works if someone will store the things in between.
              </p>
              <p>
                We collect, inventory, wrap and store, then deliver to wherever
                you are living when you return. This is one of the main reasons
                people call us in this district.
              </p>
            </Stop>
            <Stop title="Faculty and staff are a different job">
              <p>
                Alongside the students, a significant share of the housing is
                taken by faculty, postgraduates and campus staff, including
                families. Rents here sit below neighbouring Aljada and below the
                older parts of Muwaileh, which keeps it attractive for staff
                households.
              </p>
              <p>
                Those are standard apartment moves, often with full packing for
                people arriving from abroad.
              </p>
            </Stop>
          </Stops>
        </Chapter>

        <Chapter
          id="which-parts-of-university-city-do-we-cover"
          title="Which parts of University City do we cover?"
        >
          <ul>
            <li>
              The mid-rise residential blocks along the main roads and the
              institute boundaries
            </li>
            <li>
              University of Sharjah men&apos;s and women&apos;s dormitories
            </li>
            <li>
              Purpose-built student accommodation, including the residence
              complex on the Aljada side
            </li>
            <li>Faculty and staff housing</li>
            <li>
              Campus offices, departments and library or laboratory relocations
            </li>
            <li>
              The adjacent{" "}
              <a href="/movers-and-packers-in-muweilah-sharjah/">Muweilah</a>{" "}
              blocks, where a lot of students actually live
            </li>
          </ul>
          <p>
            Neighbouring districts we also cover:{" "}
            <a href="/movers-and-packers-in-aljada-sharjah/">Aljada</a> ·{" "}
            <a href="/movers-and-packers-in-al-suyoh-sharjah/">Al Suyoh</a> ·{" "}
            <a href="/movers-and-packers-in-al-rahmaniya-sharjah/">
              Al Rahmaniya
            </a>
          </p>
        </Chapter>

        <Chapter
          id="what-services-do-we-provide-in-university-city"
          title="What services do we provide in University City?"
        >
          <SiteImage
            src="single-item-furniture-move.webp"
            alt="Movers transporting a single large item of furniture"
            ratio="3/2"
          />
          <Stops>
            <Stop title="Student room moves">
              <p>
                One room, moved properly. Boxes, mattress, desk, chair, small
                appliances. Two movers, a pickup, usually two to three hours.
                From around AED 250.
              </p>
            </Stop>
            <Stop title="Single item and part load moves">
              <p>
                A fridge, a mattress, a wardrobe, a desk. AED 140 to 240 for one
                large item.
              </p>
            </Stop>
            <Stop title="Summer and semester storage">
              <p>
                Collection, inventory, wrapping, covered storage and redelivery
                when you return. Priced by volume and duration.
              </p>
            </Stop>
            <Stop title="Apartment moves for faculty, staff and families">
              <p>
                Studios to three-bedroom flats. Full or partial packing,
                dismantling, transport, reassembly and placement.
              </p>
            </Stop>
            <Stop title="Packing and unpacking">
              <p>
                Particularly useful for staff arriving from abroad, or leaving
                and needing everything packed to travel.
              </p>
            </Stop>
            <Stop title="Furniture dismantling and reassembly">
              <p>
                Beds, wardrobes and desks apart before, back together after.
                Fittings bagged per item.
              </p>
            </Stop>
            <Stop title="Campus and departmental moves">
              <p>
                Offices, departments, laboratory and library relocations within
                or between the institutions, scheduled around teaching
                timetables.
              </p>
            </Stop>
          </Stops>
          <ContactStrip
            call="Ask about room moves and summer storage"
            whatsapp="Send your item list and dates"
          />
        </Chapter>

        <Chapter
          id="access-and-delivery-windows-in-university-city"
          title="Access and delivery windows in University City"
        >
          <p>
            This district has less paperwork than the tower districts and more
            process.
          </p>
          <p>
            <strong>Dormitories and student residences:</strong> no building NOC
            in the usual sense, but reception has to be informed, and most
            residences have set delivery and collection windows, a designated
            entrance and sometimes a lift or trolley booking. We arrange this
            once you give us the residence name.
          </p>
          <p>
            <strong>Residential blocks:</strong> a standard move-out NOC from
            building management, issued once SEWA and service charges are
            cleared, plus a service lift booking where there is one.
          </p>
          <p>
            <strong>Campus buildings:</strong> departmental or facilities
            approval, and scheduling around teaching hours. These usually run in
            the evening or between terms.
          </p>
          <p>
            Our side of any of these is the trade licence copy, truck plate
            numbers, crew details and the confirmed date and time.
          </p>
          <SiteImage
            src="secure-storage-facility-uae.webp"
            alt="Household furniture and boxes in a secure storage facility"
            ratio="3/2"
          />
        </Chapter>

        <Chapter
          id="how-much-do-movers-cost-in-university-city-sharjah"
          title="How much do movers cost in University City, Sharjah?"
          kind="price"
        >
          <DataTable caption="How much do movers cost in University City, Sharjah?: table 1">
            <thead>
              <tr>
                <th scope="col">Move</th>
                <th scope="col">Typical range</th>
                <th scope="col">Crew</th>
                <th scope="col">Time on site</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Single large item</th>
                <td>AED 140 – 240</td>
                <td>2 movers</td>
                <td>1 – 2 hours</td>
              </tr>
              <tr>
                <th scope="row">One student room</th>
                <td>AED 250 – 500</td>
                <td>2 movers</td>
                <td>2 – 3 hours</td>
              </tr>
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
                <th scope="row">Summer storage, one room</th>
                <td>From AED 200 per month</td>
                <td>—</td>
                <td>—</td>
              </tr>
              <tr>
                <th scope="row">Campus office or department</th>
                <td>AED 900 – 5,000</td>
                <td>3 – 4 movers</td>
                <td>4 – 9 hours</td>
              </tr>
            </tbody>
          </DataTable>
          <p>
            Planning ranges, not a fixed quote. The figure we put in writing
            after a free survey is the figure you pay. Storage is priced by
            volume and duration, so send a photo of what you want stored and we
            will give you a monthly figure.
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
            call="Ask about University City moving prices"
            whatsapp="Share your room or flat size"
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
            <Stop title="Affordable moving in University City without the usual trade-offs">
              <p>
                This is a student district and the budget is real, so the honest
                advice is specific. Move a week either side of the semester
                changeover rather than in it. Pack your own boxes and take
                transport only. Share a pickup with a flatmate moving the same
                day and split the cost — tell us and we will quote it as one
                job. Store over the summer instead of paying three months of
                rent on an empty room.
              </p>
              <p>
                What will not help: a quote that does not mention the stairs in
                your block, or a mover who takes the booking and then cancels
                when a bigger job comes in during changeover week.
              </p>
            </Stop>
          </Stops>
        </Chapter>

        <Chapter
          id="our-moving-process-in-university-city"
          title="Our moving process in University City"
        >
          <ol>
            <li>
              <strong>Free quote</strong> — tell us the residence or building,
              the floor, what is moving and the date. A photo of the pile is
              enough for a small job.
            </li>
            <li>
              <strong>Written quote</strong> — itemised, including the stair
              carry if your block has no lift.
            </li>
            <li>
              <strong>Access arranged</strong> — reception delivery window, lift
              or trolley booking, or building NOC, depending on where you are.
            </li>
            <li>
              <strong>Packing and protection</strong> — materials supplied if
              packing is in scope.
            </li>
            <li>
              <strong>Loading and transport</strong> — loaded, driven, unloaded.
              Most jobs finish inside three hours.
            </li>
            <li>
              <strong>Placement and check</strong> — furniture reassembled,
              boxes in the right room, checked with you.
            </li>
          </ol>
        </Chapter>

        <Chapter
          id="common-problems-in-university-city-and-how-to-avoid-them"
          title="Common problems in University City and how to avoid them"
        >
          <Stops>
            <Stop title="Everyone is moving the same week">
              <p>
                Changeover weeks book out. Two to three weeks&apos; notice, or
                shift your date by a week.
              </p>
            </Stop>
            <Stop title="The mover would not take a small job">
              <p>Ours is sized for it. Two movers and a pickup.</p>
            </Stop>
            <Stop title="Reception would not let the crew in">
              <p>
                Residences have set delivery windows and designated entrances.
                Give us the residence name and we will arrange it in advance.
              </p>
            </Stop>
            <Stop title="Storage was arranged too late">
              <p>
                Summer storage slots fill in the last two weeks of term. Book
                before you sit your final exam, not after.
              </p>
            </Stop>
            <Stop title="The block turned out to have no lift">
              <p>Some mid-rise blocks here do not. Tell us your floor.</p>
            </Stop>
          </Stops>
          <ContactStrip
            call="Confirm your access and delivery window"
            whatsapp="Send your building and gate details"
          />
        </Chapter>

        <Chapter
          id="why-choose-diamond-movers-and-packers-in-university-city"
          title="Why choose Diamond Movers and Packers in University City"
        >
          <ul>
            <li>
              <strong>We take small jobs seriously.</strong> One room, two
              movers, a proper price — not a whole-flat minimum applied to four
              boxes.
            </li>
            <li>
              <strong>We store between semesters</strong> and deliver to
              wherever you live next.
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
          id="what-university-city-customers-say"
          title="What University City customers say"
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
          id="frequently-asked-questions-about-movers-in-university-city"
          title="Frequently asked questions about movers in University City"
          kind="faq"
        >
          <FaqList>
            <Faq question="How much does a student move in University City cost?">
              <p>
                A single room with a few boxes, a mattress and a desk is usually
                AED 250 to 500. One large item on its own is AED 140 to 240. A
                studio or one-bedroom flat runs AED 650 to 1,650. These are
                small jobs and we price them as small jobs rather than applying
                a minimum whole-flat charge.
              </p>
            </Faq>
            <Faq question="Can you store my things over the summer?">
              <p>
                Yes, and it is one of the main things we do here. If you are
                going home between semesters, we collect, inventory and wrap
                your belongings, store them covered, and deliver them to your
                new room or flat when you return. It is usually cheaper than
                paying rent on an empty room through the summer.
              </p>
            </Faq>
            <Faq question="Do you move single rooms rather than whole flats?">
              <p>
                Yes. Most of our University City work is one room — boxes, a
                mattress, a desk, a chair, maybe a small fridge. We bring two
                movers and a pickup, which is the right size for the job. You do
                not need to find flatmates to share a truck with.
              </p>
            </Faq>
            <Faq question="When is the busiest time to move in University City?">
              <p>
                The academic calendar, not month-end. Demand spikes at the start
                and end of each semester, when thousands of students arrive and
                leave within the same two weeks. If your dates are flexible,
                moving a week either side of the changeover is cheaper and far
                easier to book.
              </p>
            </Faq>
            <Faq question="Do you move faculty and staff families?">
              <p>
                Yes. A good share of University City&apos;s housing is taken by
                faculty, postgraduates and campus staff, including families in
                the mid-rise blocks along the main roads. Those are standard
                apartment moves, and we handle full packing for people
                relocating from abroad who arrive with nothing unpacked.
              </p>
            </Faq>
            <Faq question="Can you deliver to the dormitories and student accommodation?">
              <p>
                Yes. We deliver into the university dormitories and the
                purpose-built accommodation nearby, including the large
                residence complex on the University City side of Aljada. These
                buildings have their own reception and access procedures and set
                delivery windows, so tell us the residence name and we will
                arrange the slot.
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
            <Faq question="How much notice do you need for a University City move?">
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
            <Faq question="Can you move me from University City to Dubai or another emirate?">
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
            <Faq question="How do I get a quote for a University City move?">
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
                label: "Muweilah",
                href: "/movers-and-packers-in-muweilah-sharjah/",
              },
              {
                label: "Aljada",
                href: "/movers-and-packers-in-aljada-sharjah/",
              },
              {
                label: "Al Suyoh",
                href: "/movers-and-packers-in-al-suyoh-sharjah/",
              },
              {
                label: "Al Rahmaniya",
                href: "/movers-and-packers-in-al-rahmaniya-sharjah/",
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
            call="Book your University City move"
            whatsapp="Request your written University City quote"
          />
        </Chapter>
      </AreaPage>
      <JsonLd data={schema} />
    </>
  );
}
