import { mapsEmbedUrl } from "@/lib/links";
import { site } from "@/lib/site-config";

export function OfficeMap({ src = mapsEmbedUrl, className = "h-80" }: { src?: string; className?: string }) {
  return (
    <iframe
      src={src}
      title={`${site.name} location map in Al Naba'a, Sharjah`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className={`w-full rounded-card border border-line ${className}`}
    />
  );
}
