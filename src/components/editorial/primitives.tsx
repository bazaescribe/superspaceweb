import Image from "next/image";
import type { ComponentProps, ReactNode } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon, ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { useCopy } from "@/i18n/copy";
import { Link } from "@/i18n/navigation";
import { BookingLink } from "@/components/booking-link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { HeaderThemeRegion, HeaderThemeScope } from "@/components/header-theme";
import type { Capability } from "@/lib/editorial/capabilities";
import { isMissing, type EditorialMedia, type MediaSlot } from "@/lib/editorial/media";
import type { EditorialItem } from "@/lib/editorial/pages";
import { CapabilityIcon } from "./capability-icon";
import styles from "./editorial.module.css";

type Title = string | readonly string[];

/** Header, skip link, main landmark and footer shared by every editorial page. */
export function MarketingLayout({
  children,
  home = false,
  header,
  className = "",
}: {
  children: ReactNode;
  home?: boolean;
  header?: ReactNode;
  className?: string;
}) {
  const copy = useCopy();
  return (
    <HeaderThemeScope
      defaultTone="light"
      data-theme="light"
      className={`site-v2 editorial ${home ? "home-editorial" : ""} ${className}`}
    >
      <a className="skip-link" href="#main-content">
        {copy("Skip to content")}
      </a>
      {header ?? <Header desktopBookingLabel="Book a demo" editorial />}
      <main id="main-content" className={styles.page}>
        {children}
      </main>
      <Footer cta={null} compact home />
    </HeaderThemeScope>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`${styles.container} ${className}`}>{children}</div>;
}

/** A page section on the shared 96px rhythm. Dark sections also retint the header. */
export function Section({
  id,
  tone,
  children,
  labelledBy = `${id}-title`,
  label,
}: {
  id: string;
  tone?: "dark";
  children: ReactNode;
  labelledBy?: string;
  label?: string;
}) {
  const content = <Container>{children}</Container>;
  if (tone === "dark")
    return (
      <HeaderThemeRegion
        tone="dark"
        id={id}
        className={styles.section}
        aria-label={label}
        aria-labelledby={label ? undefined : labelledBy}
      >
        {content}
      </HeaderThemeRegion>
    );
  return (
    <section id={id} className={styles.section} aria-label={label} aria-labelledby={label ? undefined : labelledBy}>
      {content}
    </section>
  );
}

function Lines({ title }: { title: Title }) {
  const copy = useCopy();
  if (typeof title === "string") return copy(title);
  return title.map((line) => (
    <span className={styles.line} key={line}>
      {copy(line)}
    </span>
  ));
}

export function SectionHeading({
  id,
  title,
  text,
  align,
  spacing,
  as: Tag = "h2",
  size,
}: {
  id?: string;
  title: Title;
  text?: string;
  align?: "center";
  spacing?: "lg";
  as?: "h2" | "h3";
  size?: "md";
}) {
  const copy = useCopy();
  return (
    <div className={styles.heading} data-align={align} data-spacing={spacing} data-size={size}>
      <Tag id={id}>
        <Lines title={title} />
      </Tag>
      {text && <p>{copy(text)}</p>}
    </div>
  );
}

/** Hero with headline, actions and an authentic product image. */
export function PageHero({
  id,
  title,
  text,
  media,
  placement,
  home = false,
  variant,
  secondary,
  children,
}: {
  id: string;
  title: Title;
  text: string;
  media?: EditorialMedia;
  home?: boolean;
  variant?: "product" | "pricing";
  /** Analytics placement for the booking action; omit for heroes without actions. */
  placement?: string;
  secondary?: { label: string; href: string };
  /** Content below the copy when the hero visual is not a single image (e.g. plans). */
  children?: ReactNode;
}) {
  const copy = useCopy();
  return (
    <section className={styles.hero} data-hero={home ? "home" : variant} aria-labelledby={id}>
      <Container>
        <div className={styles.heroCopy}>
          <h1 id={id}>
            <Lines title={title} />
          </h1>
          <p>{copy(text)}</p>
          {placement && (
            <div className={`hero-actions ${styles.actions}`}>
              <BookingLink placement={placement} icon={home} arrowRight={home} className="editorial-button" />
              {secondary && (
                <TextLink href={secondary.href} arrow={false}>
                  {secondary.label}
                </TextLink>
              )}
            </div>
          )}
        </div>
        {media && (
          <figure className={styles.heroVisual}>
            <picture>
              {media.losslessSources && (
                <source
                  type="image/webp"
                  srcSet={media.losslessSources.map(({ src, width }) => `${src} ${width}w`).join(", ")}
                  sizes={
                    variant === "product"
                      ? "(max-width: 767px) 862px, (max-width: 1344px) calc(100vw - 64px), 1280px"
                      : "(max-width: 560px) calc(200vw - 80px), (max-width: 1344px) calc(100vw - 64px), 1280px"
                  }
                />
              )}
              <Image
                className={styles.productShot}
                src={media.src}
                width={media.width}
                height={media.height}
                alt={copy(media.alt)}
                sizes={
                  media.losslessSources
                    ? undefined
                    : variant === "product"
                      ? "(max-width: 767px) 862px, (max-width: 1344px) calc(100vw - 64px), 1280px"
                      : "(max-width: 1328px) calc(100vw - 48px), 1280px"
                }
                unoptimized={home || Boolean(media.losslessSources)}
                loading="eager"
                fetchPriority="high"
                quality={90}
              />
            </picture>
          </figure>
        )}
        {children && <div className={styles.heroVisual}>{children}</div>}
      </Container>
    </section>
  );
}

/** Image surface that renders an explicit gap when the approved asset is not available yet. */
export function MediaFrame({
  media,
  sizes,
  className = "",
  decorative = false,
}: {
  media: MediaSlot;
  sizes: string;
  className?: string;
  decorative?: boolean;
}) {
  const copy = useCopy();
  return (
    <div className={`${styles.media} ${className}`} data-figma={media.figma}>
      {isMissing(media) ? (
        <div className={styles.missing} data-asset="missing" role="img" aria-label={copy("Image coming soon")}>
          {copy("Image coming soon")}
        </div>
      ) : (
        <Image
          src={media.src}
          width={media.width}
          height={media.height}
          alt={decorative ? "" : copy(media.alt)}
          sizes={sizes}
          quality={90}
        />
      )}
    </div>
  );
}

export function Caption({
  title,
  text,
  meta,
  size,
  as: Tag = "h3",
}: {
  title: string;
  text: string;
  meta?: string;
  size?: "lg";
  as?: "h3" | "h4";
}) {
  const copy = useCopy();
  return (
    <div className={styles.caption} data-size={size}>
      <Tag>{copy(title)}</Tag>
      <p>{copy(text)}</p>
      {meta && <p className={styles.meta}>{copy(meta)}</p>}
    </div>
  );
}

/** A visual with its caption outside the surface. */
type EditorialTileProps =
  | { item: EditorialItem; sizes: string; visual?: ReactNode }
  | { item: Omit<EditorialItem, "media">; sizes?: string; visual: ReactNode };

export function EditorialTile(props: EditorialTileProps) {
  const { item } = props;
  return (
    <figure className={styles.tile}>
      {props.visual === undefined && "media" in props.item ? (
        <MediaFrame media={props.item.media} sizes={props.sizes ?? "100vw"} />
      ) : (
        props.visual
      )}
      <figcaption>
        <Caption title={item.title} text={item.text} meta={item.meta} />
      </figcaption>
    </figure>
  );
}

export function FeatureGrid({ items }: { items: readonly Capability[] }) {
  const copy = useCopy();
  return (
    <ul className={styles.grid} data-columns={items.length === 3 ? 3 : undefined}>
      {items.map((item) => (
        <li className={styles.feature} key={item.title}>
          <CapabilityIcon name={item.icon} />
          <h3>
            {copy(item.title)}
            {item.status && <span className={styles.status}> · {copy(item.status)}</span>}
          </h3>
          <p>{copy(item.text)}</p>
        </li>
      ))}
    </ul>
  );
}

export function ArticleTile({ item }: { item: EditorialItem & { href?: string } }) {
  const body = (
    <>
      <MediaFrame media={item.media} sizes="(max-width: 560px) 100vw, (max-width: 1100px) 50vw, 296px" decorative />
      <Caption title={item.title} text={item.text} meta={item.meta} />
    </>
  );
  return (
    <li className={styles.article}>
      {item.href ? (
        <Link className={`${styles.article} ${styles.articleLink}`} href={item.href}>
          {body}
        </Link>
      ) : (
        body
      )}
    </li>
  );
}

export function ArticleGrid({ items }: { items: readonly (EditorialItem & { href?: string })[] }) {
  return (
    <ul className={styles.articles}>
      {items.map((item) => (
        <ArticleTile item={item} key={item.title} />
      ))}
    </ul>
  );
}

/** Pill link with a trailing arrow, used for secondary actions. */
export function TextLink({
  href,
  children,
  variant,
  arrow = true,
  ...props
}: Omit<ComponentProps<typeof Link>, "href" | "children"> & {
  href: string;
  children: string;
  variant?: "filled";
  arrow?: boolean;
}) {
  const copy = useCopy();
  return (
    <Link className={styles.textLink} data-variant={variant} href={href} {...props}>
      {copy(children)}
      {arrow && <HugeiconsIcon icon={ArrowRight02Icon} size={14} strokeWidth={1.75} aria-hidden="true" />}
    </Link>
  );
}

export function EndLink({ href, children }: { href: string; children: string }) {
  return (
    <div className={styles.end}>
      <TextLink href={href}>{children}</TextLink>
    </div>
  );
}

export function ResearchCards({
  items,
}: {
  items: readonly { title: string; text: string; meta: string; href?: string }[];
}) {
  const copy = useCopy();
  return (
    <ul className={styles.cards}>
      {items.map((item) => {
        const body = (
          <>
            {item.href && <HugeiconsIcon icon={ArrowUpRight01Icon} size={14} aria-hidden="true" />}
            <strong>{item.title}</strong>
            <span>{copy(item.text)}</span>
            <small>{copy(item.meta)}</small>
          </>
        );
        return (
          <li key={item.title}>
            {item.href ? (
              <a className={styles.card} href={item.href} target="_blank" rel="noreferrer">
                {body}
                <span className="sr-only"> {copy("(opens in a new tab)")}</span>
              </a>
            ) : (
              <div className={styles.card}>{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function FinalCTA({
  id = "closing",
  title,
  text,
  placement,
}: {
  id?: string;
  title: string;
  text: string;
  placement: string;
}) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
      <Container>
        <div className={styles.cta}>
          <SectionHeading id={`${id}-title`} title={title} text={text} align="center" />
          <BookingLink placement={placement} className="editorial-button" arrowRight />
        </div>
      </Container>
    </section>
  );
}
