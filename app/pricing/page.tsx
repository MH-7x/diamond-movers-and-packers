import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { DataTable } from "@/components/DataTable";
import { Faq, FaqList } from "@/components/FaqList";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { Header } from "@/components/Header";
import { HoursContact } from "@/components/HoursContact";
import { JsonLd } from "@/components/JsonLd";
import { PriceRow, PriceTable } from "@/components/PriceTable";
import { Section } from "@/components/Section";
import { whatsappUrl } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata";
import { schema } from "./schema";

const path = "/pricing/";

export const metadata = pageMetadata({
  title: "Moving Prices in Dubai | Diamond Movers and Packers",
  description:
    "As a planning guide, most Dubai moves fall between AED 650 and AED 6,500. Your price is confirmed in writing after a free survey.",
  path,
});

/** Split row: package name, what you get, and the call to action. */
function Package({
  name,
  bestFor,
  featured = false,
  children,
}: {
  name: string;
  bestFor: string;
  featured?: boolean;
  children: React.ReactNode;
}) {
  return (
    <li
      className={`grid items-center gap-5 rounded-card border p-5 md:grid-cols-[14rem_1fr_auto] md:p-7 ${
        featured ? "border-primary bg-soft" : "border-line bg-white"
      }`}
    >
      <div>
        <h3 className="text-2xl">{name}</h3>
        <p className="mt-2 text-sm font-semibold">Best for: {bestFor}</p>
      </div>
      <ul className="grid gap-x-6 sm:grid-cols-2">{children}</ul>
      <a
        href={whatsappUrl}
        className={`btn ${featured ? "btn-dark" : "btn-primary"}`}
      >
        Get a Free Quote<span className="sr-only"> for {name}</span>
      </a>
    </li>
  );
}

const tick =
  "relative py-1 pl-6 before:absolute before:top-[0.6rem] before:left-1 before:h-3 before:w-1.5 before:rotate-45 before:border-r-3 before:border-b-3 before:border-ink";

export default function Page({ searchParams }: PageProps<"/pricing">) {
  return (
    <>
      <Header quoteHref="#quote" />
      <main id="main">
        <div className="bg-black text-white [--focus:var(--color-accent)]">
          <div className="wrap pb-12">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Pricing", href: path },
              ]}
            />
            <div className="mt-3 max-w-3xl">
              <h1>Affordable Moving Prices in Dubai</h1>
              <p className="mt-4 text-lg">
                Moving costs can vary depending on the size and complexity of
                the relocation. The goal is not simply to find the cheapest
                option but to receive reliable service that protects your
                belongings and avoids unexpected expenses. As a planning guide,
                most Dubai moves fall between AED 650 and AED 6,500, with larger
                villas and offices above that. Your final Diamond price is
                confirmed in writing after a free survey — the ranges below are
                not a fixed quote.
              </p>
              <CtaBand trust={false} className="mt-6" />
            </div>
          </div>
        </div>

        <Section labelledBy="bands-title">
          <h2 id="bands-title">Typical price by property</h2>
          <div className="mt-6 overflow-hidden rounded-card border border-line max-sm:px-4">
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
                name="Single item / part load"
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
          <div className="mt-9 max-w-2xl">
            <h3 className="mb-4">Dubai ↔ Sharjah</h3>
            <DataTable caption="Dubai to Sharjah moving prices">
              <thead>
                <tr>
                  <th scope="col">Move type</th>
                  <th scope="col">Typical price</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">1-bedroom</th>
                  <td>AED 1,100 – 1,700</td>
                </tr>
                <tr>
                  <th scope="row">2-bedroom</th>
                  <td>AED 1,800 – 2,900</td>
                </tr>
              </tbody>
            </DataTable>
          </div>
        </Section>

        <Section labelledBy="packages-title" tone="soft">
          <h2 id="packages-title">Which packages we offer</h2>
          <ul className="mt-6 grid gap-4">
            <Package
              name="Transport only"
              bestFor="You have packed your own boxes"
            >
              <li className={tick}>Truck</li>
              <li className={tick}>Crew</li>
              <li className={tick}>Blanket wrapping</li>
              <li className={tick}>Loading</li>
              <li className={tick}>Transport</li>
              <li className={tick}>Unloading</li>
            </Package>
            <Package name="Packing and moving" bestFor="Most moves" featured>
              <li className={tick}>Transport only</li>
              <li className={tick}>All packing materials</li>
              <li className={tick}>Fragile packing</li>
              <li className={tick}>Dismantling and reassembly</li>
            </Package>
            <Package
              name="Full service"
              bestFor="Short notice, or you are at work during the move"
            >
              <li className={tick}>Packing and moving</li>
              <li className={tick}>Unpacking</li>
              <li className={tick}>Room setup</li>
              <li className={tick}>AC uninstall and reinstall</li>
              <li className={tick}>Packing waste taken away</li>
            </Package>
          </ul>
        </Section>

        <Section labelledBy="includes-title">
          <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div className="overflow-hidden rounded-card border border-line">
              <h2 id="includes-title" className="on-dark p-5 text-xl">
                What every Diamond move includes
              </h2>
              <ul className="check-list px-5 pb-2 [&>li:first-child]:border-t-0">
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
              <h2 className="on-dark p-5 text-xl">
                What sits outside our price
              </h2>
              <ul className="check-list dash-list px-5 pb-2 [&>li:first-child]:border-t-0">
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
          <HoursContact lead="Available" className="mt-9" />
        </Section>

        <Section labelledBy="factors-title" tone="soft">
          <div className="grid gap-9 lg:grid-cols-2">
            <div>
              <h2 id="factors-title">Factors That Affect Moving Costs</h2>
              <p className="mt-4">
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
            <QuoteForm
              searchParams={searchParams}
              returnTo={path}
              className="self-start"
            />
          </div>
        </Section>

        <Section labelledBy="faq-title">
          <div className="mx-auto max-w-3xl">
            <h2 id="faq-title" className="mb-6">
              FAQs
            </h2>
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
              <Faq question="How Much Does Apartment Moving Cost In Dubai?">
                <p>
                  An apartment move in Dubai, transport only, typically costs
                  AED 650–1,100 for a studio, AED 1,000–1,800 for a 1-bedroom,
                  AED 1,800–3,000 for a 2-bedroom, and AED 2,800–4,500 for a
                  3-bedroom. With full packing, add AED 300–1,500 depending on
                  size. The exact price is confirmed after a free survey.
                </p>
              </Faq>
              <Faq question="How Much Does Villa Moving Cost In Dubai?">
                <p>
                  A villa move in Dubai typically costs AED 3,200–5,500 for a
                  3-bedroom villa before packing, AED 4,500–6,500 for a
                  4-bedroom villa before packing, and AED 6,500–9,000 for a
                  5-bedroom villa before packing. With full packing, add roughly
                  30–50%. The exact price is confirmed after a free survey that
                  includes the garage, storeroom, and garden.
                </p>
              </Faq>
              <Faq question="How Much Does Office Moving Cost In Dubai?">
                <p>
                  A small office typically costs AED 900–2,300, a medium office
                  AED 4,500–9,000 in standard hours, and a large office AED
                  6,000–15,000. Multi-floor offices are quoted only after a
                  survey. Send your workstation count, floor, building hours,
                  and IT list for an exact written quote.
                </p>
              </Faq>
            </FaqList>
          </div>
        </Section>
      </main>
      <JsonLd data={schema} />
    </>
  );
}
