// Section module. Markup and behavior are kept together for easy editing.
export function createAboutSection(context) {
  const { pageHero, btn } = context;
function about() {
  return `${pageHero("A WARM WELCOME TO SAWARIYA", "Care that starts\nwith listening.", "Here in Sagwara, we think great car care begins with treating people as well as we treat their cars.", "photo-1492144534655-ae79c964c9d7")}<section class="section about-split"><div><div class="eyebrow">OUR APPROACH</div><h2>Good work.<br/>Good people.<br/><em>No fuss.</em></h2></div><div><p class="lead">A car is part of everyday life. It gets you to work, carries your family and takes you places worth remembering.</p><p>That is why we keep things personal. We ask, we listen and we explain the work clearly. Whether your car needs a fresh wash or a little extra attention, our goal is to leave you feeling looked after.</p><p>We are proud to serve Sagwara and the surrounding community with thoughtful, reliable automotive care.</p>${btn("/services", "How we can help", "btn")}</div></section><section class="values"><div><span>01</span><h3>Care in the details</h3><p>We take a considered approach to every visit, from the first hello to the finishing touches.</p></div><div><span>02</span><h3>Clear conversations</h3><p>Helpful guidance and straightforward communication help you choose what suits your car.</p></div><div><span>03</span><h3>People come first</h3><p>A welcoming, respectful experience matters as much as the work we do.</p></div></section>`;
}
  return { about };
}
