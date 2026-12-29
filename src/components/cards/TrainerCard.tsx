import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Calendar } from "lucide-react";
import type { Trainer } from "../../types";
import { ResponsiveImage } from "../common/ResponsiveImage";
import { BookingModal } from "../common/BookingModal";

interface TrainerCardProps {
  trainer: Trainer;
}

export function TrainerCard({ trainer }: TrainerCardProps) {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-white/10 bg-graphite transition-all duration-300 hover:-translate-y-1 hover:border-lime/40">
      <div className="relative aspect-[4/5] overflow-hidden bg-graphite">
        <Link to={`/trainers/${trainer.slug}`} className="block h-full w-full" aria-label={`View profile of ${trainer.name}`}>
          <ResponsiveImage
            imageId={trainer.imageId}
            alt={trainer.imageAlt}
            className="h-full w-full"
            imgClassName="group-hover:scale-105 object-top"
            fallbackText={trainer.specialization}
          />
        </Link>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite via-graphite/25 to-transparent" />

        <div className="absolute left-4 top-4">
          <span className="rounded-sm bg-obsidian/85 px-2.5 py-1 font-heading text-[10px] font-semibold uppercase tracking-[0.16em] text-lime backdrop-blur-md border border-lime/25">
            {trainer.specialization}
          </span>
        </div>

        <div className="pointer-events-none absolute bottom-4 left-5 right-5">
          <p className="font-mono text-[11px] uppercase tracking-widest text-lime">
            {trainer.experienceYears} Years Experience
          </p>
          <Link to={`/trainers/${trainer.slug}`}>
            <h3 className="mt-1 font-heading text-2xl font-bold uppercase tracking-tight text-white transition-colors group-hover:text-lime">
              {trainer.name}
            </h3>
          </Link>
          <p className="mt-0.5 text-xs text-white/80">{trainer.title}</p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="line-clamp-3 text-sm leading-relaxed text-fog">{trainer.shortBio}</p>

        <div className="mt-auto pt-5">
          <div className="grid grid-cols-[1fr_auto] gap-2.5">
            <Link
              to={`/trainers/${trainer.slug}`}
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/20 px-4 py-3 font-heading text-xs font-semibold uppercase tracking-[0.12em] text-white transition-all hover:border-lime hover:text-lime"
            >
              View Profile
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              aria-label={`Book a training session with ${trainer.name}`}
              className="inline-flex items-center justify-center gap-1.5 rounded-sm bg-lime px-4 py-3 font-heading text-xs font-semibold uppercase tracking-[0.1em] text-obsidian transition-colors hover:bg-[#d7ff75] cursor-pointer"
            >
              <Calendar className="h-3.5 w-3.5" />
              Book
            </button>
          </div>
        </div>
      </div>

      {bookingOpen && (
        <BookingModal
          open={bookingOpen}
          mode="trainer"
          trainer={trainer}
          onClose={() => setBookingOpen(false)}
        />
      )}
    </article>
  );
}
