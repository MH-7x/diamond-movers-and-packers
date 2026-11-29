import { cookies } from "next/headers";
import { Suspense } from "react";
import { DRAFT_COOKIE, emptyDraft, type Draft, type FieldName, type FormName } from "@/lib/forms";
import { fieldLabels, maxLength } from "@/lib/forms";

export type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export type FormProps = {
  /** Pass the page's searchParams to show server-side validation errors. */
  searchParams?: SearchParams;
  returnTo?: string;
  className?: string;
};

type ShellProps = {
  form: FormName;
  searchParams?: SearchParams;
  /** Renders the fields for a given draft. */
  render: (draft: Draft) => React.ReactNode;
};

/** Static empty form first; restored values and errors stream in after a failed submit. */
export function FormShell({ form, searchParams, render }: ShellProps) {
  if (!searchParams) return render(emptyDraft);
  return (
    <Suspense fallback={render(emptyDraft)}>
      <WithDraft form={form} searchParams={searchParams} render={render} />
    </Suspense>
  );
}

async function WithDraft({ form, searchParams, render }: Required<ShellProps>) {
  let draft = emptyDraft;
  if ((await searchParams).check === form) {
    const raw = (await cookies()).get(DRAFT_COOKIE)?.value;
    try {
      const saved: Draft | null = raw ? JSON.parse(raw) : null;
      if (saved?.form === form) draft = { ...emptyDraft, ...saved };
    } catch {
      // A malformed cookie just means an empty form
    }
  }
  return render(draft);
}

/** Error summary, return path and honeypot shared by every form. */
export function FormStart({ form, returnTo, draft }: { form: FormName; returnTo: string; draft: Draft }) {
  const hasErrors = Object.keys(draft.errors).length > 0;
  return (
    <>
      {(hasErrors || draft.notice) && (
        <p role="alert" className="col-span-2 rounded-btn border-2 border-primary-text bg-white p-3 font-semibold text-ink">
          {draft.notice ?? "Please check the highlighted fields and send the form again."}
        </p>
      )}
      <input type="hidden" name="returnTo" value={returnTo} />
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor={`${form}-company`}>Company</label>
        <input id={`${form}-company`} name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>
    </>
  );
}

type FieldProps = {
  form: FormName;
  name: FieldName;
  draft: Draft;
  hint?: string;
  className?: string;
  required?: boolean;
  children?: React.ReactNode;
};

const inputProps: Partial<Record<FieldName, React.InputHTMLAttributes<HTMLInputElement>>> = {
  name: { type: "text", autoComplete: "name" },
  phone: { type: "tel", inputMode: "tel", autoComplete: "tel" },
  email: { type: "email", autoComplete: "email" },
  movingFrom: { type: "text" },
  movingTo: { type: "text" },
  date: { type: "date" },
};

/** A labelled control. Pass <option>s as children to make a select. */
export function Field({ form, name, draft, hint, className = "", required = true, children }: FieldProps) {
  const id = `${form}-${name}`;
  const value = draft.values[name] ?? "";
  const error = draft.errors[name];
  const shared = {
    id,
    name,
    required,
    className: "field",
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : undefined,
  };

  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <label htmlFor={id} className="text-sm font-semibold">
        {fieldLabels[name]}
        {hint && <span className="font-normal"> ({hint.toLowerCase()})</span>}
      </label>
      <div className="mt-auto">
        {children ? (
          // key forces React to apply a restored value
          <select {...shared} key={value} defaultValue={value}>
            {children}
          </select>
        ) : name === "message" ? (
          <textarea {...shared} rows={3} maxLength={maxLength[name]} defaultValue={value} />
        ) : (
          <input
            {...shared}
            {...inputProps[name]}
            maxLength={name === "date" ? undefined : maxLength[name]}
            defaultValue={value}
          />
        )}
      </div>
      {error && (
        <p id={`${id}-error`} className="text-sm font-semibold text-primary-text">
          {error}
        </p>
      )}
    </div>
  );
}
