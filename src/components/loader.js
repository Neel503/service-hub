// Initial car loader. Keep its HTML and timing together when editing the animation.
export function createLoadingIntro(BUSINESS_NAME) {
const introStartedAt = performance.now();
const introLoader = document.createElement("div");
introLoader.className = "loading-intro";
introLoader.setAttribute("role", "status");
introLoader.setAttribute("aria-label", `Loading ${BUSINESS_NAME}`);
introLoader.innerHTML = `<div class="intro-orbit"><span class="speed-line line-one"></span><span class="speed-line line-two"></span><svg class="intro-car" viewBox="0 0 220 92" fill="none" aria-hidden="true"><path d="M22 57h18l17-26c4-7 11-11 20-11h58c8 0 15 3 21 9l24 28h16c8 0 14 6 14 14v8h-12a21 21 0 0 0-42 0H82a21 21 0 0 0-42 0H22V57Z"/><path d="m61 55 13-21c1-2 3-3 6-3h25v24H61Zm51 0V31h22c4 0 7 1 10 4l18 20h-50Z"/><g class="intro-wheel intro-wheel-rear"><circle cx="61" cy="79" r="13"/><path class="intro-wheel-spoke" d="M61 73v12"/></g><g class="intro-wheel intro-wheel-front"><circle cx="177" cy="79" r="13"/><path class="intro-wheel-spoke" d="M177 73v12"/></g><path d="M22 66h11m160 0h9"/></svg></div><div class="intro-brand"><span>SAWARIYA CAR SERVICE HUB</span><small>SAGWARA BRANCH</small></div><div class="intro-progress"><i></i></div>`;
document.body.append(introLoader);
function hideLoadingIntro() {
  if (!introLoader?.isConnected || introLoader.dataset.closing) return;
  introLoader.dataset.closing = "true";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const delay = reduced ? 0 : Math.max(0, 800 - (performance.now() - introStartedAt));
  window.setTimeout(() => {
    introLoader.classList.add("is-leaving");
    window.setTimeout(() => introLoader?.remove(), reduced ? 30 : 460);
  }, delay);
}
window.setTimeout(hideLoadingIntro, 7e3);
  return hideLoadingIntro;
}
