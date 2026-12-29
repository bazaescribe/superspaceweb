import type { ReactNode } from "react";
import Image from "next/image";

import { MarketingLayout, PageHero, TextLink } from "@/components/editorial/primitives";
import { Link } from "@/i18n/navigation";
import type { ContentBlock, Publication, ResearchProject } from "@/lib/institutional-content";

import styles from "./institutional-content.module.css";

export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return blocks.map((block, index) => {
    if (block.type === "heading") return <h2 key={index}>{block.text}</h2>;
    if (block.type === "paragraph") return <p key={index}>{block.text}</p>;
    if (block.type === "quote") return <blockquote key={index}>{block.text}</blockquote>;
    if (block.type === "list")
      return (
        <ul key={index}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    return (
      <pre key={index} data-language={block.language}>
        <code>{block.code}</code>
      </pre>
    );
  });
}

export function PublicationArticle({ publication, locale }: { publication: Publication; locale: string }) {
  const date = publication.publishedAt
    ? new Intl.DateTimeFormat(locale === "es" ? "es-MX" : "en-US", { dateStyle: "long", timeZone: "UTC" }).format(
        new Date(`${publication.publishedAt}T00:00:00Z`),
      )
    : undefined;
  return (
    <MarketingLayout>
      <article className={styles.article}>
        <header>
          <Link className={styles.back} href="/journal">
            ← {locale === "es" ? "Volver a Journal" : "Back to Journal"}
          </Link>
          {publication.status === "draft" && (
            <span className={styles.status}>{locale === "es" ? "Borrador" : "Draft"}</span>
          )}
          <span className={styles.eyebrow}>{publication.category}</span>
          <h1>{publication.title}</h1>
          <p className={styles.abstract}>{publication.description}</p>
          <div className={styles.meta}>
            <span>{publication.author}</span>
            {date && <time dateTime={publication.publishedAt}>{date}</time>}
          </div>
        </header>
        {publication.coverImage && (
          <Image src={publication.coverImage} alt={publication.coverAlt ?? ""} width={1280} height={720} />
        )}
        <div className={styles.prose}>
          <ContentBlocks blocks={publication.body} />
        </div>
      </article>
    </MarketingLayout>
  );
}

function ProjectSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export function ResearchProjectArticle({ project, locale }: { project: ResearchProject; locale: string }) {
  return (
    <MarketingLayout>
      <article className={styles.article}>
        <header>
          <Link className={styles.back} href="/labs">
            ← {locale === "es" ? "Volver a Labs" : "Back to Labs"}
          </Link>
          {project.status === "draft" && (
            <span className={styles.status}>{locale === "es" ? "Borrador" : "Draft"}</span>
          )}
          <span className={styles.eyebrow}>
            {project.experimentId} · {project.direction} · {project.maturity}
          </span>
          <h1>{project.title}</h1>
          <p className={styles.abstract}>{project.description}</p>
          <dl className={styles.summary}>
            <div>
              <dt>{locale === "es" ? "Pregunta" : "Research question"}</dt>
              <dd>{project.question}</dd>
            </div>
            {project.hypothesis && (
              <div>
                <dt>{locale === "es" ? "Hipótesis" : "Hypothesis"}</dt>
                <dd>{project.hypothesis}</dd>
              </div>
            )}
          </dl>
        </header>
        <div className={styles.prose}>
          <ProjectSection title={locale === "es" ? "Arquitectura" : "Technical architecture"}>
            <ContentBlocks blocks={project.architecture} />
          </ProjectSection>
          <ProjectSection title={locale === "es" ? "Método" : "Experimental methodology"}>
            <ContentBlocks blocks={project.methodology} />
          </ProjectSection>
          <ProjectSection title={locale === "es" ? "Hallazgos" : "Findings"}>
            <ContentBlocks blocks={project.findings} />
          </ProjectSection>
          <ProjectSection title={locale === "es" ? "Límites" : "Limitations"}>
            <ContentBlocks blocks={project.limitations} />
          </ProjectSection>
          <ProjectSection title={locale === "es" ? "Aplicaciones posibles" : "Potential applications"}>
            <ContentBlocks blocks={project.applications} />
          </ProjectSection>
          {project.platformPath && (
            <TextLink href={project.platformPath}>Explore the resulting platform capability</TextLink>
          )}
        </div>
      </article>
    </MarketingLayout>
  );
}

export function InstitutionalHero({ title, text }: { title: string; text: string }) {
  return <PageHero id="page-title" title={title} text={text} />;
}
