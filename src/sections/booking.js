// Section module. Markup and behavior are kept together for easy editing.
export function createBookingSection(context) {
  const { pageHero, form } = context;
function bookPage() {
  return `${pageHero("LET\u2019S FIND A TIME THAT WORKS", "Your next visit,\nmade simple.", "Tell us what your car needs and when you would like to come in. Review your request in WhatsApp and press Send.", "photo-1607860108855-64acf2078ed9")}<section class="section booking-layout"><div><div class="eyebrow">A NOTE BEFORE WE BEGIN</div><h2>We look forward<br/><em>to welcoming you.</em></h2><p>The form opens a prefilled WhatsApp message for our team. Review your details and press Send; our team will reply to confirm your visit.</p><div class="booking-tip"><span>\u2733</span><div><b>Need help choosing?</b><p>Tell us a little about your car and we will point you in the right direction.</p></div></div></div><div class="form-card">${form("appointment")}</div></section>`;
}
  return { bookPage };
}
