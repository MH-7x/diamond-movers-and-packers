import { submitNewsletter } from "@/app/actions/forms";
import { Field, FormShell, FormStart, type FormProps } from "./FormShell";
import { PrivacyNote } from "./PrivacyNote";

export function NewsletterForm({ searchParams, returnTo = "/", className = "" }: FormProps) {
  return (
    <div id="newsletter" className={`rounded-card border border-line bg-soft p-5 ${className}`}>
      <p id="newsletter-title" className="mb-3 font-heading text-xl font-bold">
        Newsletter
      </p>
      <FormShell
        form="newsletter"
        searchParams={searchParams}
        render={(draft) => (
          <form action={submitNewsletter} aria-labelledby="newsletter-title" className="grid grid-cols-2 gap-y-3">
            <FormStart form="newsletter" returnTo={returnTo} draft={draft} />
            <Field form="newsletter" draft={draft} name="email" className="col-span-2" />
            <button type="submit" className="btn btn-dark col-span-2 cursor-pointer">
              Subscribe
            </button>
            <PrivacyNote />
          </form>
        )}
      />
    </div>
  );
}
