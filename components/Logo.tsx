import { site } from "@/lib/site-config";

/** Brand logo. Use "light" on dark backgrounds and "dark" on white. */
export function Logo({
  tone = "dark",
  className = "h-10 md:h-11",
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <a href="/" className="inline-flex min-h-12 items-center" aria-label={site.name}>
      {/* eslint-disable-next-line @next/next/no-img-element -- SVG logo, nothing to optimise */}
      <img
        src={tone === "light" ? "/images/logo-white.svg" : "/images/logo.svg"}
        alt={site.name}
        width={tone === "light" ? 1602 : 2159}
        height={tone === "light" ? 390 : 525}
        className={`w-auto ${className}`}
        fetchPriority="high"
      />
    </a>
  );
}
