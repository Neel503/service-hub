// Section module. Markup and behavior are kept together for easy editing.
export function createSiteShell(context) {
  const { app, BASE_URL, BUSINESS_NAME, CONTACT_PERSON, settings, esc, img, phoneHref, waHref, phoneDisplay, mapHref, instagramHref, businessHours, instagramIcon, brandMark, contactIcon, hideLoadingIntro, renderSafely } = context;
function header() {
  return `<div class="topline"><strong>SAGWARA BRANCH</strong><span>OPENING ${businessHours().open} \xB7 CLOSING ${businessHours().close}</span></div><header class="header"><a href="/" class="brand header-brand" aria-label="${BUSINESS_NAME} home"><span class="header-logo-frame"><img class="header-logo" src="/new.png" alt="${esc(settings.business_name || BUSINESS_NAME)} logo"/></span></a><button class="menu-toggle" aria-label="Toggle navigation">\u2630</button><nav class="nav"><a href="/about">Our story</a><a href="/services">Services</a><a href="/gallery">Gallery</a><a href="/contact">Contact</a><a class="nav-call" href="${phoneHref()}">Call Now</a><a class="btn btn-small nav-whatsapp" href="${waHref()}" target="_blank" rel="noreferrer">WhatsApp Us <span>\u2197</span></a></nav></header>`;
}
let motionObserver;
function setupMotion() {
  motionObserver?.disconnect();
  const nodes = app.querySelectorAll("main>.section,main>.story-band,main>.cta-band,main>.values,.service-card,.gallery-item,.gallery-figure,.contact-details>div,.story-image img,.service-image img,.gallery-item img,.gallery-figure img,.detail-photo img,footer.footer>.footer-top>div,footer.footer>.footer-bottom");
  if (!nodes.length) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window) || reduced) {
    nodes.forEach((node) => {
      node.classList.add("is-visible");
      if (node.matches("img")) node.classList.add("image-reveal");
    });
    return;
  }
  motionObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      motionObserver.unobserve(entry.target);
    }
  }), { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  nodes.forEach((node, index) => {
    if (node.matches("img")) node.classList.add("image-reveal");
    else {
      node.classList.add("reveal-on-scroll");
      if (node.matches(".service-card")) node.style.setProperty("--reveal-delay", `${index % 4 * 65}ms`);
      if (node.matches(".gallery-item,footer.footer>.footer-top>div")) node.style.setProperty("--reveal-delay", `${index % 3 * 75}ms`);
    }
    motionObserver.observe(node);
  });
}
function footer() {
  return `<footer id="contact" class="footer"><div class="footer-top"><div><a href="/" class="brand light" aria-label="${BUSINESS_NAME} home">${brandMark()}<span><b>SAWARIYA</b><small>CAR SERVICE HUB</small></span></a><p>Premium car care on Sagwara Banswara Road.<br/>Here for every road ahead.</p><a class="social-link" href="${esc(instagramHref())}" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">${instagramIcon()}</span> Follow us on Instagram \u2197</a></div><div><h4>Explore</h4><a href="/about">Our story</a><a href="/services">Services</a><a href="/gallery">Gallery</a><a href="/book">Book an appointment</a></div><div><h4>Get in touch</h4><span>${esc(settings.address)}</span><span class="contact-owner footer-contact-owner">${CONTACT_PERSON}</span><a href="${phoneHref()}">${phoneDisplay()} \xB7 Call Now</a><a href="${waHref()}" target="_blank" rel="noreferrer">WhatsApp Us \u2197</a><a href="${esc(mapHref())}" target="_blank" rel="noopener noreferrer">Google Maps directions \u2197</a></div><div><h4>VISIT US</h4><span>OPENING TIME \xB7 ${esc(businessHours().open)}</span><span>CLOSING TIME \xB7 ${esc(businessHours().close)}</span><span>Working hours \xB7 ${esc(businessHours().range)}</span><a href="/privacy">Privacy policy</a><a href="/terms">Terms & conditions</a></div></div><div class="footer-bottom"><span>\xA9 ${(/* @__PURE__ */ new Date()).getFullYear()} ${BUSINESS_NAME}. Made with care.</span><span>Sagwara \xB7 Rajasthan \xB7 India</span></div></footer>`;
}
function layout(content) {
  const page = `${header()}<main class="page-transition">${content}</main>${footer()}<div class="floating-contact"><a href="${phoneHref()}" class="float-call">\u260E <span>Call Now</span></a><a href="${waHref()}" class="float-whatsapp" target="_blank" rel="noreferrer">\u25C9 <span>WhatsApp Us</span></a></div>`;
  app.innerHTML = BASE_URL === "/"
    ? page
    : page.replace(/((?:href|src)=")\/(?!\/)/g, `$1${BASE_URL}`);
  app.querySelectorAll("img").forEach((image) => image.addEventListener("error", () => {
    image.classList.add("image-load-error");
    image.alt = "";
  }, { once: true }));
  setupMotion();
  hideLoadingIntro();
  app.querySelector(".menu-toggle")?.addEventListener("click", () => app.querySelector(".nav").classList.toggle("open"));
  app.querySelectorAll('a[href^="/"]').forEach((a) => a.addEventListener("click", (e) => {
    const u = new URL(a.href);
    if (u.origin === location.origin) {
      e.preventDefault();
      history.pushState({}, "", u.pathname);
      renderSafely();
    }
  }));
}
  return { header, setupMotion, footer, layout };
}
