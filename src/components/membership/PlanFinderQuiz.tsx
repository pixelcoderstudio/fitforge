import { useState } from "react";
import { Sparkles, RotateCcw, ArrowRight, ArrowLeft } from "lucide-react";
import type { MembershipPlan } from "../../types";
import { PrimaryButton } from "../common/PrimaryButton";

interface PlanFinderQuizProps {
  onRevealPlan: (planId: MembershipPlan["id"]) => void;
}

interface Question {
  question: string;
  helper: string;
  options: { label: string; weight: { starter: number; pro: number; elite: number } }[];
}

const QUESTIONS: Question[] = [
  {
    question: "How often do you plan to train each week?",
    helper: "Be honest about your real schedule—not your New Year's resolution!",
    options: [
      {
        label: "1–2 days / week",
        weight: { starter: 3, pro: 1, elite: 0 },
      },
      {
        label: "3–4 days / week",
        weight: { starter: 1, pro: 3, elite: 1 },
      },
      {
        label: "5+ days / week",
        weight: { starter: 0, pro: 2, elite: 3 },
      },
    ],
  },
  {
    question: "What training style gets you excited?",
    helper: "We'll match your vibe to the right club access.",
    options: [
      {
        label: "Independent machines & basic weights",
        weight: { starter: 3, pro: 1, elite: 0 },
      },
      {
        label: "Energetic group classes & full gym zones",
        weight: { starter: 0, pro: 3, elite: 2 },
      },
      {
        label: "1-on-1 coaching focus & priority booking",
        weight: { starter: 0, pro: 1, elite: 4 },
      },
    ],
  },
  {
    question: "How important is recovery & extra support?",
    helper: "Think about what keeps you consistent after hard sessions.",
    options: [
      {
        label: "Just give me the gym & good equipment",
        weight: { starter: 3, pro: 0, elite: 0 },
      },
      {
        label: "Locker access & periodic assessments sound great",
        weight: { starter: 0, pro: 3, elite: 1 },
      },
      {
        label: "Essential — I want premium recovery & monthly PT consults",
        weight: { starter: 0, pro: 1, elite: 4 },
      },
    ],
  },
];

export function PlanFinderQuiz({ onRevealPlan }: PlanFinderQuizProps) {
  const [step, setStep] = useState(0); // 0, 1, 2 or 3 (done)
  const [history, setHistory] = useState<number[]>([]);
  const [scores, setScores] = useState({ starter: 0, pro: 0, elite: 0 });
  const [revealed, setRevealed] = useState(false);

  const winner: MembershipPlan["id"] =
    scores.elite >= scores.pro && scores.elite >= scores.starter
      ? "elite"
      : scores.pro >= scores.starter
      ? "pro"
      : "starter";

  const winnerMeta = {
    starter: {
      title: "STARTER Fits You Best",
      text: "You prefer training on your own schedule in the general training area and basic equipment. STARTER gives you solid gym access at the most budget-friendly sample rate—without paying for extras you won't use.",
    },
    pro: {
      title: "PRO Fits You Best",
      text: "You want full gym access plus unlimited group classes and tools to track progress. PRO is our most popular tier for a reason—it balances variety, structure, and locker convenience.",
    },
    elite: {
      title: "ELITE Fits You Best",
      text: "You train hard and value recovery, priority spots, and hands-on support. ELITE adds premium recovery facilities, personal training consultations (demo), and priority class booking to your week.",
    },
  }[winner];

  const handleSelect = (optIdx: number) => {
    const weights = QUESTIONS[step].options[optIdx].weight;
    setHistory((h) => [...h, optIdx]);
    const nextScores = {
      starter: scores.starter + weights.starter,
      pro: scores.pro + weights.pro,
      elite: scores.elite + weights.elite,
    };
    setScores(nextScores);
    setStep((s) => s + 1);
  };

  const handleBack = () => {
    if (step === 0) return;
    // Recompute scores from remaining history without last step
    const prevHistory = history.slice(0, -1);
    const nextScores = { starter: 0, pro: 0, elite: 0 };
    prevHistory.forEach((optIdx, qIdx) => {
      const w = QUESTIONS[qIdx].options[optIdx].weight;
      nextScores.starter += w.starter;
      nextScores.pro += w.pro;
      nextScores.elite += w.elite;
    });
    setScores(nextScores);
    setHistory(prevHistory);
    setStep(step - 1);
    setRevealed(false);
  };

  const handleReset = () => {
    setStep(0);
    setHistory([]);
    setScores({ starter: 0, pro: 0, elite: 0 });
    setRevealed(false);
  };

  return (
    <div className="overflow-hidden rounded-sm border border-lime/25 bg-gradient-to-br from-graphite via-graphite to-obsidian shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-5 sm:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-lime text-obsidian">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-heading text-lg font-bold uppercase tracking-wide text-white sm:text-xl">
              Plan Finder — 20-Second Fit Quiz
            </h2>
            <p className="text-xs text-fog">Answer 3 quick questions for a personalized demo recommendation.</p>
          </div>
        </div>

        {step < 3 ? (
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5" aria-label={`Question ${step + 1} of 3`}>
              {QUESTIONS.map((_, idx) => (
                <span
                  key={idx}
                  className={`h-2 w-8 rounded-full transition-colors ${idx <= step ? "bg-lime" : "bg-white/15"}`}
                />
              ))}
            </div>
            <span className="font-mono text-xs text-fog">{step + 1} / 3</span>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 px-3 py-2 font-heading text-[11px] font-semibold uppercase tracking-wider text-fog hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Retake Quiz
          </button>
        )}
      </div>

      <div className="p-6 sm:p-8">
        {step < 3 ? (
          <div key={step} className="animate-fade-in">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="font-heading text-2xl font-bold uppercase text-white sm:text-3xl">
                  {QUESTIONS[step].question}
                </h3>
                <p className="mt-2 text-sm text-fog">{QUESTIONS[step].helper}</p>
              </div>
              {step > 0 && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 px-3.5 py-2 text-xs font-semibold text-white hover:border-lime hover:text-lime cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Back
                </button>
              )}
            </div>

            <div className="mt-7 grid gap-3.5 md:grid-cols-3">
              {QUESTIONS[step].options.map((opt, idx) => {
                const selectedInHistory = history[step] === idx;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => handleSelect(idx)}
                    className={`group flex min-h-[92px] items-center justify-between gap-3 rounded-sm border p-5 text-left transition-all duration-200 cursor-pointer ${
                      selectedInHistory
                        ? "border-lime bg-lime/10"
                        : "border-white/12 bg-obsidian hover:-translate-y-0.5 hover:border-lime hover:bg-lime/5"
                    }`}
                  >
                    <span className="font-heading text-sm font-semibold leading-snug text-white">
                      {opt.label}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-lime transition-transform group-hover:translate-x-1" />
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="animate-fade-in grid items-center gap-8 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-lime">Recommended For You</p>
              <h3 className="mt-2 font-heading text-3xl font-bold uppercase text-white sm:text-4xl">
                {winnerMeta.title}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-fog sm:text-base">{winnerMeta.text}</p>
              <p className="mt-4 font-mono text-[11px] text-fog/70">
                Based on your answers (sample recommendation, not a contract or payment).
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:items-end">
              <div className="w-full lg:w-auto lg:min-w-[260px] space-y-3">
                <PrimaryButton
                  onClick={() => {
                    setRevealed(true);
                    onRevealPlan(winner);
                  }}
                  fullWidth
                  showArrow
                >
                  {revealed ? "Plan Highlighted Below ✓" : "Highlight This Plan"}
                </PrimaryButton>
                <p className="text-center text-[11px] text-fog lg:text-right">
                  Scrolls up to the recommended card with your match badge.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
