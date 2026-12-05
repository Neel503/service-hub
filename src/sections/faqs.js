// Section module. Markup and behavior are kept together for easy editing.
export function createFaqSection(context) {
  const { faqs, esc } = context;
function faqBlock() {
  return `<div class="faq-list">${faqs.map((f, i) => `<details ${i === 0 ? "open" : ""}><summary>${esc(f.question)}<span>+</span></summary><p>${esc(f.answer)}</p></details>`).join("")}</div>`;
}
  return { faqBlock };
}
