// Section module. Markup and behavior are kept together for easy editing.
export function createBusinessSchemaUpdater(context) {
  const { BUSINESS_NAME, settings } = context;
function updateBusinessSchema() {
  let node = document.querySelector("#business-schema");
  if (!node) {
    node = document.createElement("script");
    node.id = "business-schema";
    node.type = "application/ld+json";
    document.head.append(node);
  }
  const data = { "@context": "https://schema.org", "@type": "AutoRepair", "name": BUSINESS_NAME, "telephone": settings.contact_number || "+919929937260", "address": { "@type": "PostalAddress", "streetAddress": settings.address, "addressLocality": "Sagwara", "addressRegion": "Rajasthan", "addressCountry": "IN" }, "sameAs": [settings.instagram_url] };
  if (settings.email) data.email = settings.email;
  node.textContent = JSON.stringify(data);
}
  return { updateBusinessSchema };
}
