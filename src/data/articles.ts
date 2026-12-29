import type { Article, ArticleCategory } from "../types";

export const ARTICLE_CATEGORIES: ("All" | ArticleCategory)[] = [
  "All",
  "Strength",
  "Beginners",
  "Recovery",
  "Mobility",
  "Consistency",
  "Technique",
  "Motivation",
  "Habits",
];

export const articles: Article[] = [
  {
    id: "art-progressive-overload",
    slug: "art-of-progressive-overload",
    title: "The Art of Progressive Overload: Beyond Just Adding More Weight",
    category: "Strength",
    excerpt:
      "Progressive overload isn't only about piling plates onto the bar. Discover five evidence-backed ways to keep getting stronger—without burning out.",
    readTime: "7 min read",
    publishedAt: "2026-02-12",
    authorName: "Maya Reyes",
    authorRole: "Head of Strength & Powerlifting",
    authorTrainerSlug: "maya-reyes",
    imageId: 1552101,
    imageAlt: "Lifter gripping a loaded barbell during a strength training session",
    featured: true,
    keyTakeaways: [
      "Progressive overload means gradually increasing training stress over time—not maxing out every week.",
      "Adding reps, improving range of motion, and refining tempo all count as real progress.",
      "Deload weeks are where your body consolidates adaptation, not a sign of laziness.",
    ],
    content: [
      {
        type: "paragraph",
        text: "Every beginner experiences what coaches lovingly call 'newbie gains'—that exhilarating first three months when strength seems to jump every single week. Then, inevitably, the bar stops moving as fast. This is the moment where most people either quit out of frustration or make the classic mistake: slapping more weight on the bar and hoping grit alone will carry it.",
      },
      {
        type: "paragraph",
        text: "Progressive overload is the gradual increase of stress placed upon the musculoskeletal system during exercise. It is the fundamental driver of strength and muscle adaptation. But overload is multidimensional. Weight on the bar is only one dial among many—and treating it as the only dial is how lifters end up with cranky shoulders and stalled programs.",
      },
      { type: "heading", text: "Five Levers of Progress You Can Pull Today" },
      {
        type: "list",
        items: [
          "Load (Weight): The most obvious lever. Adding 2.5 kg to a lift is effective, provided your technique stays crisp.",
          "Repetitions: Moving from 3 sets of 6 to 3 sets of 8 at the same weight is genuine progress—often easier on joints than jumping straight in load.",
          "Total Sets (Volume): Adding a fourth set to an exercise increases weekly work capacity, best done gradually over several weeks.",
          "Range of Motion: A full-depth squat with 80 kg is harder—and more productive—than a quarter-squat with 110 kg.",
          "Control & Tempo: Lowering the bar with a controlled 3-second eccentric builds tension without requiring heavier loads.",
        ],
      },
      {
        type: "quote",
        text: "If you want to get strong for ten years instead of ten weeks, stop treating every set like a maximum attempt.",
        cite: "Maya Reyes — Head of Strength",
      },
      { type: "heading", text: "Why Your Deload Week Matters More Than Your Max-Out" },
      {
        type: "paragraph",
        text: "Training doesn't make you stronger on the gym floor—it makes you stronger in the hours and days after you leave, when your body repairs tissue and adapts to the stimulus you provided. When fatigue accumulates faster than recovery, performance dips. Scheduled lighter weeks (deloads) where you reduce sets or intensity by roughly 30–40% allow that fatigue to dissipate so you can come back stronger.",
      },
      {
        type: "paragraph",
        text: "At FitForge, our Strength Training program uses RPE (Rate of Perceived Exertion) alongside percentages. That means on a day you're feeling great, the plan allows a little extra; on a day where sleep or work stress got in the way, you adjust intelligently without feeling like you failed. Progress measured in months beats progress gambled in a single workout.",
      },
    ],
  },
  {
    id: "art-first-30-days",
    slug: "first-30-days-in-the-gym",
    title: "Your First 30 Days in the Gym: A Zero-Intimidation Roadmap",
    category: "Beginners",
    excerpt:
      "New to training? Forget complicated bodybuilding splits. Here's how to spend your first month building confidence, technique, and an unbreakable habit.",
    readTime: "6 min read",
    publishedAt: "2026-01-28",
    authorName: "Marcus Cole",
    authorRole: "Weight Management & Beginner Coach",
    authorTrainerSlug: "marcus-cole",
    imageId: 23158705,
    imageAlt: "Man practicing a dumbbell exercise in the gym",
    keyTakeaways: [
      "Train 3 non-consecutive full-body days per week—recovery matters more than frequency at first.",
      "Choose machines and dumbbells that let you move through a comfortable range of motion.",
      "Leave each workout feeling like you could have done slightly more; that curiosity brings you back.",
    ],
    content: [
      {
        type: "paragraph",
        text: "The hardest part of getting fit isn't the workout. It's opening the gym door for the first time, walking past racks of equipment you don't know how to adjust, and convincing yourself everyone is watching. Here's a secret from a coach of twelve years: nobody is watching, and most people remember exactly how you feel.",
      },
      { type: "heading", text: "Week 1–2: Learn the Map, Keep It Simple" },
      {
        type: "paragraph",
        text: "Your only job for the first two weeks is showing up three times and learning how the equipment fits your body. Forget five-day bodybuilding splits you saw on social media. Three full-body sessions on non-consecutive days (say, Monday, Wednesday, Friday) give every muscle and joint 48 hours to recover.",
      },
      {
        type: "list",
        items: [
          "A leg press or goblet squat (2 sets of 10–12 reps, light enough to feel in complete control)",
          "A chest press machine or incline push-up (2 sets of 10 reps)",
          "A seated cable row machine (2 sets of 10–12 reps, focus on squeezing shoulder blades back)",
          "A glute bridge or hip hinge movement with light dumbbells (2 sets of 10 reps)",
          "A 5-minute easy walk on the treadmill before and after",
        ],
      },
      { type: "heading", text: "Week 3–4: Add a Little Challenge, Build Your Ritual" },
      {
        type: "paragraph",
        text: "Once the basic movements feel familiar, gradually increase to 3 sets per exercise or add a small amount of weight—around 2.5 kg on lower body lifts or the smallest available increment. Notice soreness (DOMS) after new workouts: mild soreness is normal, sharp joint pain is not. Always tell a floor coach if anything hurts.",
      },
      {
        type: "paragraph",
        text: "Finally, design your pre-gym ritual to reduce friction. Pack your gym bag the night before, book your workouts in advance just like appointments, and celebrate consistency rather than calories burned. Thirty days of showing up beats thirty days of perfect plans that never leave the notebook.",
      },
    ],
  },
  {
    id: "art-recovery-growth",
    slug: "recovery-is-where-growth-happens",
    title: "Recovery Is Where Growth Happens: Sleep, Rest Days & Readiness",
    category: "Recovery",
    excerpt:
      "You don't grow muscle in the gym—you grow it while recovering. Here's how to structure rest days, sleep, and active recovery for real gains.",
    readTime: "8 min read",
    publishedAt: "2026-01-16",
    authorName: "Kwame Mensah",
    authorRole: "Mobility & Recovery Specialist",
    authorTrainerSlug: "kwame-mensah",
    imageId: 35306851,
    imageAlt: "Athlete resting between sets in the gym",
    keyTakeaways: [
      "Muscle protein synthesis and tissue repair depend heavily on quality sleep—aim for 7–9 hours.",
      "Rest days don't mean sitting still all day; gentle movement boosts circulation and reduces stiffness.",
      "More training is only better when you can recover from it.",
    ],
    content: [
      {
        type: "paragraph",
        text: "Gym culture loves to glorify relentless effort. 'Rest is for the weak' makes a catchy t-shirt slogan, but physiologically it is nonsense. A hard workout is a stimulus—a controlled disruption of your body's internal balance. Strength, muscle growth, and endurance only materialize during the recovery phase that follows.",
      },
      { type: "heading", text: "Sleep: Your Most Anabolic Hormone Booster" },
      {
        type: "paragraph",
        text: "Deep non-REM sleep is when a significant portion of your body's growth hormone release occurs, supporting muscle repair and connective tissue recovery. Consistently sleeping five or six hours while training hard is like building a house with half the construction crew showing up.",
      },
      {
        type: "paragraph",
        text: "If you train in the evening, give yourself at least 60–90 minutes between finishing intense intervals and going to bed. Dim overhead lights, keep your room cool (around 18–19°C / 65–67°F if possible), and swap late-night scrolling for a few minutes of slow breathing.",
      },
      { type: "heading", text: "Passive Rest vs. Active Recovery" },
      {
        type: "list",
        items: [
          "Complete rest days (1–2 per week for most lifters): No structured training—let joints, tendons, and your nervous system recharge.",
          "Active recovery (20–40 minutes of easy movement): Brisk walking, gentle cycling, or swimming at a pace where you can easily chat. This increases blood flow without adding fatigue.",
          "Mobility & breathwork sessions: Active stretching and controlled joint movements maintain range of motion so your next training session feels fluid.",
        ],
      },
      {
        type: "quote",
        text: "The fittest people in any gym aren't the ones who never take a day off. They're the ones who recover well enough to train hard again tomorrow.",
        cite: "Kwame Mensah",
      },
      {
        type: "paragraph",
        text: "Watch for early warning signs of under-recovery: resting heart rate creeping up in the morning, irritability, persistent soreness lasting more than four days, or bar speeds suddenly feeling sluggish. When you spot two or more of these, pull back intensity for two or three days. Listening early prevents forced weeks off later.",
      },
    ],
  },
  {
    id: "art-mobility-for-lifters",
    slug: "mobility-for-lifters-practical-routine",
    title: "Move Better to Lift Better: A Practical Mobility Routine for Lifters",
    category: "Mobility",
    excerpt:
      "Tight hips ruining your squat? Stiff thoracic spine limiting your overhead press? These four drills take ten minutes and unlock stronger positions.",
    readTime: "5 min read",
    publishedAt: "2026-01-04",
    authorName: "Kwame Mensah",
    authorRole: "Mobility & Recovery Specialist",
    authorTrainerSlug: "kwame-mensah",
    imageId: 4164755,
    imageAlt: "Athlete stretching legs on the gym floor before a workout",
    keyTakeaways: [
      "Mobility is strength and control through a range of motion—not passive flexibility alone.",
      "Ten minutes of targeted mobility three times a week beats a random hour-long stretch once a month.",
      "Pair mobility work with strength in those new ranges so your brain keeps them.",
    ],
    content: [
      {
        type: "paragraph",
        text: "Flexibility and mobility are cousins, not twins. Flexibility is how far a joint can be passively pushed. Mobility is how well you can actively control movement through that range. For strength training, mobility wins every time—because control under load is what keeps joints safe and positions strong.",
      },
      { type: "heading", text: "1. The 90/90 Hip Switch (2 × 8 each side)" },
      {
        type: "paragraph",
        text: "Sit on the floor with both legs bent at 90 degrees—one externally rotated in front, the other internally rotated to the side. Keeping your chest tall, switch sides with control. This drill teaches hip internal and external rotation, directly improving squat depth and knee tracking.",
      },
      { type: "heading", text: "2. Open Books (2 × 8 per side)" },
      {
        type: "paragraph",
        text: "Lie on your side with hips and knees bent to 90 degrees and arms stacked straight out in front. Rotate your top arm across your body, following your hand with your eyes, until your chest opens toward the ceiling. Focus on moving through the upper back, not the lower back.",
      },
      { type: "heading", text: "3. Half-Kneeling Ankle Dorsiflexion (2 × 12 per side)" },
      {
        type: "paragraph",
        text: "In a half-kneeling position (front foot flat on the floor), gently drive your front knee forward over your toes without letting your heel lift. Better ankle mobility means a deeper squat and less forward lean on squats and lunges.",
      },
      { type: "heading", text: "4. Wall Slides With Reach (2 × 10)" },
      {
        type: "paragraph",
        text: "Stand with your upper back and glutes against a wall, ribs tucked down (avoid arching your lower back). Slide your arms up the wall overhead, reaching tall while keeping contact. Perfect for overhead pressing and bench arch positions.",
      },
      {
        type: "paragraph",
        text: "Do this circuit before leg day or as a standalone evening reset two or three times per week. Inside FitForge's Mobility & Recovery program, we guide you through flows like this with exact breathing cues so you leave feeling taller, looser, and stronger.",
      },
    ],
  },
  {
    id: "art-consistency-over-motivation",
    slug: "consistency-over-motivation-gym-habits",
    title: "Consistency Over Motivation: A Habit System That Survives Busy Weeks",
    category: "Consistency",
    excerpt:
      "Motivation is weather—it changes daily. Systems are climate. Build a training habit that survives deadlines, travel, and low-energy weeks.",
    readTime: "6 min read",
    publishedAt: "2025-12-18",
    authorName: "Daniel Vargas",
    authorRole: "Functional Fitness & HIIT Lead",
    authorTrainerSlug: "daniel-vargas",
    imageId: 4720794,
    imageAlt: "Athlete lifting a barbell with focus in the gym",
    keyTakeaways: [
      "Design your minimum weekly commitment around your hardest week, not your easiest one.",
      "Use 'never miss twice' instead of 'never miss'—perfectionism is the enemy of consistency.",
      "Schedule workouts like meetings and prepare your gear the night before.",
    ],
    content: [
      {
        type: "paragraph",
        text: "Everyone starts January with fire in their belly. By February, work projects pile up, daylight gets shorter, and that fire flickers. Relying on motivation to train is like relying on sunshine to grow a garden in December—some days it's there, most days you need irrigation.",
      },
      { type: "heading", text: "1. Shrink the Floor, Keep the Ceiling" },
      {
        type: "paragraph",
        text: "Most people set their training target based on a fantasy week where nothing goes wrong. Instead, set your minimum around a realistic, slightly busy week. Three 45-minute sessions beats a six-day plan that collapses by Wednesday and leaves you feeling guilty.",
      },
      { type: "heading", text: "2. Create a 'Minimum Viable Workout' Rule" },
      {
        type: "paragraph",
        text: "On days when your schedule explodes, allow yourself to do a 15-minute version of your workout instead of skipping entirely. Ten minutes on a bike plus three sets of push-ups and goblet squats is infinitely better than zero—and it protects your identity as someone who trains.",
      },
      {
        type: "list",
        items: [
          "Put workouts in your calendar as non-negotiable appointments with specific start and end times.",
          "Lay out gym clothes, shoes, and headphones before bed—decision fatigue is real.",
          "Adopt the 'Never Miss Twice' rule: missing one Tuesday happens; missing the next Friday turns it into a habit of skipping.",
          "Track attendance (checkmarks on your calendar) before you obsess over bodyweight numbers.",
        ],
      },
      { type: "heading", text: "3. Attach Training to an Existing Anchor" },
      {
        type: "paragraph",
        text: "Habits stick best when attached to an existing cue. 'After I drop off the kids at school, I drive straight to FitForge' works far better than 'I'll work out in the morning sometime.' Same time, same trigger, same place—until showing up requires no debate at all.",
      },
    ],
  },
  {
    id: "art-tempo-time-under-tension",
    slug: "tempo-training-time-under-tension",
    title: "Why Tempo Matters: Mastering Time Under Tension for Strength and Muscle",
    category: "Technique",
    excerpt:
      "Two people lift the exact same dumbbell for 10 reps—why does one grow twice as fast? The answer is tempo, control, and how you handle the eccentric.",
    readTime: "7 min read",
    publishedAt: "2025-12-05",
    authorName: "Valentina Rojas",
    authorRole: "Hypertrophy & Physique Coach",
    authorTrainerSlug: "valentina-rojas",
    imageId: 16576530,
    imageAlt: "Lifter performing a controlled dumbbell exercise",
    keyTakeaways: [
      "The eccentric (lowering) phase produces high muscle tension—don't rush or drop it.",
      "Reading a tempo code like '3-1-1-0' is simple once you know the four numbers.",
      "Slowing reps down often improves results while letting you use lighter, joint-friendlier loads.",
    ],
    content: [
      {
        type: "paragraph",
        text: "Walk into any gym and you'll spot two very different lifters. One grinds through a set of curls by swinging their torso, letting gravity drop the weight to their hips before bouncing it back up. The other curls a lighter dumbbell smoothly, lowers it over three deliberate seconds, and winces from genuine muscular effort. Which one is working the target muscle harder? Almost always the second lifter.",
      },
      { type: "heading", text: "How to Read a Tempo Code" },
      {
        type: "paragraph",
        text: "Coaches write lifting tempo as four numbers—for example, 3-1-1-0. First number: seconds for the lowering (eccentric) phase. Second number: pause at the bottom or stretched position. Third number: seconds to lift (concentric) the weight. Fourth number: pause at the top.",
      },
      {
        type: "list",
        items: [
          "Eccentric (Lowering): Muscles lengthen under load. Often where the strongest hypertrophy stimulus occurs.",
          "Isometric (Pause at stretch/bottom): Removes momentum and forces muscles to stabilize from a dead stop.",
          "Concentric (Lifting): Overcoming gravity with controlled force through a full range of motion.",
          "Peak contraction pause: Briefly squeezing the target muscle at the shortest point of the movement.",
        ],
      },
      { type: "heading", text: "Why Eccentric Control Builds More Muscle" },
      {
        type: "paragraph",
        text: "Research consistently shows that controlled eccentric phases create substantial mechanical tension and muscle fiber recruitment, both key drivers of hypertrophy. Lowering a weight slowly also improves tendon strength and positional awareness—critical for beginners learning compound lifts.",
      },
      {
        type: "paragraph",
        text: "You don't need to count tempo on every single rep forever. Try dedicating one training block (4–6 weeks) to slowing eccentrics on accessory lifts like dumbbell presses, rows, split squats, and curls. Use a weight you could normally lift for 12 reps and perform 3 sets of 8 with a 3-second lower. Prepare to feel muscles you didn't know existed.",
      },
    ],
  },
  {
    id: "art-when-motivation-fades",
    slug: "when-motivation-fades-discipline",
    title: "When Motivation Fades, Identity Remains: The Psychology of Showing Up",
    category: "Motivation",
    excerpt:
      "Waiting to 'feel like it' keeps most people stuck on the couch. Learn how shifting from outcome goals to identity habits transforms your training mindset.",
    readTime: "5 min read",
    publishedAt: "2025-11-21",
    authorName: "Marcus Cole",
    authorRole: "Weight Management & Beginner Coach",
    authorTrainerSlug: "marcus-cole",
    imageId: 4761339,
    imageAlt: "Silhouette of an athlete jumping onto a box in a moody gym",
    keyTakeaways: [
      "Stop asking 'Do I feel motivated?' and start asking 'What would someone committed to their health do right now?'",
      "Break goals into process targets you control 100%—like training four times a month is too vague; 3 sessions this week is actionable.",
      "Celebrate effort, attendance, and strength PRs rather than daily scale fluctuations.",
    ],
    content: [
      {
        type: "paragraph",
        text: "Motivation is a wonderful spark and a terrible fuel source for a long journey. Psychologists distinguish between intrinsic motivation (doing something because you genuinely enjoy it) and extrinsic motivation (doing it for a result). Most people rely on extrinsic motivation early on—'I want to look better for summer'—which works right up until summer passes or the mirror hasn't changed fast enough.",
      },
      { type: "heading", text: "The Identity Shift: From 'I'm Trying To' to 'I Am'" },
      {
        type: "paragraph",
        text: "Lasting change happens when behavior aligns with identity. Compare 'I'm trying to lose weight' with 'I am someone who lifts weights three times a week.' The second statement makes decisions easier. Someone who trains doesn't skip six weeks because of one missed Monday—they simply come back Thursday, because that's what they do.",
      },
      { type: "heading", text: "Focus on Process Goals, Not Just Outcome Goals" },
      {
        type: "list",
        items: [
          "Outcome goal (partially out of your control): 'Lose 10 kg by June.'",
          "Process goal (100% in your control): 'Complete 3 strength workouts every week and hit my step goal 5 days a week.'",
          "Process goal for mindset: 'Put on my gym shoes after work on Monday and Wednesday—if I only do a warm-up, that still counts as showing up.'",
        ],
      },
      {
        type: "quote",
        text: "You don't rise to the level of your goals. You fall to the level of your systems—and the identity you reinforce every time you show up.",
      },
      {
        type: "paragraph",
        text: "Surround yourself with people who make showing up easier. Community is a silent superpower. Training alongside regulars in a class, checking in with a coach who notices when you've been away for ten days, and celebrating small wins all turn discipline from a lonely grind into a shared momentum.",
      },
    ],
  },
  {
    id: "art-habits-around-workout",
    slug: "90-minutes-around-your-workout-habits",
    title: "The 90 Minutes Around Your Workout: Hydration, Fuel & Cool-Down Habits",
    category: "Habits",
    excerpt:
      "What you do before and after training can make or break your energy levels and recovery. Build a simple pre- and post-workout playbook.",
    readTime: "6 min read",
    publishedAt: "2025-11-08",
    authorName: "Valentina Rojas",
    authorRole: "Hypertrophy & Physique Coach",
    authorTrainerSlug: "valentina-rojas",
    imageId: 8413737,
    imageAlt: "Athlete stretching his shoulders after a gym session",
    keyTakeaways: [
      "Arriving hydrated makes a bigger difference to your session performance than almost any supplement.",
      "A simple mix of carbohydrates and protein around workouts supports energy and muscle repair.",
      "Spend five minutes cooling down gradually rather than stopping cold after hard intervals.",
    ],
    content: [
      {
        type: "paragraph",
        text: "Great workouts rarely happen in isolation. If you show up dehydrated after skipping lunch, pounding through heavy sets on pure caffeine, then sprinting straight from the final set back to your car without cooling down, you are leaving half your progress on the gym floor.",
      },
      { type: "heading", text: "Before You Train (60–90 Minutes Out)" },
      {
        type: "paragraph",
        text: "Hydration comes first. Even mild dehydration—losing just 2% of body water—can noticeably impair strength, endurance, and concentration. Sip water steadily throughout the day rather than chugging a liter in the locker room.",
      },
      {
        type: "list",
        items: [
          "Easy energy meal (1–2 hours before): Something digestible combining carbs and a little protein—Greek yogurt with banana, oats with berries, or toast with eggs.",
          "If you train early with no appetite: A banana or a handful of dates 20–30 minutes beforehand can be enough for a great session.",
          "Warm-up (8–10 minutes in the gym): Raise heart rate gradually on a bike or treadmill and rehearse the day's main movement patterns with light loads.",
        ],
      },
      { type: "heading", text: "After You Train (0–90 Minutes)" },
      {
        type: "paragraph",
        text: "Cool down gradually. Walking for three to five minutes after hard conditioning lets your heart rate and blood pressure return to baseline smoothly and reduces that lightheaded feeling some people get after intense intervals.",
      },
      {
        type: "paragraph",
        text: "When it comes to post-workout nutrition, you don't need to sprint for a protein shake within an imaginary 30-minute 'anabolic window.' For most people training once a day, simply eating a balanced meal with 25–40 g of protein and quality carbohydrates within one to two hours of finishing is plenty. Consistency across your whole day matters far more than minute-perfect timing.",
      },
      {
        type: "paragraph",
        text: "Build your own simple checklist—water bottle filled, pre-workout snack packed, five-minute mobility flow bookmarked—and watch how much better every session starts to feel.",
      },
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
