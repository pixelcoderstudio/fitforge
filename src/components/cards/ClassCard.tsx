import { useState } from "react";
import { Link } from "react-router-dom";
import { CalendarCheck, Clock, MapPin, Users, X } from "lucide-react";
import type { GymClass } from "../../types";
import { formatTime, difficultyColor, DAY_SHORT } from "../../utils/format";
import { getTrainerById } from "../../data/trainers";
import { useMember } from "../../context/MemberContext";
import { BookingModal } from "../common/BookingModal";
import { ConfirmationModal } from "../common/ConfirmationModal";

interface ClassCardProps {
  gymClass: GymClass;
  light?: boolean;
  showDay?: boolean;
}

export function ClassCard({ gymClass: cls, light = false, showDay = false }: ClassCardProps) {
  const { isClassBooked, cancelClassBooking, state } = useMember();
  const [bookingOpen, setBookingOpen] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);

  const booked = isClassBooked(cls.id);
  const remainingSpots = booked ? Math.max(0, cls.baseSpotsLeft - 1) : cls.baseSpotsLeft;
  const fillPercent = Math.max(
    8,
    Math.round(((cls.spotsTotal - remainingSpots) / cls.spotsTotal) * 100)
  );

  const bookingRecord = state.classBookings.find((b) => b.scheduleId === cls.id);
  const trainerSlug = getTrainerById(cls.trainerId)?.slug || "trainers";
  const coachLink = trainerSlug === "trainers" ? "/trainers" : `/trainers/${trainerSlug}`;

  const cardBg = light
    ? "bg-white border-obsidian/12 hover:border-obsidian/40 text-obsidian"
    : "bg-graphite border-white/10 hover:border-white/25 text-white";
  const subText = light ? "text-obsidian/65" : "text-fog";

  return (
    <>
      <article className={`group rounded-sm border p-5 transition-all duration-300 sm:p-6 ${cardBg}`}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          {/* Time block */}
          <div className="flex items-center justify-between gap-6 lg:w-48 lg:shrink-0 lg:flex-col lg:items-start lg:justify-center lg:gap-1 lg:border-r lg:border-current/10 lg:pr-6">
            <div>
              {showDay && (
                <span className={`mb-1 inline-block font-mono text-[10px] font-semibold uppercase tracking-[0.2em] ${light ? "text-obsidian" : "text-lime"}`}>
                  {DAY_SHORT[cls.day]}
                </span>
              )}
              <div className={`font-heading text-2xl font-bold tracking-tight sm:text-[1.75rem] ${light ? "text-obsidian" : "text-white"}`}>
                {formatTime(cls.startTime)}
              </div>
              <div className={`font-mono text-xs ${subText}`}>
                to {formatTime(cls.endTime)}
              </div>
            </div>
            <div className={`mt-2 inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1 font-mono text-[11px] ${light ? "bg-obsidian/5 text-obsidian" : "bg-white/5 text-white/90"}`}>
              <Clock className={`h-3 w-3 ${light ? "text-obsidian/70" : "text-lime"}`} />
              {cls.duration} min
            </div>
          </div>

          {/* Main info */}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`rounded-sm px-2 py-0.5 font-heading text-[10px] font-semibold uppercase tracking-[0.14em] ${
                light ? "bg-obsidian text-lime" : "bg-lime/12 text-lime"
              }`}>
                {cls.category}
              </span>
              <span className={`rounded-sm border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${difficultyColor(cls.difficulty)}`}>
                {cls.difficulty}
              </span>
              {booked && (
                <span className="inline-flex items-center gap-1 rounded-sm bg-lime px-2 py-0.5 font-heading text-[10px] font-bold uppercase tracking-wider text-obsidian">
                  <CalendarCheck className="h-3 w-3" /> Booked
                </span>
              )}
            </div>

            <h3 className={`mt-2 font-heading text-xl font-bold uppercase tracking-tight sm:text-2xl ${light ? "text-obsidian" : "text-white"}`}>
              {cls.name}
            </h3>

            <div className={`mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs sm:text-sm ${subText}`}>
              <span>
                Coach:{" "}
                <Link
                  to={coachLink}
                  className={`font-medium underline-offset-4 hover:underline ${light ? "text-obsidian" : "text-white hover:text-lime"}`}
                >
                  {cls.trainerName}
                </Link>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                {cls.studio}
              </span>
            </div>
          </div>

          {/* Spots & action */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between lg:w-72 lg:shrink-0 lg:flex-col lg:items-end">
            <div className="w-full lg:w-48">
              <div className={`flex items-center justify-between text-xs font-medium ${subText}`}>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5" />
                  Spots left
                </span>
                <span className={`font-mono font-semibold ${remainingSpots <= 5 ? (light ? "text-amber-600" : "text-amber-300") : light ? "text-obsidian" : "text-lime"}`}>
                  {remainingSpots} / {cls.spotsTotal}
                </span>
              </div>
              <div className={`mt-2 h-1.5 w-full overflow-hidden rounded-full ${light ? "bg-obsidian/10" : "bg-white/10"}`}>
                <div
                  className={`h-full rounded-full transition-all duration-500 ${remainingSpots <= 5 ? "bg-amber-400" : "bg-lime"}`}
                  style={{ width: `${fillPercent}%` }}
                />
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              {booked ? (
                <button
                  type="button"
                  onClick={() => setCancelOpen(true)}
                  className={`inline-flex w-full sm:w-auto items-center justify-center gap-1.5 rounded-sm border px-4 py-3 font-heading text-xs font-semibold uppercase tracking-[0.1em] transition-all cursor-pointer ${
                    light
                      ? "border-obsidian/25 text-obsidian hover:bg-obsidian hover:text-white"
                      : "border-white/25 text-white hover:border-red-400 hover:text-red-300"
                  }`}
                >
                  <X className="h-3.5 w-3.5" /> Cancel
                </button>
              ) : (
                <button
                  type="button"
                  disabled={remainingSpots <= 0}
                  onClick={() => setBookingOpen(true)}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-lime px-6 py-3 font-heading text-xs font-semibold uppercase tracking-[0.12em] text-obsidian transition-all hover:bg-[#d7ff75] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <CalendarCheck className="h-4 w-4" />
                  {remainingSpots <= 0 ? "Full" : "Book Class"}
                </button>
              )}
            </div>
          </div>
        </div>
      </article>

      {bookingOpen && (
        <BookingModal
          open={bookingOpen}
          mode="class"
          gymClass={cls}
          onClose={() => setBookingOpen(false)}
        />
      )}

      <ConfirmationModal
        open={cancelOpen}
        onClose={() => setCancelOpen(false)}
        onConfirm={() => {
          if (bookingRecord) cancelClassBooking(bookingRecord.id);
        }}
        title="Cancel This Class?"
        message={`Your demo booking for ${cls.name} on ${cls.day} (${formatTime(cls.startTime)}) will be removed and your spot released.`}
        confirmLabel="Yes, Cancel Booking"
        variant="default"
      />
    </>
  );
}
