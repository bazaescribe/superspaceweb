import { useCopy } from "@/i18n/copy";
import { BookingLink } from "@/components/booking-link";
import type { Plan, Rating } from "@/lib/editorial/pricing";
import { Wordmark } from "./wordmark";
import styles from "./pricing.module.css";

/** One plan, driven entirely by the centralized plan configuration. */
export function PlanCard({ plan }: { plan: Plan }) {
  const copy = useCopy();
  return (
    <article
      className={styles.plan}
      data-plan={plan.id}
      data-featured={plan.featured || undefined}
      aria-labelledby={`plan-${plan.id}`}
    >
      <div className={styles.planBody}>
        <header className={styles.planHeader}>
          <h3 id={`plan-${plan.id}`}>{copy(plan.name)}</h3>
          <p>{copy(plan.description)}</p>
        </header>
        <div className={styles.price}>
          <strong>{copy(plan.price)}</strong>
          <span>{copy(plan.priceDetail)}</span>
          <p>{copy(plan.deployment)}</p>
        </div>
        <ul className={styles.limits} aria-label={copy("Included capacity")}>
          {plan.limits.map((limit) => (
            <li key={limit}>{copy(limit)}</li>
          ))}
        </ul>
      </div>
      <BookingLink
        placement={`pricing_${plan.id}`}
        subject={`Superspace ${plan.name} plan`}
        icon={false}
        className="editorial-button"
      />
    </article>
  );
}

export function PricingNotes({ notes, children }: { notes: readonly string[]; children?: React.ReactNode }) {
  const copy = useCopy();
  return (
    <div className={styles.notes}>
      {notes.map((note) => (
        <p key={note}>{copy(note)}</p>
      ))}
      {children}
    </div>
  );
}

export function ComparisonTable({
  columns,
  rows,
  caption,
}: {
  columns: readonly string[];
  rows: readonly { label: string; cells: readonly (readonly [string, Rating])[] }[];
  caption: string;
}) {
  const copy = useCopy();
  return (
    <div className={styles.tableScroll} tabIndex={0} role="region" aria-label={copy(caption)}>
      <table className={styles.table}>
        <caption className="sr-only">{copy(caption)}</caption>
        <thead>
          <tr>
            <td />
            {columns.map((column, index) => (
              <th scope="col" key={column}>
                {index === 0 ? <Wordmark /> : copy(column)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row">{copy(row.label)}</th>
              {row.cells.map(([value, rating], index) => (
                <td key={columns[index]}>
                  {rating === "neutral" ? (
                    copy(value)
                  ) : (
                    <span className={styles.badge} data-rating={rating}>
                      {copy(value)}
                    </span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function FrequentlyAsked({
  title,
  items,
}: {
  title: string;
  items: readonly { question: string; answer: string }[];
}) {
  const copy = useCopy();
  return (
    <div className={styles.faq}>
      <h2 id="faq-title">{copy(title)}</h2>
      <dl>
        {items.map((item) => (
          <div key={item.question}>
            <dt>{copy(item.question)}</dt>
            <dd>{copy(item.answer)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
