// Section module. Markup and behavior are kept together for easy editing.
export function createPageHero(context) {
  const { photo } = context;
function pageHero(tag, title, desc, imgid = "photo-1486262715619-67b85e0b08d3") {
  return `<section class="page-hero" style="--page-image:url('${photo(imgid, 1800)}')"><div class="eyebrow light-eyebrow">${tag}</div><h1>${title}</h1><p>${desc}</p></section>`;
}
  return { pageHero };
}
