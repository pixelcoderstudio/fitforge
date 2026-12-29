export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export type ProgramCategoryGroup =
  | "Strength"
  | "Fat Loss"
  | "Functional"
  | "HIIT & Cardio"
  | "Boxing"
  | "Mobility"
  | "Beginner";

export interface WorkoutBlock {
  phase: string;
  duration: string;
  detail: string;
  exercises?: string[];
}

export interface WeeklyScheduleItem {
  day: string;
  focus: string;
  detail: string;
  isRest?: boolean;
}

export interface Program {
  id: string;
  slug: string;
  name: string;
  tagLabel: string;
  category: ProgramCategoryGroup;
  difficulty: Difficulty;
  durationMinutes: number;
  programLength: string;
  sessionsPerWeek: string;
  focus: string;
  shortDescription: string;
  description: string;
  imageId: number;
  imageAlt: string;
  benefits: string[];
  equipment: string[];
  workoutStructure: WorkoutBlock[];
  weeklySchedule: WeeklyScheduleItem[];
  trainerIds: string[];
  relatedIds: string[];
  caloriesBurnEstimate: string;
  featured?: boolean;
}

export interface SessionOffering {
  title: string;
  durationMinutes: number;
  description: string;
  priceNote: string;
}

export interface Trainer {
  id: string;
  slug: string;
  name: string;
  title: string;
  specialization: string;
  experienceYears: number;
  shortBio: string;
  biography: string[];
  philosophy: string;
  imageId: number;
  imageAlt: string;
  specializations: string[];
  qualifications: string[];
  approach: { title: string; detail: string }[];
  availableDays: string[];
  availableTimes: string[];
  sessions: SessionOffering[];
  featured?: boolean;
}

export type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export type ClassCategory =
  | "HIIT"
  | "Strength"
  | "Cardio"
  | "Boxing"
  | "Mobility"
  | "Functional"
  | "Conditioning";

export interface GymClass {
  id: string;
  name: string;
  day: DayOfWeek;
  startTime: string;
  endTime: string;
  duration: number;
  trainerId: string;
  trainerName: string;
  category: ClassCategory;
  difficulty: Difficulty;
  spotsTotal: number;
  baseSpotsLeft: number;
  studio: string;
  description: string;
  imageId: number;
}

export interface MembershipPlan {
  id: "starter" | "pro" | "elite";
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualMonthlyEquivalent: number;
  annualTotal: number;
  highlight?: boolean;
  badge?: string;
  features: string[];
  bestFor: string;
}

export interface ComparisonRow {
  feature: string;
  starter: string | boolean;
  pro: string | boolean;
  elite: string | boolean;
}

export type ArticleCategory =
  | "Strength"
  | "Beginners"
  | "Recovery"
  | "Mobility"
  | "Consistency"
  | "Technique"
  | "Motivation"
  | "Habits";

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string; cite?: string };

export interface Article {
  id: string;
  slug: string;
  title: string;
  category: ArticleCategory;
  excerpt: string;
  readTime: string;
  publishedAt: string;
  authorName: string;
  authorRole: string;
  authorTrainerSlug?: string;
  imageId: number;
  imageAlt: string;
  featured?: boolean;
  keyTakeaways: string[];
  content: ArticleBlock[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  program: string;
  quote: string;
  rating: number;
}

export interface DemoProfile {
  name: string;
  email: string;
  phone: string;
  primaryGoal: string;
  preferredTime: string;
  experienceLevel: string;
  memberSince: string;
}

export interface MembershipSelection {
  planId: "starter" | "pro" | "elite";
  planName: string;
  billing: "monthly" | "annual";
  monthlyDisplay: number;
  billingSummary: string;
  selectedAt: string;
}

export interface ClassBooking {
  id: string;
  scheduleId: string;
  className: string;
  day: DayOfWeek;
  startTime: string;
  endTime: string;
  duration: number;
  trainerId: string;
  trainerName: string;
  category: ClassCategory;
  studio: string;
  bookedAt: string;
}

export interface TrainerBooking {
  id: string;
  trainerId: string;
  trainerName: string;
  trainerSlug: string;
  sessionTitle: string;
  date: string;
  time: string;
  durationMinutes: number;
  focusNote: string;
  createdAt: string;
}

export type ActivityLevelKey = "sedentary" | "light" | "moderate" | "very" | "athlete";
export type GoalKey = "lose" | "maintain" | "muscle" | "recomp";

export interface CalculatorInputs {
  sex: "male" | "female";
  age: number;
  heightCm: number;
  weightKg: number;
  activityLevel: ActivityLevelKey;
  goal: GoalKey;
}

export interface CalculatorResult extends CalculatorInputs {
  bmi: number;
  bmiCategory: string;
  bmr: number;
  tdee: number;
  targetCalories: number;
  activityLabel: string;
  goalLabel: string;
  proteinRange: string;
  guidance: string[];
  recommendedProgramId: string;
  calculatedAt: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  submittedAt: string;
}

export interface DemoMemberState {
  profile: DemoProfile;
  membership: MembershipSelection | null;
  joinedPrograms: string[];
  favoritePrograms: string[];
  classBookings: ClassBooking[];
  trainerBookings: TrainerBooking[];
  calculatorResult: CalculatorResult | null;
  weeklyActivity: boolean[];
  weeklyGoal: number;
  newsletterEmails: string[];
  contactInquiries: ContactInquiry[];
}

export type ToastType = "success" | "error" | "info";

export interface ToastItem {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
}
