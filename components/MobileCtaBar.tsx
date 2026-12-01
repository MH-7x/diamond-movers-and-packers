import { telUrl, whatsappUrl } from "@/lib/links";
import { site } from "@/lib/site-config";
import { Icon } from "./Icon";

const round =
  "flex size-14 items-center justify-center rounded-full shadow-float";

/** Round call and WhatsApp buttons floating at the right edge on phones. */
export function MobileCtaBar() {
  return (
    <nav
      aria-label="Call or WhatsApp"
      className="mobile-bar fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex flex-col gap-3 md:hidden"
    >
      <a
        href={telUrl}
        aria-label={`Call ${site.phoneDisplay}`}
        className={`${round} bg-ink text-white`}
      >
        <Icon name="phone" className="size-6" />
      </a>
      <a
        href={whatsappUrl}
        aria-label="Chat on WhatsApp"
        className={`${round} bg-[#25d366] text-white`}
      >
        <Icon name="whatsapp" className="size-7" />
      </a>
    </nav>
  );
}
