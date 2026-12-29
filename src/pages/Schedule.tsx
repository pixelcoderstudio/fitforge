import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  CalendarClock,
  Database,
  LayoutGrid,
  List,
  RotateCcw,
  SearchX,
  X,
  CalendarCheck,
  ArrowUpRight,
} from "lucide-react";
import type { DayOfWeek, GymClass } from "../types";
import { gymClasses, DAYS_ORDER, CLASS_CATEGORIES } from "../data/classes";
import { useSEO } from "../hooks/useSEO";
import { PageHero } from "../components/common/PageHero";
import { SearchInput } from "../components/common/SearchInput";
import { FilterBar } from "../components/common/FilterBar";
import { FormInput } from "../components/common/FormInput";
import { ClassCard } from "../components/cards/ClassCard";
import { PrimaryButton } from "../components/common/PrimaryButton";
import { EmptyState } from "../components/common/EmptyState";
import { BookingModal } from "../components/common/BookingModal";
import { ConfirmationModal } from "../components/common/ConfirmationModal";
import { useMember } from "../context/MemberContext";
import { DAY_SHORT, formatTime, getTodayDayName } from "../utils/format";

type DayFilter = "All" | DayOfWeek;

const CATEGORY_DOTS: Record<string, string> = {
  HIIT: "bg-lime",
  Strength: "bg-white",
  Cardio: "bg-lime/60",
  Boxing: "bg-red-400",
  Mobility: "bg-sky-300",
  Functional: "bg-emerald-300",
  Conditioning: "bg-amber-300",
};

export function Schedule() {
  useSEO(
    "Classes & Weekly Schedule",
    "Explore the FitForge weekly class schedule from Monday to Sunday — HIIT Burn, Power Strength, Boxing Fit, Core & Mobility and more. Book demo classes stored locally."
  );

  const today = getTodayDayName();
  const { state, cancelClassBooking } = useMember();
  const [searchParams] = useSearchParams();

  const [dayFilter, setDayFilter] = useState<DayFilter>("All");
  const [category, setCategory] = useState<(typeof CLASS_CATEGORIES)[number]>("All");
  const [difficulty, setDifficulty] = useState("All");
  const [timeFilter, setTimeFilter] = useState("All");
  const [query, setQuery] = useState(() => searchParams.get("q") || "");

  useEffect(() => {
    const qp = searchParams.get("q");
    if (qp !== null) {
      setQuery(qp);
      setDayFilter("All");
    }
  }, [searchParams]);

  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [gridBookingClass, setGridBookingClass] = useState<GymClass | null>(null);
  const [cancelBookingId, setCancelBookingId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return gymClasses
      .filter((c) => {
        if (dayFilter !== "All" && c.day !== dayFilter) return false;
        if (category !== "All" && c.category !== category) return false;
        if (difficulty !== "All" && c.difficulty !== difficulty) return false;
        if (timeFilter !== "All") {
          const hour = Number(c.startTime.split(":")[0]);
          if (timeFilter === "morning" && hour >= 12) return false;
          if (timeFilter === "afternoon" && (hour < 12 || hour >= 17)) return false;
          if (timeFilter === "evening" && hour < 17) return false;
        }
        if (q) {
          const hay = `${c.name} ${c.trainerName} ${c.category} ${c.studio} ${c.description}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        const dayDiff = DAYS_ORDER.indexOf(a.day) - DAYS_ORDER.indexOf(b.day);
        if (dayDiff !== 0) return dayDiff;
        return a.startTime.localeCompare(b.startTime);
      });
  }, [dayFilter, category, difficulty, timeFilter, query]);

  const hasFilters =
    dayFilter !== "All" || category !== "All" || difficulty !== "All" || timeFilter !== "All" || query.trim() !== "";

  const resetFilters = () => {
    setDayFilter("All");
    setCategory("All");
    setDifficulty("All");
    setTimeFilter("All");
    setQuery("");
  };

  const sortedBookings = useMemo(() => {
    return [...state.classBookings].sort((a, b) => {
      const dDiff = DAYS_ORDER.indexOf(a.day) - DAYS_ORDER.indexOf(b.day);
      if (dDiff !== 0) return dDiff;
      return a.startTime.localeCompare(b.startTime);
    });
  }, [state.classBookings]);

  const categoryOptions = CLASS_CATEGORIES.map((c) => ({
    label: c === "All" ? "All Classes" : c,
    value: c,
    count: c === "All" ? gymClasses.length : gymClasses.filter((x) => x.category === c).length,
  }));

  return (
    <>
      <PageHero
        eyebrow="Classes & Weekly Schedule · Demo Timetable"
        title={
          <>
            Find Your <span className="text-lime">Session.</span>
          </>
        }
        subtitle="Monday through Sunday, sunrise to late evening. High-energy HIIT, coached barbell strength, boxing rounds, and deep mobility—book your spot in seconds."
        imageId={40405169}
        imageAlt="Athlete performing an intense battle ropes workout at FitForge"
        breadcrumbs={[{ label: "Classes & Schedule" }]}
        aside={
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-white/15 bg-white/15 lg:w-72">
            <div className="bg-obsidian/90 p-4 text-center">
              <p className="font-heading text-3xl font-bold text-lime">{gymClasses.length}</p>
              <p className="mt-1 font-mono text-[10px] uppercase text-fog">Weekly Slots</p>
            </div>
            <div className="bg-obsidian/90 p-4 text-center">
              <p className="font-heading text-3xl font-bold text-white">{state.classBookings.length}</p>
              <p className="mt-1 font-mono text-[10px] uppercase text-fog">Your Bookings</p>
            </div>
          </div>
        }
      />

      <section className="bg-obsidian py-16 sm:py-24">
        <div className="container-forge">
          {/* Day navigation — Monday to Sunday + All Week */}
          <div className="mb-8">
            <p className="mb-3 font-heading text-xs font-semibold uppercase tracking-[0.16em] text-fog">
              Monday To Sunday Navigation
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8" role="group" aria-label="Choose day of week">
              <button
                type="button"
                onClick={() => setDayFilter("All")}
                aria-pressed={dayFilter === "All"}
                className={`rounded-sm border px-3 py-3.5 text-left transition-all cursor-pointer ${
                  dayFilter === "All"
                    ? "border-lime bg-lime text-obsidian"
                    : "border-white/12 bg-graphite text-white hover:border-white/35"
                }`}
              >
                <span className="block font-heading text-sm font-bold uppercase tracking-wide">All Week</span>
                <span className={`mt-1 block font-mono text-[10px] ${dayFilter === "All" ? "text-obsidian/70" : "text-fog"}`}>
                  {gymClasses.length} classes
                </span>
              </button>

              {DAYS_ORDER.map((day) => {
                const active = dayFilter === day;
                const count = gymClasses.filter((c) => c.day === day).length;
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setDayFilter(day)}
                    aria-pressed={active}
                    className={`rounded-sm border px-3 py-3.5 text-left transition-all cursor-pointer ${
                      active
                        ? "border-lime bg-lime text-obsidian"
                        : day === today
                        ? "border-lime/50 bg-graphite text-white hover:border-lime"
                        : "border-white/12 bg-graphite text-white hover:border-white/35"
                    }`}
                  >
                    <span className="block font-heading text-sm font-bold uppercase tracking-wide">
                      <span className="hidden xl:inline">{day}</span>
                      <span className="xl:hidden">{DAY_SHORT[day]}</span>
                    </span>
                    <span className={`mt-1 block font-mono text-[10px] ${active ? "text-obsidian/70" : day === today ? "text-lime" : "text-fog"}`}>
                      {day === today ? `Today · ` : ""}{count}
                    </span>
                  </button>
                );
              })}
            </div>
            {/* Full day names sr-visible on screen readers */}
            <p className="sr-only">Navigation: All Week, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.</p>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* Main Schedule Column */}
            <div className="min-w-0 lg:col-span-8">
              <div className="rounded-sm border border-white/12 bg-graphite p-5 sm:p-6">
                <div className="grid gap-4 sm:grid-cols-[1fr_210px]">
                  <SearchInput
                    label="Search Classes or Trainers"
                    value={query}
                    onChange={setQuery}
                    placeholder="Search HIIT Burn, Boxing, Maya Reyes..."
                  />
                  <FormInput
                    label="Difficulty"
                    value={difficulty}
                    onChange={setDifficulty}
                    options={[
                      { value: "All", label: "All Levels" },
                      { value: "Beginner", label: "Beginner" },
                      { value: "Intermediate", label: "Intermediate" },
                      { value: "Advanced", label: "Advanced" },
                    ]}
                  />
                </div>

                <div className="mt-5">
                  <FilterBar
                    options={categoryOptions}
                    value={category}
                    onChange={(v) => setCategory(v as (typeof CLASS_CATEGORIES)[number])}
                    size="sm"
                    ariaLabel="Filter classes by category"
                  />
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <FilterBar
                    label="Time Of Day"
                    options={[
                      { label: "All Times", value: "All" },
                      { label: "Morning (5–12)", value: "morning" },
                      { label: "Afternoon (12–17)", value: "afternoon" },
                      { label: "Evening (17–22)", value: "evening" },
                    ]}
                    value={timeFilter}
                    onChange={setTimeFilter}
                    size="sm"
                    ariaLabel="Filter classes by time of day"
                  />
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <div className="flex items-center gap-3">
                    <p className="font-mono text-xs text-fog" aria-live="polite">
                      <span className="font-semibold text-white">{filtered.length}</span> matching classes
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* View mode toggle */}
                    <div className="flex items-center rounded-sm border border-white/15 bg-obsidian p-1" role="group" aria-label="Schedule layout view">
                      <button
                        type="button"
                        onClick={() => setViewMode("list")}
                        aria-pressed={viewMode === "list"}
                        className={`inline-flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                          viewMode === "list" ? "bg-lime text-obsidian" : "text-fog hover:text-white"
                        }`}
                      >
                        <List className="h-3.5 w-3.5" /> List
                      </button>
                      <button
                        type="button"
                        onClick={() => setViewMode("grid")}
                        aria-pressed={viewMode === "grid"}
                        className={`inline-flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                          viewMode === "grid" ? "bg-lime text-obsidian" : "text-fog hover:text-white"
                        }`}
                      >
                        <LayoutGrid className="h-3.5 w-3.5" /> Week Grid
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={resetFilters}
                      disabled={!hasFilters}
                      aria-label="Clear schedule filters"
                      className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 px-3 py-2 font-heading text-[11px] font-semibold uppercase tracking-wider text-fog transition-all hover:border-lime hover:text-lime disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Reset</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Results */}
              {filtered.length === 0 ? (
                <EmptyState
                  className="mt-8"
                  icon={<SearchX className="h-7 w-7" />}
                  title="No Classes Match"
                  description="No classes fit this combination of day, category, difficulty, or search terms. Try resetting filters or choosing another day."
                  action={<PrimaryButton onClick={resetFilters}>Reset Schedule Filters</PrimaryButton>}
                />
              ) : viewMode === "list" ? (
                <div className="mt-8 space-y-8">
                  {(dayFilter === "All" ? DAYS_ORDER.filter((d) => filtered.some((c) => c.day === d)) : [dayFilter]).map(
                    (dayName) => {
                      const group = filtered.filter((c) => c.day === dayName);
                      return (
                        <div key={dayName}>
                          {dayFilter === "All" && (
                            <div className="mb-4 flex items-center gap-4">
                              <h2 className="font-heading text-lg font-bold uppercase tracking-wider text-white">
                                {dayName}
                              </h2>
                              {dayName === today && (
                                <span className="rounded-sm bg-lime px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-obsidian">
                                  Today
                                </span>
                              )}
                              <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
                              <span className="font-mono text-xs text-fog">{group.length} classes</span>
                            </div>
                          )}
                          <div className="space-y-3.5">
                            {group.map((cls) => (
                              <ClassCard key={cls.id} gymClass={cls} showDay={false} />
                            ))}
                          </div>
                        </div>
                      );
                    }
                  )}
                </div>
              ) : (
                /* Week Grid timetable */
                <div className="mt-8 overflow-hidden rounded-sm border border-white/12 bg-graphite">
                  <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-xs text-fog">
                    <span className="font-mono">Week Grid · Click any class block to book</span>
                    <span className="font-mono text-[10px] hidden sm:inline">Scroll horizontally →</span>
                  </div>
                  <div className="overflow-x-auto">
                    <div className="grid min-w-[900px] grid-cols-7 divide-x divide-white/10">
                      {DAYS_ORDER.map((day) => {
                        const dayItems = filtered.filter((c) => c.day === day);
                        const isTodayCol = day === today;
                        return (
                          <div key={day} className={`flex flex-col ${isTodayCol ? "bg-lime/[0.03]" : ""}`}>
                            <div className={`border-b border-white/10 px-2.5 py-3 text-center ${isTodayCol ? "bg-lime/10" : "bg-obsidian"}`}>
                              <p className={`font-heading text-xs font-bold uppercase tracking-wider ${isTodayCol ? "text-lime" : "text-white"}`}>
                                {DAY_SHORT[day]}
                              </p>
                              {isTodayCol && <span className="font-mono text-[9px] text-lime">TODAY</span>}
                            </div>
                            <div className="flex-1 space-y-2 p-2">
                              {dayItems.length === 0 ? (
                                <p className="py-8 text-center font-mono text-[10px] text-fog/50">—</p>
                              ) : (
                                dayItems.map((cls) => {
                                  const booked = state.classBookings.some((b) => b.scheduleId === cls.id);
                                  return (
                                    <button
                                      key={cls.id}
                                      type="button"
                                      onClick={() => {
                                        setGridBookingClass(cls);
                                      }}
                                      className={`w-full rounded-sm border p-2.5 text-left transition-all cursor-pointer ${
                                        booked
                                          ? "border-lime bg-lime/10"
                                          : "border-white/10 bg-obsidian hover:border-lime/60 hover:bg-lime/[0.04]"
                                      }`}
                                    >
                                      <div className="flex items-center justify-between gap-1">
                                        <span className="font-mono text-[10px] font-semibold text-lime">
                                          {formatTime(cls.startTime).replace(" ", "")}
                                        </span>
                                        <span className={`h-2 w-2 rounded-full ${CATEGORY_DOTS[cls.category] || "bg-lime"}`} />
                                      </div>
                                      <p className="mt-1.5 line-clamp-2 font-heading text-xs font-bold leading-tight text-white">
                                        {cls.name}
                                      </p>
                                      <p className="mt-1 truncate text-[10px] text-fog">
                                        {cls.trainerName.split(" ")[0]} · {cls.duration}m
                                      </p>
                                      {booked && <p className="mt-1 font-mono text-[9px] uppercase text-lime">Booked ✓</p>}
                                    </button>
                                  );
                                })
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right sidebar — Saved bookings & LocalStorage info */}
            <aside className="space-y-6 lg:sticky lg:top-28 lg:col-span-4">
              <div className="rounded-sm border border-white/12 bg-graphite p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <CalendarCheck className="h-5 w-5 text-lime" />
                    <h2 className="font-heading text-lg font-bold uppercase text-white">Saved Bookings</h2>
                  </div>
                  <span className="rounded-sm bg-lime px-2.5 py-1 font-mono text-xs font-bold text-obsidian">
                    {sortedBookings.length}
                  </span>
                </div>

                {sortedBookings.length > 0 ? (
                  <ul className="mt-6 space-y-3">
                    {sortedBookings.map((b) => (
                      <li key={b.id} className="rounded-sm border border-white/10 bg-obsidian p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="font-heading text-sm font-bold uppercase text-white">{b.className}</p>
                            <p className="mt-1 text-xs text-fog">
                              {b.day} · {formatTime(b.startTime)} ({b.duration}m)
                            </p>
                            <p className="mt-1 text-[11px] text-lime">{b.trainerName}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setCancelBookingId(b.id)}
                            aria-label={`Cancel booking for ${b.className} on ${b.day}`}
                            className="rounded-sm p-1.5 text-fog transition-colors hover:bg-white/10 hover:text-red-300 cursor-pointer"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-6 rounded-sm border border-dashed border-white/15 bg-obsidian/50 p-5 text-center">
                    <CalendarClock className="mx-auto h-8 w-8 text-fog/50" />
                    <p className="mt-3 text-sm font-medium text-white">No booked classes yet</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-fog">
                      Click "Book Class" on any session to reserve a demo spot here and on your dashboard.
                    </p>
                  </div>
                )}

                <div className="mt-6 pt-2">
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-1.5 font-heading text-xs font-bold uppercase tracking-wider text-lime hover:underline"
                  >
                    Manage on Member Dashboard <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="rounded-sm border border-lime/25 bg-lime/[0.05] p-6">
                <div className="flex items-center gap-2.5">
                  <Database className="h-5 w-5 text-lime shrink-0" />
                  <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-lime">
                    How Demo Booking Works
                  </h3>
                </div>
                <ul className="mt-4 space-y-3 text-xs leading-relaxed text-fog">
                  <li className="flex items-start gap-2">
                    <span className="text-lime">•</span>
                    <span><strong className="text-white">100% local storage:</strong> All booking data is stored locally in your browser's LocalStorage—not on any server.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lime">•</span>
                    <span><strong className="text-white">Duplicate protection:</strong> You cannot book the same class twice or book overlapping times on the same day.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lime">•</span>
                    <span><strong className="text-white">Refresh-safe:</strong> Your bookings stay saved after refreshing on this browser and can be cancelled anytime.</span>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Modals */}
      {gridBookingClass && (
        <BookingModal
          open={Boolean(gridBookingClass)}
          mode="class"
          gymClass={gridBookingClass}
          onClose={() => setGridBookingClass(null)}
        />
      )}

      <ConfirmationModal
        open={Boolean(cancelBookingId)}
        onClose={() => setCancelBookingId(null)}
        onConfirm={() => {
          if (cancelBookingId) cancelClassBooking(cancelBookingId);
        }}
        title="Cancel This Booking?"
        message="Your demo spot will be released and removed from your Member Dashboard."
        confirmLabel="Cancel Booking"
      />
    </>
  );
}
