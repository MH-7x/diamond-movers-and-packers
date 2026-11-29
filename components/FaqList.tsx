import { Icon } from "./Icon";

export function FaqList({ children }: { children: React.ReactNode }) {
  return <div className="faq-grid grid gap-3">{children}</div>;
}

/** The question text must match the FAQPage JSON-LD word for word. */
export function Faq({ question, children }: { question: string; children: React.ReactNode }) {
  return (
    <details className="group rounded-card border border-line bg-white">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-card px-4 py-3 group-open:rounded-b-none group-open:bg-ink group-open:text-white [&::-webkit-details-marker]:hidden">
        <h3 className="text-base">{question}</h3>
        <Icon name="chevron" className="size-5 text-primary group-open:rotate-180" />
      </summary>
      <div className="p-4">{children}</div>
    </details>
  );
}
