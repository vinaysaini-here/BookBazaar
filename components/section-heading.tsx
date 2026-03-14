interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm uppercase tracking-[0.2em] text-muted">{eyebrow}</p>
      <h2 className="mt-3 font-serif text-4xl tracking-tight">{title}</h2>
      <p className="mt-4 text-lg leading-8 text-muted">{description}</p>
    </div>
  );
}
