/**
 * [BLOCK: five-step-process]. Prose varies per page, so steps are passed in.
 * Drawn as five stops along a road: vertical on phones, horizontal from md.
 */
export function FiveStepProcess({ children }: { children: React.ReactNode }) {
  return (
    <ol className="relative grid gap-y-6 [counter-reset:step] before:absolute before:inset-y-6 before:left-[1.625rem] before:border-l-4 before:border-dashed before:border-ink/25 md:grid-cols-5 md:gap-x-5 md:before:inset-x-9 md:before:top-[1.625rem] md:before:bottom-auto md:before:border-t-4 md:before:border-l-0">
      {children}
    </ol>
  );
}

export function Step({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <li className="relative grid grid-cols-[3.5rem_1fr] content-start gap-x-4 [counter-increment:step] before:row-span-2 before:flex before:size-14 before:items-center before:justify-center before:rounded-full before:bg-ink before:font-heading before:text-2xl before:font-bold before:text-white before:content-[counter(step)] md:flex md:flex-col md:gap-3">
      <p className="font-heading font-semibold">{title}</p>
      <p>{children}</p>
    </li>
  );
}
