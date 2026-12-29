import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { ResponsiveImage } from "./ResponsiveImage";

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  imageId: number;
  imageAlt: string;
  breadcrumbs?: BreadcrumbItem[];
  aside?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  imageId,
  imageAlt,
  breadcrumbs = [],
  aside,
}: PageHeroProps) {
  return (
    <section className="relative flex min-h-[50vh] items-end overflow-hidden bg-obsidian pt-28 pb-14 sm:min-h-[56vh] sm:pt-36 sm:pb-20">
      <div className="absolute inset-0">
        <ResponsiveImage
          imageId={imageId}
          alt={imageAlt}
          priority
          className="h-full w-full"
          imgClassName="object-cover object-center brightness-125 contrast-110"
          fallbackText={eyebrow}
        />
        {/* Controlled gradients: left legibility + bottom blend, leaving photography visible on the right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(16,17,18,0.96) 0%, rgba(16,17,18,0.88) 32%, rgba(16,17,18,0.62) 58%, rgba(16,17,18,0.22) 100%)",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(16,17,18,0.45) 0%, rgba(16,17,18,0) 25%, rgba(16,17,18,0) 65%, #101112 100%)",
          }}
          aria-hidden="true"
        />
      </div>

      <div className="container-forge relative z-10 w-full">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-fog">
          <Link to="/" className="transition-colors hover:text-lime">
            Home
          </Link>
          {breadcrumbs.map((b, i) => (
            <span key={`${b.label}-${i}`} className="flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 text-fog/50" aria-hidden="true" />
              {b.to ? (
                <Link to={b.to} className="transition-colors hover:text-lime">
                  {b.label}
                </Link>
              ) : (
                <span className="text-white">{b.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className={`grid items-end gap-10 ${aside ? "lg:grid-cols-[1.65fr_1fr]" : ""}`}>
          <div className="max-w-4xl">
            <div className="mb-4 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.24em] text-lime">
              <span className="h-2 w-2 bg-lime" aria-hidden="true" />
              {eyebrow}
            </div>
            <h1 className="display-xl text-white">{title}</h1>
            {subtitle && (
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-fog sm:text-lg">{subtitle}</p>
            )}
          </div>
          {aside && <div>{aside}</div>}
        </div>
      </div>
    </section>
  );
}
