/**
 * Intelligence chart datasets. Every series here is illustrative or simulated,
 * never a measured result; `provenance` travels with the data so a chart can't
 * render values without saying what they are. Replace a dataset by swapping the
 * values below; the chart components read only these shapes.
 */
export type Provenance = "Illustrative" | "Simulated data";

export type SeriesKey = "superspace" | "rag" | "prompt" | "full" | "tools";

export const seriesLabels: Record<SeriesKey, string> = {
  superspace: "Superspace",
  rag: "RAG",
  prompt: "Prompt only",
  full: "Full context",
  tools: "LLM + Tools",
};

export type Point = { x: number; y: number };

/** 03 / Reliability (98:1347): decision accuracy against inference cost. */
export const frontier = {
  title: "The operational intelligence frontier.",
  caption: "Decision accuracy vs. cost per 1,000 tasks",
  provenance: "Illustrative" as Provenance,
  x: { label: "Inference cost (USD)", min: 0, max: 25, ticks: [0, 5, 10, 15, 20, 25], format: "usd" as const },
  y: { min: 50, max: 100, ticks: [50, 60, 70, 80, 90, 100], format: "percent" as const },
  frontierLabel: "Efficiency frontier",
  series: [
    {
      key: "superspace" as const,
      points: [
        { x: 1.2, y: 90 },
        { x: 3.4, y: 96 },
        { x: 6.8, y: 98.3 },
      ],
    },
    {
      key: "rag" as const,
      points: [
        { x: 2.2, y: 76.3 },
        { x: 7.2, y: 82.8 },
        { x: 13.2, y: 88.8 },
        { x: 23.2, y: 94.2 },
      ],
    },
    {
      key: "prompt" as const,
      points: [
        { x: 3.6, y: 60.5 },
        { x: 9.2, y: 70.8 },
        { x: 15.2, y: 79.6 },
        { x: 21.2, y: 85.4 },
      ],
    },
  ],
  note: "Hypothetical configurations. The dashed curve connects the most efficient illustrated points as a visual guide.",
};

/** Points no other point beats on both cost (lower) and accuracy (higher), cheapest first. */
export function paretoFrontier(points: Point[]): Point[] {
  const sorted = [...points].sort((a, b) => a.x - b.x || b.y - a.y);
  const result: Point[] = [];
  for (const point of sorted) if (!result.length || point.y > result[result.length - 1].y) result.push(point);
  return result;
}

/** Frame 126 (132:924): monthly inference spend for a chosen task volume. */
export const inferenceScenario = {
  caption: "Estimated monthly inference expenditure per number of tasks",
  provenance: "Illustrative" as Provenance,
  volumes: [10_000, 100_000, 1_000_000],
  defaultVolume: 100_000,
  /** Assumed USD cost per attempted task. */
  costPerAttempt: [
    { key: "full" as const, value: 0.018 },
    { key: "rag" as const, value: 0.006 },
    { key: "superspace" as const, value: 0.0018 },
  ],
  savingsLabel: "Illustrative monthly savings",
  reductionLabel: "Cost reduction",
};

export function scenarioTotals(volume: number) {
  const rows = inferenceScenario.costPerAttempt.map(({ key, value }) => ({ key, total: value * volume }));
  const baseline = rows[0].total;
  const superspace = rows[rows.length - 1].total;
  return { rows, max: baseline, savings: baseline - superspace, reduction: 1 - superspace / baseline };
}

export function scenarioNote(volume: number) {
  const [full, rag, superspace] = inferenceScenario.costPerAttempt.map((c) => c.value);
  return `${volume.toLocaleString("en-US")} attempted tasks; assumed cost per attempt: $${full} full context, $${rag} RAG, $${superspace} Superspace. Inference only; not measured.`;
}

/** 04 / Inference efficiency (98:1576): input tokens as the organization grows. */
export const contextScale = {
  title: "More operations. Less noise.",
  caption: "Input tokens per operational task",
  provenance: "Simulated data" as Provenance,
  x: { label: "Number of objects in the organization (log scale)", categories: [100, 500, 1_000, 5_000, 10_000] },
  y: { min: 0, max: 100_000, ticks: [0, 25_000, 50_000, 75_000, 100_000] },
  series: [
    { key: "superspace" as const, values: [1_000, 1_100, 1_200, 1_400, 1_500] },
    { key: "rag" as const, values: [2_000, 2_800, 3_500, 5_000, 6_500] },
    { key: "full" as const, values: [3_500, 11_000, 24_000, 58_000, 96_000] },
  ],
  note: "Hypothesis: context needs depend on task complexity, not simply organization size. Benchmark pending.",
};

/** 03 / Reliability (132:1047): success rate by task category. */
export const taskReliability = {
  caption: "Successful outcomes across task categories",
  provenance: "Illustrative" as Provenance,
  categories: [
    { label: "Exception detection", tools: 78, superspace: 96 },
    { label: "Relationship reasoning", tools: 63, superspace: 94 },
    { label: "Policy compliance", tools: 73, superspace: 98 },
    { label: "State transitions", tools: 81, superspace: 99 },
    { label: "Missing information", tools: 57, superspace: 91 },
  ],
  note: "Hypothetical category-level success rates. Decision quality and kernel enforcement will be evaluated independently.",
};

/** Research tiles under the reliability charts. */
export const research = [
  {
    title: "Symbolic Separation",
    text: "Structured reasoning and task execution.",
    meta: "Research",
    href: "https://arxiv.org/abs/2609.17107",
  },
  // The design names UniDataAgent, but no publication record exists in the repository yet.
  { title: "UniDataAgent", text: "Contextualized access to operational data.", meta: "Research" },
];

/** Model independence (98:1148). Order follows the Figma grid, row by row. */
export const providers = [
  { name: "ChatGPT", file: "chatgpt", width: 129, height: 32 },
  { name: "Claude", file: "claude", width: 120, height: 25 },
  { name: "Gemini", file: "gemini", width: 106, height: 24 },
  { name: "Grok", file: "grok", width: 85, height: 32 },
  { name: "Amazon", file: "amazon", width: 79, height: 24 },
  { name: "Meta", file: "meta", width: 101, height: 20 },
  { name: "DeepSeek", file: "deepseek", width: 123, height: 26 },
  { name: "Qwen", file: "qwen", width: 98, height: 28 },
  { name: "Mistral AI", file: "mistral", width: 82, height: 28 },
  { name: "MiniMax", file: "minimax", width: 95, height: 29 },
];
