// Route selection and render errors live here; main.js only wires modules together.
export function createAppController(context) {
  const { app, path, BUSINESS_NAME, BASE_URL, configured, supabase, hideLoadingIntro, loadContent, updateBusinessSchema, adminLogin, adminPasswordResetPage, adminDashboard, bindForms, home, about, serviceList, serviceDetail, galleryPage, contactPage, bookPage, legal, notFound, reviewsBlock, layout } = context;
async function render() {
  if (path().startsWith("/admin")) {
    document.querySelector("#business-schema")?.remove();
    if (!configured) {
      app.innerHTML = adminLogin();
      hideLoadingIntro();
      return;
    }
    const { data: { session } } = await supabase.auth.getSession();
    if (path() === "/admin/reset-password") {
      if (!session) {
        app.innerHTML = `<section class="admin-login"><div class="admin-box"><div class="eyebrow">PASSWORD RESET</div><h1>Reset link<br/><em>expired.</em></h1><p>Request a new password reset email and open the latest link.</p><a class="btn" href="/admin">Return to admin sign in</a></div></section>`;
      } else {
        const { data: profile } = await supabase.from("admin_users").select("role").eq("id", session.user.id).maybeSingle();
        app.innerHTML = profile ? adminPasswordResetPage() : `<section class="admin-login"><div class="admin-box"><h1>Access not<br/><em>authorized.</em></h1><p>This account does not have an administrator profile.</p></div></section>`;
      }
      await bindForms();
      hideLoadingIntro();
      return;
    }
    if (!session) {
      app.innerHTML = adminLogin();
      await bindForms();
      hideLoadingIntro();
      return;
    }
    await adminDashboard(session);
    await bindForms();
    hideLoadingIntro();
    return;
  }
  await loadContent();
  updateBusinessSchema();
  const p = path();
  let content = p === "/" ? home() : p === "/about" ? about() : p === "/why-choose-us" ? about() : p === "/services" ? serviceList() : p.startsWith("/services/") ? serviceDetail(decodeURIComponent(p.split("/")[2])) : p === "/gallery" ? galleryPage() : p === "/contact" ? contactPage() : p === "/book" ? bookPage() : p === "/privacy" ? legal("privacy") : p === "/terms" ? legal("terms") : notFound();
  if (p === "/") content = content.replace('<section class="cta-band">', `${reviewsBlock()}<section class="cta-band">`);
  layout(content);
  await bindForms();
  window.scrollTo({ top: 0, behavior: "instant" });
  document.title = `${p === "/services" || p.startsWith("/services/") ? "Services" : p === "/about" || p === "/why-choose-us" ? "Our story" : p === "/gallery" ? "Gallery" : p === "/contact" ? "Contact" : p === "/book" ? "Book an appointment" : p === "/privacy" ? "Privacy policy" : p === "/terms" ? "Terms & conditions" : "Care in every detail"} | ${BUSINESS_NAME}`;
}
async function renderSafely() {
  try {
    await render();
  } catch (error) {
    console.error("Website page failed to render:", error);
    app.innerHTML = `<section class="load-error" role="alert"><div class="eyebrow">${BUSINESS_NAME}</div><h1>This page could not load.</h1><p>Please try again. Your saved website content and contact links are still available.</p><button class="btn" id="retry-page" type="button">Try again</button></section>`;
    app.querySelector("#retry-page")?.addEventListener("click", renderSafely);
    hideLoadingIntro();
  }
}
  return { render, renderSafely };
}
