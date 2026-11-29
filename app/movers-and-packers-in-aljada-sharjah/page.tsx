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

const path = "/movers-and-packers-in-aljada-sharjah/";

export const metadata = pageMetadata({
  title: "Movers and Packers in Aljada Sharjah | Diamond",
  description:
    "Need movers and packers in Aljada Sharjah? We know the permit portals and loading bays in Sarab, Areej, Misk and every district. Fixed written quote.",
  path,
  image: {
    url: "/images/movers-in-aljada-sharjah.webp",
    alt: "Movers handling an apartment move in a managed community in Aljada",
  },
});

export default function Page({
  searchParams,
}: PageProps<"/movers-and-packers-in-aljada-sharjah">) {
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
          { label: "Aljada", href: "/movers-and-packers-in-aljada-sharjah/" },
        ]}
        title="Movers in Aljada Sharjah – Permits, Lift Slots and Loading Bays Arranged"
        image={{
          src: "movers-in-aljada-sharjah.webp",
          alt: "Movers handling an apartment move in a managed community in Aljada",
          ratio: "3/2",
        }}
        intro={
          <>
            <p>
              Aljada runs properly. Service lifts work, loading bays are marked,
              routes are clear and time slots are kept. The catch is that none
              of it happens without a permit from the owners association, and
              the permit will not be issued on the morning of your move.
            </p>
            <p>
              We know which district needs what, we submit our side of the
              paperwork, and we book the lift and the bay together rather than
              one and then the other.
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
              <a href="#what-is-the-fastest-way-to-move-in-aljada">
                What is the fastest way to move in Aljada?
              </a>
            </li>
            <li>
              <a href="#why-is-moving-in-aljada-different-from-elsewhere-in-sharjah">
                Why is moving in Aljada different from elsewhere in Sharjah?
              </a>
            </li>
            <li>
              <a href="#which-parts-of-aljada-do-we-cover">
                Which parts of Aljada do we cover?
              </a>
            </li>
            <li>
              <a href="#what-services-do-we-provide-in-aljada">
                What services do we provide in Aljada?
              </a>
            </li>
            <li>
              <a href="#permits-lift-slots-and-loading-bays-in-aljada">
                Permits, lift slots and loading bays in Aljada
              </a>
            </li>
            <li>
              <a href="#how-much-do-movers-cost-in-aljada-sharjah">
                How much do movers cost in Aljada, Sharjah?
              </a>
            </li>
            <li>
              <a href="#what-our-quote-includes">What our quote includes</a>
            </li>
            <li>
              <a href="#our-moving-process-in-aljada">
                Our moving process in Aljada
              </a>
            </li>
            <li>
              <a href="#common-problems-in-aljada-and-how-to-avoid-them">
                Common problems in Aljada and how to avoid them
              </a>
            </li>
            <li>
              <a href="#why-choose-diamond-movers-and-packers-in-aljada">
                Why choose Diamond Movers and Packers in Aljada
              </a>
            </li>
            <li>
              <a href="#what-aljada-customers-say">What Aljada customers say</a>
            </li>
            <li>
              <a href="#frequently-asked-questions-about-movers-in-aljada">
                Frequently asked questions about movers in Aljada
              </a>
            </li>
          </>
        }
      >
        <Chapter
          id="what-is-the-fastest-way-to-move-in-aljada"
          title="What is the fastest way to move in Aljada?"
        >
          <p>
            Apply for the permit a week to ten days out, tell us which district
            you are in, and let us book the lift and the loading bay in the same
            conversation with management.
          </p>
          <p>
            In an older Sharjah building, a move can sometimes be arranged in a
            day. In Aljada it cannot, and the reason is also why it goes
            smoothly once arranged: everything is scheduled.
          </p>
          <Stops>
            <Stop title="What does an Aljada move actually involve?">
              <p>
                A one or two-bedroom apartment takes three to six hours door to
                door. A Sarab or Anber townhouse runs six to nine. Because the
                access infrastructure is reliable, Aljada moves land closer to
                their estimate than moves in the older districts — the variable
                is the permit, not the building.
              </p>
            </Stop>
          </Stops>
          <ContactStrip call="Tell us your Aljada district and building" />
        </Chapter>

        <Chapter
          id="why-is-moving-in-aljada-different-from-elsewhere-in-sharjah"
          title="Why is moving in Aljada different from elsewhere in Sharjah?"
        >
          <Stops>
            <Stop title="It is a managed community, with managed-community paperwork">
              <p>
                Aljada is the largest mixed-use master community in Sharjah,
                launched by Arada in 2017 and built out across roughly 2.2
                square kilometres. It sits in Muwaileh at the intersection of
                Sheikh Mohammed bin Zayed Road and the Al Dhaid road, minutes
                from University City and the airport, and it is marketed as the
                downtown of new Sharjah.
              </p>
              <p>
                Moves here go through the owners association or the district
                management office, not through an individual landlord. Expect to
                submit ID, your tenancy or title document and the mover&apos;s
                details together, then receive an approved window, a lift slot
                and an allocated loading bay. Many districts will not issue a
                move-in permit until the tenancy is registered first.
              </p>
              <p>
                That is more process than an older building. It is also why the
                lift is actually free when you arrive.
              </p>
            </Stop>
            <Stop title="The districts are not interchangeable">
              <p>
                Aljada is built in named districts and clusters, each with its
                own management and its own quirks:
              </p>
              <ul>
                <li>
                  <strong>Sarab</strong> — townhouses and semi-detached villas,
                  handed over from late 2021. Garden furniture, multi-floor
                  carries, gate access rather than lift booking.
                </li>
                <li>
                  <strong>Anber</strong> — villas and townhouses near the centre
                  of the development.
                </li>
                <li>
                  <strong>Areej</strong> and <strong>Rehan</strong> — apartment
                  buildings from the first phase, now well established.
                </li>
                <li>
                  <strong>Misk</strong> — family apartments with generous
                  interiors.
                </li>
                <li>
                  <strong>Naseej District</strong>,{" "}
                  <strong>East Village</strong>, <strong>The Boulevard</strong>,{" "}
                  <strong>The Gate</strong>, <strong>The Riff</strong> and{" "}
                  <strong>Tiraz</strong> — apartment clusters at varying stages,
                  with the boulevard retail frontage.
                </li>
                <li>
                  <strong>Vida Residences</strong> — branded apartments with
                  their own management standards.
                </li>
                <li>
                  <strong>Student accommodation</strong> on the University City
                  side, around 2,600 beds across ten five-storey buildings, with
                  reception-controlled delivery windows.
                </li>
              </ul>
              <p>
                A mover who treats Aljada as one address will get the wrong
                permit. Tell us the district.
              </p>
            </Stop>
            <Stop title="The boulevard changes the truck plan">
              <p>
                Aljada is designed to be walked, with a retail boulevard running
                about 4.4 kilometres through it and the Madar leisure
                destination at its centre. Pedestrian-first design is pleasant
                to live in and means vehicle access to building entrances is
                deliberately limited.
              </p>
              <p>
                Loading bays are marked and allocated, and we use the allocated
                one rather than pulling up at the nearest door. On a busy
                weekend near the boulevard, that allocation is the only thing
                standing between you and a long carry.
              </p>
            </Stop>
            <Stop title="Handovers are still running, so first occupancy is common">
              <p>
                Aljada has been handing over in phases for several years and
                still has projects completing, with more due over the next
                couple of years. A large share of our work here is people moving
                into a property nobody has lived in, often with showroom
                deliveries arriving the same week.
              </p>
              <p>
                New finishes mark easily. Floor runners, door-frame padding and
                lift protection go in before anything is carried, and we
                assemble flat-packed furniture alongside reassembling yours.
              </p>
            </Stop>
            <Stop title="Students and families in the same community">
              <p>
                The student residence on the University City side generates
                small, frequent moves that cluster around the semester
                changeover rather than month-end. The apartment and villa
                districts move on the normal tenancy cycle. Both happen here,
                and they need different crew sizes and different booking lead
                times.
              </p>
            </Stop>
          </Stops>
        </Chapter>

        <Chapter
          id="which-parts-of-aljada-do-we-cover"
          title="Which parts of Aljada do we cover?"
        >
          <p>
            All districts, including Sarab, Anber, Areej Apartments, Rehan
            Apartments, Misk Apartments, Naseej District, East Village, The
            Boulevard, The Gate and The Gate 2, The Riff, Tiraz, Vida Residences
            and the student accommodation on the University City side.
          </p>
          <p>
            Neighbouring districts we also cover:{" "}
            <a href="/movers-and-packers-in-muweilah-sharjah/">Muweilah</a> ·{" "}
            <a href="/movers-and-packers-in-university-city-sharjah/">
              University City
            </a>{" "}
            · <a href="/movers-and-packers-in-al-suyoh-sharjah/">Al Suyoh</a> ·{" "}
            <a href="/movers-and-packers-in-tilal-city-sharjah/">Tilal City</a>
          </p>
        </Chapter>

        <Chapter
          id="what-services-do-we-provide-in-aljada"
          title="What services do we provide in Aljada?"
        >
          <SiteImage
            src="movers-loading-service-elevator.webp"
            alt="Movers loading wrapped furniture into a building service elevator"
            ratio="3/2"
          />
          <Stops>
            <Stop title="Apartment moving">
              <p>
                Studios to four-bedroom flats and lofts across the apartment
                districts. Packing, dismantling, lift and bay coordination,
                transport, reassembly and placement.
              </p>
            </Stop>
            <Stop title="Townhouse and villa moving in Sarab and Anber">
              <p>
                Two to four-bedroom townhouses and semi-detached villas. Larger
                crew, garden and terrace furniture, multi-floor carries, gate
                access.
              </p>
            </Stop>
            <Stop title="First occupancy move-ins">
              <p>
                New-finish protection, coordination with showroom deliveries,
                and assembly of flat-packed furniture alongside reassembly of
                your own.
              </p>
            </Stop>
            <Stop title="Student accommodation moves">
              <p>
                Single rooms and part loads into and out of the residence
                buildings, with reception delivery windows arranged. From around
                AED 250.
              </p>
            </Stop>
            <Stop title="Packing and unpacking">
              <p>Full or partial, with materials supplied.</p>
            </Stop>
            <Stop title="Furniture dismantling and reassembly">
              <p>
                Beds, wardrobes, dining tables, shelving and desks. Fittings
                bagged per item.
              </p>
            </Stop>
            <Stop title="Storage">
              <p>
                Short and long term, including over the summer for students and
                for handover gaps.
              </p>
            </Stop>
          </Stops>
          <ContactStrip
            call="Plan your Aljada moving service"
            whatsapp="Send your unit type and district"
          />
        </Chapter>

        <Chapter
          id="permits-lift-slots-and-loading-bays-in-aljada"
          title="Permits, lift slots and loading bays in Aljada"
        >
          <p>
            This is the section that matters most on this page, because it is
            where Aljada moves succeed or fail.
          </p>
          <p>
            <strong>The permit.</strong> Applied for through the owners
            association or district management office, usually needing your ID,
            tenancy contract or title document, the exact move date and time,
            and the moving company&apos;s trade licence, truck plate numbers and
            crew details. Approval comes back as a defined window.
          </p>
          <p>
            <strong>Registration first.</strong> Many districts will not issue a
            move-in permit until the new tenancy is registered, which chains the
            permit to your paperwork timeline rather than your preferred date.
          </p>
          <p>
            <strong>The service lift.</strong> Booked separately in the
            apartment districts, usually as a two to three hour slot. In Aljada
            these bookings are generally honoured, which is the upside of the
            process.
          </p>
          <p>
            <strong>The loading bay.</strong> Allocated, not assumed. Because
            the community is pedestrian-first with a long retail boulevard, you
            cannot simply park at the entrance. We book the bay at the same time
            as the lift.
          </p>
          <p>
            <strong>Gate access</strong> applies instead of a lift booking in
            Sarab and Anber.
          </p>
          <p>
            Our side of all of this is the trade licence copy, truck plate
            numbers, crew details and the confirmed date and time. The permit is
            issued in your name, so you or your agent applies for it.
          </p>
          <SiteImage
            src="villa-relocation-uae.webp"
            alt="Movers relocating furniture from a large family villa"
            ratio="3/2"
          />
        </Chapter>

        <Chapter
          id="how-much-do-movers-cost-in-aljada-sharjah"
          title="How much do movers cost in Aljada, Sharjah?"
          kind="price"
        >
          <DataTable caption="How much do movers cost in Aljada, Sharjah?: table 1">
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
                <th scope="row">Student room or part load</th>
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
                <th scope="row">3 bedrooms or loft</th>
                <td>AED 2,000 – 4,200</td>
                <td>3 – 4 movers</td>
                <td>5 – 8 hours</td>
              </tr>
              <tr>
                <th scope="row">Sarab or Anber townhouse</th>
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
                <th scope="row">First occupancy, assembly only</th>
                <td>AED 600 – 2,000</td>
                <td>2 – 3 movers</td>
                <td>3 – 6 hours</td>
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
            after a free survey is the figure you pay.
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
            call="Ask about your Aljada moving cost"
            whatsapp="Share your unit details for a quote"
          />
        </Chapter>

        <Chapter id="what-our-quote-includes" title="What our quote includes">
          <SiteImage
            src="room-protection-floor-and-door-covers.webp"
            alt="Floor runners and door protectors fitted before a move begins"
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
            <Stop title="Affordable moving in Aljada without the usual trade-offs">
              <p>
                Pack your own boxes and take transport only. Move mid-week and
                mid-month, and if you are in the student residence, avoid the
                changeover fortnight. Coordinate showroom deliveries for the
                same day as the move so one crew covers both. Book the permit
                early, because a rushed permit application is the one thing here
                that genuinely costs money in lost time.
              </p>
              <p>
                What we will not do is quote low and then add the assembly, the
                garden or the air conditioners once the crew is on site.
              </p>
            </Stop>
          </Stops>
        </Chapter>

        <Chapter
          id="our-moving-process-in-aljada"
          title="Our moving process in Aljada"
        >
          <ol>
            <li>
              <strong>Free quote</strong> — tell us the district, the building
              or unit, the floor, the property size, the destination and the
              date.
            </li>
            <li>
              <strong>Survey and written quote</strong> — we check the unit, the
              lift, the corridor and the allocated bay, then put an itemised
              price in writing.
            </li>
            <li>
              <strong>Permit and bookings</strong> — our licence, plates and
              crew details submitted for your permit; service lift slot and
              loading bay booked together, or gate access arranged for Sarab and
              Anber.
            </li>
            <li>
              <strong>Protection and packing</strong> — runners, door-frame and
              lift padding fitted, materials delivered, furniture dismantled and
              wrapped.
            </li>
            <li>
              <strong>Loading and transport</strong> — loaded from the allocated
              bay in planned order.
            </li>
            <li>
              <strong>Assembly, placement and walk-through</strong> — furniture
              reassembled, new flat-pack assembled, boxes delivered by room,
              then checked with you.
            </li>
          </ol>
        </Chapter>

        <Chapter
          id="common-problems-in-aljada-and-how-to-avoid-them"
          title="Common problems in Aljada and how to avoid them"
        >
          <Stops>
            <Stop title="The permit was not approved in time">
              <p>
                The single biggest cause of a cancelled Aljada move. Apply a
                week to ten days out, and sooner if the tenancy still needs
                registering.
              </p>
            </Stop>
            <Stop title="The loading bay was not allocated">
              <p>
                Pedestrian-first design means you cannot park at the door. Book
                the bay with the lift.
              </p>
            </Stop>
            <Stop title="The wrong district process was followed">
              <p>
                Sarab needs gate access, Areej needs a lift slot. They are not
                the same application.
              </p>
            </Stop>
            <Stop title="New flooring was marked on a handover move">
              <p>
                Protection goes down before the first item. Standard on every
                first-occupancy job.
              </p>
            </Stop>
            <Stop title="The student changeover fortnight was full">
              <p>
                Residence moves cluster around semester dates. Book two to three
                weeks ahead in those weeks.
              </p>
            </Stop>
          </Stops>
          <ContactStrip
            call="Sort your permit and lift slot early"
            whatsapp="Send your move date and building name"
          />
        </Chapter>

        <Chapter
          id="why-choose-diamond-movers-and-packers-in-aljada"
          title="Why choose Diamond Movers and Packers in Aljada"
        >
          <ul>
            <li>
              <strong>We know the district-by-district process.</strong> Sarab,
              Areej, Misk and the residence buildings do not share one
              procedure.
            </li>
            <li>
              <strong>We book the lift and the loading bay together.</strong>{" "}
              The step most movers split, and then lose an hour to.
            </li>
            <li>
              <strong>We are based in Sharjah</strong>, on Al Around Street in
              Al Naba&apos;a, a short drive from Aljada.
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
          id="what-aljada-customers-say"
          title="What Aljada customers say"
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
          id="frequently-asked-questions-about-movers-in-aljada"
          title="Frequently asked questions about movers in Aljada"
          kind="faq"
        >
          <FaqList>
            <Faq question="How much does a move in Aljada cost?">
              <p>
                A studio usually falls between AED 650 and 1,100, a 1-bedroom
                between AED 850 and 1,650, and a 2-bedroom between AED 1,400 and
                2,700. A Sarab or Anber townhouse or villa runs AED 3,200 to
                7,000 depending on size. We confirm the figure in writing after
                a free survey.
              </p>
            </Faq>
            <Faq question="What permit do I need to move in Aljada?">
              <p>
                Aljada is a managed community, so the move goes through the
                owners association or management office rather than an
                individual landlord. You will typically need a move-in or
                move-out permit, a booked service lift slot and an allocated
                loading bay, with ID, your tenancy or title document and the
                mover&apos;s details submitted together. Many districts will not
                issue the move-in permit until the tenancy is registered.
              </p>
            </Faq>
            <Faq question="Which Aljada districts do you cover?">
              <p>
                All of them — Sarab, Anber, Areej Apartments, Rehan Apartments,
                Misk Apartments, Naseej District, East Village, The Boulevard,
                The Gate, The Riff, Tiraz and the Vida Residences, plus the
                student accommodation on the University City side. The permit
                process differs slightly between districts, so tell us which one
                you are in.
              </p>
            </Faq>
            <Faq question="Is Aljada easier to move in than older parts of Sharjah?">
              <p>
                Generally yes, once the permit is in place. Aljada was built as
                a planned community, so service lifts work, loading bays are
                marked, routes are clear and time slots are respected. The
                trade-off is that the paperwork is stricter — you cannot simply
                turn up and start loading the way you often can in an older
                building.
              </p>
            </Faq>
            <Faq question="Do you handle first occupancy moves in Aljada?">
              <p>
                Yes. Aljada has been handing over in phases since 2021 and still
                has projects completing, so a lot of our work here is people
                moving into a home nobody has lived in. We protect new flooring
                and door frames before anything comes through and we assemble
                flat-packed furniture alongside reassembling your own.
              </p>
            </Faq>
            <Faq question="Can you move into the student accommodation?">
              <p>
                Yes. The purpose-built student residence on the University City
                side of Aljada has around 2,600 beds across ten buildings, with
                its own reception and set delivery windows. Tell us the building
                and we will arrange the slot. Single rooms and part loads are
                priced as small jobs, from around AED 250.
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
            <Faq question="How much notice do you need for an Aljada move?">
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
            <Faq question="Can you move me from Aljada to Dubai or another emirate?">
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
            <Faq question="How do I get a quote for an Aljada move?">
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
                label: "University City",
                href: "/movers-and-packers-in-university-city-sharjah/",
              },
              {
                label: "Al Suyoh",
                href: "/movers-and-packers-in-al-suyoh-sharjah/",
              },
              {
                label: "Tilal City",
                href: "/movers-and-packers-in-tilal-city-sharjah/",
              },
              {
                label: "Al Rahmaniya",
                href: "/movers-and-packers-in-al-rahmaniya-sharjah/",
              },
              {
                label: "All Sharjah areas",
                href: "/movers-and-packers-in-sharjah/",
              },
            ]}
          />
          <ContactStrip
            call="Book your Aljada move"
            whatsapp="Request your written Aljada quote"
          />
        </Chapter>
      </AreaPage>
      <JsonLd data={schema} />
    </>
  );
}
