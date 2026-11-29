import { site } from "@/lib/site-config";

/** Short trust markers that sit next to calls to action. */
export function TrustLine({ className = "" }: { className?: string }) {
  return (
    <p className={`text-sm ${className}`}>
      Licensed and insured · Goods-in-transit cover · Since {site.founded} ·
      Serving All UAE Emirates
      {site.licenceNo && ` · Licence No. ${site.licenceNo}`}
    </p>
  );
}
