document.addEventListener("DOMContentLoaded", () => {
  // Intersection Observer for scroll animations (.apani class)
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15 // Triggers when 15% of the element is visible
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        obs.unobserve(entry.target); // Stops observing once shown
      }
    });
  }, observerOptions);

  // Target all elements with the .apani class
  const animatedElements = document.querySelectorAll(".apani");
  animatedElements.forEach(el => observer.observe(el));
});