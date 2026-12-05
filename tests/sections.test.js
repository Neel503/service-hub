import test from "node:test";
import assert from "node:assert/strict";
import { createServiceCard } from "../src/sections/service-card.js";
import { escapeHtml, imageMarkup } from "../src/utils/html.js";
import { photo, serviceUrl } from "../src/components/links.js";

test("service card renders both links using its supplied service URL helper", () => {
  const { card } = createServiceCard({ esc: escapeHtml, img: imageMarkup, photo, serviceUrl });
  const markup = card({
    id: "detail & care",
    title: "Detailing Studio",
    description: "Premium paint care",
    icon: "✧",
    image: "/detailing.jpg"
  }, 0);

  assert.equal((markup.match(/href="\/services\/detail%20%26%20care"/g) || []).length, 2);
  assert.match(markup, /Detailing Studio/);
  assert.match(markup, /src="\/detailing\.jpg"/);
});
