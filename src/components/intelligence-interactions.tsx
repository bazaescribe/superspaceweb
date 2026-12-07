"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { motion } from "motion/react";
import { useLocale } from "next-intl";
import { useCopy } from "@/i18n/copy";
import { useScrollEntrance } from "@/hooks/use-scroll-entrance";
import {
  capacityMultiplier,
  defaultVolumeIndex,
  efficiency,
  reliability,
  scenario,
  scenarioCases,
  taskVolumes,
} from "@/lib/intelligence";
import deployment from "@/app/[locale]/how-it-works/deployment.module.css";
import styles from "@/app/[locale]/intelligence/intelligence.module.css";

const ease = [0.22, 0.86, 0.24, 1] as const;
const highlight = "#5c10e8";
const neutral = "rgb(255 255 255 / 0.28)";

function useFormat() {
  const locale = useLocale() === "es" ? "es-MX" : "en-US";
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
  const percent = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 0 });
  const money = (value: number, currency: string) =>
    new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 }).format(value);
  const multiple = (value: number) => `${new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(value)}×`;
  return { number: (v: number) => number.format(v), percent: (v: number) => percent.format(v), money, multiple };
}

function VolumeControl({ index, onChange }: { index: number; onChange: (index: number) => void }) {
  const localizeCopy = useCopy();
  const format = useFormat();
  const id = useId();
  const value = format.number(taskVolumes[index]);
  return (
    <div className={styles.volume}>
      <label htmlFor={id}>{localizeCopy("Tasks per month")}</label>
      <output htmlFor={id} aria-live="polite">
        {value}
      </output>
      <input
        id={id}
        type="range"
        min={0}
        max={taskVolumes.length - 1}
        step={1}
        value={index}
        aria-valuetext={`${value} ${localizeCopy("tasks per month")}`}
        onChange={(event) => onChange(Number(event.target.value))}
      />
      <div className={styles.volumeScale} aria-hidden="true">
        <span>{format.number(taskVolumes[0])}</span>
        <span>{format.number(taskVolumes[taskVolumes.length - 1])}</span>
      </div>
    </div>
  );
}

function Bar({ share, color, delay = 0 }: { share: number; color: string; delay?: number }) {
  const { ref, entered, reducedMotion } = useScrollEntrance<HTMLDivElement>();
  return (
    <div ref={ref} className={deployment.barTrack} aria-hidden="true">
      <motion.div
        className={deployment.barFill}
        style={{ backgroundColor: color }}
        initial={reducedMotion ? false : { width: "0%" }}
        animate={{ width: entered ? `${Math.min(1, share) * 100}%` : "0%" }}
        transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : delay, ease }}
      />
    </div>
  );
}

/** Section 2: fixed success rates, visitor-controlled volume. */
export function ReliabilityVolume() {
  const localizeCopy = useCopy();
  const format = useFormat();
  const [index, setIndex] = useState(defaultVolumeIndex);
  const result = reliability(taskVolumes[index]);
  const rows = [
    { label: "Without shared operational context", outcome: result.baseline, color: neutral },
    { label: "With shared operational context", outcome: result.contextual, color: highlight },
  ];
  return (
    <figure className={styles.interaction}>
      <div className={deployment.chart}>
        <div className={styles.controlColumn}>
          <VolumeControl index={index} onChange={setIndex} />
          <p className={styles.result}>
            <strong>{format.multiple(result.failureRatio)}</strong>
            {localizeCopy("fewer failed tasks at the same volume.")}
          </p>
        </div>
        <div className={deployment.bars}>
          {rows.map((row, i) => (
            <div key={row.label} className={deployment.barRow}>
              <span className={styles.barLabel}>
                {localizeCopy(row.label)}
                <span>
                  {format.percent(row.outcome.rate)} {localizeCopy("success rate")}
                </span>
              </span>
              <Bar share={row.outcome.rate} color={row.color} delay={i * 0.07} />
              <dl className={styles.figures}>
                <div>
                  <dt>{localizeCopy("Completed correctly")}</dt>
                  <dd>{format.number(row.outcome.successful)}</dd>
                </div>
                <div>
                  <dt>{localizeCopy("Need correction or review")}</dt>
                  <dd>{format.number(row.outcome.failed)}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </div>
      <figcaption className={deployment.disclaimer}>
        {localizeCopy(
          "Hypothetical scenario. The 75% and 95% success rates are fixed Superspace engineering hypotheses, not measured Superspace results or findings from a specific publication. You control volume only.",
        )}
      </figcaption>
    </figure>
  );
}

/** Section 3: fixed cost reduction, visitor-controlled volume. */
export function EfficiencyVolume() {
  const localizeCopy = useCopy();
  const format = useFormat();
  const [index, setIndex] = useState(defaultVolumeIndex);
  const result = efficiency(taskVolumes[index]);
  return (
    <figure className={styles.interaction}>
      <div className={deployment.chart}>
        <div className={styles.controlColumn}>
          <VolumeControl index={index} onChange={setIndex} />
          <p className={styles.result}>
            <strong>{format.number(result.capacity)}</strong>
            {localizeCopy("tasks for the same inference budget.")}
          </p>
        </div>
        <div className={deployment.bars}>
          <div className={deployment.barRow}>
            <span className={styles.barLabel}>{localizeCopy("Inference spend for this volume")}</span>
            <div className={styles.pair}>
              <span>{localizeCopy("Baseline")}</span>
              <Bar share={1} color={neutral} />
              <span className={styles.value}>{format.number(result.baselineUnits)}</span>
              <span>{localizeCopy("With context")}</span>
              <Bar share={1 - scenario.inferenceCostReduction} color={highlight} delay={0.07} />
              <span className={styles.value}>{format.number(result.contextualUnits)}</span>
            </div>
          </div>
          <div className={deployment.barRow}>
            <span className={styles.barLabel}>{localizeCopy("Tasks processed with the baseline budget")}</span>
            <div className={styles.pair}>
              <span>{localizeCopy("Baseline")}</span>
              <Bar share={1 / capacityMultiplier} color={neutral} />
              <span className={styles.value}>{format.number(result.tasks)}</span>
              <span>{localizeCopy("With context")}</span>
              <Bar share={1} color={highlight} delay={0.07} />
              <span className={styles.value}>{format.number(result.capacity)}</span>
            </div>
          </div>
        </div>
      </div>
      <figcaption className={deployment.disclaimer}>
        {localizeCopy(
          "Hypothetical scenario. Spend is shown in baseline task-units, where one unit is the inference cost of one baseline attempt. The 60% reduction is a fixed Superspace engineering hypothesis; 2.5× capacity follows from it (1 ÷ 0.4). Excludes infrastructure, implementation and human review.",
        )}
      </figcaption>
    </figure>
  );
}

const findingTone = { true: "warning", false: "positive", unknown: "neutral" } as const;
const findingLabel = { true: "Finding", false: "No finding", unknown: "Unknown" } as const;

/** Section 7: deterministic evaluation of a synthetic import operation, and the bounded role AI could play. */
export function OperationalScenario() {
  const localizeCopy = useCopy();
  const format = useFormat();
  const id = useId();
  const [selected, setSelected] = useState(0);
  const tabs = ["Deterministic evaluation", "Potential AI assistance"];
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const step = event.key === "ArrowLeft" ? tabs.length - 1 : 1;
    const next = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : (index + step) % tabs.length;
    setSelected(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  }
  return (
    <div>
      <div role="tablist" aria-label={localizeCopy("Operational autonomy scenario")} className={deployment.tabs}>
        {tabs.map((tab, index) => (
          <button
            key={tab}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={selected === index}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => navigate(event, index)}
          >
            {localizeCopy(tab)}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`${id}-panel-0`}
        aria-labelledby={`${id}-tab-0`}
        hidden={selected !== 0}
        tabIndex={0}
        className={styles.tabPanel}
      >
        <div
          className={deployment.tableScroll}
          role="region"
          aria-label={localizeCopy("Synthetic containers")}
          tabIndex={0}
        >
          <table className={`${deployment.table} ${styles.scenarioTable}`}>
            <thead>
              <tr>
                <th scope="col">{localizeCopy("Container")}</th>
                <th scope="col">{localizeCopy("Recorded facts")}</th>
                <th scope="col">{localizeCopy("Rule")}</th>
                <th scope="col">{localizeCopy("Result")}</th>
                <th scope="col">{localizeCopy("Evidence")}</th>
              </tr>
            </thead>
            <tbody>
              {scenarioCases.map((item) => (
                <tr key={item.id}>
                  <th scope="row">{item.id}</th>
                  <td>{localizeCopy(item.facts)}</td>
                  <td>{localizeCopy(item.rule)}</td>
                  <td>
                    <span
                      className={`${deployment.tag} ${item.finding === "unknown" ? styles.unknownTag : ""}`}
                      data-tone={findingTone[item.finding]}
                    >
                      {localizeCopy(findingLabel[item.finding])}
                    </span>
                  </td>
                  <td>
                    {localizeCopy(item.detail)}
                    {item.excessDays !== undefined && `: ${item.excessDays}`}
                    {item.amount && (
                      <span className={styles.amount}>{format.money(item.amount.value, item.amount.currency)}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={deployment.disclaimer}>
          {localizeCopy(
            "Synthetic data and synthetic policies: 7 free storage days at MXN 1,700 per day, 20 free equipment days at USD 230 per day. Overdue from the last free day; charges accrue from the next day. Results are computed by rules, never by a language model.",
          )}
        </p>
      </div>
      <div
        role="tabpanel"
        id={`${id}-panel-1`}
        aria-labelledby={`${id}-tab-1`}
        hidden={selected !== 1}
        tabIndex={0}
        className={styles.tabPanel}
      >
        <div className={styles.assist}>
          <div>
            <h3>{localizeCopy("AI could")}</h3>
            <ul>
              <li>
                {localizeCopy(
                  "Summarize the four findings and the Unknown result in plain language, citing each container.",
                )}
              </li>
              <li>{localizeCopy("Explain why CNT-1016 is Unknown and which fact is missing.")}</li>
              <li>
                {localizeCopy(
                  "Prepare one proposed action, such as requesting an appointment for CNT-1003, for a person to approve.",
                )}
              </li>
            </ul>
          </div>
          <div>
            <h3>{localizeCopy("AI never")}</h3>
            <ul>
              <li>{localizeCopy("Decides which containers have a finding.")}</li>
              <li>{localizeCopy("Calculates days, amounts or counts.")}</li>
              <li>{localizeCopy("Runs an action without a person’s approval and permissions.")}</li>
            </ul>
          </div>
        </div>
        <p className={deployment.disclaimer}>
          {localizeCopy(
            "Design direction. AI narratives and agent proposals are experimental and not generally available.",
          )}
        </p>
      </div>
    </div>
  );
}
