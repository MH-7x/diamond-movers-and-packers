import { telUrl } from "@/lib/links";
import { site } from "@/lib/site-config";
import { Icon } from "./Icon";
import { TrustLine } from "./TrustLine";

type Props = {
  /** Wording varies per page: "Everyday from", "Open daily". */
  lead?: string;
  note?: string;
  /** Line above the phone button. */
  prompt?: string;
  className?: string;
};

/** [BLOCK: hours-contact] */
export function HoursContact({ lead = "Open daily", note, prompt = "Call to ask a question", className = "" }: Props) {
  return (
    <div className={`on-dark flex flex-col overflow-hidden rounded-card ${className}`}>
      <div className="flex grow flex-wrap items-center justify-between gap-5 p-5 md:p-7">
        <div>
          <p className="text-sm">{lead}</p>
          <p className="font-heading text-2xl font-bold">{site.hoursDisplay}</p>
          {note && <p className="text-sm">{note}</p>}
        </div>
        <div>
          <p className="mb-2 text-sm">{prompt}</p>
          <a href={telUrl} className="btn btn-primary gap-3 font-heading text-2xl font-bold whitespace-nowrap">
            <Icon name="phone" className="size-7" />
            {site.phoneDisplay}
          </a>
        </div>
      </div>
      <TrustLine className="bg-elevated px-5 py-3 md:px-7" />
    </div>
  );
}
