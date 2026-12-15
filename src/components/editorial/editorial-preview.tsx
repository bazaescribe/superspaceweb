import Image from "next/image";
import type { ReactNode } from "react";
import { PreviewPanel, PreviewTag } from "@/components/preview-ui";
import { useCopy } from "@/i18n/copy";
import layout from "./editorial.module.css";
import styles from "./editorial-preview.module.css";

const asset = "/assets/editorial/previews";

function Icon({ file, size = 14 }: { file: string; size?: number }) {
  return <Image className={styles.icon} src={`${asset}/${file}.svg`} alt="" width={size} height={size} />;
}

function Scene({
  node,
  image,
  title,
  subtitle,
  children,
}: {
  node: string;
  image: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  const copy = useCopy();
  return (
    <div
      className={`${layout.media} ${styles.scene}`}
      data-figma={node}
      role="img"
      aria-label={`${copy(title)}. ${copy(subtitle)}`}
    >
      <Image src={`${asset}/${image}.webp`} alt="" fill sizes="(max-width: 560px) 84vw, 600px" />
      <div aria-hidden="true">
        <PreviewPanel className={styles.panel} theme="dark">
          <header className={styles.intro}>
            <strong>{copy(title)}</strong>
            <p>{copy(subtitle)}</p>
          </header>
          {children}
        </PreviewPanel>
      </div>
    </div>
  );
}

export function EvolvePreview() {
  const copy = useCopy();
  return (
    <Scene node="68:1452" image="evolve" title="Container" subtitle="Link inspections to the containers they cover.">
      <div className={styles.tabs}>
        <PreviewTag>Relationships</PreviewTag>
        <span>{copy("Fields")}</span>
        <span>{copy("Rules")}</span>
        <Icon file="preview-edit" />
      </div>
      <dl className={styles.rows}>
        <div>
          <dt>Shipment</dt>
          <dd>{copy("Many to one")}</dd>
        </div>
        <div>
          <dt>Importer</dt>
          <dd>{copy("Many to one")}</dd>
        </div>
        <div>
          <dt>
            <Icon file="preview-status" /> {copy("Port inspection · New")}
          </dt>
          <dd>{copy("One to many")}</dd>
        </div>
      </dl>
      <div>
        <strong>{copy("Port inspection fields")}</strong>
        <dl className={styles.rows}>
          <div>
            <dt>{copy("Scheduled date")}</dt>
            <dd>{copy("Date")}</dd>
          </div>
          <div>
            <dt>{copy("Result")}</dt>
            <dd>{copy("Select")}</dd>
          </div>
          <div>
            <dt>{copy("Inspector")}</dt>
            <dd>{copy("Person")}</dd>
          </div>
        </dl>
      </div>
    </Scene>
  );
}

const pickups = [
  ["MSCU 482193 6", "APM Terminals", "Today, 4:00 PM"],
  ["TCLU 781234 5", "APM Terminals", "Tomorrow, 9:00 AM"],
  ["CMAU 275614 3", "APM Terminals", "Tomorrow, 2:00 PM"],
] as const;

export function WorkspacesPreview() {
  const copy = useCopy();
  return (
    <Scene node="68:634" image="workspaces" title="Ready for pickup" subtitle="3 containers at Lázaro Cárdenas">
      <div className={styles.tabs}>
        <PreviewTag>Dispatch</PreviewTag>
        <span>{copy("Customs")}</span>
        <Icon file="preview-edit" />
      </div>
      {pickups.map(([id, terminal, deadline]) => (
        <div className={styles.card} key={id}>
          <div className={styles.tabs}>
            <Icon file="preview-workspace-status" />
            <strong>{id}</strong>
            <PreviewTag>Assign carrier</PreviewTag>
          </div>
          <dl className={styles.rows}>
            <div>
              <dt>{copy("Terminal")}</dt>
              <dd>{terminal}</dd>
            </div>
            <div>
              <dt>{copy("Pickup deadline")}</dt>
              <dd>{copy(deadline)}</dd>
            </div>
          </dl>
        </div>
      ))}
    </Scene>
  );
}

export function ValidationPreview() {
  const copy = useCopy();
  return (
    <Scene node="103:6914" image="exceptions" title="Dispatch details" subtitle="Order PO-48202 · Final validation">
      <div>
        <PreviewTag tone="red">Dispatch blocked</PreviewTag>
      </div>
      <dl className={styles.rows}>
        <div>
          <dt>{copy("Customer")}</dt>
          <dd>Acme Foods</dd>
        </div>
        <div>
          <dt>{copy("Carrier")}</dt>
          <dd>Northline</dd>
        </div>
      </dl>
      <div className={styles.card}>
        <strong>{copy("Delivery address")}</strong>
        <p>{copy("Select a delivery address")}</p>
        <small>{copy("Required before dispatch.")}</small>
      </div>
      <div className={styles.tabs}>
        <Icon file="preview-validation" />
        <strong>{copy("Complete order details")}</strong>
      </div>
      <div>
        <strong>{copy("Validation checks")}</strong>
        <p>{copy("Customer and carrier confirmed")}</p>
        <p>{copy("Address must match an approved delivery location")}</p>
      </div>
    </Scene>
  );
}

const stock = [
  ["On hand", "Today", "120"],
  ["Committed", "Tomorrow", "−180"],
  ["Projected stock", "Tomorrow", "−60"],
  ["Inbound PO-411", "In 2 days", "+200"],
] as const;

export function InventoryPreview() {
  const copy = useCopy();
  return (
    <Scene node="103:7073" image="stock" title="Stock outlook" subtitle="FC-24 filter cartridge · North warehouse">
      <table className={styles.stock}>
        <thead>
          <tr>
            <th>{copy("Availability")}</th>
            <th>{copy("When")}</th>
            <th>{copy("Units")}</th>
          </tr>
        </thead>
        <tbody>
          {stock.map(([label, when, units]) => (
            <tr key={label}>
              <th>{copy(label)}</th>
              <td>{copy(when)}</td>
              <td>{units}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        <PreviewTag>Review stock transfer</PreviewTag>
      </div>
      <div className={styles.card}>
        <strong>{copy("Transfer options")}</strong>
        <p>{copy("West warehouse · 85 units available")}</p>
        <small>{copy("65 units can arrive before tomorrow’s order cutoff")}</small>
      </div>
    </Scene>
  );
}
