"use client";
import { useCopy } from "@/i18n/copy";
import type { MouseEventHandler } from "react";
import { motion } from "motion/react";
import { motionEase } from "@/lib/motion";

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
  arrowRight = false,
  revealLabel = false,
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
  arrowRight?: boolean;
  revealLabel?: boolean;
  destination?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}) {
  const localizeCopy = useCopy();
  const title = localizeCopy(label);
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
      {revealLabel ? (
        <motion.span
          className="button__reveal-label"
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: "auto", opacity: 1 }}
          transition={{
            width: { delay: 0.24, duration: 0.42, ease: motionEase },
            opacity: { delay: 0.34, duration: 0.24, ease: motionEase },
          }}
        >
          <span>{title}</span>
        </motion.span>
      ) : (
        title
      )}
      {icon && " "}
      {icon &&
        localizeCopy(
          designIcon ? (
            <span className="inline-flex size-4 items-center justify-center" aria-hidden="true">
              <Image src="/brand/cta-chevron.svg" alt="" width={6} height={10} />
            </span>
          ) : (
            <SiteIcon name={arrowRight ? "right" : "arrow"} />
          ),
        )}
    </a>
  );
}
