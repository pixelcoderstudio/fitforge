import type { Trainer } from "../types";

// All trainer profiles are fictional sample personas created for demonstration purposes.
export const trainers: Trainer[] = [
  {
    id: "maya-reyes",
    slug: "maya-reyes",
    name: "Maya Reyes",
    title: "Head of Strength & Powerlifting",
    specialization: "Strength",
    experienceYears: 10,
    shortBio:
      "Former competitive powerlifter specializing in barbell mechanics, maximal strength, and building rock-solid foundations from the ground up.",
    biography: [
      "Maya spent a decade competing in raw powerlifting before dedicating her career to coaching. She has helped hundreds of lifters add kilos to their squat, bench, and deadlift without sacrificing joint health or longevity.",
      "At FitForge, Maya leads our Strength department and oversees barbell standards across group classes. She believes that strength is a skill—one built through patience, precision, and repeatable habits rather than ego lifting.",
      "Whether you are touching a barbell for the first time or preparing for a regional meet, Maya breaks complex movements into simple, coachable cues that click immediately.",
    ],
    philosophy:
      "Master positions before chasing load. When your technique is honest and your consistency is boring, strength becomes inevitable.",
    imageId: 6390235,
    imageAlt: "Portrait of Maya Reyes, strength and powerlifting coach in the gym",
    specializations: [
      "Powerlifting (Squat, Bench, Deadlift)",
      "Olympic Lifting Fundamentals",
      "Strength Block Programming",
      "Barbell Technique Correction",
    ],
    qualifications: [
      "CSCS — Certified Strength & Conditioning Specialist (NSCA)",
      "USAPL Club Coach Level 2 (Demo Credential)",
      "Precision Nutrition Level 1 (Demo Credential)",
      "FRC Mobility Specialist — MS (Demo Credential)",
      "CPR & AED Certified",
    ],
    approach: [
      {
        title: "Assessment First",
        detail: "Movement screens and baseline strength tests establish safe starting loads and clear priorities.",
      },
      {
        title: "Technique Before Intensity",
        detail: "Every lift is built from repeatable positions using video feedback and simple cues.",
      },
      {
        title: "Structured Progression",
        detail: "8–12 week blocks with planned volume waves, deloads, and measurable testing days.",
      },
    ],
    availableDays: ["Monday", "Tuesday", "Thursday", "Saturday"],
    availableTimes: ["08:00", "10:00", "14:00", "17:30", "19:00"],
    sessions: [
      {
        title: "1-on-1 Barbell Technique Session",
        durationMinutes: 60,
        description: "Deep-dive coaching on squat, hinge, or press mechanics with personalized cues and video review.",
        priceNote: "Sample rate: $85 demo",
      },
      {
        title: "Strength Assessment & Program Design",
        durationMinutes: 75,
        description: "Baseline strength testing, movement screen, and a custom 8-week training block outline.",
        priceNote: "Sample rate: $110 demo",
      },
      {
        title: "Small-Group Barbell Club (2–3 People)",
        durationMinutes: 60,
        description: "Bring a training partner for coached barbell work and shared progressions.",
        priceNote: "Sample rate: $60 per person demo",
      },
    ],
    featured: true,
  },
  {
    id: "valentina-rojas",
    slug: "valentina-rojas",
    name: "Valentina Rojas",
    title: "Hypertrophy & Physique Coach",
    specialization: "Muscle Building",
    experienceYears: 8,
    shortBio:
      "Bodybuilding specialist passionate about intelligent volume, muscle-mind connection, and sustainable physique transformation.",
    biography: [
      "Valentina brings eight years of bodybuilding coaching and stage-prep experience to FitForge, blending exercise science with real-world practicality.",
      "Her coaching focuses on execution quality: understanding how each rep feels, selecting the right exercises for your anatomy, and progressing volume intelligently instead of simply training exhausted.",
      "She leads our Muscle Building programs and runs popular technique workshops on tempo training, rest-pause methods, and effective recovery between sessions.",
    ],
    philosophy:
      "Train the muscle, not just the movement. Every repetition is a conversation between effort and intent.",
    imageId: 35206879,
    imageAlt: "Portrait of Valentina Rojas, hypertrophy and muscle building coach",
    specializations: [
      "Hypertrophy & Muscle Growth",
      "Bodybuilding Contest Prep (Demo)",
      "Training Tempo & Execution",
      "Upper/Lower & Push-Pull-Legs Splits",
    ],
    qualifications: [
      "NASM Certified Personal Trainer (CPT)",
      "NASM Corrective Exercise Specialist (CES)",
      "Precision Nutrition Level 1 (Demo Credential)",
      "Bodybuilding Coaching Certification — Sample Credential",
      "CPR & First Aid Certified",
    ],
    approach: [
      {
        title: "Individualized Exercise Selection",
        detail: "We match movements to your structure, mobility, and equipment access.",
      },
      {
        title: "Progressive Volume",
        detail: "Track sets, reps, and proximity to failure so progress is measured rather than guessed.",
      },
      {
        title: "Recovery & Fuel Balance",
        detail: "Build sustainable nutrition habits around your training without restrictive crash diets.",
      },
    ],
    availableDays: ["Monday", "Wednesday", "Friday", "Saturday"],
    availableTimes: ["09:00", "11:30", "15:00", "17:00", "18:30"],
    sessions: [
      {
        title: "Hypertrophy Technique & Form Check",
        durationMinutes: 60,
        description: "Refine lifting tempo, range of motion, and exercise setup for maximum muscle stimulus.",
        priceNote: "Sample rate: $80 demo",
      },
      {
        title: "Physique Assessment & 12-Week Blueprint",
        durationMinutes: 75,
        description: "Body composition goal review, training split design, and sustainable habit targets.",
        priceNote: "Sample rate: $105 demo",
      },
      {
        title: "Upper Body Push-Pull Coaching Block",
        durationMinutes: 60,
        description: "Hands-on coaching through an effective upper-body session with accessory work.",
        priceNote: "Sample rate: $75 demo",
      },
    ],
    featured: true,
  },
  {
    id: "marcus-cole",
    slug: "marcus-cole",
    name: "Marcus Cole",
    title: "Weight Management & Beginner Coach",
    specialization: "Weight Management",
    experienceYears: 12,
    shortBio:
      "Lifestyle transformation coach helping busy beginners and returning gym-goers build lasting habits, confidence, and energy.",
    biography: [
      "With twelve years of personal training experience, Marcus specializes in helping people who feel intimidated by gyms or overwhelmed by conflicting diet advice.",
      "He has guided hundreds of clients through sustainable fat loss journeys by focusing on small, high-leverage behaviors: consistent movement, simple meal structure, sleep routines, and strength training that fits real schedules.",
      "Marcus leads our Beginner Fitness and Weight Management programs, making sure every new member feels welcomed, coached, and capable from day one.",
    ],
    philosophy:
      "You don't need perfection to change your life. You need a plan simple enough to repeat on your busiest Tuesday.",
    imageId: 41830432,
    imageAlt: "Portrait of Marcus Cole, weight management and beginner fitness coach",
    specializations: [
      "Sustainable Fat Loss",
      "Beginner Gym Onboarding",
      "Habit & Lifestyle Coaching",
      "Low-Impact Conditioning",
    ],
    qualifications: [
      "ACE Certified Personal Trainer",
      "NASM Weight Loss Specialist (WLS)",
      "Behavior Change Coaching Certification (Sample Credential)",
      "Pre/Post-Natal Safe Exercise Awareness (Demo)",
      "CPR & AED Certified",
    ],
    approach: [
      {
        title: "Meet You Where You Are",
        detail: "Start with manageable sessions and zero judgment, regardless of past gym experience.",
      },
      {
        title: "Small Wins, Stacked Weekly",
        detail: "Focus on 2–3 keystone habits at a time so changes actually stick.",
      },
      {
        title: "Strength for Everyday Life",
        detail: "Build functional muscle and work capacity that carries over into everything you do.",
      },
    ],
    availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    availableTimes: ["06:30", "08:30", "12:00", "16:00", "18:00"],
    sessions: [
      {
        title: "Beginner Confidence Orientation",
        durationMinutes: 60,
        description: "Tour the floor, learn essential machine and free-weight setups, and leave with your first 4-week plan.",
        priceNote: "Included in PRO & ELITE demo / $45 sample",
      },
      {
        title: "1-on-1 Fat Loss Training Session",
        durationMinutes: 60,
        description: "Full-body strength circuit paired with simple conditioning tailored to your current fitness level.",
        priceNote: "Sample rate: $70 demo",
      },
      {
        title: "Nutrition Habits & Goal Strategy Session",
        durationMinutes: 45,
        description: "Non-prescriptive habit coaching around meals, hydration, sleep, and busy schedules.",
        priceNote: "Sample rate: $55 demo",
      },
    ],
    featured: true,
  },
  {
    id: "sofia-lindqvist",
    slug: "sofia-lindqvist",
    name: "Sofia Lindqvist",
    title: "Boxing & Striking Coach",
    specialization: "Boxing",
    experienceYears: 9,
    shortBio:
      "Amateur boxing champion turning footwork, punch mechanics, and ring conditioning into the most electric hour of your week.",
    biography: [
      "Sofia grew up in Gothenburg's amateur boxing clubs and won multiple national youth titles before moving into coaching full-time nine years ago.",
      "Her classes are technical, high-energy, and welcoming to complete newcomers—nobody spars in her sessions without optional advanced progression, and everyone learns real boxing fundamentals.",
      "Expect crisp pad combinations, footwork drills on the bags, and conditioning rounds that build an engine you never knew you had.",
    ],
    philosophy:
      "Stay calm, breathe on the punch, and move your feet. Power is built on rhythm, not tension.",
    imageId: 7675415,
    imageAlt: "Portrait of Sofia Lindqvist, boxing and conditioning coach",
    specializations: [
      "Boxing Fundamentals & Footwork",
      "Pad Work & Combination Drills",
      "Heavy Bag Conditioning",
      "Core Strength for Strikers",
    ],
    qualifications: [
      "USA Boxing Coach Certification (Sample Credential)",
      "NSCA Certified Strength & Conditioning Specialist",
      "Former National Youth Boxing Medalist (Sample Bio)",
      "Specialist in Combat Conditioning (Demo Credential)",
      "CPR & First Aid Certified",
    ],
    approach: [
      {
        title: "Footwork & Guard First",
        detail: "Balance and defense come before power punches—always.",
      },
      {
        title: "High-Energy Rounds",
        detail: "Structured timed rounds keep intensity high while protecting technique.",
      },
      {
        title: "Conditioning With Purpose",
        detail: "Conditioning drills mirror the energy demands of boxing without junk volume.",
      },
    ],
    availableDays: ["Tuesday", "Wednesday", "Thursday", "Saturday"],
    availableTimes: ["07:00", "10:30", "17:00", "18:30", "19:45"],
    sessions: [
      {
        title: "1-on-1 Boxing Technique & Pads",
        durationMinutes: 60,
        description: "Glove-up session on pads and mitts focusing on jab, cross, hooks, combinations, and footwork.",
        priceNote: "Sample rate: $85 demo",
      },
      {
        title: "Intro to Boxing Private Lesson",
        durationMinutes: 45,
        description: "Never boxed before? Wraps, stance, guard, and your first combinations in a relaxed setting.",
        priceNote: "Sample rate: $65 demo",
      },
      {
        title: "Fight Camp Conditioning Session",
        durationMinutes: 60,
        description: "High-intensity bag intervals, core endurance, and footwork conditioning.",
        priceNote: "Sample rate: $75 demo",
      },
    ],
    featured: true,
  },
  {
    id: "daniel-vargas",
    slug: "daniel-vargas",
    name: "Daniel Vargas",
    title: "Functional Fitness & HIIT Lead",
    specialization: "Functional",
    experienceYears: 9,
    shortBio:
      "Engine-builder obsessed with sleds, kettlebells, and smart interval design that boosts performance without burning you out.",
    biography: [
      "Daniel is a former collegiate track athlete and competitive functional fitness competitor who coaches with infectious energy and sharp programming logic.",
      "He designs our Functional Circuit and HIIT class formats around scalable movements—so a first-timer and a veteran athlete can train side by side and both get the right dose.",
      "Daniel also leads our Athletic Performance program for adult amateur athletes looking to sprint faster, jump higher, and recover quicker.",
    ],
    philosophy:
      "Intensity is a tool, not a personality trait. Earn the right to go fast by first moving well under control.",
    imageId: 32695885,
    imageAlt: "Portrait of Daniel Vargas, functional fitness and HIIT coach",
    specializations: [
      "HIIT & Metabolic Conditioning",
      "Kettlebell & Loaded Carry Training",
      "Sled Push & Functional Strength",
      "Speed & Plyometric Foundations",
    ],
    qualifications: [
      "CSCS — Certified Strength & Conditioning Specialist",
      "Kettlebell Instructor Level 2 (Sample Credential)",
      "EXOS Performance Specialist (Demo Credential)",
      "Track & Field Sprint Mechanics Training (Sample)",
      "CPR & AED Certified",
    ],
    approach: [
      {
        title: "Movement Quality Standards",
        detail: "Every drill has clear quality benchmarks before intensity ramps up.",
      },
      {
        title: "Work-to-Rest Intelligence",
        detail: "Intervals are matched to goals—power output, aerobic base, or mental grit.",
      },
      {
        title: "Scalable For Every Body",
        detail: "Regressions and progressions built into every block so nobody is left behind.",
      },
    ],
    availableDays: ["Monday", "Wednesday", "Thursday", "Friday", "Sunday"],
    availableTimes: ["06:00", "08:00", "13:00", "17:30", "19:00"],
    sessions: [
      {
        title: "Conditioning Engine Assessment",
        durationMinutes: 60,
        description: "Row, bike, and sled capacity testing to establish personalized interval zones.",
        priceNote: "Sample rate: $80 demo",
      },
      {
        title: "1-on-1 Functional Strength & Power",
        durationMinutes: 60,
        description: "Kettlebell skills, loaded carries, plyometrics, and athletic movement coaching.",
        priceNote: "Sample rate: $80 demo",
      },
      {
        title: "Kettlebell Foundations Workshop",
        durationMinutes: 75,
        description: "Master swings, goblet squats, Turkish get-up progressions, and clean technique.",
        priceNote: "Sample rate: $65 demo",
      },
    ],
    featured: false,
  },
  {
    id: "kwame-mensah",
    slug: "kwame-mensah",
    name: "Kwame Mensah",
    title: "Mobility & Recovery Specialist",
    specialization: "Mobility",
    experienceYears: 11,
    shortBio:
      "Corrective exercise and mobility expert helping lifters move pain-free, recover deeper, and unlock stronger positions.",
    biography: [
      "Kwame spent years working alongside physical therapists and sports chiropractors before focusing on strength-oriented mobility coaching.",
      "He specializes in hip, thoracic spine, and shoulder mobility for desk workers and dedicated lifters alike, blending active stretching, breathwork, and strength-through-range exercises.",
      "His Mobility Reset sessions are legendary for turning stiff, desk-bound shoulders and hips into smooth, resilient movement.",
    ],
    philosophy:
      "Mobility isn't just stretching—it's owning your range of motion under control, breath by breath.",
    imageId: 36510744,
    imageAlt: "Portrait of Kwame Mensah, mobility and recovery specialist",
    specializations: [
      "Hip & Thoracic Spine Mobility",
      "Shoulder Health & Overhead Range",
      "Breathwork & Downregulation",
      "Desk Posture Reset Routines",
    ],
    qualifications: [
      "NASM Corrective Exercise Specialist (CES)",
      "FRC Mobility Specialist — MS (Sample Credential)",
      "Breathwork & Recovery Coach Certification (Demo)",
      "TriggerPoint Foam Rolling Therapy (Sample)",
      "CPR & First Aid Certified",
    ],
    approach: [
      {
        title: "Identify Restrictions",
        detail: "Quick joint-by-joint checks show where range of motion is limited.",
      },
      {
        title: "Open, Then Stabilize",
        detail: "Pair mobility work with active control so new ranges actually stick.",
      },
      {
        title: "Daily Micro-Habits",
        detail: "Five-minute routines you can do at home or at your desk between workouts.",
      },
    ],
    availableDays: ["Monday", "Wednesday", "Friday", "Sunday"],
    availableTimes: ["09:30", "11:00", "14:30", "18:00"],
    sessions: [
      {
        title: "Movement & Mobility Screen",
        durationMinutes: 60,
        description: "Head-to-toe mobility assessment plus a personalized 10-minute daily routine.",
        priceNote: "Sample rate: $70 demo",
      },
      {
        title: "1-on-1 Deep Recovery & Mobility Session",
        durationMinutes: 60,
        description: "Guided mobility flow, soft-tissue work with bands/balls, and breath-led relaxation.",
        priceNote: "Sample rate: $75 demo",
      },
      {
        title: "Lifter's Overhead & Squat Reset",
        durationMinutes: 50,
        description: "Targeted mobility prep specifically designed to improve squat depth and overhead comfort.",
        priceNote: "Sample rate: $60 demo",
      },
    ],
    featured: false,
  },
];

export const TRAINER_SPECIALIZATIONS = [
  "All",
  "Strength",
  "Muscle Building",
  "Weight Management",
  "Boxing",
  "Functional",
  "Mobility",
];

export function getTrainerById(id: string): Trainer | undefined {
  return trainers.find((t) => t.id === id);
}

export function getTrainerBySlug(slug: string): Trainer | undefined {
  return trainers.find((t) => t.slug === slug);
}
