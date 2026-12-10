/**
 * Brand and contact details.
 * Replace every value marked CHANGE with the client's real information.
 */
export const SITE = {
  name: "Drive Class Limo",
  alternateName: "DRIVE CLASS LIMO",
  tagline: "Premium Chauffeur & Limousine Services",
  area: "RIYADH • DAMMAM • GCC",
  slogan: "Beyond Borders. Beyond Expectations.",
  url: "https://driveclasslimo.com", // Live domain, no trailing slash
  country: "SA",
} as const;

export const CONTACT = {
  phoneDisplay: "+966 56 729 8661",
  phone: "+966567298661",
  whatsapp: "966567298661", // Digits only, with country code
  email: "info@driveclasslimo.com", // CHANGE
  // CHANGE: your business address or Google Business Profile name, used by Google Maps
  mapQuery: "Riyadh, Saudi Arabia",
} as const;

export const LOGO = {
  src: "/logo/logo.png",
  alt: "Drive Class Limo logo",
  width: 180,
  height: 90,
} as const;

export const SOCIAL_LINKS = [
  { label: "Facebook", icon: "facebook", href: "https://www.facebook.com/profile.php?id=61597573642457" },
  { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/driveclasslimo/" },
  { label: "X", icon: "x", href: "https://x.com/" }, // CHANGE
  { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/" }, // CHANGE
] as const;