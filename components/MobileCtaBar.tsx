import { telUrl, whatsappUrl } from "@/lib/links";
import { Icon } from "./Icon";

export function MobileCtaBar() {
  return (
    <nav
      aria-label="Call or WhatsApp"
      className="mobile-bar on-dark fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-3 px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden"
    >
      <a href={telUrl} className="btn btn-outline">
        <Icon name="phone" />
        Call Now
      </a>
      <a href={whatsappUrl} className="btn btn-primary">
        <Icon name="whatsapp" />
        WhatsApp
      </a>
    </nav>
  );
}
