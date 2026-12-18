import "../../editorial.css";

import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { HugeiconsIcon } from "@hugeicons/react";
import { AiInnovation01Icon, Idea01Icon, UserGroupIcon } from "@hugeicons/core-free-icons";
import { Brand } from "@/components/header";
import { Container, MarketingLayout } from "@/components/editorial/primitives";
import { HeaderThemeRegion } from "@/components/header-theme";
import { Link } from "@/i18n/navigation";
import { createPageMetadata } from "@/i18n/metadata";
import { ignitionPath } from "@/i18n/ignition-path";
import copy from "@/i18n/ignition.json";
import operations from "../../../../public/assets/ignition/operations.webp";
import { IgnitionAnalytics, IgnitionBooking, ProcessLink } from "./interactions";
import styles from "./ignition.module.css";

type Props = { params: Promise<{ locale: string }> };
type PageProps = Props & { searchParams: Promise<Record<string, string | string[] | undefined>> };

const ignitionCalendar = "https://calendly.com/jlrosasb/30min";
const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return createPageMetadata({
    title: "Ignition | Superspace",
    description:
      locale === "es"
        ? "Lleva tu primera solución operativa a producción en semanas. Implementación desde USD 999 y plataforma desde USD 499/mes, con usuarios ilimitados."
        : "Get your first operational solution into production in weeks. Implementation from USD 999 and platform from USD 499/month, with unlimited team members.",
    path: ignitionPath,
    absoluteTitle: true,
  });
}

const benefitIcons = [UserGroupIcon, Idea01Icon, AiInnovation01Icon];

function Heading({ id, title, text }: { id: string; title: string; text: string }) {
  return (
    <div className={styles.heading}>
      <h2 id={id}>{title}</h2>
      <p>{text}</p>
    </div>
  );
}

export default async function IgnitionPage({ params, searchParams }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const spanish = locale === "es";
  const query = await searchParams;
  const calendar = new URL(ignitionCalendar);
  for (const key of utmKeys) {
    const value = query[key];
    if (typeof value === "string") calendar.searchParams.set(key, value);
    else if (value?.[0]) calendar.searchParams.set(key, value[0]);
  }
  const bookingDestination = calendar.href;
  const { hero, overview, process, pricing, benefits, faq, closing } = copy[spanish ? "es" : "en"];
  const actions = [
    { href: "/product", label: spanish ? "Plataforma" : "Platform" },
    { href: "/intelligence", label: spanish ? "Inteligencia" : "Intelligence" },
    { href: "/pricing", label: spanish ? "Precios" : "Pricing" },
  ];

  return (
    <MarketingLayout
      className={styles.layout}
      header={
        <header className={styles.header}>
          <Container className={styles.headerInner}>
            <Link href="/" className={styles.brand} aria-label={spanish ? "Inicio de Superspace" : "Superspace home"}>
              <Brand />
            </Link>
            <nav aria-label={spanish ? "Navegación principal" : "Primary navigation"} className={styles.desktopNav}>
              {actions.map(({ href, label }) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </nav>
            <IgnitionBooking
              label={hero.book}
              placement="ignition_header"
              className={styles.primary}
              icon={false}
              destination={bookingDestination}
              spanish={spanish}
            />
          </Container>
        </header>
      }
    >
      <div className={styles.page}>
        <section className={styles.hero} aria-labelledby="ignition-title">
          <Container>
            <h1 id="ignition-title">{hero.title}</h1>
            <p>{hero.text}</p>
            <div className={styles.heroActions}>
              <IgnitionBooking
                label={hero.book}
                placement="ignition_hero"
                className={styles.primary}
                icon={false}
                destination={bookingDestination}
                spanish={spanish}
              />
              <ProcessLink className={styles.secondary}>{hero.how}</ProcessLink>
            </div>
          </Container>
        </section>
        <section className={styles.section} aria-labelledby="overview-title">
          <Container className={styles.overview}>
            {overview.map(({ title, paragraphs, emphasis }, index) => (
              <div className={styles.overviewItem} key={title}>
                <h2 id={index === 0 ? "overview-title" : undefined}>{title}</h2>
                {paragraphs.map((paragraph, i) => (
                  <p key={paragraph}>
                    {i === 0 && emphasis && <strong>{emphasis}</strong>}
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
            <div className={styles.operations}>
              <Image
                src={operations}
                alt={
                  spanish
                    ? "Un equipo de operaciones se reúne frente a un tablero de trabajo."
                    : "An operations team meets in front of a work dashboard."
                }
                sizes="(max-width: 680px) calc(100vw - 48px), (max-width: 1344px) 58vw, 732px"
              />
            </div>
          </Container>
        </section>
        <section id="how-it-works" className={styles.section} aria-labelledby="process-title">
          <Container>
            <Heading id="process-title" title={process.title} text={process.text} />
            <ol className={styles.steps}>
              {process.steps.map(({ title, text, outcome }, index) => (
                <li key={title}>
                  <div>
                    <span className={styles.stepNumber} aria-hidden="true">
                      {index + 1}
                    </span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                  <p className={styles.note}>{outcome}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>
        <section id="pricing" className={`${styles.section} ${styles.pricing}`} aria-labelledby="pricing-title">
          <Container>
            <Heading id="pricing-title" title={pricing.title} text={pricing.text} />
            <div className={styles.plans}>
              {pricing.plans.map(({ title, subtitle, from, amount, period, features }) => (
                <article className={styles.plan} key={title}>
                  <div>
                    <h3>{title}</h3>
                    <p>{subtitle}</p>
                  </div>
                  <div>
                    <p>{from}</p>
                    <strong className={styles.amount}>{amount}</strong>
                    <p className={styles.period}>{period}</p>
                  </div>
                  <ul>
                    {features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <div className={styles.notes}>
              {pricing.notes.map((note) => (
                <p className={styles.note} key={note}>
                  {note}
                </p>
              ))}
            </div>
          </Container>
        </section>
        <HeaderThemeRegion
          tone="dark"
          className={`${styles.section} ${styles.benefits}`}
          aria-labelledby="benefits-title"
        >
          <Container>
            <Heading id="benefits-title" title={benefits.title} text={benefits.text} />
            <div className={styles.benefitsLayout}>
              <div className={styles.credit}>
                <span className={styles.tag}>{benefits.tag}</span>
                <div>
                  <span className={styles.percent}>{benefits.amount}</span>
                  <h3>{benefits.creditTitle}</h3>
                </div>
                <p>{benefits.creditText}</p>
              </div>
              <ul className={styles.benefitList}>
                {benefits.items.map(({ title, text }, i) => (
                  <li key={title}>
                    <HugeiconsIcon icon={benefitIcons[i]} size={24} aria-hidden="true" />
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </li>
                ))}
              </ul>
            </div>
            <p className={`${styles.note} ${styles.availability}`}>{benefits.availability}</p>
          </Container>
        </HeaderThemeRegion>
        <section id="faq" className={styles.section} aria-labelledby="faq-title">
          <Container className={styles.faq}>
            <h2 id="faq-title">{faq.title}</h2>
            <div className={styles.questions}>
              {faq.items.map(({ title, text }) => (
                <div key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>
        <section className={styles.closing} aria-labelledby="closing-title">
          <Container>
            <div className={styles.closingPanel}>
              <Heading id="closing-title" title={closing.title} text={closing.text} />
              <p>{closing.duration}</p>
              <IgnitionBooking
                label={hero.book}
                placement="ignition_closing"
                className={styles.primary}
                destination={bookingDestination}
                spanish={spanish}
              />
            </div>
          </Container>
        </section>
      </div>
      <IgnitionAnalytics />
    </MarketingLayout>
  );
}
