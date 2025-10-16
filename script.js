(function () {
  const banner = document.querySelector(".banner");
  const closeBtn = document.querySelector(".banner__close");

  // Trigger entrance animation after DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", showBanner);
  } else {
    showBanner();
  }

  function showBanner() {
    if (!banner) return;
    // Force reflow then add the class for smooth transition
    void banner.offsetWidth;
    banner.classList.add("is-shown");
  }

  if (closeBtn && banner) {
    closeBtn.addEventListener("click", () => {
      // Add closing class to trigger scale-out on the card
      banner.classList.add("is-closing");
      // After transition, remove banner from DOM
      setTimeout(() => banner.remove(), 480);
    });
  }
})();
