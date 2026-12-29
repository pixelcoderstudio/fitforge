import { Link } from "react-router-dom";
import { Clock, Heart, Check, ArrowRight, Plus } from "lucide-react";
import type { Program } from "../../types";
import { ResponsiveImage } from "../common/ResponsiveImage";
import { useMember } from "../../context/MemberContext";
import { difficultyColor } from "../../utils/format";

interface ProgramCardProps {
  program: Program;
}

export function ProgramCard({ program }: ProgramCardProps) {
  const { joinProgram, isProgramJoined, toggleFavoriteProgram, isProgramFavorite } = useMember();
  const joined = isProgramJoined(program.id);
  const favorite = isProgramFavorite(program.id);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-white/10 bg-graphite transition-all duration-300 hover:-translate-y-1 hover:border-lime/50 hover:shadow-[0_24px_50px_-24px_rgba(0,0,0,0.8)]">
      <div className="relative aspect-[16/11] overflow-hidden">
        <Link to={`/programs/${program.slug}`} aria-label={`View details for ${program.name}`} className="block h-full w-full">
          <ResponsiveImage
            imageId={program.imageId}
            alt={program.imageAlt}
            className="h-full w-full"
            imgClassName="group-hover:scale-105"
            fallbackText={program.tagLabel}
          />
        </Link>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite/80 via-transparent to-obsidian/30" />

        <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
          <span className="rounded-sm bg-obsidian/85 px-2.5 py-1 font-heading text-[10px] font-semibold uppercase tracking-[0.15em] text-lime backdrop-blur-md border border-lime/25">
            {program.tagLabel}
          </span>
        </div>

        <button
          type="button"
          onClick={() => toggleFavoriteProgram(program.id)}
          aria-pressed={favorite}
          aria-label={favorite ? `Remove ${program.name} from favorites` : `Save ${program.name} to favorites`}
          title={favorite ? "Saved in favorites" : "Save to favorites"}
          className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-sm border backdrop-blur-md transition-all duration-200 cursor-pointer ${
            favorite
              ? "border-lime bg-lime text-obsidian"
              : "border-white/20 bg-obsidian/70 text-white hover:border-lime hover:text-lime"
          }`}
        >
          <Heart className={`h-4 w-4 ${favorite ? "fill-obsidian" : ""}`} />
        </button>

        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
          <span className={`rounded-sm border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider backdrop-blur-sm ${difficultyColor(program.difficulty)}`}>
            {program.difficulty}
          </span>
          {joined && (
            <span className="inline-flex items-center gap-1 rounded-sm bg-lime px-2 py-0.5 font-heading text-[10px] font-bold uppercase tracking-wider text-obsidian">
              <Check className="h-3 w-3" /> Joined
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center gap-4 font-mono text-[11px] text-fog">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-lime" />
            {program.durationMinutes} min
          </span>
          <span className="text-fog/40">/</span>
          <span>{program.sessionsPerWeek.split("(")[0]}</span>
        </div>

        <h3 className="font-heading text-xl font-bold uppercase tracking-tight text-white transition-colors group-hover:text-lime sm:text-2xl">
          <Link to={`/programs/${program.slug}`}>{program.name}</Link>
        </h3>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-fog">
          {program.shortDescription}
        </p>

        <div className="mt-5 border-t border-white/10 pt-4 text-xs">
          <span className="font-heading font-semibold uppercase tracking-wider text-white/60">Focus: </span>
          <span className="text-white/90">{program.focus}</span>
        </div>

        <div className="mt-auto pt-6">
          <div className="grid grid-cols-[1fr_auto] gap-2.5">
            <Link
              to={`/programs/${program.slug}`}
              className="group/btn inline-flex items-center justify-center gap-2 rounded-sm border border-white/20 px-4 py-3 font-heading text-xs font-semibold uppercase tracking-[0.12em] text-white transition-all hover:border-lime hover:text-lime"
            >
              View Details
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1" />
            </Link>
            {joined ? (
              <Link
                to="/dashboard"
                title="View in your dashboard"
                className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-lime/40 bg-lime/10 px-4 py-3 font-heading text-xs font-semibold uppercase tracking-[0.1em] text-lime transition-all hover:bg-lime hover:text-obsidian"
              >
                <Check className="h-3.5 w-3.5" /> Added
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => joinProgram(program.id)}
                aria-label={`Join ${program.name} and save to your dashboard`}
                className="inline-flex items-center justify-center gap-1 rounded-sm bg-lime px-4 py-3 font-heading text-xs font-semibold uppercase tracking-[0.1em] text-obsidian transition-all hover:bg-[#d7ff75] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" /> Join
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
