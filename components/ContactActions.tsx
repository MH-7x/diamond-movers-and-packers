import { telUrl, whatsappUrl } from "@/lib/links";
import { Icon } from "./Icon";
import { TrustLine } from "./TrustLine";

/**
 * The "Contact Us Today" list that closes service pages. The email item points
 * to the Contact page, because the address appears only there and in the footer.
 */
export function ContactActions() {
  return (
    <>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        <li>
          <a href={whatsappUrl} className="btn btn-primary w-full">
            Request a Free Quote
          </a>
        </li>
        <li>
          <a href={telUrl} className="btn btn-dark w-full">
            <Icon name="phone" />
            Call for Immediate Assistance
          </a>
        </li>
        <li>
          <a href={whatsappUrl} className="btn btn-outline w-full">
            <Icon name="whatsapp" />
            Contact Us via WhatsApp
          </a>
        </li>
        <li>
          <a href="/contacts/" className="btn btn-outline w-full">
            Email Your Moving Requirements
          </a>
        </li>
        <li className="font-semibold sm:col-span-2">Serving Customers Across Dubai and the UAE</li>
      </ul>
      <TrustLine className="mt-3" />
    </>
  );
}
