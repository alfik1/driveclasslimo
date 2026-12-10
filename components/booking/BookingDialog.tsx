"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import Icon from "@/components/common/Icon";
import Logo from "@/components/common/Logo";
import { BOOKING_DIALOG_ID } from "@/lib/booking-dialog";

type BookingDialogProps = {
  homeHref: string;
  eyebrow: string;
  title: string;
  intro: string;
  closeLabel: string;
  /** The booking form, prepared on the server */
  children: ReactNode;
};

/** Full-screen booking panel. It opens like the menu and holds the booking form. */
export default function BookingDialog({ homeHref, eyebrow, title, intro, closeLabel, children }: BookingDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const close = () => ref.current?.close();

  // Close the panel after moving to another page
  useEffect(() => {
    ref.current?.close();
  }, [pathname]);

  return (
    <dialog
      ref={ref}
      id={BOOKING_DIALOG_ID}
      className="bk-dialog"
      aria-labelledby="booking-dialog-title"
      onClick={(event) => event.target === event.currentTarget && close()}
    >
      <div className="container bk-dialog-inner">
        <div className="bk-dialog-top">
          <Logo href={homeHref} />
          <button type="button" className="header-close-button" aria-label={closeLabel} onClick={close}>
            <span className="header-menu-label">{closeLabel}</span>
            <Icon name="close" size={26} />
          </button>
        </div>

        <div className="bk-dialog-head bk-rise" style={{ "--i": 1 } as React.CSSProperties}>
          <p className="bk-eyebrow">{eyebrow}</p>
          <h2 id="booking-dialog-title" className="display bk-title">
            {title}
          </h2>
          <p className="bk-intro">{intro}</p>
        </div>

        <div className="bk-rise" style={{ "--i": 3 } as React.CSSProperties}>
          {children}
        </div>
      </div>
    </dialog>
  );
}
