/**
 * A wide comparison table. Write <thead> and <tbody> as children. On narrow
 * screens it scrolls sideways with the first column held in place.
 */
export function DataTable({ caption, children }: { caption: string; children: React.ReactNode }) {
  return (
    <div className="table-scroll" role="region" aria-label={caption} tabIndex={0}>
      <table className="data-table">
        <caption className="sr-only">{caption}</caption>
        {children}
      </table>
    </div>
  );
}
