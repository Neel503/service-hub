// Edit the default service cards and FAQ answers here.
const serviceEntries = [
  ["AUTOMATIC CAR WASHING", "Fast, careful exterior cleaning with a fresh finish for your everyday drive.", "✳", "photo-1769641156620-48f014424c4f", ["Exterior wash", "Wheel and glass clean", "Quick turnaround"]],
  ["DETAILING STUDIO (Ceramic / Graphene / PPF)", "Premium surface care with ceramic, graphene and paint protection film options.", "✧", "photo-1780558852669-1bd1ae615506", ["Ceramic coating", "Graphene protection", "Paint protection film"]],
  ["COATING & PROTECTION (Underbody, Silencer, Headlight)", "Targeted protection and restoration for your car’s exposed and high-use surfaces.", "◉", "photo-1569929712408-ed9914033d52", ["Underbody coating", "Silencer coating", "Headlight restoration"]],
  ["TYRE & WHEEL CARE", "Tyre and wheel services to help keep your car road-ready and looking sharp.", "◌", "photo-1642075191572-9992f5f290c2", ["Tyre support", "Wheel care", "Fitting assistance"]],
  ["CAR ACCESSORIES & DECORATION", "Thoughtful upgrades and decorative details to make your car feel more personal.", "◇", "photo-1667893505867-c8bafac79dfc", ["Car accessories", "Interior upgrades", "Decorative details"]],
  ["SPARE PARTS SHOP", "Automotive parts support to help you find the right fit for your vehicle.", "⌁", "photo-1766650189458-bb0e7969ba5d", ["Parts assistance", "Vehicle-fit guidance", "Helpful service"]],
  ["DENTING & PAINTING", "Bodywork and paint care to refresh your car’s appearance with a considered finish.", "◈", "photo-1786489785813-8057d678d91e", ["Denting work", "Paint care", "Finish restoration"]],
  ["BATTERY & ELECTRICAL HUB", "Battery and electrical support to help keep your vehicle powered and dependable.", "♡", "photo-1764122623556-90a7d480df53", ["Battery support", "Electrical checks", "Helpful guidance"]]
];

export const DEFAULT_SERVICES = serviceEntries.map(([title, description, icon, photoId, features], index) => ({
  id: String(index + 1),
  title,
  description,
  icon,
  image: `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=1200&q=78`,
  features
}));

export const DEFAULT_FAQS = [
  ["Which services do you offer?", "From automatic washing and detailing to coatings, tyre care, accessories, spare parts, bodywork and electrical support, we are here for your car."],
  ["How do I request an appointment?", "Choose Book an appointment and share your details and preferred time. Your request is not confirmed until our team gets back to you."],
  ["Can I enquire before visiting?", "Absolutely. Send us a message through the contact form and our team will follow up using the details you share."],
  ["Where are you located?", "We are in Sagwara, Rajasthan. Contact us for directions and visit information."]
];
