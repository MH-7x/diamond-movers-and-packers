import type { NavLink } from "@/lib/site-config";

type Props = {
  /** Each page words its anchors differently, so they are passed in. */
  links: NavLink[];
  heading?: string;
};

export function NearbyAreas({
  links,
  heading = "Nearby Areas We Serve",
}: Props) {
  return (
    <div>
      <h3>{heading}</h3>
      <ul className="mt-3 flex flex-wrap gap-3">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="btn border-line bg-white hover:border-primary text-elevated"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
