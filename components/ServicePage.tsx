import type { NavLink } from "@/lib/site-config";
import { CartonScene } from "./Art";
import type { SearchParams } from "./forms/FormShell";
import { QuoteForm } from "./forms/QuoteForm";
import { Header } from "./Header";
import { HoursContact } from "./HoursContact";
import { PageHero } from "./PageHero";

type Props = {
  /** Route with slashes, e.g. "/villa-movers-in-dubai/". */
  path: string;
  crumbs: NavLink[];
  /** The page's single H1. */
  title: string;
  /** Intro copy and calls to action under the H1. */
  intro: React.ReactNode;
  image: { src: string; alt: string; ratio: string };
  /** Trust card under the hero. */
  band?: React.ReactNode;
  searchParams: SearchParams;
  children: React.ReactNode;
};

/** Hero, trust card, full-width content sections, then the quote form. */
export function ServicePage({
  path,
  crumbs,
  title,
  intro,
  image,
  band,
  searchParams,
  children,
}: Props) {
  return (
    <>
      <Header current="/services/" quoteHref="#quote" />
      <main id="main">
        <PageHero crumbs={crumbs} title={title} image={image}>
          {intro}
        </PageHero>
        {band}
        <div className="flow">
          {children}
          <QuoteBand path={path} searchParams={searchParams} />
        </div>
      </main>
    </>
  );
}

/** The closing quote form with opening hours and phone beside it. */
export function QuoteBand({
  path,
  searchParams,
}: {
  path: string;
  searchParams: SearchParams;
}) {
  return (
    <div className="bg-soft py-12">
      <div className="wrap grid items-start gap-9 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <QuoteForm searchParams={searchParams} returnTo={path} />
        <div className="lg:sticky lg:top-24">
          <HoursContact lead="We Are Available" />
          <CartonScene className="mx-auto mt-9 hidden w-64 lg:block" />
        </div>
      </div>
    </div>
  );
}
