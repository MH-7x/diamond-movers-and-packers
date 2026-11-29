import { site } from "@/lib/site-config";

/**
 * [BLOCK: reviews-placeholder]. Heading and copy come from the page. Quotes
 * appear only when real reviews are added to site-config.
 */
export function Reviews({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      {site.reviews.length > 0 && (
        <ul className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto" tabIndex={0} aria-label="Customer quotes">
          {site.reviews.map((review) => (
            <li key={review.name} className="w-[85%] shrink-0 snap-center rounded-card border border-line bg-white p-5 md:w-80">
              <blockquote>
                <p>{review.quote}</p>
              </blockquote>
              <p className="mt-3 text-sm font-semibold">
                {review.name}, {review.area}
              </p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
