"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import styles from "./intelligence-calculator.module.css";

export function IntelligenceCalculator() {
  const es = useLocale() === "es";
  const t = (en: string, spanish: string) => es ? spanish : en;
  const [attempts, setAttempts] = useState(1000);
  const [budget, setBudget] = useState(1000);
  const [baseline, setBaseline] = useState(75);
  const [target, setTarget] = useState(95);
  const [saving, setSaving] = useState(60);
  const number = new Intl.NumberFormat(es ? "es-MX" : "en-US", { maximumFractionDigits: 1 });
  const money = new Intl.NumberFormat(es ? "es-MX" : "en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
  const rows = [
    { label: t("Baseline", "Referencia"), rate: baseline, spend: budget },
    { label: t("Modeled scenario", "Escenario modelado"), rate: target, spend: budget * (1 - saving / 100) },
  ];
  const costRatio = (1 - saving / 100) * baseline / target;
  const controls = [
    [t("Task attempts", "Intentos de tarea"), attempts, setAttempts, 100, 10000, 100, number.format(attempts)],
    [t("Baseline inference budget (USD)", "Presupuesto de inferencia base (USD)"), budget, setBudget, 100, 10000, 100, money.format(budget)],
    [t("Baseline success rate", "Tasa de éxito base"), baseline, setBaseline, 10, 100, 1, baseline + "%"],
    [t("Modeled success rate", "Tasa de éxito modelada"), target, setTarget, 10, 100, 1, target + "%"],
    [t("Inference cost reduction per attempt", "Reducción de inferencia por intento"), saving, setSaving, 0, 95, 1, saving + "%"],
  ] as const;
  return (
    <figure className={styles.panel}>
      <div className={styles.controls}>
        {controls.map(([label, value, change, min, max, step, display]) => (
          <label key={label} className={styles.control}>
            <span>{label}<strong>{display}</strong></span>
            <input type="range" min={min} max={max} step={step} value={value} onChange={e => change(Number(e.target.value))} />
          </label>
        ))}
        <button type="button" className="button button--secondary" onClick={() => {setAttempts(1000);setBudget(1000);setBaseline(75);setTarget(95);setSaving(60);}}>{t("Reset assumptions", "Restablecer supuestos")}</button>
      </div>
      <div className={styles.results} aria-live="polite">
        <small>{t("Cost per successful task", "Costo por tarea exitosa")}</small>
        <strong className={styles.headline}>{number.format(Math.abs(1 - costRatio) * 100)}% {costRatio <= 1 ? t("lower", "menor") : t("higher", "mayor")}</strong>
        {rows.map((row, i) => (
          <div key={row.label} className={styles.result}>
            <h3>{row.label}</h3>
            <div className={styles.bar} aria-hidden="true"><span style={{width: row.rate + "%", background: i ? "#f16bb1" : "#b6b0ff"}} /></div>
            <dl>
              <div><dt>{t("Expected successful tasks", "Tareas exitosas esperadas")}</dt><dd>{number.format(attempts * row.rate / 100)}</dd></div>
              <div><dt>{t("Expected unsuccessful tasks", "Tareas no exitosas esperadas")}</dt><dd>{number.format(attempts * (1 - row.rate / 100))}</dd></div>
              <div><dt>{t("Inference spend", "Gasto de inferencia")}</dt><dd>{money.format(row.spend)}</dd></div>
              <div><dt>{t("Cost per successful task", "Costo por tarea exitosa")}</dt><dd>{money.format(row.spend / (attempts * row.rate / 100))}</dd></div>
            </dl>
          </div>
        ))}
      </div>
      <figcaption>{t("Illustrative scenario using your assumptions, not measured Superspace performance. Expected counts may be fractional. Cost per success equals total inference spend divided by expected successes. Excludes infrastructure, implementation, oversight and remediation.", "Escenario ilustrativo basado en tus supuestos, no en resultados medidos de Superspace. Los valores esperados pueden ser fraccionarios. El costo por éxito divide el gasto total de inferencia entre los éxitos esperados. Excluye infraestructura, implementación, supervisión y correcciones.")}</figcaption>
    </figure>
  );
}
