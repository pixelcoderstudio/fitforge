import { useCountUp } from "../../hooks/useCountUp";

interface StatisticCardProps {
  value: number;
  suffix?: string;
  label: string;
  detail?: string;
  light?: boolean;
  index?: string;
}

export function StatisticCard({
  value,
  suffix = "",
  label,
  detail,
  light = false,
  index,
}: StatisticCardProps) {
  const { value: displayValue, ref } = useCountUp(value);

  return (
    <div
      ref={ref}
      className={`relative p-6 sm:p-8 ${
        light ? "bg-bone text-obsidian" : "bg-graphite text-white"
      }`}
    >
      {index && (
        <span
          className={`block font-mono text-[11px] tracking-widest ${
            light ? "text-obsidian/40" : "text-fog/60"
          }`}
        >
          {index}
        </span>
      )}
      <div className="mt-2 font-heading text-4xl font-bold tracking-[-0.04em] sm:text-5xl xl:text-6xl">
        {displayValue.toLocaleString("en-US")}
        <span className="text-lime">{suffix}</span>
      </div>
      <p className={`mt-3 font-heading text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] ${light ? "text-obsidian" : "text-white"}`}>
        {label}
      </p>
      {detail && (
        <p className={`mt-2 text-xs leading-relaxed ${light ? "text-obsidian/60" : "text-fog"}`}>
          {detail}
        </p>
      )}
    </div>
  );
}
