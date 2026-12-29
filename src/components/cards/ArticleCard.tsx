import { Link } from "react-router-dom";
import { ArrowUpRight, Clock } from "lucide-react";
import type { Article } from "../../types";
import { ResponsiveImage } from "../common/ResponsiveImage";
import { formatDate } from "../../utils/format";

interface ArticleCardProps {
  article: Article;
  light?: boolean;
}

export function ArticleCard({ article, light = false }: ArticleCardProps) {
  const cardClasses = light
    ? "bg-white border-obsidian/12 text-obsidian hover:border-obsidian/35"
    : "bg-graphite border-white/10 text-white hover:border-lime/45";

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-sm border transition-all duration-300 hover:-translate-y-1 ${cardClasses}`}
    >
      <Link
        to={`/journal/${article.slug}`}
        className="relative block aspect-[16/10] overflow-hidden"
        aria-label={`Read ${article.title}`}
      >
        <ResponsiveImage
          imageId={article.imageId}
          alt={article.imageAlt}
          className="h-full w-full"
          imgClassName="group-hover:scale-105"
          fallbackText={article.category}
        />
        <div className="absolute left-4 top-4">
          <span className="rounded-sm bg-obsidian px-2.5 py-1 font-heading text-[10px] font-semibold uppercase tracking-[0.15em] text-lime">
            {article.category}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className={`flex items-center gap-3 font-mono text-[11px] ${light ? "text-obsidian/55" : "text-fog"}`}>
          <span>{formatDate(article.publishedAt)}</span>
          <span>·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {article.readTime}
          </span>
        </div>

        <h3 className={`mt-3 font-heading text-xl font-bold leading-snug tracking-tight line-clamp-2 transition-colors ${
          light ? "text-obsidian group-hover:text-obsidian/70" : "text-white group-hover:text-lime"
        }`}>
          <Link to={`/journal/${article.slug}`}>{article.title}</Link>
        </h3>

        <p className={`mt-3 line-clamp-3 text-sm leading-relaxed ${light ? "text-obsidian/65" : "text-fog"}`}>
          {article.excerpt}
        </p>

        <div className={`mt-auto flex items-center justify-between border-t pt-5 mt-6 ${
          light ? "border-obsidian/10" : "border-white/10"
        }`}>
          <div className="min-w-0 pr-3">
            <p className={`truncate text-xs font-semibold ${light ? "text-obsidian" : "text-white"}`}>
              {article.authorName}
            </p>
            <p className={`truncate text-[11px] ${light ? "text-obsidian/55" : "text-fog/80"}`}>
              {article.authorRole}
            </p>
          </div>
          <Link
            to={`/journal/${article.slug}`}
            aria-label={`Read full article: ${article.title}`}
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border transition-all ${
              light
                ? "border-obsidian/20 text-obsidian hover:bg-obsidian hover:text-lime"
                : "border-white/20 text-white hover:bg-lime hover:text-obsidian hover:border-lime"
            }`}
          >
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
