import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Award,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock,
  Dumbbell,
  Quote,
  X,
} from "lucide-react";
import { getTrainerBySlug, trainers } from "../data/trainers";
import { programs } from "../data/programs";
import { useSEO } from "../hooks/useSEO";
import { useMember } from "../context/MemberContext";
import { ResponsiveImage } from "../components/common/ResponsiveImage";
import { PrimaryButton } from "../components/common/PrimaryButton";
import { SecondaryButton } from "../components/common/SecondaryButton";
import { SectionHeading } from "../components/common/SectionHeading";
import { ProgramCard } from "../components/cards/ProgramCard";
import { BookingModal } from "../components/common/BookingModal";
import { ConfirmationModal } from "../components/common/ConfirmationModal";
import { EmptyState } from "../components/common/EmptyState";
import { formatDate, formatLongDate, formatTime } from "../utils/format";
import type { TrainerBooking } from "../types";

export function TrainerProfile() {
  const { slug } = useParams<{ slug: string }>();
  const trainer = getTrainerBySlug(slug || "");
  const { state, cancelTrainerBooking } = useMember();

  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedSessionTitle, setSelectedSessionTitle] = useState<string | undefined>(undefined);
  const [cancelTarget, setCancelTarget] = useState<TrainerBooking | null>(null);

  useSEO(
    trainer ? `${trainer.name} — Personal Trainer` : "Trainer Not Found",
    trainer ? `${trainer.name} is a FitForge ${trainer.title} with ${trainer.experienceYears} years of experience. View bio, qualifications, and book a demo session.` : "Meet our trainers."
  );

  if (!trainer) {
    return (
      <section className="flex min-h-[70vh] items-center bg-obsidian pt-24">
        <div className="container-forge">
          <EmptyState
            title="Trainer Not Found"
            description="We couldn't find that coach profile. Head back to our trainer directory to meet all six coaches."
            action={<PrimaryButton to="/trainers" showArrow>View All Trainers</PrimaryButton>}
          />
        </div>
      </section>
    );
  }

  const relatedPrograms = programs.filter((p) => p.trainerIds.includes(trainer.id)).slice(0, 3);
  const myBookings = state.trainerBookings
    .filter((b) => b.trainerId === trainer.id)
    .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));

  const otherTrainers = trainers.filter((t) => t.id !== trainer.id).slice(0, 3);

  const openBooking = (sessionTitle?: string) => {
    setSelectedSessionTitle(sessionTitle);
    setBookingOpen(true);
  };

  return (
    <>
      {/* Profile Hero */}
      <section className="relative overflow-hidden bg-obsidian pt-32 pb-20 sm:pt-40 sm:pb-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 45% 60% at 26% 48%, rgba(198,255,61,0.12), transparent 70%)",
          }}
          aria-hidden="true"
        />
        <div className="container-forge relative z-10">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-fog">
            <Link to="/" className="hover:text-lime">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link to="/trainers" className="hover:text-lime">Trainers</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-white">{trainer.name}</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Portrait */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute -inset-3 rounded-sm border border-lime/30" aria-hidden="true" />
                <ResponsiveImage
                  imageId={trainer.imageId}
                  alt={trainer.imageAlt}
                  priority
                  className="aspect-[4/5] rounded-sm"
                  fallbackText={trainer.specialization}
                />
                <div className="absolute -bottom-5 left-5 right-5 flex items-center justify-between rounded-sm bg-lime px-5 py-4 text-obsidian shadow-xl">
                  <span className="font-heading text-sm font-bold uppercase tracking-wider">Experience</span>
                  <span className="font-heading text-2xl font-bold">{trainer.experienceYears} Years</span>
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="mt-6 lg:col-span-7 lg:mt-0">
              <span className="inline-block rounded-sm border border-lime/40 bg-lime/10 px-3 py-1 font-heading text-xs font-bold uppercase tracking-[0.18em] text-lime">
                {trainer.specialization} Specialist
              </span>
              <h1 className="mt-5 display-xl text-white">{trainer.name}</h1>
              <p className="mt-3 font-heading text-lg font-medium uppercase tracking-wider text-fog sm:text-xl">
                {trainer.title}
              </p>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
                {trainer.shortBio}
              </p>

              <blockquote className="mt-8 rounded-sm border-l-4 border-lime bg-graphite p-6">
                <Quote className="mb-2 h-6 w-6 text-lime" aria-hidden="true" />
                <p className="font-heading text-lg font-semibold leading-snug text-white sm:text-xl">
                  “{trainer.philosophy}”
                </p>
                <footer className="mt-2 font-mono text-xs text-fog">Training Philosophy · {trainer.name}</footer>
              </blockquote>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <PrimaryButton size="lg" onClick={() => openBooking()} showArrow>
                  Book A Session
                </PrimaryButton>
                <SecondaryButton size="lg" to="/schedule">
                  View Group Classes
                </SecondaryButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bio, Qualifications, Specializations, Approach */}
      <section className="bg-bone py-24 text-obsidian sm:py-28">
        <div className="container-forge">
          <div className="grid gap-14 lg:grid-cols-12">
            {/* Biography */}
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-obsidian/65">Biography</p>
              <h2 className="mt-3 font-heading text-3xl font-bold uppercase tracking-tight sm:text-4xl">
                Behind The Coaching
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-obsidian/80">
                {trainer.biography.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="mt-10">
                <h3 className="font-heading text-lg font-bold uppercase tracking-wide text-obsidian">Specializations</h3>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {trainer.specializations.map((s) => (
                    <span
                      key={s}
                      className="inline-flex items-center gap-2 rounded-sm border border-obsidian/20 bg-white px-3.5 py-2 text-xs font-semibold text-obsidian"
                    >
                      <Dumbbell className="h-3.5 w-3.5 text-obsidian" />
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Training approach */}
              <div className="mt-12">
                <h3 className="font-heading text-lg font-bold uppercase tracking-wide text-obsidian">Training Approach</h3>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  {trainer.approach.map((a, i) => (
                    <div key={a.title} className="rounded-sm border border-obsidian/15 bg-white p-5">
                      <span className="font-mono text-xs font-bold text-obsidian/45">STEP 0{i + 1}</span>
                      <h4 className="mt-2 font-heading text-base font-bold uppercase text-obsidian">{a.title}</h4>
                      <p className="mt-2 text-xs leading-relaxed text-obsidian/70">{a.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Qualifications card */}
            <div className="lg:col-span-5">
              <div className="rounded-sm bg-obsidian p-7 text-white sm:p-9">
                <div className="flex items-center gap-3">
                  <Award className="h-6 w-6 text-lime" />
                  <h3 className="font-heading text-xl font-bold uppercase tracking-wide">Qualifications</h3>
                </div>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-fog">Editable sample credentials</p>

                <ul className="mt-7 space-y-4">
                  {trainer.qualifications.map((q) => (
                    <li key={q} className="flex items-start gap-3 text-sm text-white/90">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                      <span className="leading-snug">{q}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <p className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-white">Preferred Coaching Days</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {trainer.availableDays.map((d) => (
                      <span key={d} className="rounded-sm bg-white/8 px-2.5 py-1 font-mono text-[11px] text-lime">
                        {d.slice(0, 3)}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mt-6 text-xs leading-relaxed text-fog">
                  Note: All bios and qualifications on this site are fictional demonstration content created for FitForge Template 32.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Available Training Sessions + Saved Bookings */}
      <section id="book-session" className="bg-obsidian py-24 sm:py-28">
        <div className="container-forge">
          <SectionHeading
            eyebrow="1-on-1 Coaching Sessions"
            title={`Train With ${trainer.name.split(" ")[0]}.`}
            subtitle="Choose from these sample private training sessions. Booking is an interactive frontend demo stored locally in your browser."
          />

          <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              {trainer.sessions.map((s) => (
                <div
                  key={s.title}
                  className="flex flex-col justify-between gap-6 rounded-sm border border-white/12 bg-graphite p-6 transition-colors hover:border-lime/45 sm:flex-row sm:items-center sm:p-7"
                >
                  <div className="max-w-md">
                    <div className="inline-flex items-center gap-1.5 rounded-sm bg-lime/10 px-2.5 py-1 font-mono text-[11px] text-lime">
                      <Clock className="h-3 w-3" /> {s.durationMinutes} minutes
                    </div>
                    <h3 className="mt-3 font-heading text-xl font-bold uppercase text-white">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-fog">{s.description}</p>
                    <p className="mt-3 font-mono text-xs font-semibold text-lime">{s.priceNote}</p>
                  </div>
                  <PrimaryButton onClick={() => openBooking(s.title)} className="shrink-0">
                    Book Session
                  </PrimaryButton>
                </div>
              ))}
            </div>

            {/* Your sessions with this trainer */}
            <div className="lg:col-span-5">
              <div className="rounded-sm border border-white/12 bg-graphite/60 p-6 sm:p-7 lg:sticky lg:top-32">
                <div className="flex items-center gap-2.5">
                  <CalendarDays className="h-5 w-5 text-lime" />
                  <h3 className="font-heading text-lg font-bold uppercase text-white">
                    Your Bookings With {trainer.name.split(" ")[0]} ({myBookings.length})
                  </h3>
                </div>

                {myBookings.length > 0 ? (
                  <ul className="mt-6 space-y-4">
                    {myBookings.map((b) => (
                      <li key={b.id} className="rounded-sm border border-lime/25 bg-obsidian p-4">
                        <p className="font-heading text-sm font-bold text-white">{b.sessionTitle}</p>
                        <p className="mt-1.5 text-xs text-lime">
                          {formatDate(b.date)} · {formatTime(b.time)}
                        </p>
                        <p className="mt-1 text-[11px] text-fog">{b.durationMinutes} minutes · Demo booking</p>
                        {b.focusNote && <p className="mt-2 text-xs italic text-white/70">“{b.focusNote}”</p>}
                        <button
                          type="button"
                          onClick={() => setCancelTarget(b)}
                          className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-fog transition-colors hover:text-red-300 cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" /> Cancel Session
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-6 rounded-sm border border-dashed border-white/15 bg-obsidian/50 p-6 text-center">
                    <p className="text-sm text-white/85">No sessions booked with {trainer.name.split(" ")[0]} yet.</p>
                    <p className="mt-2 text-xs leading-relaxed text-fog">
                      Book one of the sessions on the left—your confirmed demo bookings will appear right here and in your Member Dashboard.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Programs */}
      {relatedPrograms.length > 0 && (
        <section className="bg-[#141517] py-24 border-t border-white/10">
          <div className="container-forge">
            <SectionHeading
              eyebrow="Signature Programs"
              title={`${trainer.name.split(" ")[0]}'s Related Programs`}
              subtitle={`Training tracks coached or co-coached by ${trainer.name}.`}
              action={<SecondaryButton to="/programs" size="sm">Browse All Programs</SecondaryButton>}
            />
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPrograms.map((p) => (
                <ProgramCard key={p.id} program={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* More coaches */}
      <section className="bg-obsidian py-20 border-t border-white/10">
        <div className="container-forge">
          <SectionHeading
            title="Explore More Coaches"
            action={<PrimaryButton to="/trainers" variant="white" size="sm" showArrow>Full Trainer Directory</PrimaryButton>}
          />
          <div className="mt-8 flex flex-wrap gap-4">
            {otherTrainers.map((t) => (
              <Link
                key={t.id}
                to={`/trainers/${t.slug}`}
                className="rounded-sm border border-white/15 bg-graphite px-5 py-3.5 font-heading text-sm font-bold uppercase tracking-wider text-white transition-all hover:border-lime hover:text-lime"
              >
                {t.name} <span className="ml-2 font-mono text-xs font-normal text-fog">· {t.specialization}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Modals */}
      <BookingModal
        open={bookingOpen}
        mode="trainer"
        trainer={trainer}
        initialSessionTitle={selectedSessionTitle}
        onClose={() => setBookingOpen(false)}
      />

      <ConfirmationModal
        open={Boolean(cancelTarget)}
        onClose={() => setCancelTarget(null)}
        onConfirm={() => {
          if (cancelTarget) cancelTrainerBooking(cancelTarget.id);
        }}
        title="Cancel This Training Session?"
        message={
          cancelTarget
            ? `Your demo session "${cancelTarget.sessionTitle}" on ${formatLongDate(cancelTarget.date)} at ${formatTime(cancelTarget.time)} with ${cancelTarget.trainerName} will be removed.`
            : undefined
        }
        confirmLabel="Cancel Session"
      />
    </>
  );
}
