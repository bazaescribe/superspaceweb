import { setRequestLocale } from "next-intl/server";

import { MarketingLayout, PageHero } from "@/components/editorial/primitives";
import { useCopy } from "@/i18n/copy";
import { createPageMetadata } from "@/i18n/metadata";
import { Link } from "@/i18n/navigation";
import { getPublications } from "@/lib/institutional-content";

import styles from "./journal.module.css";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const metadata = await createPageMetadata({
    title: "Journal",
    description: "Superspace writing on engineering, research, operations, and company building.",
    path: "/journal",
  });
  return {
    ...metadata,
    alternates: { ...metadata.alternates, types: { "application/rss+xml": `/${locale}/journal/rss.xml` } },
  };
}

function Journal({ locale }: { locale: string }) {
  const copy = useCopy();
  const publications = getPublications(locale);
  return (
    <MarketingLayout>
      <PageHero
        id="journal-title"
        title="Journal"
        text="Writing on engineering, research, operations, and the company we are building."
      />
      <section className={styles.index} aria-labelledby="journal-publications">
        <div className={styles.container}>
          <h2 className="sr-only" id="journal-publications">
            {copy("Journal publications")}
          </h2>
          <a className={styles.feed} href={`/${locale}/journal/rss.xml`}>
            {copy("Follow the RSS feed")}
          </a>
          {publications.length ? (
            <ol className={styles.grid}>
              {publications.map((publication) => (
                <li key={publication.slug}>
                  <Link href={`/journal/${publication.slug}`}>
                    <div className={styles.meta}>
                      <span>{publication.category}</span>
                      {publication.status === "draft" && <span>{copy("Draft")}</span>}
                    </div>
                    <h3>{publication.title}</h3>
                    <p>{publication.description}</p>
                  </Link>
                </li>
              ))}
            </ol>
          ) : (
            <p className={styles.empty}>{copy("The Journal is being prepared. No publications are public yet.")}</p>
          )}
        </div>
      </section>
    </MarketingLayout>
  );
}

export default async function LocalizedJournalPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Journal locale={locale} />;
}
