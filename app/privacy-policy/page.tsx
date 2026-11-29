import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { telUrl } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site-config";
import { schema } from "./schema";

const path = "/privacy-policy/";

export const metadata = pageMetadata({
  title: "Privacy Policy | Diamond Movers and Packers",
  description:
    "How Diamond Movers and Packers collects, uses and protects the personal information you share when requesting a moving quote or service.",
  path,
});

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <div className="bg-soft">
          <div className="wrap pb-9">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Privacy Policy", href: path },
              ]}
            />
            <h1 className="mt-3">Privacy Policy</h1>
            <div className="legal-intro">
              <p>
                At <a href="/">Diamond Movers and Packers</a>, we respect your
                privacy and are committed to protecting the personal information
                you share with us. This Privacy Policy explains how we collect,
                use, store, and protect your information when you visit our
                website, request a quote, contact our team, or use our moving,
                packing, storage, and cargo services.
              </p>
              <p>
                This Privacy Policy is designed in accordance with applicable
                privacy and data protection requirements, including the UAE
                Personal Data Protection Law (Federal Decree-Law No. 45 of
                2021), where applicable.
              </p>
            </div>
          </div>
        </div>

        <div className="wrap legal">
          <nav aria-label="On this page" className="legal-contents">
            <ul>
              <li>
                <a href="#glance">Privacy at a Glance</a>
              </li>
              <li>
                <a href="#collect">Information We Collect</a>
              </li>
              <li>
                <a href="#use">How We Use Your Information</a>
              </li>
              <li>
                <a href="#cookies">Cookies and Website Analytics</a>
              </li>
              <li>
                <a href="#protect">How We Protect Your Information</a>
              </li>
              <li>
                <a href="#share">When We Share Information</a>
              </li>
              <li>
                <a href="#third-party">Third-Party Services</a>
              </li>
              <li>
                <a href="#transfers">International Transfers</a>
              </li>
              <li>
                <a href="#retention">Data Retention</a>
              </li>
              <li>
                <a href="#rights">Your Privacy Rights</a>
              </li>
              <li>
                <a href="#children">Children’s Privacy</a>
              </li>
              <li>
                <a href="#updates">Updates to This Privacy Policy</a>
              </li>
              <li>
                <a href="#contact-us">Contact Us</a>
              </li>
            </ul>
          </nav>

          <article className="legal-body">
            {/* The content places this first heading one level below the title */}
            <h2 id="glance">Privacy at a Glance</h2>
            <p>
              We collect only the information needed to provide our services,
              respond to inquiries, process bookings, and improve customer
              experience. We do not sell or rent customer information to third
              parties.
            </p>

            <h2 id="collect">Information We Collect</h2>
            <p>We may collect information when you:</p>
            <ul>
              <li>Request a moving quote</li>
              <li>Contact us by phone, email, WhatsApp, or contact form</li>
              <li>Book a moving, storage, or cargo service</li>
              <li>Submit an inquiry through our website</li>
              <li>Communicate with our customer support team</li>
            </ul>
            <p>The information collected may include:</p>
            <ul>
              <li>Full Name</li>
              <li>Phone Number</li>
              <li>Email Address</li>
              <li>Pickup Address</li>
              <li>Delivery Address</li>
              <li>Moving Date</li>
              <li>Service Requirements</li>
              <li>Inventory Details</li>
              <li>Photos or videos of items shared for quotation purposes</li>
              <li>Any information you voluntarily provide</li>
            </ul>
            <p>
              We may also collect certain technical information automatically,
              including:
            </p>
            <ul>
              <li>IP Address</li>
              <li>Browser Type</li>
              <li>Device Information</li>
              <li>Website Usage Data</li>
              <li>Cookies and Analytics Information</li>
            </ul>

            <h2 id="use">How We Use Your Information</h2>
            <p>We use your information to:</p>
            <ul>
              <li>Prepare and provide quotations</li>
              <li>Schedule moving, storage, and cargo services</li>
              <li>Communicate with you regarding your booking</li>
              <li>Send service reminders and updates</li>
              <li>Respond to inquiries and support requests</li>
              <li>Improve our website and customer experience</li>
              <li>Maintain business records</li>
              <li>Meet legal and regulatory obligations</li>
            </ul>
            <p>
              We only use personal information for legitimate business purposes
              related to the services we provide.
            </p>

            <h2 id="cookies">Cookies and Website Analytics</h2>
            <p>
              Our website may use cookies and similar technologies to improve
              functionality and understand how visitors use our website.
            </p>
            <p>Cookies may help us:</p>
            <ul>
              <li>Analyze website traffic</li>
              <li>Improve website performance</li>
              <li>Remember visitor preferences</li>
              <li>Enhance website security</li>
            </ul>
            <p>
              We may use tools such as Google Analytics or similar services to
              better understand website usage and improve customer experience.
            </p>
            <p>
              You can disable cookies through your browser settings, although
              some website features may not function correctly.
            </p>

            <h2 id="protect">How We Protect Your Information</h2>
            <p>
              We take reasonable measures to protect personal information
              against unauthorized access, misuse, loss, or disclosure.
            </p>
            <p>Our security practices may include:</p>
            <ul>
              <li>Secure website hosting</li>
              <li>SSL encryption</li>
              <li>Restricted access to customer data</li>
              <li>Employee awareness and data protection practices</li>
              <li>Regular system monitoring and updates</li>
            </ul>
            <p>
              While we take reasonable precautions, no method of electronic
              storage or transmission can be guaranteed to be completely secure.
            </p>

            <h2 id="share">When We Share Information</h2>
            <p>
              Diamond Movers and Packers does not sell, rent, or trade customer
              information.
            </p>
            <p>
              However, information may be shared when necessary to provide our
              services, including with:
            </p>
            <ul>
              <li>Moving crews and operational teams</li>
              <li>Warehouse and storage providers</li>
              <li>Transportation and logistics partners</li>
              <li>IT service providers supporting our business operations</li>
              <li>Government authorities when legally required</li>
            </ul>
            <p>
              All service providers are expected to handle information
              responsibly and only for the purposes required to deliver the
              requested service.
            </p>

            <h2 id="third-party">Third-Party Services</h2>
            <p>
              Our website may contain links or integrations with third-party
              services, including:
            </p>
            <ul>
              <li>Google Maps</li>
              <li>Google Analytics</li>
              <li>WhatsApp</li>
              <li>Social Media Platforms</li>
              <li>Payment Service Providers</li>
            </ul>
            <p>
              These services operate under their own privacy policies, and we
              encourage users to review them separately.
            </p>

            <h2 id="transfers">International Transfers</h2>
            <p>
              In some cases, information may be transferred or processed outside
              the UAE when required to provide services, support operations, or
              use trusted technology providers.
            </p>
            <p>
              Where applicable, we take reasonable steps to ensure appropriate
              safeguards are in place to protect personal information.
            </p>

            <h2 id="retention">Data Retention</h2>
            <p>
              We retain information only for as long as reasonably necessary for
              business, legal, accounting, and operational purposes.
            </p>
            <p>Examples may include:</p>
            <ul>
              <li>Customer inquiries and quotations</li>
              <li>Service records and invoices</li>
              <li>Accounting and tax documentation</li>
              <li>Dispute resolution and legal compliance</li>
            </ul>
            <p>
              In many cases, business records may be retained for several years
              as required by applicable laws and regulations.
            </p>
            <p>
              When information is no longer needed, we take reasonable steps to
              securely delete or anonymize it.
            </p>

            <h2 id="rights">Your Privacy Rights</h2>
            <p>
              Depending on applicable laws, you may have rights regarding your
              personal information, including the right to:
            </p>
            <ul>
              <li>Request access to your information</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of information where appropriate</li>
              <li>Restrict or object to certain processing activities</li>
              <li>
                Withdraw consent where consent is the legal basis for processing
              </li>
            </ul>
            <p>
              To submit a privacy-related request, please contact our team using
              the information provided below.
            </p>

            <h2 id="children">Children’s Privacy</h2>
            <p>
              Our services are intended for adults and business customers. We do
              not knowingly collect personal information from individuals under
              the age of 18.
            </p>
            <p>
              If we become aware that such information has been collected, we
              will take appropriate steps to remove it.
            </p>

            <h2 id="updates">Updates to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time to reflect
              changes in our services, legal requirements, or business
              operations.
            </p>
            <p>
              Any updates will be published on this page along with the revised
              “Last Updated” date.
            </p>

            <h2 id="contact-us">Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy or how your
              information is handled, please contact us.
            </p>
            <p>
              <strong>Diamond Movers and Packers</strong>
            </p>
            <p>
              Phone: <a href={telUrl}>{site.phoneDisplay}</a>
            </p>
            <p>
              Website: <a href="/">https://diamondmoversandpackers.ae/</a>
            </p>
            <p>
              You may also contact us through our{" "}
              <a href="/contacts/">Contact Us page</a> for privacy-related
              requests or questions.
            </p>
          </article>
        </div>
      </main>
      <JsonLd data={schema} />
    </>
  );
}
