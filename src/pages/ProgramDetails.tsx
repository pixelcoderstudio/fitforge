import { useParams, Link } from "react-router-dom";
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  Dumbbell,
  Flame,
  Heart,
  Layers,
  RotateCcw,
  Share2,
  Calendar,
  Trophy,
} from "lucide-react";
import { programs, getProgramBySlug, getProgramById } from "../data/programs";
import { getTrainerById } from "../data/trainers";
import { useSEO } from "../hooks/useSEO";
import { useMember } from "../context/MemberContext";
import { useToast } from "../context/ToastContext";
import { ResponsiveImage } from "../components/common/ResponsiveImage";
import { PrimaryButton } from "../components/common/PrimaryButton";
import { SecondaryButton } from "../components/common/SecondaryButton";
import { TrainerCard } from "../components/cards/TrainerCard";
import { ProgramCard } from "../components/cards/ProgramCard";
import { EmptyState } from "../components/common/EmptyState";
import { SectionHeading } from "../components/common/SectionHeading";
import { difficultyColor } from "../utils/format";

export function ProgramDetails() {
  const { slug } = useParams<{ slug: string }>();
  const program = getProgramBySlug(slug || "");
  const { joinProgram, leaveProgram, isProgramJoined, toggleFavoriteProgram, isProgramFavorite } = useMember();
  const { showToast } = useToast();

  useSEO(
    program ? `${program.name} — Program Details` : "Program Not Found",
    program ? program.shortDescription : "Explore FitForge training programs."
  );

  if (!program) {
    return (
      <section className="flex min-h-[70vh] items-center bg-obsidian pt-24">
        <div className="container-forge">
          <EmptyState
            title="Program Not Found"
            description="This training program doesn't exist or may have been moved. Explore all 10 signature FitForge programs below."
            action={<PrimaryButton to="/programs" showArrow>Browse All Programs</PrimaryButton>}
          />
        </div>
      </section>
    );
  }

  const joined = isProgramJoined(program.id);
  const favorite = isProgramFavorite(program.id);
  const trainersList = program.trainerIds
    .map((id) => getTrainerById(id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
  const relatedPrograms = program.relatedIds
    .map((id) => getProgramById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .filter((p) => p.id !== program.id)
    .slice(0, 3);

  // Safety fallback for related programs
  while (relatedPrograms.length < 3) {
    const candidate = programs.find(
      (p) => !relatedPrograms.some((r) => r.id === p.id) && p.id !== program.id
    );
    if (!candidate) break;
    relatedPrograms.push(candidate);
  }

  const handleShare = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      showToast("success", "Link copied!", "Program link copied to your clipboard.");
    } catch {
      showToast("info", "Program URL", `Copy this link to share: ${url}`);
    }
  };

  return (
    <>
      {/* Program Banner */}
      <section className="relative flex min-h-[72vh] items-end overflow-hidden bg-obsidian pt-36 pb-16 sm:pt-44 sm:pb-20">
        <div className="absolute inset-0">
          <ResponsiveImage
            imageId={program.imageId}
            alt={program.imageAlt}
            priority
            className="h-full w-full"
            imgClassName="object-cover brightness-135 contrast-110"
            fallbackText={program.tagLabel}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(16,17,18,0.95) 0%, rgba(16,17,18,0.85) 36%, rgba(16,17,18,0.5) 65%, rgba(16,17,18,0.2) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(16,17,18,0.4) 0%, rgba(16,17,18,0) 28%, rgba(16,17,18,0) 62%, #101112 100%)",
            }}
          />
        </div>

        <div className="container-forge relative z-10">
          <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap items-center gap-2 text-xs text-fog">
            <Link to="/" className="hover:text-lime">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link to="/programs" className="hover:text-lime">Programs</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-white">{program.name}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-sm bg-lime px-3 py-1.5 font-heading text-xs font-bold uppercase tracking-[0.15em] text-obsidian">
              {program.tagLabel}
            </span>
            <span className={`rounded-sm border px-3 py-1 font-mono text-xs uppercase tracking-wider backdrop-blur ${difficultyColor(program.difficulty)}`}>
              {program.difficulty}
            </span>
            <span className="font-mono text-xs text-white/80">{program.programLength}</span>
          </div>

          <h1 className="mt-6 display-xl max-w-4xl text-white">{program.name}</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {program.shortDescription}
          </p>

          <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-white/15 bg-white/15 sm:grid-cols-4 max-w-4xl">
            {[
              { icon: Clock, label: "Session Duration", value: `${program.durationMinutes} min` },
              { icon: Layers, label: "Weekly Frequency", value: program.sessionsPerWeek.split("(")[0] },
              { icon: Flame, label: "Est. Energy Burn", value: program.caloriesBurnEstimate.split(" /")[0] },
              { icon: Trophy, label: "Level", value: program.difficulty },
            ].map((m) => {
              const Icon = m.icon;
              return (
                <div key={m.label} className="bg-obsidian/85 p-4 backdrop-blur sm:p-5">
                  <Icon className="h-5 w-5 text-lime" />
                  <p className="mt-2.5 font-heading text-base font-bold text-white sm:text-lg">{m.value}</p>
                  <p className="mt-0.5 text-[11px] text-fog">{m.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-obsidian py-20 sm:py-24">
        <div className="container-forge grid items-start gap-14 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_390px]">
          <div className="min-w-0 space-y-20">
            {/* Description */}
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-lime">Program Overview</p>
              <h2 className="mt-3 display-md text-white">What To Expect</h2>
              <p className="mt-6 text-base leading-relaxed text-fog sm:text-lg">{program.description}</p>

              <div className="mt-7 rounded-sm border-l-4 border-lime bg-graphite p-5">
                <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-white">Primary Training Focus</p>
                <p className="mt-1.5 text-base font-medium text-lime">{program.focus}</p>
              </div>
            </div>

            {/* Benefits */}
            <div>
              <h2 className="display-md text-white">Training Benefits</h2>
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {program.benefits.map((b, idx) => (
                  <div key={b} className="flex items-start gap-3.5 rounded-sm border border-white/10 bg-graphite p-5">
                    <span className="font-mono text-xs font-bold text-lime mt-0.5">0{idx + 1}</span>
                    <p className="text-sm leading-relaxed text-white/90">{b}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Sample Workout Structure */}
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-lime">Inside A Session</p>
              <h2 className="mt-3 display-md text-white">Sample Workout Structure</h2>
              <p className="mt-3 text-sm text-fog">
                A typical {program.durationMinutes}-minute session follows a coach-led flow from warm-up to cooldown.
              </p>

              <div className="mt-8 space-y-4">
                {program.workoutStructure.map((block, i) => (
                  <div key={block.phase} className="rounded-sm border border-white/10 bg-graphite p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-heading text-lg font-bold uppercase tracking-wide text-white sm:text-xl">
                        {block.phase}
                      </h3>
                      <span className="rounded-sm bg-lime/12 px-3 py-1 font-mono text-xs text-lime">{block.duration}</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-fog">{block.detail}</p>
                    {block.exercises && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {block.exercises.map((ex) => (
                          <span key={ex} className="rounded-sm border border-white/10 bg-obsidian px-3 py-1.5 text-xs text-white/85">
                            {ex}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="mt-4 h-1 w-full bg-white/5 overflow-hidden rounded-full" aria-hidden="true">
                      <div className="h-full bg-lime/60" style={{ width: `${Math.max(25, 100 - i * 20)}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weekly Schedule */}
            <div>
              <h2 className="display-md text-white">Weekly Training Schedule</h2>
              <p className="mt-3 text-sm text-fog">A sample week within the {program.name} program structure.</p>
              <div className="mt-7 divide-y divide-white/10 overflow-hidden rounded-sm border border-white/12 bg-graphite">
                {program.weeklySchedule.map((day) => (
                  <div key={day.day} className="grid grid-cols-1 gap-2 p-4 sm:grid-cols-[120px_1fr] sm:items-center sm:gap-6 sm:px-6 sm:py-4">
                    <span className="font-heading text-sm font-bold uppercase tracking-wider text-white">{day.day}</span>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className={`text-sm font-semibold ${day.isRest ? "text-fog" : "text-white"}`}>{day.focus}</p>
                        <p className="text-xs text-fog/85">{day.detail}</p>
                      </div>
                      {day.isRest && (
                        <span className="inline-flex items-center gap-1 rounded-sm bg-white/5 px-2 py-1 font-mono text-[10px] uppercase text-fog">
                          <RotateCcw className="h-3 w-3" /> Recovery
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Equipment */}
            <div>
              <h2 className="display-md text-white">Equipment Used</h2>
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {program.equipment.map((eq) => (
                  <div key={eq} className="flex items-center gap-3 rounded-sm border border-white/10 bg-graphite/60 px-4 py-3.5 text-sm text-white">
                    <Dumbbell className="h-4 w-4 shrink-0 text-lime" />
                    <span>{eq}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Coaches */}
            <div>
              <SectionHeading
                eyebrow="Coached By"
                title="Your Program Coaches"
                subtitle={`Coached by specialists in ${program.focus.toLowerCase()}.`}
              />
              <div className={`mt-8 grid gap-6 ${trainersList.length > 1 ? "sm:grid-cols-2" : "sm:grid-cols-1 max-w-md"}`}>
                {trainersList.map((t) => (
                  <TrainerCard key={t.id} trainer={t} />
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Join Sidebar */}
          <aside className="lg:sticky lg:top-32">
            <div className="rounded-sm border border-white/15 bg-graphite p-6 sm:p-7 shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-widest text-lime">FitForge Signature</span>
                <span className="font-mono text-[10px] text-fog">{program.difficulty}</span>
              </div>
              <h3 className="mt-3 font-heading text-2xl font-bold uppercase text-white">{program.name}</h3>

              <div className="mt-5 space-y-3 border-y border-white/10 py-5 text-xs text-white/85">
                <div className="flex items-center justify-between">
                  <span className="text-fog">Duration</span>
                  <span>{program.durationMinutes} min</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-fog">Frequency</span>
                  <span>{program.sessionsPerWeek}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-fog">Plan Structure</span>
                  <span className="text-right">{program.programLength}</span>
                </div>
              </div>

              <p className="mt-5 text-xs leading-relaxed text-fog">
                {joined ? (
                  <span className="flex items-start gap-2 text-lime">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    Saved to your demo Member Profile — view your active programs anytime on your dashboard.
                  </span>
                ) : (
                  "Click 'Join Program' to save this program to your demo member profile. Stored locally in this browser—no account needed."
                )}
              </p>

              <div className="mt-6 space-y-3">
                {joined ? (
                  <>
                    <PrimaryButton to="/dashboard" fullWidth showArrow>
                      View In Dashboard
                    </PrimaryButton>
                    <button
                      type="button"
                      onClick={() => leaveProgram(program.id)}
                      className="w-full rounded-sm border border-white/15 py-3 font-heading text-xs font-semibold uppercase tracking-wider text-fog transition-colors hover:border-red-400 hover:text-red-300 cursor-pointer"
                    >
                      Leave This Program
                    </button>
                  </>
                ) : (
                  <PrimaryButton onClick={() => joinProgram(program.id)} fullWidth size="lg">
                    Join Program
                  </PrimaryButton>
                )}

                <SecondaryButton
                  onClick={() => toggleFavoriteProgram(program.id)}
                  fullWidth
                  icon={<Heart className={`h-4 w-4 ${favorite ? "fill-lime text-lime" : ""}`} />}
                >
                  {favorite ? "Saved In Favorites" : "Save To Favorites"}
                </SecondaryButton>

                <SecondaryButton
                  onClick={handleShare}
                  fullWidth
                  size="sm"
                  icon={<Share2 className="h-3.5 w-3.5" />}
                >
                  Share Program Link
                </SecondaryButton>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <PrimaryButton to="/schedule" variant="white" fullWidth size="sm" icon={<Calendar className="h-3.5 w-3.5" />}>
                  Book A Class Instead
                </PrimaryButton>
                <p className="mt-3 text-center text-[11px] text-fog/75">Included with PRO & ELITE demo memberships</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related programs */}
      <section className="bg-[#141517] border-t border-white/10 py-24">
        <div className="container-forge">
          <SectionHeading
            eyebrow="Keep Exploring"
            title="Related Programs"
            action={<PrimaryButton to="/programs" variant="white" size="sm" showArrow>View All Programs</PrimaryButton>}
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPrograms.map((p) => (
              <ProgramCard key={p.id} program={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
