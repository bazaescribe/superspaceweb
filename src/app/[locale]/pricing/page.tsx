import "../../editorial.css";

import { setRequestLocale } from "next-intl/server";
import { EditorialCarousel } from "@/components/editorial/editorial-carousel";
import {
  FeatureGrid,
  FinalCTA,
  MarketingLayout,
  PageHero,
  Section,
  SectionHeading,
  TextLink,
} from "@/components/editorial/primitives";
import { ComparisonTable, FrequentlyAsked, PlanCard, PricingNotes } from "@/components/editorial/pricing";
import { createPageMetadata } from "@/i18n/metadata";
import { ignitionPathForLocale } from "@/i18n/ignition-path";
import { planCapabilities } from "@/lib/editorial/capabilities";
import { closing } from "@/lib/editorial/pages";
import { comparison, plans, pricingFaq, pricingNotes, pricingPage } from "@/lib/editorial/pricing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return createPageMetadata({
    title: "Pricing — Scale your operations, not your headcount.",
    description:
      "Predictable pricing that grows with the work your business does. Compare the Launch, Grow, Scale and Enterprise plans.",
    path: "/pricing",
  });
}

function PricingPage({ locale }: { locale: string }) {
  return (
    <MarketingLayout>
      <PageHero
        id="pricing-title"
        title={pricingPage.hero.title}
        text={pricingPage.hero.text}
        variant="pricing"
        placement="pricing_hero"
        secondary={{ label: "Explore the platform", href: "/ontology" }}
      >
        <EditorialCarousel
          label="Plans"
          tileWidth={360}
          tileHeight={510}
          staggerEntrance
          trailing={<TextLink href="/ontology">Explore the platform</TextLink>}
        >
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </EditorialCarousel>
        <PricingNotes notes={pricingNotes}>
          <a href={ignitionPathForLocale(locale)} className="underline underline-offset-4">
            Ignition
          </a>
        </PricingNotes>
      </PageHero>

      <Section id="included">
        <SectionHeading
          id="included-title"
          title={pricingPage.capabilities.title}
          text={pricingPage.capabilities.text}
          spacing="lg"
        />
        <FeatureGrid items={planCapabilities} />
        <div style={{ marginTop: 48 }}>
          <TextLink href="/ontology" variant="filled">
            Explore the platform
          </TextLink>
        </div>
      </Section>

      <Section id="comparison">
        <SectionHeading id="comparison-title" title={comparison.title} text={comparison.text} />
        <ComparisonTable columns={comparison.columns} rows={comparison.rows} caption={comparison.title} />
      </Section>

      <Section id="faq" labelledBy="faq-title">
        <FrequentlyAsked title={pricingFaq.title} items={pricingFaq.items} />
      </Section>

      <FinalCTA title={closing.title} text={closing.text} placement="pricing_closing" />
    </MarketingLayout>
  );
}

export default async function LocalizedPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <PricingPage locale={locale} />;
}
