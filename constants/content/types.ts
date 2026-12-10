/** Shape of the website text. English and Arabic both follow it. */
import type { IconName } from "@/components/common/Icon";
import type { TripTypeId } from "../booking";
import type { VehicleId } from "../fleet";
import type { LandingId } from "../landing";
import type { HeaderPage, NavGroupId } from "../navigation";
import type { PageId } from "../routes";

export type TextBlock = { title: string; text: string };

export type LinkBlock = TextBlock & { page?: PageId };

export type Faq = { question: string; answer: string };

export type BookingText = {
  /** Heading and short text of the booking panel */
  eyebrow: string;
  title: string;
  intro: string;
  tripTypesLabel: string;
  vehiclesLabel: string;
  trips: Record<TripTypeId, string>;
  /** One short line under each service name */
  tripNotes: Record<TripTypeId, string>;
  /** Names of the three steps */
  steps: { service: string; car: string; details: string };
  /** "{current}" and "{total}" are replaced with numbers */
  stepCount: string;
  next: string;
  back: string;
  summaryTitle: string;
  /** Shown in the summary before a value is chosen */
  notSet: string;
  passengersLess: string;
  passengersMore: string;
  close: string;
  phone: string;
  phonePlaceholder: string;
  pickup: string;
  pickupPlaceholder: string;
  dropoff: string;
  dropoffPlaceholder: string;
  date: string;
  time: string;
  passengers: string;
  submit: string;
  email: string;
  emailSending: string;
  emailSent: string;
  emailSentButton: string;
  emailError: string;
  manage: string;
  manageMessage: string;
  error: string;
  sent: string;
  retry: string;
  /** Labels used inside the WhatsApp and email message */
  message: { heading: string; service: string; car: string };
};

export type ContactFormText = {
  name: string;
  phone: string;
  message: string;
  submit: string;
  error: string;
  sent: string;
};

export type CommonContent = {
  tagline: string;
  area: string;
  slogan: string;
  /** Short page names for menus, breadcrumbs and links */
  nav: Record<PageId, string>;
  groups: Record<NavGroupId, string>;
  header: {
    callUs: string;
    myBooking: string;
    help: string;
    openMenu: string;
    closeMenu: string;
    menu: string;
    menuTitle: string;
    /** Text of the gold button in the header */
    reserve: string;
    /** Short names of the main pages shown in the header */
    primary: Record<HeaderPage, string>;
    bookRide: string;
    whatsapp: string;
    quickGroup: string;
    /** Name of the other language, shown on the switch link */
    otherLanguage: string;
  };
  mobileBar: { label: string; email: string; whatsapp: string; book: string };
  footer: { address: string };
  breadcrumb: string;
  messages: { hello: string; price: string };
  fleet: {
    heading: string;
    passengers: string;
    bags: string;
    cta: string;
    ctaLabel: string;
    imageAlt: string;
    showPhoto: string;
    vehicles: Record<VehicleId, TextBlock>;
  };
  booking: BookingText;
  /** Suggestions for the pickup and drop-off fields */
  places: string[];
  contactForm: ContactFormText;
  contact: {
    call: string;
    whatsapp: string;
    email: string;
    detailsTitle: string;
    formTitle: string;
    mapTitle: string;
  };
  map: { title: string; open: string };
  cta: { title: string; text: string; primary: string; secondary: string };
  faqTitle: string;
  landing: { detailsTitle: string; whatsapp: string; online: string; relatedTitle: string };
  notFound: { title: string; intro: string; cta: string };
};

export type CarouselLabels = {
  previous: string;
  next: string;
  /** "{number}" is replaced with the slide number */
  show: string;
};

export type Promo = {
  plateTop: string;
  plateMain: string;
  title: string;
  text: string;
  cta: string;
  page: PageId;
  image: string;
  imageAlt: string;
};

export type LocationGroup = {
  id: string;
  label: string;
  items: { label: string; page: PageId }[];
};

export type HomeContent = {
  heroAlt: string;
  /** Text on the video at the top of the home page */
  hero: { eyebrow: string; title: string; text: string; cta: string; note: string };
  /** Main heading (H1) of the home page */
  title: string;
  text: string;
  /** Highlighted Meet & Greet service with a photo slider */
  meet: {
    eyebrow: string;
    title: string;
    text: string;
    itemsTitle: string;
    items: { icon: IconName; title: string; text: string }[];
    cta: string;
    note: string;
    /** "{number}" is replaced with the photo number */
    imageAlt: string;
    label: string;
  };
  stats: { value: string; label: string }[];
  /** Cards that scroll by themselves */
  occasions: {
    eyebrow: string;
    title: string;
    label: string;
    items: { title: string; text: string; page: PageId; image: string }[];
  };
  process: {
    eyebrow: string;
    title: string;
    text: string;
    steps: { icon: IconName; title: string; text: string }[];
    cta: string;
  };
  why: {
    eyebrow: string;
    title: string;
    text: string;
    items: { icon: IconName; title: string; text: string }[];
  };
  reviews: {
    eyebrow: string;
    title: string;
    text: string;
    label: string;
    /** "{rating}" is replaced with the number of stars */
    rating: string;
  };
  features: { icon: IconName; label: string; title: string }[];
  /** Auto scrolling "GCC cross-border" card */
  featured: { label: string; slides: Promo[] };
  promos: Promo[];
  moreTitle: string;
  more: { title: string; text: string; cta: string; page: PageId; image: string }[];
  /** Text of the slider buttons */
  carousel: CarouselLabels;
  /** Auto scrolling full-width slider */
  slider: {
    label: string;
    slides: {
      title: string;
      by: string;
      text: string;
      cta: string;
      page: PageId;
      image: string;
      imageAlt: string;
    }[];
  };
  locations: {
    title: string;
    text: string;
    cta: string;
    tabsLabel: string;
    groups: LocationGroup[];
  };
  faqs: Faq[];
};

export type LandingContent = {
  /** Main heading (H1) */
  title: string;
  intro: string;
  imageAlt: string;
  lead: string[];
  /** What to send when booking */
  details: string[];
  servicesTitle: string;
  services: LinkBlock[];
  /** Optional second block, for example routes or border information */
  extra?: { title: string; items: LinkBlock[] };
  faqs: Faq[];
};

export type SimplePageContent = { title: string; intro: string };

export type PagesContent = {
  landing: Record<LandingId, LandingContent>;
  fleet: SimplePageContent & { detailsTitle: string; details: TextBlock[]; faqs: Faq[] };
  booking: SimplePageContent & { stepsTitle: string; steps: TextBlock[]; faqs: Faq[] };
  contact: SimplePageContent;
  faq: SimplePageContent & {
    jumpLabel: string;
    groups: { id: string; title: string; items: Faq[] }[];
  };
};

export type Content = { common: CommonContent; home: HomeContent; pages: PagesContent };
