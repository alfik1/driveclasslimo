"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { ADMIN_ROUTES } from "@/constants/admin";
import { adminApi, type AdminUser } from "@/lib/admin-api";

const LINKS = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/blog", label: "Blog posts" },
  { href: "/admin/blog/header", label: "Blog page header" },
  { href: "/admin/fleet", label: "Our fleet" },
];

/** Frame of every signed-in admin page: side menu, top bar and the sign-in check. */
export default function AdminShell({ title, children }: { title: string; children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [admin, setAdmin] = useState<AdminUser | null>(null);

  useEffect(() => {
    adminApi
      .me()
      .then((data) => setAdmin(data.admin))
      .catch(() => router.replace(ADMIN_ROUTES.login));
  }, [router]);

  async function signOut() {
    await adminApi.logout().catch(() => {});
    router.replace(ADMIN_ROUTES.login);
  }

  if (!admin) return <div className="admin-wait" aria-busy="true" />;

  // The most specific link is the active one
  const active = [...LINKS].reverse().find((link) => pathname === link.href || pathname.startsWith(`${link.href}/`))?.href;

  return (
    <div className="admin-shell">
      <aside className="admin-side">
        <p className="admin-side-brand display">Drive Class Limo</p>
        <nav aria-label="Admin menu">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} aria-current={active === link.href ? "page" : undefined}>
              {link.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="admin-main">
        <header className="admin-top">
          <h1 className="display admin-page-title">{title}</h1>
          <div className="admin-user">
            <span>{admin.email}</span>
            <button type="button" onClick={signOut}>
              Sign out
            </button>
          </div>
        </header>
        <div className="admin-content">{children}</div>
      </div>
    </div>
  );
}
