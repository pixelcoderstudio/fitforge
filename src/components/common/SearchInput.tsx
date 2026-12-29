import { Search, X } from "lucide-react";
import { useId } from "react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  light?: boolean;
  className?: string;
}

export function SearchInput({
  value,
  onChange,
  placeholder = "Search...",
  label = "Search",
  light = false,
  className = "",
}: SearchInputProps) {
  const id = useId();

  return (
    <div className={`w-full ${className}`}>
      <label
        htmlFor={id}
        className={`mb-2.5 block font-heading text-xs font-semibold uppercase tracking-[0.14em] ${
          light ? "text-obsidian/75" : "text-fog"
        }`}
      >
        {label}
      </label>
      <div className="relative">
        <Search
          className={`pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 ${
            light ? "text-obsidian/50" : "text-fog"
          }`}
          aria-hidden="true"
        />
        <input
          id={id}
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full rounded-sm border py-3.5 pl-11 pr-11 text-sm transition-colors outline-none [&::-webkit-search-cancel-button]:hidden ${
            light
              ? "border-obsidian/20 bg-white text-obsidian placeholder:text-obsidian/40 hover:border-obsidian/40 focus:border-obsidian"
              : "border-white/15 bg-graphite text-white placeholder:text-fog/50 hover:border-white/30 focus:border-lime"
          }`}
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Clear search"
            className={`absolute right-3 top-1/2 -translate-y-1/2 rounded-sm p-1.5 transition-colors cursor-pointer ${
              light
                ? "text-obsidian/50 hover:bg-obsidian/10 hover:text-obsidian"
                : "text-fog hover:bg-white/10 hover:text-white"
            }`}
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
