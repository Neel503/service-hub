// Section module. Markup and behavior are kept together for easy editing.
export function createGallerySection(context) {
  const { gallery, pageHero, photo, img, esc } = context;
function galleryPage() {
  const items = gallery.length ? gallery : [0, 1, 2, 3, 4, 5].map((n) => ({ id: n, title: ["Care in every detail", "Ready for the road", "A fresh perspective", "The finishing touch", "Made with care", "Everyday, elevated"][n], category: "Car care", image_url: photo(["photo-1503376780353-7e6692767b70", "photo-1607860108855-64acf2078ed9", "photo-1489824904134-891ab64532f1", "photo-1492144534655-ae79c964c9d7", "photo-1486262715619-67b85e0b08d3", "photo-1519641471654-76ce0107ad1b"][n], 900) }));
  return `${pageHero("A FEW THINGS WE LOVE", "A closer look\nat car care.", "Every clean line, every careful finish. A glimpse into the care we put into every visit.", "photo-1503376780353-7e6692767b70")}<section class="section gallery-page-grid">${items.map((g, i) => `<figure class="gallery-figure ${i % 4 === 1 ? "tall" : ""}">${img(g.image_url, g.alt_text || g.title || "Automotive service gallery photo")}<figcaption>${g.category ? `<small>${esc(g.category)}</small>` : ""}${esc(g.title || "Care in every detail")}</figcaption></figure>`).join("")}</section>`;
}
  return { galleryPage };
}
