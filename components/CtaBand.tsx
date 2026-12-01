import { telUrl, whatsappUrl } from "@/lib/links";
import { Icon } from "./Icon";
import { TrustLine } from "./TrustLine";

/** [BLOCK: cta-band] */
type Props = {
  /** Wording of the WhatsApp button; pages vary it. */
  label?: string;
  className?: string;
  /** The trust icons sit under the first call to action on a page only. */
  trust?: boolean;
  children?: React.ReactNode;
};

export function CtaBand({ label = "Get a Free Quote", className = "", trust = true, children }: Props) {
  return (
    <div className={className}>
      <div className="flex flex-col gap-3 xs:flex-row xs:flex-wrap xs:items-center">
        <a href={whatsappUrl} className="btn btn-primary">
          <Icon name="whatsapp" />
          {label}
        </a>
        <a href={telUrl} className="btn btn-outline">
          <Icon name="phone" />
          Call Now
        </a>
        {children}
      </div>
      {trust && <TrustLine className="mt-4" />}
    </div>
  );
}
