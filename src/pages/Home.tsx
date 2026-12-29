import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calculator,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Dumbbell,
  Expand,
  HeartPulse,
  LayoutDashboard,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useSEO } from "../hooks/useSEO";
import { HeroSection } from "../components/common/HeroSection";
import { Marquee } from "../components/common/Marquee";
import { SectionHeading } from "../components/common/SectionHeading";
import { PrimaryButton } from "../components/common/PrimaryButton";
import { SecondaryButton } from "../components/common/SecondaryButton";
import { ProgramCard } from "../components/cards/ProgramCard";
import { TrainerCard } from "../components/cards/TrainerCard";
import { ClassCard } from "../components/cards/ClassCard";
import { MembershipCard } from "../components/cards/MembershipCard";
import { TestimonialCard } from "../components/cards/TestimonialCard";
import { StatisticCard } from "../components/common/StatisticCard";
import { FilterBar } from "../components/common/FilterBar";
import { Tabs } from "../components/common/Tabs";
import { Modal } from "../components/common/Modal";
import { ResponsiveImage } from "../components/common/ResponsiveImage";
import { CtaBanner } from "../components/common/CtaBanner";
import { PhotoRibbon } from "../components/common/PhotoRibbon";
import { Reveal } from "../components/common/Reveal";
import { programs, PROGRAM_CATEGORIES } from "../data/programs";
import { trainers } from "../data/trainers";
import { gymClasses, DAYS_ORDER } from "../data/classes";
import { membershipPlans } from "../data/memberships";
import { facilities, whyChooseFitForge, brandStats, testimonials } from "../data/site";
import type { DayOfWeek, MembershipPlan, ProgramCategoryGroup } from "../types";
import { getTodayDayName } from "../utils/format";
import { useMember } from "../context/MemberContext";
import { ConfirmationModal } from "../components/common/ConfirmationModal";

export function Home() {
  useSEO(
    "FitForge — Build Strength. Define Your Limits.",
    "Train at FitForge — a premium strength, conditioning, boxing and recovery club. Explore 10 signature programs, expert trainers, 65+ weekly classes and flexible memberships."
  );

  const today = getTodayDayName();
  const todayClasses = useMemo(() => gymClasses.filter((c) => c.day === today).slice(0, 3), [today]);

  // Featured program filter
  const [programFilter, setProgramFilter] = useState<"All" | ProgramCategoryGroup>("All");
  const filteredFeatured = useMemo(() => {
    if (programFilter === "All") return programs.filter((p) => p.featured).slice(0, 6);
    return programs.filter((p) => p.category === programFilter).slice(0, 6);
  }, [programFilter]);

  // Why choose interactive selector
  const [whyIndex, setWhyIndex] = useState(0);
  const activeWhy = whyChooseFitForge[whyIndex];

  // Facilities showcase gallery + lightbox
  const [facilityIndex, setFacilityIndex] = useState(0);
  const activeFacility = facilities[facilityIndex];
  const [facilityImageIdx, setFacilityImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const currentFacilityImages = activeFacility.imageIds;
  const displayImgId = currentFacilityImages[facilityImageIdx % currentFacilityImages.length];

  const selectFacility = (idx: number) => {
    setFacilityIndex(idx);
    setFacilityImageIdx(0);
  };

  // Trainers (featured 4)
  const featuredTrainers = trainers.filter((t) => t.featured).slice(0, 4);

  // Membership preview
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const [pendingPlan, setPendingPlan] = useState<MembershipPlan | null>(null);
  const { selectMembership, state } = useMember();

  // Weekly highlights day tabs
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>(today);
  const dayClasses = useMemo(
    () => gymClasses.filter((c) => c.day === selectedDay),
    [selectedDay]
  );

  // Touch-friendly scroll-snap Testimonials carousel
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const getScrollStep = () => {
    const el = carouselRef.current;
    if (!el || el.children.length === 0) return 360;
    const first = el.children[0] as HTMLElement;
    return first.getBoundingClientRect().width + 24;
  };

  const nextTestimonials = () => {
    const el = carouselRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (el.scrollLeft >= maxScroll - 12) {
      el.scrollTo({ left: 0, behavior: prefersReduced ? "auto" : "smooth" });
    } else {
      el.scrollBy({ left: getScrollStep(), behavior: prefersReduced ? "auto" : "smooth" });
    }
  };

  const prevTestimonials = () => {
    const el = carouselRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (el.scrollLeft <= 12) {
      el.scrollTo({ left: el.scrollWidth, behavior: prefersReduced ? "auto" : "smooth" });
    } else {
      el.scrollBy({ left: -getScrollStep(), behavior: prefersReduced ? "auto" : "smooth" });
    }
  };

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const step = Math.max(1, getScrollStep());
    const idx = Math.min(testimonials.length - 1, Math.max(0, Math.round(el.scrollLeft / step)));
    setActiveSlide(idx);
  };

  const goToDotSlide = (index: number) => {
    const el = carouselRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const target = Math.min(getScrollStep() * index, maxScroll);
    el.scrollTo({ left: target, behavior: prefersReduced ? "auto" : "smooth" });
    setActiveSlide(index);
  };

  return (
    <>
      {/* 1. HERO */}
      <HeroSection
        imageId={896058}
        imageAlt="Muscular athlete lifting a barbell in a dramatic black and white FitForge gym setting"
        imageClassName="hero-kenburns object-cover object-[center_30%] contrast-125 brightness-150"
        showSeal
        eyebrow="Strength · Conditioning · Recovery · Community"
        lines={["BUILD STRENGTH.", "DEFINE YOUR"]}
        accentLine="LIMITS."
        description="More than a gym—an elite training ground engineered for progress. Discover structured strength programs, high-energy group classes, and coaches who push you further with purpose."
        primaryCta={{ label: "Explore Memberships", to: "/membership" }}
        secondaryCta={{ label: "Discover Our Training", to: "/programs" }}
        trustItems={[
          { value: "2,400+", label: "Active Members (demo)" },
          { value: "28", label: "Expert Coaches" },
          { value: "10", label: "Training Programs" },
          { value: "65+", label: "Weekly Classes" },
        ]}
      />

      {/* Overlapping quick-action bar */}
      <div className="container-forge relative z-20 -mt-8 sm:-mt-10">
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-white/15 bg-white/15 shadow-2xl md:grid-cols-3">
          {/* Today's classes quick peek */}
          <div className="bg-graphite p-6 sm:p-7">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime">On The Floor · {today}</span>
              <Link to="/schedule" className="text-xs font-semibold text-white hover:text-lime inline-flex items-center gap-1">
                Schedule <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="mt-4 space-y-2.5">
              {todayClasses.map((c) => (
                <Link
                  key={c.id}
                  to="/schedule"
                  className="flex items-center justify-between rounded-sm bg-obsidian px-3.5 py-2.5 text-xs transition-colors hover:bg-white/10"
                >
                  <span className="font-medium text-white truncate pr-2">{c.name}</span>
                  <span className="font-mono text-lime shrink-0">{c.startTime}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Goal calculator promo */}
          <div className="flex flex-col justify-between bg-graphite p-6 sm:p-7 group">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-lime/12 text-lime border border-lime/25">
                <Calculator className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-heading text-xl font-bold uppercase text-white">
                Know Your Numbers.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-fog">
                Estimate your BMI and daily calorie targets using the Mifflin-St Jeor formula in seconds.
              </p>
            </div>
            <div className="mt-5">
              <Link
                to="/calculator"
                className="inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.15em] text-lime hover:underline"
              >
                Try Goal Calculator <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Membership club pitch */}
          <div className="flex flex-col justify-between bg-lime p-6 sm:p-7 text-obsidian">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-obsidian/70">
                Memberships From $39/mo (Demo)
              </p>
              <h3 className="mt-3 font-heading text-3xl font-bold uppercase leading-none tracking-tight text-obsidian">
                No hidden fees. Zero sales pressure.
              </h3>
            </div>
            <div className="mt-6 flex items-center justify-between gap-4">
              <Link
                to="/membership"
                className="inline-flex items-center gap-2 rounded-sm bg-obsidian px-5 py-3 font-heading text-xs font-bold uppercase tracking-[0.14em] text-lime transition-transform hover:-translate-y-0.5"
              >
                Compare Plans <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="font-mono text-[10px] uppercase text-obsidian/70">Demo Pricing</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MARQUEE */}
      <div className="mt-16">
        <Marquee variant="lime" />
      </div>

      {/* 3. BRAND INTRODUCTION (LIGHT CONTRAST) */}
      <section id="brand-intro" className="bg-bone py-24 text-obsidian sm:py-32">
        <div className="container-forge grid items-center gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="relative lg:col-span-6">
            <Reveal>
              <div className="relative pb-14 pr-8 sm:pr-20 sm:pb-20">
                <ResponsiveImage
                  imageId={29392549}
                  alt="FitForge industrial strength floor with rows of dumbbells and power racks"
                  className="aspect-[4/5] rounded-sm sm:aspect-[5/6]"
                />
                <div className="absolute -bottom-0 right-0 w-[58%] rounded-sm border-4 border-bone shadow-2xl sm:w-[55%]">
                  <ResponsiveImage
                    imageId={4761339}
                    alt="Athlete performing an explosive box jump in a dark gym"
                    className="aspect-[4/5]"
                  />
                </div>
                <div className="absolute left-0 top-0 bg-lime px-5 py-4 text-obsidian shadow-xl">
                  <div className="font-heading text-3xl font-bold leading-none sm:text-4xl">2014</div>
                  <div className="mt-1 font-mono text-[10px] font-semibold uppercase tracking-widest">Forged Since</div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal>
              <div className="mb-5 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.24em] text-obsidian/75">
                <span className="h-2 w-2 bg-lime ring-1 ring-obsidian" />
                01 / Welcome To FitForge
              </div>
              <h2 className="display-lg text-obsidian">
                Where Effort Meets <span className="underline decoration-lime decoration-[6px] underline-offset-8">Structure.</span>
              </h2>
              <p className="mt-7 text-base leading-relaxed text-obsidian/75 sm:text-lg">
                FitForge was built on a simple conviction: lasting fitness isn't born from gimmicks or 30-day fads. It's forged one well-coached session at a time, inside a space designed to make you stronger for life.
              </p>
              <p className="mt-4 text-base leading-relaxed text-obsidian/70">
                Across 48,000 square feet of purpose-built training floors, lifters, fighters, runners, and first-timers train side by side—supported by elite equipment, thoughtful programming, and coaches who genuinely care.
              </p>

              <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-3">
                {[
                  { icon: Dumbbell, title: "Pro Equipment", desc: "Competition racks, calibrated plates & turf" },
                  { icon: Users, title: "Real Coaching", desc: "Certified coaches in every class and block" },
                  { icon: HeartPulse, title: "Full Recovery", desc: "Mobility loft, breathwork & recovery suite" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="border-t-2 border-obsidian pt-4">
                      <Icon className="h-6 w-6 text-obsidian" />
                      <h3 className="mt-3 font-heading text-sm font-bold uppercase tracking-wide">{item.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-obsidian/65">{item.desc}</p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-10 flex flex-wrap gap-3.5">
                <PrimaryButton to="/about" variant="dark" showArrow>
                  Our Full Story
                </PrimaryButton>
                <SecondaryButton to="/trainers" light>
                  Meet The Coaches
                </SecondaryButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. GYM STATISTICS */}
      <section className="bg-obsidian py-16 sm:py-20" aria-label="Club statistics">
        <div className="container-forge">
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-white/12 bg-white/12 sm:grid-cols-2 lg:grid-cols-4">
            {brandStats.map((s, i) => (
              <StatisticCard
                key={s.label}
                value={s.value}
                suffix={s.suffix}
                label={s.label}
                detail={s.detail}
                index={`0${i + 1}`}
              />
            ))}
          </div>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-fog/60">
            Sample brand metrics used for demonstration. Illustrative figures.
          </p>
        </div>
      </section>

      {/* GETTING STARTED — 3 TYPOGRAPHIC STEPS */}
      <section className="bg-[#141517] border-y border-white/10 py-14 sm:py-16" aria-label="How to start at FitForge">
        <div className="container-forge">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-lime">How To Start · In Three Steps</p>
            <p className="font-mono text-xs text-fog">Try every step right here in the browser</p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {[
              {
                num: "01",
                title: "Find Your Training Track",
                text: "Explore 10 structured programs—from barbell basics to boxing rounds—and filter by goal or level.",
                linkLabel: "Browse Programs",
                to: "/programs",
              },
              {
                num: "02",
                title: "Know Your Numbers",
                text: "Estimate your BMI and daily calorie needs with our Mifflin–St Jeor calculator, then save results.",
                linkLabel: "Try Goal Calculator",
                to: "/calculator",
              },
              {
                num: "03",
                title: "Book Your First Session",
                text: "Reserve a demo class or 1-on-1 session with a coach and watch it appear on your dashboard.",
                linkLabel: "View Class Schedule",
                to: "/schedule",
              },
            ].map((s) => (
              <div key={s.num} className="group relative border-t-2 border-white/15 pt-6 transition-colors hover:border-lime">
                <div className="flex items-baseline gap-4">
                  <span className="font-heading text-5xl font-bold tracking-tight text-lime">{s.num}</span>
                  <h3 className="font-heading text-xl font-bold uppercase text-white sm:text-2xl">{s.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-fog">{s.text}</p>
                <Link
                  to={s.to}
                  className="mt-5 inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors group-hover:text-lime"
                >
                  {s.linkLabel} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED TRAINING PROGRAMS */}
      <section className="border-t border-white/5 bg-obsidian py-24 sm:py-32">
        <div className="container-forge">
          <Reveal>
            <SectionHeading
              eyebrow="02 / Training Programs"
              title={
                <>
                  Find Your <span className="text-lime">Edge.</span>
                </>
              }
              subtitle="Ten structured training tracks designed by specialists—whether you're touching a barbell for the first time or chasing a new personal best."
              action={
                <PrimaryButton to="/programs" variant="white" showArrow>
                  Explore All 10 Programs
                </PrimaryButton>
              }
            />
          </Reveal>

          <div className="mt-12">
            <FilterBar
              label="Filter Featured Programs"
              options={[
                { label: "Featured", value: "All" },
                ...PROGRAM_CATEGORIES.filter((c) => ["Strength", "HIIT & Cardio", "Boxing", "Mobility", "Beginner"].includes(c)).map(
                  (c) => ({ label: c, value: c })
                ),
              ]}
              value={programFilter}
              onChange={(v) => setProgramFilter(v as "All" | ProgramCategoryGroup)}
            />
          </div>

          <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredFeatured.map((program, idx) => (
              <Reveal key={program.id} delay={idx * 60}>
                <ProgramCard program={program} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE FITFORGE (LIGHT INTERACTIVE) */}
      <section className="bg-bone bg-grid-light py-24 text-obsidian sm:py-32">
        <div className="container-forge">
          <Reveal>
            <SectionHeading
              light
              eyebrow="03 / Why Choose FitForge"
              title="Built Different. On Purpose."
              subtitle="Every square foot, class format, and coaching cue exists for one reason: to help you make progress you can feel and measure."
            />
          </Reveal>

          <div className="mt-14 grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left: sticky photo panel */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[380px] overflow-hidden rounded-sm bg-obsidian sm:min-h-[520px]">
                <ResponsiveImage
                  key={activeWhy.id}
                  imageId={activeWhy.imageId}
                  alt={activeWhy.imageAlt}
                  className="absolute inset-0 h-full w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 rounded-sm border border-white/15 bg-obsidian/85 p-5 backdrop-blur-md">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-lime">By The Numbers</p>
                    <p className="mt-1 text-xs text-white/80">{activeWhy.statLabel}</p>
                  </div>
                  <p className="font-heading text-4xl font-bold tracking-tight text-lime">{activeWhy.stat}</p>
                </div>
              </div>
            </div>

            {/* Right: interactive feature list */}
            <div className="flex flex-col justify-center gap-3 lg:col-span-6">
              {whyChooseFitForge.map((item, idx) => {
                const active = idx === whyIndex;
                return (
                  <div
                    key={item.id}
                    className={`rounded-sm border transition-all duration-300 ${
                      active
                        ? "border-obsidian bg-obsidian text-white shadow-xl"
                        : "border-obsidian/15 bg-white/70 text-obsidian hover:border-obsidian/40"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setWhyIndex(idx)}
                      aria-expanded={active}
                      className="flex w-full items-center justify-between gap-4 px-6 py-6 text-left cursor-pointer"
                    >
                      <span className="flex items-center gap-5">
                        <span className={`font-mono text-sm font-semibold ${active ? "text-lime" : "text-obsidian/40"}`}>
                          {item.number}
                        </span>
                        <span className="font-heading text-xl font-bold uppercase tracking-tight sm:text-2xl">
                          {item.title}
                        </span>
                      </span>
                      <ChevronRight
                        className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                          active ? "rotate-90 text-lime" : "text-obsidian/50"
                        }`}
                      />
                    </button>
                    {active && (
                      <div className="px-6 pb-7 pl-16">
                        <p className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-lime">
                          {item.subtitle}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                          {item.description}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. GYM FACILITIES SHOWCASE (DARK GALLERY) */}
      <section id="facilities" className="bg-obsidian py-24 sm:py-32">
        <div className="container-forge">
          <Reveal>
            <SectionHeading
              eyebrow="04 / World-Class Facilities"
              title={
                <>
                  48,000 Sq Ft Of <span className="text-lime">Pure Intent.</span>
                </>
              }
              subtitle="Explore five purpose-built zones inside the FitForge flagship. Select a zone to browse its photo gallery and equipment highlights."
            />
          </Reveal>

          <div className="mt-12 flex flex-wrap gap-2" role="tablist" aria-label="Facility zones">
            {facilities.map((f, idx) => {
              const active = idx === facilityIndex;
              return (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => selectFacility(idx)}
                  className={`rounded-sm border px-4 py-3 font-heading text-xs font-semibold uppercase tracking-[0.12em] transition-all cursor-pointer ${
                    active
                      ? "border-lime bg-lime text-obsidian"
                      : "border-white/15 bg-graphite text-fog hover:border-white/40 hover:text-white"
                  }`}
                >
                  {f.name}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid overflow-hidden rounded-sm border border-white/12 bg-graphite lg:grid-cols-12">
            <div className="relative lg:col-span-8">
              <div className="relative h-[320px] sm:h-[480px] lg:h-[580px]">
                <ResponsiveImage
                  imageId={displayImgId}
                  alt={`${activeFacility.name} — gallery view`}
                  className="h-full w-full"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />

                <div className="absolute left-5 top-5 flex gap-2">
                  <span className="rounded-sm bg-lime px-3 py-1 font-heading text-[11px] font-bold uppercase tracking-widest text-obsidian">
                    {activeFacility.sizeLabel}
                  </span>
                  <span className="rounded-sm bg-obsidian/80 px-3 py-1 font-mono text-[11px] text-white backdrop-blur">
                    {facilityImageIdx + 1} / {currentFacilityImages.length}
                  </span>
                </div>

                <div className="absolute bottom-5 right-5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setFacilityImageIdx((i) => (i - 1 + currentFacilityImages.length) % currentFacilityImages.length)
                    }
                    aria-label="Previous facility photo"
                    className="flex h-11 w-11 items-center justify-center rounded-sm bg-obsidian/85 text-white backdrop-blur transition-colors hover:bg-lime hover:text-obsidian cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setFacilityImageIdx((i) => (i + 1) % currentFacilityImages.length)}
                    aria-label="Next facility photo"
                    className="flex h-11 w-11 items-center justify-center rounded-sm bg-obsidian/85 text-white backdrop-blur transition-colors hover:bg-lime hover:text-obsidian cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label={`Open ${activeFacility.name} in full-screen lightbox`}
                    className="flex h-11 items-center gap-2 rounded-sm bg-lime px-4 font-heading text-xs font-bold uppercase tracking-wider text-obsidian hover:bg-white cursor-pointer"
                  >
                    <Expand className="h-4 w-4" />
                    <span className="hidden sm:inline">Full View</span>
                  </button>
                </div>
              </div>

              {/* Thumbnail strip */}
              <div className="grid grid-cols-3 gap-px bg-obsidian">
                {activeFacility.imageIds.map((imgId, idx) => (
                  <button
                    key={`${imgId}-${idx}`}
                    type="button"
                    onClick={() => setFacilityImageIdx(idx)}
                    aria-label={`Show photo ${idx + 1} of ${activeFacility.name}`}
                    aria-pressed={facilityImageIdx === idx}
                    className={`relative h-20 overflow-hidden sm:h-24 cursor-pointer ${
                      facilityImageIdx === idx ? "ring-2 ring-inset ring-lime" : "opacity-55 hover:opacity-100 transition-opacity"
                    }`}
                  >
                    <ResponsiveImage imageId={imgId} alt="" className="h-full w-full" />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-lime">{activeFacility.tag}</p>
                <h3 className="mt-3 font-heading text-3xl font-bold uppercase leading-tight tracking-tight text-white sm:text-4xl">
                  {activeFacility.name}
                </h3>
                <p className="mt-5 text-sm leading-relaxed text-fog sm:text-base">{activeFacility.description}</p>

                <ul className="mt-8 space-y-3.5 border-t border-white/10 pt-6">
                  {activeFacility.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3 text-sm text-white/90">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 space-y-3">
                <PrimaryButton to="/about" variant="white" fullWidth showArrow>
                  Explore The Club
                </PrimaryButton>
                <SecondaryButton to="/membership" fullWidth>
                  See Membership Access
                </SecondaryButton>
              </div>
            </div>
          </div>
        </div>

        {/* Lightbox modal */}
        <Modal
          open={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          title={`${activeFacility.name} — Gallery`}
          subtitle={`${activeFacility.tag} · Sample photography · ${activeFacility.sizeLabel}`}
          maxWidth="max-w-5xl"
        >
          <div className="relative h-[55vh] overflow-hidden rounded-sm bg-obsidian">
            <ResponsiveImage
              imageId={displayImgId}
              alt={`${activeFacility.name} enlarged gallery photo`}
              className="h-full w-full"
            />
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <p className="max-w-2xl text-sm text-fog">{activeFacility.description}</p>
            <div className="flex items-center gap-2">
              <SecondaryButton
                size="sm"
                onClick={() =>
                  setFacilityImageIdx((i) => (i - 1 + currentFacilityImages.length) % currentFacilityImages.length)
                }
                icon={<ArrowLeft className="h-4 w-4" />}
              >
                Prev
              </SecondaryButton>
              <PrimaryButton
                size="sm"
                onClick={() => setFacilityImageIdx((i) => (i + 1) % currentFacilityImages.length)}
              >
                Next
              </PrimaryButton>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {currentFacilityImages.map((id, i) => (
              <button
                key={`${id}-lb-${i}`}
                type="button"
                onClick={() => setFacilityImageIdx(i)}
                aria-label={`Select photo ${i + 1}`}
                className={`h-20 overflow-hidden rounded-sm cursor-pointer ${
                  i === facilityImageIdx ? "ring-2 ring-lime" : "opacity-50 hover:opacity-100"
                }`}
              >
                <ResponsiveImage imageId={id} alt="" className="h-full w-full" />
              </button>
            ))}
          </div>
          <div className="mt-4 flex justify-end">
            <button type="button" onClick={() => setLightboxOpen(false)} className="sr-only">
              Close gallery
            </button>
          </div>
        </Modal>
      </section>

      {/* 8. FEATURED PERSONAL TRAINERS */}
      <section className="border-t border-white/5 bg-[#141517] py-24 sm:py-32">
        <div className="container-forge">
          <Reveal>
            <SectionHeading
              eyebrow="05 / Expert Coaching Team"
              title={
                <>
                  Coaches Who <span className="text-lime">Raise The Bar.</span>
                </>
              }
              subtitle="Decades of combined experience across strength, hypertrophy, boxing, conditioning, and recovery. Every coach is certified, tested, and obsessed with your progress."
              action={
                <PrimaryButton to="/trainers" variant="white" showArrow>
                  Meet All 6 Trainers
                </PrimaryButton>
              }
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredTrainers.map((trainer, idx) => (
              <Reveal key={trainer.id} delay={idx * 70}>
                <TrainerCard trainer={trainer} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8.5. CINEMATIC DUAL-ROW PHOTO RIBBON */}
      <PhotoRibbon />

      {/* 9. MEMBERSHIP PLAN PREVIEW (LIGHT BONE + DARK CARDS) */}
      <section className="ambient-glow bg-bone py-24 text-obsidian sm:py-32">
        <div className="container-forge">
          <Reveal>
            <SectionHeading
              light
              eyebrow="06 / Membership Plans"
              title="Simple Plans. Serious Value."
              subtitle="Choose the access level that matches your training rhythm. All prices below are editable sample rates for demonstration—no payment is ever processed."
              action={
                <div className="inline-flex items-center rounded-sm border border-obsidian/20 bg-white p-1.5">
                  <button
                    type="button"
                    onClick={() => setBilling("monthly")}
                    aria-pressed={billing === "monthly"}
                    className={`rounded-sm px-5 py-2.5 font-heading text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      billing === "monthly" ? "bg-obsidian text-white" : "text-obsidian/70 hover:text-obsidian"
                    }`}
                  >
                    Monthly
                  </button>
                  <button
                    type="button"
                    onClick={() => setBilling("annual")}
                    aria-pressed={billing === "annual"}
                    className={`rounded-sm px-5 py-2.5 font-heading text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      billing === "annual" ? "bg-obsidian text-white" : "text-obsidian/70 hover:text-obsidian"
                    }`}
                  >
                    Annual <span className="ml-1 text-xs text-lime">Save</span>
                  </button>
                </div>
              }
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-7">
            {membershipPlans.map((plan) => (
              <MembershipCard
                key={plan.id}
                plan={plan}
                billing={billing}
                isCurrent={state.membership?.planId === plan.id && state.membership?.billing === billing}
                onSelect={(p) => setPendingPlan(p)}
              />
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-xs text-obsidian/60">
              Full feature matrix, FAQs & billing details available on the Membership page.
            </p>
            <Link
              to="/membership"
              className="inline-flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-wider text-obsidian hover:underline"
            >
              Compare Every Feature <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <ConfirmationModal
          open={Boolean(pendingPlan)}
          onClose={() => setPendingPlan(null)}
          onConfirm={() => {
            if (pendingPlan) selectMembership(pendingPlan.id, billing);
          }}
          title={pendingPlan ? `Select ${pendingPlan.name} Membership?` : "Select Membership"}
          confirmLabel="Confirm Demo Plan"
          cancelLabel="Keep Browsing"
        >
          {pendingPlan && (
            <div className="rounded-sm border border-white/10 bg-obsidian p-4 text-xs leading-relaxed text-fog">
              <div className="flex justify-between">
                <span>Plan</span>
                <span className="font-bold text-white">{pendingPlan.name} ({billing})</span>
              </div>
              <div className="mt-2 flex justify-between">
                <span>Sample price</span>
                <span className="font-semibold text-lime">
                  ${billing === "monthly" ? pendingPlan.monthlyPrice : pendingPlan.annualMonthlyEquivalent}/mo
                  {billing === "annual" ? ` ($${pendingPlan.annualTotal}/yr)` : ""}
                </span>
              </div>
              <p className="mt-3 text-fog/80">
                Saves to your Member Dashboard via LocalStorage. No payment details required, no real charge made.
              </p>
            </div>
          )}
        </ConfirmationModal>
      </section>

      {/* 10. WEEKLY CLASS HIGHLIGHTS */}
      <section className="bg-obsidian py-24 sm:py-32">
        <div className="container-forge">
          <Reveal>
            <SectionHeading
              eyebrow="07 / Weekly Class Highlights"
              title={
                <>
                  Show Up. <span className="text-lime">Get After It.</span>
                </>
              }
              subtitle={`Over 33 sample class sessions across the week—from sunrise HIIT Burn to late-evening Core & Mobility. Today is ${today}.`}
              action={
                <PrimaryButton to="/schedule" variant="white" showArrow>
                  Open Full Schedule
                </PrimaryButton>
              }
            />
          </Reveal>

          <div className="mt-10">
            <Tabs
              ariaLabel="Select day to preview classes"
              variant="pills"
              tabs={DAYS_ORDER.map((d) => ({
                id: d,
                label: `${d.slice(0, 3)}${d === today ? " · Today" : ""}`,
                count: gymClasses.filter((c) => c.day === d).length,
              }))}
              activeTab={selectedDay}
              onChange={(id) => setSelectedDay(id as DayOfWeek)}
            />
          </div>

          <div className="mt-8 space-y-3.5">
            {dayClasses.map((cls) => (
              <ClassCard key={cls.id} gymClass={cls} />
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-sm border border-white/10 bg-graphite p-5">
            <div className="flex items-center gap-3 text-sm text-fog">
              <ShieldCheck className="h-5 w-5 shrink-0 text-lime" />
              <span>Bookings are simulated locally—try booking a spot and see it appear on your dashboard!</span>
            </div>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-wider text-lime hover:underline"
            >
              <LayoutDashboard className="h-4 w-4" /> View My Bookings
            </Link>
          </div>
        </div>
      </section>

      {/* 11. TESTIMONIALS (LIGHT CONTRAST) */}
      <section className="bg-bone bg-grid-light py-24 text-obsidian sm:py-32">
        <div className="container-forge">
          <Reveal>
            <SectionHeading
              light
              eyebrow="08 / Member Stories (Sample)"
              title="Real Talk. Sample Voices."
              subtitle="Illustrative member personas showing the kind of community story your gym brand can share. These quotes are demonstration content, not verified customer reviews."
              action={
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={prevTestimonials}
                    aria-label="Previous testimonials"
                    className="flex h-12 w-12 items-center justify-center rounded-sm border border-obsidian/25 text-obsidian transition-all hover:bg-obsidian hover:text-lime cursor-pointer"
                  >
                    <ArrowLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={nextTestimonials}
                    aria-label="Next testimonials"
                    className="flex h-12 w-12 items-center justify-center rounded-sm bg-obsidian text-white transition-all hover:bg-lime hover:text-obsidian cursor-pointer"
                  >
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </div>
              }
            />
          </Reveal>

          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            aria-label="Sample member testimonials carousel — swipe horizontally or use arrows"
            className="mt-14 flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 no-scrollbar"
          >
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="snap-start shrink-0 w-[86%] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                <TestimonialCard testimonial={t} light />
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-1.5">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  aria-label={`Go to testimonial ${i + 1} of ${testimonials.length}`}
                  onClick={() => goToDotSlide(i)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    activeSlide === i ? "w-8 bg-obsidian" : "w-2 bg-obsidian/25 hover:bg-obsidian/50"
                  }`}
                />
              ))}
            </div>
            <span className="font-mono text-[11px] text-obsidian/60">
              Swipe or use arrows · {String(activeSlide + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")} sample personas
            </span>
          </div>
        </div>
      </section>

      {/* 12. MOTIVATIONAL CTA */}
      <CtaBanner
        eyebrow="Your First Session Starts Here"
        title="The Iron Is Waiting."
        accentText="Are You In?"
        description="Explore memberships, browse 10 structured training programs, or jump straight into our weekly class timetable. Everything runs in an interactive demo built for you to test."
      />

    </>
  );
}
