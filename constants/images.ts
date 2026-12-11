/**
 * Every website image is set here.
 * To change a picture, add it inside /public and update the path.
 */
import type { PageId } from "./routes";

const GMC = {
  one: "/cars/gmc/gmc1.jpg",
  two: "/cars/gmc/gmc2.jpg",
  three: "/cars/gmc/gmc3.jpg",
} as const;

/** Video behind the home page header (file inside /public) */
export const HERO_VIDEO = "/cars/header/doha-sharper-scroll.mp4";

export const IMAGES = {
  // Photo used when a page photo is missing
  heroCar: GMC.two,

  // City pages
  riyadh: GMC.three,
  dammam: GMC.one,
  khobar: GMC.two,

  // Service pages
  airport: GMC.one,
  corporate: GMC.two,
  vip: GMC.three,

  // GCC cross-border pages
  gcc: GMC.two,
  qatar: GMC.one,
  bahrain: GMC.three,
  uae: GMC.two,
  kuwait: GMC.one,
  oman: GMC.one,
} as const;

/**
 * Photos of the home page cards (English and Arabic).
 * Written as "folder/file name" inside public/cars, without .jpg / .png / .webp
 */
export const HOME_PHOTOS = {
  // City and airport cards ("Riyadh" and "Dammam" are the two big cards)
  riyadh: "standerdsedan/k1",
  dammam: "bussinesssedan/b4",
  khobar: "luxurysuv/suv2",
  airport: "luxurysuv/suv3",

  // "Executive and VIP travel" cards
  corporate: "bussinesssedan/b1",
  vip: "bussinesssedan/b4",
  fleet: "bussinesssedan/b7",
} as const;

/** Photos of the "A Chauffeur for Every Occasion" cards (the Airport and GCC cards keep the photos above) */
export const OCCASION_PHOTOS = {
  corporate: "bussinesssedan/b4",
  vip: "bussinesssedan/b10",
  riyadh: "bussinesssedan/b1",
  dammam: "luxurysedan/sedan4",
} as const;

/** Photos of the two auto scrolling sliders on the home page */
export const SLIDER_PHOTOS = {
  // "Beyond borders" card: one slide for each GCC route
  gcc: {
    all: "gmc/gmc1",
    qatar: "gmc/gmc2",
    bahrain: "luxurysuv/suv1",
    uae: "luxurysuv/suv2",
    kuwait: "luxurysuv/suv3",
    oman: "luxurysuv/suv4",
  },
  // Full-width slider
  showcase: {
    brand: "luxurysuv/suv1",
    riyadh: "luxurysuv/suv2",
    airport: "luxurysuv/suv3",
    vip: "luxurysuv/suv4",
  },
} as const;

/** Photo shown when a page is shared (WhatsApp, X, LinkedIn) and listed in the sitemap */
export const SHARE_PHOTOS: Record<PageId, string> = {
  home: "gmc/gmc2",
  riyadh: "bussinesssedan/b2",
  dammam: "luxurysedan/sedan5",
  khobar: "luxurysuv/suv2",
  airport: "luxurysuv/suv3",
  corporate: "bussinesssedan/b1",
  vip: "bussinesssedan/b2",
  gcc: "gmc/gmc2",
  qatar: "luxurysedan/sedan1",
  bahrain: "luxurysedan/sedan2",
  uae: "luxurysedan/sedan3",
  kuwait: "luxurysedan/sedan4",
  oman: "luxurysedan/sedan5",
  fleet: "bussinesssedan/b3",
  booking: "luxurysuv/suv1",
  faq: "gmc/gmc1",
  contact: "luxurysuv/suv4",
};