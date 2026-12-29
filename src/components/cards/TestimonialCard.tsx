import { Quote, Star } from "lucide-react";
import type { Testimonial } from "../../types";

interface TestimonialCardProps {
  testimonial: Testimonial;
  light?: boolean;
}

export function TestimonialCard({ testimonial, light = false }: TestimonialCardProps) {
  const initials = testimonial.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");

  const cardBg = light
    ? "bg-white border-obsidian/12 text-obsidian"
    : "bg-graphite border-white/10 text-white";

  return (
    <article className={`flex h-full flex-col justify-between rounded-sm border p-7 sm:p-8 ${cardBg}`}>
      <div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1" aria-label={`${testimonial.rating} out of 5 stars (sample rating)`}>
            {Array.from({ length: testimonial.rating }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-lime text-lime" aria-hidden="true" />
            ))}
          </div>
          <Quote className={`h-8 w-8 ${light ? "text-obsidian/15" : "text-lime/25"}`} aria-hidden="true" />
        </div>

        <blockquote className={`mt-6 text-base leading-relaxed ${light ? "text-obsidian/85" : "text-white/90"}`}>
          “{testimonial.quote}”
        </blockquote>
      </div>

      <div className={`mt-8 border-t pt-5 ${light ? "border-obsidian/10" : "border-white/10"}`}>
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-obsidian font-heading text-sm font-bold tracking-wider text-lime border border-lime/25">
            {initials}
          </div>
          <div className="min-w-0">
            <p className={`font-heading text-base font-bold ${light ? "text-obsidian" : "text-white"}`}>
              {testimonial.name}
            </p>
            <p className={`text-xs ${light ? "text-obsidian/60" : "text-fog"}`}>{testimonial.program}</p>
          </div>
        </div>
        <p className={`mt-3 font-mono text-[10px] uppercase tracking-wider ${light ? "text-obsidian/40" : "text-fog/50"}`}>
          Sample testimonial · Illustrative demo content
        </p>
      </div>
    </article>
  );
}
