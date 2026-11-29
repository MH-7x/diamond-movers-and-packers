import { submitContact } from "@/app/actions/forms";
import { Field, FormShell, FormStart, type FormProps } from "./FormShell";
import { PrivacyNote } from "./PrivacyNote";

/** General enquiry form for the Contact page. */
export function ContactForm({ searchParams, returnTo = "/contacts/", className = "" }: FormProps) {
  return (
    <div id="contact" className={`rounded-card border border-line bg-soft p-5 ${className}`}>
      <p id="contact-title" className="mb-4 font-heading text-2xl font-bold">
        Send Us a Message
      </p>
      <FormShell
        form="contact"
        searchParams={searchParams}
        render={(draft) => {
          const field = { form: "contact" as const, draft, className: "max-xs:col-span-2" };
          return (
            <form action={submitContact} aria-labelledby="contact-title" className="grid grid-cols-2 gap-x-3 gap-y-4">
              <FormStart form="contact" returnTo={returnTo} draft={draft} />
              <Field {...field} name="name" />
              <Field {...field} name="phone" />
              <Field {...field} name="message" className="col-span-2" />
              <button type="submit" className="btn btn-dark col-span-2 cursor-pointer">
                Send Message
              </button>
              <PrivacyNote />
            </form>
          );
        }}
      />
    </div>
  );
}
