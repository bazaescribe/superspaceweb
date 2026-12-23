import "../../editorial.css";

import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { EditorialCarousel } from "@/components/editorial/editorial-carousel";
import { IntelligenceExamples } from "@/components/editorial/intelligence-examples";
import { PlatformLinks } from "@/components/editorial/platform-links";
import {
  Caption,
  FeatureGrid,
  FinalCTA,
  MarketingLayout,
  PageHero,
  Section,
  SectionHeading,
} from "@/components/editorial/primitives";
import { useCopy } from "@/i18n/copy";
import { createPageMetadata } from "@/i18n/metadata";
import { intelligenceExamples, intelligenceHero, intelligenceSecurity } from "@/lib/editorial/platform";
import { InferenceChart } from "./inference-chart";
import { ProviderMarquee } from "./provider-marquee";
import { Reliability } from "./reliability";
import styles from "./intelligence.module.css";

const useCases = [
  {
    image: "shipping",
    title: "Preventing costly shipping delays.",
    text: "Identify deadlines and recommend preventive actions before charges accrue.",
    category: "Logistics",
  },
  {
    image: "production",
    title: "Keeping production moving.",
    text: "Identify material and equipment constraints before production stalls.",
    category: "Manufacturing",
  },
  {
    image: "mistakes",
    title: "Catching mistakes before they propagate.",
    text: "Flag missing information before work moves forward.",
    category: "Cross-industry",
  },
  {
    image: "inventory",
    title: "Anticipating inventory shortages.",
    text: "Connect inventory, incoming shipments, and customer commitments.",
    category: "Distribution",
  },
];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return createPageMetadata({
    title: "Intelligence — AI that understands how your business works",
    description: intelligenceHero.text,
    path: "/intelligence",
  });
}

function IntelligencePage() {
  const copy = useCopy();
  return (
    <MarketingLayout>
      <PageHero
        id="intelligence-title"
        {...intelligenceHero}
        variant="product"
        placement="intelligence_hero"
        secondary={{ label: "Explore the platform", href: "#intelligence-at-work" }}
      />

      <Section id="intelligence-at-work">
        <SectionHeading
          id="intelligence-at-work-title"
          title="Intelligence where your business needs it."
          text="From everyday decisions to connected assistants, give AI a shared understanding of the work at hand."
          spacing="lg"
          size="md"
        />
        <IntelligenceExamples label="Intelligence at work" items={intelligenceExamples} />
      </Section>

      <Section id="reliability">
        <SectionHeading
          id="reliability-title"
          title="More tasks completed. Fewer mistakes to fix."
          text="Structured operational context connects records, relationships, states and business rules. It helps AI recognize missing information, evaluate decisions and avoid invalid actions."
          spacing="lg"
          size="md"
        />
        <Reliability />
      </Section>

      <Section id="economics">
        <SectionHeading
          id="economics-title"
          title="Reduce inference costs as work scales."
          text="By giving AI relevant context and checking business rules in the platform, Superspace can reduce the information a model needs to process. The modeled scenario below illustrates that potential."
          size="md"
        />
        <InferenceChart />
      </Section>

      <Section id="security">
        <SectionHeading
          id="security-title"
          title="Designed for security and reliability."
          text="Superspace scopes the records available to AI for each task and validates proposed actions against your permissions and business rules. People stay in control of execution."
          spacing="lg"
          size="md"
        />
        <FeatureGrid items={intelligenceSecurity} />
      </Section>

      <Section id="models">
        <SectionHeading
          id="models-title"
          title="The right model for each task."
          text="Keep operational context, rules and workflows in one place. Choose efficient models for routine work and more capable models when the task calls for them."
          size="md"
        />
        <ProviderMarquee />
        <p className={styles.note}>
          {copy("Provider availability depends on the models and integrations enabled for your organization.")}
        </p>
      </Section>

      <Section id="use-cases">
        <SectionHeading
          id="use-cases-title"
          title="Intelligence in practice."
          text="See how teams can apply the same capabilities across logistics, manufacturing, and distribution."
        />
        <EditorialCarousel label="Intelligence in practice." tileWidth={296} tileHeight={296} variant="gallery">
          {useCases.map(({ image, title, text, category }) => (
            <article key={image} className={styles.caseCard}>
              <div className={styles.casePhoto} data-photo={image}>
                <Image
                  src={`/assets/editorial/platform/practice-${image}.webp`}
                  alt=""
                  fill
                  sizes="(max-width: 767px) 90vw, 450px"
                />
              </div>
              <Caption title={title} text={text} meta={category} />
            </article>
          ))}
        </EditorialCarousel>
      </Section>

      <PlatformLinks current="intelligence" />
      <FinalCTA
        title="Build reliable intelligence on top of your operations."
        text="See how Superspace could support your team’s workflows."
        placement="intelligence_closing"
      />
    </MarketingLayout>
  );
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <IntelligencePage />;
}
