import type { Metadata } from "next";
import { Suspense } from "react";
import PostForm from "@/components/admin/PostForm";

export const metadata: Metadata = { title: "Edit post" };

export default function Page() {
  return (
    <Suspense>
      <PostForm />
    </Suspense>
  );
}
