import type { Metadata } from "next";
import { Suspense } from "react";
import FleetForm from "@/components/admin/FleetForm";

export const metadata: Metadata = { title: "Edit vehicle" };

export default function Page() {
  return (
    <Suspense>
      <FleetForm />
    </Suspense>
  );
}
