import "../editorial.css";

import { setRequestLocale } from "next-intl/server";

import { EditorialCarousel } from "@/components/editorial/editorial-carousel";
import {
  ArticleGrid,
  Caption,
  EndLink,
  EditorialTile,
  FinalCTA,
  MarketingLayout,
  MediaFrame,
  PageHero,
  Section,
  SectionHeading,
  TextLink,
} from "@/components/editorial/primitives";
import { DecisionsMedia, ModelMedia, TeamMedia } from "@/components/editorial/home-media";
import layout from "@/components/editorial/editorial.module.css";
import { WorkflowExamples } from "@/components/workflow-examples";
import { createPageMetadata } from "@/i18n/metadata";
import { closing, home } from "@/lib/editorial/pages";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return createPageMetadata({
    title: "Superspace — The operating platform for autonomous businesses.",
    description: "Model your business, run your operations and put AI to work on a single, governed platform.",
    path: "/",
    absoluteTitle: true,
  });
}

function Home() {
  const { hero, foundation, intelligence, operations, industries, stories } = home;
  return (
    <MarketingLayout home>
      <PageHero
        id="home-title"
        title={hero.title}
        text={hero.text}
        media={hero.media}
        placement="home_hero"
        secondary={{ label: "Explore the platform", href: "/product" }}
      />

      <Section id="foundation">
        <SectionHeading id="foundation-title" title={foundation.title} text={foundation.text} />
        <EditorialCarousel
          label="Shared foundation"
          tileWidth={600}
          tileHeight={400}
          trailing={<TextLink href="/product">Explore the platform</TextLink>}
        >
          {foundation.items.map((item) =>
            "media" in item && item.media ? (
              <EditorialTile
                key={item.title}
                item={{ ...item, media: item.media }}
                sizes="(max-width: 560px) 84vw, 600px"
              />
            ) : (
              <EditorialTile key={item.title} item={item} visual={<TeamMedia />} />
            ),
          )}
        </EditorialCarousel>
      </Section>

      <Section id="intelligence" tone="dark">
        <SectionHeading id="intelligence-title" title={intelligence.title} text={intelligence.text} />
        <div className={layout.pair}>
          {[intelligence.governance, intelligence.models].map((item) => (
            <figure className={layout.pairItem} key={item.title}>
              {item === intelligence.models ? (
                <ModelMedia label={item.media.alt} />
              ) : (
                <MediaFrame media={item.media} sizes="(max-width: 860px) 100vw, 846px" />
              )}
              <figcaption>
                <Caption title={item.title} text={item.text} size="lg" />
              </figcaption>
            </figure>
          ))}
        </div>
        <EndLink href="/intelligence">Explore intelligence</EndLink>
      </Section>

      <Section id="operations">
        <SectionHeading id="operations-title" title={operations.title} text={operations.text} />
        <EditorialCarousel label="Self-driving operations" tileWidth={480} tileHeight={576}>
          {operations.items.map((item) =>
            "media" in item && item.media ? (
              <EditorialTile
                key={item.title}
                item={{ ...item, media: item.media }}
                sizes="(max-width: 560px) 84vw, 480px"
              />
            ) : (
              <EditorialTile key={item.title} item={item} visual={<DecisionsMedia />} />
            ),
          )}
        </EditorialCarousel>
      </Section>

      <Section id="industries">
        <SectionHeading id="industries-title" title={industries.title} text={industries.text} />
        <WorkflowExamples editorial />
      </Section>

      <Section id="stories">
        <SectionHeading id="stories-title" title={stories.title} text={stories.text} />
        <ArticleGrid items={stories.items} />
      </Section>

      <FinalCTA title={closing.title} text={closing.text} placement="home_closing" />
    </MarketingLayout>
  );
}

export default async function LocalizedPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Home />;
}
