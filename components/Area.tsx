/**
 * Location pages: a "route guide" layout. Light hero with a contact desk, road
 * divider, then numbered chapters joined by one route line. Each chapter picks
 * its layout from its own content, so pages stay plain and editable.
 */
import { Children, Fragment, isValidElement } from "react";
import { mapsPlaceUrl, telUrl, whatsappUrl } from "@/lib/links";
import { site, type NavLink } from "@/lib/site-config";
import { SubjectIcon, TruckScene } from "./Art";
import { Breadcrumbs } from "./Breadcrumbs";
import type { SearchParams } from "./forms/FormShell";
import { Header } from "./Header";
import { Icon } from "./Icon";
import { QuoteBand } from "./ServicePage";
import { SiteImage } from "./SiteImage";
import { TrustLine } from "./TrustLine";

const isType = (node: React.ReactNode, type: unknown) =>
  isValidElement(node) && node.type === type;

/** Characters of visible text, used to choose between narrow and wide layouts. */
function textLength(node: React.ReactNode): number {
  if (typeof node === "string") return node.length;
  if (Array.isArray(node))
    return node.reduce<number>((sum, child) => sum + textLength(child), 0);
  if (isValidElement<{ children?: React.ReactNode }>(node))
    return textLength(node.props.children);
  return 0;
}

type PageProps = {
  /** Route with slashes, e.g. "/movers-and-packers-in-jvc/". */
  path: string;
  crumbs: NavLink[];
  /** The page's single H1. */
  title: string;
  /** Intro copy and calls to action under the H1. */
  intro: React.ReactNode;
  image: { src: string; alt: string; ratio: string };
  /** Headings for the "On this page" list. */
  contents: React.ReactNode;
  /** Shows the office address and directions (Google Business Profile landing page). */
  office?: boolean;
  searchParams: SearchParams;
  children: React.ReactNode;
};

export function AreaPage({
  path,
  crumbs,
  title,
  intro,
  image,
  contents,
  office,
  searchParams,
  children,
}: PageProps) {
  const place = crumbs[crumbs.length - 1].label;

  // Whatever follows the trust line needs the full width, so it drops below the two columns.
  const parts = Children.toArray(
    isValidElement<{ children?: React.ReactNode }>(intro) &&
      intro.type === Fragment
      ? intro.props.children
      : intro,
  );
  const trust = parts.findIndex((node) => isType(node, TrustLine));
  const copy = trust < 0 ? parts : parts.slice(0, trust + 1);
  const extra = trust < 0 ? [] : parts.slice(trust + 1);

  return (
    <>
      <Header current="/areas-we-serve/" quoteHref="#quote" />
      <main id="main">
        <div className="area-hero">
          <div className="wrap pb-9">
            <Breadcrumbs items={crumbs} />
            <div className="area-lead">
              <div>
                <h1 className="hero-title">{title}</h1>
                <div className="hero-intro">{copy}</div>
              </div>
              <div className="area-photo">
                <SiteImage
                  {...image}
                  priority
                  sizes="(min-width: 64rem) 32rem, 100vw"
                />
              </div>
            </div>
            {extra.length > 0 && <div className="area-extra">{extra}</div>}
            <ContactDesk office={office} />
          </div>
          <div aria-hidden="true" className="road" />
        </div>

        <div className="guide">
          {children}
          <QuoteBand path={path} searchParams={searchParams} />
        </div>
      </main>
    </>
  );
}

/** Phone, WhatsApp and hours in one bar. The office row is for the Sharjah profile page. */
function ContactDesk({ office }: { office?: boolean }) {
  return (
    <div className="desk on-dark">
      <div className="desk-row">
        <a href={telUrl} className="desk-cell">
          <span className="desk-icon">
            <Icon name="phone" className="size-6" />
          </span>
          <span>
            <span className="desk-label">Call us today</span>
            <span className="desk-value">{site.phoneDisplay}</span>
          </span>
        </a>
        <a href={whatsappUrl} className="desk-cell">
          <span className="desk-icon">
            <Icon name="whatsapp" className="size-6" />
          </span>
          <span>
            <span className="desk-label">WhatsApp us</span>
            <span className="desk-value">{site.phoneDisplay}</span>
          </span>
        </a>
        <div className="desk-cell">
          <span aria-hidden="true" className="desk-icon">
            <Icon name="clock" className="size-6" />
          </span>
          <p>
            <span className="desk-label">Open daily</span>
            <span className="desk-value">{site.hoursDisplay}</span>
          </p>
        </div>
      </div>
      {office && (
        <div className="desk-office">
          <div>
            <p className="font-heading text-lg font-bold">{site.name}</p>
            <address className="not-italic">
              {site.street}, {site.city}, {site.countryName}
            </address>
            <p className="text-sm">
              Licensed and insured · Since {site.founded}
            </p>
          </div>
          <a href={mapsPlaceUrl} className="btn btn-primary">
            Get directions on Google Maps
          </a>
        </div>
      )}
    </div>
  );
}

export type ChapterKind =
  "default" | "wide" | "price" | "timeline" | "faq" | "cta";

type ChapterProps = {
  id: string;
  title: string;
  kind?: ChapterKind;
  /** Set when an earlier chapter has the same heading, so landmarks stay unique. */
  repeated?: boolean;
  children: React.ReactNode;
};

/**
 * An H2 section. Opening paragraphs sit with the heading (beside the photo when
 * there is one); lists, tables and sub-points use the full width underneath.
 */
export function Chapter({
  id,
  title,
  kind = "default",
  repeated = false,
  children,
}: ChapterProps) {
  const Tag = repeated ? "div" : "section";
  const nodes = Children.toArray(children);
  const image = nodes.find((node) => isType(node, SiteImage));
  const others = nodes.filter((node) => node !== image);

  let count = 0;
  while (count < others.length && isType(others[count], "p")) count++;
  const lead = others.slice(0, count);
  const rest = others.slice(count);

  let look: ChapterKind | "why" = kind;
  if (
    kind !== "faq" &&
    /^why (choose|do clients|abu dhabi|customers|more families)/i.test(title)
  )
    look = "why";
  else if (kind === "default" && /prepare|before|checklist/i.test(title))
    look = "timeline";

  let top = "chapter-top";
  if (image) top += lead.length > 0 ? " chapter-split" : " chapter-banner";
  else if (lead.length > 0 && rest.length === 0) top += " chapter-brief";
  const columns =
    !image && rest.length > 0 && lead.length > 1 && textLength(lead) > 520;

  return (
    <Tag
      aria-labelledby={repeated ? undefined : id}
      className={`chapter chapter-${look}${/service/i.test(title) ? " chapter-services" : ""}`}
    >
      <div className="wrap">
        <div className={top}>
          <div className="chapter-intro">
            <h2 id={id}>{title}</h2>
            {lead.length > 0 && (
              <div
                className={
                  columns ? "chapter-lead chapter-columns" : "chapter-lead"
                }
              >
                {lead}
              </div>
            )}
          </div>
          {image && <div className="chapter-photo">{image}</div>}
        </div>
        {look === "cta" && <TruckScene className="band-art" />}
        {rest.length > 0 && <div className="chapter-body">{rest}</div>}
      </div>
    </Tag>
  );
}

/** A group of H3 points: compact cards when short, two wide panels when long. */
export function Stops({ children }: { children: React.ReactNode }) {
  const stops = Children.toArray(children);
  const wide = textLength(stops) / stops.length > 380;
  return <div className={wide ? "stops stops-wide" : "stops"}>{stops}</div>;
}

export function Stop({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  // A very long point takes its own row, so it never stretches a short neighbour.
  return (
    <div className={textLength(children) > 520 ? "stop stop-full" : "stop"}>
      <h3>
        <SubjectIcon text={title} className="stop-icon" />
        <span>{title}</span>
      </h3>
      {children && <div className="stop-body">{children}</div>}
    </div>
  );
}

/** Repeated call and WhatsApp prompt inside long pages. */
export function ContactStrip({
  call,
  whatsapp,
}: {
  call: string;
  whatsapp?: string;
}) {
  return (
    <div className="contact-strip">
      <TruckScene />
      <div>
        <p>{call}</p>
        <a href={telUrl} className="btn btn-dark">
          <Icon name="phone" />
          {site.phoneDisplay}
        </a>
      </div>
      {whatsapp && (
        <div>
          <p>{whatsapp}</p>
          <a href={whatsappUrl} className="btn btn-primary">
            <Icon name="whatsapp" />
            {site.phoneDisplay}
          </a>
        </div>
      )}
    </div>
  );
}

/** A highlighted note or closing line. */
export function Callout({ children }: { children: React.ReactNode }) {
  return <blockquote className="callout">{children}</blockquote>;
}

/** A row of calls to action. */
export function Actions({ children }: { children: React.ReactNode }) {
  return <div className="actions">{children}</div>;
}
