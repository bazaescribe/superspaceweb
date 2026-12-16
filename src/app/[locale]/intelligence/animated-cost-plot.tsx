"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { useScrollEntrance } from "@/hooks/use-scroll-entrance";
import styles from "./intelligence.module.css";

export function AnimatedCostPlot({ children }: { children: ReactNode }) {
  const { ref, entered, reducedMotion } = useScrollEntrance();

  return (
    <div ref={ref} className={styles.chartTraceViewport}>
      <motion.div
        className={styles.chartTrace}
        initial={false}
        animate={{ clipPath: entered || reducedMotion ? "inset(-4px -4px -4px -4px)" : "inset(-4px 100% -4px -4px)" }}
        transition={{ duration: entered && !reducedMotion ? 0.8 : 0, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </div>
  );
}
