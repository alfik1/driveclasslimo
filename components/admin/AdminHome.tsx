"use client";

import Link from "next/link";
import AdminShell from "@/components/admin/AdminShell";

/** Dashboard: shortcuts to the admin sections. */
export default function AdminHome() {
  return (
    <AdminShell title="Dashboard">
      <div className="admin-tiles">
        <Link href="/admin/blog" className="admin-tile">
          <strong>Blog posts</strong>
          <span>Write, edit and delete articles with photos.</span>
        </Link>
        <Link href="/admin/blog/header" className="admin-tile">
          <strong>Blog page header</strong>
          <span>Change the title and text at the top of the blog page.</span>
        </Link>
        <Link href="/admin/fleet" className="admin-tile">
          <strong>Our fleet</strong>
          <span>Add, edit and order the cars shown on the Our Fleet page.</span>
        </Link>
      </div>
    </AdminShell>
  );
}
