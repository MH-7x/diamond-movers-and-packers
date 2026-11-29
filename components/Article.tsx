/**
 * Building blocks for long content pages. Pages stay plain and editable:
 * headings are props, body copy is ordinary <p> and <ul>.
 */
import { Children, isValidElement } from "react";
import { SubjectIcon, TruckScene } from "./Art";
import { HoursContact } from "./HoursContact";
import { SiteImage } from "./SiteImage";
import { textOf } from "@/lib/text";

const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** How a section is laid out. Styles live in globals.css under "band-<kind>". */
type Kind = "default" | "why" | "items" | "reviews" | "areas" | "steps" | "pricing" | "faq" | "cta";

type BlockProps = {
  title: string;
  /** The short line the content places above some headings. */
  label?: string;
  kind?: Kind;
  children: React.ReactNode;
};

const isType = (node: React.ReactNode, type: unknown) => isValidElement(node) && node.type === type;

/** Price sections: each H3 and what follows it becomes one panel. */
function groupBySubheading(nodes: React.ReactNode[]) {
  const out: React.ReactNode[] = [];
  let group: React.ReactNode[] = [];
  const close = () => {
    if (group.length) {
      out.push(
        <div key={`group-${out.length}`} className="subsection">
          {group}
        </div>,
      );
    }
    group = [];
  };
  for (const node of nodes) {
    if (isType(node, "h3")) {
      close();
      group.push(node);
    } else if (isType(node, HoursContact) || isType(node, "blockquote")) {
      close();
      out.push(node);
    } else if (group.length) {
      group.push(node);
    } else {
      out.push(node);
    }
  }
  close();
  return out;
}

/** A full-width H2 section: heading and opening copy first (beside its photo), then the rest. */
export function Block({ title, label, kind = "default", children }: BlockProps) {
  const id = slug(title);
  const nodes = Children.toArray(children);

  let count = 0;
  while (count < nodes.length && isType(nodes[count], "p")) count++;
  const lead = nodes.slice(0, count);
  const image = nodes.find((node) => isType(node, SiteImage));
  const rest = nodes.slice(count).filter((node) => node !== image);

  return (
    <section aria-labelledby={id} className={`band band-${kind}`}>
      <div className="wrap">
        <div className={image ? "band-head band-head-photo" : "band-head"}>
          <div className="band-title">
            {label && <p className="eyebrow">{label}</p>}
            <h2 id={id}>{title}</h2>
          </div>
          {lead.length > 0 && <div className="band-lead">{lead}</div>}
          {image && <div className="band-photo">{image}</div>}
        </div>
        {kind === "cta" && <TruckScene className="band-art" />}
        {rest.length > 0 && (
          <div className="band-body">{kind === "pricing" ? groupBySubheading(rest) : rest}</div>
        )}
      </div>
    </section>
  );
}

/** A grid of H3 cards. `numbered` adds the 01, 02 markers. */
export function Cards({ numbered = false, children }: { numbered?: boolean; children: React.ReactNode }) {
  return <div className={numbered ? "cards cards-numbered" : "cards"}>{children}</div>;
}

type CardProps = {
  title: string;
  link?: { label: React.ReactNode; href: string };
  children?: React.ReactNode;
};

export function Card({ title, link, children }: CardProps) {
  return (
    <div className="card">
      <div className="card-body">
        {/* Area cards share a title pattern, so their first words pick the icon */}
        <SubjectIcon
          text={/^movers and packers in/i.test(title) ? textOf(children).split(",")[0] : title}
        />
        <h3>{title}</h3>
        {children}
      </div>
      {link && (
        <a href={link.href} className="card-link">
          {link.label}
        </a>
      )}
    </div>
  );
}

/** A row of buttons for related pages. */
export function Chips({ children }: { children: React.ReactNode }) {
  return <ul className="chips">{children}</ul>;
}

export function Chip({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <a href={href} className="btn btn-dark">
        {children}
      </a>
    </li>
  );
}
