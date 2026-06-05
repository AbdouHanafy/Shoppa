type SectionHeadingProps = {
  eyebrow: string;
  title: string;
};

export function SectionHeading({ eyebrow, title }: SectionHeadingProps) {
  return (
    <div className="reveal mb-9 max-w-3xl">
      <p className="badge">{eyebrow}</p>
      <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight text-dark md:text-5xl">
        {title}
      </h2>
    </div>
  );
}
