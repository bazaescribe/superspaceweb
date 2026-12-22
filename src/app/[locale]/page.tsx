import "../editorial.css";

import type { Viewport } from "next";
import { setRequestLocale } from "next-intl/server";
import Image from "next/image";
import Link from "next/link";
import { useLocale } from "next-intl";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { EditorialCarousel } from "@/components/editorial/editorial-carousel";
import { HomeFoundation } from "@/components/editorial/home-foundation";
import styles from "@/components/editorial/home-refresh.module.css";
import { FinalCTA, MarketingLayout, PageHero, Section, SectionHeading } from "@/components/editorial/primitives";
import { useCopy } from "@/i18n/copy";
import { ignitionPathForLocale } from "@/i18n/ignition-path";
import { createPageMetadata } from "@/i18n/metadata";
import { closing, home } from "@/lib/editorial/pages";
import { HomeReliability } from "./intelligence/reliability";

const assets = "/assets/editorial/home-refresh";

export const viewport: Viewport = {
  themeColor: [{ media: "(max-width: 767px)", color: "#141414" }],
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return createPageMetadata({
    title: "Superspace — Make AI understand how your business works",
    description: home.hero.text,
    path: "/",
    absoluteTitle: true,
  });
}

function CopilotPreview() {
  return (
    <div className={styles.copilot} aria-hidden="true">
      <div className={styles.copilotSidebar}>
        <strong>Sales assistant</strong>
        <p>Track your deals, prep for sales calls, and draft follow-ups.</p>
        <ul>
          <li>＋ New chat</li>
          <li>◫ Pipeline</li>
          <li>◇ Deals</li>
          <li>◷ Calendar</li>
        </ul>
        <small>Recent conversations</small>
        <ul>
          <li data-selected="true">Draft follow-ups for open deals</li>
          <li>Prepare for next week’s sales calls</li>
          <li>Pricing strategy review</li>
        </ul>
      </div>
      <div className={styles.copilotConversation}>
        <strong>Draft follow-ups for open deals</strong>
        <p>I found two open deals that are ready for a follow-up.</p>
        <div>
          <strong>2 follow-up drafts ready for review</strong>
          <p>2 drafts · Awaiting your approval</p>
        </div>
      </div>
    </div>
  );
}

function Home() {
  const copy = useCopy();
  const locale = useLocale();
  const { hero, foundation, intelligence, industries, partners } = home;
  return (
    <MarketingLayout home>
      <PageHero
        id="home-title"
        title={hero.title}
        text={hero.text}
        media={hero.media}
        placement="home_hero"
        secondary={{ label: "Explore the platform", href: "/product" }}
        home
      />

      <Section id="programs" label={copy("Technology programs")}>
        <div className={styles.programs}>
          <p>{copy("Supported by leading technology programs.")}</p>
          <div className={styles.programLogos}>
            <Image src={`${assets}/aws-startups.png`} alt="AWS Startups" width={142} height={40} unoptimized />
            <Image src={`${assets}/nvidia-inception.svg`} alt="NVIDIA Inception Program" width={109} height={40} />
          </div>
          <small>
            {copy(
              "© 2025 NVIDIA, the NVIDIA logo, and NVIDIA Inception are trademarks and/or registered trademarks of NVIDIA Corporation in the U.S. and other countries.",
            )}
          </small>
        </div>
      </Section>

      <Section id="intelligence">
        <SectionHeading id="intelligence-title" title={intelligence.title} text={intelligence.text} spacing="lg" />
        <EditorialCarousel label={intelligence.title} tileWidth={800} tileHeight={493.333} variant="home">
          {intelligence.items.map(({ id, title, text }) => (
            <article key={id} data-example={id} className={styles.aiCard}>
              <div className={styles.aiCopy}>
                <h3>{copy(title)}</h3>
                <p>{copy(text)}</p>
              </div>
              <div className={styles.aiPreview} aria-hidden="true">
                {id === "operational" && (
                  <Image src={`${assets}/operations-preview.png`} alt="" width={400} height={437} unoptimized />
                )}
                {id === "automation" && (
                  <Image src={`${assets}/workflow.webp`} alt="" width={3024} height={1964} sizes="1512px" />
                )}
                {id === "review" && <CopilotPreview />}
                {id === "assistant" && (
                  <Image src={`${assets}/assistant.webp`} alt="" width={1540} height={1964} sizes="770px" />
                )}
              </div>
            </article>
          ))}
        </EditorialCarousel>
      </Section>

      <Section id="foundation" label={copy(foundation.title)}>
        <HomeFoundation>
          <SectionHeading title={foundation.title} text={foundation.text} spacing="lg" />
        </HomeFoundation>
      </Section>

      <Section id="reliability">
        <SectionHeading
          id="reliability-title"
          title="Context changes everything."
          text="Explore how structured operational context can improve AI performance on business tasks."
          spacing="lg"
        />
        <HomeReliability />
      </Section>

      <Section id="industries">
        <SectionHeading id="industries-title" title={industries.title} text={industries.text} />
        <div className={styles.industries}>
          {industries.items.map(({ id, title, text }) => (
            <article key={id} id={`industry-${id}`}>
              <div className={styles.industryImage}>
                <Image src={`${assets}/${id}.webp`} alt="" fill sizes="(max-width: 767px) 50vw, 296px" />
              </div>
              <h3>{copy(title)}</h3>
              <p>{copy(text)}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="design-partners">
        <div className={styles.partners}>
          <div>
            <SectionHeading id="design-partners-title" title={partners.title} text={partners.text} />
            <Link className="button button--inverse editorial-button" href={ignitionPathForLocale(locale)}>
              {copy("Become a design partner")}
              <HugeiconsIcon icon={ArrowRight02Icon} size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>

      <FinalCTA title={closing.title} text={closing.text} placement="home_closing" />
    </MarketingLayout>
  );
}

export default async function LocalizedPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Home />;
}
