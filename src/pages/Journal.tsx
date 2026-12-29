import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Clock, RotateCcw, SearchX } from "lucide-react";
import { useSEO } from "../hooks/useSEO";
import { PageHero } from "../components/common/PageHero";
import { SectionHeading } from "../components/common/SectionHeading";
import { SearchInput } from "../components/common/SearchInput";
import { FilterBar } from "../components/common/FilterBar";
import { PrimaryButton } from "../components/common/PrimaryButton";
import { ArticleCard } from "../components/cards/ArticleCard";
import { ResponsiveImage } from "../components/common/ResponsiveImage";
import { EmptyState } from "../components/common/EmptyState";
import { Reveal } from "../components/common/Reveal";
import { articles, ARTICLE_CATEGORIES } from "../data/articles";
import { formatDate } from "../utils/format";

export function Journal() {
  useSEO(
    "Fitness Journal — Strength, Recovery & Training Guides",
    "Read expert-written training guides on strength, beginner fitness, recovery, mobility, consistency, technique, motivation, and workout habits from the FitForge coaching team."
  );

  const featured = articles.find((a) => a.featured) || articles[0];
  const [category, setCategory] = useState<(typeof ARTICLE_CATEGORIES)[number]>("All");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: articles.length };
    articles.forEach((a) => {
      map[a.category] = (map[a.category] || 0) + 1;
    });
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (category !== "All" && a.category !== category) return false;
      if (q) {
        const hay = `${a.title} ${a.excerpt} ${a.category} ${a.authorName} ${a.keyTakeaways.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [category, query]);

  const hasFilters = category !== "All" || query.trim() !== "";

  return (
    <>
      <PageHero
        eyebrow="The FitForge Journal · Editorial"
        title={
          <>
            Fuel Your <span className="text-lime">Knowledge.</span>
          </>
        }
        subtitle="Straight-talking articles from our coaching team on strength, technique, recovery, mobility, and the habits that make fitness stick for life."
        imageId={4761349}
        imageAlt="Dynamic gym scene with an athlete training explosively on a plyometric box"
        breadcrumbs={[{ label: "Fitness Journal" }]}
      />

      {/* Featured article */}
      <section className="bg-obsidian pt-16 pb-8 sm:pt-24">
        <div className="container-forge">
          <div className="mb-5 flex items-center justify-between">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-lime">Editor's Pick · Featured Story</p>
            <span className="font-mono text-xs text-fog">08 Articles Available</span>
          </div>

          <Reveal>
            <article className="grid overflow-hidden rounded-sm border border-white/12 bg-graphite lg:grid-cols-12">
              <Link
                to={`/journal/${featured.slug}`}
                className="group relative block aspect-[16/10] overflow-hidden lg:col-span-7 lg:aspect-auto"
                aria-label={`Read featured article: ${featured.title}`}
              >
                <ResponsiveImage
                  imageId={featured.imageId}
                  alt={featured.imageAlt}
                  className="h-full w-full"
                  imgClassName="group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/50 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-graphite/30" />
                <span className="absolute left-5 top-5 rounded-sm bg-lime px-3 py-1.5 font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-obsidian">
                  Featured
                </span>
              </Link>

              <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-5">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-fog">
                  <span className="text-lime uppercase font-semibold">{featured.category}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {featured.readTime}
                  </span>
                </div>

                <h2 className="mt-4 font-heading text-2xl font-bold uppercase leading-tight tracking-tight text-white sm:text-3xl xl:text-4xl">
                  <Link to={`/journal/${featured.slug}`} className="hover:text-lime transition-colors">
                    {featured.title}
                  </Link>
                </h2>

                <p className="mt-5 text-sm leading-relaxed text-fog sm:text-base">{featured.excerpt}</p>

                <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-6">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-obsidian font-heading text-sm font-bold text-lime border border-lime/25">
                    {featured.authorName.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="font-heading text-sm font-bold text-white">
                      {featured.authorTrainerSlug ? (
                        <Link to={`/trainers/${featured.authorTrainerSlug}`} className="hover:text-lime hover:underline">
                          {featured.authorName}
                        </Link>
                      ) : (
                        featured.authorName
                      )}
                    </p>
                    <p className="text-xs text-fog">{featured.authorRole} · {formatDate(featured.publishedAt)}</p>
                  </div>
                </div>

                <div className="mt-8">
                  <PrimaryButton to={`/journal/${featured.slug}`} showArrow>
                    Read Featured Story
                  </PrimaryButton>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* Search & category filters + cards */}
      <section className="bg-obsidian py-16 sm:py-24">
        <div className="container-forge">
          <SectionHeading
            eyebrow="All Articles"
            title="From The Coaching Floor."
          />

          <div className="mt-10 rounded-sm border border-white/12 bg-graphite p-5 sm:p-7">
            <div className="grid items-start gap-6 lg:grid-cols-[1.3fr_2fr]">
              <SearchInput
                label="Search Articles"
                value={query}
                onChange={setQuery}
                placeholder="Search strength, sleep, beginner, protein..."
              />
              <FilterBar
                label="Article Topics"
                size="sm"
                options={ARTICLE_CATEGORIES.map((c) => ({
                  label: c === "All" ? "All Topics" : c,
                  value: c,
                  count: counts[c] || 0,
                }))}
                value={category}
                onChange={(v) => setCategory(v as (typeof ARTICLE_CATEGORIES)[number])}
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <p className="font-mono text-xs text-fog" aria-live="polite">
                Showing <span className="font-semibold text-white">{filtered.length}</span> of {articles.length} articles
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory("All");
                  setQuery("");
                }}
                disabled={!hasFilters}
                className="inline-flex items-center gap-2 rounded-sm border border-white/15 px-4 py-2 font-heading text-[11px] font-semibold uppercase tracking-wider text-fog transition-all hover:border-lime hover:text-lime disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Clear Filters
              </button>
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((article, idx) => (
                <Reveal key={article.id} delay={(idx % 3) * 60}>
                  <ArticleCard article={article} />
                </Reveal>
              ))}
            </div>
          ) : (
            <EmptyState
              className="mt-10"
              icon={<SearchX className="h-7 w-7" />}
              title="No Articles Found"
              description={`We couldn't find articles matching "${query || category}". Try a different keyword like strength, recovery, or habits.`}
              action={
                <PrimaryButton onClick={() => { setCategory("All"); setQuery(""); }}>
                  Show All 8 Articles
                </PrimaryButton>
              }
            />
          )}

          <div className="mt-16 flex flex-wrap items-center justify-between gap-4 rounded-sm border border-white/10 bg-graphite/50 px-6 py-5 text-xs text-fog">
            <span>
              Editorial note: Articles share general fitness education and are authored by our fictional demo coaching personas.
            </span>
            <Link to="/calculator" className="inline-flex items-center gap-1 font-semibold text-lime hover:underline">
              Calculate Your Calorie Needs <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
