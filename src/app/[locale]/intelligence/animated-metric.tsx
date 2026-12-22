"use client";

import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect } from "react";
import { useScrollEntrance } from "@/hooks/use-scroll-entrance";
import { motionEase } from "@/lib/motion";
import styles from "./intelligence.module.css";

const formatters = {
  dollars: (value: number) => usd.format(value),
  percent: (value: number) => percent.format(value),
  multiplier: (value: number) => `${value.toFixed(1)}x`,
};

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const percent = new Intl.NumberFormat("en-US", { style: "percent" });

export function AnimatedMetric({
  label,
  value,
  format,
  description,
  delay = 0,
  duration = 0.8,
}: {
  label: string;
  value?: number;
  format: keyof typeof formatters;
  description: string;
  delay?: number;
  duration?: number;
}) {
  const { ref, entered, reducedMotion } = useScrollEntrance();
  const count = useMotionValue(0);
  const formatValue = formatters[format];
  const display = useTransform(count, formatValue);

  useEffect(() => {
    if (!entered || reducedMotion || value === undefined) return;
    const animation = animate(count, value, { duration, delay, ease: "easeOut" });
    return () => animation.stop();
  }, [count, delay, duration, entered, reducedMotion, value]);

  const reveal = (offset: number) => ({
    initial: { opacity: 0, y: 7 },
    animate: { opacity: entered ? 1 : 0, y: entered ? 0 : 7 },
    transition: { duration: reducedMotion ? 0 : 0.28, delay: reducedMotion ? 0 : delay + offset, ease: motionEase },
  });

  return (
    <div ref={ref} className={styles.metric}>
      <motion.span className={styles.qualifier} {...reveal(0)}>
        {label}
      </motion.span>
      {value !== undefined && (
        <motion.strong className={styles.metricValue} {...reveal(0)}>
          <span className={styles.metricFinal}>{formatValue(value)}</span>
          <motion.span className={styles.metricCount} aria-hidden="true">
            {display}
          </motion.span>
        </motion.strong>
      )}
      <motion.p {...reveal(0.06)}>{description}</motion.p>
    </div>
  );
}
