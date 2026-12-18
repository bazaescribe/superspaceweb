import Image from "next/image";
import { HoloMark } from "@/components/holo-mark";
import { useCopy } from "@/i18n/copy";
import { EntranceHeading } from "./entrance-heading";
import { Link } from "@/i18n/navigation";
import { LanguageSelector } from "./language-selector";
import { FooterReveal, FooterWordmark } from "@/components/footer-wordmark";
import { footerGroups } from "@/lib/site";
import { BookingLink } from "./booking-link";
import { SectionBuffer } from "@/components/section-system";
import { useLocale } from "next-intl";
import { ignitionPath, ignitionPathForLocale } from "@/i18n/ignition-path";

export type FooterCta = {
  title: string;
  text: string;
  label?: string;
  subject?: string;
  placement?: string;
  secondary?: { label: string; href: string };
};

const defaultCta: FooterCta = {
  title: "Let’s make software work around your business.",
  text: "See how Superspace can support your operations in a 20-minute demo.",
  secondary: { label: "See how it works", href: "/how-it-works" },
};

/** Pages with their own closing argument can replace the shared footer call to action. */
export function Footer({ cta = defaultCta, compact = false }: { cta?: FooterCta | null; compact?: boolean }) {
  const localizeCopy = useCopy();
  return (
    <FooterReveal>
      <footer className="v2-footer shell">
        {cta && (
          <div className="footer-cta">
            <EntranceHeading>{localizeCopy(cta.title)}</EntranceHeading>
            <p>{localizeCopy(cta.text)}</p>
            <div className="hero-actions">
              <BookingLink
                placement={cta.placement ?? "footer"}
                label={cta.label && localizeCopy(cta.label)}
                subject={cta.subject}
                designIcon
                inverse
              />
              {cta.secondary && (
                <Link className="button button--secondary" href={cta.secondary.href}>
                  {localizeCopy(cta.secondary.label)}
                </Link>
              )}
            </div>
          </div>
        )}
        <div className="v2-footer__top">
          {compact ? (
            <>
              <FooterIdentity compact />
              <div className="editorial-footer-links">
                <FooterLinks />
              </div>
            </>
          ) : (
            <>
              <FooterLinks />
              <FooterIdentity />
            </>
          )}
        </div>
        {!compact && <FooterWordmark />}
      </footer>
      <SectionBuffer />
    </FooterReveal>
  );
}

function FooterLinks() {
  const copy = useCopy();
  const locale = useLocale();
  return footerGroups.map((group) => (
    <nav className="v2-footer__group" aria-label={copy(group.title)} key={group.title}>
      <h2 className="v2-footer__label">{copy(group.title)}</h2>
      {group.links.map((link) =>
        link.href === ignitionPath ? (
          <a href={ignitionPathForLocale(locale)} key={link.label}>
            {copy(link.label)}
          </a>
        ) : (
          <Link href={link.href} key={link.label}>
            {copy(link.label)}
          </Link>
        ),
      )}
    </nav>
  ));
}

function FooterIdentity({ compact = false }: { compact?: boolean }) {
  const copy = useCopy();
  return (
    <div className="v2-footer__actions">
      {compact && <HoloMark className="editorial-footer-mark" />}
      <p>
        {copy("Superspace. The autonomous enterprise.")}
        <br />
        {copy("Operational Intelligence for growing businesses.")}
        <br />
        {copy("Mexico City, MX.")}
        <br />
        {copy("Est. 2024. 2026 All Rights Reserved.")}
      </p>
      {compact ? (
        <>
          <LanguageSelector inline />
          <Image
            src="/assets/editorial/home/aws-startups.png"
            unoptimized
            className="editorial-footer-partner"
            width={109}
            height={32}
            alt="AWS Startups"
          />
          <a className="editorial-footer-llms" href="/llms.txt" aria-label={copy("LLMs")} title={copy("LLMs")}>
            <Image src="/assets/editorial/home/footer-terminal.svg" width={32} height={24} alt="" />
          </a>
        </>
      ) : (
        <>
          <div className="v2-footer__legal">
            <a href="/llms.txt">{copy("LLMs")}</a>
          </div>
          <LanguageSelector />
        </>
      )}
    </div>
  );
}
