import type { NavLink } from "@/lib/site-config";

/** The last item is the current page. */
export function Breadcrumbs({ items }: { items: NavLink[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-x-3">
        {items.map((item, index) => (
          <li key={item.href} className="flex items-center gap-3">
            {index > 0 && (
              <span aria-hidden="true" className="text-muted">
                /
              </span>
            )}
            <a
              href={item.href}
              aria-current={index === items.length - 1 ? "page" : undefined}
              className="inline-flex min-h-12 items-center underline underline-offset-4 aria-[current=page]:no-underline"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
