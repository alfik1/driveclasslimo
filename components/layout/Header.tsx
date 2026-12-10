"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import MenuItem from "./MenuItem";
import BookButton from "@/components/booking/BookButton";
import Icon from "@/components/common/Icon";
import Logo from "@/components/common/Logo";
import type { CommonContent } from "@/constants/content/types";
import type { HeaderLink, MenuLink } from "./menu-links";
import { switchLocalePath, type Locale, type PageId } from "@/constants/routes";

type HeaderProps = {
  homeHref: string;
  text: CommonContent["header"];
  otherLocale: Locale;
  primary: HeaderLink[];
  reserveHref: string;
  images: Record<PageId, string>;
  groups: { title: string; links: MenuLink[] }[];
};

export default function Header({ homeHref, text, otherLocale, primary, reserveHref, images, groups }: HeaderProps) {
  const pathname = usePathname();
  const menuRef = useRef<HTMLDialogElement>(null);
  const closeMenu = () => menuRef.current?.close();
  // Page whose photo is shown beside the menu
  const [shown, setShown] = useState<{ page: PageId; label: string }>({ page: "home", label: "" });
  const languageHref = switchLocalePath(pathname, otherLocale);

  // The first group is the quick actions, the last one is the main pages
  const [quick, ...rest] = groups;
  const main = rest[rest.length - 1];
  const lists = rest.slice(0, -1);

  // Close the menu after moving to another page
  useEffect(() => {
    menuRef.current?.close();
  }, [pathname]);

  return (
    <header className="header">
      <div className="container header-inner">
        <nav className="header-nav" aria-label={text.menu}>
          {primary.map((link) => (
            <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined}>
              {link.label}
            </Link>
          ))}
        </nav>

        <Logo href={homeHref} priority />

        <div className="header-actions">
          <Link href={languageHref} className="header-language" lang={otherLocale} hrefLang={otherLocale}>
            {text.otherLanguage}
          </Link>
          <BookButton href={reserveHref} className="header-reserve">
            {text.reserve}
          </BookButton>
          <button
            type="button"
            className="header-menu-button"
            aria-label={text.openMenu}
            aria-haspopup="dialog"
            onClick={() => menuRef.current?.showModal()}
          >
            <span className="header-menu-label">{text.menu}</span>
            <span className="header-burger" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* A click on the dark area outside the panel closes it */}
      <dialog
        ref={menuRef}
        className="header-menu"
        aria-label={text.menuTitle}
        onClick={(event) => event.target === event.currentTarget && closeMenu()}
      >
        <div className="container header-panel">
          <div className="header-panel-top">
            <Logo href={homeHref} />
            <button type="button" className="header-close-button" aria-label={text.closeMenu} onClick={closeMenu}>
              <span className="header-menu-label">{text.closeMenu}</span>
              <Icon name="close" size={26} />
            </button>
          </div>

          <div className="header-panel-body">
            <nav aria-label={text.menuTitle}>
              <div className="header-group header-group-main">
                <p className="header-group-title reveal">{main.title}</p>
                <ul>
                  {main.links.map((link, index) => (
                    <li key={link.label} className="reveal" style={{ "--i": index + 1 } as React.CSSProperties}>
                      <MenuItem
                        href={link.href}
                        current={pathname === link.href}
                        onClick={closeMenu}
                        onPreview={() => link.page && setShown({ page: link.page, label: link.label })}
                      >
                        {link.label}
                      </MenuItem>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="header-lists">
                {lists.map((group, groupIndex) => (
                  <div key={group.title} className="header-group">
                    <p className="header-group-title reveal" style={{ "--i": groupIndex + 5 } as React.CSSProperties}>
                      {group.title}
                    </p>
                    <ul>
                      {group.links.map((link, index) => (
                        <li key={link.label} className="reveal" style={{ "--i": groupIndex + index + 6 } as React.CSSProperties}>
                          <MenuItem
                            href={link.href}
                            current={pathname === link.href}
                            onClick={closeMenu}
                            onPreview={() => link.page && setShown({ page: link.page, label: link.label })}
                          >
                            {link.label}
                          </MenuItem>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </nav>

            {/* Photo of the page under the cursor */}
            <div className="header-visual" aria-hidden="true">
              <Image
                key={shown.page}
                src={images[shown.page]}
                alt=""
                fill
                sizes="(max-width: 1099px) 0px, 40vw"
                className="header-visual-image"
              />
              <p className="display header-visual-caption" key={shown.label}>
                {shown.label}
              </p>
            </div>
          </div>

          <ul className="header-panel-actions" aria-label={quick.title}>
            {quick.links.map((link, index) => (
              <li key={link.label} className="reveal" style={{ "--i": index + 12 } as React.CSSProperties}>
                <MenuItem href={link.href} onClick={closeMenu}>
                  <Icon name={link.icon} size={20} />
                  {link.label}
                </MenuItem>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </header>
  );
}
