import { submitQuote } from "@/app/actions/forms";
import { movingTypes, site } from "@/lib/site-config";
import { ArtIcon } from "../Art";
import { Field, FormShell, FormStart, type FormProps } from "./FormShell";
import { PrivacyNote } from "./PrivacyNote";

/** [BLOCK: quote-form]. One per page. */
export function QuoteForm({
  searchParams,
  returnTo = "/",
  className = "",
}: FormProps) {
  return (
    <div
      id="quote"
      className={`overflow-hidden rounded-card bg-white text-ink [--focus:var(--color-primary-text)] ${className}`}
    >
      <div className="on-dark flex items-center gap-4 px-5 py-3 [--art-ground:var(--color-ink)]">
        <ArtIcon name="truck" />
        <p id="quote-title" className="font-heading text-2xl font-bold">
          Get a Free Quote
        </p>
      </div>
      <div className="border-x border-b border-line p-5">
        <FormShell
          form="quote"
          searchParams={searchParams}
          render={(draft) => {
            const field = {
              form: "quote" as const,
              draft,
              className: "max-xs:col-span-2",
            };
            return (
              <form
                action={submitQuote}
                aria-labelledby="quote-title"
                className="grid grid-cols-2 gap-x-3 gap-y-4"
              >
                <FormStart form="quote" returnTo={returnTo} draft={draft} />
                <Field {...field} name="name" />
                <Field {...field} name="phone" />
                <Field {...field} name="movingFrom" hint="Area or building" />
                <Field {...field} name="movingTo" hint="Area or building" />
                <Field {...field} name="date" />
                <Field {...field} name="movingType">
                  <option value="" disabled>
                    Select one
                  </option>
                  {movingTypes.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </Field>
                <Field
                  {...field}
                  name="message"
                  hint="Optional"
                  required={false}
                  className="col-span-2"
                />
                <button
                  type="submit"
                  className="btn btn-dark col-span-2 cursor-pointer"
                >
                  Get My Free Quote
                </button>
                <p className="col-span-2 text-sm">
                  All quotes are free with no obligation. We reply during
                  opening hours, {site.hoursDisplay}.
                </p>
                <PrivacyNote />
              </form>
            );
          }}
        />
      </div>
    </div>
  );
}
