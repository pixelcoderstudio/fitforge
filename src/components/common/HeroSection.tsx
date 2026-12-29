import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { ResponsiveImage } from "./ResponsiveImage";
import { PrimaryButton } from "./PrimaryButton";
import { SecondaryButton } from "./SecondaryButton";
import { BrandSeal } from "./BrandSeal";

interface TrustItem {
  value: string;
  label: string;
}

interface HeroSectionProps {
  imageId: number;
  imageAlt: string;
  eyebrow: string;
  lines: string[];
  accentLine: string;
  description: string;
  primaryCta: { label: string; to: string };
  secondaryCta: { label: string; to: string };
  trustItems: TrustItem[];
  aside?: ReactNode;
  imageClassName?: string;
  showSeal?: boolean;
}

export function HeroSection({
  imageId,
  imageAlt,
  eyebrow,
  lines,
  accentLine,
  description,
  primaryCta,
  secondaryCta,
  trustItems,
  aside,
  imageClassName = "object-cover",
  showSeal = false,
}: HeroSectionProps) {
  const scrollDown = () => {
    const el = document.getElementById("brand-intro");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-[94svh] flex-col justify-center overflow-hidden bg-obsidian pt-28 pb-28 sm:pt-32 sm:pb-32">
      {/* Full-bleed cinematic image */}
      <div className="absolute inset-0">
        <ResponsiveImage
          imageId={imageId}
          alt={imageAlt}
          priority
          className="h-full w-full"
          imgClassName={imageClassName}
          fallbackText="BUILD STRENGTH"
        />
        {/* Extra mobile legibility veil over center portrait */}
        <div className="absolute inset-0 bg-obsidian/50 md:hidden" aria-hidden="true" />
        {/* Clean directional gradient for razor-sharp text over left side */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(16,17,18,0.96) 0%, rgba(16,17,18,0.88) 30%, rgba(16,17,18,0.45) 58%, rgba(16,17,18,0.12) 100%)",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(16,17,18,0.5) 0%, rgba(16,17,18,0) 22%, rgba(16,17,18,0) 68%, rgba(16,17,18,0.92) 100%)",
          }}
          aria-hidden="true"
        />
      </div>

      {showSeal && (
        <div className="pointer-events-none absolute bottom-36 right-12 z-10 hidden xl:block">
          <BrandSeal />
        </div>
      )}

      {/* Vertical editorial side label */}
      <div
        className="pointer-events-none absolute right-8 top-1/2 hidden -translate-y-1/2 rotate-90 items-center gap-4 font-mono text-[10px] uppercase tracking-[0.45em] text-white/40 xl:flex"
        aria-hidden="true"
      >
        <span>Est. 2014 — Forge District</span>
        <span className="h-px w-14 bg-white/25" />
      </div>

      <div className="container-forge relative z-10">
        <div className={`grid items-center gap-12 ${aside ? "lg:grid-cols-[1.45fr_1fr]" : ""}`}>
          <div>
            <div className="mb-6 inline-flex items-center gap-3 rounded-sm border border-lime/30 bg-obsidian/75 px-3.5 py-2 backdrop-blur-md">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
              </span>
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-white sm:text-xs">
                {eyebrow}
              </span>
            </div>

            <h1 className={`display-hero text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.35)] ${aside ? "" : "max-w-4xl"}`}>
              {lines.map((line, idx) => (
                <span key={idx}>
                  <span className="block">{line}</span>{" "}
                </span>
              ))}
              <span className="block text-lime">{accentLine}</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              {description}
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
              <PrimaryButton to={primaryCta.to} size="lg" showArrow>
                {primaryCta.label}
              </PrimaryButton>
              <SecondaryButton to={secondaryCta.to} size="lg" className="bg-obsidian/45 backdrop-blur-sm">
                {secondaryCta.label}
              </SecondaryButton>
            </div>

            {/* Trust indicators */}
            <div className="mt-10 grid max-w-2xl grid-cols-2 gap-5 border-t border-white/15 pt-6 sm:grid-cols-4 sm:gap-4">
              {trustItems.map((item) => (
                <div key={item.label} className="border-l border-lime/50 pl-3.5">
                  <div className="font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {item.value}
                  </div>
                  <div className="mt-1 text-xs leading-snug text-white/65">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          {aside && <div className="w-full max-w-md lg:ml-auto lg:justify-self-end">{aside}</div>}
        </div>

        <div className="mt-8 flex items-center justify-between text-xs text-white/50">
          <button
            type="button"
            onClick={scrollDown}
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] transition-colors hover:text-lime cursor-pointer"
          >
            Scroll to explore
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </button>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] sm:inline">
            Sample club concept · Demo content
          </span>
        </div>
      </div>
    </section>
  );
}
