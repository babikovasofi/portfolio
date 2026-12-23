const sky = document.querySelector(".sky");
if (matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  sky.addEventListener("pointermove", (event) => {
    sky.style.setProperty(
      "--x",
      (event.clientX / innerWidth - 0.5) * 130 + "px",
    );
    sky.style.setProperty(
      "--y",
      (event.clientY / innerHeight - 0.5) * 90 + "px",
    );
  });
  window.addEventListener(
    "scroll",
    () => {
      sky.style.setProperty("--drift", Math.min(scrollY * 0.13, 65) + "px");
    },
    { passive: true },
  );
}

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
