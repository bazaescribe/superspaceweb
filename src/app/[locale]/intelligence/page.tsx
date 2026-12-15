import "../../editorial.css";

import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { useCopy } from "@/i18n/copy";
import {
  ContextScaleChart,
  FrontierChart,
  InferenceScenarioChart,
  TaskReliabilityChart,
} from "@/components/editorial/charts/research-charts";
import { ValidationPreview, InventoryPreview } from "@/components/editorial/editorial-preview";
import { EditorialCarousel } from "@/components/editorial/editorial-carousel";
import {
  EditorialTile,
  FeatureGrid,
  FinalCTA,
  MarketingLayout,
  PageHero,
  ResearchCards,
  Section,
  SectionHeading,
} from "@/components/editorial/primitives";
import sections from "@/components/editorial/sections.module.css";
import { createPageMetadata } from "@/i18n/metadata";
import { governedCapabilities } from "@/lib/editorial/capabilities";
import { intelligencePage as page } from "@/lib/editorial/pages";
import { providers, research } from "@/lib/editorial/research";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return createPageMetadata({
    title: "Intelligence — AI that understands how your business works.",
    description:
      "Give AI the operational knowledge, context and capabilities it needs to deliver reliable results across your business.",
    path: "/intelligence",
  });
}

function IntelligencePage() {
  const copy = useCopy();
  return (
    <MarketingLayout>
      <PageHero
        id="intelligence-title"
        title={page.hero.title}
        text={page.hero.text}
        media={page.hero.media}
        placement="intelligence_hero"
        secondary={{ label: "Explore the technology", href: "#reliability" }}
      />

      <Section id="models">
        <SectionHeading id="models-title" title={page.models.title} text={page.models.text} />
        <ul className={sections.providers}>
          {providers.map((provider) => (
            <li key={provider.name}>
              <Image
                src={`/assets/editorial/providers/${provider.file}.png`}
                width={provider.width}
                height={provider.height}
                alt={provider.name}
              />
            </li>
          ))}
        </ul>
        <p className={sections.providerNote}>{copy(page.models.note)}</p>
      </Section>

      <Section id="reliability">
        <SectionHeading id="reliability-title" title={page.frontier.title} text={page.frontier.text} spacing="lg" />
        <div className={sections.stackGap}>
          <FrontierChart />
          <ResearchCards items={research} />
        </div>
      </Section>

      <Section id="economics">
        <SectionHeading id="economics-title" title={page.scenario.title} text={page.scenario.text} spacing="lg" />
        <InferenceScenarioChart />
      </Section>

      <Section id="context">
        <SectionHeading id="context-title" title={page.context.title} text={page.context.text} spacing="lg" />
        <ContextScaleChart />
      </Section>

      <Section id="decisions">
        <SectionHeading id="decisions-title" title={page.reliability.title} text={page.reliability.text} spacing="lg" />
        <div className={sections.stackGap}>
          <TaskReliabilityChart />
          <ResearchCards items={research} />
        </div>
      </Section>

      <Section id="practice">
        <SectionHeading id="practice-title" title={page.practice.title} text={page.practice.text} />
        <EditorialCarousel label="Intelligence in practice" tileWidth={600} tileHeight={400}>
          {page.practice.items.map((item, index) =>
            "media" in item && item.media ? (
              <EditorialTile
                key={item.title}
                item={{ ...item, media: item.media }}
                sizes="(max-width: 560px) 84vw, 600px"
              />
            ) : (
              <EditorialTile
                key={item.title}
                item={item}
                visual={index === 2 ? <ValidationPreview /> : <InventoryPreview />}
              />
            ),
          )}
        </EditorialCarousel>
      </Section>

      <Section id="governed">
        <SectionHeading id="governed-title" title={page.governed.title} text={page.governed.text} />
        <FeatureGrid items={governedCapabilities} />
      </Section>

      <FinalCTA title={page.closing.title} text={page.closing.text} placement="intelligence_closing" />
    </MarketingLayout>
  );
}

export default async function LocalizedPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <IntelligencePage />;
}
