import Image from "next/image";
import { useCopy } from "@/i18n/copy";
import {
  inferenceRates,
  inferenceReduction,
  inferenceSpend,
  inferenceWeeks,
  type InferenceSetup,
} from "@/lib/intelligence-model";
import { AnimatedCostPlot } from "./animated-cost-plot";
import { AnimatedMetric } from "./animated-metric";
import styles from "./intelligence.module.css";

const series = [
  { key: "full", name: "Full context", dash: "" },
  { key: "rag", name: "RAG", dash: "7 4" },
  { key: "superspace", name: "Superspace", dash: "2 3" },
] as const;
const ticks = [2000, 1500, 1000, 500, 0];
const lastWeek = inferenceWeeks[inferenceWeeks.length - 1];
const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const volume = (attempts: number) => (attempts ? `${attempts / 1000}k` : "0");
const assumption = (setup: InferenceSetup) => `$${inferenceRates[setup] / 10_000}`;

export function InferenceChart() {
  const copy = useCopy();
  const savings = [
    {
      value: inferenceSpend("full", lastWeek.attempts) - inferenceSpend("superspace", lastWeek.attempts),
      format: "dollars",
      description: copy("in inference savings per {volume} attempts vs. full context prompting.").replace(
        "{volume}",
        volume(lastWeek.attempts),
      ),
    },
    {
      value: inferenceReduction("full"),
      format: "percent",
      description: "lower inference cost per attempt vs. full context prompting.",
    },
    { value: inferenceReduction("rag"), format: "percent", description: "lower inference cost per attempt vs. RAG." },
  ] as const;

  return (
    <>
      <ul className={styles.savings}>
        {savings.map((metric, index) => (
          <li key={metric.description}>
            <AnimatedMetric
              {...metric}
              description={copy(metric.description)}
              label={copy("Modeled")}
              delay={index * 0.07}
            />
          </li>
        ))}
      </ul>
      <figure className={styles.costFigure} aria-labelledby="inference-chart-caption">
        <div className={styles.chart} aria-hidden="true">
          <div className={styles.plot}>
            <div className={styles.grid}>
              {ticks.map((tick) => (
                <span key={tick} />
              ))}
            </div>
            <AnimatedCostPlot>
              <svg viewBox="0 0 1000 300" preserveAspectRatio="none" focusable="false">
                {series.map(({ key, dash }) => (
                  <polyline
                    key={key}
                    data-series={key}
                    points={inferenceWeeks
                      .map(
                        ({ attempts }, index) =>
                          `${(1000 * index) / (inferenceWeeks.length - 1)},${300 * (1 - inferenceSpend(key, attempts) / ticks[0])}`,
                      )
                      .join(" ")}
                    fill="none"
                    strokeDasharray={dash}
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
              </svg>
            </AnimatedCostPlot>
          </div>
          <div className={styles.yAxis}>
            {ticks.map((tick) => (
              <span key={tick}>{dollars.format(tick)}</span>
            ))}
          </div>
          <div className={styles.xAxis}>
            {inferenceWeeks.map(({ label, attempts }) => (
              <span key={copy(label)}>
                {copy(label)}
                <span className={styles.axisSeparator}> · </span>
                <span>{volume(attempts)}</span>
              </span>
            ))}
          </div>
        </div>
        <ul className={styles.legend} aria-label={copy("Final cumulative spend by series")}>
          {[...series].reverse().map(({ key, name }) => (
            <li key={key}>
              <i data-series={key} aria-hidden="true" />
              {key === "superspace" ? (
                <Image src="/assets/intelligence/superspace-legend.svg" alt={copy(name)} width={90} height={12} />
              ) : (
                copy(name)
              )}{" "}
              <strong>{dollars.format(inferenceSpend(key, lastWeek.attempts))}</strong>
            </li>
          ))}
        </ul>
        <figcaption id="inference-chart-caption">
          {copy("Illustrative cumulative inference spend (USD)")}
          <br />
          {copy(
            "Same cumulative task volume for all three setups. Assumed cost per attempt: {full} for full context, {rag} for RAG, and {superspace} for Superspace.",
          )
            .replace("{full}", assumption("full"))
            .replace("{rag}", assumption("rag"))
            .replace("{superspace}", assumption("superspace"))}
        </figcaption>
        <details className={styles.chartData}>
          <summary>{copy("View chart data")}</summary>
          <table>
            <caption>{copy("Cumulative inference spend (USD) by week")}</caption>
            <thead>
              <tr>
                <th scope="col">{copy("Week")}</th>
                <th scope="col">{copy("Attempts")}</th>
                {series.map(({ key, name }) => (
                  <th key={key} scope="col">
                    {copy(name)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {inferenceWeeks.map(({ label, attempts }) => (
                <tr key={copy(label)}>
                  <th scope="row">{copy(label)}</th>
                  <td>{volume(attempts)}</td>
                  {series.map(({ key }) => (
                    <td key={key}>{dollars.format(inferenceSpend(key, attempts))}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      </figure>
    </>
  );
}
