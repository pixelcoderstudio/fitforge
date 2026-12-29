import type { ReactNode } from "react";
import { Inbox } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
  icon?: ReactNode;
  light?: boolean;
  className?: string;
}

export function EmptyState({
  title,
  description,
  action,
  icon,
  light = false,
  className = "",
}: EmptyStateProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-sm border border-dashed px-6 py-16 text-center ${
        light
          ? "border-obsidian/20 bg-white/60 text-obsidian"
          : "border-white/15 bg-graphite/40 text-white"
      } ${className}`}
    >
      <div
        className={`mb-6 flex h-16 w-16 items-center justify-center rounded-sm border ${
          light
            ? "border-obsidian/15 bg-bone text-obsidian"
            : "border-lime/25 bg-lime/[0.06] text-lime"
        }`}
      >
        {icon || <Inbox className="h-7 w-7" aria-hidden="true" />}
      </div>
      <h3 className="font-heading text-xl font-bold uppercase tracking-tight sm:text-2xl">{title}</h3>
      <p className={`mt-3 max-w-md text-sm leading-relaxed ${light ? "text-obsidian/65" : "text-fog"}`}>
        {description}
      </p>
      {action && <div className="mt-7 flex flex-wrap justify-center gap-3">{action}</div>}
    </div>
  );
}
