import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
  action?: ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  light = false,
  action,
  className = "",
}: SectionHeadingProps) {
  const titleColor = light ? "text-obsidian" : "text-white";
  const subColor = light ? "text-obsidian/70" : "text-fog";

  return (
    <div
      className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${
        align === "center" ? "md:flex-col md:items-center text-center md:text-center" : ""
      } ${className}`}
    >
      <div className={`max-w-3xl ${align === "center" ? "mx-auto flex flex-col items-center" : ""}`}>
        {eyebrow && (
          <div
            className={`mb-4 flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.24em] ${
              light ? "text-obsidian/80" : "text-lime"
            }`}
          >
            <span className="inline-block h-2 w-2 bg-lime" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
        )}
        <h2 className={`display-lg ${titleColor}`}>{title}</h2>
        {subtitle && (
          <p className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${subColor}`}>
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
