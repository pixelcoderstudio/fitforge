interface LoadingStateProps {
  label?: string;
  light?: boolean;
}

export function LoadingState({ label = "Loading...", light = false }: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex items-center justify-center gap-3 py-12 ${
        light ? "text-obsidian" : "text-fog"
      }`}
    >
      <span
        className={`h-5 w-5 animate-spin rounded-full border-2 ${
          light ? "border-obsidian/20 border-t-obsidian" : "border-lime/25 border-t-lime"
        }`}
        aria-hidden="true"
      />
      <span className="font-heading text-xs font-semibold uppercase tracking-[0.2em]">{label}</span>
    </div>
  );
}
