type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center items-center mx-auto" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-4 max-w-2xl ${alignment} ${className}`}>
      {eyebrow && (
        <span className="text-sm font-semibold uppercase tracking-wider text-teal">
          {eyebrow}
        </span>
      )}
      <h2 className="w-full text-3xl sm:text-4xl font-bold tracking-tight text-navy-dark text-balance">
        {title}
      </h2>
      {description && (
        <p className="w-full text-lg text-slate-600 text-balance">{description}</p>
      )}
    </div>
  );
}
