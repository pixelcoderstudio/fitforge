interface FilterOption {
  label: string;
  value: string;
  count?: number;
}

interface FilterBarProps {
  options: FilterOption[];
  value: string;
  onChange: (value: string) => void;
  light?: boolean;
  label?: string;
  ariaLabel?: string;
  className?: string;
  size?: "sm" | "md";
}

export function FilterBar({
  options,
  value,
  onChange,
  light = false,
  label,
  ariaLabel = "Category filters",
  className = "",
  size = "md",
}: FilterBarProps) {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <p
          className={`mb-3 font-heading text-xs font-semibold uppercase tracking-[0.16em] ${
            light ? "text-obsidian/70" : "text-fog"
          }`}
        >
          {label}
        </p>
      )}
      <div role="group" aria-label={ariaLabel} className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = opt.value === value;
          return (
            <button
              key={opt.value}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(opt.value)}
              className={`inline-flex items-center gap-2 rounded-sm border font-heading font-semibold uppercase transition-all duration-200 cursor-pointer ${
                size === "sm" ? "px-3 py-2 text-[11px]" : "px-4 py-2.5 text-xs"
              } ${
                active
                  ? light
                    ? "border-obsidian bg-obsidian text-white"
                    : "border-lime bg-lime text-obsidian shadow-[0_0_24px_-10px_rgba(198,255,61,0.6)]"
                  : light
                  ? "border-obsidian/15 bg-white text-obsidian/80 hover:border-obsidian hover:text-obsidian"
                  : "border-white/12 bg-graphite/50 text-fog hover:border-white/35 hover:text-white"
              }`}
            >
              <span>{opt.label}</span>
              {typeof opt.count === "number" && (
                <span
                  className={`font-mono text-[10px] ${
                    active ? (light ? "text-lime" : "text-obsidian/65") : light ? "text-obsidian/40" : "text-fog/60"
                  }`}
                >
                  {opt.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
