document.addEventListener("DOMContentLoaded", () => {
  const targets = document.querySelectorAll("[data-animate], #aboutImg, .stack-slide-1");

  // Tandai elemen yang cukup berjalan sekali saat muncul
  const aboutImg = document.getElementById("aboutImg");
  if (aboutImg) {
    aboutImg.dataset.once = "true";
  }

  // Fallback jika browser tidak mendukung IntersectionObserver
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => {
      el.classList.remove("slide-hidden");
      el.classList.add("in-view");
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        const isStack = target.classList.contains("stack-slide-1");
        const isOnce = target.dataset.once === "true";

        if (isIntersecting) {
          target.classList.remove("slide-hidden");
          target.classList.add("in-view");

          if (isOnce) {
            observer.unobserve(target);
          }
        } else if (!isOnce) {
          target.classList.remove("in-view");
          if (isStack) {
            target.classList.add("slide-hidden");
          }
        }
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach((el) => observer.observe(el));
});

// Hilangkan preloader setelah semua aset selesai dimuat
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  if (!preloader) return;

  setTimeout(() => {
    preloader.classList.add("preloader-hidden");
    if (typeof ScrollTrigger !== "undefined") {
      ScrollTrigger.refresh();
    }
  }, 300);
});

// Kontrol modal zoom gambar
function toggleZoom(isOpen, src = "") {
  const modal = document.getElementById("imageZoomModal");
  const modalImg = document.getElementById("zoomedImage");
  if (!modal) return;

  if (isOpen && modalImg && src) {
    modalImg.src = src;
  }

  modal.classList.toggle("active", isOpen);
  document.body.classList.toggle("no-scroll", isOpen);
}

function openZoom(element) {
  toggleZoom(true, element?.src || "");
}

function closeZoom() {
  toggleZoom(false);
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeZoom();
  }
});