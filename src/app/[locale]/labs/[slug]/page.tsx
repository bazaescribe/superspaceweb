import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

import { ResearchProjectArticle } from "@/components/institutional-content";
import {
  getResearchProject,
  getResearchProjectLocales,
  getResearchProjectStaticParams,
} from "@/lib/institutional-content";
import { siteName, socialImage } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getResearchProjectStaticParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getResearchProject(locale, slug);
  if (!project) return {};
  const path = `/labs/${slug}`;
  const localizedPath = `/${locale}${path}`;
  const locales = getResearchProjectLocales(slug);
  return {
    title: `${project.experimentId}: ${project.title}`,
    description: project.description,
    alternates: {
      canonical: localizedPath,
      languages: {
        ...Object.fromEntries(locales.map((language) => [language, `/${language}${path}`])),
        "x-default": `/en${path}`,
      },
    },
    robots: project.status === "draft" ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "article",
      locale: locale === "es" ? "es_MX" : "en_US",
      siteName,
      title: `${project.experimentId}: ${project.title}`,
      description: project.description,
      url: localizedPath,
      tags: [project.direction, project.maturity],
      images: [socialImage],
    },
  };
}

export default async function ResearchProjectPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const project = getResearchProject(locale, slug);
  if (!project) notFound();
  return <ResearchProjectArticle project={project} locale={locale} />;
}
