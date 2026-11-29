export function StatBar({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="on-dark">
      <ul aria-label={label} className="wrap grid grid-cols-2 gap-x-4 py-3 lg:grid-cols-4">
        {children}
      </ul>
    </div>
  );
}

export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <li className="my-4 py-1">
      <strong className="block font-heading text-2xl leading-tight font-bold">{value}</strong>{" "}
      <span className="text-sm font-semibold">{label}</span>
    </li>
  );
}
