export const link = (url, label, className = "") => `<a class="${className}" href="${url}">${label}</a>`;
export const buttonLink = (url, label, className = "btn") => link(url, `${label}<span aria-hidden="true"> ↗</span>`, className);
export const serviceUrl = (service) => `/services/${encodeURIComponent(service.id)}`;
export const photo = (id, width = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
