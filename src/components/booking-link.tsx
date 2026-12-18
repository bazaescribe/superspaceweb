"use client";
import { useCopy } from "@/i18n/copy";
import type { MouseEventHandler } from "react";

import { bookingUrl } from "@/lib/site";
import { SiteIcon } from "@/components/site-icon";
import Image from "next/image";
import { track } from "@/lib/analytics";

export function BookingLink({
  inverse = false,
  className = "",
  placement = "unspecified",
  label = "Book a demo",
  subject,
  designIcon = false,
  icon = true,
  destination = bookingUrl,
  onClick,
}: {
  inverse?: boolean;
  className?: string;
  placement?: string;
  label?: string;
  /** Prefills the email subject when the contact destination is a mailto link. */
  subject?: string;
  designIcon?: boolean;
  /** Editorial primary actions omit the trailing icon where the design does. */
  icon?: boolean;
  destination?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}) {
  const localizeCopy = useCopy();
  const external = destination.startsWith("http");
  const href = destination.startsWith("mailto:")
    ? `${destination}?subject=${encodeURIComponent(subject ?? "Superspace demo request")}`
    : destination;
  return (
    <a
      className={`button ${inverse ? "button--inverse" : ""} ${className}`}
      href={href}
      onClick={(event) => {
        track({ name: "cta_clicked", cta: "talk_to_us", destination: href, placement });
        onClick?.(event);
      }}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {localizeCopy(label)}
      {icon && " "}
      {icon &&
        localizeCopy(
          designIcon ? (
            <span className="inline-flex size-4 items-center justify-center" aria-hidden="true">
              <Image src="/brand/cta-chevron.svg" alt="" width={6} height={10} />
            </span>
          ) : (
            <SiteIcon name="arrow" />
          ),
        )}
    </a>
  );
}
