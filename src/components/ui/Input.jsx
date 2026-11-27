import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

function Input({
  label,
  name,
  type = "text",
  placeholder,
  icon: Icon,
  iconPosition = "right",
  error,
  helperText,
  required = false,
  disabled = false,
  className = "",
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;

  return (
    <div className="flex w-full flex-col gap-2">
      {label && (
        <label
          htmlFor={name}
          className="text-sm font-semibold text-text-primary"
        >
          {label}
          {required && <span className="mr-1 text-red-500">*</span>}
        </label>
      )}

      <div
        className={`
          flex min-h-11 items-center gap-3 rounded-xl border
          bg-bg-surface px-3 transition-colors
          focus-within:border-brand-primary
          focus-within:ring-2 focus-within:ring-brand-primary/10
          ${error ? "border-red-500" : "border-border-neutral"}
          ${disabled ? "cursor-not-allowed opacity-50" : ""}
        `}
      >
        {Icon && iconPosition === "right" && (
          <Icon size={18} className="shrink-0 text-text-muted" />
        )}

        <input
          id={name}
          name={name}
          type={inputType}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? `${name}-error` : helperText ? `${name}-helper` : undefined
          }
          className={`
            min-w-0 flex-1 bg-transparent py-2 text-sm
            text-text-primary outline-none
            placeholder:text-text-muted
            disabled:cursor-not-allowed
            ${className}
          `}
          {...props}
        />

        {Icon && iconPosition === "left" && (
          <Icon size={18} className="shrink-0 text-text-muted" />
        )}

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            className="shrink-0 text-text-muted hover:text-text-primary"
            aria-label={
              showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"
            }
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>

      {error && (
        <p id={`${name}-error`} className="text-xs text-red-500">
          {error}
        </p>
      )}

      {!error && helperText && (
        <p id={`${name}-helper`} className="text-xs text-text-muted">
          {helperText}
        </p>
      )}
    </div>
  );
}

export default Input;
