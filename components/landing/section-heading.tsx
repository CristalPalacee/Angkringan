type SectionHeadingProps = {
  kicker: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

export function SectionHeading({
  kicker,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl";

  return (
    <div className={alignment}>
      <p className="section-kicker">{kicker}</p>
      <h2 className="headline-glow mt-4  font-bold text-3xl leading-[1.2] tracking-[0.03em] text-white sm:text-5xl md:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-sm leading-7 text-[var(--brand-smoke)] sm:mt-5 sm:text-base sm:leading-8 md:text-lg">
        {description}
      </p>
    </div>
  );
}
