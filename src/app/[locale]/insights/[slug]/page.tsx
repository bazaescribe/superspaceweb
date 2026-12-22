/* eslint-disable @next/next/no-img-element */
import type { ComponentProps, ReactNode } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { setRequestLocale } from "next-intl/server";
import remarkGfm from "remark-gfm";

import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { HeaderThemeScope } from "@/components/header-theme";
import { JsonLd } from "@/components/json-ld";
import { Link } from "@/i18n/navigation";
import { getInsight, getInsightLocales, getInsightStaticParams } from "@/lib/insights";
import { siteName, siteUrl, socialImage } from "@/lib/seo";

import styles from "./article.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return getInsightStaticParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const article = getInsight(locale, slug);
  if (!article) return {};

  const path = `/insights/${article.slug}`;
  const localizedPath = `/${locale}${path}`;
  const locales = getInsightLocales(slug);
  const image = article.coverImage ? { url: article.coverImage, alt: article.coverAlt ?? article.title } : socialImage;

  return {
    title: article.title,
    description: article.description,
    alternates: {
      canonical: localizedPath,
      languages: {
        ...Object.fromEntries(locales.map((language) => [language, `/${language}${path}`])),
        "x-default": `/en${path}`,
      },
      types: { "application/rss+xml": `/${locale}/insights/rss.xml` },
    },
    robots: article.status === "draft" ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "article",
      locale: locale === "es" ? "es_MX" : "en_US",
      alternateLocale: locale === "es" ? "en_US" : "es_MX",
      siteName,
      title: article.title,
      description: article.description,
      url: localizedPath,
      publishedTime: `${article.publishedAt}T00:00:00.000Z`,
      modifiedTime: `${article.updatedAt ?? article.publishedAt}T00:00:00.000Z`,
      authors: article.authors.map(({ name }) => name),
      tags: article.categories,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      images: [article.coverImage ?? socialImage.url],
    },
  };
}

function ExternalAwareLink({ href = "", children, ...props }: ComponentProps<"a">) {
  const external = /^https?:\/\//.test(href);
  return (
    <a href={href} {...props} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
      {children}
    </a>
  );
}

function ResponsiveTable(props: ComponentProps<"table">) {
  return (
    <div className={styles.tableWrap}>
      <table {...props} />
    </div>
  );
}

function Callout({ children }: { children: ReactNode }) {
  return <aside className={styles.callout}>{children}</aside>;
}

const mdxComponents = {
  a: ExternalAwareLink,
  table: ResponsiveTable,
  img: (props: ComponentProps<"img">) => <img loading="lazy" {...props} alt={props.alt ?? ""} />,
  Callout,
};

export default async function InsightArticlePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const article = getInsight(locale, slug);
  if (!article) notFound();

  const languageTag = locale === "es" ? "es-MX" : "en-US";
  const dateFormatter = new Intl.DateTimeFormat(languageTag, { dateStyle: "long", timeZone: "UTC" });
  const publishedDate = dateFormatter.format(new Date(`${article.publishedAt}T00:00:00Z`));
  const articleUrl = new URL(`/${locale}/insights/${article.slug}`, siteUrl).toString();
  const imageUrl = new URL(article.coverImage ?? socialImage.url, siteUrl).toString();
  const labels =
    locale === "es"
      ? { back: "Volver a Insights", draft: "Borrador", min: "min de lectura", by: "Por" }
      : { back: "Back to Insights", draft: "Draft", min: "min read", by: "By" };

  return (
    <HeaderThemeScope className={`site-v2 ${styles.page}`}>
      <a className="skip-link" href="#main-content">
        {locale === "es" ? "Saltar al contenido" : "Skip to content"}
      </a>
      <Header />
      <main id="main-content">
        <article className={`shell ${styles.article}`}>
          <header className={styles.header}>
            <Link className={styles.back} href="/insights">
              ← {labels.back}
            </Link>
            {article.status === "draft" && <span className={styles.status}>{labels.draft}</span>}
            <div className={styles.categories}>{article.categories.join(" · ")}</div>
            <h1 className={styles.title}>{article.title}</h1>
            <p className={styles.description}>{article.description}</p>
            <div className={styles.byline}>
              <span>
                {labels.by} {article.authors.map(({ name }) => name).join(", ")}
              </span>
              <span aria-hidden="true">·</span>
              <time dateTime={article.publishedAt}>{publishedDate}</time>
              <span aria-hidden="true">·</span>
              <span>
                {article.readingMinutes} {labels.min}
              </span>
            </div>
          </header>
          {article.coverImage && (
            <div className={styles.cover}>
              <Image
                src={article.coverImage}
                alt={article.coverAlt ?? ""}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1280px"
              />
            </div>
          )}
          <div className={styles.prose}>
            <MDXRemote
              source={article.body}
              components={mdxComponents}
              options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
            />
          </div>
        </article>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "@id": `${articleUrl}#article`,
            headline: article.title,
            description: article.description,
            image: imageUrl,
            datePublished: article.publishedAt,
            dateModified: article.updatedAt ?? article.publishedAt,
            inLanguage: locale,
            mainEntityOfPage: articleUrl,
            author: article.authors.map(({ name }) => ({ "@type": "Person", name })),
            publisher: { "@id": `${siteUrl.origin}/#organization` },
            articleSection: article.categories,
          }}
        />
      </main>
      <Footer />
    </HeaderThemeScope>
  );
}
