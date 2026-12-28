import { useCopy } from "@/i18n/copy";
import { HeroHeading, EntranceHeading } from "@/components/entrance-heading";
import { Link } from "@/i18n/navigation";
import { Header } from "./header";
import { Footer } from "./footer";
import { HeaderThemeScope } from "./header-theme";
import { SectionMap } from "./section-map";
import type { EditorialChapter } from "@/lib/editorial-content";
import type { CulturalInput, Publication } from "@/lib/institutional-content";
import styles from "./company-story.module.css";

export function CompanyStory({
  chapters,
  about = false,
  publications = [],
  inputs = [],
  showInputs = false,
}: {
  chapters: EditorialChapter[];
  about?: boolean;
  publications?: Publication[];
  inputs?: CulturalInput[];
  showInputs?: boolean;
}) {
  const copy = useCopy();
  const map = [
    ...chapters.map(({ id, label }) => ({ id, label })),
    ...(about ? [{ id: "writings", label: "Selected writings" }] : []),
    ...(about && showInputs ? [{ id: "inputs", label: "Inputs" }] : []),
  ];

  return (
    <HeaderThemeScope defaultTone="light" data-theme="light" className="site-v2 editorial company-editorial">
      <a className="skip-link" href="#main-content">
        {copy("Skip to content")}
      </a>
      <Header desktopBookingLabel="Book a demo" editorial mobileCtaAlways />
      <main id="main-content" className={styles.layout}>
        <aside className={styles.aside}>
          <SectionMap sections={map} />
          <nav className={styles.related} aria-label={copy("More about Superspace")}>
            <span className={styles.relatedLabel}>{copy("More about Superspace")}</span>
            <Link href="/journal">{copy("Journal")}</Link>
            <Link href={about ? "/manifesto" : "/company"}>{copy(about ? "Manifesto" : "Company")}</Link>
            <Link href="/labs">{copy("Labs")}</Link>
            <Link href="/careers">{copy("Careers")}</Link>
          </nav>
        </aside>
        <article className={styles.article}>
          {chapters.map((chapter, index) => (
            <section
              id={chapter.id}
              key={chapter.id}
              className={styles.chapter}
              aria-labelledby={`${chapter.id}-title`}
            >
              <span className={styles.chapterLabel}>{copy(chapter.label)}</span>
              {index === 0 ? (
                <HeroHeading id={`${chapter.id}-title`}>{copy(chapter.title)}</HeroHeading>
              ) : (
                <EntranceHeading id={`${chapter.id}-title`}>{copy(chapter.title)}</EntranceHeading>
              )}
              {chapter.blocks.map((block, i) => (
                <p key={i}>{block.strong ? <strong>{copy(block.text)}</strong> : copy(block.text)}</p>
              ))}
              {chapter.id === "beyond" && (
                <Link className={styles.textLink} href="/labs">
                  {copy("Explore Superspace Labs")} →
                </Link>
              )}
            </section>
          ))}
          {about && (
            <section id="writings" className={styles.chapter} aria-labelledby="writings-title">
              <EntranceHeading id="writings-title">{copy("Selected writings")}</EntranceHeading>
              {publications.length ? (
                <ol className={styles.cards}>
                  {publications.map((publication) => (
                    <li key={publication.slug}>
                      <Link href={`/journal/${publication.slug}`}>
                        <span>{publication.category}</span>
                        <h3>{publication.title}</h3>
                        <p>{publication.description}</p>
                      </Link>
                    </li>
                  ))}
                </ol>
              ) : (
                <p>{copy("No publications are selected yet.")}</p>
              )}
              <Link className={styles.textLink} href="/journal">
                {copy("Visit the Journal")} →
              </Link>
            </section>
          )}
          {about && showInputs && (
            <section id="inputs" className={styles.chapter} aria-labelledby="inputs-title">
              <EntranceHeading id="inputs-title">{copy("Inputs")}</EntranceHeading>
              <p>{copy("Some of the books, papers, music, films, and tools that have shaped our thinking.")}</p>
              <p>{copy("An occasionally updated collection from the people building Superspace.")}</p>
              {inputs.length ? (
                <ol className={styles.cards}>
                  {inputs.map((entry) => (
                    <li key={`${entry.type}-${entry.title}`}>
                      <a href={entry.url} target="_blank" rel="noreferrer">
                        <span>{copy(entry.type)}</span>
                        <h3>{entry.title}</h3>
                        <p>
                          {entry.creator}
                          {entry.year ? ` · ${entry.year}` : ""}
                        </p>
                        {entry.annotation && <p>{entry.annotation}</p>}
                      </a>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className={styles.previewNote}>
                  {copy("Preview only: add approved entries to publish this section.")}
                </p>
              )}
            </section>
          )}
          {about && (
            <figure className={styles.quote}>
              <blockquote>{copy("“The pleasure is to play.”")}</blockquote>
              <figcaption>{copy("Motörhead, Ace of Spades (1980).")}</figcaption>
            </figure>
          )}
        </article>
      </main>
      <Footer cta={null} compact home />
    </HeaderThemeScope>
  );
}
