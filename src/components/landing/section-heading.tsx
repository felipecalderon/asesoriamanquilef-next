type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export const SectionHeading = ({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) => {
  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <span className="text-xs font-semibold uppercase tracking-[0.3em] text-secondary">
        {eyebrow}
      </span>
      <h2 className="text-3xl font-semibold text-primary sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-sm text-muted sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
};
