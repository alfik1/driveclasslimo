import type { Metadata } from "next";
import AdminHome from "@/components/admin/AdminHome";

export const metadata: Metadata = { title: "Dashboard" };

export default function AdminPage() {
  return <AdminHome />;
}
