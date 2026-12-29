import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Compass,
  Eye,
  Heart,
  Layers,
  ShieldCheck,
  Sparkles,
  Target,
  Flame,
} from "lucide-react";
import { useSEO } from "../hooks/useSEO";
import { PageHero } from "../components/common/PageHero";
import { SectionHeading } from "../components/common/SectionHeading";
import { PrimaryButton } from "../components/common/PrimaryButton";
import { SecondaryButton } from "../components/common/SecondaryButton";
import { TrainerCard } from "../components/cards/TrainerCard";
import { StatisticCard } from "../components/common/StatisticCard";
import { ResponsiveImage } from "../components/common/ResponsiveImage";
import { Reveal } from "../components/common/Reveal";
import { CtaBanner } from "../components/common/CtaBanner";
import { trainers } from "../data/trainers";
import { brandStats, facilities, timelineMilestones } from "../data/site";

const approachSteps = [
  {
    title: "Assess",
    tag: "Week 01",
    imageId: 35306851,
    description:
      "Every effective journey starts with an honest baseline. We look at how you move, your training history, injury background, and lifestyle constraints—so nothing is guesswork.",
    points: ["Movement & mobility screen", "Baseline strength or conditioning benchmarks", "Goal clarity session with a certified coach"],
  },
  {
    title: "Build",
    tag: "Weeks 02–06",
    imageId: 1552103,
    description:
      "With a clear baseline, we construct solid movement foundations. Expect progressive resistance training focused on technique mastery, consistent volume, and sustainable weekly habits.",
    points: ["Technique-first compound lifting", "Progressive 12-week programming blocks", "Nutrition habits you can keep for life"],
  },
  {
    title: "Condition",
    tag: "Weeks 07–10",
    imageId: 4720796,
    description:
      "Once movement quality is locked in, we build your engine. Structured conditioning intervals, boxing rounds, and functional circuits push your work capacity to new levels.",
    points: ["Zone 2 aerobic base development", "High-intensity metabolic intervals", "Sport-specific power and agility work"],
  },
  {
    title: "Recover",
    tag: "Ongoing",
    imageId: 7992044,
    description:
      "Adaptation happens between workouts. Mobility sessions, breathwork, sleep hygiene habits, and planned deloads keep you progressing for years—not just weeks.",
    points: ["Mobility Reset & Core classes", "Recovery Loft sauna & breathwork (demo)", "Planned deload weeks every 6–8 weeks"],
  },
];

export function About() {
  useSEO(
    "About Us — Our Story, Philosophy & Club",
    "Learn about FitForge's story, training philosophy, mission, coaching team, and 48,000 sq ft of world-class strength, conditioning and recovery facilities."
  );

  const [milestoneIdx, setMilestoneIdx] = useState(timelineMilestones.length - 1);
  const [approachIdx, setApproachIdx] = useState(0);
  const milestone = timelineMilestones[milestoneIdx];
  const step = approachSteps[approachIdx];

  return (
    <>
      <PageHero
        eyebrow="About FitForge · Est. 2014 (Demo Brand Story)"
        title={
          <>
            Forged In <span className="text-lime">Discipline.</span>
          </>
        }
        subtitle="Built by lifters, coaches, and believers in hard work. Discover the philosophy, people, and spaces behind the FitForge athletic club concept."
        imageId={19132573}
        imageAlt="Athlete preparing for a barbell lift in a moody gym interior"
        breadcrumbs={[{ label: "About Us" }]}
      />

      {/* Brand Story */}
      <section className="bg-obsidian py-24 sm:py-32">
        <div className="container-forge">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-5">
              <div className="mb-4 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.24em] text-lime">
                <span className="h-2 w-2 bg-lime" />
                Our Story
              </div>
              <h2 className="display-lg text-white">
                It Started With Eight Barbells.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-fog">
                FitForge didn't begin in a glass office tower. Our brand story starts in a drafty warehouse gym with eight barbells, worn rubber mats, and a handful of coaches who believed everyday people could achieve extraordinary things with the right guidance.
              </p>
              <p className="mt-4 text-base leading-relaxed text-fog">
                Over a decade later, that spirit defines every FitForge concept space. No mirror-flexing culture. No intimidating exclusivity. Just world-class tools, thoughtful structure, and people who cheer when someone hits a ten-kilo PR.
              </p>

              <div className="mt-8 border-l-2 border-lime pl-5">
                <p className="font-heading text-lg font-semibold text-white italic">
                  "Train with structure, get results that last—and treat everyone on the floor with respect."
                </p>
                <p className="mt-2 font-mono text-xs text-fog">The founding principle · Sample brand lore</p>
              </div>
            </div>

            {/* Interactive timeline */}
            <div className="lg:col-span-7">
              <div className="rounded-sm border border-white/12 bg-graphite p-6 sm:p-8">
                <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-fog">
                  Brand Timeline · Click a year to explore
                </p>
                <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Brand history timeline">
                  {timelineMilestones.map((m, idx) => (
                    <button
                      key={m.year}
                      role="tab"
                      type="button"
                      aria-selected={milestoneIdx === idx}
                      onClick={() => setMilestoneIdx(idx)}
                      className={`flex-1 rounded-sm border px-3 py-3 font-heading text-sm font-bold transition-all cursor-pointer ${
                        milestoneIdx === idx
                          ? "border-lime bg-lime text-obsidian"
                          : "border-white/10 bg-obsidian text-fog hover:text-white"
                      }`}
                    >
                      {m.year}
                    </button>
                  ))}
                </div>

                <div className="mt-6 overflow-hidden rounded-sm">
                  <ResponsiveImage
                    key={milestone.imageId}
                    imageId={milestone.imageId}
                    alt={milestone.title}
                    className="aspect-[16/9]"
                  />
                </div>

                <div className="mt-6">
                  <span className="font-mono text-sm text-lime">{milestone.year} Milestone</span>
                  <h3 className="mt-1 font-heading text-2xl font-bold uppercase text-white sm:text-3xl">
                    {milestone.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-fog sm:text-base">{milestone.description}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy, Mission & Vision (LIGHT) */}
      <section className="bg-bone bg-grid-light py-24 text-obsidian sm:py-32">
        <div className="container-forge">
          <Reveal>
            <SectionHeading
              light
              eyebrow="Philosophy · Mission · Vision"
              title="What We Stand For."
              subtitle="Three simple pillars guide every coaching decision, program design choice, and membership benefit across the club."
            />
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {[
              {
                icon: Flame,
                tag: "Philosophy",
                title: "Structure Over Hype",
                text: "Fads burn bright and fade fast. Progressive resistance, consistent habits, and honest recovery are the timeless engines of physical transformation. We coach fundamentals relentlessly.",
                points: ["Evidence-informed methods", "Master basics before novelty", "Consistency above intensity spikes"],
              },
              {
                icon: Target,
                tag: "Mission",
                title: "Make Strength Accessible",
                text: "Our mission is to make high-quality strength and conditioning coaching welcoming and achievable for everyone—from first-day beginners to competitive athletes.",
                points: ["Zero-ego, inclusive environment", "Scalable programming for all levels", "Coaches who know and support you"],
              },
              {
                icon: Eye,
                tag: "Vision",
                title: "Lifelong Athleticism",
                text: "We envision a community where people train not just for how they look today, but for how strongly they move, work, and play for the next fifty years.",
                points: ["Healthspan as the true benchmark", "Functional mobility for life", "Strong bodies, resilient minds"],
              },
            ].map((card, idx) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.tag} delay={idx * 80}>
                  <div className="flex h-full flex-col rounded-sm border border-obsidian/15 bg-white p-8 sm:p-10">
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-obsidian text-lime">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-obsidian/45">
                        0{idx + 1} / {card.tag}
                      </span>
                    </div>
                    <h3 className="mt-7 font-heading text-2xl font-bold uppercase tracking-tight text-obsidian">
                      {card.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-obsidian/70 sm:text-base">{card.text}</p>
                    <ul className="mt-auto space-y-2.5 pt-8">
                      {card.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2.5 text-xs font-medium text-obsidian/85">
                          <span className="h-1.5 w-1.5 bg-lime ring-1 ring-obsidian/40" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Training Approach */}
      <section id="philosophy" className="bg-obsidian py-24 sm:py-32">
        <div className="container-forge">
          <Reveal>
            <SectionHeading
              eyebrow="Our Training Approach"
              title="The Four Pillars Of Progress."
              subtitle="Every FitForge program follows a proven cycle designed to keep you moving well, getting stronger, and recovering fully."
            />
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <div className="flex flex-col gap-3 lg:col-span-4">
              {approachSteps.map((s, idx) => {
                const active = idx === approachIdx;
                return (
                  <button
                    key={s.title}
                    type="button"
                    onClick={() => setApproachIdx(idx)}
                    aria-pressed={active}
                    className={`rounded-sm border px-6 py-6 text-left transition-all cursor-pointer ${
                      active
                        ? "border-lime bg-graphite"
                        : "border-white/10 bg-graphite/40 hover:border-white/30"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`font-mono text-xs ${active ? "text-lime" : "text-fog"}`}>{s.tag}</span>
                      <span className={`font-mono text-xs ${active ? "text-lime" : "text-fog/50"}`}>0{idx + 1}</span>
                    </div>
                    <h3 className={`mt-2 font-heading text-2xl font-bold uppercase ${active ? "text-white" : "text-white/75"}`}>
                      {s.title}
                    </h3>
                  </button>
                );
              })}
            </div>

            <div className="grid overflow-hidden rounded-sm border border-white/12 bg-graphite sm:grid-cols-2 lg:col-span-8">
              <div className="relative min-h-[280px]">
                <ResponsiveImage
                  key={step.imageId}
                  imageId={step.imageId}
                  alt={`${step.title} training phase at FitForge`}
                  className="absolute inset-0 h-full w-full"
                />
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-9">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-lime">{step.tag}</span>
                <h3 className="mt-3 font-heading text-3xl font-bold uppercase text-white">{step.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-fog">{step.description}</p>
                <ul className="mt-6 space-y-3">
                  {step.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-xs text-white/90 sm:text-sm">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gym Culture */}
      <section className="bg-graphite py-24 sm:py-28">
        <div className="container-forge grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-lime">Gym Culture</p>
            <h2 className="mt-4 display-lg text-white">Chalk, Respect & High Standards.</h2>
            <p className="mt-6 text-base leading-relaxed text-fog">
              Our culture is simple: put your weights back, encourage the person next to you, and celebrate effort as loudly as outcomes. You can deadlift 300 kg or 20 kg—both earn equal respect on the Iron Floor.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { icon: Heart, label: "Support First", desc: "Nobody gets judged here" },
                { icon: Layers, label: "Consistency Wins", desc: "Show up, do the work, repeat" },
                { icon: Compass, label: "Curiosity Over Ego", desc: "Always learning, always refining" },
                { icon: Sparkles, label: "Pride In The Space", desc: "Spotless, organized, well-kept equipment" },
              ].map((v) => {
                const Icon = v.icon;
                return (
                  <div key={v.label} className="rounded-sm border border-white/10 bg-obsidian p-5">
                    <Icon className="h-5 w-5 text-lime" />
                    <p className="mt-3 font-heading text-sm font-bold uppercase tracking-wider text-white">{v.label}</p>
                    <p className="mt-1 text-xs text-fog">{v.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            {[
              { id: 29392549, alt: "Dumbbell racks and strength machines", cls: "col-span-2 aspect-[16/9]" },
              { id: 5750823, alt: "Boxing heavy bag training", cls: "aspect-square" },
              { id: 9958668, alt: "Functional training turf and equipment", cls: "aspect-square" },
            ].map((img) => (
              <ResponsiveImage
                key={img.id}
                imageId={img.id}
                alt={img.alt}
                className={`rounded-sm ${img.cls}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Facility highlights */}
      <section className="bg-obsidian py-24 sm:py-28 border-t border-white/10">
        <div className="container-forge">
          <Reveal>
            <SectionHeading
              eyebrow="Facility Highlights"
              title="Five Zones. One Standard."
              subtitle="Explore the key training spaces that make FitForge a complete athletic club."
              action={<PrimaryButton to="/#facilities" variant="white" showArrow>View Interactive Gallery</PrimaryButton>}
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {facilities.map((f) => (
              <LinkOrCard key={f.id} title={f.name} tag={f.tag} size={f.sizeLabel} imageId={f.imageIds[0]} />
            ))}
          </div>
        </div>
      </section>

      {/* Team introduction */}
      <section className="bg-[#141517] py-24 sm:py-32">
        <div className="container-forge">
          <Reveal>
            <SectionHeading
              eyebrow="Meet The Team"
              title="Led By Specialists."
              subtitle="Our coaching team brings deep expertise across every discipline—strength, muscle building, weight loss, boxing, functional training, and mobility."
              action={<SecondaryButton to="/trainers">View Full Team & Bios</SecondaryButton>}
            />
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trainers.slice(0, 4).map((t) => (
              <TrainerCard key={t.id} trainer={t} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <PrimaryButton to="/trainers" variant="lime" showArrow>
              See All 6 Coaches & Book A Session
            </PrimaryButton>
          </div>
        </div>
      </section>

      {/* Brand statistics */}
      <section className="bg-obsidian py-20" aria-label="Brand statistics">
        <div className="container-forge">
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-white/12 bg-white/12 sm:grid-cols-2 lg:grid-cols-4">
            {brandStats.map((s, idx) => (
              <StatisticCard key={s.label} value={s.value} suffix={s.suffix} label={s.label} detail={s.detail} index={`0${idx + 1}`} />
            ))}
          </div>
        </div>
      </section>

      {/* Membership CTA */}
      <CtaBanner
        eyebrow="Become Part Of The Story"
        title="Your Strongest Chapter"
        accentText="Starts Now."
        description="Compare our three flexible membership tiers and find the perfect fit for your training goals and lifestyle. Interactive demo—no real payments."
        primaryLabel="Explore Memberships"
        primaryTo="/membership"
        secondaryLabel="Browse Programs"
        secondaryTo="/programs"
        imageId={1552103}
      />
    </>
  );
}

function LinkOrCard({ title, tag, size, imageId }: { title: string; tag: string; size: string; imageId: number }) {
  return (
    <Link
      to="/#facilities"
      className="group relative block overflow-hidden rounded-sm border border-white/10 hover:border-lime/50 transition-colors"
    >
      <ResponsiveImage imageId={imageId} alt={title} className="aspect-[3/4]" />
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <p className="font-mono text-[10px] uppercase tracking-widest text-lime">{tag}</p>
        <h3 className="mt-1 font-heading text-lg font-bold uppercase text-white leading-tight">{title}</h3>
        <p className="mt-2 font-mono text-[11px] text-white/65">{size}</p>
      </div>
    </Link>
  );
}
