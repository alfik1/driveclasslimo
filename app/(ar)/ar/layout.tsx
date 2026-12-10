import type { Metadata, Viewport } from "next";
import SiteLayout from "@/components/layout/SiteLayout";
import { LOGO, SITE } from "@/constants/site";
import { THEME } from "@/constants/theme";
import "../../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  applicationName: SITE.name,
  icons: { icon: LOGO.src, shortcut: LOGO.src, apple: LOGO.src },
};

export const viewport: Viewport = {
  themeColor: THEME.black,
};

/** Layout of every Arabic page */
export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayout locale="ar">{children}</SiteLayout>;
}
