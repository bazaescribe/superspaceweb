/**
 * Superspace Intelligence page: fixed scenario inputs and the arithmetic behind every figure.
 *
 * The rates and ratios below are Superspace engineering hypotheses for an illustrative scenario.
 * They are not measured Superspace results and are not attributed to any publication.
 * Visitors control workload volume only; these inputs are constants on purpose.
 */
export const scenario = {
  /** Task success rate without shared operational context (hypothesis). */
  baselineSuccessRate: 0.75,
  /** Task success rate with shared operational context (hypothesis). */
  contextualSuccessRate: 0.95,
  /** Reduction in inference cost per attempt (hypothesis). */
  inferenceCostReduction: 0.6,
} as const;

/** Monthly task volumes a visitor can choose between. */
export const taskVolumes = [100, 250, 500, 1_000, 2_500, 5_000, 10_000, 25_000, 50_000, 100_000] as const;
export const defaultVolumeIndex = 3;

export function reliability(tasks: number) {
  const outcome = (rate: number) => ({
    rate,
    successful: tasks * rate,
    failed: tasks * (1 - rate),
  });
  const baseline = outcome(scenario.baselineSuccessRate);
  const contextual = outcome(scenario.contextualSuccessRate);
  return {
    tasks,
    baseline,
    contextual,
    /** How many times fewer tasks fail under the contextual rate. */
    failureRatio: baseline.failed / contextual.failed,
  };
}

/** Processing capacity for the same inference budget: 1 / (1 - reduction). */
export const capacityMultiplier = 1 / (1 - scenario.inferenceCostReduction);

export function efficiency(tasks: number) {
  /** Inference spend expressed in baseline task-units: one unit is one baseline attempt. */
  const baselineUnits = tasks;
  const contextualUnits = tasks * (1 - scenario.inferenceCostReduction);
  return {
    tasks,
    baselineUnits,
    contextualUnits,
    savedUnits: baselineUnits - contextualUnits,
    /** Tasks that the baseline budget can process at the reduced cost per attempt. */
    capacity: tasks * capacityMultiplier,
  };
}

/** Cost per successful task = cost per attempt / success rate. Baseline cost per attempt is 1. */
export function economics() {
  const baselineCost = 1 / scenario.baselineSuccessRate;
  const contextualCost = (1 - scenario.inferenceCostReduction) / scenario.contextualSuccessRate;
  const ratio = contextualCost / baselineCost;
  return {
    baselineCost,
    contextualCost,
    ratio,
    reduction: 1 - ratio,
    efficiency: 1 / ratio,
  };
}

/* Operational autonomy: an anonymized import operation with synthetic data and synthetic policies. */

export const syntheticPolicies = {
  storage: { freeDays: 7, warningDay: 5, dailyRate: 1_700, currency: "MXN" },
  demurrage: { freeDays: 20, warningDay: 17, dailyRate: 230, currency: "USD" },
} as const;

type Policy = (typeof syntheticPolicies)[keyof typeof syntheticPolicies];

/** Overdue from day N with zero excess days; charges accrue from day N + 1. */
export function accrual(day: number, policy: Policy) {
  const excessDays = Math.max(0, day - policy.freeDays);
  return {
    status: day >= policy.freeDays ? "overdue" : day >= policy.warningDay ? "approaching" : "within",
    excessDays,
    amount: excessDays * policy.dailyRate,
    currency: policy.currency,
  } as const;
}

export type Finding = "true" | "false" | "unknown";

export type ScenarioCase = {
  id: string;
  facts: string;
  rule: string;
  finding: Finding;
  detail: string;
  excessDays?: number;
  amount?: { value: number; currency: string };
};

const storageCase = accrual(10, syntheticPolicies.storage);
const demurrageCase = accrual(23, syntheticPolicies.demurrage);

export const scenarioCases: ScenarioCase[] = [
  {
    id: "CNT-1003",
    facts: "Declaration paid yesterday. No transfer recorded.",
    rule: "Dispatch appointment required",
    finding: "true",
    detail: "Transfer absent",
  },
  {
    id: "CNT-1005",
    facts: "Declaration paid yesterday. Appointment requested, not confirmed.",
    rule: "Dispatch appointment required",
    finding: "true",
    detail: "External response pending",
  },
  {
    id: "CNT-1006",
    facts: "Appointment confirmed. Transport coordinated.",
    rule: "Dispatch appointment required",
    finding: "false",
    detail: "No action needed",
  },
  {
    id: "CNT-1009",
    facts: "Day 10 at the terminal. 7 free storage days.",
    rule: "Storage overdue",
    finding: "true",
    detail: "Excess days",
    excessDays: storageCase.excessDays,
    amount: { value: storageCase.amount, currency: storageCase.currency },
  },
  {
    id: "CNT-1012",
    facts: "Delivered. Day 23 since arrival. 20 free equipment days.",
    rule: "Demurrage overdue",
    finding: "true",
    detail: "Excess days",
    excessDays: demurrageCase.excessDays,
    amount: { value: demurrageCase.amount, currency: demurrageCase.currency },
  },
  {
    id: "CNT-1016",
    facts: "Arrival time not recorded.",
    rule: "Storage overdue",
    finding: "unknown",
    detail: "Insufficient evidence",
  },
];

/* Research & Evidence: every entry was checked against its arXiv record. */

export type Publication = {
  id: string;
  title: string;
  authors: string;
  year: number;
  venue: string;
  url: string;
  finding: string;
  figures: { value: string; label: string }[];
  limitations: string[];
  connection: string;
};

export const publications: Publication[] = [
  {
    id: "sequeda-2023",
    title:
      "A Benchmark to Understand the Role of Knowledge Graphs on Large Language Model's Accuracy for Question Answering on Enterprise SQL Databases",
    authors: "Juan Sequeda, Dean Allemang, Bryon Jacob",
    year: 2023,
    venue: "arXiv:2311.07509",
    url: "https://arxiv.org/abs/2311.07509",
    finding:
      "GPT-4 answered enterprise questions far more accurately when they were posed over a knowledge graph that adds business context to the same SQL database.",
    figures: [
      { value: "16%", label: "Accuracy, zero-shot on SQL" },
      { value: "54%", label: "Accuracy over a knowledge graph" },
    ],
    limitations: [
      "One insurance schema and one model, GPT-4, with zero-shot prompts.",
      "Measures question answering, not the execution of operational tasks.",
    ],
    connection:
      "Superspace keeps business context in the operational model itself: object types, fields, relationships and lifecycles.",
  },
  {
    id: "allemang-2024",
    title: "Increasing the LLM Accuracy for Question Answering: Ontologies to the Rescue!",
    authors: "Dean Allemang, Juan Sequeda",
    year: 2024,
    venue: "arXiv:2405.11706",
    url: "https://arxiv.org/abs/2405.11706",
    finding:
      "Checking generated queries against the ontology, then repairing them, raised accuracy further and let the system answer “I don’t know” instead of guessing.",
    figures: [
      { value: "72%", label: "Accuracy, including 8% “I don’t know”" },
      { value: "20%", label: "Remaining error rate" },
    ],
    limitations: ["Same benchmark as the 2023 study, by two of its authors.", "One in five answers was still wrong."],
    connection:
      "Superspace evaluates rules against the model and returns Unknown when evidence is incomplete. Absence is never treated as zero.",
  },
  {
    id: "wu-2024",
    title: "StateFlow: Enhancing LLM Task-Solving through State-Driven Workflows",
    authors: "Yiran Wu, Tianwei Yue, Shaokun Zhang, Chi Wang, Qingyun Wu",
    year: 2024,
    venue: "arXiv:2403.11322",
    url: "https://arxiv.org/abs/2403.11322",
    finding:
      "Modeling a task as a state machine, with explicit states and transitions, gave higher success rates than ReAct at a fraction of the cost.",
    figures: [
      { value: "+13% / +28%", label: "Success rate vs. ReAct, InterCode SQL / ALFWorld" },
      { value: "5× / 3×", label: "Lower cost, same benchmarks" },
    ],
    limitations: [
      "Reported on two benchmarks, compared with ReAct.",
      "States describe the agent’s process, not a business record’s lifecycle.",
    ],
    connection:
      "In Superspace, state machines define how each business record may move. Actions are only available in the states that allow them.",
  },
  {
    id: "davletiyarov-2026",
    title: "Symbolic Separation: Grounding Deep Agents in Knowledge Graphs for Trustworthy Operational Data Analytics",
    authors: "Baibek Davletiyarov, Junaid Ahmed Khan, Andrea Bartolini",
    year: 2026,
    venue: "arXiv:2609.17107",
    url: "https://arxiv.org/abs/2609.17107",
    finding:
      "An agent that could only reach data through an ontology-constrained layer, with deterministic validation before execution, completed twice as many tasks and used fewer tokens.",
    figures: [
      { value: "43% → 86%", label: "End-to-end task success" },
      { value: "2.4×", label: "Lower token cost" },
    ],
    limitations: ["One domain: supercomputer telemetry.", "A single preprint version, published September 2026."],
    connection:
      "In Superspace, people and AI act only through governed actions. The server checks permissions and preconditions before anything runs.",
  },
];
