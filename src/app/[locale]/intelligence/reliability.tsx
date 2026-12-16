"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { failureComparison, reliabilityCategories } from "@/lib/intelligence-model";
import { AnimatedMetric } from "./animated-metric";
import styles from "./intelligence.module.css";

export function Reliability() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const { label, rates } = reliabilityCategories[active];
  const { value, description } = failureComparison(rates);

  function handleKey(event: KeyboardEvent, index: number) {
    const count = reliabilityCategories.length;
    const target = {
      ArrowLeft: (index + count - 1) % count,
      ArrowRight: (index + 1) % count,
      Home: 0,
      End: count - 1,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    setActive(target);
    tabs.current[target]?.focus();
  }

  return (
    <div>
      <div className={styles.tabs} role="tablist" aria-label="Task categories">
        {reliabilityCategories.map(({ label }, index) => (
          <button
            key={label}
            ref={(button) => {
              tabs.current[index] = button;
            }}
            type="button"
            id={`reliability-tab-${index}`}
            role="tab"
            aria-selected={index === active}
            aria-controls={`reliability-panel-${index}`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => handleKey(event, index)}
          >
            {label}
          </button>
        ))}
      </div>
      <div
        id={`reliability-panel-${active}`}
        role="tabpanel"
        aria-labelledby={`reliability-tab-${active}`}
        tabIndex={0}
      >
        <figure className={styles.reliabilityFigure}>
          <div className={styles.reliabilityGrid}>
            <div
              className={styles.bars}
              role="img"
              aria-label={`${label} illustrative task success rates. Superspace ${rates.superspace}%. LLM + Tools ${rates.baseline}%.`}
            >
              {[
                { label: "Superspace", value: rates.superspace, brand: true },
                { label: "LLM + Tools", value: rates.baseline },
              ].map((series) => (
                <div key={series.label} aria-hidden="true">
                  <div className={styles.barLabel}>
                    {series.brand ? (
                      <Image src="/assets/intelligence/superspace.svg" alt="Superspace" width={108} height={14} />
                    ) : (
                      series.label
                    )}
                    <span>{series.value}%</span>
                  </div>
                  <div className={styles.barTrack}>
                    <span data-brand={series.brand} style={{ width: `${series.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.failure}>
              <AnimatedMetric
                label="Illustrative"
                value={value ? Number.parseFloat(value) : undefined}
                format={value === "0%" ? "percent" : "multiplier"}
                description={
                  value
                    ? `${description} on ${label.toLowerCase()} tasks compared with an LLM using tools.`
                    : description
                }
              />
            </div>
          </div>
          <figcaption>
            Illustrative task success rates: {rates.superspace}% with Superspace vs. {rates.baseline}% with an LLM using
            tools.
          </figcaption>
        </figure>
      </div>
      {reliabilityCategories.map(({ label }, index) =>
        index === active ? null : (
          <div
            key={label}
            id={`reliability-panel-${index}`}
            role="tabpanel"
            aria-labelledby={`reliability-tab-${index}`}
            hidden
          />
        ),
      )}
    </div>
  );
}
