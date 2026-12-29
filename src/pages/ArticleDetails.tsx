import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Clock,
  Share2,
  Sparkles,
} from "lucide-react";
import { getArticleBySlug, articles } from "../data/articles";
import { getTrainerBySlug } from "../data/trainers";
import { useSEO } from "../hooks/useSEO";
import { useToast } from "../context/ToastContext";
import { ResponsiveImage } from "../components/common/ResponsiveImage";
import { PrimaryButton } from "../components/common/PrimaryButton";
import { SecondaryButton } from "../components/common/SecondaryButton";
import { ArticleCard } from "../components/cards/ArticleCard";
import { EmptyState } from "../components/common/EmptyState";
import { SectionHeading } from "../components/common/SectionHeading";
import { CtaBanner } from "../components/common/CtaBanner";
import { formatDate } from "../utils/format";

export function ArticleDetails() {
  const { slug } = useParams<{ slug: string }>();
  const article = getArticleBySlug(slug || "");
  const { showToast } = useToast();

  useSEO(
    article ? `${article.title} — FitForge Journal` : "Article Not Found",
    article ? article.excerpt : "Read the FitForge Fitness Journal."
  );

  if (!article) {
    return (
      <section className="flex min-h-[70vh] items-center bg-obsidian pt-24">
        <div className="container-forge">
          <EmptyState
            title="Article Not Found"
            description="We couldn't find that story in our Fitness Journal. Browse all our training, recovery, and habit articles."
            action={<PrimaryButton to="/journal" showArrow>Back To The Journal</PrimaryButton>}
          />
        </div>
      </section>
    );
  }

  const related = articles
    .filter((a) => a.id !== article.id)
    .sort((a, b) => (a.category === article.category ? -1 : 0) - (b.category === article.category ? -1 : 0))
    .slice(0, 3);

  const linkedTrainer = article.authorTrainerSlug ? getTrainerBySlug(article.authorTrainerSlug) : undefined;

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast("success", "Article link copied!", "You can now paste and share it with friends.");
    } catch {
      showToast("info", "Share this link", window.location.href);
    }
  };

  return (
    <>
      <section className="bg-obsidian pt-28 pb-12 sm:pt-36 sm:pb-16">
        <div className="container-forge">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-fog">
            <Link to="/" className="hover:text-lime">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link to="/journal" className="hover:text-lime">Fitness Journal</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-white line-clamp-1 max-w-[220px]">{article.title}</span>
          </nav>

          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              <span className="rounded-sm bg-lime px-3 py-1 font-heading font-bold uppercase tracking-wider text-obsidian">
                {article.category}
              </span>
              <span className="text-fog">{formatDate(article.publishedAt)}</span>
              <span className="text-fog/40">·</span>
              <span className="inline-flex items-center gap-1.5 text-fog">
                <Clock className="h-3.5 w-3.5 text-lime" /> {article.readTime}
              </span>
            </div>

            <h1 className="mt-6 font-heading text-3xl font-bold uppercase leading-[1.02] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              {article.title}
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-fog sm:text-xl">{article.excerpt}</p>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-6">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-graphite font-heading text-base font-bold text-lime border border-lime/30">
                  {article.authorName.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <p className="font-heading text-sm font-bold text-white sm:text-base">
                    {linkedTrainer ? (
                      <Link to={`/trainers/${linkedTrainer.slug}`} className="hover:text-lime hover:underline">
                        {article.authorName}
                      </Link>
                    ) : (
                      article.authorName
                    )}
                  </p>
                  <p className="text-xs text-fog">{article.authorRole}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <SecondaryButton size="sm" onClick={handleShare} icon={<Share2 className="h-3.5 w-3.5" />}>
                  Share Link
                </SecondaryButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hero image */}
      <div className="container-forge">
        <ResponsiveImage
          imageId={article.imageId}
          alt={article.imageAlt}
          priority
          className="aspect-[16/10] rounded-sm sm:aspect-[21/10]"
          fallbackText={article.category}
        />
      </div>

      {/* Article body */}
      <section className="bg-obsidian py-16 sm:py-24">
        <div className="container-forge grid items-start gap-14 lg:grid-cols-12">
          {/* Sidebar */}
          <aside className="space-y-6 lg:col-span-3 lg:sticky lg:top-28">
            <div className="rounded-sm border border-white/12 bg-graphite p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-lime">Written By</p>
              <p className="mt-2 font-heading text-xl font-bold text-white">{article.authorName}</p>
              <p className="mt-1 text-xs text-fog">{article.authorRole}</p>
              {linkedTrainer && (
                <Link
                  to={`/trainers/${linkedTrainer.slug}`}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-lime hover:underline"
                >
                  View Coach Profile →
                </Link>
              )}
            </div>

            <div className="rounded-sm border border-white/12 bg-graphite p-6">
              <p className="font-heading text-sm font-bold uppercase text-white">Article Topic</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Link
                  to="/journal"
                  className="rounded-sm border border-lime/40 bg-lime/10 px-3 py-1.5 font-heading text-xs font-semibold text-lime hover:bg-lime hover:text-obsidian transition-colors"
                >
                  {article.category}
                </Link>
              </div>
              <p className="mt-5 text-[11px] leading-relaxed text-fog">
                General educational information. For medical or nutritional advice, consult a qualified professional.
              </p>
            </div>

            <PrimaryButton to="/journal" variant="white" size="sm" fullWidth icon={<ArrowLeft className="h-4 w-4" />}>
              All Articles
            </PrimaryButton>
          </aside>

          {/* Prose */}
          <article className="min-w-0 lg:col-span-9">
            {/* Key takeaways */}
            <div className="rounded-sm border-l-4 border-lime bg-graphite p-6 sm:p-8">
              <div className="flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-[0.16em] text-lime">
                <Sparkles className="h-4 w-4" /> Key Takeaways
              </div>
              <ul className="mt-4 space-y-3">
                {article.keyTakeaways.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-sm text-white/90 sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 space-y-2">
              {article.content.map((block, idx) => {
                if (block.type === "paragraph") {
                  return (
                    <p key={idx} className="mb-6 text-base leading-[1.9] text-white/85 sm:text-lg">
                      {block.text}
                    </p>
                  );
                }
                if (block.type === "heading") {
                  return (
                    <h2 key={idx} className="mb-5 mt-12 font-heading text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
                      {block.text}
                    </h2>
                  );
                }
                if (block.type === "list") {
                  return (
                    <ul key={idx} className="mb-9 space-y-3.5 rounded-sm border border-white/10 bg-graphite/40 p-6">
                      {block.items.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-white/90 sm:text-base">
                          <span className="mt-2 h-2 w-2 shrink-0 bg-lime" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  );
                }
                if (block.type === "quote") {
                  return (
                    <blockquote key={idx} className="my-10 rounded-r-sm border-l-4 border-lime bg-graphite p-7 sm:p-9">
                      <p className="font-heading text-xl font-semibold leading-snug text-white sm:text-2xl">
                        “{block.text}”
                      </p>
                      {block.cite && (
                        <footer className="mt-3 font-mono text-xs uppercase tracking-wider text-lime">— {block.cite}</footer>
                      )}
                    </blockquote>
                  );
                }
                return null;
              })}
            </div>

            <div className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-sm border border-white/12 bg-graphite p-6 sm:p-8">
              <div>
                <p className="font-heading text-lg font-bold uppercase text-white">Enjoyed This Read?</p>
                <p className="mt-1 text-xs text-fog">Put the ideas into action with a structured FitForge training program.</p>
              </div>
              <PrimaryButton to="/programs" showArrow>Explore Programs</PrimaryButton>
            </div>
          </article>
        </div>
      </section>

      {/* Related posts */}
      <section className="bg-[#141517] py-24 border-t border-white/10">
        <div className="container-forge">
          <SectionHeading
            eyebrow="Keep Reading"
            title="Related Articles"
            action={<PrimaryButton to="/journal" variant="white" size="sm">View Journal</PrimaryButton>}
          />
          <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="From Reading To Doing"
        title="Ready To Put It"
        accentText="Into Practice?"
        description="Join group classes or start a structured program built around the principles in this article."
        primaryLabel="View Class Schedule"
        primaryTo="/schedule"
        secondaryLabel="Meet Our Coaches"
        secondaryTo="/trainers"
        imageId={13106619}
      />
    </>
  );
}
