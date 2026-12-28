import { setRequestLocale } from "next-intl/server";

import { MarketingLayout, PageHero, Section, SectionHeading } from "@/components/editorial/primitives";
import { useCopy } from "@/i18n/copy";
import { createPageMetadata } from "@/i18n/metadata";
import { Link } from "@/i18n/navigation";
import { getResearchProjects, maturityStates, researchDirections } from "@/lib/institutional-content";

import styles from "./labs.module.css";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return createPageMetadata({
    title: "Superspace Labs",
    description: "Applied research and experimental engineering for the future of autonomous operations.",
    path: "/labs",
  });
}

function Labs({ locale }: { locale: string }) {
  const copy = useCopy();
  const projects = getResearchProjects(locale);
  return (
    <MarketingLayout>
      <PageHero
        id="labs-title"
        title="Exploring the frontier of autonomous operations."
        text="Superspace Labs documents technical questions that may shape how enterprises perceive, understand, and act."
      />
      <Section id="directions">
        <SectionHeading
          id="directions-title"
          title="Research directions"
          text="Areas we intend to explore. They are not product announcements or claims of active research programs."
          spacing="lg"
        />
        <ol className={styles.grid}>
          {researchDirections.map(([title, description], index) => (
            <li key={title}>
              <span>0{index + 1}</span>
              <h3>{copy(title)}</h3>
              <p>{copy(description)}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section id="experiments">
        <SectionHeading
          id="experiments-title"
          title="Experimental systems"
          text="Projects organized around evidence, findings, and limits."
        />
        {projects.length ? (
          <ol className={styles.projects}>
            {projects.map((project) => (
              <li key={project.slug}>
                <Link href={`/labs/${project.slug}`}>
                  <span>{project.experimentId}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <small>{project.maturity}</small>
                </Link>
              </li>
            ))}
          </ol>
        ) : (
          <p className={styles.empty}>
            {copy("No experiments are public yet. The project system is ready for evidence-backed work.")}
          </p>
        )}
      </Section>
      <Section id="maturity">
        <SectionHeading
          id="maturity-title"
          title="Research maturity"
          text="States reflect actual progress, not marketing labels."
        />
        <dl className={styles.maturity}>
          {maturityStates.map(([state, description]) => (
            <div key={state}>
              <dt>{copy(state)}</dt>
              <dd>{copy(description)}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section id="progression">
        <div className={styles.progression}>
          <span>{copy("Research to product")}</span>
          <h2 id="progression-title">
            {copy("Question → system → findings → field validation → runtime integration → platform capability")}
          </h2>
          <p>{copy("Not every experiment should reach production. Negative results and limits are valid outcomes.")}</p>
        </div>
      </Section>
    </MarketingLayout>
  );
}

export default async function LocalizedLabsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Labs locale={locale} />;
}
