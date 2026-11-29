import { site } from "@/lib/site-config";

/** [BLOCK: trust-bullets] */
export function TrustBullets({ className = "" }: { className?: string }) {
  return (
    <ul className={`check-list ${className}`}>
      <li>
        {site.yearsInBusiness}+ Years of Experience (Since {site.founded})
      </li>
      <li>{site.movesCompleted} Moves Completed</li>
      <li>{site.commercialProjects} Commercial and Office Projects</li>
      <li>
        Licensed and Insured
        {site.licenceNo && ` | Licence No. ${site.licenceNo}`}
      </li>
      <li>Serving Dubai, Sharjah and the Wider UAE</li>
      <li>Same-Day Moving Available</li>
    </ul>
  );
}
