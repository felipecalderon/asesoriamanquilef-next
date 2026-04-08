type ImagePlaceholderProps = {
  label: string;
  className?: string;
};

export const ImagePlaceholder = ({
  label,
  className = "",
}: ImagePlaceholderProps) => {
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative overflow-hidden rounded-2xl border border-border bg-highlight ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(123,85,196,0.18),_transparent_60%)]" />
      <div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-accent/30 blur-2xl" />
      <div className="absolute -top-10 -left-10 h-28 w-28 rounded-full bg-secondary/25 blur-2xl" />
      <div className="relative flex h-full w-full items-end p-4">
        <span className="rounded-full border border-border bg-surface/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-muted">
          {label}
        </span>
      </div>
    </div>
  );
};
