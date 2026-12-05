// Admin authentication, forms, and content management.
import { createAppointmentWhatsAppUrl, createEnquiryWhatsAppUrl } from "../whatsapp.js";

export function createAdminPanel(context) {
  const { app, BASE_URL, BUSINESS_NAME, CONTACT_PERSON, configured, supabase, settings, esc, waHref, customerWaHref, brandMark, routeUrl, render, renderSafely, loadContent } = context;
function adminLogin() {
  return `<section class="admin-login"><a href="/" class="brand" aria-label="${BUSINESS_NAME} home">${brandMark()}<span><b>SAWARIYA</b><small>CAR SERVICE HUB</small></span></a><div class="admin-box"><div class="eyebrow">TEAM ACCESS \xB7 ${BUSINESS_NAME}</div><h1>Welcome<br/><em>back.</em></h1><p>Sign in to manage your website and customer requests.</p>${configured ? `<form id="login-form"><label>Email address<input type="email" name="email" required autocomplete="username" placeholder="you@business.com"/></label><label>Password<input type="password" name="password" required autocomplete="current-password" placeholder="Your password"/></label><button type="button" class="forgot-password" id="forgot-password">Forgot password?</button><button type="submit" class="btn">Sign in <span>\u2197</span></button><div class="form-result" role="status"></div></form>` : `<div class="setup-notice"><b>Database setup required</b><p>Add your Supabase project URL and publishable key to <code>.env</code>, then restart the app. See README.md for setup instructions.</p></div>`}</div><a class="back-link" href="/">\u2190 Back to website</a></section>`;
}
function adminPasswordResetPage() {
  return `<section class="admin-login"><div class="admin-box"><div class="eyebrow">SECURE ACCOUNT</div><h1>Set a new<br/><em>password.</em></h1><p>Choose a password with at least eight characters.</p><form id="password-reset-form"><label>New password<input type="password" name="password" required minlength="8" autocomplete="new-password"/></label><label>Confirm password<input type="password" name="confirm_password" required minlength="8" autocomplete="new-password"/></label><button type="submit" class="btn">Update password</button><div class="form-result" role="status"></div></form><a class="back-link" href="/admin">\u2190 Back to admin sign in</a></div></section>`;
}
async function adminDashboard(session) {
  let profileResult;
  try {
    profileResult = await supabase.from("admin_users").select("role").eq("id", session.user.id).maybeSingle();
  } catch (error) {
    console.error("Admin profile check failed:", error);
    app.innerHTML = `<section class="admin-login"><div class="admin-box"><div class="eyebrow">ADMIN ACCESS</div><h1>Could not verify<br/><em>access.</em></h1><p>The admin service is temporarily unavailable. Check your connection and try again.</p><button class="btn" id="retry-admin" type="button">Try again</button></div></section>`;
    document.querySelector("#retry-admin").onclick = renderSafely;
    return;
  }
  const { data: profile, error: profileError } = profileResult;
  if (profileError) {
    app.innerHTML = `<section class="admin-login"><div class="admin-box"><div class="eyebrow">ADMIN ACCESS</div><h1>Could not verify<br/><em>access.</em></h1><p>The admin service is temporarily unavailable. Check your connection and try again.</p><button class="btn" id="retry-admin" type="button">Try again</button></div></section>`;
    document.querySelector("#retry-admin").onclick = renderSafely;
    return;
  }
  if (!profile) {
    app.innerHTML = `<section class="admin-login"><div class="admin-box"><div class="eyebrow">ADMIN ACCESS</div><h1>Access not<br/><em>authorized.</em></h1><p>This signed-in account does not have an administrator profile. Ask the site owner to grant access.</p><button class="btn" id="signout">Sign out</button></div></section>`;
    document.querySelector("#signout").onclick = () => supabase.auth.signOut().then(renderSafely).catch((error) => {
      console.error("Sign-out failed:", error);
      app.querySelector(".admin-box p").textContent = "Sign-out is temporarily unavailable. Check your connection and try again.";
    });
    return;
  }
  const tables = ["services", "gallery", "faqs", "business_settings", "reviews"];
  const settled = await Promise.allSettled(tables.map((t) => supabase.from(t).select("*").order("created_at", { ascending: false }).limit(500)));
  const results = settled.map((result) => result.status === "fulfilled" ? result.value : { data: null, error: result.reason });
  const data = Object.fromEntries(tables.map((t, i) => [t, results[i].data || []]));
  data.business_settings.forEach((item) => {
    settings[item.key] = item.value;
  });
  const loadErrors = results.map((r, i) => r.error ? `${tables[i]}: ${r.error.message}` : "").filter(Boolean);
  const tabParam = new URLSearchParams(location.search).get("tab") || "overview";
  const tabs = ["overview", "services", "gallery", "reviews", "faqs", "settings", "profile"];
  const tab = tabs.includes(tabParam) ? tabParam : "overview";
  const labels = { overview: "Dashboard Overview", services: "Manage Services", gallery: "Manage Gallery", reviews: "Manage Reviews", faqs: "FAQs", settings: "Website Settings", profile: "Admin Profile" };
  const nav = tabs.map((id) => `<a class="side-link ${tab === id ? "active" : ""}" href="?tab=${id}">${labels[id]}</a>`).join("");
  const counts = `<div class="dash-stats"><div><small>TOTAL SERVICES</small><b>${data.services.length}</b><span>Website services</span></div><div><small>ENQUIRY ROUTE</small><b>WhatsApp</b><span>Customer presses Send</span></div><div><small>GALLERY IMAGES</small><b>${data.gallery.length}</b><span>Published and draft</span></div><div><small>TOTAL REVIEWS</small><b>${data.reviews.length}</b><span>Customer testimonials</span></div></div>`;
  const filters = (table) => `<div class="admin-filters"><label>Search<input type="search" class="admin-search" placeholder="Search ${table}\u2026"/></label><label>Status<select class="admin-status-filter"><option value="">All statuses</option>${["Published", "Draft"].map((s) => `<option value="${esc(s)}">${esc(s)}</option>`).join("")}</select></label></div>`;
  let body = "";
  if (tab === "overview") body = `<div class="dash-heading"><div><div class="eyebrow">YOUR BUSINESS AT A GLANCE</div><h1>Welcome back.</h1></div><span class="live-pill">\u25CF Connected \xB7 ${esc(profile.role)}</span></div>${counts}<div class="dash-columns"><section class="dash-panel"><h2>Direct WhatsApp enquiries</h2><p>Enquiries open directly in WhatsApp. Customers review their details and press Send there; the website does not store enquiry submissions.</p><a class="btn" href="${waHref()}" target="_blank" rel="noreferrer">Open WhatsApp \u2197</a></section><section class="dash-panel"><h2>Appointment requests via WhatsApp</h2><p>Appointment details are prepared in a WhatsApp chat. Customers review them and press Send there; the website does not store appointment submissions.</p><a class="btn" href="${waHref()}" target="_blank" rel="noreferrer">Open WhatsApp \u2197</a></section></div>`;
  else if (tab === "services") body = `<div class="dash-heading"><div><div class="eyebrow">YOUR OFFERING</div><h1>Services</h1></div><button class="btn" data-action="add-service">+ Add service</button></div><section class="dash-panel">${adminTable(data.services, "services", 500, true)}</section>`;
  else if (tab === "gallery") body = `<div class="dash-heading"><div><div class="eyebrow">SHOW YOUR WORK</div><h1>Gallery</h1></div><button class="btn" data-action="add-gallery">+ Upload photos</button></div><section class="dash-panel">${adminTable(data.gallery, "gallery", 500, true)}</section>`;
  else if (tab === "reviews") body = `<div class="dash-heading"><div><div class="eyebrow">CUSTOMER STORIES</div><h1>Reviews</h1><p>Only publish real customer feedback you have permission to share.</p></div><button class="btn" data-action="add-review">+ Add review</button></div><section class="dash-panel">${adminTable(data.reviews, "reviews", 500, true)}</section>`;
  else if (tab === "faqs") body = `<div class="dash-heading"><div><div class="eyebrow">HELPFUL ANSWERS</div><h1>FAQs</h1></div><button class="btn" data-action="add-faq">+ Add FAQ</button></div><section class="dash-panel">${adminTable(data.faqs, "faqs", 500, true)}</section>`;
  else if (tab === "settings") body = `<div class="dash-heading"><div><div class="eyebrow">YOUR PUBLIC PROFILE</div><h1>Website settings</h1></div></div><section class="dash-panel"><form id="settings-form" class="form-grid">${[["business_name", "Business name"], ["contact_number", "Phone number"], ["whatsapp_number", "WhatsApp number"], ["email", "Business email"], ["address", "Business address"], ["maps_url", "Google Maps URL (optional)"], ["opening_hours", "Opening hours"], ["instagram_url", "Instagram profile URL"], ["facebook_url", "Facebook URL (optional)"], ["logo_url", "Logo image URL (optional)"]].map(([key, label]) => `<label>${label}<input name="${key}" value="${esc(data.business_settings.find((x) => x.key === key)?.value ?? settings[key] ?? "")}" ${key.endsWith("_url") ? 'type="url"' : ""}/></label>`).join("")}<label>Upload a logo (optional)<input type="file" name="logo_upload" accept="image/png,image/jpeg,image/webp,image/avif"/></label><button class="btn">Save settings</button><div class="form-result" role="status"></div></form></section>`;
  else if (tab === "profile") body = `<div class="dash-heading"><div><div class="eyebrow">SECURE ACCOUNT</div><h1>Admin profile</h1></div></div><section class="dash-panel profile-panel"><p><b>Email</b><span>${esc(session.user.email || "")}</span></p><p><b>Access role</b><span>${esc(profile.role)}</span></p><form id="profile-password-form" class="profile-password-form"><h2>Change password</h2><label>New password<input type="password" name="password" minlength="8" required autocomplete="new-password"/></label><label>Confirm new password<input type="password" name="confirm_password" minlength="8" required autocomplete="new-password"/></label><button type="submit" class="btn">Update password</button><div class="form-result" role="status"></div></form></section>`;
  app.innerHTML = `<div class="admin-shell"><aside class="admin-sidebar"><a href="/" class="brand" aria-label="${BUSINESS_NAME} home">${brandMark()}<span><b>SAWARIYA</b><small>ADMIN STUDIO</small></span></a><div class="sidebar-label">WORKSPACE</div>${nav}<div class="sidebar-bottom"><a href="/" class="side-link">\u2197 View website</a><button id="signout" class="side-link">Sign out</button></div></aside><main class="admin-main"><div class="admin-topbar"><span>${BUSINESS_NAME}</span><div class="admin-user-tools"><span>${esc(session.user.email || "")}</span></div></div>${loadErrors.length ? `<div class="admin-warning" role="status">Some dashboard data did not load. Check the latest Supabase migration and permissions.<details><summary>Details</summary><p>${esc(loadErrors.join(" \xB7 "))}</p></details></div>` : ""}${body}<div class="form-result" id="admin-result" role="status"></div></main></div>`;
  document.querySelectorAll('.side-link[href^="?"]').forEach((a) => a.onclick = (e) => {
    e.preventDefault();
    history.pushState({}, "", routeUrl(`/admin?tab=${a.getAttribute("href").slice(5)}`));
    render();
  });
  document.querySelector("#signout").onclick = async () => {
    const button = document.querySelector("#signout");
    button.disabled = true;
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      history.pushState({}, "", routeUrl("/admin"));
      await renderSafely();
    } catch (error) {
      console.error("Sign-out failed:", error);
      button.disabled = false;
      const out = document.querySelector("#admin-result");
      if (out) out.textContent = "Sign-out is temporarily unavailable. Check your connection and try again.";
    }
  };
  document.querySelectorAll("[data-action]").forEach((b) => b.onclick = () => adminDialog(b.dataset.action));
  const search = document.querySelector(".admin-search"), statusFilter = document.querySelector(".admin-status-filter");
  const filterRows = () => {
    const q = (search?.value || "").trim().toLowerCase(), status = statusFilter?.value || "";
    document.querySelectorAll(".admin-data-table tbody tr").forEach((row) => {
      const rowStatus = row.dataset.status || "";
      row.hidden = q && !row.textContent.toLowerCase().includes(q) || status && rowStatus !== status;
    });
  };
  search?.addEventListener("input", filterRows);
  statusFilter?.addEventListener("change", filterRows);
}
function adminTable(rows, table, limit, full = false) {
  if (!rows?.length) return `<div class="empty-state"><span>\u2733</span><b>Nothing here just yet</b><p>${table === "reviews" ? "Approved reviews will appear on the public homepage." : `New ${esc(table)} will show up here.`}</p></div>`;
  const fields = table === "appointments" ? ["name", "phone", "service", "preferred_date", "preferred_time", "status", "created_at"] : table === "enquiries" ? ["name", "phone", "service", "message", "status", "created_at"] : table === "services" ? ["title", "price_label", "sort_order", "is_published"] : table === "gallery" ? ["title", "category", "sort_order", "is_published"] : table === "reviews" ? ["customer_name", "service", "rating", "content", "is_published", "created_at"] : ["question", "answer", "is_published"];
  const statuses = table === "appointments" ? ["pending", "confirmed", "completed", "cancelled"] : table === "enquiries" ? ["pending", "completed", "new", "read", "replied", "closed"] : [];
  return `<div class="table-wrap"><table class="admin-data-table"><thead><tr>${fields.map((x) => `<th>${esc(x.replaceAll("_", " "))}</th>`).join("")}${full ? "<th>Actions</th>" : ""}</tr></thead><tbody>${rows.slice(0, limit).map((row) => `<tr data-status="${esc(row.status || (row.is_published ? "Published" : "Draft"))}">${fields.map((f) => `<td>${f === "phone" ? `<a href="tel:${esc((row.phone || "").replace(/[^+\d]/g, ""))}">${esc(row.phone || "\u2014")}</a>${row.phone ? `<span class="table-contact-links"><a href="${esc(customerWaHref(row.phone))}" target="_blank" rel="noreferrer">WhatsApp</a></span>` : ""}` : f === "created_at" ? esc(row.created_at ? new Date(row.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "\u2014") : f === "image_url" ? `<a href="${esc(row[f])}" target="_blank" rel="noreferrer">View image \u2197</a>` : f === "message" || f === "content" ? esc(String(row[f] || "\u2014").slice(0, 110)) : f === "is_published" && full ? `<select data-publish="${esc(table)}:${esc(row.id)}"><option value="true" ${row.is_published ? "selected" : ""}>Published</option><option value="false" ${!row.is_published ? "selected" : ""}>Draft</option></select>` : f === "status" && full ? `<select data-status="${esc(row.id)}" data-status-table="${esc(table)}">${statuses.map((s) => `<option ${row.status === s ? "selected" : ""}>${esc(s)}</option>`).join("")}</select>` : esc(row[f] ?? "\u2014")}</td>`).join("")}${full ? `<td class="actions">${["services", "gallery", "reviews", "faqs"].includes(table) ? `<button data-edit="${table}:${esc(row.id)}">Edit</button>` : ""}<button data-delete="${table}:${esc(row.id)}">Delete</button></td>` : ""}</tr>`).join("")}</tbody></table></div>`;
}
function adminFilters(table) {
  return `<div class="admin-filters"><label>Search<input type="search" class="admin-search" placeholder="Search ${esc(table)}\u2026"/></label><label>Status<select class="admin-status-filter"><option value="">All statuses</option>${(table === "appointments" ? ["pending", "confirmed", "completed", "cancelled"] : ["pending", "completed", "new", "read", "replied", "closed"]).map((s) => `<option value="${s}">${s}</option>`).join("")}</select></label></div>`;
}
async function uploadAdminImage(file, folder) {
  if (file.size > 10 * 1024 * 1024 || !["image/jpeg", "image/png", "image/webp", "image/avif"].includes(file.type)) throw new Error("Choose a JPG, PNG, WebP or AVIF image under 10 MB.");
  const key = `${folder}/${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
  const { error } = await supabase.storage.from("site-media").upload(key, file, { contentType: file.type, upsert: false });
  if (error) throw error;
  return supabase.storage.from("site-media").getPublicUrl(key).data.publicUrl;
}
async function saveSettings(e) {
  e.preventDefault();
  const form2 = e.currentTarget, result = form2.querySelector(".form-result"), button = form2.querySelector('button[type="submit"]') || form2.querySelector(".btn");
  button.disabled = true;
  result.textContent = "Saving settings\u2026";
  try {
    const values = Object.fromEntries(new FormData(form2));
    values.business_name = BUSINESS_NAME;
    const file = form2.elements.logo_upload.files[0];
    delete values.logo_upload;
    if (file) values.logo_url = await uploadAdminImage(file, "brand");
    const rows = Object.entries(values).map(([key, value]) => ({ key, value }));
    const { error } = await supabase.from("business_settings").upsert(rows, { onConflict: "key" });
    if (error) throw error;
    Object.assign(settings, values);
    await loadContent();
    result.textContent = "Settings saved. Your public website is updated.";
    setTimeout(render, 800);
  } catch (error) {
    result.textContent = error.message || "Settings could not be saved. Please try again.";
  } finally {
    button.disabled = false;
  }
}
async function adminDialog(type) {
  const config = {
    "add-service": { title: "Add service", table: "services", fields: ["title", "subtitle", "description", "price_label", "sort_order", "image", "features"], published: true },
    "add-gallery": { title: "Upload gallery photos", table: "gallery", fields: ["title", "category", "sort_order", "alt_text", "image_url"], published: true, multiple: true },
    "add-review": { title: "Add customer review", table: "reviews", fields: ["customer_name", "customer_label", "service", "content", "rating", "sort_order"], published: false },
    "add-faq": { title: "Add FAQ", table: "faqs", fields: ["question", "answer"], published: true }
  }[type];
  if (!config) return;
  const labels = { customer_name: "Customer name", customer_label: "Customer label (optional)", price_label: "Price or price note (optional)", sort_order: "Display order", image: "Service photo URL (or upload below)", image_url: "Gallery photo URL (or upload files below)", alt_text: "Image description (optional)", content: "Customer review", rating: "Rating from 1 to 5 (optional)", features: "Features, separated by commas" };
  const fileLabel = config.multiple ? "Upload photos (multiple allowed)" : "Upload a photo (optional)";
  const fields = config.fields.map((f) => `<label>${labels[f] || f.replaceAll("_", " ")}${["description", "answer", "content"].includes(f) ? `<textarea name="${f}" rows="4" ${["description", "answer", "content", "title", "question", "customer_name"].includes(f) ? "required" : ""}></textarea>` : `<input name="${f}" ${["rating", "sort_order"].includes(f) ? 'type="number"' : ""} ${f === "rating" ? 'min="1" max="5"' : ""} ${f === "sort_order" ? 'step="1" value="0"' : ""} ${["title", "question", "customer_name"].includes(f) ? "required" : ""} ${f === "image" || f === "image_url" ? 'placeholder="https://\u2026"' : ""}/>`}</label>`).join("");
  const dlg = document.createElement("dialog");
  dlg.className = "admin-dialog";
  dlg.innerHTML = `<form class="admin-edit-form"><button type="button" class="dialog-close" aria-label="Close">\xD7</button><div class="eyebrow">WEBSITE CONTENT</div><h2>${config.title}</h2>${fields}<label>${fileLabel}<input type="file" name="upload" ${config.multiple ? "multiple" : ""} accept="image/jpeg,image/png,image/webp,image/avif"/></label>${config.published ? `<label class="check-label"><input name="is_published" type="checkbox" checked/> Visible on the public website</label>` : `<label class="check-label"><input name="is_published" type="checkbox"/> Approved and visible publicly</label>`}<div class="dialog-actions"><button type="button" class="btn btn-outline dialog-cancel">Cancel</button><button class="btn" type="submit">Save</button></div><div class="form-result" role="status"></div></form>`;
  document.body.append(dlg);
  dlg.showModal();
  dlg.querySelectorAll(".dialog-close,.dialog-cancel").forEach((b) => b.onclick = () => dlg.close());
  dlg.querySelector("form").onsubmit = async (e) => {
    e.preventDefault();
    const form2 = e.currentTarget, result = form2.querySelector(".form-result"), button = form2.querySelector('[type="submit"]'), fd = new FormData(form2), data = Object.fromEntries(fd), files = Array.from(form2.elements.upload.files);
    delete data.upload;
    button.disabled = true;
    result.textContent = "Saving\u2026";
    try {
      if (config.multiple && files.length) {
        const baseOrder = Number(data.sort_order || 0);
        for (let i = 0; i < files.length; i++) {
          const file = files[i], image_url = await uploadAdminImage(file, "gallery"), title = files.length === 1 && data.title ? data.title : file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
          const row = { title, category: data.category || "General", sort_order: baseOrder + i, image_url, alt_text: data.alt_text || title, is_published: fd.has("is_published") };
          const { error } = await supabase.from("gallery").insert(row);
          if (error) throw error;
        }
      } else {
        if (type === "add-service" && !files.length && !data.image) throw new Error("Add a service image URL or upload a photograph.");
        if (files.length) {
          const image = await uploadAdminImage(files[0], config.table);
          if (type === "add-service") data.image = image;
          else data.image_url = image;
        }
        data.is_published = fd.has("is_published");
        if (config.table === "services") data.features = (data.features || "").split(",").map((s) => s.trim()).filter(Boolean);
        if (data.sort_order !== "") data.sort_order = Number(data.sort_order);
        if (data.rating === "") data.rating = null;
        else if (data.rating) data.rating = Number(data.rating);
        if (type === "add-gallery") {
          data.category = data.category || "General";
          data.alt_text = data.alt_text || data.title;
        }
        const { error } = await supabase.from(config.table).insert(data);
        if (error) throw error;
      }
      dlg.close();
      await render();
    } catch (error) {
      result.textContent = error.message || "The item could not be saved.";
      button.disabled = false;
    }
  };
  dlg.onclose = () => dlg.remove();
}
function bindWhatsAppForm(form2, urlBuilder, kind) {
  if (!form2) return;
  form2.onsubmit = (e) => {
    e.preventDefault();
    if (form2.dataset.submitting === "true") return;
    form2.querySelectorAll("[required]").forEach((field) => {
      if (typeof field.value === "string") field.value = field.value.trim();
    });
    if (!form2.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form2)), out = form2.querySelector(".form-result"), button = form2.querySelector('button[type="submit"]');
    let url;
    try {
      url = urlBuilder(data);
    } catch (error) {
      out.textContent = error.message || "Check the appointment date and time, then try again.";
      return;
    }
    form2.dataset.submitting = "true";
    if (button) button.disabled = true;
    try {
      window.open(url, "_blank", "noopener,noreferrer");
    } catch {
    }
    out.replaceChildren(document.createTextNode(`Your ${kind} details are ready in WhatsApp. Review the message and press Send there. If WhatsApp did not open, use this link: `));
    const fallback = document.createElement("a");
    fallback.href = url;
    fallback.target = "_blank";
    fallback.rel = "noopener noreferrer";
    fallback.textContent = "Open WhatsApp";
    out.append(fallback);
    window.setTimeout(() => {
      form2.dataset.submitting = "false";
      if (button?.isConnected) button.disabled = false;
    }, 1500);
  };
}
async function bindForms() {
  bindWhatsAppForm(document.querySelector("#enquiry-form"), createEnquiryWhatsAppUrl, "enquiry");
  bindWhatsAppForm(document.querySelector("#appointment-form"), createAppointmentWhatsAppUrl, "appointment");
  const login = document.querySelector("#login-form");
  if (login) login.onsubmit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(login)), out = login.querySelector(".form-result"), button = login.querySelector('button[type="submit"]');
    button.disabled = true;
    out.textContent = "Signing in\u2026";
    try {
      const { error } = await supabase.auth.signInWithPassword({ email: data.email, password: data.password });
      if (error) out.textContent = "Unable to sign in. Check your email and password.";
      else {
        history.pushState({}, "", routeUrl("/admin"));
        await render();
      }
    } catch (error) {
      console.error("Admin sign-in request failed:", error);
      out.textContent = "Sign-in is temporarily unavailable. Check your connection and try again.";
    } finally {
      button.disabled = false;
    }
  };
  const forgot = document.querySelector("#forgot-password");
  if (forgot) forgot.onclick = async () => {
    const email = document.querySelector('#login-form [name="email"]'), out = document.querySelector("#login-form .form-result");
    if (!email.reportValidity()) return;
    forgot.disabled = true;
    out.textContent = "Sending reset instructions\u2026";
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email.value.trim(), { redirectTo: `${location.origin}${routeUrl("/admin/reset-password")}` });
      out.textContent = error ? "Could not send a reset email. Check the address and Supabase redirect URL settings." : "If that address belongs to an admin account, password reset instructions have been sent.";
    } catch (error) {
      console.error("Password reset request failed:", error);
      out.textContent = "Password reset is temporarily unavailable. Check your connection and try again.";
    } finally {
      forgot.disabled = false;
    }
  };
  for (const id of ["password-reset-form", "profile-password-form"]) {
    const form2 = document.querySelector(`#${id}`);
    if (!form2) continue;
    form2.onsubmit = async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form2)), out = form2.querySelector(".form-result"), button = form2.querySelector('button[type="submit"]');
      if (data.password !== data.confirm_password) {
        out.textContent = "The passwords do not match.";
        return;
      }
      button.disabled = true;
      out.textContent = "Updating password\u2026";
      try {
        const { error } = await supabase.auth.updateUser({ password: data.password });
        if (error) out.textContent = "Password could not be updated. Check the link and try again.";
        else {
          out.textContent = "Password updated successfully.";
          form2.reset();
          if (id === "password-reset-form") setTimeout(() => {
            history.pushState({}, "", routeUrl("/admin"));
            renderSafely();
          }, 900);
        }
      } catch (error) {
        console.error("Password update failed:", error);
        out.textContent = "Password update is temporarily unavailable. Check your connection and try again.";
      } finally {
        button.disabled = false;
      }
    };
  }
  document.querySelectorAll("[data-delete]").forEach((button) => button.onclick = async () => {
    const [table, id] = button.dataset.delete.split(":");
    if (!confirm("Delete this item? This cannot be undone.")) return;
    button.disabled = true;
    try {
      const { error } = await supabase.from(table).delete().eq("id", id);
      if (error) throw error;
      await renderSafely();
    } catch (error) {
      console.error("Admin delete failed:", error);
      button.disabled = false;
      const out = document.querySelector("#admin-result");
      if (out) out.textContent = "The item could not be deleted. Check your connection and permissions.";
    }
  });
  document.querySelectorAll("[data-edit]").forEach((button) => button.onclick = async () => {
    const [table, id] = button.dataset.edit.split(":");
    button.disabled = true;
    try {
      const { data, error } = await supabase.from(table).select("*").eq("id", id).single();
      if (error) throw error;
      editDialog(table, data);
    } catch (error) {
      console.error("Admin item load failed:", error);
      const out = document.querySelector("#admin-result");
      if (out) out.textContent = "The item could not be loaded. Check your connection and permissions.";
    } finally {
      button.disabled = false;
    }
  });
  document.querySelectorAll("[data-status]").forEach((select) => select.onchange = async () => {
    const previous = select.dataset.previousStatus || "";
    const table = select.dataset.statusTable;
    select.disabled = true;
    try {
      const { error } = await supabase.from(table).update({ status: select.value }).eq("id", select.dataset.status);
      if (error) throw error;
      await renderSafely();
    } catch (error) {
      console.error("Admin status update failed:", error);
      select.value = previous;
      const out = document.querySelector("#admin-result");
      if (out) out.textContent = "The status could not be updated. Check your connection and permissions.";
    } finally {
      select.disabled = false;
    }
  });
  document.querySelectorAll("[data-publish]").forEach((select) => select.onchange = async () => {
    const previous = select.dataset.previousPublished || "false";
    const [table, id] = select.dataset.publish.split(":");
    select.disabled = true;
    try {
      const { error } = await supabase.from(table).update({ is_published: select.value === "true" }).eq("id", id);
      if (error) throw error;
      await renderSafely();
    } catch (error) {
      console.error("Admin publish update failed:", error);
      select.value = previous;
      const out = document.querySelector("#admin-result");
      if (out) out.textContent = "The visibility setting could not be updated. Check your connection and permissions.";
    } finally {
      select.disabled = false;
    }
  });
  const settingsForm = document.querySelector("#settings-form");
  if (settingsForm) settingsForm.onsubmit = saveSettings;
}
async function editDialog(table, row) {
  const allowed = ["services", "gallery", "reviews", "faqs"];
  if (!allowed.includes(table) || !row) return;
  const fields = table === "services" ? ["title", "subtitle", "description", "price_label", "sort_order", "image", "features"] : table === "gallery" ? ["title", "category", "sort_order", "image_url", "alt_text"] : table === "reviews" ? ["customer_name", "customer_label", "service", "content", "rating", "sort_order"] : ["question", "answer"];
  const labels = { customer_name: "Customer name", customer_label: "Customer label (optional)", price_label: "Price or price note (optional)", sort_order: "Display order", image: "Service photo URL", image_url: "Gallery photo URL", alt_text: "Image description", content: "Customer review", rating: "Rating from 1 to 5 (optional)", features: "Features, separated by commas" };
  const fieldsHtml = fields.map((f) => `<label>${labels[f] || f.replaceAll("_", " ")}${["description", "answer", "content"].includes(f) ? `<textarea name="${f}" rows="4">${esc(row[f] || "")}</textarea>` : `<input name="${f}" value="${esc(Array.isArray(row[f]) ? row[f].join(", ") : row[f] ?? "")}" ${f === "sort_order" || f === "rating" ? 'type="number"' : ""} ${f === "sort_order" ? 'step="1"' : ""} ${f === "rating" ? 'min="1" max="5"' : ""}/>`}</label>`).join("");
  const dlg = document.createElement("dialog");
  dlg.className = "admin-dialog";
  dlg.innerHTML = `<form class="admin-edit-form"><button type="button" class="dialog-close" aria-label="Close">\xD7</button><div class="eyebrow">EDIT CONTENT</div><h2>Update ${table === "faqs" ? "FAQ" : table.slice(0, -1)}</h2>${fieldsHtml}<label>Replace image (optional)<input type="file" name="upload" accept="image/jpeg,image/png,image/webp,image/avif"/></label><label class="check-label"><input name="is_published" type="checkbox" ${row.is_published ? "checked" : ""}/> ${table === "reviews" ? "Approved and visible publicly" : "Visible on public website"}</label><div class="dialog-actions"><button type="button" class="btn btn-outline cancel">Cancel</button><button class="btn" type="submit">Save changes</button></div><div class="form-result" role="status"></div></form>`;
  document.body.append(dlg);
  dlg.showModal();
  dlg.querySelectorAll(".dialog-close,.cancel").forEach((b) => b.onclick = () => dlg.close());
  dlg.querySelector("form").onsubmit = async (e) => {
    e.preventDefault();
    const form2 = e.currentTarget, fd = new FormData(form2), data = Object.fromEntries(fd), file = form2.elements.upload.files[0], out = form2.querySelector(".form-result"), button = form2.querySelector('[type="submit"]');
    delete data.upload;
    data.is_published = fd.has("is_published");
    if (data.sort_order !== "") data.sort_order = Number(data.sort_order);
    if (data.rating === "") data.rating = null;
    else if (data.rating) data.rating = Number(data.rating);
    if (table === "services") data.features = (data.features || "").split(",").map((s) => s.trim()).filter(Boolean);
    button.disabled = true;
    out.textContent = "Saving\u2026";
    try {
      if (file) {
        if (table === "services") data.image = await uploadAdminImage(file, table);
        else if (table === "gallery") data.image_url = await uploadAdminImage(file, table);
      }
      const { error } = await supabase.from(table).update(data).eq("id", row.id);
      if (error) throw error;
      dlg.close();
      await render();
    } catch (error) {
      out.textContent = error.message || "Changes could not be saved.";
      button.disabled = false;
    }
  };
  dlg.onclose = () => dlg.remove();
}
  return { adminLogin, adminPasswordResetPage, adminDashboard, bindForms };
}
