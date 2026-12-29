import { ResponsiveImage } from "./ResponsiveImage";
import { PrimaryButton } from "./PrimaryButton";
import { SecondaryButton } from "./SecondaryButton";

interface CtaBannerProps {
  eyebrow?: string;
  title?: string;
  accentText?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
  imageId?: number;
}

export function CtaBanner({
  eyebrow = "Ready When You Are",
  title = "Stop Waiting.",
  accentText = "Start Forging.",
  description = "Join a community built on discipline, great coaching, and genuine support. Explore our membership options and find the plan that fits your life.",
  primaryLabel = "Explore Memberships",
  primaryTo = "/membership",
  secondaryLabel = "Book a Class",
  secondaryTo = "/schedule",
  imageId = 19132573,
}: CtaBannerProps) {
  return (
    <section className="relative overflow-hidden bg-obsidian py-28 sm:py-36">
      <div className="absolute inset-0">
        <ResponsiveImage
          imageId={imageId}
          alt="Athlete training under dramatic gym lighting at FitForge"
          className="h-full w-full"
          imgClassName="opacity-70"
        />
        <div className="absolute inset-0 bg-obsidian/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/65 to-obsidian/50" />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 65% at 22% 50%, rgba(198, 255, 61, 0.14), transparent 68%)",
          }}
        />
      </div>

      <div className="container-forge relative z-10">
        <div className="max-w-4xl">
          <div className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-lime">
            <span className="h-px w-10 bg-lime" aria-hidden="true" />
            {eyebrow}
          </div>
          <h2 className="display-xl text-white">
            {title} <span className="block text-lime">{accentText}</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-fog sm:text-lg">{description}</p>
          <div className="mt-10 flex flex-col gap-3.5 sm:flex-row">
            <PrimaryButton to={primaryTo} size="lg" showArrow>
              {primaryLabel}
            </PrimaryButton>
            <SecondaryButton to={secondaryTo} size="lg">
              {secondaryLabel}
            </SecondaryButton>
          </div>
          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-fog/60">
            Frontend demonstration — memberships & bookings are simulated locally.
          </p>
        </div>
      </div>
    </section>
  );
}
