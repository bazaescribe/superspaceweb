"use client";

import { useId, useState, type CSSProperties } from "react";
import { curveMonotoneX } from "@visx/curve";
import { LinePath } from "@visx/shape";
import { useCopy } from "@/i18n/copy";
import {
  contextScale,
  frontier,
  inferenceScenario,
  paretoFrontier,
  scenarioNote,
  scenarioTotals,
  seriesLabels,
  taskReliability,
} from "@/lib/editorial/research";
import { Bars, ChartFigure, Legend, Tabs, chartStyles as styles, seriesColor, useChartPlot } from "./primitives";

const margin = { top: 28, right: 24, bottom: 56, left: 56 };
const scale = (domain: [number, number], range: [number, number]) => (value: number) =>
  range[0] + ((value - domain[0]) / (domain[1] - domain[0])) * (range[1] - range[0]);
const compact = (value: number) => (value === 0 ? "0" : value >= 1000 ? `${value / 1000}k` : String(value));
const usd = (value: number) => `$${Math.round(value).toLocaleString("en-US")}`;

/** Accuracy against cost, with the efficiency frontier drawn through non-dominated points. */
export function FrontierChart() {
  const copy = useCopy();
  const { ref, width, entrance } = useChartPlot();
  const revealId = useId();
  const height = 300;
  const innerRight = width - margin.right;
  const x = scale([frontier.x.min, frontier.x.max], [margin.left, innerRight]);
  const y = scale([frontier.y.min, frontier.y.max], [height - margin.bottom, margin.top]);
  const all = frontier.series.flatMap((s) => s.points);
  const edge = paretoFrontier(all);
  const last = edge[edge.length - 1];
  // Past the last non-dominated point the frontier stays flat: no configuration improves on it.
  const frontierPath = [...edge, { x: frontier.x.max, y: last.y }];
  const summary = frontier.series
    .map((s) => `${copy(seriesLabels[s.key])}: ${s.points.map((p) => `$${p.x}, ${p.y}%`).join("; ")}`)
    .join(". ");

  return (
    <ChartFigure
      title={frontier.title}
      caption={frontier.caption}
      provenance={frontier.provenance}
      note={frontier.note}
      legend={<Legend series={frontier.series.map((s) => s.key)} />}
    >
      <div ref={ref} className={styles.plot} data-entrance={entrance}>
        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${copy(frontier.title)} ${summary}`}>
          {frontier.y.ticks.map((tick) => (
            <g key={tick}>
              <line className={styles.grid} x1={margin.left} x2={innerRight} y1={y(tick)} y2={y(tick)} />
              <text className={styles.tick} x={margin.left - 12} y={y(tick)} dy="0.32em" textAnchor="end">
                {tick}%
              </text>
            </g>
          ))}
          {frontier.x.ticks.map((tick) => (
            <text key={tick} className={styles.tick} x={x(tick)} y={height - margin.bottom + 20} textAnchor="middle">
              ${tick}
            </text>
          ))}
          <text className={styles.axisLabel} x={(margin.left + innerRight) / 2} y={height - 8} textAnchor="middle">
            {copy(frontier.x.label)}
          </text>
          <PlotReveal id={revealId} right={innerRight} height={height} />
          <g clipPath={"url(#" + revealId + ")"}>
            <LinePath
              data={frontierPath}
              x={(p) => x(p.x)}
              y={(p) => y(p.y)}
              curve={curveMonotoneX}
              stroke={seriesColor("superspace")}
              strokeWidth={1.5}
              strokeDasharray="3 4"
              fill="none"
            />
          </g>
          <text className={styles.annotation} x={innerRight} y={y(last.y) - 10} textAnchor="end">
            {copy(frontier.frontierLabel)}
          </text>
          {frontier.series.map((s) =>
            s.points.map((p) => (
              <circle
                key={s.key + "-" + p.x}
                className={styles.point}
                style={{ "--point-delay": Math.round((p.x / frontier.x.max) * 240) + "ms" } as CSSProperties}
                cx={x(p.x)}
                cy={y(p.y)}
                r={4}
                fill={seriesColor(s.key)}
              >
                <title>
                  {copy(seriesLabels[s.key])} · {"$" + p.x.toFixed(2)} · {p.y}%
                </title>
              </circle>
            )),
          )}
        </svg>
      </div>
    </ChartFigure>
  );
}

/** Reveal marks from left to right while keeping plotted values in place. */
function PlotReveal({ id, right, height }: { id: string; right: number; height: number }) {
  return (
    <defs>
      <clipPath id={id}>
        <rect className={styles.revealWindow} x={margin.left - 5} width={right - margin.left + 10} height={height} />
      </clipPath>
    </defs>
  );
}

// A shared dollar scale keeps widths comparable when the task-volume tab changes.
const scenarioMax = scenarioTotals(Math.max(...inferenceScenario.volumes)).max;
const percent = (value: number) => String(value) + "%";

/** Monthly spend by approach for a selectable task volume. */
export function InferenceScenarioChart() {
  const copy = useCopy();
  const [volume, setVolume] = useState(inferenceScenario.defaultVolume);
  const totals = scenarioTotals(volume);
  const label = (value: number) => (value >= 1_000_000 ? `${value / 1_000_000}M` : `${value / 1000}k`);
  return (
    <ChartFigure
      caption={inferenceScenario.caption}
      provenance={inferenceScenario.provenance}
      note={scenarioNote(volume)}
    >
      <Tabs
        label="Monthly tasks"
        options={inferenceScenario.volumes}
        value={volume}
        onChange={setVolume}
        format={label}
      />
      <div role="tabpanel" aria-live="polite">
        <Bars
          max={scenarioMax}
          formatScale={usd}
          rows={totals.rows.map((row) => ({ series: row.key, value: row.total, display: usd(row.total) }))}
        />
        <dl className={styles.metrics}>
          <div>
            <dt>{copy(inferenceScenario.savingsLabel)}</dt>
            <dd>{usd(totals.savings)}</dd>
          </div>
          <div>
            <dt>{copy(inferenceScenario.reductionLabel)}</dt>
            <dd>{Math.round(totals.reduction * 100)}%</dd>
          </div>
        </dl>
      </div>
    </ChartFigure>
  );
}

/** Input tokens per task as the number of objects grows. */
export function ContextScaleChart() {
  const copy = useCopy();
  const { ref, width, entrance } = useChartPlot();
  const revealId = useId();
  const height = 300;
  const innerRight = width - margin.right;
  const categories = contextScale.x.categories;
  const logX = scale(
    [Math.log10(categories[0]), Math.log10(categories[categories.length - 1])],
    [margin.left, innerRight],
  );
  const x = (objects: number) => logX(Math.log10(objects));
  const y = scale([contextScale.y.min, contextScale.y.max], [height - margin.bottom, margin.top]);
  const summary = contextScale.series
    .map(
      (s) =>
        `${copy(seriesLabels[s.key])}: ${s.values.map((value, index) => compact(categories[index]) + " → " + compact(value)).join(", ")}`,
    )
    .join(". ");
  return (
    <ChartFigure
      title={contextScale.title}
      caption={contextScale.caption}
      provenance={contextScale.provenance}
      note={contextScale.note}
      legend={<Legend series={contextScale.series.map((s) => s.key)} />}
    >
      <div ref={ref} className={styles.plot} data-entrance={entrance}>
        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${copy(contextScale.caption)}. ${summary}`}>
          {contextScale.y.ticks.map((tick) => (
            <g key={tick}>
              <line className={styles.grid} x1={margin.left} x2={innerRight} y1={y(tick)} y2={y(tick)} />
              <text className={styles.tick} x={margin.left - 12} y={y(tick)} dy="0.32em" textAnchor="end">
                {compact(tick)}
              </text>
            </g>
          ))}
          {categories.map((category) => (
            <text
              key={category}
              className={styles.tick}
              x={x(category)}
              y={height - margin.bottom + 20}
              textAnchor="middle"
            >
              {category >= 1000 ? `${category / 1000}K` : category}
            </text>
          ))}
          <text className={styles.axisLabel} x={(margin.left + innerRight) / 2} y={height - 8} textAnchor="middle">
            {copy(contextScale.x.label)}
          </text>
          <PlotReveal id={revealId} right={innerRight} height={height} />
          <g clipPath={"url(#" + revealId + ")"}>
            {contextScale.series.map((s) => (
              <g key={s.key}>
                <LinePath
                  data={s.values.map((value, index) => ({ objects: categories[index], value }))}
                  x={(p) => x(p.objects)}
                  y={(p) => y(p.value)}
                  stroke={seriesColor(s.key)}
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
                {s.values.map((value, index) => (
                  <circle
                    key={categories[index]}
                    cx={x(categories[index])}
                    cy={y(value)}
                    r={2.75}
                    fill={seriesColor(s.key)}
                    className={styles.sample}
                  >
                    <title>
                      {copy(seriesLabels[s.key])} · {compact(categories[index])} → {compact(value)}
                    </title>
                  </circle>
                ))}
              </g>
            ))}
          </g>
        </svg>
      </div>
    </ChartFigure>
  );
}

/** Success rate for one task category at a time. */
export function TaskReliabilityChart() {
  const [category, setCategory] = useState(taskReliability.categories[0].label);
  const current = taskReliability.categories.find((c) => c.label === category) ?? taskReliability.categories[0];
  return (
    <ChartFigure caption={taskReliability.caption} provenance={taskReliability.provenance} note={taskReliability.note}>
      <Tabs
        label="Task category"
        options={taskReliability.categories.map((c) => c.label)}
        value={category}
        onChange={setCategory}
      />
      <div role="tabpanel" aria-live="polite">
        <Bars
          max={100}
          formatScale={percent}
          rows={[
            { series: "tools", value: current.tools, display: `${current.tools}%` },
            { series: "superspace", value: current.superspace, display: `${current.superspace}%` },
          ]}
        />
      </div>
    </ChartFigure>
  );
}
