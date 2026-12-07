import { setRequestLocale } from "next-intl/server";
import { useLocale } from "next-intl";
import { useCopy } from "@/i18n/copy";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { HeaderThemeScope } from "@/components/header-theme";
import { BookingLink } from "@/components/booking-link";
import { HeroHeading, EntranceHeading } from "@/components/entrance-heading";
import { PlatformStack } from "@/components/platform-stack";
import { EfficiencyVolume, OperationalScenario, ReliabilityVolume } from "@/components/intelligence-interactions";
import { createPageMetadata } from "@/i18n/metadata";
import { economics, publications, scenario } from "@/lib/intelligence";
import deployment from "../how-it-works/deployment.module.css";
import product from "../product/product.module.css";
import styles from "./intelligence.module.css";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return createPageMetadata({
    title: "Superspace Intelligence — The more your business knows, the less your AI has to guess",
    description:
      "Superspace Intelligence grounds AI in your operation’s shared context: its records, rules, states, permissions and history. See the research behind the approach and what it could mean for reliability and inference cost.",
    path: "/intelligence",
  });
}

const evidenceKinds = [
  {
    kind: "research",
    label: "Published research",
    text: "Findings reported by independent authors, under their own conditions. Linked to the original publication.",
  },
  {
    kind: "hypothesis",
    label: "Engineering hypothesis",
    text: "Targets and assumptions Superspace uses to design the platform. Not yet measured in our product.",
  },
  {
    kind: "measured",
    label: "Measured product benchmark",
    text: "Results measured in Superspace, with method and environment. None are published for AI performance yet.",
  },
] as const;

const infrastructure = [
  [
    "Shared operational context",
    "One model of your operation: object types, fields, relationships and lifecycles. People and AI read the same context.",
  ],
  ["Rules", "Versioned definitions evaluated against authorized evidence. Incomplete evidence returns Unknown."],
  ["State machines", "Each record moves only through the stages and transitions your business allows."],
  ["Capabilities", "Reusable operational logic, such as Resource Allocation, configured around your model."],
  ["Governed actions", "Typed operations with declared effects. The server checks preconditions when an action runs."],
  ["Permissions", "Roles grant exact capabilities. AI never reads or does more than the person it works for."],
  ["Activity history", "An append-only record of every change, including whether an approved proposal was behind it."],
  ["Organizational isolation", "Each organization’s data is separated in the database, below the application layer."],
] as const;

const compounding = [
  ["Model", "Your first workflow becomes shared context: records, rules and actions."],
  ["Extend", "Each new workflow reuses that context instead of starting over."],
  ["Compound", "Every rule and record you add gives people and AI more to work from, and less to guess."],
] as const;

function IntelligencePage() {
  const localizeCopy = useCopy();
  const locale = useLocale() === "es" ? "es-MX" : "en-US";
  const decimal = new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const oneDecimal = new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const percent = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 0 });
  const result = economics();
  const economicsRows = [
    ["Inference cost per attempt", decimal.format(1), decimal.format(1 - scenario.inferenceCostReduction)],
    ["Success rate", percent.format(scenario.baselineSuccessRate), percent.format(scenario.contextualSuccessRate)],
    ["Cost per successful task", decimal.format(result.baselineCost), decimal.format(result.contextualCost)],
  ] as const;

  return (
    <HeaderThemeScope defaultTone="dark" data-theme="dark" className="site-v2 dark-redesign">
      <a className="skip-link" href="#main-content">
        {localizeCopy("Skip to content")}
      </a>
      <Header />
      <main id="main-content" className={`${deployment.page} ${styles.page}`}>
        <section className={deployment.hero} aria-labelledby="intelligence-title">
          <div className={deployment.container}>
            <div className={deployment.heroCopy}>
              <HeroHeading id="intelligence-title">
                The more your business knows, the less your AI has to guess.
              </HeroHeading>
              <p>
                {localizeCopy(
                  "Superspace Intelligence grounds AI in the shared context of your operation: its records, rules, states, permissions and history. Better context should mean fewer errors, less inference and more work completed.",
                )}
              </p>
              <p className={styles.integral}>
                {localizeCopy("Part of the Superspace platform. Not a separate product or license.")}
              </p>
              <div className="hero-actions">
                <BookingLink placement="intelligence_hero" designIcon inverse />
                <a className="button button--secondary" href="#research">
                  {localizeCopy("Read the research")}
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className={deployment.container}>
          <section className={deployment.section} aria-labelledby="evidence-title">
            <div className={deployment.sectionCopy}>
              <EntranceHeading id="evidence-title">How to read this page.</EntranceHeading>
              <p>
                {localizeCopy(
                  "Every figure here is labeled by where it comes from. We never present third-party results as Superspace performance.",
                )}
              </p>
            </div>
            <ul className={styles.evidenceKey}>
              {evidenceKinds.map((item) => (
                <li key={item.kind}>
                  <span className={styles.kind} data-kind={item.kind}>
                    {localizeCopy(item.label)}
                  </span>
                  <p>{localizeCopy(item.text)}</p>
                </li>
              ))}
            </ul>
          </section>

          <section id="reliability" className={deployment.section} aria-labelledby="reliability-title">
            <div className={deployment.sectionCopy}>
              <span className={styles.kind} data-kind="hypothesis">
                {localizeCopy("Engineering hypothesis")}
              </span>
              <EntranceHeading id="reliability-title">Fewer tasks to fix.</EntranceHeading>
              <p>
                {localizeCopy(
                  "A small change in success rate becomes a large change in rework. Moving from 75% to 95% means one failed task in twenty instead of one in four. Choose a monthly volume to see what that means.",
                )}
              </p>
            </div>
            <ReliabilityVolume />
          </section>

          <section id="efficiency" className={deployment.section} aria-labelledby="efficiency-title">
            <div className={deployment.sectionCopy}>
              <span className={styles.kind} data-kind="hypothesis">
                {localizeCopy("Engineering hypothesis")}
              </span>
              <EntranceHeading id="efficiency-title">Less inference for the same work.</EntranceHeading>
              <p>
                {localizeCopy(
                  "When the platform already knows the answer to part of a question, the model doesn’t have to work it out. A 60% lower inference cost per task means the same budget processes 2.5 times as many tasks.",
                )}
              </p>
            </div>
            <EfficiencyVolume />
          </section>

          <section id="economics" className={deployment.section} aria-labelledby="economics-title">
            <div className={deployment.sectionCopy}>
              <span className={styles.kind} data-kind="hypothesis">
                {localizeCopy("Engineering hypothesis")}
              </span>
              <EntranceHeading id="economics-title">Intelligence economics.</EntranceHeading>
              <p>
                {localizeCopy(
                  "Reliability and efficiency multiply. What matters is the cost of each task done right: inference cost per attempt divided by the success rate.",
                )}
              </p>
            </div>
            <div className={styles.economics}>
              <dl className={styles.headline}>
                <div>
                  <dt>{localizeCopy("Lower inference cost per successful task")}</dt>
                  <dd>{oneDecimal.format(result.reduction * 100)}%</dd>
                </div>
                <div>
                  <dt>{localizeCopy("Efficiency, combined scenario")}</dt>
                  <dd>≈{decimal.format(result.efficiency)}×</dd>
                </div>
              </dl>
              <div
                className={product.tableScroll}
                role="region"
                aria-label={localizeCopy("Cost per successful task")}
                tabIndex={0}
              >
                <table className={product.table}>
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
                    {economicsRows.map(([label, baseline, contextual]) => (
                      <tr key={label}>
                        <th scope="row">{localizeCopy(label)}</th>
                        <td className={styles.numeric}>{baseline}</td>
                        <td className={styles.numeric}>{contextual}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className={deployment.disclaimer}>
              {localizeCopy(
                "Combined hypothetical scenario in relative units, where one baseline attempt costs 1.00. (0.40 ÷ 0.95) ÷ (1.00 ÷ 0.75) ≈ 0.316, a 68.4% reduction and about 3.17 times the efficiency. Not measured Superspace performance. Excludes infrastructure, implementation and human review.",
              )}
            </p>
          </section>

          <section id="infrastructure" className={deployment.section} aria-labelledby="infrastructure-title">
            <div className={deployment.sectionCopy}>
              <EntranceHeading id="infrastructure-title">Kukulkan: context the AI can rely on.</EntranceHeading>
              <p>
                {localizeCopy(
                  "Kukulkan is the Superspace kernel. It holds the authoritative state of your operation and runs every action. Intelligence reads from it within your permissions, and acts only through it.",
                )}
              </p>
            </div>
            <PlatformStack />
            <dl className={`${product.principles} ${styles.infrastructure}`}>
              {infrastructure.map(([term, text]) => (
                <div key={term}>
                  <dt>{localizeCopy(term)}</dt>
                  <dd>{localizeCopy(text)}</dd>
                </div>
              ))}
            </dl>
            <p className={product.footnote}>
              {localizeCopy(
                "Counts, amounts, findings and links are computed by the server, never by a language model. AI receives a bounded set of verified facts and references.",
              )}
            </p>
          </section>

          <section id="research" className={deployment.section} aria-labelledby="research-title">
            <div className={deployment.sectionCopy}>
              <span className={styles.kind} data-kind="research">
                {localizeCopy("Published research")}
              </span>
              <EntranceHeading id="research-title">Research & Evidence.</EntranceHeading>
              <p>
                {localizeCopy(
                  "Independent studies point the same way: AI is more accurate and less costly when it works from explicit business context, rules and states. Here is what each study found, where it stops, and how it informs our engineering.",
                )}
              </p>
            </div>
            <ol className={styles.papers}>
              {publications.map((paper) => (
                <li key={paper.id} className={styles.paper}>
                  <article className={styles.citation} aria-labelledby={`${paper.id}-title`}>
                    <small>
                      {paper.venue} · {paper.year}
                    </small>
                    <h3 id={`${paper.id}-title`}>
                      <a href={paper.url} target="_blank" rel="noopener noreferrer" lang="en">
                        {paper.title}
                      </a>
                    </h3>
                    <p className={styles.authors}>{paper.authors}</p>
                    <p>{localizeCopy(paper.finding)}</p>
                  </article>
                  <div>
                    <dl className={styles.paperFigures}>
                      {paper.figures.map((figure) => (
                        <div key={figure.label}>
                          <dt>{localizeCopy(figure.label)}</dt>
                          <dd>{figure.value}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className={styles.paperNotes}>
                      <h4>{localizeCopy("Limitations")}</h4>
                      <ul>
                        {paper.limitations.map((item) => (
                          <li key={item}>{localizeCopy(item)}</li>
                        ))}
                      </ul>
                      <h4>
                        {localizeCopy("How it informs Superspace")}{" "}
                        <span className={styles.kind} data-kind="hypothesis">
                          {localizeCopy("Engineering hypothesis")}
                        </span>
                      </h4>
                      <p>{localizeCopy(paper.connection)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
            <p className={deployment.disclaimer}>
              {localizeCopy(
                "Figures are as reported by each study’s authors, on their benchmarks and models. They are not Superspace results, and they are not the source of the hypothetical rates used above. Each study was checked against its original arXiv record in December 2026.",
              )}
            </p>
          </section>

          <section id="autonomy" className={deployment.section} aria-labelledby="autonomy-title">
            <div className={deployment.sectionCopy}>
              <EntranceHeading id="autonomy-title">Rules decide. AI assists.</EntranceHeading>
              <p>
                {localizeCopy(
                  "An import operation tracks containers through customs, terminal storage and equipment return. Superspace evaluates each container against explicit rules. AI could then explain the results and prepare the next step for a person.",
                )}
              </p>
            </div>
            <OperationalScenario />
          </section>

          <section id="compounding" className={deployment.section} aria-labelledby="compounding-title">
            <div className={deployment.sectionCopy}>
              <EntranceHeading id="compounding-title">Compounding Operational Intelligence.</EntranceHeading>
              <p>
                {localizeCopy(
                  "Intelligence improves as your operation becomes better described. Each workflow you run on Superspace adds context the next one can use.",
                )}
              </p>
            </div>
            <ol className={`${deployment.stages} ${deployment.journey} ${styles.compounding}`}>
              {compounding.map(([title, text], i) => (
                <li key={title}>
                  <small>0{i + 1}</small>
                  <h3>{localizeCopy(title)}</h3>
                  <p>{localizeCopy(text)}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </main>
      <Footer
        cta={{
          title: "Where would better context help your team most?",
          text: "Tell us which decisions depend on information scattered across people, spreadsheets and systems. In a 20-minute demo, we’ll show how Superspace could bring it together.",
          placement: "intelligence_closing",
          secondary: { label: "See how it works", href: "/how-it-works" },
        }}
      />
    </HeaderThemeScope>
  );
}

export default async function LocalizedPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <IntelligencePage />;
}
