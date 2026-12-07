import { setRequestLocale } from "next-intl/server";
import { useCopy } from "@/i18n/copy";
import { Link } from "@/i18n/navigation";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { HeaderThemeScope } from "@/components/header-theme";
import { BookingLink } from "@/components/booking-link";
import { HeroHeading, EntranceHeading } from "@/components/entrance-heading";
import { EconomicsScenario, EvidenceTag, OperationalCase } from "@/components/intelligence-interactions";
import { createPageMetadata } from "@/i18n/metadata";
import { publications } from "@/lib/intelligence";
import deployment from "../how-it-works/deployment.module.css";
import styles from "./intelligence.module.css";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return createPageMetadata({
    title: "Intelligence — The more your business knows, the less your AI has to guess",
    description:
      "Superspace Intelligence gives AI the same records, rules and permissions your team works with. See it in a real operation, why your context stays when the model changes, and the research behind the approach.",
    path: "/intelligence",
  });
}

const context = [
  ["Lives in Superspace", "Your records, rules, permissions and activity history."],
  ["Interchangeable", "The language model that reads that context and drafts explanations."],
] as const;

function IntelligencePage() {
  const localizeCopy = useCopy();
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
                  "Superspace Intelligence gives AI the same records, rules, and permissions your team works with. It can explain why something needs attention and help prepare the next step for review.",
                )}
              </p>
              <p className={styles.integral}>
                {localizeCopy("Part of the Superspace platform. AI assistance is experimental.")}
              </p>
              <div className="hero-actions">
                <BookingLink placement="intelligence_hero" designIcon inverse />
                <a className="button button--secondary" href="#case">
                  {localizeCopy("See it in action")}
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className={deployment.container}>
          <section id="case" className={deployment.section} aria-labelledby="case-title">
            <div className={deployment.sectionCopy}>
              <EntranceHeading id="case-title">Rules decide. AI assists.</EntranceHeading>
              <p>
                {localizeCopy(
                  "An import team tracks containers through customs, the terminal and dispatch. Container CNT-1005 has its customs declaration paid, but the dispatch appointment is still waiting for confirmation. Superspace flags it, shows the rule and the records behind it, and clears it when the operator records the confirmation.",
                )}
              </p>
            </div>
            <OperationalCase />
            <div className={styles.kernel}>
              <h3>{localizeCopy("Kukulkan, underneath")}</h3>
              <p>
                {localizeCopy(
                  "Kukulkan is the Superspace kernel. It holds your operational model, its rules and its permissions, and runs every action. People and models work from that same foundation: AI reads only what the person it works for may read, and can only propose actions that person may take.",
                )}{" "}
                <Link href="/how-it-works#foundation">{localizeCopy("See the architecture in How it works")}</Link>
              </p>
            </div>
          </section>

          <section id="models" className={deployment.section} aria-labelledby="models-title">
            <div className={deployment.sectionCopy}>
              <EntranceHeading id="models-title">Change the model. Keep your operational context.</EntranceHeading>
              <p>
                {localizeCopy(
                  "Your records, rules and permissions live in Superspace, not in a model. When a better or more affordable model appears, you can switch without modeling your operation again.",
                )}
              </p>
            </div>
            <dl className={styles.split}>
              {context.map(([term, text]) => (
                <div key={term}>
                  <dt>{localizeCopy(term)}</dt>
                  <dd>{localizeCopy(text)}</dd>
                </div>
              ))}
            </dl>
            <p className={styles.providers}>
              {localizeCopy(
                "Superspace connects to language models through one configurable connection, where the provider and the model are settings. Supported providers are still being evaluated, so we don’t list them yet.",
              )}
            </p>
          </section>

          <section id="economics" className={deployment.section} aria-labelledby="economics-title">
            <div className={deployment.sectionCopy}>
              <EntranceHeading id="economics-title">The economics behind the thesis.</EntranceHeading>
              <p>
                {localizeCopy(
                  "Better context should mean fewer tasks to fix and less inference per task. Choose a monthly volume and follow one scenario through both effects.",
                )}{" "}
                <a href="#research">{localizeCopy("Read the research behind it")}</a>
              </p>
            </div>
            <EconomicsScenario />
          </section>

          <section id="research" className={deployment.section} aria-labelledby="research-title">
            <div className={deployment.sectionCopy}>
              <EntranceHeading id="research-title">Research & Evidence.</EntranceHeading>
              <p>
                {localizeCopy(
                  "Independent studies point the same way: AI is more accurate and costs less when it works from explicit business context, rules and states. Their figures come from their own experiments, not from Superspace.",
                )}
              </p>
            </div>
            <ol className={styles.papers}>
              {publications.map((paper) => (
                <li key={paper.id} className={styles.paper}>
                  <article className={styles.citation} aria-labelledby={`${paper.id}-title`}>
                    <h3 id={`${paper.id}-title`}>
                      <a href={paper.url} target="_blank" rel="noopener noreferrer" lang="en">
                        {paper.title}
                      </a>
                    </h3>
                    <p className={styles.authors}>
                      {paper.authors} · {paper.year} · {paper.venue}
                    </p>
                    <dl className={styles.study}>
                      <div>
                        <dt>{localizeCopy("What was tested")}</dt>
                        <dd>{localizeCopy(paper.tested)}</dd>
                      </div>
                      <div>
                        <dt>{localizeCopy("What they found")}</dt>
                        <dd>{localizeCopy(paper.found)}</dd>
                      </div>
                    </dl>
                  </article>
                  <div>
                    <EvidenceTag kind="research" />
                    <dl className={styles.paperFigures}>
                      {paper.figures.map((figure) => (
                        <div key={figure.label}>
                          <dt>{localizeCopy(figure.label)}</dt>
                          <dd>{figure.value}</dd>
                        </div>
                      ))}
                    </dl>
                    <dl className={styles.study}>
                      <div>
                        <dt>{localizeCopy("Key limitation")}</dt>
                        <dd>{localizeCopy(paper.limitation)}</dd>
                      </div>
                      <div>
                        <dt>{localizeCopy("How it informs Superspace")}</dt>
                        <dd>{localizeCopy(paper.connection)}</dd>
                      </div>
                    </dl>
                  </div>
                </li>
              ))}
            </ol>
            <p className={deployment.disclaimer}>
              {localizeCopy(
                "Figures are as reported by each study’s authors, on their benchmarks and models. They are not Superspace results, and they are not the source of the illustrative rates above. Each study was checked against its original arXiv record in December 2026.",
              )}
            </p>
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
