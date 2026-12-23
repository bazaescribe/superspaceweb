import "../../editorial.css";

import { setRequestLocale } from "next-intl/server";
import { KukulkanStack } from "@/components/editorial/kukulkan-stack";
import { OntologyMechanism } from "@/components/editorial/ontology-mechanism";
import { PlatformLinks } from "@/components/editorial/platform-links";
import {
  Container,
  FeatureGrid,
  FinalCTA,
  MarketingLayout,
  PageHero,
  Section,
  SectionHeading,
} from "@/components/editorial/primitives";
import { createPageMetadata } from "@/i18n/metadata";
import { useCopy } from "@/i18n/copy";
import { productCapabilities } from "@/lib/editorial/capabilities";
import { closing } from "@/lib/editorial/pages";
import { ontologyHero } from "@/lib/editorial/platform";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return createPageMetadata({ title: "Ontology", description: ontologyHero.text, path: "/ontology" });
}

function OntologyPage() {
  const copy = useCopy();
  return (
    <MarketingLayout>
      <PageHero
        id="ontology-title"
        {...ontologyHero}
        variant="product"
        placement="ontology_hero"
        secondary={{ label: "Explore the platform", href: "#mechanism" }}
      />
      <section id="mechanism" aria-labelledby="mechanism-title">
        <Container>
          <h2 className="sr-only" id="mechanism-title">
            {copy("How Ontology works")}
          </h2>
          <OntologyMechanism diagram={<KukulkanStack />} />
        </Container>
      </section>
      <Section id="capabilities">
        <SectionHeading
          id="capabilities-title"
          title="Everything you need to operate."
          text="A complete set of capabilities for your everyday operations."
          spacing="lg"
        />
        <FeatureGrid items={productCapabilities} />
      </Section>
      <PlatformLinks current="ontology" />
      <FinalCTA {...closing} placement="ontology_closing" />
    </MarketingLayout>
  );
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <OntologyPage />;
}
