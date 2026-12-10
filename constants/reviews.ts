/**
 * Guest reviews shown in the auto-scrolling slider on the home page.
 * Add, edit or remove entries here. Remove every entry to hide the section.
 */
export type Review = {
  name: string;
  role: { en: string; ar: string };
  text: { en: string; ar: string };
  /** From 1 to 5 */
  rating: number;
};

const guest = { en: "Guest", ar: "ضيف" };

export const REVIEWS: Review[] = [
  {
    name: "Ahmed Al Mansoori",
    role: guest,
    text: {
      en: "Excellent service from start to finish. The chauffeur was professional, punctual, and very courteous. The entire journey was comfortable and luxurious.",
      ar: "خدمة ممتازة من البداية إلى النهاية. كان السائق محترفاً ودقيقاً في مواعيده ومهذباً جداً. كانت الرحلة بأكملها مريحة وفاخرة.",
    },
    rating: 5,
  },
  {
    name: "James Anderson",
    role: guest,
    text: {
      en: "One of the best limousine experiences I've had. The vehicle was spotless, the driver was friendly, and the service exceeded my expectations.",
      ar: "من أفضل تجارب الليموزين التي مررت بها. كانت السيارة نظيفة تماماً والسائق ودوداً، وفاقت الخدمة توقعاتي.",
    },
    rating: 5,
  },
  {
    name: "Sarah Williams",
    role: guest,
    text: {
      en: "The airport meet and greet service was fantastic. My chauffeur was waiting on arrival and helped with all my luggage. Highly recommended!",
      ar: "كانت خدمة الاستقبال في المطار رائعة. كان السائق بانتظاري عند الوصول وساعدني في جميع حقائبي. أنصح بها بشدة!",
    },
    rating: 5,
  },
  {
    name: "Mohammed Al Rashid",
    role: guest,
    text: {
      en: "Very professional team with exceptional attention to detail. Complimentary refreshments and a comfortable journey made the experience even better.",
      ar: "فريق محترف جداً واهتمام استثنائي بالتفاصيل. المرطبات المجانية والرحلة المريحة جعلت التجربة أفضل.",
    },
    rating: 5,
  },
  {
    name: "Daniel Thomas",
    role: guest,
    text: {
      en: "Reliable, elegant, and always on time. The chauffeur was polite and knowledgeable. I will definitely use Drive Class Limo again.",
      ar: "خدمة موثوقة وأنيقة وفي الموعد دائماً. كان السائق مهذباً وصاحب معرفة. سأستخدم درايف كلاس ليمو مرة أخرى بالتأكيد.",
    },
    rating: 5,
  },
  {
    name: "Olivia Martin",
    role: guest,
    text: {
      en: "Outstanding customer service! From booking to drop-off, everything was smooth and stress-free. A truly premium travel experience.",
      ar: "خدمة عملاء متميزة! من الحجز حتى الوصول كان كل شيء سلساً وبلا أي توتر. تجربة سفر فاخرة حقاً.",
    },
    rating: 5,
  },
];
