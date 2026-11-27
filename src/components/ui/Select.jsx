import { ChevronDown } from "lucide-react";

function Select({
  label,
  name,
  options = [],
  placeholder = "اختر...",
  value,
  onChange,
  error,
  helperText,
  disabled = false,
  required = false,
  className = "",
  ...props
}) {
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

      <div className="relative">
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? `${name}-error` : helperText ? `${name}-helper` : undefined
          }
          className={`
            min-h-11 w-full appearance-none rounded-xl
            border bg-bg-surface px-3 py-2 pl-10
            text-sm text-text-primary outline-none
            transition-colors
            focus:border-brand-primary
            focus:ring-2 focus:ring-brand-primary/10
            disabled:cursor-not-allowed disabled:opacity-50
            ${error ? "border-red-500" : "border-border-neutral"}
            ${className}
          `}
          {...props}
        >
          <option value="" disabled>
            {placeholder}
          </option>

          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <ChevronDown
          size={18}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
        />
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

export default Select;
