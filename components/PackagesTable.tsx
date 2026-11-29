/** Package comparison: split rows that stack on phones. */
export function PackagesTable({ caption, children }: { caption: string; children: React.ReactNode }) {
  return (
    <table role="table" className="w-full border-collapse text-left max-sm:block">
      <caption className="sr-only">{caption}</caption>
      <thead role="rowgroup" className="max-sm:sr-only">
        <tr role="row" className="bg-soft text-sm">
          <th role="columnheader" scope="col" className="px-4 py-3">
            Package
          </th>
          <th role="columnheader" scope="col" className="px-4 py-3">
            What you get
          </th>
          <th role="columnheader" scope="col" className="px-4 py-3">
            Best for
          </th>
        </tr>
      </thead>
      <tbody role="rowgroup" className="max-sm:block">
        {children}
      </tbody>
    </table>
  );
}

const cell = "px-4 py-3 align-top max-sm:block max-sm:px-0 max-sm:py-1";

export function PackageRow({ name, includes, bestFor }: { name: string; includes: string; bestFor: string }) {
  return (
    <tr role="row" className="border-b border-line max-sm:block max-sm:py-3">
      <th role="rowheader" scope="row" className={`${cell} font-heading text-lg font-semibold`}>
        {name}
      </th>
      <td role="cell" className={cell}>
        {includes}
      </td>
      <td role="cell" className={`${cell} text-sm font-semibold`}>
        {bestFor}
      </td>
    </tr>
  );
}
