const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();

// Portfolio category filters
const filters = document.querySelectorAll(".filter");
const galleryItems = [...document.querySelectorAll(".gallery-item")];
filters.forEach(filter => filter.addEventListener("click", () => {
  filters.forEach(item => item.classList.remove("active"));
  filter.classList.add("active");
  const category = filter.dataset.filter;
  galleryItems.forEach(item => {
    item.classList.toggle("hidden", category !== "all" && item.dataset.category !== category);
  });
}));

// Image lightbox
const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
const imageButtons = [...document.querySelectorAll(".gallery-open")];
let currentImage = 0;
function showImage(index) {
  currentImage = (index + imageButtons.length) % imageButtons.length;
  const image = imageButtons[currentImage].querySelector("img");
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}
imageButtons.forEach((button, index) => button.addEventListener("click", () => {
  showImage(index);
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}));
lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showImage(currentImage - 1));
lightbox.querySelector(".lightbox-next").addEventListener("click", () => showImage(currentImage + 1));
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showImage(currentImage - 1);
  if (event.key === "ArrowRight") showImage(currentImage + 1);
});
