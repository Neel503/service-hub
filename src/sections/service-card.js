// Section module. Markup and behavior are kept together for easy editing.
export function createServiceCard(context) {
  const { esc, img, photo, serviceUrl } = context;
function card(s, i) {
  return `<article class="service-card"><a href="${serviceUrl(s)}" class="service-image">${img(s.image || photo("photo-1503376780353-7e6692767b70", 800), s.title)}<span class="service-number">0${i + 1}</span></a><div class="service-copy"><div class="icon">${esc(s.icon || "\u2727")}</div><h3>${esc(s.title)}</h3><p>${esc(s.description || "Professional automotive care for your vehicle.")}</p>${s.price_label ? `<div class="service-price">${esc(s.price_label)}</div>` : ""}<a href="${serviceUrl(s)}" class="text-link">Service details <span>\u2197</span></a></div></article>`;
}
  return { card };
}
