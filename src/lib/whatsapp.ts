import { PERSONAL_INFO } from "@/data/portfolioData";

const DEFAULT_WHATSAPP_MESSAGE =
  "Hi Mohamed Salih, I saw your portfolio and would like to connect.";

export function getWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  // wa.me requires digits only (country code + number, no '+' or spaces)
  const digits = PERSONAL_INFO.phone.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
