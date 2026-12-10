import { CONTACT } from "@/constants/site";

export const telLink = `tel:${CONTACT.phone}`;
export const mailLink = `mailto:${CONTACT.email}`;

export const whatsappLink = (message: string) =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;

/** Opens the visitor's email app with the subject and message filled in */
export const emailLink = (subject: string, body: string) =>
  `${mailLink}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const mapEmbedUrl = (place: string, language: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(place)}&hl=${language}&output=embed`;

export const mapPageUrl = (place: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
