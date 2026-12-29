import type { Testimonial } from "../types";

// Sample testimonials are illustrative fictional quotes for template demonstration only.
export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Jordan Whitaker",
    role: "Member for 14 months (sample persona)",
    program: "Strength Training",
    quote:
      "I walked in barely able to squat the bar. Maya's coaches broke everything down step by step—now I deadlift double my bodyweight and actually look forward to Mondays.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Priya Nair",
    role: "Product Designer (sample persona)",
    program: "Mobility & Recovery",
    quote:
      "After ten years at a desk, my shoulders and hips felt locked up. Kwame's mobility sessions changed how I move every single day. The Recovery Loft is my sanctuary.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Diego Martinez",
    role: "Weekend Footballer (sample persona)",
    program: "Boxing & Conditioning",
    quote:
      "Sofia's Boxing Fit classes are the highlight of my week. Technique-first coaching, incredible playlist, and conditioning that carried over straight onto the pitch.",
    rating: 5,
  },
  {
    id: "t4",
    name: "Hannah Kim",
    role: "First-time gym-goer (sample persona)",
    program: "Beginner Fitness",
    quote:
      "I used to be intimidated by gyms. Marcus made the machines make sense in week one and never once made me feel behind. Six months later I'm down 9 kg and stronger than ever.",
    rating: 5,
  },
  {
    id: "t5",
    name: "Tom O'Connor",
    role: "Busy Parent & Architect (sample persona)",
    program: "HIIT Training",
    quote:
      "35 minutes before work three times a week. That's all it took. Daniel's HIIT classes are brutally efficient but scaled smartly—I never feel pushed past safe.",
    rating: 5,
  },
  {
    id: "t6",
    name: "Amara Johnson",
    role: "Physiotherapy Student (sample persona)",
    program: "Muscle Building",
    quote:
      "The equipment quality is phenomenal and you never feel like just a number. Valentina's hypertrophy split helped me put on 4 kg of lean mass over six months.",
    rating: 5,
  },
];

export interface FacilityItem {
  id: string;
  name: string;
  tag: string;
  description: string;
  imageIds: number[];
  highlights: string[];
  sizeLabel: string;
}

export const facilities: FacilityItem[] = [
  {
    id: "strength-floor",
    name: "The Iron Floor",
    tag: "Strength & Free Weights",
    description:
      "18,000 sq ft of dedicated lifting space featuring competition-grade platforms, calibrated plates, and a 2–50 kg dumbbell arsenal. Built for serious strength without waiting in line.",
    imageIds: [29392549, 13863730, 1552103],
    highlights: ["16 power racks & half racks", "8 competition deadlift platforms", "2–50 kg rubber hex dumbbells", "Calibrated competition plates"],
    sizeLabel: "18,000 SQ FT",
  },
  {
    id: "engine-cardio",
    name: "Skyline Cardio Deck",
    tag: "Cardio & Endurance",
    description:
      "Floor-to-ceiling natural light overlooking the skyline with curved sprint treadmills, air bikes, rowing ergs, and stair climbers—plus a dedicated tempo interval track.",
    imageIds: [4944954, 40371849, 30704307],
    highlights: ["40+ commercial cardio machines", "Curved non-motorized sprint treadmills", "Concept2 rowing & SkiErg station", "Personal screen & HR zone tracking"],
    sizeLabel: "8,500 SQ FT",
  },
  {
    id: "boxing-studio",
    name: "The Ring — Boxing Studio",
    tag: "Boxing & Striking",
    description:
      "Our underground-inspired boxing room houses 28 heavy bags, professional pad stations, a non-contact training ring, and pro sound lighting for classes that feel electric.",
    imageIds: [5750823, 9944846, 9669473],
    highlights: ["28 commercial heavy bags", "Non-contact technical training ring", "Speed bags & double-end bags", "Dedicated hand-wrap & glove station"],
    sizeLabel: "6,200 SQ FT",
  },
  {
    id: "functional-turf",
    name: "Functional Turf Zone",
    tag: "Functional & HIIT",
    description:
      "A 40-meter indoor sprint track surrounded by battle ropes, sled lanes, kettlebells, medicine balls, and plyo boxes—engineered for fast-moving small group circuits.",
    imageIds: [9958668, 6739958, 4761339],
    highlights: ["40-meter indoor sprint turf", "Dedicated sled push & pull lanes", "Kettlebell wall (8–48 kg)", "Battle rope & suspension bays"],
    sizeLabel: "10,000 SQ FT",
  },
  {
    id: "recovery-loft",
    name: "Recovery & Mobility Loft",
    tag: "Recovery & Wellness",
    description:
      "An acoustically quiet sanctuary on Floor 2 with infrared sauna, cold plunge pools (Elite demo), assisted stretching bays, and mat space for mobility sessions.",
    imageIds: [7992044, 4057069, 8413737],
    highlights: ["Infrared & traditional saunas (demo)", "Guided mobility & foam rolling zone", "Quiet breathwork lounge", "Premium locker suites & rain showers"],
    sizeLabel: "5,400 SQ FT",
  },
];

export const brandStats = [
  { value: 2400, suffix: "+", label: "Active Members", detail: "Across all training programs (sample figure)" },
  { value: 28, suffix: "", label: "Expert Coaches", detail: "Certified & dedicated full-time coaches" },
  { value: 10, suffix: "", label: "Signature Programs", detail: "Structured multi-week training tracks" },
  { value: 65, suffix: "+", label: "Weekly Classes", detail: "Group training sessions every week" },
];

export const gymStats = [
  { value: 48000, suffix: "+", label: "Sq Ft Training Space", detail: "Purpose-built athletic floors" },
  { value: 2400, suffix: "+", label: "Active Members", detail: "A diverse, welcoming community" },
  { value: 28, suffix: "", label: "Expert Coaches", detail: "Specialists in strength, boxing & mobility" },
  { value: 95, suffix: "%", label: "Class Capacity Consistency", detail: "Small-group ratios kept intentionally tight" },
];

export const whyChooseFitForge = [
  {
    id: "coaching",
    number: "01",
    title: "Coaching, Not Just Access",
    subtitle: "Certified specialists who know your name and your goals",
    description:
      "Anyone can hand you a keycard. We pair you with coaches who understand biomechanics, program design, and how to motivate real people with real schedules. Every class is capped to keep coaching personal.",
    imageId: 7688862,
    imageAlt: "Coach observing an athlete during a box jump session",
    stat: "1:14",
    statLabel: "Max coach-to-member class ratio (sample)",
  },
  {
    id: "equipment",
    number: "02",
    title: "Equipment That Never Compromises",
    subtitle: "Commercial-grade machines, calibrated plates, 48,000 sq ft",
    description:
      "Train on competition-grade barbells, calibrated bumper plates, plate-loaded machines from leading strength brands, and cardio equipment you won't find in budget chains.",
    imageId: 29392546,
    imageAlt: "Dark modern gym interior filled with premium training machines",
    stat: "48K",
    statLabel: "Sq ft of purpose-built space (sample)",
  },
  {
    id: "structure",
    number: "03",
    title: "Structure That Delivers Results",
    subtitle: "Programs built in blocks, measured in milestones",
    description:
      "Winging your workouts leads to plateauing. Every FitForge program follows progressive blocks with clear benchmarks so you always know what you're doing and why it works.",
    imageId: 1552103,
    imageAlt: "Athlete preparing to lift a heavy barbell off the gym floor",
    stat: "12",
    statLabel: "Week signature progress blocks",
  },
  {
    id: "culture",
    number: "04",
    title: "A Culture Without Ego",
    subtitle: "First-day beginners train beside lifelong lifters",
    description:
      "Chalk in the air, music on the speakers, and respect on the floor. Whether it's your first week or your tenth year, you belong here—and our team makes sure of it.",
    imageId: 7688863,
    imageAlt: "Members training together in a functional fitness session",
    stat: "4.9★",
    statLabel: "Community vibe rating (sample)",
  },
];

export const openingHours = [
  { day: "Monday – Friday", hours: "05:30 AM – 11:00 PM", note: "Full staffed coaching floor from 06:00 AM" },
  { day: "Saturday", hours: "07:00 AM – 9:00 PM", note: "Weekend classes from 9:00 AM" },
  { day: "Sunday", hours: "8:00 AM – 8:00 PM", note: "Open gym & recovery loft access" },
];

export const contactInfo = {
  addressLine1: "480 Forge District Boulevard, Suite 12",
  addressLine2: "Austin, TX 78701",
  addressLabel: "Fictional Demonstration Address",
  phone: "+1 (555) 014-0198",
  phoneHref: "tel:+15550140198",
  email: "hello@fitforge-demo.com",
  emailHref: "mailto:hello@fitforge-demo.com",
  coordinatesLabel: "30.2672° N, 97.7431° W (Demo)",
  socials: [
    { label: "Instagram", handle: "@fitforge.demo", href: "https://www.instagram.com/" },
    { label: "YouTube", handle: "@FitForgeDemoTV", href: "https://www.youtube.com/" },
    { label: "Facebook", handle: "FitForge Demo Club", href: "https://www.facebook.com/" },
    { label: "X / Twitter", handle: "@fitforge_demo", href: "https://x.com/" },
  ],
};

export const generalFaqs = [
  {
    question: "Is FitForge an actual gym I can visit?",
    answer:
      "FitForge in this project is a premium website template built by PixelCoderStudio for gym owners and fitness brands to customize. The address, phone number, hours, prices, trainers, and reviews are sample demonstration content.",
  },
  {
    question: "Do I need previous gym experience to join a program?",
    answer:
      "Not at all. Programs are tagged by difficulty—Beginner, Intermediate, or Advanced—and Beginner Fitness and Mobility & Recovery require zero prior gym experience. Coaches scale every movement to your ability.",
  },
  {
    question: "How do demo class and trainer bookings work?",
    answer:
      "Click 'Book Class' on any schedule entry or 'Book a Session' on a trainer profile to open the booking modal. Confirming saves your booking in your browser's LocalStorage. It appears on your Member Dashboard immediately, and you can cancel it anytime.",
  },
  {
    question: "Where is my demo data stored? Can I reset it?",
    answer:
      "Everything is stored locally in your own browser under one LocalStorage key ('fitforge_demo_state_v1'). Nothing is sent to any server. Visit the Member Dashboard to edit your profile, load sample data, or reset everything back to default.",
  },
  {
    question: "Can I bring a guest to train with me?",
    answer:
      "In our sample membership structure, PRO includes 1 demo guest pass per month and ELITE includes 2 demo guest passes per month. Use the contact form (topic: Membership) to simulate asking the team about guest policies.",
  },
  {
    question: "What should I bring for my first training session?",
    answer:
      "Comfortable athletic clothing, clean indoor training shoes, a water bottle, and a towel. For Boxing Fit sessions, bring hand wraps and gloves if you have them—otherwise ask the demo desk about loaner gear.",
  },
];

export const timelineMilestones = [
  {
    year: "2014",
    title: "Forged in a Warehouse",
    description:
      "FitForge began as a 4,000 sq ft warehouse gym with eight barbells, chalk dust, and a simple belief: ordinary people deserve extraordinary coaching.",
    imageId: 9958668,
  },
  {
    year: "2017",
    title: "Group Strength Evolves",
    description:
      "Our structured block-based Strength and Conditioning programs launched, replacing random workouts with measurable 12-week progress.",
    imageId: 1552103,
  },
  {
    year: "2020",
    title: "The Recovery Revolution",
    description:
      "We opened our dedicated Mobility & Recovery Loft, proving that how you recover matters just as much as how hard you train.",
    imageId: 7992044,
  },
  {
    year: "2024",
    title: "The 48,000 Sq Ft Flagship",
    description:
      "FitForge opened its flagship multi-floor athletic club featuring dedicated barbell halls, turf zones, a boxing studio, and skyline cardio.",
    imageId: 29392546,
  },
  {
    year: "2026",
    title: "2,400+ Strong Community",
    description:
      "Today, FitForge stands as a complete athletic club concept combining strength, conditioning, recovery, and community under one roof.",
    imageId: 7688863,
  },
];
