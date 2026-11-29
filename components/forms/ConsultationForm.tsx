import { submitConsultation } from "@/app/actions/forms";
import { Field, FormShell, FormStart, type FormProps } from "./FormShell";
import { PrivacyNote } from "./PrivacyNote";

/** Sidebar form on service pages. */
export function ConsultationForm({ searchParams, returnTo = "/", className = "" }: FormProps) {
  return (
    <div id="consultation" className={`overflow-hidden rounded-card border border-line bg-white ${className}`}>
      <p id="consultation-title" className="on-dark px-5 py-4 font-heading text-xl font-bold">
        Free Consultation
      </p>
      <div className="p-5">
        <FormShell
          form="consultation"
          searchParams={searchParams}
          render={(draft) => {
            const field = { form: "consultation" as const, draft, className: "col-span-2" };
            return (
              <form action={submitConsultation} aria-labelledby="consultation-title" className="grid grid-cols-2 gap-y-4">
                <FormStart form="consultation" returnTo={returnTo} draft={draft} />
                <Field {...field} name="name" />
                <Field {...field} name="phone" />
                <Field {...field} name="date" />
                <Field {...field} name="message" hint="Optional" required={false} />
                <button type="submit" className="btn btn-primary col-span-2 cursor-pointer">
                  Request Consultation
                </button>
                <PrivacyNote />
              </form>
            );
          }}
        />
      </div>
    </div>
  );
}
