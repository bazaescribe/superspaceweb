type SuccessRates = { superspace: number; baseline: number };

// Illustrative task success rates from the previous Intelligence iteration.
export const reliabilityCategories: { label: string; rates: SuccessRates }[] = [
  { label: "Relationship reasoning", rates: { superspace: 94, baseline: 63 } },
  { label: "Exception detection", rates: { superspace: 96, baseline: 78 } },
  { label: "Policy compliance", rates: { superspace: 98, baseline: 73 } },
  { label: "State transitions", rates: { superspace: 99, baseline: 81 } },
  { label: "Missing information", rates: { superspace: 91, baseline: 57 } },
];

export function failureComparison(rates: SuccessRates) {
  const superspace = 100 - rates.superspace;
  const baseline = 100 - rates.baseline;

  if (superspace === 0 && baseline === 0) return { description: "No failures in either setup" };
  if (superspace === baseline) return { description: "Same failure rate" };
  if (superspace > baseline) {
    return { description: `Superspace: ${superspace}% failure rate. LLM + Tools: ${baseline}% failure rate.` };
  }
  if (superspace === 0) return { value: "0%", description: "failure rate" };
  return { value: `${(baseline / superspace).toFixed(1)}x`, description: "fewer failures" };
}

export const inferenceWeeks = [
  { label: "Start", attempts: 0 },
  { label: "Week 1", attempts: 10_000 },
  { label: "Week 2", attempts: 45_000 },
  { label: "Week 3", attempts: 60_000 },
  { label: "Week 4", attempts: 100_000 },
];

// Rates in ten-thousandths of one USD, keeping the input precision exact.
export const inferenceRates = { full: 180, rag: 60, superspace: 18 };
export type InferenceSetup = keyof typeof inferenceRates;

export function inferenceSpend(setup: InferenceSetup, attempts: number) {
  return (inferenceRates[setup] * attempts) / 10_000;
}

export function inferenceReduction(baseline: Exclude<InferenceSetup, "superspace">) {
  return 1 - inferenceRates.superspace / inferenceRates[baseline];
}
