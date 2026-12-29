import { useMemo, useState } from "react";
import { Heart, RotateCcw, SearchX, Sparkles, SlidersHorizontal } from "lucide-react";
import { useSEO } from "../hooks/useSEO";
import { PageHero } from "../components/common/PageHero";
import { SearchInput } from "../components/common/SearchInput";
import { FilterBar } from "../components/common/FilterBar";
import { FormInput } from "../components/common/FormInput";
import { EmptyState } from "../components/common/EmptyState";
import { ProgramCard } from "../components/cards/ProgramCard";
import { PrimaryButton } from "../components/common/PrimaryButton";
import { SecondaryButton } from "../components/common/SecondaryButton";
import { Reveal } from "../components/common/Reveal";
import { programs, PROGRAM_CATEGORIES } from "../data/programs";
import { useMember } from "../context/MemberContext";

export function Programs() {
  useSEO(
    "Training Programs — Strength, HIIT, Boxing & More",
    "Explore 10 structured FitForge training programs from Strength Training and Muscle Building to Boxing, HIIT, Mobility and Beginner Fitness. Filter by goal, level, and search."
  );

  const { state } = useMember();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof PROGRAM_CATEGORIES)[number]>("All");
  const [difficulty, setDifficulty] = useState("All");
  const [favOnly, setFavOnly] = useState(false);

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: programs.length };
    programs.forEach((p) => {
      map[p.category] = (map[p.category] || 0) + 1;
    });
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return programs.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (difficulty !== "All" && p.difficulty !== difficulty) return false;
      if (favOnly && !state.favoritePrograms.includes(p.id)) return false;
      if (q) {
        const haystack = `${p.name} ${p.tagLabel} ${p.focus} ${p.shortDescription} ${p.description}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [query, category, difficulty, favOnly, state.favoritePrograms]);

  const hasActiveFilters =
    query.trim() !== "" || category !== "All" || difficulty !== "All" || favOnly;

  const resetFilters = () => {
    setQuery("");
    setCategory("All");
    setDifficulty("All");
    setFavOnly(false);
  };

  return (
    <>
      <PageHero
        eyebrow="Training Programs · 10 Structured Tracks"
        title={
          <>
            Train With <span className="text-lime">Structure.</span>
          </>
        }
        subtitle="Science-informed, coach-led training blocks built for real progress. From barbell strength and muscle building to boxing conditioning, HIIT, and recovery."
        imageId={9958668}
        imageAlt="Industrial FitForge training floor with barbells, kettlebells, and ropes"
        breadcrumbs={[{ label: "Programs" }]}
        aside={
          <div className="rounded-sm border border-white/15 bg-obsidian/80 p-6 backdrop-blur-md lg:justify-self-end">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-lime">
              <Sparkles className="h-4 w-4" /> Built for all levels
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/85">
              4 difficulty tags, 7 disciplines, 12-week progress blocks, and expert coaches guiding every session.
            </p>
          </div>
        }
      />

      <section className="bg-obsidian py-16 sm:py-24">
        <div className="container-forge">
          {/* Filter & Search Panel */}
          <div className="rounded-sm border border-white/12 bg-graphite p-5 sm:p-7">
            <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr] lg:items-start">
              <SearchInput
                label="Search Programs"
                value={query}
                onChange={setQuery}
                placeholder="Try 'barbell', 'boxing', 'fat loss', 'mobility', 'beginner'..."
              />
              <FormInput
                label="Difficulty Level"
                value={difficulty}
                onChange={setDifficulty}
                options={[
                  { value: "All", label: "All Difficulty Levels" },
                  { value: "Beginner", label: "Beginner" },
                  { value: "Intermediate", label: "Intermediate" },
                  { value: "Advanced", label: "Advanced" },
                ]}
              />
            </div>

            <div className="mt-6">
              <FilterBar
                label="Program Category"
                options={PROGRAM_CATEGORIES.map((c) => ({
                  label: c === "All" ? "All Programs" : c,
                  value: c,
                  count: counts[c] || 0,
                }))}
                value={category}
                onChange={(v) => setCategory(v as (typeof PROGRAM_CATEGORIES)[number])}
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div className="flex flex-wrap items-center gap-4">
                <p className="font-mono text-xs text-fog" aria-live="polite">
                  Showing <span className="text-white font-semibold">{filtered.length}</span> of {programs.length} programs
                </p>
                <button
                  type="button"
                  onClick={() => setFavOnly((f) => !f)}
                  aria-pressed={favOnly}
                  className={`inline-flex items-center gap-2 rounded-sm border px-3 py-2 font-heading text-[11px] font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    favOnly
                      ? "border-lime bg-lime text-obsidian"
                      : "border-white/15 bg-obsidian text-white/85 hover:border-lime/60"
                  }`}
                >
                  <Heart className={`h-3.5 w-3.5 ${favOnly ? "fill-obsidian" : "text-lime"}`} />
                  Saved Favorites ({state.favoritePrograms.length})
                </button>
              </div>

              <button
                type="button"
                onClick={resetFilters}
                disabled={!hasActiveFilters}
                className="inline-flex items-center gap-2 rounded-sm border border-white/15 px-4 py-2 font-heading text-[11px] font-semibold uppercase tracking-wider text-fog transition-all hover:border-lime hover:text-lime disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Clear Filters
              </button>
            </div>
          </div>

          {/* Results */}
          {filtered.length > 0 ? (
            <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((program, idx) => (
                <Reveal key={program.id} delay={(idx % 3) * 60}>
                  <ProgramCard program={program} />
                </Reveal>
              ))}
            </div>
          ) : (
            <EmptyState
              className="mt-12"
              icon={<SearchX className="h-7 w-7" />}
              title="No Programs Found"
              description={
                favOnly
                  ? "You haven't saved any matching programs to favorites yet. Tap the heart icon on any program card to add it here."
                  : `We couldn't find any programs matching "${query || category}" with the current filters. Try broadening your search.`
              }
              action={
                <PrimaryButton onClick={resetFilters} icon={<SlidersHorizontal className="h-4 w-4" />}>
                  Reset All Filters
                </PrimaryButton>
              }
            />
          )}

          {/* Help choosing */}
          <div className="mt-20 grid items-center gap-8 rounded-sm border border-lime/25 bg-gradient-to-r from-graphite to-obsidian p-8 sm:p-10 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-lime">Not sure where to start?</p>
              <h2 className="mt-3 font-heading text-2xl font-bold uppercase text-white sm:text-3xl">
                Let Your Goals Point The Way.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-fog">
                Use our interactive fitness goal calculator for personalized program suggestions based on your lifestyle, or browse our trainers and book a 1-on-1 strategy session.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <PrimaryButton to="/calculator" showArrow>Goal Calculator</PrimaryButton>
              <SecondaryButton to="/trainers">Meet Trainers</SecondaryButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
