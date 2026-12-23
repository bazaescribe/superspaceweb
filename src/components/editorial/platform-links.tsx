import { Link } from "@/i18n/navigation";
import { useCopy } from "@/i18n/copy";
import { platformPillars } from "@/lib/site";
import { Section, SectionHeading } from "./primitives";
import styles from "./platform.module.css";

export function PlatformLinks({
  current,
  title = "Explore the platform.",
  text = "Discover how every part of Superspace works together.",
}: {
  current: (typeof platformPillars)[number]["id"];
  title?: string;
  text?: string;
}) {
  const copy = useCopy();
  return (
    <Section id="explore">
      <SectionHeading id="explore-title" title={title} text={text} size="md" />
      <ul className={styles.platformLinks}>
        {platformPillars
          .filter((pillar) => pillar.id !== current)
          .map(({ href, label }) => (
            <li key={href}>
              <Link href={href}>{copy(label)}</Link>
            </li>
          ))}
      </ul>
    </Section>
  );
}
