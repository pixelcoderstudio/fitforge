import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowUpRight,
  Calculator as CalcIcon,
  CheckCircle2,
  Flame,
  HeartPulse,
  Info,
  RotateCcw,
  Save,
} from "lucide-react";
import { useSEO } from "../hooks/useSEO";
import { PageHero } from "../components/common/PageHero";
import { FormInput } from "../components/common/FormInput";
import { PrimaryButton } from "../components/common/PrimaryButton";
import { Accordion } from "../components/common/Accordion";
import { useMember } from "../context/MemberContext";
import { useToast } from "../context/ToastContext";
import {
  ACTIVITY_LEVELS,
  GOALS,
  calculateFitness,
} from "../utils/calculator";
import type { ActivityLevelKey, CalculatorInputs, GoalKey } from "../types";
import { formatDate, pxImage } from "../utils/format";
import { getProgramBySlug } from "../data/programs";

const CALC_FAQS = [
  {
    question: "Why do you ask for biological sex?",
    answer:
      "The Mifflin-St Jeor equation includes a sex-specific constant (+5 for men, −161 for women) derived from population averages in metabolic rate research. The calculator needs this to estimate BMR accurately.",
  },
  {
    question: "What is BMI and what does it not tell me?",
    answer:
      "Body Mass Index (BMI) is weight in kilograms divided by height in meters squared. It is a general screening tool, not a measurement of body fat. It does not distinguish between muscle and fat mass, and may be less accurate for muscular athletes, older adults, and other groups.",
  },
  {
    question: "How is my daily calorie target calculated?",
    answer:
      "First, your Basal Metabolic Rate (BMR) is estimated with the Mifflin-St Jeor formula. Then BMR is multiplied by your activity factor to estimate Total Daily Energy Expenditure (TDEE, your maintenance calories). Finally, a goal modifier is applied—for fat loss (~18% deficit), muscle building (+300 kcal lean surplus), maintenance, or recomposition.",
  },
  {
    question: "Can I follow these calorie numbers as a diet plan?",
    answer:
      "No. These are general population estimates intended for educational purposes. Calorie needs vary individually. Always consult a doctor or registered dietitian for personalized nutrition advice, especially if you are pregnant, under 18, or have a medical condition.",
  },
];

export function Calculator() {
  useSEO(
    "Fitness Goal Calculator — BMI & Calorie Estimator",
    "Calculate your estimated BMI, BMI category, BMR and daily calorie needs with the Mifflin-St Jeor formula. Goal-based general guidance and fitness program recommendations."
  );

  const { saveCalculatorResult, state } = useMember();
  const { showToast } = useToast();

  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [sex, setSex] = useState<"male" | "female">("male");
  const [ageStr, setAgeStr] = useState("29");
  const [heightCmStr, setHeightCmStr] = useState("178");
  const [heightFtStr, setHeightFtStr] = useState("5");
  const [heightInStr, setHeightInStr] = useState("10");
  const [weightKgStr, setWeightKgStr] = useState("78");
  const [weightLbStr, setWeightLbStr] = useState("172");
  const [activityLevel, setActivityLevel] = useState<ActivityLevelKey>("moderate");
  const [goal, setGoal] = useState<GoalKey>("muscle");

  const [result, setResult] = useState<CalculatorInputs>(() => ({
    sex: "male",
    age: 29,
    heightCm: 178,
    weightKg: 78,
    activityLevel: "moderate",
    goal: "muscle",
  }));
  const computed = calculateFitness(result);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const parseAndValidate = (): { valid: boolean; inputs?: CalculatorInputs } => {
    const nextErrors: Record<string, string> = {};

    const age = Number(ageStr);
    if (!ageStr.trim() || Number.isNaN(age)) {
      nextErrors.age = "Please enter your age.";
    } else if (!Number.isInteger(age)) {
      nextErrors.age = "Age must be a whole number (years).";
    } else if (age < 15 || age > 85) {
      nextErrors.age = "Please enter an age between 15 and 85.";
    }

    let heightCm = 0;
    if (unit === "metric") {
      heightCm = Number(heightCmStr);
      if (!heightCmStr.trim() || Number.isNaN(heightCm)) {
        nextErrors.height = "Please enter your height in centimeters.";
      } else if (heightCm < 120 || heightCm > 230) {
        nextErrors.height = "Height must be between 120 and 230 cm.";
      }
    } else {
      const ft = Number(heightFtStr);
      const inch = Number(heightInStr);
      if (!heightFtStr.trim() || Number.isNaN(ft)) {
        nextErrors.heightFt = "Enter feet.";
      } else if (ft < 3 || ft > 7) {
        nextErrors.heightFt = "Feet must be between 3 and 7 ft.";
      }
      if (heightInStr.trim() === "" || Number.isNaN(inch) || inch < 0 || inch > 11.9) {
        nextErrors.heightIn = "Inches must be 0–11.9.";
      }
      if (!nextErrors.heightFt && !nextErrors.heightIn) {
        const totalInches = ft * 12 + inch;
        if (totalInches < 47.2 || totalInches > 90.6) {
          nextErrors.heightIn = "Height out of supported range (3'11\"–7'6\").";
        } else {
          heightCm = Number((totalInches * 2.54).toFixed(1));
        }
      }
    }

    let weightKg = 0;
    if (unit === "metric") {
      weightKg = Number(weightKgStr);
      if (!weightKgStr.trim() || Number.isNaN(weightKg)) {
        nextErrors.weight = "Please enter your weight in kilograms.";
      } else if (weightKg < 35 || weightKg > 250) {
        nextErrors.weight = "Weight must be between 35 and 250 kg.";
      }
    } else {
      const lb = Number(weightLbStr);
      if (!weightLbStr.trim() || Number.isNaN(lb)) {
        nextErrors.weight = "Please enter your weight in pounds.";
      } else if (lb < 77 || lb > 550) {
        nextErrors.weight = "Weight must be between 77 and 550 lb.";
      } else {
        weightKg = Number((lb * 0.45359237).toFixed(1));
      }
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return { valid: false };
    }

    return {
      valid: true,
      inputs: { sex, age, heightCm, weightKg, activityLevel, goal },
    };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSubmitted(true);
    const parsed = parseAndValidate();
    if (parsed.valid && parsed.inputs) {
      setResult(parsed.inputs);
      showToast(
        "success",
        "Estimates calculated!",
        "Your BMI and calorie estimates have been updated. Save them to your dashboard if you like."
      );
      // Scroll results into view on smaller viewports
      const el = document.getElementById("calculator-results");
      if (el && window.innerWidth < 1024) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const switchUnit = (next: "metric" | "imperial") => {
    if (next === unit) return;
    if (next === "imperial") {
      const cm = Number(heightCmStr) || 178;
      const totalIn = cm / 2.54;
      setHeightFtStr(String(Math.floor(totalIn / 12)));
      setHeightInStr(String(Number((totalIn % 12).toFixed(1))));
      const kg = Number(weightKgStr) || 78;
      setWeightLbStr(String(Math.round(kg * 2.20462)));
    } else {
      const ft = Number(heightFtStr) || 5;
      const inc = Number(heightInStr) || 0;
      setHeightCmStr(String(Math.round((ft * 12 + inc) * 2.54)));
      const lb = Number(weightLbStr) || 172;
      setWeightKgStr(String(Number((lb * 0.45359237).toFixed(1))));
    }
    setErrors({});
    setUnit(next);
  };

  const handleReset = () => {
    setUnit("metric");
    setSex("male");
    setAgeStr("29");
    setHeightCmStr("178");
    setHeightFtStr("5");
    setHeightInStr("10");
    setWeightKgStr("78");
    setWeightLbStr("172");
    setActivityLevel("moderate");
    setGoal("muscle");
    setErrors({});
    setResult({ sex: "male", age: 29, heightCm: 178, weightKg: 78, activityLevel: "moderate", goal: "muscle" });
  };

  // Live-updating display values from result state (recomputed whenever submitted valid or defaults)
  const bmi = computed.bmi;
  const bmiPos = Math.min(Math.max(((bmi - 14) / (38 - 14)) * 100, 1.5), 98.5);

  const recommendedProgram = getProgramBySlug(computed.recommendedProgramId);
  const actDetail = ACTIVITY_LEVELS.find((a) => a.value === result.activityLevel);
  const alreadySavedCalc =
    state.calculatorResult &&
    state.calculatorResult.age === computed.age &&
    state.calculatorResult.heightCm === computed.heightCm &&
    state.calculatorResult.weightKg === computed.weightKg &&
    state.calculatorResult.goal === computed.goal &&
    state.calculatorResult.targetCalories === computed.targetCalories;

  return (
    <>
      <PageHero
        eyebrow="Fitness Goal Calculator · Mifflin–St Jeor Formula"
        title={
          <>
            Know Your <span className="text-lime">Numbers.</span>
          </>
        }
        subtitle="Get a clear starting estimate of your Body Mass Index (BMI) and daily calorie needs, plus general training & lifestyle guidance tailored to your goal."
        imageId={35306851}
        imageAlt="Focused athlete taking a recovery break between sets in the gym"
        breadcrumbs={[{ label: "Fitness Goal Calculator" }]}
      />

      <section className="bg-bone bg-grid-light py-20 text-obsidian sm:py-28">
        <div className="container-forge">
          {/* Prominent disclaimer upfront */}
          <div className="mb-10 flex items-start gap-3.5 rounded-sm border border-obsidian/20 bg-white p-5">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-obsidian" />
            <p className="text-xs leading-relaxed text-obsidian/80 sm:text-sm">
              <strong>Educational estimates only.</strong> Results on this page are mathematical estimates—not medical advice, a diagnosis, or a personalized nutrition prescription. Consult a qualified healthcare professional or registered dietitian for individualized guidance.
            </p>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* FORM */}
            <div className="rounded-sm border border-obsidian/15 bg-white p-6 shadow-sm sm:p-9 lg:col-span-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-obsidian/60">Step 01</p>
                  <h2 className="mt-1 font-heading text-2xl font-bold uppercase text-obsidian">Your Details</h2>
                </div>
                <CalcIcon className="h-6 w-6 text-obsidian/60" />
              </div>

              {/* Quick presets */}
              <div className="mt-5">
                <span className="mb-2 block font-heading text-[11px] font-semibold uppercase tracking-[0.12em] text-obsidian/60">
                  One-Click Sample Presets
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "Desk Worker", age: "34", cm: "172", kg: "80", act: "light", goal: "lose", sex: "female" },
                    { label: "Muscle Builder", age: "26", cm: "182", kg: "88", act: "very", goal: "muscle", sex: "male" },
                    { label: "Cardio Enthusiast", age: "31", cm: "176", kg: "70", act: "very", goal: "maintain", sex: "female" },
                    { label: "New Starter", age: "42", cm: "169", kg: "85", act: "sedentary", goal: "recomp", sex: "male" },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setSex(preset.sex as "male" | "female");
                        setAgeStr(preset.age);
                        setHeightCmStr(preset.cm);
                        setWeightKgStr(preset.kg);
                        const totalIn = Number(preset.cm) / 2.54;
                        setHeightFtStr(String(Math.floor(totalIn / 12)));
                        setHeightInStr(String(Number((totalIn % 12).toFixed(1))));
                        setWeightLbStr(String(Math.round(Number(preset.kg) * 2.20462)));
                        setActivityLevel(preset.act as ActivityLevelKey);
                        setGoal(preset.goal as GoalKey);
                        setErrors({});
                        setResult({
                          sex: preset.sex as "male" | "female",
                          age: Number(preset.age),
                          heightCm: Number(preset.cm),
                          weightKg: Number(preset.kg),
                          activityLevel: preset.act as ActivityLevelKey,
                          goal: preset.goal as GoalKey,
                        });
                      }}
                      className="rounded-sm border border-obsidian/20 bg-bone px-2.5 py-1.5 font-heading text-[11px] font-semibold uppercase tracking-wide text-obsidian transition-colors hover:border-obsidian hover:bg-obsidian hover:text-white cursor-pointer"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Unit toggle */}
              <div className="mt-6">
                <span className="mb-2.5 block font-heading text-xs font-semibold uppercase tracking-[0.12em] text-obsidian">
                  Measurement Units
                </span>
                <div className="grid grid-cols-2 gap-2" role="group" aria-label="Unit system">
                  {(["metric", "imperial"] as const).map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => switchUnit(u)}
                      aria-pressed={unit === u}
                      className={`rounded-sm border py-2.5 font-heading text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                        unit === u ? "border-obsidian bg-obsidian text-white" : "border-obsidian/20 bg-white text-obsidian/70 hover:border-obsidian"
                      }`}
                    >
                      {u === "metric" ? "Metric (kg / cm)" : "Imperial (lb / ft)"}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                {/* Biological sex */}
                <div>
                  <span className="mb-2.5 block font-heading text-xs font-semibold uppercase tracking-[0.12em] text-obsidian">
                    Sex For Formula Constant <span className="text-red-600">*</span>
                  </span>
                  <div className="grid grid-cols-2 gap-2" role="group" aria-label="Biological sex">
                    {(["male", "female"] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSex(s)}
                        aria-pressed={sex === s}
                        className={`rounded-sm border py-3 font-heading text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                          sex === s ? "border-obsidian bg-obsidian text-white" : "border-obsidian/20 bg-white text-obsidian/70 hover:border-obsidian"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-obsidian/55">Used in the Mifflin-St Jeor formula (+5 / −161).</p>
                </div>

                <FormInput
                  theme="light"
                  label="Age (Years)"
                  type="number"
                  value={ageStr}
                  onChange={(v) => {
                    setAgeStr(v);
                    if (errors.age) setErrors((p) => ({ ...p, age: "" }));
                  }}
                  min={15}
                  max={85}
                  placeholder="e.g. 29"
                  error={errors.age}
                  hint="Supported range: 15–85 years"
                  required
                />

                {unit === "metric" ? (
                  <FormInput
                    theme="light"
                    label="Height (cm)"
                    type="number"
                    value={heightCmStr}
                    onChange={(v) => {
                      setHeightCmStr(v);
                      if (errors.height) setErrors((p) => ({ ...p, height: "" }));
                    }}
                    min={120}
                    max={230}
                    placeholder="e.g. 178"
                    error={errors.height}
                    required
                  />
                ) : (
                  <div>
                    <span className="mb-2.5 block font-heading text-xs font-semibold uppercase tracking-[0.12em] text-obsidian">
                      Height (Feet & Inches) <span className="text-red-600">*</span>
                    </span>
                    <div className="grid grid-cols-2 gap-3">
                      <FormInput
                        theme="light"
                        label="Feet (ft)"
                        hideLabel
                        type="number"
                        value={heightFtStr}
                        onChange={(v) => {
                          setHeightFtStr(v);
                          if (errors.heightFt) setErrors((p) => ({ ...p, heightFt: "" }));
                        }}
                        placeholder="5 ft"
                        error={errors.heightFt}
                      />
                      <FormInput
                        theme="light"
                        label="Inches (in)"
                        hideLabel
                        type="number"
                        value={heightInStr}
                        onChange={(v) => {
                          setHeightInStr(v);
                          if (errors.heightIn) setErrors((p) => ({ ...p, heightIn: "" }));
                        }}
                        placeholder="10 in"
                        error={errors.heightIn}
                      />
                    </div>
                    <p className="mt-2 font-heading text-[11px] text-obsidian/50">Left: Feet (ft) · Right: Inches (in)</p>
                  </div>
                )}

                <FormInput
                  theme="light"
                  label={unit === "metric" ? "Weight (kg)" : "Weight (lb)"}
                  type="number"
                  value={unit === "metric" ? weightKgStr : weightLbStr}
                  onChange={(v) => {
                    if (unit === "metric") setWeightKgStr(v);
                    else setWeightLbStr(v);
                    if (errors.weight) setErrors((p) => ({ ...p, weight: "" }));
                  }}
                  min={unit === "metric" ? 35 : 77}
                  max={unit === "metric" ? 250 : 550}
                  placeholder={unit === "metric" ? "e.g. 78" : "e.g. 172"}
                  error={errors.weight}
                  required
                />

                <FormInput
                  theme="light"
                  label="Activity Level"
                  value={activityLevel}
                  onChange={(v) => setActivityLevel(v as ActivityLevelKey)}
                  options={ACTIVITY_LEVELS.map((a) => ({
                    value: a.value,
                    label: `${a.label} (${a.factor}×)`,
                  }))}
                  hint={ACTIVITY_LEVELS.find((a) => a.value === activityLevel)?.description}
                  required
                />

                {/* Goal radio cards */}
                <div>
                  <span className="mb-3 block font-heading text-xs font-semibold uppercase tracking-[0.12em] text-obsidian">
                    Fitness Goal <span className="text-red-600">*</span>
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    {GOALS.map((g) => {
                      const active = goal === g.value;
                      return (
                        <label
                          key={g.value}
                          className={`flex cursor-pointer items-center justify-center rounded-sm border px-3 py-3.5 text-center font-heading text-xs font-bold uppercase tracking-wider transition-all ${
                            active
                              ? "border-obsidian bg-obsidian text-lime"
                              : "border-obsidian/20 bg-white text-obsidian hover:border-obsidian"
                          }`}
                        >
                          <input
                            type="radio"
                            name="fitnessGoal"
                            value={g.value}
                            checked={active}
                            onChange={() => setGoal(g.value)}
                            className="sr-only"
                          />
                          {g.label}
                        </label>
                      );
                    })}
                  </div>
                </div>

                {hasSubmitted && Object.values(errors).some(Boolean) && (
                  <div role="alert" className="rounded-sm border border-red-300 bg-red-50 p-3.5 text-xs font-medium text-red-700">
                    Please fix the highlighted fields above to update your estimates.
                  </div>
                )}

                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <div className="flex-1">
                    <PrimaryButton type="submit" variant="dark" fullWidth>
                      Calculate Estimates
                    </PrimaryButton>
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="Reset calculator to default values"
                    className="inline-flex items-center justify-center gap-2 rounded-sm border border-obsidian/25 px-5 py-3.5 font-heading text-xs font-bold uppercase tracking-wider text-obsidian transition-colors hover:bg-obsidian hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" /> Reset
                  </button>
                </div>
              </form>
            </div>

            {/* RESULTS */}
            <div id="calculator-results" className="scroll-mt-28 rounded-sm bg-obsidian p-6 text-white shadow-xl sm:p-9 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-lime">Estimated Results</p>
                  <h2 className="mt-1 font-heading text-2xl font-bold uppercase sm:text-3xl">Your Daily Overview</h2>
                </div>
                <span className="rounded-sm border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-fog">
                  {computed.goalLabel} Goal
                </span>
              </div>

              {/* BMI Card */}
              <div className="mt-8 rounded-sm border border-white/12 bg-graphite p-6 sm:p-7">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.18em] text-fog">
                      <HeartPulse className="h-4 w-4 text-lime" /> Body Mass Index (BMI)
                    </p>
                    <div className="mt-2 flex items-end gap-3">
                      <span className="font-heading text-6xl font-bold tracking-tight text-white sm:text-7xl">{bmi}</span>
                      <span className="pb-2 font-mono text-xs text-fog">kg/m²</span>
                    </div>
                  </div>
                  <span className="rounded-sm bg-lime px-4 py-2 font-heading text-sm font-bold uppercase tracking-wider text-obsidian">
                    {computed.bmiCategory}
                  </span>
                </div>

                {/* Visual BMI spectrum */}
                <div className="mt-8">
                  <div className="relative h-3 w-full">
                    <div className="flex h-full w-full overflow-hidden rounded-full gap-0.5">
                      <div className={`h-full transition-colors duration-500 ${bmi < 18.5 ? "bg-lime" : "bg-white/20"}`} style={{ width: "18.75%" }} />
                      <div className={`h-full transition-colors duration-500 ${bmi >= 18.5 && bmi < 25 ? "bg-lime" : "bg-white/35"}`} style={{ width: "27.08%" }} />
                      <div className={`h-full transition-colors duration-500 ${bmi >= 25 && bmi < 30 ? "bg-lime" : "bg-white/25"}`} style={{ width: "20.83%" }} />
                      <div className={`h-full transition-colors duration-500 ${bmi >= 30 ? "bg-lime" : "bg-white/20"}`} style={{ width: "33.34%" }} />
                    </div>
                    <div
                      className="absolute -top-1.5 h-6 w-1.5 -translate-x-1/2 rounded-full bg-white shadow-[0_0_0_3px_rgba(16,17,18,1)] transition-all duration-500"
                      style={{ left: `${bmiPos}%` }}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="relative mt-3 h-4 font-mono text-[10px] text-fog">
                    <span className="absolute left-0">14</span>
                    <span className="absolute left-[18.75%] -translate-x-1/2">18.5</span>
                    <span className="absolute left-[45.83%] -translate-x-1/2">25</span>
                    <span className="absolute left-[66.67%] -translate-x-1/2">30</span>
                    <span className="absolute right-0">38</span>
                  </div>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-fog">
                  BMI is a simple ratio of weight to height. It does not distinguish between muscle and fat—highly muscular individuals may fall into higher BMI categories despite low body fat.
                </p>
              </div>

              {/* Calories */}
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-sm border border-white/12 bg-graphite p-6">
                  <p className="font-mono text-xs uppercase tracking-wider text-fog">BMR (Basal Metabolic Rate)</p>
                  <p className="mt-3 font-heading text-4xl font-bold text-white">{computed.bmr.toLocaleString()}</p>
                  <p className="mt-2 text-xs text-fog">Calories burned at complete rest</p>
                </div>
                <div className="rounded-sm border border-white/12 bg-graphite p-6">
                  <p className="font-mono text-xs uppercase tracking-wider text-fog">TDEE (Maintenance)</p>
                  <p className="mt-3 font-heading text-4xl font-bold text-white">{computed.tdee.toLocaleString()}</p>
                  <p className="mt-2 text-xs text-fog">Activity factor: {computed.activityLabel}</p>
                </div>
              </div>

              {/* Daily target highlight */}
              <div className="mt-5 rounded-sm bg-lime p-6 text-obsidian sm:p-8 flex flex-wrap items-center justify-between gap-6">
                <div>
                  <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-obsidian/75">
                    Estimated Daily Calorie Target · {computed.goalLabel}
                  </p>
                  <div className="mt-2 flex items-end gap-2">
                    <span className="font-heading text-6xl font-bold tracking-[-0.04em] text-obsidian sm:text-7xl">
                      {computed.targetCalories.toLocaleString()}
                    </span>
                    <span className="pb-2 font-heading text-lg font-bold text-obsidian/75">kcal / day</span>
                  </div>
                </div>
                <div className="rounded-sm bg-obsidian px-4 py-3 text-right text-xs text-lime">
                  <p className="font-mono uppercase tracking-wider text-fog">Protein Guide</p>
                  <p className="mt-1 font-heading text-base font-bold text-white">{computed.proteinRange}/day</p>
                </div>
              </div>

              {/* Formula transparency */}
              <div className="mt-6 rounded-sm border border-white/12 bg-graphite/60 p-5">
                <p className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-lime">
                  Formula Used: Mifflin–St Jeor Equation
                </p>
                <p className="mt-2 font-mono text-[11px] leading-relaxed text-fog sm:text-xs">
                  BMR = 10 × {computed.weightKg} kg + 6.25 × {computed.heightCm} cm − 5 × {computed.age} years {computed.sex === "male" ? "+ 5 (male)" : "− 161 (female)"} ≈ {computed.bmr} kcal/day
                </p>
                <p className="mt-2 font-mono text-[11px] leading-relaxed text-fog sm:text-xs">
                  TDEE = BMR × {actDetail?.factor || 1.55} activity multiplier ≈ {computed.tdee} kcal/day
                </p>
              </div>

              {/* Goal-oriented general guidance */}
              <div className="mt-7">
                <h3 className="flex items-center gap-2 font-heading text-lg font-bold uppercase text-white">
                  <Flame className="h-5 w-5 text-lime" /> General Guidance For {computed.goalLabel}
                </h3>
                <ul className="mt-4 space-y-3">
                  {computed.guidance.map((g, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-white/85">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                      <span>{g}</span>
                    </li>
                  ))}
                </ul>

                {recommendedProgram && (
                  <Link
                    to={`/programs/${recommendedProgram.slug}`}
                    className="group mt-6 flex items-center justify-between gap-4 rounded-sm border border-lime/30 bg-lime/[0.06] p-4 transition-colors hover:bg-lime/10"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={pxImage(recommendedProgram.imageId, 200)}
                        alt={recommendedProgram.name}
                        loading="lazy"
                        className="hidden h-14 w-20 rounded-sm object-cover sm:block"
                      />
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-widest text-lime">Recommended Program</p>
                        <p className="font-heading text-lg font-bold uppercase text-white">{recommendedProgram.name}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-lime transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                )}
              </div>

              {/* Disclaimers */}
              <div className="mt-8 rounded-sm border border-amber-300/30 bg-amber-500/[0.07] p-5">
                <p className="flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-wider text-amber-200">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-amber-300" /> Important Disclaimers
                </p>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-xs leading-relaxed text-amber-100/85">
                  <li>These results are estimates, not medical advice, a diagnosis, or a clinical assessment.</li>
                  <li>Calorie estimates are not a personalized nutrition prescription and can vary by 15–25% in real life.</li>
                  <li>Seek professional guidance from a doctor or registered dietitian when appropriate—especially if you are pregnant, breastfeeding, under 18, managing a medical condition, or have a history of disordered eating.</li>
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <PrimaryButton
                  onClick={() => saveCalculatorResult(computed)}
                  icon={<Save className="h-4 w-4" />}
                >
                  {alreadySavedCalc ? "Saved To Dashboard ✓" : "Save Results To Dashboard"}
                </PrimaryButton>
                {state.calculatorResult && (
                  <p className="font-mono text-[11px] text-fog">
                    Last dashboard save: {formatDate(state.calculatorResult.calculatedAt)}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Calculator FAQs */}
          <div className="mt-24 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-obsidian/60">Understanding The Math</p>
              <h2 className="mt-3 font-heading text-3xl font-bold uppercase tracking-tight text-obsidian sm:text-4xl">
                Formula & Safety FAQs
              </h2>
            </div>
            <div className="lg:col-span-8">
              <Accordion items={CALC_FAQS} light defaultOpenIndex={0} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
