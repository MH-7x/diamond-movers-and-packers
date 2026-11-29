import { telUrl } from "@/lib/links";
import { site } from "@/lib/site-config";
import { Icon } from "./Icon";

/** The truck-livery phone box: orange digits on a dark rounded plate. */
export function PhonePlate({ large = false, className = "" }: { large?: boolean; className?: string }) {
  return (
    <a
      href={telUrl}
      className={`on-dark inline-flex min-h-12 items-center gap-3 rounded-card border border-elevated px-4 font-heading font-semibold whitespace-nowrap text-primary! hover:border-primary ${
        large ? "py-3 text-3xl" : "py-2 text-lg"
      } ${className}`}
    >
      <Icon name="phone" className={large ? "size-7" : "size-5"} />
      <span>
        <span className="sr-only">Call </span>
        {site.phoneDisplay}
      </span>
    </a>
  );
}
