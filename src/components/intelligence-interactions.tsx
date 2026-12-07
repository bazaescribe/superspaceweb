"use client";

import { useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { motion } from "motion/react";
import { useLocale } from "next-intl";
import { useCopy } from "@/i18n/copy";
import { useScrollEntrance } from "@/hooks/use-scroll-entrance";
import { PreviewPanel } from "@/components/preview-ui";
import { ActionButton, ActivityTimeline, ObjectChip, OpIcon, OpTag } from "@/components/operational-ui";
import type { ActivityEntry } from "@/lib/operational-story";
import {
  capacityMultiplier,
  caseFindingOpen,
  caseStudy,
  defaultVolumeIndex,
  economics,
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
  const whole = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
  const tenth = new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const percent = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 0 });
  return {
    number: (v: number) => whole.format(v),
    tenth: (v: number) => tenth.format(v),
    percent: (v: number) => percent.format(v),
    money: (value: number, currency: string) =>
      new Intl.NumberFormat(locale, {
        style: "currency",
        currency,
        currencyDisplay: "code",
        maximumFractionDigits: 0,
      }).format(value),
    multiple: (v: number) => `${new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(v)}×`,
  };
}

/** Source label shown beside a figure. */
export function EvidenceTag({ kind }: { kind: "research" | "scenario" | "experimental" }) {
  const localizeCopy = useCopy();
  const label = {
    research: "Published research",
    scenario: "Illustrative scenario",
    experimental: "Experimental",
  }[kind];
  return (
    <span className={styles.kind} data-kind={kind}>
      {localizeCopy(label)}
    </span>
  );
}

function Tabs({
  label,
  tabs,
  children,
}: {
  label: string;
  tabs: { label: string; badge?: ReactNode }[];
  children: (selected: number, panelProps: (index: number) => object) => ReactNode;
}) {
  const localizeCopy = useCopy();
  const id = useId();
  const [selected, setSelected] = useState(0);
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = tabs.length - 1;
    const next =
      event.key === "ArrowRight"
        ? (index + 1) % tabs.length
        : event.key === "ArrowLeft"
          ? (index + last) % tabs.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : -1;
    if (next < 0) return;
    event.preventDefault();
    setSelected(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  }
  const panelProps = (index: number) => ({
    role: "tabpanel",
    id: `${id}-panel-${index}`,
    "aria-labelledby": `${id}-tab-${index}`,
    hidden: selected !== index,
    tabIndex: 0,
    className: styles.tabPanel,
  });
  return (
    <>
      <div role="tablist" aria-label={localizeCopy(label)} className={deployment.tabs}>
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={selected === index}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => navigate(event, index)}
          >
            {localizeCopy(tab.label)}
            {tab.badge && <span className="sr-only">, </span>}
            {tab.badge}
          </button>
        ))}
      </div>
      {children(selected, panelProps)}
    </>
  );
}

const findingTone = { true: "amber", unknown: "neutral" } as const;

/** Section 2: one synthetic container, from rule to finding to human action, with the AI view of the same case. */
export function OperationalCase() {
  const localizeCopy = useCopy();
  const format = useFormat();
  const [confirmed, setConfirmed] = useState(false);
  const open = caseFindingOpen(confirmed);
  const findings = scenarioCases.filter(
    (item) => item.finding !== "false" && (item.id !== caseStudy.container || open),
  );
  const activity: ActivityEntry[] = [
    {
      id: "confirm",
      actor: "Laura Méndez",
      text: "recorded",
      subject: "Appointment confirmed",
      detail: "APT-1005 · Terminal confirmation received",
      time: "Dec 3, 09:12",
      tone: "green",
    },
    {
      id: "reevaluate",
      actor: "Superspace",
      text: "re-evaluated",
      subject: "Dispatch appointment required",
      detail: "CNT-1005 · No finding",
      time: "Dec 3, 09:12",
      tone: "blue",
    },
  ];
  const appointmentState = confirmed ? "Confirmed" : "Requested";
  return (
    <div className={styles.case}>
      <Tabs
        label="Operational case"
        tabs={[
          { label: "What the platform finds" },
          { label: "What AI adds", badge: <EvidenceTag kind="experimental" /> },
        ]}
      >
        {(_, panel) => (
          <>
            <div {...panel(0)}>
              <div className={styles.caseGrid}>
                <PreviewPanel theme="dark" className={styles.casePanel}>
                  <div className={styles.panelHead}>
                    <strong>{localizeCopy("Needs attention")}</strong>
                    <span>
                      {localizeCopy("Evaluated")} {localizeCopy(caseStudy.evaluatedAt)}
                    </span>
                  </div>
                  <ul className={styles.findings} aria-label={localizeCopy("Open findings")}>
                    {findings.map((item) => (
                      <li key={item.id} data-selected={item.id === caseStudy.container || undefined}>
                        <ObjectChip id={item.id} />
                        <span>{localizeCopy(item.rule)}</span>
                        <OpTag tone={findingTone[item.finding as "true" | "unknown"]}>
                          {item.finding === "unknown"
                            ? localizeCopy("Unknown")
                            : item.amount
                              ? format.money(item.amount.value, item.amount.currency)
                              : localizeCopy(item.detail)}
                        </OpTag>
                      </li>
                    ))}
                  </ul>
                  <p className={styles.liveNote} aria-live="polite">
                    {confirmed && localizeCopy("CNT-1005 left the list. The rule no longer holds.")}
                  </p>
                </PreviewPanel>

                <PreviewPanel theme="dark" className={styles.casePanel}>
                  <div className={styles.panelHead}>
                    <strong>
                      <ObjectChip id={caseStudy.container} /> {localizeCopy(caseStudy.rule)}
                    </strong>
                    <OpTag tone={open ? "amber" : "green"} dot>
                      {localizeCopy(open ? "Finding" : "No finding")}
                    </OpTag>
                  </div>
                  <h3 className={styles.panelLabel}>{localizeCopy("Rule conditions")}</h3>
                  <ul className={styles.conditions}>
                    {caseStudy.conditions.map((condition) => {
                      const holds = condition.label === "No confirmed appointment" ? !confirmed : condition.holds;
                      return (
                        <li key={condition.label} data-holds={holds}>
                          <span aria-hidden="true">{holds ? "●" : "○"}</span>
                          <span>
                            {localizeCopy(condition.label)}
                            <span className="sr-only">: {localizeCopy(holds ? "holds" : "does not hold")}</span>
                          </span>
                          <ObjectChip id={condition.record} />
                        </li>
                      );
                    })}
                  </ul>
                  <h3 className={styles.panelLabel}>{localizeCopy("Records")}</h3>
                  <dl className={styles.records}>
                    {caseStudy.records.map((record) => {
                      const state = record.id === "APT-1005" ? appointmentState : record.state;
                      return (
                        <div key={record.id}>
                          <dt>
                            <ObjectChip id={record.id} /> {localizeCopy(record.type)}
                          </dt>
                          <dd>
                            <OpTag tone={state === "Requested" ? "amber" : "green"} dot>
                              {localizeCopy(state)}
                            </OpTag>
                            <span>
                              {record.id === "APT-1005" && confirmed
                                ? localizeCopy("Dec 3, 09:12")
                                : localizeCopy(record.detail)}
                            </span>
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                  {confirmed ? (
                    <div className={styles.resolved}>
                      <ActivityTimeline entries={activity} highlight="reevaluate" />
                      <button type="button" className={styles.replay} onClick={() => setConfirmed(false)}>
                        {localizeCopy("Replay")} ↻
                      </button>
                    </div>
                  ) : (
                    <div className={styles.caseActions}>
                      <ActionButton primary icon="check" onClick={() => setConfirmed(true)}>
                        Record appointment confirmation
                      </ActionButton>
                      <span>{localizeCopy("As the operator, record the terminal’s confirmation.")}</span>
                    </div>
                  )}
                </PreviewPanel>
              </div>
            </div>

            <div {...panel(1)}>
              <PreviewPanel theme="dark" className={`${styles.casePanel} ${styles.aiPanel}`}>
                <div className={styles.panelHead}>
                  <strong>
                    <OpIcon name="spark" /> <ObjectChip id={caseStudy.container} />
                  </strong>
                  <OpTag tone="blue">{localizeCopy("Experimental")}</OpTag>
                </div>
                {open ? (
                  <>
                    <h3 className={styles.panelLabel}>{localizeCopy("Explanation")}</h3>
                    <p className={styles.explanation}>
                      {localizeCopy("The customs declaration was paid")} (<ObjectChip id="PED-1005" />)
                      {localizeCopy(" and the transfer is recorded")} (<ObjectChip id="TRF-1005" />
                      ).
                      {localizeCopy(
                        " Dispatch is waiting on the terminal: the appointment was requested but not confirmed",
                      )}{" "}
                      (<ObjectChip id="APT-1005" />
                      ).
                    </p>
                    <h3 className={styles.panelLabel}>{localizeCopy("Proposed next step")}</h3>
                    <div className={styles.proposal}>
                      <strong>
                        {localizeCopy(caseStudy.proposal.action)} <OpIcon name="arrow" />{" "}
                        <ObjectChip id={caseStudy.proposal.subject} />
                      </strong>
                      <OpTag tone="amber">{localizeCopy("Awaiting human review")}</OpTag>
                    </div>
                    <p className={styles.panelNote}>
                      {localizeCopy(
                        "The rule decided the finding. AI explains it with references to the records and prepares one step. A person reviews it, and nothing runs without their approval.",
                      )}
                    </p>
                  </>
                ) : (
                  <p className={styles.explanation}>
                    {localizeCopy("No open finding for CNT-1005. There is nothing to explain or propose.")}
                  </p>
                )}
              </PreviewPanel>
            </div>
          </>
        )}
      </Tabs>
      <p className={deployment.disclaimer}>
        {localizeCopy(
          "Synthetic import operation with synthetic records and policies. Findings are computed by rules, never by a language model. AI assistance is experimental and not generally available.",
        )}
      </p>
    </div>
  );
}

function VolumeControl({ index, onChange }: { index: number; onChange: (index: number) => void }) {
  const localizeCopy = useCopy();
  const format = useFormat();
  const id = useId();
  const value = format.number(taskVolumes[index]);
  return (
    <div className={styles.volume}>
      <label htmlFor={id}>{localizeCopy("Tasks per month")}</label>
      <output htmlFor={id}>{value}</output>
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

function PairRow({
  label,
  share,
  value,
  color,
  delay,
}: {
  label: string;
  share: number;
  value: string;
  color: string;
  delay?: number;
}) {
  const localizeCopy = useCopy();
  return (
    <>
      <span>{localizeCopy(label)}</span>
      <Bar share={share} color={color} delay={delay} />
      <span className={styles.value}>{value}</span>
    </>
  );
}

/** Section 4: one volume drives reliability, inference cost and the combined result. */
export function EconomicsScenario() {
  const localizeCopy = useCopy();
  const format = useFormat();
  const [index, setIndex] = useState(defaultVolumeIndex);
  const tasks = taskVolumes[index];
  const quality = reliability(tasks);
  const cost = efficiency(tasks);
  const combined = economics();
  const perHundred = (spend: number, successful: number) => format.tenth((spend / successful) * 100);
  return (
    <div className={styles.economicsScenario}>
      <div className={styles.volumeBar}>
        <VolumeControl index={index} onChange={setIndex} />
        <p>{localizeCopy("One scenario for all three results. Only the volume changes.")}</p>
      </div>

      <section className={styles.block} aria-labelledby="reliability-title">
        <div className={styles.blockHead}>
          <h3 id="reliability-title">{localizeCopy("Reliability")}</h3>
          <EvidenceTag kind="scenario" />
        </div>
        <div className={deployment.chart}>
          <p className={styles.result} aria-live="polite">
            <strong>{format.number(quality.fewerToReview)}</strong>
            {localizeCopy("fewer tasks to review")}
          </p>
          <div className={deployment.bars}>
            {[
              { label: "Without shared operational context", outcome: quality.baseline, color: neutral },
              { label: "With shared operational context", outcome: quality.contextual, color: highlight },
            ].map((row, i) => (
              <div key={row.label} className={deployment.barRow}>
                <span className={styles.barLabel}>
                  {localizeCopy(row.label)}
                  <span>
                    {format.percent(row.outcome.rate)} {localizeCopy("success rate")}
                  </span>
                </span>
                <Bar share={row.outcome.rate} color={row.color} delay={i * 0.07} />
                <p className={styles.toReview}>
                  <strong>{format.number(row.outcome.failed)}</strong> {localizeCopy("tasks to review")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.block} aria-labelledby="inference-title">
        <div className={styles.blockHead}>
          <h3 id="inference-title">{localizeCopy("Inference cost")}</h3>
          <EvidenceTag kind="scenario" />
        </div>
        <div className={styles.inferenceGrid}>
          <div>
            <h4>{localizeCopy("What this volume costs")}</h4>
            <p className={styles.result} aria-live="polite">
              <strong>
                {format.number(cost.baselineCost)} → {format.number(cost.contextualCost)}
              </strong>
              {localizeCopy("relative inference cost")}
            </p>
            <div className={styles.pair}>
              <PairRow label="Baseline" share={1} value={format.number(cost.baselineCost)} color={neutral} />
              <PairRow
                label="With context"
                share={1 - scenario.inferenceCostReduction}
                value={format.number(cost.contextualCost)}
                color={highlight}
                delay={0.07}
              />
            </div>
          </div>
          <div>
            <h4>{localizeCopy("Tasks that fit in the same budget")}</h4>
            <p className={styles.result} aria-live="polite">
              <strong>
                {format.number(cost.tasks)} → {format.number(cost.capacity)}
              </strong>
              {localizeCopy("tasks for a budget of")} {format.number(cost.baselineCost)}
            </p>
            <div className={styles.pair}>
              <PairRow
                label="Baseline"
                share={1 / capacityMultiplier}
                value={format.number(cost.tasks)}
                color={neutral}
              />
              <PairRow
                label="With context"
                share={1}
                value={format.number(cost.capacity)}
                color={highlight}
                delay={0.07}
              />
            </div>
          </div>
        </div>
        <p className={deployment.disclaimer}>
          {localizeCopy("Relative cost: the baseline scenario at 1,000 tasks per month costs 100.")}
        </p>
      </section>

      <section className={styles.block} aria-labelledby="combined-title">
        <div className={styles.blockHead}>
          <h3 id="combined-title">{localizeCopy("Combined result")}</h3>
          <EvidenceTag kind="scenario" />
        </div>
        <p className={styles.combined}>
          <strong>{format.tenth(combined.reduction * 100)}%</strong>
          {localizeCopy("lower inference cost per successful task")}
        </p>
        <div
          className={deployment.tableScroll}
          role="region"
          aria-label={localizeCopy("Combined result by scenario")}
          tabIndex={0}
        >
          <table className={`${deployment.table} ${styles.combinedTable}`}>
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">{localizeCopy("Measure")}</span>
                </th>
                <th scope="col">{localizeCopy("Baseline")}</th>
                <th scope="col">{localizeCopy("With shared operational context")}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">{localizeCopy("Relative inference cost")}</th>
                <td>{format.number(cost.baselineCost)}</td>
                <td>{format.number(cost.contextualCost)}</td>
              </tr>
              <tr>
                <th scope="row">{localizeCopy("Successful tasks")}</th>
                <td>{format.number(quality.baseline.successful)}</td>
                <td>{format.number(quality.contextual.successful)}</td>
              </tr>
              <tr>
                <th scope="row">{localizeCopy("Cost per 100 successful tasks")}</th>
                <td>{perHundred(cost.baselineCost, quality.baseline.successful)}</td>
                <td>{perHundred(cost.contextualCost, quality.contextual.successful)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <details className={styles.method}>
          <summary>{localizeCopy("Methodology")}</summary>
          <p>
            {localizeCopy(
              "The 75% and 95% success rates and the 60% lower inference cost per attempt are fixed Superspace engineering hypotheses. They are not measured Superspace results and do not come from the studies below. You control volume only.",
            )}
          </p>
          <p>
            {localizeCopy(
              "Cost per successful task = cost per attempt ÷ success rate. (0.40 ÷ 0.95) ÷ (1.00 ÷ 0.75) ≈ 0.316: 68.4% lower, about 3.17 times the efficiency. Capacity for the same budget = 1 ÷ 0.40 = 2.5 times.",
            )}
          </p>
          <p>{localizeCopy("Excludes infrastructure, implementation and human review.")}</p>
        </details>
      </section>
    </div>
  );
}
