import React, { useEffect, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Database,
  MapPin,
  ShieldCheck,
  User,
} from "lucide-react";
import type { GymClass, Trainer } from "../../types";
import { Modal } from "./Modal";
import { PrimaryButton } from "./PrimaryButton";
import { SecondaryButton } from "./SecondaryButton";
import { FormInput } from "./FormInput";
import { useMember } from "../../context/MemberContext";
import { addDaysISO, formatDate, formatLongDate, formatTime, todayISO } from "../../utils/format";

type BookingModalProps =
  | {
      open: boolean;
      onClose: () => void;
      mode: "class";
      gymClass: GymClass;
      trainer?: undefined;
      initialSessionTitle?: undefined;
    }
  | {
      open: boolean;
      onClose: () => void;
      mode: "trainer";
      trainer: Trainer;
      gymClass?: undefined;
      initialSessionTitle?: string;
    };

export function BookingModal(props: BookingModalProps) {
  const { open, onClose, mode } = props;
  const { bookClass, bookTrainerSession, isClassBooked, state } = useMember();

  // Class state
  const [classResult, setClassResult] = useState<{ ok: boolean; bookingId?: string } | null>(null);
  const [classError, setClassError] = useState<string | null>(null);

  // Trainer session state
  const trainer = mode === "trainer" ? props.trainer : null;
  const [sessionTitle, setSessionTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [focusNote, setFocusNote] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [confirmedTrainerBooking, setConfirmedTrainerBooking] = useState<{
    title: string;
    date: string;
    time: string;
    duration: number;
    ref: string;
  } | null>(null);

  useEffect(() => {
    if (!open) return;
    setClassResult(null);
    setClassError(null);
    setConfirmedTrainerBooking(null);
    setFieldErrors({});
    setFocusNote("");
    if (mode === "trainer" && trainer) {
      setSessionTitle(props.initialSessionTitle || trainer.sessions[0]?.title || "");
      setDate(addDaysISO(todayISO(), 1));
      setTime("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, mode, trainer?.id]);

  const handleClassConfirm = () => {
    if (mode !== "class") return;
    const res = bookClass(props.gymClass.id);
    if (res.ok && res.booking) {
      setClassResult({ ok: true, bookingId: res.booking.id });
    } else {
      setClassError(res.reason || "Unable to book this class.");
    }
  };

  const handleTrainerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode !== "trainer" || !trainer) return;
    const errors: Record<string, string> = {};
    if (!sessionTitle) errors.sessionTitle = "Please select a session type.";
    if (!date) errors.date = "Please select a session date.";
    else if (date < todayISO()) errors.date = "Date cannot be in the past.";
    if (!time) errors.time = "Please choose a start time.";
    if (focusNote.length > 250) errors.focusNote = "Please keep notes under 250 characters.";

    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const res = bookTrainerSession({
      trainer,
      sessionTitle,
      date,
      time,
      focusNote,
    });

    if (res.ok && res.booking) {
      setConfirmedTrainerBooking({
        title: sessionTitle,
        date: res.booking.date,
        time: res.booking.time,
        duration: res.booking.durationMinutes,
        ref: res.booking.id.split("-").slice(0, 4).join("-").toUpperCase(),
      });
    } else {
      setFieldErrors({ form: res.reason || "This session could not be booked." });
    }
  };

  // ---------- CLASS MODE ----------
  if (mode === "class") {
    const cls = props.gymClass;
    const alreadyBooked = isClassBooked(cls.id);

    if (classResult?.ok) {
      return (
        <Modal open={open} onClose={onClose} title="Booking Confirmed" maxWidth="max-w-md">
          <div className="text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-lime/15 text-lime">
              <CheckCircle2 className="h-11 w-11" />
            </div>
            <h3 className="mt-6 font-heading text-2xl font-bold uppercase tracking-tight text-white">
              You're On The List!
            </h3>
            <p className="mt-2 text-sm text-fog">
              A demo spot is reserved for you. View and manage it anytime on your dashboard.
            </p>
          </div>

          <div className="mt-7 space-y-3 rounded-sm border border-lime/25 bg-obsidian p-5 text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-fog">Class</span>
              <span className="font-semibold text-white text-right">{cls.name}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-fog">Day</span>
              <span className="font-medium text-white">{cls.day}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-fog">Time</span>
              <span className="font-medium text-white">
                {formatTime(cls.startTime)} – {formatTime(cls.endTime)}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-fog">Trainer</span>
              <span className="font-medium text-white">{cls.trainerName}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-fog">Studio</span>
              <span className="font-medium text-lime text-right text-xs">{cls.studio}</span>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2.5 rounded-sm bg-white/[0.04] p-3.5 text-xs leading-relaxed text-fog">
            <Database className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
            <span>
              Stored locally in this browser (LocalStorage). This is a frontend demo—no real class seat is booked.
            </span>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
            <SecondaryButton onClick={onClose}>Done</SecondaryButton>
            <PrimaryButton to="/dashboard" onClick={onClose} showArrow>
              View My Dashboard
            </PrimaryButton>
          </div>
        </Modal>
      );
    }

    return (
      <Modal
        open={open}
        onClose={onClose}
        title="Book a Class"
        subtitle="Demo booking — saved locally in your browser. No payment required."
      >
        <div className="overflow-hidden rounded-sm border border-white/10 bg-obsidian">
          <div className="h-28 w-full bg-graphite bg-cover bg-center relative" style={{ backgroundImage: `linear-gradient(rgba(16,17,18,0.4), rgba(16,17,18,0.85)), url(https://images.pexels.com/photos/${cls.imageId}/pexels-photo-${cls.imageId}.jpeg?auto=compress&cs=tinysrgb&w=800)` }}>
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
              <span className="rounded-sm bg-lime px-2.5 py-1 font-heading text-[10px] font-bold uppercase tracking-wider text-obsidian">
                {cls.category}
              </span>
              <span className="font-mono text-xs text-white/80">{cls.difficulty}</span>
            </div>
          </div>

          <div className="p-5">
            <h3 className="font-heading text-2xl font-bold uppercase tracking-tight text-white">
              {cls.name}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-fog">{cls.description}</p>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-2.5 text-sm text-white">
                <Calendar className="h-4 w-4 text-lime shrink-0" />
                <span>{cls.day}</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-white">
                <Clock className="h-4 w-4 text-lime shrink-0" />
                <span>
                  {formatTime(cls.startTime)} · {cls.duration} min
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-white">
                <User className="h-4 w-4 text-lime shrink-0" />
                <span>{cls.trainerName}</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-fog">
                <MapPin className="h-4 w-4 text-lime shrink-0" />
                <span className="text-xs">{cls.studio}</span>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
              <span className="text-xs text-fog">Available demo spots</span>
              <span className={`font-heading text-sm font-bold ${cls.baseSpotsLeft <= 5 ? "text-amber-300" : "text-lime"}`}>
                {alreadyBooked ? Math.max(0, cls.baseSpotsLeft - 1) : cls.baseSpotsLeft} of {cls.spotsTotal}
              </span>
            </div>
          </div>
        </div>

        {(alreadyBooked || classError) && (
          <div className="mt-4 rounded-sm border border-amber-400/30 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-200">
            {classError ||
              "You have already booked a spot in this class. Duplicate bookings are prevented—check your dashboard to cancel."}
          </div>
        )}

        <div className="mt-4 flex items-start gap-2.5 text-xs leading-relaxed text-fog">
          <Database className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
          <span>
            All booking data is stored locally in your browser's LocalStorage. Refresh-safe, private to this device, and
            cancellable anytime on your Member Dashboard.
          </span>
        </div>

        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <SecondaryButton onClick={onClose}>{alreadyBooked ? "Close" : "Cancel"}</SecondaryButton>
          <PrimaryButton
            onClick={handleClassConfirm}
            disabled={alreadyBooked}
            icon={<ShieldCheck className="h-4 w-4" />}
          >
            {alreadyBooked ? "Already Booked" : "Confirm Demo Booking"}
          </PrimaryButton>
        </div>
      </Modal>
    );
  }

  // ---------- TRAINER MODE ----------
  const trainerObj = trainer!;

  if (confirmedTrainerBooking) {
    return (
      <Modal open={open} onClose={onClose} title="Session Booked" maxWidth="max-w-md">
        <div className="text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-lime/15 text-lime">
            <CheckCircle2 className="h-11 w-11" />
          </div>
          <h3 className="mt-6 font-heading text-2xl font-bold uppercase tracking-tight text-white">
            Session Reserved!
          </h3>
          <p className="mt-2 font-mono text-xs uppercase tracking-widest text-lime">
            Ref: {confirmedTrainerBooking.ref}
          </p>
        </div>

        <div className="mt-7 space-y-3 rounded-sm border border-lime/25 bg-obsidian p-5 text-sm">
          <div className="flex justify-between gap-4">
            <span className="text-fog">Coach</span>
            <span className="font-semibold text-white text-right">{trainerObj.name}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-fog shrink-0">Session</span>
            <span className="font-medium text-white text-right text-xs sm:text-sm">
              {confirmedTrainerBooking.title}
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-fog">Date</span>
            <span className="font-medium text-white text-right">{formatLongDate(confirmedTrainerBooking.date)}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-fog">Time</span>
            <span className="font-medium text-white">
              {formatTime(confirmedTrainerBooking.time)} ({confirmedTrainerBooking.duration} min)
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-sm bg-white/[0.04] p-3.5 text-xs leading-relaxed text-fog">
          <Database className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
          <span>
            Saved in your browser's LocalStorage and visible in your Member Dashboard. This is a demo—no real trainer is notified and no payment is taken.
          </span>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <SecondaryButton onClick={onClose}>Done</SecondaryButton>
          <PrimaryButton to="/dashboard" onClick={onClose} showArrow>
            View My Dashboard
          </PrimaryButton>
        </div>
      </Modal>
    );
  }

  const activeSessionObj = trainerObj.sessions.find((s) => s.title === sessionTitle);
  const myBookingsForTrainer = state.trainerBookings.filter((b) => b.trainerId === trainerObj.id);
  const selectedDateTimeTaken = myBookingsForTrainer.filter(
    (b) => b.date === date
  );

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={`Book with ${trainerObj.name}`}
      subtitle="Personal Training Demo — choose a session, date, and available time slot."
      maxWidth="max-w-xl"
    >
      <form onSubmit={handleTrainerSubmit} noValidate>
        <div className="mb-6 flex items-center gap-4 rounded-sm border border-white/10 bg-obsidian p-3.5">
          <img
            src={`https://images.pexels.com/photos/${trainerObj.imageId}/pexels-photo-${trainerObj.imageId}.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop`}
            alt={trainerObj.name}
            className="h-14 w-14 rounded-sm object-cover bg-graphite"
          />
          <div className="min-w-0">
            <p className="font-heading text-base font-bold text-white">{trainerObj.name}</p>
            <p className="text-xs text-fog">{trainerObj.title}</p>
            {activeSessionObj && (
              <p className="mt-1 font-mono text-[11px] text-lime">{activeSessionObj.priceNote}</p>
            )}
          </div>
        </div>

        {fieldErrors.form && (
          <div className="mb-5 rounded-sm border border-red-400/40 bg-red-500/10 p-3.5 text-xs leading-relaxed text-red-200">
            {fieldErrors.form}
          </div>
        )}

        <FormInput
          label="Session Type"
          value={sessionTitle}
          onChange={(v) => setSessionTitle(v)}
          options={trainerObj.sessions.map((s) => ({
            value: s.title,
            label: `${s.title} (${s.durationMinutes} min)`,
          }))}
          error={fieldErrors.sessionTitle}
          required
        />

        {activeSessionObj && (
          <p className="mt-2.5 text-xs leading-relaxed text-fog">{activeSessionObj.description}</p>
        )}

        <div className="mt-5">
          <FormInput
            label="Session Date"
            type="date"
            value={date}
            onChange={(v) => {
              setDate(v);
              setTime("");
            }}
            min={todayISO()}
            max={addDaysISO(todayISO(), 60)}
            error={fieldErrors.date}
            required
          />
        </div>

        <div className="mt-5">
          <p className="mb-2.5 font-heading text-xs font-semibold uppercase tracking-[0.12em] text-white/90">
            Available Start Times <span className="text-lime">*</span>
          </p>
          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5" role="group" aria-label="Available start times">
            {trainerObj.availableTimes.map((slot) => {
              const active = time === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTime(slot)}
                  className={`rounded-sm border py-2.5 font-mono text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? "border-lime bg-lime text-obsidian"
                      : "border-white/15 bg-obsidian text-white hover:border-lime/60"
                  }`}
                >
                  {formatTime(slot)}
                </button>
              );
            })}
          </div>
          {fieldErrors.time && (
            <p role="alert" className="mt-2 text-xs font-medium text-red-300">
              {fieldErrors.time}
            </p>
          )}
          {selectedDateTimeTaken.length > 0 && (
            <p className="mt-3 text-[11px] leading-relaxed text-fog">
              Your existing bookings on {formatDate(date)}:{" "}
              {selectedDateTimeTaken.map((b) => `${b.time} (${b.trainerName.split(" ")[0]})`).join(", ")} — overlapping slots will be prevented.
            </p>
          )}
        </div>

        <div className="mt-5">
          <FormInput
            label="Goals or Focus Notes (Optional)"
            value={focusNote}
            onChange={setFocusNote}
            multiline
            rows={2}
            placeholder="e.g. Improve squat depth, returning after 2 years off..."
            error={fieldErrors.focusNote}
            hint={`${focusNote.length}/250 characters`}
          />
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <SecondaryButton onClick={onClose}>Cancel</SecondaryButton>
          <PrimaryButton type="submit">Confirm Session Booking</PrimaryButton>
        </div>
      </form>
    </Modal>
  );
}
