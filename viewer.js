const sky = document.querySelector("canvas");
const context = sky.getContext("2d");
new ResizeObserver(() => {
  sky.width = sky.clientWidth * 2;
  sky.height = sky.clientHeight * 2;
  for (let n = 0; n < (sky.width * sky.height) / 6000; n++) {
    context.fillStyle = "rgba(235,228,255," + Math.random() * 0.85 + ")";
    context.beginPath();
    context.arc(
      Math.random() * sky.width,
      Math.random() * sky.height,
      Math.random() * 1.8 + 0.4,
      0,
      Math.PI * 2,
    );
    context.fill();
  }
}).observe(sky);

const viewer = document.querySelector("dialog");
const stage = viewer.querySelector(".stage");
viewer.querySelector("button").onclick = () => viewer.close();
viewer.onclose = () => stage.replaceChildren();
for (const link of document.querySelectorAll(
  'a[href^="files/"],a[href*="loom.com/share"]',
)) {
  link.onclick = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    const url = link.href;
    const loom = url.includes("loom.com/share");
    const title =
      link.querySelector("img")?.alt ||
      link.closest("article").querySelector("h3").textContent;
    const media = document.createElement(
      url.endsWith(".jpg") ? "img" : url.endsWith(".mp4") ? "video" : "iframe",
    );
    viewer.querySelector("span").textContent = title;
    viewer.querySelector("a").href = url;
    media.title = title;
    if (media instanceof HTMLImageElement) {
      media.alt = title;
      media.onclick = () => media.classList.toggle("zoom");
    } else if (media instanceof HTMLVideoElement) {
      media.controls = true;
      media.autoplay = true;
      media.playsInline = true;
    } else {
      media.allowFullscreen = true;
      if (loom) media.allow = "autoplay; fullscreen; picture-in-picture";
    }
    media.src = loom ? url.replace("/share/", "/embed/") + "?autoplay=1" : url;
    stage.replaceChildren(media);
    viewer.showModal();
  };
}
