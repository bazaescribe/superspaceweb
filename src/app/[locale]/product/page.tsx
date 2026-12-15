import "../../editorial.css";

import { setRequestLocale } from "next-intl/server";
import { useCopy } from "@/i18n/copy";
import { EvolvePreview, WorkspacesPreview } from "@/components/editorial/editorial-preview";
import { EditorialCarousel } from "@/components/editorial/editorial-carousel";
import { KukulkanStack } from "@/components/editorial/kukulkan-stack";
import { ManagedStack } from "@/components/editorial/managed-stack";
import {
  EditorialTile,
  FeatureGrid,
  FinalCTA,
  MarketingLayout,
  PageHero,
  Section,
  SectionHeading,
} from "@/components/editorial/primitives";
import sections from "@/components/editorial/sections.module.css";
import { createPageMetadata } from "@/i18n/metadata";
import { productCapabilities } from "@/lib/editorial/capabilities";
import { closing, product } from "@/lib/editorial/pages";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return createPageMetadata({
    title: "Platform — One platform. Your entire operation.",
    description: "Model your business, connect your data and run your processes on a flexible, fully managed platform.",
    path: "/product",
  });
}

/** Which diagram layer each managed-platform point describes, in point order. */
const MANAGED_LAYERS = ["updates", "infrastructure", "platform"] as const;

function ProductPage() {
  const copy = useCopy();
  const { hero, modeling, managed, kukulkan, capabilities } = product;
  return (
    <MarketingLayout>
      <PageHero
        id="product-title"
        title={hero.title}
        text={hero.text}
        media={hero.media}
        placement="product_hero"
        secondary={{ label: "Explore the platform", href: "#modeling" }}
      />

      <Section id="modeling">
        <SectionHeading id="modeling-title" title={modeling.title} text={modeling.text} />
        <EditorialCarousel label="Modeling and customization" tileWidth={600} tileHeight={400}>
          {modeling.items.map((item, index) =>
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
                visual={index === 2 ? <EvolvePreview /> : <WorkspacesPreview />}
              />
            ),
          )}
        </EditorialCarousel>
      </Section>

      <Section id="managed" tone="dark">
        <SectionHeading id="managed-title" title={managed.title} text={managed.text} spacing="lg" />
        <div className={sections.managed}>
          <ul className={sections.points}>
            {managed.points.map((point, index) => (
              <li key={point.title} data-layer={MANAGED_LAYERS[index]}>
                <h3>{copy(point.title)}</h3>
                <p>{copy(point.text)}</p>
              </li>
            ))}
          </ul>
          <div className={sections.diagram}>
            <ManagedStack />
          </div>
        </div>
      </Section>

      <Section id="kukulkan">
        <SectionHeading id="kukulkan-title" title={kukulkan.title} text={kukulkan.text} spacing="lg" />
        <div className={sections.kukulkan}>
          {(["interaction", "engine", "foundation"] as const).map((key) => (
            <div className={sections.annotation} data-layer={key} key={key}>
              <h3>{copy(kukulkan.layers[key].title)}</h3>
              <p>{copy(kukulkan.layers[key].text)}</p>
            </div>
          ))}
          <div className={sections.diagram}>
            <KukulkanStack />
          </div>
        </div>
      </Section>

      <Section id="capabilities">
        <SectionHeading id="capabilities-title" title={capabilities.title} text={capabilities.text} spacing="lg" />
        <FeatureGrid items={productCapabilities} />
      </Section>

      <FinalCTA title={closing.title} text={closing.text} placement="product_closing" />
    </MarketingLayout>
  );
}

export default async function LocalizedPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ProductPage />;
}
