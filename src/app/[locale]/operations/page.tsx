import "../../editorial.css";

import { setRequestLocale } from "next-intl/server";
import { EditorialCarousel } from "@/components/editorial/editorial-carousel";
import { IntelligenceExamples } from "@/components/editorial/intelligence-examples";
import { PlatformLinks } from "@/components/editorial/platform-links";
import { ProcessExamples } from "@/components/editorial/process-examples";
import {
  FeatureGrid,
  FinalCTA,
  MarketingLayout,
  PageHero,
  Section,
  SectionHeading,
} from "@/components/editorial/primitives";
import styles from "@/components/editorial/platform.module.css";
import { useCopy } from "@/i18n/copy";
import { createPageMetadata } from "@/i18n/metadata";
import { closing } from "@/lib/editorial/pages";
import {
  operationsAutomation,
  operationsCapabilities,
  operationsExtensions,
  operationsHero,
} from "@/lib/editorial/platform";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return createPageMetadata({ title: "Operations", description: operationsHero.text, path: "/operations" });
}

function OperationsPage() {
  const copy = useCopy();
  return (
    <MarketingLayout>
      <PageHero
        id="operations-title"
        {...operationsHero}
        variant="product"
        placement="operations_hero"
        secondary={{ label: "Explore the platform", href: "#processes" }}
      />

      <Section id="processes">
        <SectionHeading
          id="processes-title"
          title="Give every process a clear path forward."
          text="Define how work moves through your business, what needs to happen at every stage and the conditions that must be met before moving forward."
          size="md"
        />
        <ProcessExamples label="Operational process examples" type="operations" />
      </Section>

      <Section id="automation">
        <SectionHeading
          id="automation-title"
          title="Less coordination. More progress."
          text="Automate routine work, respond to operational changes and give your teams the clarity to focus on what matters."
          spacing="lg"
          size="md"
        />
        <IntelligenceExamples label="Automation and operational attention" items={operationsAutomation} />
      </Section>

      <Section id="extensions">
        <SectionHeading
          id="extensions-title"
          title="Extend your operations without starting over."
          text="Build on reusable operational capabilities that adapt to your business model, processes and rules as your needs evolve."
          size="md"
        />
        <EditorialCarousel label="Operational capabilities" tileWidth={400} tileHeight={248} variant="gallery">
          {operationsExtensions.map(({ title, text }) => (
            <article key={title} className={styles.lozenge}>
              <h3>{copy(title)}</h3>
              <p>{copy(text)}</p>
            </article>
          ))}
        </EditorialCarousel>
      </Section>

      <Section id="governance">
        <SectionHeading
          id="governance-title"
          title="Stay in control as your operations scale."
          text="Maintain clear responsibilities, consistent business rules and full visibility into how work gets done across your organization."
          spacing="lg"
          size="md"
        />
        <FeatureGrid items={operationsCapabilities} />
      </Section>

      <PlatformLinks current="operations" />
      <FinalCTA {...closing} placement="operations_closing" />
    </MarketingLayout>
  );
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <OperationsPage />;
}
