import type {
  ActivityLevelKey,
  CalculatorInputs,
  CalculatorResult,
  GoalKey,
} from "../types";

export const ACTIVITY_LEVELS: {
  value: ActivityLevelKey;
  label: string;
  factor: number;
  description: string;
}[] = [
  { value: "sedentary", label: "Sedentary", factor: 1.2, description: "Desk job, little structured exercise (0–1 sessions/week)" },
  { value: "light", label: "Lightly Active", factor: 1.375, description: "Light training 1–3 days per week" },
  { value: "moderate", label: "Moderately Active", factor: 1.55, description: "Moderate training 3–5 days per week" },
  { value: "very", label: "Very Active", factor: 1.725, description: "Hard training 6–7 days per week" },
  { value: "athlete", label: "Athlete / Very Intense", factor: 1.9, description: "Two-a-days or physically demanding job plus training" },
];

export const GOALS: { value: GoalKey; label: string; shortLabel: string }[] = [
  { value: "lose", label: "Lose Fat", shortLabel: "Fat Loss" },
  { value: "maintain", label: "Maintain Weight", shortLabel: "Maintenance" },
  { value: "muscle", label: "Build Muscle", shortLabel: "Muscle Gain" },
  { value: "recomp", label: "Body Recomposition", shortLabel: "Recomposition" },
];

export function getBmiCategory(bmi: number): string {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Healthy Weight Range";
  if (bmi < 30) return "Overweight Range";
  return "Obesity Range";
}

export function calculateFitness(inputs: CalculatorInputs): CalculatorResult {
  const { sex, age, heightCm, weightKg, activityLevel, goal } = inputs;

  // Mifflin-St Jeor Equation for Basal Metabolic Rate (BMR)
  const rawBmr =
    10 * weightKg +
    6.25 * heightCm -
    5 * age +
    (sex === "male" ? 5 : -161);

  const bmr = Math.round(rawBmr);
  const act = ACTIVITY_LEVELS.find((a) => a.value === activityLevel) || ACTIVITY_LEVELS[2];
  const tdee = Math.round(bmr * act.factor);
  const bmi = Number((weightKg / Math.pow(heightCm / 100, 2)).toFixed(1));
  const bmiCategory = getBmiCategory(bmi);

  // General safe minimum reference floors used for demo guidance
  const floor = sex === "male" ? 1500 : 1200;
  let rawTarget = tdee;
  if (goal === "lose") rawTarget = tdee * 0.82; // ~18% deficit
  if (goal === "muscle") rawTarget = tdee + 300; // lean surplus
  if (goal === "recomp") rawTarget = tdee - 100; // mild deficit for recomp

  const targetCalories = Math.max(Math.round(rawTarget / 10) * 10, floor);
  const roundedTdee = Math.round(tdee / 10) * 10;
  const roundedBmr = Math.round(bmr / 10) * 10;

  const goalObj = GOALS.find((g) => g.value === goal) || GOALS[1];
  const proteinMin = Math.round(weightKg * 1.6);
  const proteinMax = Math.round(weightKg * 2.0);

  const guidance: string[] = [];
  if (goal === "lose") {
    guidance.push(
      `A moderate calorie deficit (targeting roughly ${targetCalories.toLocaleString()} kcal/day vs. an estimated maintenance of ${roundedTdee.toLocaleString()} kcal) supports steady, sustainable fat loss rather than crash dieting.`
    );
    guidance.push(
      "Prioritize 2–4 sessions of resistance training per week to preserve lean muscle mass while losing weight."
    );
    guidance.push(
      "Aim for gradual progress of roughly 0.25–0.75 kg (0.5–1.5 lb) per week and adjust based on 3–4 weeks of trend data."
    );
  } else if (goal === "muscle") {
    guidance.push(
      `A modest calorie surplus around ${targetCalories.toLocaleString()} kcal/day (above your estimated maintenance of ${roundedTdee.toLocaleString()} kcal) supports lean muscle gain without unnecessary fat gain.`
    );
    guidance.push(
      "Focus on progressive overload with 3–5 strength or hypertrophy sessions weekly and 48 hours of recovery between training the same muscle group."
    );
    guidance.push("Track weekly performance on compound lifts; muscle gain is typically slow and steady.");
  } else if (goal === "recomp") {
    guidance.push(
      `Eating close to maintenance (~${targetCalories.toLocaleString()} kcal/day) while training with progressive resistance can support body recomposition—gaining strength and lean muscle while reducing fat gradually.`
    );
    guidance.push(
      "Keep protein intake toward the higher end of the general range and maintain consistent sleep and daily step counts."
    );
  } else {
    guidance.push(
      `Eating around your estimated maintenance level (~${targetCalories.toLocaleString()} kcal/day) helps support consistent energy, recovery, and performance.`
    );
    guidance.push(
      "Balance strength, conditioning, and mobility sessions across your week to maintain overall fitness."
    );
  }

  if (rawTarget < floor) {
    guidance.push(
      `Note: The estimate was kept at a general minimum reference floor of ${floor.toLocaleString()} kcal/day. Consult a qualified professional for individualized guidance.`
    );
  }

  const recommendedProgramId =
    goal === "lose"
      ? "weight-management"
      : goal === "muscle"
      ? "muscle-building"
      : goal === "recomp"
      ? "functional-fitness"
      : "strength-training";

  return {
    ...inputs,
    bmi,
    bmiCategory,
    bmr: roundedBmr,
    tdee: roundedTdee,
    targetCalories,
    activityLabel: act.label,
    goalLabel: goalObj.label,
    proteinRange: `${proteinMin}–${proteinMax} g`,
    guidance,
    recommendedProgramId,
    calculatedAt: new Date().toISOString(),
  };
}
