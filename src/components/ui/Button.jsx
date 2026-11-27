const variants = {
  primary: "bg-brand-primary text-white hover:bg-brand-primary/90",

  secondary:
    "bg-brand-primary-soft text-brand-primary hover:bg-brand-primary-soft/80",

  outline:
    "border border-border-neutral bg-transparent text-text-primary hover:bg-brand-primary-soft",

  danger: "bg-red-500 text-red-800 hover:bg-red-600",
};

const sizes = {
  sm: "min-h-9 px-3 text-xs",
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-12 px-6 text-base",
};

function Button({
  children,
  variant = "primary",
  size = "md",
  type = "button",
  disabled = false,
  loading = false,
  fullWidth = false,
  className = "",
  ...props
}) {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      className={`
        inline-flex items-center justify-center gap-2
        rounded-full font-semibold
        transition-colors duration-200
        focus-visible:outline-2 focus-visible:outline-offset-2
        focus-visible:outline-brand-primary
        disabled:cursor-not-allowed disabled:opacity-50
        ${variants[variant] ?? variants.primary}
        ${sizes[size] ?? sizes.md}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
      {...props}
    >
      {loading ? "جاري التحميل..." : children}
    </button>
  );
}

export default Button;
