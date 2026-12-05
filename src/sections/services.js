// Section module. Markup and behavior are kept together for easy editing.
export function createServicesSection(context) {
  const { services, pageHero, card, esc, img, photo, serviceWaHref, btn, BUSINESS_NAME, notFound } = context;
function serviceList() {
  return `${pageHero("A MORE THOUGHTFUL KIND OF CAR CARE", "The right care\nfor every mile.", "From keeping things fresh to finding the perfect finish, find the service that fits your car.", "photo-1607860108855-64acf2078ed9")}<section class="section"><div class="service-grid full-services">${services.map(card).join("")}</div></section><section class="cta-band"><div class="eyebrow light-eyebrow">NOT SURE WHAT YOU NEED?</div><h2>Tell us a little<br/><em>about your car.</em></h2>${btn("/contact", "Talk to our team")}</section>`;
}
function serviceDetail(id) {
  const s = services.find((x) => String(x.id) === String(id));
  if (!s) return notFound();
  return `<section class="detail-hero"><div class="detail-photo">${img(s.image || photo("photo-1503376780353-7e6692767b70"), s.title)}</div><div class="detail-info"><div class="eyebrow">${BUSINESS_NAME} \xB7 SAGWARA BRANCH</div><div class="icon big-icon">${esc(s.icon || "\u2727")}</div><h1>${esc(s.title)}</h1><p class="lead">${esc(s.description)}</p>${s.price_label ? `<p class="service-price">${esc(s.price_label)}</p>` : ""}<ul>${(s.features || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul><p>Message our team for service details and availability.</p>${btn(serviceWaHref(s), "WhatsApp enquiry", "btn")}${btn("/book", "Request an appointment", "text-link")}</div></section>`;
}
  return { serviceList, serviceDetail };
}
