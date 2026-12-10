import Faq from "@/components/common/Faq";
import JsonLd from "@/components/common/JsonLd";
import Features from "@/components/home/Features";
import Hero from "@/components/home/Hero";
import LocationsSection from "@/components/home/LocationsSection";
import MeetGreet from "@/components/home/MeetGreet";
import MoreServices from "@/components/home/MoreServices";
import Occasions from "@/components/home/Occasions";
import Offers from "@/components/home/Offers";
import Partner from "@/components/home/Partner";
import Process from "@/components/home/Process";
import RateBanner from "@/components/home/RateBanner";
import Reviews from "@/components/home/Reviews";
import Showcase from "@/components/home/Showcase";
import Stats from "@/components/home/Stats";
import WhyUs from "@/components/home/WhyUs";
import { getContent } from "@/constants/content";
import type { Locale } from "@/constants/routes";
import { websiteSchema } from "@/lib/seo";

export default function HomeView({ locale }: { locale: Locale }) {
  const { common, home } = getContent(locale);

  return (
    <>
      <JsonLd data={websiteSchema(locale)} />
      <Hero locale={locale} />
      <RateBanner locale={locale} />
      <MeetGreet locale={locale} />
      <Stats locale={locale} />
      <Features locale={locale} />
      <Occasions locale={locale} />
      <Showcase locale={locale} />
      <MoreServices locale={locale} />
      <Process locale={locale} />
      <Offers locale={locale} />
      <WhyUs locale={locale} />
      <LocationsSection locale={locale} />
      <Reviews locale={locale} />
      <Partner locale={locale} />
      <Faq title={common.faqTitle} items={home.faqs} />
    </>
  );
}