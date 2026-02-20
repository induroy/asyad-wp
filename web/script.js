document.addEventListener("DOMContentLoaded", () => {
  // Reveal animations on scroll
  const observerOptions = {
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, observerOptions);

  const sections = document.querySelectorAll(".section, .hero-content");
  sections.forEach((section) => {
    section.classList.add("hidden");
    observer.observe(section);
  });

  // Brochure 3D Toggle Logic
  const toggleBtn = document.getElementById("toggleBrochureBtn");
  const brochure = document.getElementById("brochure");

  if (toggleBtn && brochure) {
    toggleBtn.addEventListener("click", () => {
      brochure.classList.toggle("is-open");

      // Update button text based on state
      if (brochure.classList.contains("is-open")) {
        toggleBtn.textContent = "Close Brochure";
      } else {
        toggleBtn.textContent = "Open Brochure";
      }
    });
  }
});
