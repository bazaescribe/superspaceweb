import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

import { PublicationArticle } from "@/components/institutional-content";
import { JsonLd } from "@/components/json-ld";
import { getPublication, getPublicationLocales, getPublicationStaticParams } from "@/lib/institutional-content";
import { siteName, siteUrl, socialImage } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublicationStaticParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const publication = getPublication(locale, slug);
  if (!publication) return {};
  const path = `/journal/${slug}`;
  const localizedPath = `/${locale}${path}`;
  const locales = getPublicationLocales(slug);
  return {
    title: publication.seoTitle ?? publication.title,
    description: publication.seoDescription ?? publication.description,
    alternates: {
      canonical: localizedPath,
      languages: {
        ...Object.fromEntries(locales.map((language) => [language, `/${language}${path}`])),
        "x-default": `/en${path}`,
      },
      types: { "application/rss+xml": `/${locale}/journal/rss.xml` },
    },
    robots: publication.status === "draft" ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "article",
      locale: locale === "es" ? "es_MX" : "en_US",
      siteName,
      title: publication.title,
      description: publication.description,
      url: localizedPath,
      publishedTime: publication.publishedAt ? `${publication.publishedAt}T00:00:00.000Z` : undefined,
      modifiedTime: publication.updatedAt ? `${publication.updatedAt}T00:00:00.000Z` : undefined,
      authors: [publication.author],
      tags: publication.tags,
      images: [
        publication.coverImage
          ? { url: publication.coverImage, alt: publication.coverAlt ?? publication.title }
          : socialImage,
      ],
    },
  };
}

export default async function PublicationPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const publication = getPublication(locale, slug);
  if (!publication) notFound();
  const articleUrl = new URL(`/${locale}/journal/${slug}`, siteUrl).toString();
  return (
    <>
      <PublicationArticle publication={publication} locale={locale} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "@id": `${articleUrl}#article`,
          headline: publication.title,
          description: publication.description,
          datePublished: publication.publishedAt,
          dateModified: publication.updatedAt ?? publication.publishedAt,
          inLanguage: locale,
          mainEntityOfPage: articleUrl,
          author: { "@type": "Person", name: publication.author },
          publisher: { "@id": `${siteUrl.origin}/#organization` },
          articleSection: publication.category,
        }}
      />
    </>
  );
}
