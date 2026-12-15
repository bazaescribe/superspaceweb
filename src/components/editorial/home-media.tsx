import Image from "next/image";
import { useCopy } from "@/i18n/copy";
import { PreviewPanel, PreviewTag } from "@/components/preview-ui";
import type { CSSProperties, ReactNode } from "react";
import styles from "./editorial.module.css";
import home from "./home-media.module.css";

const assets = "/assets/editorial/home";

function Icon({ file, size = 14 }: { file: string; size?: number }) {
  return <Image className={home.icon} src={`${assets}/${file}.svg`} alt="" width={size} height={size} />;
}

function Scene({ node, image, label, children }: { node: string; image: string; label: string; children: ReactNode }) {
  const copy = useCopy();
  return (
    <div className={`${styles.media} ${home.scene}`} data-figma={node} role="img" aria-label={copy(label)}>
      <Image
        className={home.backdrop}
        src={`${assets}/${image}.webp`}
        alt=""
        fill
        sizes="(max-width: 560px) 84vw, 600px"
      />
      <div aria-hidden="true">{children}</div>
    </div>
  );
}

export function TeamMedia() {
  const copy = useCopy();
  return (
    <Scene node="6:538" image="team" label="Team member details, with profile, services and activity">
      <PreviewPanel theme="dark" className={`${home.panel} ${home.team}`}>
        <div className={home.toolbar}>
          <Icon file="team-glyph" /> {copy("Team member details")}
          <span>
            <Icon file="team-frame" />
            <Icon file="team-frame1" />
          </span>
        </div>
        <div className={home.profile}>
          <Image className={home.portrait} src={`${assets}/team-portrait.webp`} alt="" width={48} height={48} />
          <div>
            <strong>João Paulo Dias</strong>
            <small>paulinho@innsmouth.com</small>
          </div>
          <span>
            <Icon file="team-frame2" />
            <Icon file="team-frame3" />
          </span>
        </div>
        <div className={home.previewTabs}>
          <PreviewTag>Details</PreviewTag>
          <span>{copy("Services")} · 3</span>
          <span>{copy("Invoices")}</span>
          <span>{copy("Activity")}</span>
        </div>
        <dl className={home.fields}>
          <div>
            <dt>ID</dt>
            <dd>
              0130239138 <Icon file="team-frame4" size={12} />
            </dd>
          </div>
          <div>
            <dt>{copy("Email")}</dt>
            <dd>paulinho@acme.com</dd>
          </div>
          <div>
            <dt>{copy("Created")}</dt>
            <dd>{copy("March 23, 2025")}</dd>
          </div>
        </dl>
        <div className={home.teamProperties}>
          <strong>{copy("Properties")}</strong>
          <dl className={home.fields}>
            <div>
              <dt>{copy("Status")}</dt>
              <dd>
                <PreviewTag tone="green">Active</PreviewTag>
              </dd>
            </div>
            <div>
              <dt>{copy("Priority")}</dt>
              <dd>
                <PreviewTag tone="amber">High</PreviewTag>
              </dd>
            </div>
            <div>
              <dt>{copy("Company")}</dt>
              <dd>
                <Image className={home.icon} src={`${assets}/team-company.png`} alt="" width={14} height={14} /> ACME
                Inc. <Icon file="team-frame5" />
              </dd>
            </div>
            <div>
              <dt>{copy("State")}</dt>
              <dd>
                <Icon file="team-iconillustration" /> {copy("Draft")}
              </dd>
            </div>
          </dl>
          <span className={home.meta}>
            <Icon file="team-glyph1" /> {copy("Add comments")}
          </span>
        </div>
      </PreviewPanel>
    </Scene>
  );
}

export function DecisionsMedia() {
  const copy = useCopy();
  return (
    <Scene node="40:298" image="decisions" label="A dispatch request with route changes awaiting approval">
      <PreviewPanel theme="dark" className={`${home.panel} ${home.decisions}`}>
        <strong className={home.decisionTitle}>{copy("Order PO-48202 needs a driver")}</strong>
        <div className={home.meta}>
          <Icon file="decision-exclude" /> {copy("Dispatch Agent")} · {copy("12m ago")}
        </div>
        <p>{copy("I found available capacity on Vehicle V-12 if we move two smaller deliveries.")}</p>
        <div className={home.proposal}>
          <Icon file="decision-radio" size={16} />
          <div>
            <strong>{copy("Rebalance routes")}</strong>
            <small>{copy("Keep PO-48202 on time. 3 orders affected.")}</small>
          </div>
        </div>
        <p className={home.meta}>{copy("Transitions and considerations")}</p>
        <ul className={home.routes}>
          {["PO-48202", "PO-48197", "PO-48186"].map((order, index) => (
            <li key={order}>
              <PreviewTag>{order}</PreviewTag>
              <Icon file="decision-glyph6" />
              <PreviewTag>{index === 0 ? "V-12" : "V-11"}</PreviewTag>
              <PreviewTag>{index === 0 ? "R-08" : "R-09"}</PreviewTag>
              {index > 0 && <PreviewTag tone="amber">+2h</PreviewTag>}
            </li>
          ))}
        </ul>
        <p className={home.meta}>
          <Icon file="decision-iconactionsapprove" size={16} />{" "}
          {copy("All deliveries remain within their committed windows.")}
        </p>
        <div className={home.previewTabs}>
          <PreviewTag tone="amber">Awaiting approval</PreviewTag>
          <PreviewTag>Approve changes</PreviewTag>
        </div>
      </PreviewPanel>
    </Scene>
  );
}

const providers = [
  ["openai", 49.67, 53.68, "#fff", 64],
  ["meta", 48.67, 318.68, "#fff", 64],
  ["deepseek", 285.67, 202.68, "#4d6bfe", 64],
  ["grok", 160.67, 258.68, "#000", 78],
  ["model-pink", 272.67, 348.68, "#e651ba", 78],
  ["gemini", 167.67, 127.68, "#fff", 64],
  ["model-purple", 152.67, 389.68, "#fff", 64],
  ["nvidia", 274.67, 57.68, "#77b900", 64],
  ["claude", 35.67, 177.68, "#d97757", 64],
] as const;

export function ModelMedia({ label }: { label: string }) {
  const copy = useCopy();
  return (
    <div className={`${styles.media} ${home.models}`} data-figma="11:102" role="img" aria-label={copy(label)}>
      {providers.map(([name, x, y, color, size]) => (
        <span
          key={name}
          className={home.provider}
          style={
            {
              left: `${(x / 411) * 100}%`,
              top: `${(y / 559) * 100}%`,
              background: color,
              "--provider-inset": `${((96 - size) / 192) * 100}%`,
            } as CSSProperties
          }
        >
          <Image src={`${assets}/${name}.webp`} alt="" width={size} height={size} />
        </span>
      ))}
    </div>
  );
}
