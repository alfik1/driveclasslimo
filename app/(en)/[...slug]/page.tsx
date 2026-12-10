import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageView from "@/components/pages/PageView";
import { findInnerPage, pageMetadata, pageParams } from "@/lib/page-route";

// Every page address is listed below, so this route may wait for `params` before rendering
export const instant = false;

export function generateStaticParams() {
  return pageParams();
}

type Props = { params: Promise<{ slug: string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata("en", (await params).slug);
}

export default async function InnerPage({ params }: Props) {
  const page = findInnerPage((await params).slug);
  if (!page) notFound();

  return <PageView locale="en" page={page} />;
}
