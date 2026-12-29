import type { ComparisonRow, MembershipPlan } from "../types";

// All prices below are editable sample prices for demonstration only.
export const membershipPlans: MembershipPlan[] = [
  {
    id: "starter",
    name: "STARTER",
    tagline: "Everything you need to start building a consistent gym habit.",
    monthlyPrice: 39,
    annualMonthlyEquivalent: 29,
    annualTotal: 348,
    badge: "Best for beginners",
    bestFor: "New gym members and independent self-starters",
    features: [
      "Gym access during all club opening hours",
      "Basic equipment access (cardio & selectorized machines)",
      "General training area access",
      "Limited class access — 4 group classes/month (demo)",
      "Starter induction orientation demo",
      "Demo mobile training log access",
    ],
  },
  {
    id: "pro",
    name: "PRO",
    tagline: "Unlimited group training and the tools to track real progress.",
    monthlyPrice: 79,
    annualMonthlyEquivalent: 59,
    annualTotal: 708,
    highlight: true,
    badge: "Most popular",
    bestFor: "Regular gym-goers who love classes and structure",
    features: [
      "Full gym access (all zones & training floors)",
      "Unlimited group classes (demo)",
      "Quarterly fitness assessment demo",
      "Dedicated locker access",
      "Training progress tracking demo",
      "Access to Core & Mobility recovery studio",
    ],
  },
  {
    id: "elite",
    name: "ELITE",
    tagline: "Maximum coaching access, priority booking, and premium recovery.",
    monthlyPrice: 129,
    annualMonthlyEquivalent: 99,
    annualTotal: 1188,
    badge: "Full experience",
    bestFor: "Committed athletes wanting hands-on coaching & recovery",
    features: [
      "Full gym access (all zones & training floors)",
      "Priority class booking (demo)",
      "Monthly personal training consultation demo",
      "Premium facilities — sauna, ice plunge & recovery lounge (demo)",
      "Advanced progress tracking demo",
      "2 guest passes per month (demo)",
    ],
  },
];

export const comparisonRows: ComparisonRow[] = [
  { feature: "Club opening-hours gym access", starter: true, pro: true, elite: true },
  { feature: "Access zones", starter: "General training area & basic equipment", pro: "All training floors & free-weight zones", elite: "All zones + priority turf lane access" },
  { feature: "Basic cardio & resistance machines", starter: true, pro: true, elite: true },
  { feature: "Olympic lifting platforms & dumbbell arsenal", starter: "Off-peak access only", pro: true, elite: true },
  { feature: "Group fitness classes (demo)", starter: "4 classes / month", pro: "Unlimited classes", elite: "Unlimited + priority waitlist" },
  { feature: "Priority class booking window", starter: "3 days ahead", pro: "7 days ahead", elite: "14 days ahead" },
  { feature: "Dedicated locker access", starter: false, pro: true, elite: true },
  { feature: "Fitness assessment demo", starter: "Onboarding only", pro: "Quarterly assessment", elite: "Monthly InBody-style assessment (demo)" },
  { feature: "Training progress tracking demo", starter: "Basic workout log", pro: "Full progress tracking demo", elite: "Advanced metrics & body comp trends (demo)" },
  { feature: "Personal training consultation", starter: false, pro: false, elite: "1 per month (demo)" },
  { feature: "Premium recovery suite (sauna, ice plunge — demo)", starter: false, pro: false, elite: true },
  { feature: "Monthly guest passes (demo)", starter: false, pro: "1 guest pass", elite: "2 guest passes" },
];

export const membershipFaqs = [
  {
    question: "Is this a real gym membership purchase?",
    answer:
      "No. FitForge is a front-end website template demonstration. Selecting a membership saves a demo selection in your browser's LocalStorage and displays it on your Member Dashboard. No payment is collected, no card details are requested, and no real contract is created.",
  },
  {
    question: "What is the difference between monthly and annual demo pricing?",
    answer:
      "Monthly billing displays the sample month-to-month rate (e.g., $39, $79, or $129 per month). Annual billing displays a discounted equivalent monthly rate billed as a single yearly amount in a real club. All numbers are editable sample prices, not market quotes.",
  },
  {
    question: "Can I switch or remove my selected demo plan later?",
    answer:
      "Yes. You can select a different plan at any time from this page—your dashboard updates immediately. You can also remove your selected demo plan from the Member Dashboard or reset all demo data with one click.",
  },
  {
    question: "Do Starter members have access to group classes?",
    answer:
      "In this sample plan structure, STARTER includes limited group class access (4 classes per month), while PRO and ELITE include unlimited group classes and ELITE adds priority booking. These are editable demonstration rules.",
  },
  {
    question: "What do 'fitness assessment demo' and 'progress tracking demo' mean?",
    answer:
      "These are sample features a gym would offer under that membership tier. On this website, you can try a real interactive Fitness Goal Calculator and track demo activity on your Member Dashboard—both run entirely in your browser.",
  },
  {
    question: "Are personal training sessions included in the monthly price?",
    answer:
      "ELITE includes a sample monthly personal training consultation in its plan description, while individual coaching packages on trainer profiles show editable sample session rates. No charges ever occur in this frontend demo.",
  },
];
