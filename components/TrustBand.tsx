import { Children, isValidElement, useId } from "react";
import { SubjectIcon } from "./Art";
import { textOf } from "@/lib/text";

type Props = {
  /** The section heading. Leave it out where the content has none. */
  title?: string;
  /** Names the list when there is no heading. */
  label?: string;
  children: React.ReactNode;
};

/** Trust points, each marked by a brand diamond on a rule. */
export function TrustBand({
  title,
  label = "Why book Diamond",
  children,
}: Props) {
  const id = useId();

  return (
    <section
      aria-labelledby={title ? id : undefined}
      aria-label={title ? undefined : label}
      className="border-y border-line bg-white py-9 md:py-12"
    >
      <div className="wrap">
        {title && (
          <h2 id={id} className="mb-9 text-center text-2xl md:text-3xl">
            {title}
          </h2>
        )}
        <ul className="trust-grid">
          {Children.map(children, (point) =>
            isValidElement<{ children?: React.ReactNode }>(point) ? (
              <li>
                <SubjectIcon text={textOf(point)} />
                <span>{point.props.children}</span>
              </li>
            ) : (
              point
            ),
          )}
        </ul>
      </div>
    </section>
  );
}
