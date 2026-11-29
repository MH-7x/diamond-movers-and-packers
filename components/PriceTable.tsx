type TableProps = {
  /** Visually hidden table caption. */
  caption: string;
  /** Heading of the first column, e.g. "Property" or "Villa size". */
  firstColumn: string;
  children: React.ReactNode;
};

const head = "bg-ink px-4 py-4 text-sm font-semibold text-white";
// Cell padding and rules apply from sm up; phones use the stacked rows in globals.css
const cell = "border-line sm:border-b sm:px-4 sm:py-3";

// Explicit roles keep table semantics when the rows restyle as blocks on phones.
export function PriceTable({ caption, firstColumn, children }: TableProps) {
  return (
    <div className="overflow-x-auto">
      <table role="table" className="price-table w-full border-collapse text-left tabular-nums">
        <caption className="sr-only">{caption}</caption>
        <thead role="rowgroup">
          <tr role="row">
            <th role="columnheader" scope="col" className={head}>
              {firstColumn}
            </th>
            <th role="columnheader" scope="col" className={head}>
              Typical price
            </th>
            <th role="columnheader" scope="col" className={head}>
              Crew
            </th>
            <th role="columnheader" scope="col" className={head}>
              Time on site
            </th>
          </tr>
        </thead>
        <tbody role="rowgroup">{children}</tbody>
      </table>
    </div>
  );
}

type RowProps = { name: string; price: string; crew: string; time: string };

export function PriceRow({ name, price, crew, time }: RowProps) {
  return (
    <tr role="row" className="even:bg-soft">
      <th role="rowheader" scope="row" className={`${cell} font-semibold`}>
        {name}
      </th>
      <td role="cell" className={`${cell} cell-price font-heading font-bold whitespace-nowrap sm:bg-soft sm:text-lg`}>
        {price}
      </td>
      <td role="cell" className={`${cell} cell-crew text-sm`}>
        {crew}
      </td>
      <td role="cell" className={`${cell} cell-time text-sm`}>
        {time}
      </td>
    </tr>
  );
}
