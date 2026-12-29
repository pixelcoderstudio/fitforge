import { useSEO } from "../hooks/useSEO";
import { PrimaryButton } from "../components/common/PrimaryButton";
import { SecondaryButton } from "../components/common/SecondaryButton";

export function NotFound() {
  useSEO("Page Not Found (404)", "The page you're looking for doesn't exist. Explore FitForge programs, classes, trainers, and memberships.");

  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-obsidian pt-32 pb-24 text-center">
      <div className="absolute inset-0 bg-grid-dark opacity-50" aria-hidden="true" />
      <div className="container-forge relative z-10">
        <p className="font-heading text-8xl font-bold tracking-tighter text-lime sm:text-[10rem] leading-none">404</p>
        <h1 className="mt-6 display-lg text-white">Wrong Turn At The Gym.</h1>
        <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-fog sm:text-base">
          The page you're looking for isn't on our floor plan. Let's get you back to training, classes, or your dashboard.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3.5">
          <PrimaryButton to="/" size="lg" showArrow>Back To Home</PrimaryButton>
          <SecondaryButton to="/programs" size="lg">Explore Programs</SecondaryButton>
          <SecondaryButton to="/schedule" size="lg">Class Schedule</SecondaryButton>
        </div>
      </div>
    </section>
  );
}
