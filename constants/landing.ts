/** Settings for the city, service and GCC route pages. Their text is in constants/content. */
import { IMAGES } from "./images";
import type { PageId } from "./routes";

export type LandingId = Exclude<PageId, "home" | "fleet" | "booking" | "faq" | "contact">;

type LandingConfig = {
  image: string;
  /** Places named in the structured data (English) */
  areas: string[];
  /** Pages linked at the bottom */
  related: PageId[];
  /** Shows a Google Map of this place */
  map?: string;
};

const GCC_COUNTRIES = ["Qatar", "Bahrain", "United Arab Emirates", "Kuwait", "Oman"];

export const LANDING: Record<LandingId, LandingConfig> = {
  riyadh: {
    image: IMAGES.riyadh,
    areas: ["Riyadh"],
    related: ["airport", "corporate", "vip", "gcc", "dammam"],
    map: "Riyadh, Saudi Arabia",
  },
  dammam: {
    image: IMAGES.dammam,
    areas: ["Dammam", "Al Khobar", "Dhahran"],
    related: ["khobar", "airport", "bahrain", "qatar", "riyadh"],
    map: "Dammam, Saudi Arabia",
  },
  khobar: {
    image: IMAGES.khobar,
    areas: ["Al Khobar", "Dhahran"],
    related: ["dammam", "airport", "bahrain", "corporate", "gcc"],
    map: "Al Khobar, Saudi Arabia",
  },
  airport: {
    image: IMAGES.airport,
    areas: ["Riyadh", "Dammam", "Al Khobar", "Dhahran"],
    related: ["riyadh", "dammam", "khobar", "corporate", "vip"],
  },
  corporate: {
    image: IMAGES.corporate,
    areas: ["Riyadh", "Dammam", "Al Khobar", "Dhahran"],
    related: ["vip", "airport", "riyadh", "dammam", "gcc"],
  },
  vip: {
    image: IMAGES.vip,
    areas: ["Riyadh", "Dammam", "Al Khobar", "Dhahran"],
    related: ["corporate", "airport", "riyadh", "dammam", "fleet"],
  },
  gcc: {
    image: IMAGES.gcc,
    areas: ["Saudi Arabia", ...GCC_COUNTRIES],
    related: ["qatar", "bahrain", "uae", "kuwait", "oman"],
  },
  qatar: {
    image: IMAGES.qatar,
    areas: ["Saudi Arabia", "Qatar"],
    related: ["gcc", "bahrain", "uae", "riyadh", "dammam"],
  },
  bahrain: {
    image: IMAGES.bahrain,
    areas: ["Saudi Arabia", "Bahrain"],
    related: ["gcc", "qatar", "kuwait", "dammam", "khobar"],
  },
  uae: {
    image: IMAGES.uae,
    areas: ["Saudi Arabia", "United Arab Emirates"],
    related: ["gcc", "qatar", "oman", "riyadh", "dammam"],
  },
  kuwait: {
    image: IMAGES.kuwait,
    areas: ["Saudi Arabia", "Kuwait"],
    related: ["gcc", "bahrain", "qatar", "riyadh", "dammam"],
  },
  oman: {
    image: IMAGES.oman,
    areas: ["Saudi Arabia", "Oman"],
    related: ["gcc", "uae", "qatar", "riyadh", "dammam"],
  },
};

export const isLanding = (page: PageId): page is LandingId => page in LANDING;
