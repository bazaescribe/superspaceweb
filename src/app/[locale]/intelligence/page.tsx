import "../../editorial.css";

import { HistoryIcon, LockKeyholeIcon, ShieldEnergyIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";
import { BookingLink } from "@/components/booking-link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { HeaderThemeScope } from "@/components/header-theme";
import { createPageMetadata } from "@/i18n/metadata";
import { InferenceChart } from "./inference-chart";
import { ProviderMarquee } from "./provider-marquee";
import { Reliability } from "./reliability";
import { UseCaseCarousel } from "./use-case-carousel";
import styles from "./intelligence.module.css";

const assets = "/assets/intelligence";
const description =
  "Give AI the context to spot exceptions, recommend the next step, and act within the permissions you set.";

const security = [
  {
    image: "access",
    icon: LockKeyholeIcon,
    title: "Access scoped to each task",
    text: "The agent works with the records made available for each task.",
  },
  {
    image: "permissions",
    icon: ShieldEnergyIcon,
    title: "Permissions enforced by the platform",
    text: "Superspace checks permissions, business rules, and workflow state before an action runs.",
  },
  {
    image: "trace",
    icon: HistoryIcon,
    title: "Traceable actions",
    text: "See what ran, who or what initiated it, and when.",
  },
];

const useCases = [
  {
    image: "shipping",
    title: "Preventing costly shipping delays.",
    text: "Identify deadlines and recommend preventive actions before charges accrue.",
    category: "Logistics",
  },
  {
    image: "production",
    title: "Keeping production moving.",
    text: "Identify material and equipment constraints before production stalls.",
    category: "Manufacturing",
  },
  {
    image: "mistakes",
    title: "Catching mistakes before they propagate.",
    text: "Flag missing information before work moves forward.",
    category: "Cross-industry",
  },
  {
    image: "inventory",
    title: "Anticipating inventory shortages.",
    text: "Connect inventory, incoming shipments, and customer commitments.",
    category: "Distribution",
  },
];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return createPageMetadata({
    title: "Intelligence — AI that understands how your business works",
    description,
    path: "/intelligence",
  });
}

function SectionHeading({ id, title, children }: { id: string; title: ReactNode; children: ReactNode }) {
  return (
    <div className={styles.heading}>
      <h2 id={id}>{title}</h2>
      <p>{children}</p>
    </div>
  );
}

export default async function IntelligencePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <HeaderThemeScope defaultTone="light" data-theme="light" className="site-v2 editorial">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header desktopBookingLabel="Book a demo" />
      <main id="main-content" className={styles.page} lang="en">
        <section className={`shell ${styles.hero}`} aria-labelledby="intelligence-title">
          <div>
            <h1 id="intelligence-title">
              AI that understands how <br className={styles.desktopBreak} />
              your business works.
            </h1>
            <p>{description}</p>
            <div className={styles.actions}>
              <BookingLink placement="intelligence_hero" className={styles.booking} />
              <a className={styles.ghost} href="#reliability">
                Explore the technology
              </a>
            </div>
          </div>
          <Image
            src={`${assets}/hero.webp`}
            alt="Superspace workspace showing how an agent uses operational records to prepare a proposed action for review."
            width={2560}
            height={1662}
            sizes="(max-width: 1352px) 95vw, 1280px"
            loading="eager"
            fetchPriority="high"
            className={styles.heroImage}
          />
        </section>

        <section
          className={`shell ${styles.section} ${styles.spacious}`}
          id="reliability"
          aria-labelledby="reliability-title"
        >
          <SectionHeading
            id="reliability-title"
            title={
              <>
                More tasks completed.
                <br />
                Fewer mistakes to fix.
              </>
            }
          >
            Give AI a shared view of your records, how they relate, and where work stands. It can spot exceptions, check
            rules, and flag missing information before work moves forward.
          </SectionHeading>
          <Reliability />
        </section>

        <section className={`shell ${styles.section}`} id="security" aria-labelledby="security-title">
          <SectionHeading id="security-title" title="Designed for security and reliability.">
            AI can make recommendations and take permitted actions. Superspace controls which records it can access for
            each task and checks each action against your permissions and business rules before it runs.
          </SectionHeading>
          <div className={styles.securityGrid}>
            {security.map(({ image, icon, title, text }) => (
              <article key={image}>
                <div className={styles.securityArt}>
                  <Image
                    src={`${assets}/${image}.webp`}
                    alt=""
                    fill
                    sizes="(max-width: 720px) 94vw, (max-width: 1352px) 31vw, 411px"
                  />
                  <HugeiconsIcon icon={icon} size={96} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className={`shell ${styles.section} ${styles.spacious}`}
          id="economics"
          aria-labelledby="economics-title"
        >
          <SectionHeading id="economics-title" title="Lower inference costs as work scales.">
            Superspace gives AI the context it needs for each task and checks business rules in the platform. That can
            reduce how much the model has to process per attempt.
          </SectionHeading>
          <InferenceChart />
        </section>

        <section className={`shell ${styles.section}`} id="models" aria-labelledby="models-title">
          <SectionHeading id="models-title" title="The right model for each task.">
            Keep your operational context, rules, and workflows in one place. Use lower-cost models for routine work and
            more capable models when the task calls for them.
          </SectionHeading>
          <ProviderMarquee />
          <p className={styles.note}>
            Provider availability depends on the models and integrations enabled for your organization.
          </p>
        </section>

        <section className={`shell ${styles.section}`} id="use-cases" aria-labelledby="use-cases-title">
          <SectionHeading id="use-cases-title" title="Intelligence in practice.">
            See how teams can apply the same capabilities across logistics, manufacturing, and distribution.
          </SectionHeading>
          <UseCaseCarousel>
            {useCases.map(({ image, title, text, category }) => (
              <li key={image}>
                <article className={styles.caseCard}>
                  <div className={styles.casePhoto}>
                    <Image
                      src={`${assets}/${image}.webp`}
                      alt=""
                      fill
                      sizes="(max-width: 480px) 80vw, (max-width: 950px) 48vw, (max-width: 1352px) 24vw, 296px"
                    />
                  </div>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                    <p className={styles.category}>{category}</p>
                  </div>
                </article>
              </li>
            ))}
          </UseCaseCarousel>
        </section>

        <section className={`shell ${styles.section}`} aria-labelledby="intelligence-cta">
          <div className={styles.cta}>
            <SectionHeading id="intelligence-cta" title="Build reliable intelligence on top of your operations.">
              See how Superspace could support your team’s workflows.
            </SectionHeading>
            <BookingLink placement="intelligence_closing" className={styles.closingBooking} />
          </div>
        </section>
      </main>
      <Footer cta={null} compact />
    </HeaderThemeScope>
  );
}
