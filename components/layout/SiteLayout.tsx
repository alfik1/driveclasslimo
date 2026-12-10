import type { ReactNode } from "react";
import Footer from "./Footer";
import Header from "./Header";
import MobileActionBar from "./MobileActionBar";
import { getMenu } from "./menu-links";
import Booking from "@/components/booking/Booking";
import BookingDialog from "@/components/booking/BookingDialog";
import JsonLd from "@/components/common/JsonLd";
import { getContent } from "@/constants/content";
import { baseFont, displayFont } from "@/constants/fonts";
import { pagePath, type Locale } from "@/constants/routes";
import { THEME_VARIABLES } from "@/constants/theme";
import { businessSchema } from "@/lib/seo";
import { ZohoPageSense, ZohoSalesIQ } from "@/components/integrations/ZohoIntegrations";

/** The whole page frame, shared by the English and Arabic layouts. */
export default function SiteLayout({ locale, children }: { locale: Locale; children: ReactNode }) {
  const { booking } = getContent(locale).common;

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={`${baseFont.variable} ${displayFont.variable}`}
      style={THEME_VARIABLES}
      data-scroll-behavior="smooth"
    >
      <head><ZohoPageSense /></head>
      <body>
        <Header
          homeHref={pagePath(locale, "home")}
          text={getContent(locale).common.header}
          otherLocale={locale === "ar" ? "en" : "ar"}
          {...getMenu(locale)}
        />
        <main>{children}</main>
        <Footer locale={locale} />
        <MobileActionBar locale={locale} />
        <BookingDialog
          homeHref={pagePath(locale, "home")}
          eyebrow={booking.eyebrow}
          title={booking.title}
          intro={booking.intro}
          closeLabel={booking.close}
        >
          <Booking locale={locale} />
        </BookingDialog>
        <JsonLd data={businessSchema(locale)} />
        <ZohoSalesIQ />
      </body>
    </html>
  );
}
