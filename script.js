const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox?.querySelector(".lightbox-img");
const closeBtn = lightbox?.querySelector(".lightbox-close");
let lastTrigger = null;

function closeLightbox() {
  if (!lightbox || !lightboxImg) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImg.removeAttribute("src");
  lightboxImg.alt = "";
  lastTrigger?.focus();
  lastTrigger = null;
}

document.querySelectorAll("[data-lightbox]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const img = trigger.tagName === "IMG" ? trigger : trigger.querySelector("img");
    if (!lightbox || !lightboxImg || !img) return;
    lastTrigger = trigger;
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt || "Image preview";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    closeBtn?.focus();
  });
});

closeBtn?.addEventListener("click", closeLightbox);

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox?.classList.contains("open")) {
    closeLightbox();
  }
});
