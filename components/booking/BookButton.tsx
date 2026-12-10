"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import { openBooking } from "@/lib/booking-dialog";

type BookButtonProps = {
  /** Booking page. Used when the panel cannot open, for example without JavaScript. */
  href: string;
  className?: string;
  children: ReactNode;
};

/** A link that opens the booking panel instead of leaving the page. */
export default function BookButton({ href, className, children }: BookButtonProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    if (openBooking()) event.preventDefault();
  }

  return (
    <Link href={href} className={className} onClick={handleClick} aria-haspopup="dialog">
      {children}
    </Link>
  );
}
