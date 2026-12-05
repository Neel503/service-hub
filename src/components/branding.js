import { BUSINESS_NAME } from "../config/business.js";
import { siteState } from "../data/site-state.js";
import { escapeHtml } from "../utils/html.js";

export function brandMark() {
  const { settings } = siteState;
  return `<span class="brand-logo-container"><img class="brand-logo" src="${escapeHtml(settings.logo_url || "/sawariya-logo.png")}" alt="${escapeHtml(settings.business_name || BUSINESS_NAME)} logo"/></span>`;
}
