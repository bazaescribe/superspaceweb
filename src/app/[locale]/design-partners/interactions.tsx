"use client";

import { useEffect, useRef, useState, type ComponentProps } from "react";
import { BookingLink } from "@/components/booking-link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon } from "@hugeicons/core-free-icons";
import styles from "./ignition.module.css";
import { track } from "@/lib/analytics";

export function ProcessLink({ children, className }: { children: string; className: string }) {
  return (
    <a
      href="#how-it-works"
      className={className}
      onClick={() =>
        track({
          name: "cta_clicked",
          cta: "ignition_process",
          destination: "#how-it-works",
          placement: "ignition_hero",
        })
      }
    >
      {children}
    </a>
  );
}

export function IgnitionAnalytics() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const section = entry.target.id;
          if (section === "pricing" || section === "faq") track({ name: "ignition_section_view", section });
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 },
    );
    for (const id of ["pricing", "faq"]) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);
  return null;
}

export function IgnitionBooking({
  spanish,
  destination,
  ...props
}: ComponentProps<typeof BookingLink> & { spanish: boolean; destination: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const completed = useRef(false);
  const [embed, setEmbed] = useState<string>();
  const [confirmed, setConfirmed] = useState(false);
  const close = spanish ? "Cerrar" : "Close";
  const calendarTitle = spanish ? "Calendario de Ignition" : "Ignition calendar";

  useEffect(() => {
    if (!embed) return;
    function receiveBooking(event: MessageEvent) {
      if (
        completed.current ||
        event.origin !== "https://calendly.com" ||
        !frame.current ||
        event.source !== frame.current.contentWindow ||
        event.data?.event !== "calendly.event_scheduled"
      )
        return;
      completed.current = true;
      track({ name: "ignition_booking_completed", placement: props.placement ?? "ignition" });
      setConfirmed(true);
    }
    window.addEventListener("message", receiveBooking);
    return () => window.removeEventListener("message", receiveBooking);
  }, [embed, props.placement]);

  return (
    <>
      <BookingLink
        {...props}
        destination={destination}
        onClick={(event) => {
          const modal = dialog.current;
          if (!modal?.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          const url = new URL(destination);
          url.searchParams.set("embed_domain", window.location.hostname);
          url.searchParams.set("embed_type", "Inline");
          completed.current = false;
          setConfirmed(false);
          setEmbed(url.href);
          modal.showModal();
        }}
      />
      <dialog ref={dialog} className={styles.booking} aria-label={calendarTitle} onClose={() => setEmbed(undefined)}>
        <div className={styles.bookingBar}>
          <a href={destination} target="_blank" rel="noreferrer">
            {spanish ? "Abrir en Calendly" : "Open in Calendly"}
          </a>
          <button type="button" aria-label={close} onClick={() => dialog.current?.close()}>
            <HugeiconsIcon icon={Cancel01Icon} size={24} aria-hidden="true" />
          </button>
        </div>
        {confirmed && (
          <p role="status" className={styles.confirmation}>
            {spanish ? "Tu llamada está agendada." : "Your call is booked."}
          </p>
        )}
        {embed && <iframe ref={frame} src={embed} title={calendarTitle} />}
      </dialog>
    </>
  );
}
