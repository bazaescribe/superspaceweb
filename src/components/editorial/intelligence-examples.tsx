import type { ReactNode } from "react";
import Image from "next/image";
import { useCopy } from "@/i18n/copy";
import { EditorialCarousel } from "./editorial-carousel";
import styles from "./home-refresh.module.css";

const assets = "/assets/editorial/home-refresh";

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

export type IntelligenceExample = {
  id: "operational" | "automation" | "review" | "assistant";
  title: string;
  text: string;
};

export function IntelligenceExamples({
  label,
  items,
  trailing,
}: {
  label: string;
  items: readonly IntelligenceExample[];
  trailing?: ReactNode;
}) {
  const copy = useCopy();
  return (
    <EditorialCarousel label={label} tileWidth={800} tileHeight={493.333} variant="immersive" trailing={trailing}>
      {items.map(({ id, title, text }) => (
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
  );
}
