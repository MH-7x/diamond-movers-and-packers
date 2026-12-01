import { site } from "@/lib/site-config";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function Mark({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className="size-5 shrink-0 text-[var(--trust-icon,var(--color-primary-text))]"
      {...stroke}
    >
      {children}
    </svg>
  );
}

/** Four trust facts with line icons. Shown once per page, beside the first call to action. */
export function TrustLine({ className = "" }: { className?: string }) {
  const items = [
    {
      label: "Licensed and insured",
      icon: <path d="M12 3 4.5 6v5.5c0 4.4 3.1 8.2 7.5 9.5 4.400-1.300 7.500-5.100 7.500-9.500V6zM8.800 12.200l2.200 2.200 4.200-4.400" />,
    },
    {
      label: "Goods-in-transit cover",
      icon: (
        <>
          <path d="M3 7.500 12 3l9 4.500v9L12 21l-9-4.500zM3 7.500l9 4.500 9-4.500M12 12v9" />
        </>
      ),
    },
    {
      label: `Since ${site.founded}`,
      icon: (
        <>
          <rect x="4" y="5" width="16" height="15" rx="2" />
          <path d="M8 3v4M16 3v4M4 10h16" />
        </>
      ),
    },
    {
      label: "All UAE emirates",
      icon: (
        <>
          <path d="M12 21s7-5.800 7-11a7 7 0 1 0-14 0c0 5.200 7 11 7 11z" />
          <circle cx="12" cy="10" r="2.500" />
        </>
      ),
    },
  ];

  return (
    <ul
      aria-label="Why customers book Diamond"
      className={`flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold ${className}`}
    >
      {items.map((item) => (
        <li key={item.label} className="flex items-center gap-2">
          <Mark>{item.icon}</Mark>
          {item.label}
        </li>
      ))}
      {site.licenceNo && (
        <li className="flex items-center gap-2">Licence No. {site.licenceNo}</li>
      )}
    </ul>
  );
}
