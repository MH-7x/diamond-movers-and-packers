import type { NavLink } from "@/lib/site-config";
import { Breadcrumbs } from "./Breadcrumbs";
import { SiteImage } from "./SiteImage";

type Props = {
  crumbs: NavLink[];
  /** The page's single H1. */
  title: string;
  /** Intro copy and calls to action under the H1. */
  children: React.ReactNode;
  image?: { src: string; alt: string; ratio: string };
};

/** Dark hero for inner pages: copy on the left, photo on the right. */
export function PageHero({ crumbs, title, children, image }: Props) {
  return (
    <div className="bg-black text-white [--focus:var(--color-accent)]">
      <div className="wrap pb-12">
        <Breadcrumbs items={crumbs} />
        <div className={`grid items-start gap-x-12 gap-y-6 pt-3 ${image ? "lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]" : ""}`}>
          <div className="max-lg:order-2">
            <h1 className="hero-title">{title}</h1>
            <div className="hero-intro">{children}</div>
          </div>
          {image && (
            <div className="rounded-card max-lg:order-1 lg:sticky">
              <SiteImage {...image} priority sizes="(min-width: 64rem) 34rem, 100vw" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
