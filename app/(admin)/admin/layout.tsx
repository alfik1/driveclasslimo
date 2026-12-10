import type { Metadata, Viewport } from "next";
import { LOGO } from "@/constants/site";
import { baseFont, displayFont } from "@/constants/fonts";
import { THEME, THEME_VARIABLES } from "@/constants/theme";
import "../../globals.css";
import "../../../styles/admin.css";

export const metadata: Metadata = {
  title: { default: "Admin | Drive Class Limo", template: "%s | Admin" },
  robots: { index: false, follow: false },
  icons: { icon: LOGO.src },
};

export const viewport: Viewport = { themeColor: THEME.black };

/** Layout of every admin page: no website header or footer. */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${baseFont.variable} ${displayFont.variable}`} style={THEME_VARIABLES}>
      <body className="admin-body">{children}</body>
    </html>
  );
}
