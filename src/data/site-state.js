import { DEFAULT_SETTINGS } from "../config/business.js";
import { DEFAULT_FAQS, DEFAULT_SERVICES } from "./default-content.js";

// Arrays stay stable so page templates keep their references when remote content loads.
export const siteState = {
  settings: { ...DEFAULT_SETTINGS },
  services: DEFAULT_SERVICES.map((item) => ({ ...item, features: [...item.features] })),
  faqs: DEFAULT_FAQS.map(([question, answer], index) => ({ id: index + 1, question, answer })),
  gallery: [],
  reviews: []
};
