/**
 * SEO title, description and keywords for every page, in English and Arabic.
 * The text is used exactly as written: <title>, meta description,
 * canonical, language links, Open Graph and Twitter tags.
 * The share photo of each page is SHARE_PHOTOS in constants/images.ts.
 */
import type { Locale, PageId } from "./routes";

export type PageSeo = {
  title: string;
  description: string;
  keywords?: string[];
};

export const SEO: Record<Locale, Record<PageId, PageSeo>> = {
  en: {
    home: {
      title: "Chauffeur Service Riyadh, Dammam & GCC | Drive Class Limo",
      description:
        "Premium chauffeur and limousine service in Riyadh, Dammam, Al Khobar and Dhahran. Airport transfers, VIP travel and GCC road transfers. Book on WhatsApp.",
      keywords: [
        "Chauffeur Service Riyadh",
        "Limousine Service Riyadh",
        "Private Driver Riyadh",
        "Chauffeur Service Dammam",
        "Private Driver Dammam",
        "Chauffeur Service Khobar",
        "Chauffeur Service Dhahran",
        "Airport Transfer Riyadh",
        "GCC Cross Border Chauffeur Service",
        "Riyadh to Doha Chauffeur",
        "Saudi to Bahrain Chauffeur",
      ],
    },
    riyadh: {
      title: "Chauffeur Service Riyadh | Limousine | Drive Class Limo",
      description:
        "Private chauffeur and limousine service in Riyadh. Car with driver, executive and VIP transport and Riyadh airport transfers. Request your price.",
      keywords: [
        "Chauffeur Service Riyadh",
        "Private Chauffeur Riyadh",
        "Luxury Chauffeur Riyadh",
        "Limousine Service Riyadh",
        "Car with Driver Riyadh",
        "Private Driver Riyadh",
        "Executive Car Service Riyadh",
        "VIP Transport Riyadh",
        "Airport Transfer Riyadh",
        "Riyadh Airport Chauffeur",
        "Corporate Transportation Riyadh",
      ],
    },
    dammam: {
      title: "Chauffeur Service Dammam | Limousine | Drive Class Limo",
      description:
        "Private driver and limousine service in Dammam. Luxury car with driver, airport, executive and VIP transport for Dammam, Al Khobar and Dhahran.",
      keywords: [
        "Chauffeur Service Dammam",
        "Private Chauffeur Dammam",
        "Luxury Car with Driver Dammam",
        "Limousine Service Dammam",
        "Private Driver Dammam",
        "Airport Transfer Dammam",
        "Dammam Airport Chauffeur",
        "Executive Transport Dammam",
        "VIP Chauffeur Dammam",
        "Corporate Transportation Dammam",
      ],
    },
    khobar: {
      title: "Chauffeur Service Khobar & Dhahran | Drive Class Limo",
      description:
        "Chauffeur service in Al Khobar and Dhahran. Private driver, limousine, Dammam airport transfers and private travel to Bahrain.",
      keywords: ["Chauffeur Service Khobar", "Chauffeur Service Dhahran", "Private Driver Al Khobar"],
    },
    airport: {
      title: "Airport Transfer Riyadh & Dammam | Drive Class Limo",
      description:
        "Private airport transfers with chauffeur at Riyadh (RUH) and Dammam (DMM) airports. Share your flight number and book your pickup.",
      keywords: [
        "Airport Transfer Riyadh",
        "Riyadh Airport Chauffeur",
        "Airport Transfer Dammam",
        "Dammam Airport Chauffeur",
      ],
    },
    corporate: {
      title: "Corporate Chauffeur Service Saudi | Drive Class Limo",
      description:
        "Corporate transportation in Riyadh and Dammam. Executive car service for staff, clients and delegations with schedules planned in advance.",
      keywords: [
        "Corporate Transportation Riyadh",
        "Corporate Transportation Dammam",
        "Executive Car Service Riyadh",
        "Executive Transport Dammam",
      ],
    },
    vip: {
      title: "VIP Transport Riyadh & Dammam | Drive Class Limo",
      description:
        "VIP transportation and private chauffeur for important guests in Riyadh and Dammam. Vehicle, timing and stops agreed before the day.",
      keywords: ["VIP Transport Riyadh", "VIP Chauffeur Dammam", "Luxury Chauffeur Riyadh"],
    },
    gcc: {
      title: "GCC Cross Border Chauffeur Service | Drive Class Limo",
      description:
        "Cross-border limousine and chauffeur transfers from Saudi Arabia to Qatar, Bahrain, UAE, Kuwait and Oman. Request your private road transfer.",
      keywords: [
        "GCC Cross Border Chauffeur Service",
        "Cross Border Limousine Service",
        "International Chauffeur Service",
        "GCC Intercity Chauffeur Service",
        "Luxury International Road Transfer",
      ],
    },
    qatar: {
      title: "Saudi to Qatar Private Transfer | Drive Class Limo",
      description:
        "Private car with driver from Riyadh or Dammam to Doha. Request a Saudi to Qatar chauffeur or limousine transfer by road.",
      keywords: [
        "Saudi to Qatar Private Transfer",
        "Riyadh to Doha Chauffeur",
        "Dammam to Doha Transfer",
        "Riyadh to Doha Limousine",
        "Dammam to Doha Limousine",
      ],
    },
    bahrain: {
      title: "Saudi to Bahrain Chauffeur | Drive Class Limo",
      description:
        "Private transfer from Dammam, Al Khobar or Riyadh to Manama over the King Fahd Causeway, with a chauffeur. Request your price.",
      keywords: [
        "Saudi to Bahrain Chauffeur",
        "Dammam to Bahrain Private Transfer",
        "Riyadh to Manama Chauffeur",
        "Dammam to Manama Transfer",
      ],
    },
    uae: {
      title: "Saudi to UAE Chauffeur: Dubai, Abu Dhabi | Drive Class Limo",
      description:
        "Private road transfer from Saudi Arabia to the UAE. Riyadh to Dubai and Riyadh to Abu Dhabi chauffeur travel on request.",
      keywords: ["Saudi to UAE Chauffeur", "Riyadh to Dubai Private Transfer", "Riyadh to Abu Dhabi Transfer"],
    },
    kuwait: {
      title: "Saudi to Kuwait Chauffeur | Drive Class Limo",
      description:
        "Private car with driver from Riyadh or Dammam to Kuwait City. Request a Saudi to Kuwait cross-border chauffeur transfer.",
      keywords: ["Saudi to Kuwait Chauffeur", "Riyadh to Kuwait City Chauffeur"],
    },
    oman: {
      title: "Saudi to Oman Private Transfer | Drive Class Limo",
      description:
        "Long-distance private transfer from Saudi Arabia to Oman. Request a Riyadh to Muscat chauffeur with planned stops.",
      keywords: ["Saudi to Oman Private Transfer", "Riyadh to Muscat Chauffeur"],
    },
    fleet: {
      title: "Fleet: Sedans, SUVs, Vans with Driver | Drive Class Limo",
      description:
        "Standard, business and luxury sedans, luxury SUVs, GMC and minivans with chauffeur in Riyadh, Dammam and across the GCC.",
      keywords: ["Luxury Car with Driver Dammam", "Car with Driver Riyadh", "Executive Car Service Riyadh"],
    },
    booking: {
      title: "Online Chauffeur Booking | Drive Class Limo",
      description:
        "Book a chauffeur online. Send your pickup, destination, date and car choice on WhatsApp or email and receive your price.",
      keywords: ["Private Chauffeur Riyadh", "Private Chauffeur Dammam", "Online chauffeur booking"],
    },
    faq: {
      title: "Chauffeur FAQ Riyadh, Dammam & GCC | Drive Class Limo",
      description:
        "Answers about booking a private chauffeur, airport transfers, VIP and corporate travel and GCC cross-border road transfers with Drive Class Limo.",
      keywords: ["Chauffeur Service FAQ", "Private Driver Riyadh FAQ", "Airport Transfer Riyadh questions", "GCC chauffeur questions"],
    },
    contact: {
      title: "Contact Drive Class Limo | Riyadh, Dammam & GCC",
      description:
        "Call, WhatsApp or email Drive Class Limo to book chauffeur and limousine service in Riyadh, Dammam and across the GCC.",
      keywords: ["Limousine Service Riyadh", "Limousine Service Dammam", "Chauffeur WhatsApp booking"],
    },
  },
  ar: {
    home: {
      title: "سائق خاص وليموزين الرياض والدمام والخليج | Drive Class Limo",
      description:
        "خدمات سائق خاص وليموزين في الرياض والدمام والخبر والظهران، وتوصيل المطار والنقل التنفيذي والنقل البري بين دول الخليج.",
      keywords: [
        "خدمة سائق خاص الرياض",
        "ليموزين الرياض",
        "سيارة مع سائق الرياض",
        "سائق خاص الدمام",
        "ليموزين الدمام",
        "خدمة توصيل مطار الرياض",
        "نقل من السعودية إلى قطر",
        "نقل بين دول الخليج",
        "سائق خاص بين دول الخليج",
      ],
    },
    riyadh: {
      title: "خدمة سائق خاص الرياض | ليموزين الرياض",
      description: "سائق خاص في الرياض وسيارة مع سائق وخدمة توصيل مطار الرياض ونقل تنفيذي ونقل كبار الشخصيات. اطلب السعر.",
      keywords: [
        "خدمة سائق خاص الرياض",
        "سائق خاص في الرياض",
        "ليموزين الرياض",
        "سيارة مع سائق الرياض",
        "خدمة توصيل مطار الرياض",
      ],
    },
    dammam: {
      title: "سائق خاص الدمام | ليموزين الدمام",
      description: "سيارة مع سائق في الدمام وليموزين وتوصيل مطار الدمام للمنطقة الشرقية والخبر والظهران. اطلب السعر.",
      keywords: ["سائق خاص الدمام", "ليموزين الدمام", "سيارة مع سائق الدمام"],
    },
    khobar: {
      title: "سائق خاص الخبر والظهران | Drive Class Limo",
      description: "سيارة مع سائق في الخبر والظهران، توصيل مطار الدمام والسفر الخاص إلى البحرين عبر جسر الملك فهد.",
      keywords: ["سائق خاص الخبر", "سائق خاص الظهران"],
    },
    airport: {
      title: "خدمة توصيل مطار الرياض والدمام | Drive Class Limo",
      description: "استقبال وتوصيل خاص من مطار الرياض ومطار الدمام مع سائق. أرسل رقم رحلتك واحجز.",
      keywords: ["خدمة توصيل مطار الرياض", "خدمة توصيل مطار الدمام"],
    },
    corporate: {
      title: "نقل الشركات مع سائق خاص | Drive Class Limo",
      description: "نقل تنفيذي للموظفين والعملاء والوفود في الرياض والدمام ببرنامج منظم مسبقاً.",
      keywords: ["نقل الشركات الرياض", "نقل الشركات الدمام", "نقل تنفيذي"],
    },
    vip: {
      title: "نقل كبار الشخصيات VIP | Drive Class Limo",
      description: "سائق خاص لكبار الشخصيات في الرياض والدمام، مع الاتفاق على السيارة والمواعيد والتوقفات مسبقاً.",
      keywords: ["نقل كبار الشخصيات الرياض", "سائق خاص الدمام"],
    },
    gcc: {
      title: "نقل بين دول الخليج | سائق خاص بين دول الخليج",
      description: "نقل دولي بسيارة خاصة من السعودية إلى قطر والبحرين والإمارات والكويت وعُمان. اطلب رحلتك البرية.",
      keywords: ["نقل دولي بسيارة خاصة", "نقل بين دول الخليج", "سائق خاص بين دول الخليج"],
    },
    qatar: {
      title: "نقل من السعودية إلى قطر | من الرياض والدمام إلى الدوحة",
      description: "سيارة خاصة مع سائق من الرياض أو الدمام إلى الدوحة. اطلب نقلاً برياً من السعودية إلى قطر.",
      keywords: ["نقل من السعودية إلى قطر", "من الرياض إلى الدوحة", "من الدمام إلى الدوحة"],
    },
    bahrain: {
      title: "نقل من السعودية إلى البحرين | Drive Class Limo",
      description: "نقل خاص من الدمام أو الخبر أو الرياض إلى المنامة عبر جسر الملك فهد مع سائق.",
      keywords: ["نقل من السعودية إلى البحرين", "من الدمام إلى المنامة"],
    },
    uae: {
      title: "نقل من السعودية إلى الإمارات | دبي وأبوظبي",
      description: "نقل بري خاص من السعودية إلى الإمارات، من الرياض إلى دبي وأبوظبي مع سائق.",
      keywords: ["نقل من السعودية إلى الإمارات", "من الرياض إلى دبي"],
    },
    kuwait: {
      title: "نقل من السعودية إلى الكويت | Drive Class Limo",
      description: "سيارة خاصة مع سائق من الرياض أو الدمام إلى مدينة الكويت. اطلب رحلتك.",
      keywords: ["نقل من السعودية إلى الكويت", "من الرياض إلى الكويت"],
    },
    oman: {
      title: "نقل من السعودية إلى عُمان | الرياض إلى مسقط",
      description: "رحلة برية خاصة من السعودية إلى عُمان مع سائق من الرياض إلى مسقط وتوقفات مخططة.",
      keywords: ["نقل من السعودية إلى عمان", "من الرياض إلى مسقط"],
    },
    fleet: {
      title: "أسطول السيارات مع سائق | Drive Class Limo",
      description: "سيدان عادية ورجال الأعمال وفاخرة ودفع رباعي وجي إم سي وميني فان، جميعها مع سائق.",
      keywords: ["سيارة مع سائق الرياض", "سيارة مع سائق الدمام"],
    },
    booking: {
      title: "حجز سائق خاص عبر الإنترنت | Drive Class Limo",
      description: "أرسل مكان الانطلاق والوجهة والتاريخ ونوع السيارة عبر واتساب أو البريد الإلكتروني واستلم السعر.",
      keywords: ["حجز سائق خاص", "سائق خاص في الرياض"],
    },
    faq: {
      title: "الأسئلة الشائعة | سائق خاص في الرياض والدمام | Drive Class Limo",
      description:
        "إجابات عن حجز سائق خاص وتوصيل المطار والنقل التنفيذي ونقل كبار الشخصيات والنقل البري بين دول الخليج مع Drive Class Limo.",
      keywords: ["أسئلة شائعة سائق خاص", "سائق خاص الرياض", "توصيل المطار الرياض", "نقل بين دول الخليج"],
    },
    contact: {
      title: "اتصل بنا | Drive Class Limo",
      description: "اتصل أو راسلنا عبر واتساب أو البريد لحجز سائق خاص وليموزين في الرياض والدمام ودول الخليج.",
      keywords: ["ليموزين الرياض", "ليموزين الدمام"],
    },
  },
};
