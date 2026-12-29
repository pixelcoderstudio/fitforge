import type { ReactNode } from "react";
import { useId } from "react";

interface FormInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  type?: string;
  placeholder?: string;
  error?: string;
  hint?: string;
  required?: boolean;
  multiline?: boolean;
  rows?: number;
  options?: { value: string; label: string }[];
  theme?: "dark" | "light";
  min?: string | number;
  max?: string | number;
  step?: string | number;
  disabled?: boolean;
  autoComplete?: string;
  leftIcon?: ReactNode;
  className?: string;
  hideLabel?: boolean;
}

export function FormInput({
  label,
  value,
  onChange,
  onBlur,
  type = "text",
  placeholder,
  error,
  hint,
  required = false,
  multiline = false,
  rows = 4,
  options,
  theme = "dark",
  min,
  max,
  step,
  disabled = false,
  autoComplete,
  leftIcon,
  className = "",
  hideLabel = false,
}: FormInputProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  const baseField = `w-full rounded-sm border text-sm transition-colors duration-200 outline-none ${
    leftIcon ? "pl-11 pr-4" : "px-4"
  } ${multiline ? "py-3.5 resize-y leading-relaxed" : "py-3.5"}`;

  const mergedColors = error
    ? theme === "dark"
      ? "bg-red-500/[0.06] border-red-400 text-white"
      : "bg-red-50 border-red-500 text-obsidian"
    : theme === "dark"
    ? "bg-obsidian/90 border-white/15 text-white placeholder:text-fog/50 hover:border-white/30 focus:border-lime"
    : "bg-white border-obsidian/20 text-obsidian placeholder:text-obsidian/40 hover:border-obsidian/40 focus:border-obsidian";

  const sharedProps = {
    id,
    value,
    onBlur,
    disabled,
    required,
    "aria-required": required || undefined,
    "aria-invalid": Boolean(error) || undefined,
    "aria-describedby": error ? errorId : hint ? hintId : undefined,
    className: `${baseField} ${mergedColors} disabled:opacity-50`,
  };

  return (
    <div className={`w-full ${className}`}>
      <label
        htmlFor={id}
        className={`block text-xs font-semibold uppercase tracking-[0.12em] mb-2.5 font-heading ${
          hideLabel ? "sr-only" : ""
        } ${theme === "dark" ? "text-white/90" : "text-obsidian"}`}
      >
        {label}
        {required && (
          <span className="ml-1 text-lime" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <div className="relative">
        {leftIcon && !multiline && (
          <div
            className={`pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 ${
              theme === "dark" ? "text-fog" : "text-obsidian/50"
            }`}
            aria-hidden="true"
          >
            {leftIcon}
          </div>
        )}

        {multiline ? (
          <textarea
            {...sharedProps}
            rows={rows}
            placeholder={placeholder}
            onChange={(e) => onChange(e.target.value)}
          />
        ) : options ? (
          <select
            {...sharedProps}
            onChange={(e) => onChange(e.target.value)}
            className={`${sharedProps.className} ${theme === "dark" ? "bg-graphite" : ""}`}
          >
            {options.map((opt) => (
              <option
                key={opt.value}
                value={opt.value}
                className={theme === "dark" ? "bg-obsidian text-white" : "bg-white text-obsidian"}
              >
                {opt.label}
              </option>
            ))}
          </select>
        ) : (
          <input
            {...sharedProps}
            type={type}
            placeholder={placeholder}
            min={min}
            max={max}
            step={step}
            autoComplete={autoComplete}
            onChange={(e) => onChange(e.target.value)}
          />
        )}
      </div>

      {error ? (
        <p
          id={errorId}
          role="alert"
          className={`mt-2 flex items-center gap-1.5 text-xs font-medium ${
            theme === "dark" ? "text-red-300" : "text-red-600"
          }`}
        >
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className={`mt-2 text-xs ${theme === "dark" ? "text-fog" : "text-obsidian/60"}`}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}
