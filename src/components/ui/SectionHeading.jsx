function SectionHeading({
  title,
  description,
  align = "right",
  size = "md",
  className = "",
}) {
  const headingSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
    xl: "text-3xl",
  };

  const alignment = {
    right: "text-right",
    center: "text-center",
    left: "text-left",
  };

  return (
    <div
      className={`
        flex flex-col gap-2
        ${alignment[align] ?? alignment.right}
        ${className}
      `}
    >
      {title && (
        <h2
          className={`
            font-bold text-text-primary
            ${headingSizes[size] ?? headingSizes.md}
          `}
        >
          {title}
        </h2>
      )}

      {description && (
        <p className="text-sm leading-7 text-text-muted">{description}</p>
      )}
    </div>
  );
}

export default SectionHeading;
