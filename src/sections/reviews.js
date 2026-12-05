// Section module. Markup and behavior are kept together for easy editing.
export function createReviewsSection(context) {
  const { reviews, esc } = context;
function reviewsBlock() {
  if (!reviews.length) return "";
  return `<section class="section reviews-section"><div class="section-head"><div><div class="eyebrow">CUSTOMER NOTES</div><h2>Kind words,<br/><em>shared with care.</em></h2></div></div><div class="review-grid">${reviews.slice(0, 6).map((r) => `<article class="review-card"><div class="review-stars" aria-label="${r.rating ? `${r.rating} out of 5 stars` : "Customer review"}">${r.rating ? "\u2605".repeat(r.rating) : "\u201C"}</div><blockquote>${esc(r.content)}</blockquote><div class="review-author"><b>${esc(r.customer_name)}</b>${r.customer_label ? `<span>${esc(r.customer_label)}</span>` : ""}${r.service ? `<small>${esc(r.service)}</small>` : ""}</div></article>`).join("")}</div></section>`;
}
  return { reviewsBlock };
}
