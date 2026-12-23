import "../../editorial.css";

import { setRequestLocale } from "next-intl/server";
import { DeploymentTradeoffChart } from "@/components/deployment-tradeoff-chart";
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
import { createPageMetadata } from "@/i18n/metadata";
import { applicationsCapabilities, applicationsHero } from "@/lib/editorial/platform";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return createPageMetadata({ title: "Applications", description: applicationsHero.text, path: "/applications" });
}

export default async function ApplicationsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <MarketingLayout>
      <PageHero
        id="applications-title"
        {...applicationsHero}
        variant="product"
        placement="applications_hero"
        secondary={{ label: "Explore the platform", href: "#examples" }}
      />

      <Section id="examples">
        <SectionHeading
          id="examples-title"
          title="The app you’ve been dreaming of, closer than you could even imagine."
          text="Superspace uses your business model to generate the interfaces and connections that automate your day-to-day operations. It can also help you tackle more complex workflows."
          size="md"
          spacing="lg"
        />
        <ProcessExamples label="Operational app examples" type="applications" />
      </Section>

      <Section id="tradeoffs">
        <SectionHeading
          id="tradeoffs-title"
          title="The fit of custom software. The economics of a platform."
          text="Superspace Custom Apps fit your workflow. No need to build, maintain, or update them."
          size="md"
        />
        <DeploymentTradeoffChart variant="applications" />
      </Section>

      <Section id="app-capabilities">
        <SectionHeading
          id="app-capabilities-title"
          title="Stay in control as your operation grows."
          size="md"
          spacing="lg"
        />
        <FeatureGrid items={applicationsCapabilities} />
      </Section>

      <PlatformLinks
        current="applications"
        title="See how Superspace works."
        text="Explore how your data, workflows and recommendations come together in one platform."
      />
      <FinalCTA
        title="See what Superspace could do for your team."
        text="Bring a workflow you want to improve. We’ll walk through how it could work in Superspace."
        placement="applications_closing"
      />
    </MarketingLayout>
  );
}
