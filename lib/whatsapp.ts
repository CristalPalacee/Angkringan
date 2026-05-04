import { siteContent } from "@/data/site-content";

export function createWhatsappLink(message: string): string {
  const phoneNumber = siteContent.brand.whatsappNumber.replace(/\D/g, "");
  const encodedMessage = encodeURIComponent(message);

  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
}
