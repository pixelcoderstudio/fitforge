import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type {
  CalculatorResult,
  ClassBooking,
  ContactInquiry,
  DemoMemberState,
  DemoProfile,
  MembershipPlan,
  MembershipSelection,
  Trainer,
  TrainerBooking,
} from "../types";
import { gymClasses } from "../data/classes";
import { membershipPlans } from "../data/memberships";
import { getProgramById } from "../data/programs";
import { calculateFitness } from "../utils/calculator";
import { clearStorage, loadFromStorage, saveToStorage } from "../utils/storage";
import { isValidEmail, timeToMinutes, todayISO } from "../utils/format";
import { useToast } from "./ToastContext";

function getDefaultDemoState(): DemoMemberState {
  return {
    profile: {
      name: "Demo Athlete",
      email: "guest@fitforge-demo.com",
      phone: "",
      primaryGoal: "Build strength",
      preferredTime: "Evenings (5 PM – 9 PM)",
      experienceLevel: "Beginner",
      memberSince: new Date().toISOString().slice(0, 10),
    },
    membership: null,
    joinedPrograms: [],
    favoritePrograms: [],
    classBookings: [],
    trainerBookings: [],
    calculatorResult: null,
    weeklyActivity: [false, false, false, false, false, false, false],
    weeklyGoal: 4,
    newsletterEmails: [],
    contactInquiries: [],
  };
}

interface TrainerSessionBookingInput {
  trainer: Trainer;
  sessionTitle: string;
  date: string;
  time: string;
  focusNote: string;
}

interface MemberContextValue {
  state: DemoMemberState;
  updateProfile: (updates: Partial<DemoProfile>) => void;
  selectMembership: (planId: MembershipPlan["id"], billing: "monthly" | "annual") => MembershipSelection | null;
  removeMembership: () => void;
  joinProgram: (programId: string) => void;
  leaveProgram: (programId: string) => void;
  toggleFavoriteProgram: (programId: string) => void;
  isProgramJoined: (programId: string) => boolean;
  isProgramFavorite: (programId: string) => boolean;
  isClassBooked: (scheduleId: string) => boolean;
  bookClass: (scheduleId: string) => { ok: boolean; booking?: ClassBooking; reason?: string };
  cancelClassBooking: (bookingId: string) => void;
  bookTrainerSession: (input: TrainerSessionBookingInput) => { ok: boolean; booking?: TrainerBooking; reason?: string };
  cancelTrainerBooking: (bookingId: string) => void;
  saveCalculatorResult: (result: CalculatorResult) => void;
  toggleWorkoutDay: (dayIndex: number) => void;
  setWeeklyGoal: (goal: number) => void;
  subscribeNewsletter: (email: string) => boolean;
  saveContactInquiry: (data: Omit<ContactInquiry, "id" | "submittedAt">) => void;
  populateSampleData: () => void;
  resetDemoData: () => void;
}

const MemberContext = createContext<MemberContextValue | undefined>(undefined);

export function MemberProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<DemoMemberState>(() =>
    loadFromStorage<DemoMemberState>(getDefaultDemoState())
  );
  const { showToast } = useToast();

  useEffect(() => {
    const ok = saveToStorage(state);
    if (!ok) {
      // Silent storage limitation; UI already clarifies demo nature
    }
  }, [state]);

  const updateProfile = useCallback(
    (updates: Partial<DemoProfile>) => {
      setState((prev) => ({ ...prev, profile: { ...prev.profile, ...updates } }));
      showToast("success", "Profile updated", "Your demo profile changes were saved in this browser.");
    },
    [showToast]
  );

  const selectMembership = useCallback(
    (planId: MembershipPlan["id"], billing: "monthly" | "annual"): MembershipSelection | null => {
      const plan = membershipPlans.find((p) => p.id === planId);
      if (!plan) {
        showToast("error", "Plan not found", "Please choose a valid membership plan.");
        return null;
      }
      const selection: MembershipSelection = {
        planId: plan.id,
        planName: plan.name,
        billing,
        monthlyDisplay: billing === "monthly" ? plan.monthlyPrice : plan.annualMonthlyEquivalent,
        billingSummary:
          billing === "monthly"
            ? `$${plan.monthlyPrice}/month — billed monthly (demo)`
            : `$${plan.annualTotal} billed yearly ($${plan.annualMonthlyEquivalent}/mo equivalent — demo)`,
        selectedAt: new Date().toISOString(),
      };
      setState((prev) => ({ ...prev, membership: selection }));
      showToast(
        "success",
        `${plan.name} membership selected`,
        `Saved to your demo Member Dashboard (${billing} billing). No payment was charged.`
      );
      return selection;
    },
    [showToast]
  );

  const removeMembership = useCallback(() => {
    setState((prev) => ({ ...prev, membership: null }));
    showToast("info", "Membership removed", "Your demo membership selection has been cleared.");
  }, [showToast]);

  const isProgramJoined = useCallback(
    (programId: string) => state.joinedPrograms.includes(programId),
    [state.joinedPrograms]
  );

  const isProgramFavorite = useCallback(
    (programId: string) => state.favoritePrograms.includes(programId),
    [state.favoritePrograms]
  );

  const joinProgram = useCallback(
    (programId: string) => {
      const program = getProgramById(programId);
      if (!program) {
        showToast("error", "Program not found");
        return;
      }
      setState((prev) => {
        if (prev.joinedPrograms.includes(programId)) return prev;
        return { ...prev, joinedPrograms: [...prev.joinedPrograms, programId] };
      });
      if (state.joinedPrograms.includes(programId)) {
        showToast("info", "Already in your plan", `${program.name} is already saved to your Member Dashboard.`);
      } else {
        showToast("success", `Joined ${program.name}!`, "Saved to your demo Member Dashboard.");
      }
    },
    [showToast, state.joinedPrograms]
  );

  const leaveProgram = useCallback(
    (programId: string) => {
      setState((prev) => ({
        ...prev,
        joinedPrograms: prev.joinedPrograms.filter((id) => id !== programId),
      }));
      showToast("info", "Program removed", "Removed from your joined programs.");
    },
    [showToast]
  );

  const toggleFavoriteProgram = useCallback(
    (programId: string) => {
      const isFav = state.favoritePrograms.includes(programId);
      setState((prev) => ({
        ...prev,
        favoritePrograms: isFav
          ? prev.favoritePrograms.filter((id) => id !== programId)
          : [...prev.favoritePrograms, programId],
      }));
      showToast(
        isFav ? "info" : "success",
        isFav ? "Removed from favorites" : "Added to favorites",
        isFav ? undefined : "Saved to your Member Dashboard favorites."
      );
    },
    [state.favoritePrograms, showToast]
  );

  const isClassBooked = useCallback(
    (scheduleId: string) => state.classBookings.some((b) => b.scheduleId === scheduleId),
    [state.classBookings]
  );

  const bookClass = useCallback(
    (scheduleId: string) => {
      const cls = gymClasses.find((c) => c.id === scheduleId);
      if (!cls) {
        const reason = "This class could not be found.";
        showToast("error", "Booking failed", reason);
        return { ok: false, reason };
      }
      if (state.classBookings.some((b) => b.scheduleId === scheduleId)) {
        const reason = `You already booked ${cls.name} on ${cls.day}.`;
        showToast("error", "Duplicate booking prevented", reason);
        return { ok: false, reason };
      }
      const overlap = state.classBookings.find(
        (b) =>
          b.day === cls.day &&
          timeToMinutes(cls.startTime) < timeToMinutes(b.endTime) &&
          timeToMinutes(cls.endTime) > timeToMinutes(b.startTime)
      );
      if (overlap) {
        const reason = `Time overlap on ${cls.day}: you already have ${overlap.className} at ${overlap.startTime}–${overlap.endTime}.`;
        showToast("error", "Schedule conflict", reason);
        return { ok: false, reason };
      }
      if (cls.baseSpotsLeft <= 0) {
        const reason = "This demo class is currently full.";
        showToast("error", "Class is full", reason);
        return { ok: false, reason };
      }

      const booking: ClassBooking = {
        id: `cb-${scheduleId}-${Date.now().toString(36)}`,
        scheduleId: cls.id,
        className: cls.name,
        day: cls.day,
        startTime: cls.startTime,
        endTime: cls.endTime,
        duration: cls.duration,
        trainerId: cls.trainerId,
        trainerName: cls.trainerName,
        category: cls.category,
        studio: cls.studio,
        bookedAt: new Date().toISOString(),
      };

      setState((prev) => ({ ...prev, classBookings: [...prev.classBookings, booking] }));
      showToast("success", "Class booked!", `${cls.name} on ${cls.day} added to your dashboard.`);
      return { ok: true, booking };
    },
    [state.classBookings, showToast]
  );

  const cancelClassBooking = useCallback(
    (bookingId: string) => {
      setState((prev) => ({
        ...prev,
        classBookings: prev.classBookings.filter((b) => b.id !== bookingId),
      }));
      showToast("info", "Class booking cancelled", "Your demo spot has been released.");
    },
    [showToast]
  );

  const bookTrainerSession = useCallback(
    (input: TrainerSessionBookingInput) => {
      const { trainer, sessionTitle, date, time, focusNote } = input;
      const session = trainer.sessions.find((s) => s.title === sessionTitle);
      if (!session) {
        const reason = "Please choose a valid training session type.";
        showToast("error", "Invalid session", reason);
        return { ok: false, reason };
      }
      if (!date || Number.isNaN(new Date(`${date}T12:00:00`).getTime())) {
        const reason = "Please select a valid date for your session.";
        showToast("error", "Date required", reason);
        return { ok: false, reason };
      }
      if (date < todayISO()) {
        const reason = "Please choose today or a future date.";
        showToast("error", "Date in the past", reason);
        return { ok: false, reason };
      }
      if (!time || !trainer.availableTimes.includes(time)) {
        const reason = "Please choose one of the trainer's available time slots.";
        showToast("error", "Time slot required", reason);
        return { ok: false, reason };
      }

      // Check duplicate booking for same trainer on same date & time
      const duplicateTrainer = state.trainerBookings.find(
        (b) => b.trainerId === trainer.id && b.date === date && b.time === time
      );
      if (duplicateTrainer) {
        const reason = `You already booked ${trainer.name} on ${date} at ${time}.`;
        showToast("error", "Duplicate session booking", reason);
        return { ok: false, reason };
      }

      // Check conflicting time with another trainer session on that date
      const conflict = state.trainerBookings.find((b) => {
        if (b.date !== date) return false;
        const startA = timeToMinutes(time);
        const endA = startA + session.durationMinutes;
        const startB = timeToMinutes(b.time);
        const endB = startB + b.durationMinutes;
        return startA < endB && endA > startB;
      });
      if (conflict) {
        const reason = `You already have a session with ${conflict.trainerName} at ${conflict.time} on ${date}.`;
        showToast("error", "Time conflict", reason);
        return { ok: false, reason };
      }

      const booking: TrainerBooking = {
        id: `tb-${trainer.id}-${date}-${time.replace(":", "")}-${Date.now().toString(36)}`,
        trainerId: trainer.id,
        trainerName: trainer.name,
        trainerSlug: trainer.slug,
        sessionTitle: session.title,
        date,
        time,
        durationMinutes: session.durationMinutes,
        focusNote: focusNote.trim(),
        createdAt: new Date().toISOString(),
      };

      setState((prev) => ({ ...prev, trainerBookings: [...prev.trainerBookings, booking] }));
      showToast("success", "Session booked!", `${trainer.name} · ${date} at ${time}.`);
      return { ok: true, booking };
    },
    [state.trainerBookings, showToast]
  );

  const cancelTrainerBooking = useCallback(
    (bookingId: string) => {
      setState((prev) => ({
        ...prev,
        trainerBookings: prev.trainerBookings.filter((b) => b.id !== bookingId),
      }));
      showToast("info", "Session cancelled", "Your personal training demo booking has been removed.");
    },
    [showToast]
  );

  const saveCalculatorResult = useCallback(
    (result: CalculatorResult) => {
      setState((prev) => ({ ...prev, calculatorResult: result }));
      showToast("success", "Results saved", "Saved to your Member Dashboard.");
    },
    [showToast]
  );

  const toggleWorkoutDay = useCallback((dayIndex: number) => {
    setState((prev) => {
      const next = [...prev.weeklyActivity];
      if (dayIndex >= 0 && dayIndex < next.length) {
        next[dayIndex] = !next[dayIndex];
      }
      return { ...prev, weeklyActivity: next };
    });
  }, []);

  const setWeeklyGoal = useCallback(
    (goal: number) => {
      const clamped = Math.max(1, Math.min(7, Math.round(goal)));
      setState((prev) => ({ ...prev, weeklyGoal: clamped }));
      showToast("success", "Weekly goal updated", `Target set to ${clamped} workouts per week.`);
    },
    [showToast]
  );

  const subscribeNewsletter = useCallback(
    (email: string): boolean => {
      const cleaned = email.trim().toLowerCase();
      if (!isValidEmail(cleaned)) {
        showToast("error", "Invalid email address", "Please enter a valid email address to subscribe.");
        return false;
      }
      if (state.newsletterEmails.includes(cleaned)) {
        showToast("info", "Already subscribed", "This email is already on your demo subscriber list.");
        return false;
      }
      setState((prev) => ({ ...prev, newsletterEmails: [...prev.newsletterEmails, cleaned] }));
      showToast(
        "success",
        "Subscribed to the demo newsletter!",
        "Saved locally in your browser—no emails are actually sent."
      );
      return true;
    },
    [state.newsletterEmails, showToast]
  );

  const saveContactInquiry = useCallback((data: Omit<ContactInquiry, "id" | "submittedAt">) => {
    const inquiry: ContactInquiry = {
      ...data,
      id: `inq-${Date.now().toString(36)}`,
      submittedAt: new Date().toISOString(),
    };
    setState((prev) => ({ ...prev, contactInquiries: [inquiry, ...prev.contactInquiries].slice(0, 25) }));
  }, []);

  const populateSampleData = useCallback(() => {
    const sampleProfile: DemoProfile = {
      name: "Alex Morgan",
      email: "alex.morgan@example.com",
      phone: "+1 (555) 019-4455",
      primaryGoal: "Build strength and muscle",
      preferredTime: "Early mornings (6 AM – 9 AM)",
      experienceLevel: "Intermediate",
      memberSince: "2026-01-12",
    };

    const sampleBookings: ClassBooking[] = [];
    const firstTwoIds = ["tue-hiit-0630", "wed-strength-0630"];
    firstTwoIds.forEach((cid, idx) => {
      const c = gymClasses.find((x) => x.id === cid);
      if (c) {
        sampleBookings.push({
          id: `cb-${c.id}-sample`,
          scheduleId: c.id,
          className: c.name,
          day: c.day,
          startTime: c.startTime,
          endTime: c.endTime,
          duration: c.duration,
          trainerId: c.trainerId,
          trainerName: c.trainerName,
          category: c.category,
          studio: c.studio,
          bookedAt: new Date(Date.now() - idx * 3600000).toISOString(),
        });
      }
    });

    const sampleTrainerBooking: TrainerBooking = {
      id: "tb-sample-01",
      trainerId: "maya-reyes",
      trainerName: "Maya Reyes",
      trainerSlug: "maya-reyes",
      sessionTitle: "Strength Assessment & Program Design",
      date: todayISO() > "2027-01-01" ? todayISO() : addDaysHelper(todayISO(), 5),
      time: "10:00",
      durationMinutes: 75,
      focusNote: "Focus on squat and deadlift technique baseline.",
      createdAt: new Date().toISOString(),
    };

    const sampleCalc = calculateFitness({
      sex: "male",
      age: 29,
      heightCm: 178,
      weightKg: 78,
      activityLevel: "moderate",
      goal: "muscle",
    });

    const sampleMembership: MembershipSelection = {
      planId: "pro",
      planName: "PRO",
      billing: "monthly",
      monthlyDisplay: 79,
      billingSummary: "$79/month — billed monthly (demo)",
      selectedAt: new Date(Date.now() - 86400000 * 14).toISOString(),
    };

    setState({
      profile: sampleProfile,
      membership: sampleMembership,
      joinedPrograms: ["prog-strength", "prog-hiit"],
      favoritePrograms: ["prog-boxing", "prog-mobility"],
      classBookings: sampleBookings,
      trainerBookings: [sampleTrainerBooking],
      calculatorResult: sampleCalc,
      weeklyActivity: [true, true, false, true, false, false, false],
      weeklyGoal: 4,
      newsletterEmails: state.newsletterEmails,
      contactInquiries: state.contactInquiries,
    });
    showToast("success", "Sample demo data loaded!", "Your dashboard is now filled with realistic example data.");
  }, [showToast, state.newsletterEmails, state.contactInquiries]);

  const resetDemoData = useCallback(() => {
    clearStorage();
    const clean = getDefaultDemoState();
    setState(clean);
    saveToStorage(clean);
    showToast("info", "Demo data reset", "All memberships, bookings, saved programs, and profile data were reset.");
  }, [showToast]);

  const value = useMemo<MemberContextValue>(
    () => ({
      state,
      updateProfile,
      selectMembership,
      removeMembership,
      joinProgram,
      leaveProgram,
      toggleFavoriteProgram,
      isProgramJoined,
      isProgramFavorite,
      isClassBooked,
      bookClass,
      cancelClassBooking,
      bookTrainerSession,
      cancelTrainerBooking,
      saveCalculatorResult,
      toggleWorkoutDay,
      setWeeklyGoal,
      subscribeNewsletter,
      saveContactInquiry,
      populateSampleData,
      resetDemoData,
    }),
    [
      state,
      updateProfile,
      selectMembership,
      removeMembership,
      joinProgram,
      leaveProgram,
      toggleFavoriteProgram,
      isProgramJoined,
      isProgramFavorite,
      isClassBooked,
      bookClass,
      cancelClassBooking,
      bookTrainerSession,
      cancelTrainerBooking,
      saveCalculatorResult,
      toggleWorkoutDay,
      setWeeklyGoal,
      subscribeNewsletter,
      saveContactInquiry,
      populateSampleData,
      resetDemoData,
    ]
  );

  return <MemberContext.Provider value={value}>{children}</MemberContext.Provider>;
}

function addDaysHelper(iso: string, days: number): string {
  const d = new Date(`${iso}T12:00:00`);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function useMember(): MemberContextValue {
  const ctx = useContext(MemberContext);
  if (!ctx) {
    throw new Error("useMember must be used inside MemberProvider");
  }
  return ctx;
}
