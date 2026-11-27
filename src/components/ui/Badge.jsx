function Badge({ children, variant = "neutral", size = "md", className = "" }) {
  const variants = {
    neutral: "bg-slate-100 text-slate-700",
    primary: "bg-brand-primary-soft text-brand-primary",
    success: "bg-success-bg text-success",
    warning: "bg-status-warning-bg text-status-warning",
    info: "bg-status-info-bg text-status-info",
    danger: "bg-red-100 text-red-700",
    purple: "bg-accent-purple-soft text-accent-purple",
  };

  const sizes = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1 text-xs",
    lg: "px-3.5 py-1.5 text-sm",
  };

  return (
    <span
      className={`
        inline-flex w-fit items-center justify-center
        rounded-full font-semibold whitespace-nowrap
        ${variants[variant] ?? variants.neutral}
        ${sizes[size] ?? sizes.md}
        ${className}
      `}
    >
      {children}
    </span>
  );
}

export default Badge;
