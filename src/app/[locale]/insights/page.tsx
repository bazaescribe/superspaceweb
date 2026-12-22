import Image from "next/image";
import { setRequestLocale } from "next-intl/server";

import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { HeaderThemeScope } from "@/components/header-theme";
import { SiteHero } from "@/components/site-hero";
import { useCopy } from "@/i18n/copy";
import { createPageMetadata } from "@/i18n/metadata";
import { Link } from "@/i18n/navigation";
import { getInsights } from "@/lib/insights";

import styles from "./insights.module.css";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const metadata = await createPageMetadata({
    title: "Insights",
    description:
      "Technical articles, industry perspectives, product insights, benchmarks and case studies from Superspace.",
    path: "/insights",
  });
  return {
    ...metadata,
    alternates: {
      ...metadata.alternates,
      types: { "application/rss+xml": `/${locale}/insights/rss.xml` },
    },
  };
}

function InsightsPage({ locale }: { locale: string }) {
  const localizeCopy = useCopy();
  const articles = getInsights(locale);
  const dateFormatter = new Intl.DateTimeFormat(locale === "es" ? "es-MX" : "en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  });

  return (
    <HeaderThemeScope className={`site-v2 ${styles.page}`}>
      <a className="skip-link" href="#main-content">
        {localizeCopy("Skip to content")}
      </a>
      <Header />
      <main id="main-content">
        <SiteHero
          title={localizeCopy("Insights")}
          intro={localizeCopy(
            "Technical articles, industry perspectives, product insights, benchmarks and case studies from Superspace.",
          )}
        />
        <section className={`shell ${styles.index}`} aria-label={localizeCopy("Published insights")}>
          <a className={styles.feedLink} href={`/${locale}/insights/rss.xml`}>
            {localizeCopy("Follow the RSS feed")}
          </a>
          {articles.length ? (
            <ol className={styles.grid}>
              {articles.map((article) => (
                <li className={styles.item} key={article.slug}>
                  <Link className={styles.card} href={`/insights/${article.slug}`}>
                    {article.coverImage && (
                      <div className={styles.cover}>
                        <Image
                          src={article.coverImage}
                          alt={article.coverAlt ?? ""}
                          fill
                          sizes="(max-width: 720px) 100vw, 50vw"
                        />
                      </div>
                    )}
                    <div className={styles.meta}>
                      <time dateTime={article.publishedAt}>
                        {dateFormatter.format(new Date(`${article.publishedAt}T00:00:00Z`))}
                      </time>
                      <span aria-hidden="true">·</span>
                      <span>
                        {article.readingMinutes} {localizeCopy("min read")}
                      </span>
                      {article.status === "draft" && <span className={styles.draft}>{localizeCopy("Draft")}</span>}
                    </div>
                    <h2 className={styles.title}>{article.title}</h2>
                    <p className={styles.description}>{article.description}</p>
                    <div className={styles.categories} aria-label={localizeCopy("Categories")}>
                      {article.categories.join(" · ")}
                    </div>
                  </Link>
                </li>
              ))}
            </ol>
          ) : (
            <p className={styles.empty}>{localizeCopy("New insights are coming soon.")}</p>
          )}
        </section>
      </main>
      <Footer />
    </HeaderThemeScope>
  );
}

export default async function LocalizedInsightsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <InsightsPage locale={locale} />;
}
