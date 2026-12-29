import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowUpRight,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  CreditCard,
  Dumbbell,
  Edit3,
  Flame,
  Info,
  PlusSquare,
  Sparkles,
  Trash2,
  User,
  Users,
} from "lucide-react";
import { useSEO } from "../hooks/useSEO";
import { useMember } from "../context/MemberContext";
import { getProgramById } from "../data/programs";
import { DAYS_ORDER } from "../data/classes";
import {
  DAYS,
  DAY_SHORT,
  formatDate,
  formatLongDate,
  formatTime,
  isValidEmail,
} from "../utils/format";
import { FormInput } from "../components/common/FormInput";
import { Modal } from "../components/common/Modal";
import { ConfirmationModal } from "../components/common/ConfirmationModal";
import { PrimaryButton } from "../components/common/PrimaryButton";
import { SecondaryButton } from "../components/common/SecondaryButton";
import { EmptyState } from "../components/common/EmptyState";
import { Tabs } from "../components/common/Tabs";
import type { ClassBooking, TrainerBooking } from "../types";

export function Dashboard() {
  useSEO(
    "Member Dashboard — Demo Profile",
    "Your FitForge demo Member Dashboard: manage your profile, membership selection, saved programs, class and trainer bookings, and fitness calculator results stored in LocalStorage."
  );

  const {
    state,
    updateProfile,
    removeMembership,
    leaveProgram,
    toggleFavoriteProgram,
    cancelClassBooking,
    cancelTrainerBooking,
    toggleWorkoutDay,
    setWeeklyGoal,
    populateSampleData,
    resetDemoData,
  } = useMember();

  // Edit profile modal
  const [editOpen, setEditOpen] = useState(false);
  const [form, setForm] = useState({ ...state.profile });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Confirmation states
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [sampleConfirmOpen, setSampleConfirmOpen] = useState(false);
  const [removeMembershipOpen, setRemoveMembershipOpen] = useState(false);
  const [cancelClassTarget, setCancelClassTarget] = useState<ClassBooking | null>(null);
  const [cancelPtTarget, setCancelPtTarget] = useState<TrainerBooking | null>(null);
  const [programTab, setProgramTab] = useState<"joined" | "favorites">("joined");

  const { profile, membership, joinedPrograms, favoritePrograms, classBookings, trainerBookings, calculatorResult } = state;

  const initials = profile.name
    .trim()
    .split(/\s+/)
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase() || "DA";

  const openEditModal = () => {
    setForm({ ...profile });
    setFormErrors({});
    setEditOpen(true);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 2) errs.name = "Please enter a name (at least 2 characters).";
    if (!isValidEmail(form.email)) errs.email = "Please enter a valid email address.";
    if (form.phone.trim() && form.phone.replace(/[^0-9]/g, "").length < 7) {
      errs.phone = "Please enter a valid phone number or leave it empty.";
    }
    setFormErrors(errs);
    if (Object.keys(errs).length > 0) return;

    updateProfile({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      primaryGoal: form.primaryGoal,
      preferredTime: form.preferredTime,
      experienceLevel: form.experienceLevel,
    });
    setEditOpen(false);
  };

  const sortedClassBookings = [...classBookings].sort((a, b) => {
    return DAYS_ORDER.indexOf(a.day) - DAYS_ORDER.indexOf(b.day) || a.startTime.localeCompare(b.startTime);
  });

  const completedWorkouts = state.weeklyActivity.filter(Boolean).length;
  const weeklyProgress = Math.min(100, Math.round((completedWorkouts / state.weeklyGoal) * 100));

  return (
    <>
      {/* Hero header */}
      <section className="relative overflow-hidden bg-obsidian border-b border-white/10 pt-28 pb-12 sm:pt-36 sm:pb-16">
        <div className="absolute inset-0 bg-grid-dark opacity-40" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 50% 80% at 80% 30%, rgba(198,255,61,0.10), transparent 70%)",
          }}
          aria-hidden="true"
        />
        <div className="container-forge relative z-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-sm border border-lime/30 bg-lime/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-lime">
            <Sparkles className="h-3.5 w-3.5" /> Member Dashboard · Frontend Demo
          </div>
          <h1 className="display-xl text-white">
            Welcome Back, <span className="text-lime">{profile.name.trim().split(" ")[0]}</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-fog sm:text-base">
            Manage your demo profile, memberships, saved training programs, and bookings—all retained locally in your browser.
          </p>

          {/* Demo notice + actions */}
          <div className="mt-8 flex flex-col justify-between gap-5 rounded-sm border border-white/15 bg-graphite p-5 lg:flex-row lg:items-center">
            <div className="flex items-start gap-3 max-w-2xl">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-lime" />
              <p className="text-xs leading-relaxed text-fog">
                <strong className="text-white">This is a frontend demonstration, not a real authenticated member account.</strong> No personal data is transmitted to a server. Everything here is stored in LocalStorage on this browser and survives page refreshes until you reset it.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <SecondaryButton size="sm" onClick={() => setSampleConfirmOpen(true)} icon={<PlusSquare className="h-3.5 w-3.5" />}>
                Load Sample Data
              </SecondaryButton>
              <button
                type="button"
                onClick={() => setResetConfirmOpen(true)}
                className="inline-flex items-center gap-2 rounded-sm border border-red-400/40 bg-red-500/10 px-4 py-2.5 font-heading text-xs font-semibold uppercase tracking-wider text-red-300 transition-colors hover:bg-red-500 hover:text-white cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" /> Reset Demo Data
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#131415] py-14 sm:py-20">
        <div className="container-forge">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            {/* MAIN LEFT */}
            <div className="space-y-10 lg:col-span-8">
              {/* Demo Profile */}
              <div id="profile" className="rounded-sm border border-white/12 bg-graphite p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h2 className="flex items-center gap-2.5 font-heading text-xl font-bold uppercase text-white">
                    <User className="h-5 w-5 text-lime" /> Demo Profile
                  </h2>
                  <PrimaryButton size="sm" onClick={openEditModal} icon={<Edit3 className="h-3.5 w-3.5" />}>
                    Edit Profile
                  </PrimaryButton>
                </div>

                <div className="mt-7 flex flex-col gap-6 border-b border-white/10 pb-7 sm:flex-row sm:items-center">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-sm bg-lime font-heading text-3xl font-bold text-obsidian">
                    {initials}
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-white">{profile.name}</h3>
                    <p className="mt-1 text-sm text-fog">{profile.email}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="rounded-sm bg-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white">
                        {profile.experienceLevel}
                      </span>
                      <span className="rounded-sm bg-lime/12 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-lime">
                        Demo Account
                      </span>
                    </div>
                  </div>
                </div>

                <dl className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-fog font-mono">Phone</dt>
                    <dd className="mt-1 text-sm font-medium text-white">{profile.phone || "Not provided"}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-fog font-mono">Member Since</dt>
                    <dd className="mt-1 text-sm font-medium text-white">{formatDate(profile.memberSince)}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-fog font-mono">Primary Goal</dt>
                    <dd className="mt-1 text-sm font-medium text-white">{profile.primaryGoal}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-fog font-mono">Preferred Training Time</dt>
                    <dd className="mt-1 text-sm font-medium text-white">{profile.preferredTime}</dd>
                  </div>
                </dl>
              </div>

              {/* Saved Programs */}
              <div id="saved-programs" className="rounded-sm border border-white/12 bg-graphite p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h2 className="flex items-center gap-2.5 font-heading text-xl font-bold uppercase text-white">
                    <Dumbbell className="h-5 w-5 text-lime" /> Saved Training Programs
                  </h2>
                  <Link to="/programs" className="inline-flex items-center gap-1 text-xs font-semibold text-lime hover:underline">
                    Explore All Programs <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <Tabs
                  className="mt-6"
                  variant="underline"
                  tabs={[
                    { id: "joined", label: "Joined Programs", count: joinedPrograms.length },
                    { id: "favorites", label: "Favorites", count: favoritePrograms.length },
                  ]}
                  activeTab={programTab}
                  onChange={(id) => setProgramTab(id as "joined" | "favorites")}
                />

                <div className="mt-6">
                  {programTab === "joined" ? (
                    joinedPrograms.length > 0 ? (
                      <ul className="space-y-4">
                        {joinedPrograms.map((id) => {
                          const p = getProgramById(id);
                          if (!p) return null;
                          return (
                            <li key={id} className="flex flex-col gap-4 rounded-sm border border-white/10 bg-obsidian p-4 sm:flex-row sm:items-center">
                              <img
                                src={`https://images.pexels.com/photos/${p.imageId}/pexels-photo-${p.imageId}.jpeg?auto=compress&cs=tinysrgb&w=240`}
                                alt={p.name}
                                loading="lazy"
                                className="h-24 w-full rounded-sm object-cover bg-graphite sm:h-20 sm:w-28"
                              />
                              <div className="min-w-0 flex-1">
                                <p className="font-heading text-lg font-bold uppercase text-white">{p.name}</p>
                                <p className="mt-1 text-xs text-fog">
                                  {p.difficulty} · {p.durationMinutes} min · {p.sessionsPerWeek.split("(")[0]}
                                </p>
                              </div>
                              <div className="flex items-center gap-2 shrink-0">
                                <SecondaryButton size="sm" to={`/programs/${p.slug}`}>View</SecondaryButton>
                                <button
                                  type="button"
                                  onClick={() => leaveProgram(p.id)}
                                  className="rounded-sm border border-white/15 px-3 py-2 font-heading text-[11px] font-semibold uppercase text-fog hover:border-red-400 hover:text-red-300 cursor-pointer"
                                >
                                  Leave
                                </button>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    ) : (
                      <EmptyState
                        title="No Joined Programs Yet"
                        description="Use the 'Join Program' button on any program detail page or card to save programs to your plan here."
                        action={<PrimaryButton to="/programs" showArrow>Browse Programs</PrimaryButton>}
                      />
                    )
                  ) : favoritePrograms.length > 0 ? (
                    <ul className="space-y-4">
                      {favoritePrograms.map((id) => {
                        const p = getProgramById(id);
                        if (!p) return null;
                        return (
                          <li key={id} className="flex flex-col gap-4 rounded-sm border border-white/10 bg-obsidian p-4 sm:flex-row sm:items-center">
                            <img
                              src={`https://images.pexels.com/photos/${p.imageId}/pexels-photo-${p.imageId}.jpeg?auto=compress&cs=tinysrgb&w=240`}
                              alt={p.name}
                              loading="lazy"
                              className="h-24 w-full rounded-sm object-cover bg-graphite sm:h-20 sm:w-28"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="font-heading text-lg font-bold uppercase text-white">{p.name}</p>
                              <p className="mt-1 text-xs text-fog">{p.tagLabel} · {p.difficulty} · {p.durationMinutes} min</p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <SecondaryButton size="sm" to={`/programs/${p.slug}`}>View</SecondaryButton>
                              <button
                                type="button"
                                onClick={() => toggleFavoriteProgram(p.id)}
                                className="rounded-sm border border-white/15 px-3 py-2 font-heading text-[11px] font-semibold uppercase text-fog hover:border-lime hover:text-lime cursor-pointer"
                              >
                                Unfavorite
                              </button>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  ) : (
                    <EmptyState
                      title="No Favorite Programs"
                      description="Tap the heart icon on any Program Card to bookmark it in your Favorites list for quick access later."
                      action={<PrimaryButton to="/programs" showArrow>Find Favorites</PrimaryButton>}
                    />
                  )}
                </div>
              </div>

              {/* Class bookings */}
              <div id="class-bookings" className="rounded-sm border border-white/12 bg-graphite p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h2 className="flex items-center gap-2.5 font-heading text-xl font-bold uppercase text-white">
                    <CalendarCheck className="h-5 w-5 text-lime" /> Class Bookings ({classBookings.length})
                  </h2>
                  <Link to="/schedule" className="text-xs font-semibold text-lime hover:underline">
                    + Book More Classes
                  </Link>
                </div>

                {sortedClassBookings.length > 0 ? (
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {sortedClassBookings.map((b) => (
                      <div key={b.id} className="flex flex-col justify-between rounded-sm border border-white/10 bg-obsidian p-5">
                        <div>
                          <span className="rounded-sm bg-lime/12 px-2 py-1 font-heading text-[10px] font-bold uppercase tracking-wider text-lime">
                            {b.day}
                          </span>
                          <h3 className="mt-3 font-heading text-lg font-bold uppercase text-white">{b.className}</h3>
                          <p className="mt-1.5 text-xs text-white/90">
                            {formatTime(b.startTime)} – {formatTime(b.endTime)} ({b.duration} min)
                          </p>
                          <p className="mt-2 text-xs text-fog">Coach: {b.trainerName}</p>
                          <p className="mt-1 text-[11px] text-fog/75">{b.studio}</p>
                        </div>
                        <div className="mt-5 pt-4 border-t border-white/10 flex justify-end">
                          <button
                            type="button"
                            onClick={() => setCancelClassTarget(b)}
                            className="font-heading text-xs font-semibold uppercase tracking-wider text-fog hover:text-red-300 cursor-pointer"
                          >
                            Cancel Booking
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <EmptyState
                    className="mt-6"
                    title="No Class Bookings"
                    description="Reserve spots in HIIT Burn, Power Strength, Boxing Fit and more from our weekly schedule."
                    action={<PrimaryButton to="/schedule" showArrow>View Weekly Schedule</PrimaryButton>}
                  />
                )}
              </div>

              {/* Personal training bookings */}
              <div id="pt-bookings" className="rounded-sm border border-white/12 bg-graphite p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h2 className="flex items-center gap-2.5 font-heading text-xl font-bold uppercase text-white">
                    <Users className="h-5 w-5 text-lime" /> Personal Training Bookings ({trainerBookings.length})
                  </h2>
                  <Link to="/trainers" className="text-xs font-semibold text-lime hover:underline">
                    + Find a Coach
                  </Link>
                </div>

                {trainerBookings.length > 0 ? (
                  <div className="mt-6 space-y-4">
                    {trainerBookings.map((b) => (
                      <div key={b.id} className="rounded-sm border border-white/10 bg-obsidian p-5">
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                          <div>
                            <p className="font-heading text-xs font-semibold uppercase tracking-wider text-lime">
                              {b.trainerName}
                            </p>
                            <h3 className="mt-1 font-heading text-lg font-bold text-white">{b.sessionTitle}</h3>
                            <p className="mt-2 text-sm text-white/85">
                              {formatLongDate(b.date)} at {formatTime(b.time)}
                            </p>
                            <p className="mt-1 text-xs text-fog">Duration: {b.durationMinutes} minutes</p>
                            {b.focusNote && <p className="mt-2 text-xs italic text-fog">Note: “{b.focusNote}”</p>}
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <SecondaryButton size="sm" to={`/trainers/${b.trainerSlug}`}>Coach</SecondaryButton>
                            <button
                              type="button"
                              onClick={() => setCancelPtTarget(b)}
                              className="rounded-sm border border-white/15 px-3 py-2 font-heading text-[11px] font-semibold uppercase text-fog hover:border-red-400 hover:text-red-300 cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <EmptyState
                    className="mt-6"
                    title="No Personal Training Bookings"
                    description="Browse our trainer directory to book 1-on-1 coaching sessions with strength, boxing, and mobility specialists."
                    action={<PrimaryButton to="/trainers" showArrow>Meet Our Trainers</PrimaryButton>}
                  />
                )}
              </div>

              {/* Calculator results */}
              <div id="calc-results" className="rounded-sm border border-white/12 bg-graphite p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h2 className="flex items-center gap-2.5 font-heading text-xl font-bold uppercase text-white">
                    <Flame className="h-5 w-5 text-lime" /> Fitness Calculator Results
                  </h2>
                  <Link to="/calculator" className="text-xs font-semibold text-lime hover:underline">
                    {calculatorResult ? "Recalculate →" : "Open Calculator →"}
                  </Link>
                </div>

                {calculatorResult ? (
                  <div className="mt-6">
                    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                      {[
                        { label: "BMI", value: `${calculatorResult.bmi}`, sub: calculatorResult.bmiCategory },
                        { label: "BMR", value: calculatorResult.bmr.toLocaleString(), sub: "kcal at rest" },
                        { label: "Maintenance", value: calculatorResult.tdee.toLocaleString(), sub: "kcal (TDEE)" },
                        { label: calculatorResult.goalLabel, value: calculatorResult.targetCalories.toLocaleString(), sub: "Target kcal/day" },
                      ].map((s) => (
                        <div key={s.label} className="rounded-sm border border-white/10 bg-obsidian p-4">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-fog">{s.label}</p>
                          <p className="mt-2 font-heading text-2xl font-bold text-lime sm:text-3xl">{s.value}</p>
                          <p className="mt-1 text-[11px] text-fog">{s.sub}</p>
                        </div>
                      ))}
                    </div>
                    <p className="mt-4 text-xs leading-relaxed text-fog">
                      Calculated {formatDate(calculatorResult.calculatedAt)} for {calculatorResult.age} yrs · {calculatorResult.weightKg} kg · {calculatorResult.heightCm} cm · {calculatorResult.activityLabel}.
                      <span className="text-white/80"> Estimates only — not medical advice or a nutrition prescription.</span>
                    </p>
                    <div className="mt-4">
                      <PrimaryButton to="/calculator" variant="white" size="sm" showArrow>
                        Update In Calculator
                      </PrimaryButton>
                    </div>
                  </div>
                ) : (
                  <EmptyState
                    className="mt-6"
                    title="No Calculator Results Saved"
                    description="Run our BMI & daily calorie estimator (Mifflin–St Jeor formula) and click 'Save Results to Dashboard' to see them here."
                    action={<PrimaryButton to="/calculator" showArrow>Use Goal Calculator</PrimaryButton>}
                  />
                )}
              </div>
            </div>

            {/* SIDEBAR RIGHT */}
            <aside className="space-y-8 lg:col-span-4">
              {/* Membership card */}
              <div>
                {membership ? (
                  <div className="overflow-hidden rounded-sm border border-lime/40 bg-gradient-to-br from-graphite via-graphite to-obsidian shadow-xl">
                    <div className="h-1.5 w-full bg-lime" />
                    <div className="p-6 sm:p-7">
                      <div className="flex items-center justify-between">
                        <CreditCard className="h-6 w-6 text-lime" />
                        <span className="font-mono text-[10px] uppercase tracking-widest text-lime">Demo Plan</span>
                      </div>
                      <h2 className="mt-6 font-heading text-4xl font-bold tracking-tight text-white">{membership.planName}</h2>
                      <p className="mt-1 font-mono text-xs uppercase text-fog">
                        {membership.billing} billing
                      </p>
                      <p className="mt-4 font-heading text-2xl font-bold text-lime">
                        ${membership.monthlyDisplay}<span className="text-sm font-normal text-fog">/mo</span>
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-fog">{membership.billingSummary}</p>

                      <div className="mt-6 border-t border-white/10 pt-4">
                        <p className="font-mono text-xs uppercase tracking-widest text-white">{profile.name}</p>
                        <p className="mt-1 text-[11px] text-fog">Selected {formatDate(membership.selectedAt)}</p>
                      </div>

                      <div className="mt-6 space-y-2.5">
                        <PrimaryButton to="/membership" fullWidth variant="lime">
                          Change Plan
                        </PrimaryButton>
                        <button
                          type="button"
                          onClick={() => setRemoveMembershipOpen(true)}
                          className="w-full rounded-sm border border-white/15 py-3 font-heading text-xs font-semibold uppercase tracking-wider text-fog transition-colors hover:border-red-400 hover:text-red-300 cursor-pointer"
                        >
                          Remove Membership
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-sm border border-white/12 bg-graphite p-6 sm:p-7">
                    <CreditCard className="h-7 w-7 text-lime" />
                    <h2 className="mt-4 font-heading text-xl font-bold uppercase text-white">No Demo Membership</h2>
                    <p className="mt-2 text-xs leading-relaxed text-fog">
                      Choose STARTER, PRO, or ELITE to see your selected membership reflected here.
                    </p>
                    <div className="mt-5">
                      <PrimaryButton to="/membership" fullWidth showArrow>Select Membership</PrimaryButton>
                    </div>
                  </div>
                )}
              </div>

              {/* Activity summary */}
              <div className="rounded-sm border border-white/12 bg-graphite p-6">
                <div className="flex items-center gap-2.5">
                  <Activity className="h-5 w-5 text-lime" />
                  <h2 className="font-heading text-lg font-bold uppercase text-white">Activity Summary</h2>
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-fog">Weekly workouts logged</span>
                    <span className="font-mono font-semibold text-white">
                      {completedWorkouts} / {state.weeklyGoal}
                    </span>
                  </div>
                  <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-lime transition-all duration-500" style={{ width: `${weeklyProgress}%` }} />
                  </div>
                  <p className="mt-2 text-[11px] text-fog">
                    {completedWorkouts >= state.weeklyGoal
                      ? "Weekly goal reached! Amazing work (demo tracker)."
                      : "Click days below to log a demo workout this week."}
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-7 gap-1.5">
                  {DAYS.map((d, idx) => {
                    const active = state.weeklyActivity[idx];
                    return (
                      <button
                        key={d}
                        type="button"
                        onClick={() => toggleWorkoutDay(idx)}
                        aria-pressed={active}
                        aria-label={`${active ? "Remove" : "Log"} workout on ${d}`}
                        title={`${d} — click to ${active ? "remove" : "log"} workout`}
                        className={`flex flex-col items-center rounded-sm border py-2.5 transition-all cursor-pointer ${
                          active ? "border-lime bg-lime text-obsidian" : "border-white/12 bg-obsidian text-fog hover:border-lime/50"
                        }`}
                      >
                        <span className="font-mono text-[10px] font-bold">{DAY_SHORT[d]}</span>
                        {active && <CheckCircle2 className="mt-1 h-3 w-3" />}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <label htmlFor="weekly-goal-select" className="text-xs text-fog">Weekly target:</label>
                  <select
                    id="weekly-goal-select"
                    value={state.weeklyGoal}
                    onChange={(e) => setWeeklyGoal(Number(e.target.value))}
                    className="rounded-sm border border-white/15 bg-obsidian px-3 py-1.5 text-xs text-white cursor-pointer"
                  >
                    {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                      <option key={n} value={n}>{n} {n === 1 ? "session" : "sessions"}</option>
                    ))}
                  </select>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  {[
                    { label: "Joined", val: joinedPrograms.length },
                    { label: "Favorites", val: favoritePrograms.length },
                    { label: "Classes", val: classBookings.length },
                    { label: "PT Sessions", val: trainerBookings.length },
                  ].map((s) => (
                    <div key={s.label} className="rounded-sm bg-obsidian p-3 text-center">
                      <p className="font-heading text-2xl font-bold text-lime">{s.val}</p>
                      <p className="font-mono text-[10px] uppercase text-fog">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick navigation */}
              <div className="rounded-sm border border-white/12 bg-graphite p-6">
                <h2 className="font-heading text-lg font-bold uppercase text-white">Quick Navigation</h2>
                <nav aria-label="Dashboard quick links" className="mt-4 divide-y divide-white/8">
                  {[
                    { label: "Book A Class", to: "/schedule", icon: Calendar },
                    { label: "Explore Programs", to: "/programs", icon: Dumbbell },
                    { label: "Find A Personal Trainer", to: "/trainers", icon: Users },
                    { label: "Goal Calculator", to: "/calculator", icon: Flame },
                    { label: "Compare Memberships", to: "/membership", icon: CreditCard },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="group flex items-center justify-between py-3.5 text-sm font-medium text-white/85 transition-colors hover:text-lime"
                      >
                        <span className="flex items-center gap-3">
                          <Icon className="h-4 w-4 text-lime" />
                          {item.label}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-fog transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lime" />
                      </Link>
                    );
                  })}
                </nav>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Edit Profile Modal */}
      <Modal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title="Edit Demo Profile"
        subtitle="Saved locally in your browser and shown across your demo dashboard."
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleSaveProfile} noValidate className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <FormInput
              label="Full Name"
              value={form.name}
              onChange={(v) => setForm((p) => ({ ...p, name: v }))}
              error={formErrors.name}
              placeholder="e.g. Jordan Lee"
              required
            />
            <FormInput
              label="Email Address"
              type="email"
              value={form.email}
              onChange={(v) => setForm((p) => ({ ...p, email: v }))}
              error={formErrors.email}
              placeholder="you@example.com"
              required
            />
          </div>
          <FormInput
            label="Phone Number (Optional)"
            type="tel"
            value={form.phone}
            onChange={(v) => setForm((p) => ({ ...p, phone: v }))}
            error={formErrors.phone}
            placeholder="+1 (555) 000-0000"
          />
          <FormInput
            label="Primary Fitness Goal"
            value={form.primaryGoal}
            onChange={(v) => setForm((p) => ({ ...p, primaryGoal: v }))}
            options={[
              "Build strength",
              "Build strength and muscle",
              "Lose weight & feel energized",
              "Improve endurance & conditioning",
              "Move pain-free & improve mobility",
              "Learn boxing skills",
            ].map((v) => ({ value: v, label: v }))}
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <FormInput
              label="Preferred Training Time"
              value={form.preferredTime}
              onChange={(v) => setForm((p) => ({ ...p, preferredTime: v }))}
              options={[
                "Early mornings (5 AM – 8 AM)",
                "Mid-morning (9 AM – 12 PM)",
                "Lunchtime (12 PM – 3 PM)",
                "Evenings (5 PM – 9 PM)",
                "Flexible schedule",
              ].map((v) => ({ value: v, label: v }))}
            />
            <FormInput
              label="Experience Level"
              value={form.experienceLevel}
              onChange={(v) => setForm((p) => ({ ...p, experienceLevel: v }))}
              options={["Beginner", "Intermediate", "Advanced"].map((v) => ({ value: v, label: v }))}
            />
          </div>

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <SecondaryButton onClick={() => setEditOpen(false)}>Cancel</SecondaryButton>
            <PrimaryButton type="submit">Save Profile Changes</PrimaryButton>
          </div>
        </form>
      </Modal>

      {/* Confirmations */}
      <ConfirmationModal
        open={resetConfirmOpen}
        onClose={() => setResetConfirmOpen(false)}
        onConfirm={resetDemoData}
        title="Reset All Demo Data?"
        message="This permanently clears all your locally saved profile edits, membership selection, joined and favorite programs, class and trainer bookings, calculator results, and activity logs on this browser. This cannot be undone."
        confirmLabel="Yes, Reset Everything"
        variant="danger"
      />

      <ConfirmationModal
        open={sampleConfirmOpen}
        onClose={() => setSampleConfirmOpen(false)}
        onConfirm={populateSampleData}
        title="Load Sample Demo Data?"
        message="This replaces your current demo entries with a rich sample profile (Alex Morgan), PRO membership, joined & favorite programs, class & trainer bookings, and calculator results so you can explore a full dashboard."
        confirmLabel="Load Sample Data"
      />

      <ConfirmationModal
        open={removeMembershipOpen}
        onClose={() => setRemoveMembershipOpen(false)}
        onConfirm={removeMembership}
        title="Remove Demo Membership?"
        message="Your selected membership will be removed from your dashboard. You can choose a new plan anytime on the Membership page."
        confirmLabel="Remove Plan"
      />

      <ConfirmationModal
        open={Boolean(cancelClassTarget)}
        onClose={() => setCancelClassTarget(null)}
        onConfirm={() => {
          if (cancelClassTarget) cancelClassBooking(cancelClassTarget.id);
        }}
        title="Cancel Class Booking?"
        message={
          cancelClassTarget
            ? `Your booking for ${cancelClassTarget.className} on ${cancelClassTarget.day} (${formatTime(cancelClassTarget.startTime)}) will be cancelled.`
            : undefined
        }
        confirmLabel="Yes, Cancel Booking"
      />

      <ConfirmationModal
        open={Boolean(cancelPtTarget)}
        onClose={() => setCancelPtTarget(null)}
        onConfirm={() => {
          if (cancelPtTarget) cancelTrainerBooking(cancelPtTarget.id);
        }}
        title="Cancel Personal Training Session?"
        message={
          cancelPtTarget
            ? `Your session "${cancelPtTarget.sessionTitle}" with ${cancelPtTarget.trainerName} on ${formatDate(cancelPtTarget.date)} will be removed.`
            : undefined
        }
        confirmLabel="Yes, Cancel Session"
      />

    </>
  );
}
