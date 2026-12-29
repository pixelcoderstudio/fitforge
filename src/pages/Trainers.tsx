import { useMemo, useState } from "react";
import { RotateCcw, SearchX, ShieldCheck } from "lucide-react";
import { useSEO } from "../hooks/useSEO";
import { PageHero } from "../components/common/PageHero";
import { SearchInput } from "../components/common/SearchInput";
import { FilterBar } from "../components/common/FilterBar";
import { EmptyState } from "../components/common/EmptyState";
import { PrimaryButton } from "../components/common/PrimaryButton";
import { SecondaryButton } from "../components/common/SecondaryButton";
import { TrainerCard } from "../components/cards/TrainerCard";
import { Reveal } from "../components/common/Reveal";
import { trainers, TRAINER_SPECIALIZATIONS } from "../data/trainers";

export function Trainers() {
  useSEO(
    "Our Personal Trainers & Coaches",
    "Meet the FitForge coaching team — certified specialists in strength, muscle building, weight management, boxing, functional fitness, and mobility. Filter by specialization."
  );

  const [specialization, setSpecialization] = useState("All");
  const [query, setQuery] = useState("");
  const [minExp, setMinExp] = useState("0");

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: trainers.length };
    trainers.forEach((t) => {
      map[t.specialization] = (map[t.specialization] || 0) + 1;
    });
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const minYears = Number(minExp);
    return trainers.filter((t) => {
      if (specialization !== "All" && t.specialization !== specialization) return false;
      if (t.experienceYears < minYears) return false;
      if (q) {
        const hay = `${t.name} ${t.title} ${t.specialization} ${t.shortBio} ${t.specializations.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [specialization, query, minExp]);

  const hasFilters = specialization !== "All" || query.trim() !== "" || minExp !== "0";

  return (
    <>
      <PageHero
        eyebrow="Expert Coaching Team · Sample Profiles"
        title={
          <>
            Meet The <span className="text-lime">Coaches.</span>
          </>
        }
        subtitle="Certified specialists who combine deep technical knowledge with real human coaching. Find the right coach for your goals and book a demo session today."
        imageId={7688862}
        imageAlt="FitForge coach observing an athlete performing a plyometric box jump"
        breadcrumbs={[{ label: "Trainers" }]}
        aside={
          <div className="rounded-sm border border-white/15 bg-obsidian/80 p-6 backdrop-blur-md">
            <p className="font-mono text-[11px] uppercase tracking-widest text-lime">Sample Coach Personas</p>
            <p className="mt-3 text-xs leading-relaxed text-white/80">
              All trainers, certifications, and bios are editable demonstration profiles created for this template.
            </p>
          </div>
        }
      />

      <section className="bg-obsidian py-16 sm:py-24">
        <div className="container-forge">
          {/* Filter panel */}
          <div className="rounded-sm border border-white/12 bg-graphite p-5 sm:p-7">
            <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.6fr]">
              <SearchInput
                label="Search Coaches"
                value={query}
                onChange={setQuery}
                placeholder="Search by name, skill, or method (e.g. powerlifting, pads, hips)..."
              />
              <FilterBar
                label="Filter by Specialization"
                options={TRAINER_SPECIALIZATIONS.map((s) => ({
                  label: s === "All" ? "All Specializations" : s,
                  value: s,
                  count: counts[s] || 0,
                }))}
                value={specialization}
                onChange={setSpecialization}
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div className="flex flex-wrap items-center gap-4">
                <p className="font-mono text-xs text-fog" aria-live="polite">
                  Showing <span className="font-semibold text-white">{filtered.length}</span> of {trainers.length} trainers
                  {specialization !== "All" && (
                    <> · <span className="text-lime">{specialization}</span></>
                  )}
                </p>
                <label className="inline-flex items-center gap-2 text-xs text-fog">
                  <span className="hidden sm:inline">Min. Experience:</span>
                  <select
                    value={minExp}
                    onChange={(e) => setMinExp(e.target.value)}
                    aria-label="Filter by minimum years of experience"
                    className="rounded-sm border border-white/15 bg-obsidian px-3 py-1.5 text-xs font-semibold text-white hover:border-lime cursor-pointer"
                  >
                    <option value="0">Any Experience</option>
                    <option value="9">9+ Years</option>
                    <option value="10">10+ Years</option>
                    <option value="12">12+ Years</option>
                  </select>
                </label>
              </div>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSpecialization("All");
                  setMinExp("0");
                }}
                disabled={!hasFilters}
                className="inline-flex items-center gap-2 rounded-sm border border-white/15 px-4 py-2 font-heading text-[11px] font-semibold uppercase tracking-wider text-fog transition-all hover:border-lime hover:text-lime disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Clear Filters
              </button>
            </div>
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((trainer, idx) => (
                <Reveal key={trainer.id} delay={(idx % 3) * 70}>
                  <TrainerCard trainer={trainer} />
                </Reveal>
              ))}
            </div>
          ) : (
            <EmptyState
              className="mt-12"
              icon={<SearchX className="h-7 w-7" />}
              title="No Coaches Match Your Search"
              description={`We couldn't find any trainers for ${query ? `"${query}"` : "this filter"}${specialization !== "All" ? ` in ${specialization}` : ""}. Try searching a broader skill or viewing all specializations.`}
              action={
                <PrimaryButton
                  onClick={() => {
                    setQuery("");
                    setSpecialization("All");
                  }}
                >
                  Show All 6 Trainers
                </PrimaryButton>
              }
            />
          )}

          {/* Coaching promise banner */}
          <div className="mt-24 rounded-sm border border-white/12 bg-gradient-to-r from-graphite via-graphite to-obsidian p-8 sm:p-12">
            <div className="grid items-center gap-10 lg:grid-cols-[1.5fr_1fr]">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-lime">
                  <ShieldCheck className="h-4 w-4" /> The FitForge Coaching Standard
                </div>
                <h2 className="mt-4 display-md text-white">Not Sure Who Fits Your Goal?</h2>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-fog sm:text-base">
                  Every journey looks different. Book a one-on-one strategy consultation with our Weight Management & Beginner Coach Marcus Cole, or explore sample programs to see what resonates.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <PrimaryButton to="/programs" showArrow>Browse Programs</PrimaryButton>
                <SecondaryButton to="/schedule">View Group Classes</SecondaryButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
