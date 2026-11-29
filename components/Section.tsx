const tones = {
  white: "bg-white",
  soft: "bg-soft",
  dark: "on-dark",
  orange: "on-dark",
} as const;

type Props = {
  /** id of the heading that names this section. */
  labelledBy: string;
  tone?: keyof typeof tones;
  id?: string;
  className?: string;
  children: React.ReactNode;
};

export function Section({ labelledBy, tone = "white", id, className = "", children }: Props) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${tones[tone]} py-12 ${className}`}>
      <div className="wrap">{children}</div>
    </section>
  );
}
