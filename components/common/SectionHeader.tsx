interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left"
}: SectionHeaderProps): React.ReactElement {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-[var(--gold)]">{eyebrow}</p>
      <h2 className="font-display text-4xl leading-tight text-[var(--forest)] text-balance md:text-6xl">{title}</h2>
      <p className="mt-5 text-base leading-8 text-[var(--muted)] md:text-lg">{description}</p>
    </div>
  );
}
