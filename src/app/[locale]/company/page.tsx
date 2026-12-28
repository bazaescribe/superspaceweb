import "../../editorial.css";

import { setRequestLocale } from "next-intl/server";

import { CompanyStory } from "@/components/company-story";
import { createPageMetadata } from "@/i18n/metadata";
import { aboutSections } from "@/lib/editorial-content";
import { draftsAreVisible, getFeaturedInputs, getFeaturedPublications } from "@/lib/institutional-content";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return createPageMetadata({
    title: "Company — Foundations for the autonomous enterprise",
    description:
      "Superspace's identity, technological thesis, origins, selected writing, and long-term ambition for governed autonomous operations.",
    path: "/company",
  });
}

export default async function LocalizedCompanyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const inputs = getFeaturedInputs();
  return (
    <CompanyStory
      chapters={aboutSections}
      about
      publications={getFeaturedPublications(locale)}
      inputs={inputs}
      showInputs={inputs.length > 0 || draftsAreVisible()}
    />
  );
}
