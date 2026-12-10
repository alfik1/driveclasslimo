import Link from "next/link";
import type { ReactNode } from "react";

type MenuItemProps = {
  href: string;
  children: ReactNode;
  current?: boolean;
  onClick?: () => void;
  /** Called when the mouse or the keyboard reaches the link */
  onPreview?: () => void;
};

/** Pages use the Next.js link. Phone and WhatsApp addresses use a normal link. */
export default function MenuItem({ href, children, current, onClick, onPreview }: MenuItemProps) {
  if (href.startsWith("/")) {
    return (
      <Link
        href={href}
        onClick={onClick}
        onMouseEnter={onPreview}
        onFocus={onPreview}
        aria-current={current ? "page" : undefined}
      >
        {children}
      </Link>
    );
  }

  const newTab = href.startsWith("http");
  return (
    <a
      href={href}
      onClick={onClick}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}
