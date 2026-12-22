"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { motion } from "motion/react";
import { useScrollEntrance } from "@/hooks/use-scroll-entrance";
import { useCopy } from "@/i18n/copy";
import { motionEase } from "@/lib/motion";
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
        <ReliabilityFigure label={label} rates={rates}>
          <AnimatedMetric
            label="Illustrative"
            value={value ? Number.parseFloat(value) : undefined}
            format={value === "0%" ? "percent" : "multiplier"}
            description={
              value ? `${description} on ${label.toLowerCase()} tasks compared with an LLM using tools.` : description
            }
          />
        </ReliabilityFigure>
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

const homeAnimationDuration = 1.5;

function ReliabilityFigure({
  label,
  rates,
  children,
  home = false,
}: {
  label: string;
  rates: (typeof reliabilityCategories)[number]["rates"];
  children: ReactNode;
  home?: boolean;
}) {
  const copy = useCopy();
  const { ref, entered, reducedMotion } = useScrollEntrance<HTMLDivElement>();
  const animateBars = home && !reducedMotion;
  return (
    <figure className={styles.reliabilityFigure} data-home={home || undefined}>
      <div className={styles.reliabilityGrid}>
        <div
          ref={home ? ref : undefined}
          className={styles.bars}
          role="img"
          aria-label={`${copy(label)}. Superspace ${rates.superspace}%. LLM + Tools ${rates.baseline}%.`}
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
                  copy(series.label)
                )}
                {!home && <span>{series.value}%</span>}
              </div>
              <div className={styles.barTrack}>
                {home ? (
                  <motion.span
                    data-brand={series.brand}
                    style={{ width: `${series.value}%` }}
                    initial={false}
                    animate={{ scaleX: !animateBars || entered ? 1 : 0 }}
                    transition={{ duration: animateBars ? homeAnimationDuration : 0, ease: motionEase }}
                  />
                ) : (
                  <span data-brand={series.brand} style={{ width: `${series.value}%` }} />
                )}
              </div>
            </div>
          ))}
        </div>
        <div className={styles.failure}>{children}</div>
      </div>
      <figcaption>
        {home ? (
          <>
            {copy("Illustrative task success rates: 91% with Superspace vs. 57% with an LLM using tools.")}
            <br />
            {copy("Preliminary internal benchmark. Results are specific to the experimental setup.")}
          </>
        ) : (
          <>
            Illustrative task success rates: {rates.superspace}% with Superspace vs. {rates.baseline}% with an LLM using
            tools.
          </>
        )}
      </figcaption>
    </figure>
  );
}

export function HomeReliability() {
  const copy = useCopy();
  const { label, rates } = reliabilityCategories.find((category) => category.label === "Missing information")!;
  const { value } = failureComparison(rates);
  return (
    <ReliabilityFigure label={label} rates={rates} home>
      <AnimatedMetric
        label={copy("Up to")}
        value={value ? Number.parseFloat(value) : undefined}
        format="multiplier"
        description={copy("fewer failures on tasks with missing information compared with an LLM using tools.")}
        duration={homeAnimationDuration}
      />
    </ReliabilityFigure>
  );
}
