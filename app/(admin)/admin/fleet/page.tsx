import type { Metadata } from "next";
import FleetList from "@/components/admin/FleetList";

export const metadata: Metadata = { title: "Our fleet" };

export default function Page() {
  return <FleetList />;
}
