interface TabOption {
  id: string;
  label: string;
  count?: number;
}

interface TabsProps {
  tabs: TabOption[];
  activeTab: string;
  onChange: (id: string) => void;
  variant?: "underline" | "pills";
  light?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function Tabs({
  tabs,
  activeTab,
  onChange,
  variant = "pills",
  light = false,
  ariaLabel = "Tabs",
  className = "",
}: TabsProps) {
  if (variant === "underline") {
    return (
      <div
        role="tablist"
        aria-label={ariaLabel}
        className={`flex gap-6 overflow-x-auto border-b no-scrollbar ${
          light ? "border-obsidian/15" : "border-white/12"
        } ${className}`}
      >
        {tabs.map((tab) => {
          const active = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => onChange(tab.id)}
              className={`relative shrink-0 pb-4 font-heading text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                active
                  ? light
                    ? "text-obsidian"
                    : "text-lime"
                  : light
                  ? "text-obsidian/55 hover:text-obsidian"
                  : "text-fog hover:text-white"
              }`}
            >
              {tab.label}
              {typeof tab.count === "number" && (
                <span
                  className={`ml-2 rounded-sm px-1.5 py-0.5 font-mono text-[10px] ${
                    active ? "bg-lime text-obsidian" : light ? "bg-obsidian/10 text-obsidian" : "bg-white/10 text-white"
                  }`}
                >
                  {tab.count}
                </span>
              )}
              {active && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-lime" />}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div role="tablist" aria-label={ariaLabel} className={`flex flex-wrap gap-2 ${className}`}>
      {tabs.map((tab) => {
        const active = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={`rounded-sm border px-4 py-2.5 font-heading text-xs font-semibold uppercase tracking-[0.1em] transition-all cursor-pointer ${
              active
                ? "border-lime bg-lime text-obsidian"
                : light
                ? "border-obsidian/15 bg-white text-obsidian/80 hover:border-obsidian hover:text-obsidian"
                : "border-white/12 bg-graphite/60 text-fog hover:border-white/35 hover:text-white"
            }`}
          >
            {tab.label}
            {typeof tab.count === "number" && (
              <span className={`ml-2 font-mono ${active ? "text-obsidian/70" : light ? "text-obsidian/45" : "text-fog/70"}`}>
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
