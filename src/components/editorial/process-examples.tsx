import Image from "next/image";
import { useCopy } from "@/i18n/copy";
import { EditorialCarousel } from "./editorial-carousel";
import { EditorialTile } from "./primitives";
import styles from "./platform.module.css";

type Row = readonly [label: string, text: string];
type Example = {
  title: string;
  text: string;
  previewTitle: string;
  context?: string;
  facts?: readonly Row[];
  listTitle?: string;
  steps?: readonly Row[];
  action?: string;
};

const operationExamples: readonly Example[] = [
  {
    title: "Workflows.",
    text: "Define how work progresses through its lifecycle.",
    previewTitle: "Container",
    context: "MSCU-482731 2",
    facts: [
      ["Carrier", "Hapag-Lloyd"],
      ["Received at port", "March 23rd. 2027"],
      ["Retire from port", "March 30th. 2027"],
      ["Return to carrier", "April 17th. 2027"],
    ],
    listTitle: "Current state",
    steps: [
      ["Arrival at port", "March 23rd. 2027, 01:32"],
      ["Inspection", "March 23rd. 2027, 21:27"],
      ["Customs clearance", "In progress"],
      ["Release container", "Pending"],
    ],
  },
  {
    title: "Business rules.",
    text: "Ensure every action follows your operational requirements.",
    previewTitle: "Release checklist",
    context: "Complete all of the tasks before handing this participation to transportation team",
    listTitle: "Current state",
    steps: [
      ["Inspection completed", "Our team inspected the container and its documents."],
      ["Duties paid", "All import duties for this container were paid."],
      ["Customs clearance", "Customs cleared this container."],
      ["Pickup appointment paid", "The pickup appointment fee was paid."],
      ["Pickup appointment confirmed", "The pickup time for this container is confirmed."],
    ],
  },
  {
    title: "Business actions.",
    text: "Execute meaningful operations directly from their context.",
    previewTitle: "Assign transport",
    context: "Container MSCU 482731 2 · Business action",
    steps: [
      ["Received at port", ""],
      ["Inspection Completed", ""],
      ["Transport assigned", ""],
    ],
    facts: [
      ["Carrier", "Transportes Carcosa"],
      ["Port", "Lázaro Cárdenas"],
      ["Pickup date", "December 23, 2026."],
      ["Return to carrier", "January 27th. 2027"],
    ],
    action: "Confirm assignment",
  },
];

const applicationExamples: readonly Example[] = [
  {
    title: "Hand off work between shifts",
    text: "See the open issue, its owner and who takes over.",
    previewTitle: "Shift Handoff",
    context: "Manufacturing · Line 2",
    facts: [
      ["Next shift", "Today · 14:00"],
      ["Open issue", "Conveyor jam"],
      ["Assigned to", "Maintenance"],
    ],
    listTitle: "Handoff timeline",
    steps: [
      ["Jam reported", "12:42 · Operator"],
      ["Work order assigned", "13:05 · Maintenance"],
      ["Next shift to accept", "Pending"],
    ],
    action: "Accept handoff",
  },
  {
    title: "Catch blockers before shipping",
    text: "See what’s ready and what still needs approval.",
    previewTitle: "Order Release",
    context: "SO-1048 · Pickup at 16:00",
    listTitle: "Release checks · 1 blocker",
    steps: [
      ["Stock allocated", "All 20 units are reserved."],
      ["Packing complete", "Three cartons ready at Dock 4."],
      ["Carrier booked", "Pickup confirmed for 16:00."],
      ["Customer approval missing", "Release stays on hold until approval."],
    ],
    action: "Review release hold",
  },
  {
    title: "Rebook service before the deadline",
    text: "Choose a technician who can make the visit window.",
    previewTitle: "Service Dispatch",
    context: "WO-308 · Urgent repair · Due by noon",
    facts: [
      ["Original visit", "10:00 · Tech unavailable"],
      ["Available tech", "Sam Lee"],
      ["Proposed slot", "Today · 11:30"],
      ["Customer window", "Before 12:00"],
    ],
    action: "Confirm 11:30",
  },
];

const backgrounds = ["orange", "cyan", "blue"] as const;

function ExamplePreview({ example, index }: { example: Example; index: number }) {
  const copy = useCopy();
  return (
    <div className={styles.example} aria-hidden="true">
      <Image
        className={styles.exampleBackground}
        src={`/assets/editorial/platform/example-${backgrounds[index]}.webp`}
        alt=""
        fill
        sizes="(max-width: 767px) 90vw, 825px"
      />
      <div className={styles.examplePanel}>
        <header className={styles.exampleHeader}>
          <strong>{copy(example.previewTitle)}</strong>
          {example.context && <p>{copy(example.context)}</p>}
        </header>
        {example.facts && (
          <dl>
            {example.facts.map(([label, value]) => (
              <div key={label}>
                <dt>{copy(label)}</dt>
                <dd>{copy(value)}</dd>
              </div>
            ))}
          </dl>
        )}
        {example.steps && (
          <>
            {example.listTitle && <small>{copy(example.listTitle)}</small>}
            <ul>
              {example.steps.map(([label, value]) => (
                <li key={label}>
                  <strong>{copy(label)}</strong>
                  <span>{copy(value)}</span>
                </li>
              ))}
            </ul>
          </>
        )}
        {example.action && <span className={styles.exampleAction}>{copy(example.action)}</span>}
      </div>
    </div>
  );
}

export function ProcessExamples({ label, type }: { label: string; type: "operations" | "applications" }) {
  const examples = type === "operations" ? operationExamples : applicationExamples;
  return (
    <EditorialCarousel label={label} tileWidth={600} tileHeight={372} variant="gallery">
      {examples.map((example, index) => (
        <EditorialTile key={example.title} item={example} visual={<ExamplePreview example={example} index={index} />} />
      ))}
    </EditorialCarousel>
  );
}
