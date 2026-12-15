"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useCopy } from "@/i18n/copy";
import { seriesLabels, type Provenance, type SeriesKey } from "@/lib/editorial/research";
import { Wordmark } from "../wordmark";
import styles from "./chart.module.css";

export const seriesColor = (key: SeriesKey) => `var(--chart-${key})`;

/** Measures the plot so SVG text stays at its design size instead of scaling with a viewBox. */
export function useChartWidth(initial = 1280) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(initial);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return [ref, width] as const;
}

export function ChartFigure({
  title,
  caption,
  provenance,
  legend,
  note,
  children,
}: {
  title?: string;
  caption: string;
  provenance: Provenance;
  legend?: ReactNode;
  note: string;
  children: ReactNode;
}) {
  const copy = useCopy();
  return (
    <figure className={styles.figure}>
      <div className={styles.header}>
        {title && <h3>{copy(title)}</h3>}
        <p className={styles.caption}>
          {copy(caption)} · {copy(provenance)}
        </p>
      </div>
      {children}
      {legend}
      <figcaption className={styles.note}>{copy(note)}</figcaption>
    </figure>
  );
}

export function SeriesName({ series }: { series: SeriesKey }) {
  const copy = useCopy();
  return series === "superspace" ? <Wordmark /> : <>{copy(seriesLabels[series])}</>;
}

export function Legend({ series }: { series: readonly SeriesKey[] }) {
  return (
    <ul className={styles.legend}>
      {series.map((key) => (
        <li key={key}>
          <span
            className={styles.swatch}
            style={{ "--swatch": seriesColor(key) } as CSSProperties}
            aria-hidden="true"
          />
          <SeriesName series={key} />
        </li>
      ))}
    </ul>
  );
}

export function Tabs<T extends string | number>({
  label,
  options,
  value,
  onChange,
  format = String,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  format?: (value: T) => string;
}) {
  const copy = useCopy();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const select = (index: number) => {
    const next = (index + options.length) % options.length;
    onChange(options[next]);
    refs.current[next]?.focus();
  };
  return (
    <div className={styles.tabs} role="tablist" aria-label={copy(label)}>
      {options.map((option, index) => (
        <button
          key={String(option)}
          ref={(element) => {
            refs.current[index] = element;
          }}
          type="button"
          role="tab"
          className={styles.tab}
          aria-selected={option === value}
          tabIndex={option === value ? 0 : -1}
          onClick={() => onChange(option)}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") select(index + 1);
            if (event.key === "ArrowLeft") select(index - 1);
          }}
        >
          {copy(format(option))}
        </button>
      ))}
    </div>
  );
}

export function Bars({
  rows,
  max,
}: {
  rows: readonly { series: SeriesKey; value: number; display: string }[];
  max: number;
}) {
  const copy = useCopy();
  return (
    <ul className={styles.bars}>
      {rows.map((row) => (
        <li className={styles.bar} key={row.series}>
          <span>
            <SeriesName series={row.series} />
          </span>
          <span>{row.display}</span>
          <span
            className={styles.track}
            role="meter"
            aria-label={copy(seriesLabels[row.series])}
            aria-valuemin={0}
            aria-valuemax={max}
            aria-valuenow={row.value}
            aria-valuetext={row.display}
          >
            <span
              className={styles.fill}
              style={{ "--value": `${(row.value / max) * 100}%`, "--swatch": seriesColor(row.series) } as CSSProperties}
            />
          </span>
        </li>
      ))}
    </ul>
  );
}

export { styles as chartStyles };
