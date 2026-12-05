// Read the public website data once. Defaults remain available if Supabase is offline.
export function createSiteContentLoader({ supabase, siteState }) {
  let contentLoadPromise;

  return async function loadContent() {
    if (!supabase) return;
    if (contentLoadPromise) return contentLoadPromise;

    contentLoadPromise = (async () => {
      let timeoutId;
      try {
        const reads = Promise.all([
          supabase.from("services").select("*").eq("is_published", true).order("sort_order"),
          supabase.from("gallery").select("*").eq("is_published", true).order("sort_order"),
          supabase.from("faqs").select("*").eq("is_published", true).order("sort_order"),
          supabase.from("business_settings").select("key,value"),
          supabase.from("reviews").select("*").eq("is_published", true).order("sort_order").order("created_at", { ascending: false })
        ]);
        const timeout = new Promise((_, reject) => {
          timeoutId = window.setTimeout(() => reject(new Error("Content request took too long. Showing the saved website content instead.")), 6500);
        });
        const [servicesResult, galleryResult, faqsResult, settingsResult, reviewsResult] = await Promise.race([reads, timeout]);

        if (servicesResult.data?.length) {
          const services = servicesResult.data.map((item) => ({
            ...item,
            subtitle: item.subtitle || "",
            icon: item.icon || "✧",
            features: item.features || ["Care from experienced hands", "Clear, helpful guidance", "A finish you can feel good about"]
          }));
          siteState.services.splice(0, siteState.services.length, ...services);
        }
        if (galleryResult.data) siteState.gallery.splice(0, siteState.gallery.length, ...galleryResult.data);
        if (faqsResult.data?.length) siteState.faqs.splice(0, siteState.faqs.length, ...faqsResult.data);
        if (reviewsResult.data) siteState.reviews.splice(0, siteState.reviews.length, ...reviewsResult.data);
        settingsResult.data?.forEach(({ key, value }) => { siteState.settings[key] = value; });
      } catch (error) {
        console.warn("Using saved website content:", error.message);
      } finally {
        window.clearTimeout(timeoutId);
      }
    })();
    return contentLoadPromise;
  };
}
