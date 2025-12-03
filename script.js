// Lightbox
const photos = document.querySelectorAll(".photo");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

photos.forEach((photo) => {
  photo.addEventListener("click", () => {
    lightboxImg.src = photo.src;
    lightbox.style.display = "flex";
  });
});

// Tutup lightbox jika area gelap diklik
lightbox.addEventListener("click", () => {
  lightbox.style.display = "none";
});
