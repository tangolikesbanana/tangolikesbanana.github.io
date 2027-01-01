// TANGO portfolio interactions
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

menuButton?.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

// Reveal sections as they enter the viewport.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Slim reading-progress indicator.
const progress = document.querySelector(".scroll-progress");
const updateProgress = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const amount = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progress.style.width = `${amount}%`;
};
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

// Keep the footer year current.
document.querySelector("#year").textContent = new Date().getFullYear();


// Autoplay VFX clips while they are in or near the viewport.
const projectVideos = document.querySelectorAll(".project-video");

if ("IntersectionObserver" in window) {
  const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const video = entry.target;
      if (entry.isIntersecting) {
        // Explicitly start loading when the clip approaches the viewport.
        if (video.readyState === 0) video.load();
        const playback = video.play();
        if (playback && typeof playback.catch === "function") {
          playback.catch((error) => {
            // Keep the page usable if the browser blocks autoplay.
            console.warn("VFX video could not autoplay:", error);
          });
        }
      } else {
        video.pause();
      }
    });
  }, { threshold: 0.15, rootMargin: "100px 0px" });

  projectVideos.forEach((video) => videoObserver.observe(video));
} else {
  projectVideos.forEach((video) => {
    video.load();
    video.play().catch(() => {});
  });
}


// Play service example clips only while their service row is being previewed.
document.querySelectorAll(".service-row").forEach((row) => {
  const previews = row.querySelectorAll(".service-example-video");
  const playPreviews = () => {
    previews.forEach((video) => {
      if (video.readyState === 0) video.load();
      const playback = video.play();
      if (playback && typeof playback.catch === "function") playback.catch(() => {});
    });
  };
  const pausePreviews = () => previews.forEach((video) => video.pause());

  row.addEventListener("mouseenter", playPreviews);
  row.addEventListener("mouseleave", pausePreviews);
  row.addEventListener("focusin", playPreviews);
  row.addEventListener("focusout", (event) => {
    if (!row.contains(event.relatedTarget)) pausePreviews();
  });
});
