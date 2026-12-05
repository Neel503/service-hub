import { siteState } from "../data/site-state.js";

export const phoneHref = () => `tel:${(siteState.settings.contact_number || "+919929937260").replace(/[^+\d]/g, "")}`;
export const waHref = () => `https://wa.me/${(siteState.settings.whatsapp_number || "919929937260").replace(/\D/g, "") || "919929937260"}`;

export function customerWaHref(phone) {
  let digits = String(phone || "").replace(/\D/g, "");
  if (digits.length === 10) digits = `91${digits}`;
  return `https://wa.me/${digits}`;
}

export function phoneDisplay() {
  const digits = (siteState.settings.contact_number || "+919929937260").replace(/\D/g, "").replace(/^91/, "");
  return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
}

export function safeExternalUrl(value, fallback) {
  try {
    const url = new URL(String(value || ""));
    return ["https:", "http:"].includes(url.protocol) ? url.href : fallback;
  } catch {
    return fallback;
  }
}

export const mapHref = () => safeExternalUrl(siteState.settings.maps_url, `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(siteState.settings.address)}`);
export const instagramHref = () => safeExternalUrl(siteState.settings.instagram_url, "https://www.instagram.com/sawariyacarservicehub?avpt=dzh2dzR5d3RqcHhw");

export function businessHours() {
  const range = siteState.settings.opening_hours || "8:00 AM – 8:00 PM";
  const parts = range.split(/\s+[–-]\s+/);
  return { open: parts[0] || range, close: parts[1] || range, range };
}

export const serviceWhatsAppUrl = (service) => `${waHref()}?text=${encodeURIComponent(`Hello, I’m interested in ${service.title}. Please share more details.`)}`;
