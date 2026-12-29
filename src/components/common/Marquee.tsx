interface MarqueeProps {
  items?: string[];
  variant?: "lime" | "dark";
}

export function Marquee({
  items = [
    "STRENGTH TRAINING",
    "HIIT CONDITIONING",
    "BOXING CLUB",
    "MOBILITY & RECOVERY",
    "ELITE COACHING",
    "ATHLETIC PERFORMANCE",
    "NO EGO. JUST WORK.",
  ],
  variant = "lime",
}: MarqueeProps) {
  const cleaned = items;
  const repeated = [...cleaned, ...cleaned, ...cleaned, ...cleaned];

  const bgClass =
    variant === "lime"
      ? "bg-lime text-obsidian"
      : "bg-graphite text-white border-y border-white/10";

  return (
    <div className={`marquee-wrapper relative overflow-hidden py-4 ${bgClass}`} aria-hidden="true">
      <div className="animate-marquee flex w-max items-center gap-10">
        {[...repeated, ...repeated].map((word, idx) => (
          <span key={idx} className="flex items-center gap-10">
            <span className="font-heading text-base font-bold uppercase tracking-[0.16em] sm:text-lg">
              {word}
            </span>
            <span className={`text-xl font-bold ${variant === "lime" ? "text-obsidian/50" : "text-lime"}`}>
              //
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
