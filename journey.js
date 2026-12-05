(() => {
  const journey = document.querySelector(".journey");
  const svg = document.querySelector("#journey-path");
  const path = document.querySelector("#journey-path-accent");
  const milestones = [...document.querySelectorAll(".milestone")];
  if (!journey || !svg || !path || !milestones.length) return;

  // Prevent duplicate setup if the script is evaluated more than once.
  if (journey.dataset.animationInitialized === "true") return;
  journey.dataset.animationInitialized = "true";

  const length = path.getTotalLength();
  path.style.strokeDasharray = String(length);
  path.style.strokeDashoffset = String(length);

  // Reuse an existing marker rather than appending duplicates.
  let marker = svg.querySelector(".journey-traveller");
  if (!marker) {
    marker = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    marker.setAttribute("r", "13");
    marker.setAttribute("class", "journey-traveller");
    svg.appendChild(marker);
  }
  marker.style.display = "block";
  marker.style.opacity = "0";

  document.documentElement.classList.add("journey-motion-ready");

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

  milestones.forEach(item => revealObserver.observe(item));

  let scheduled = false;
  function updateJourney() {
    scheduled = false;
    const rect = journey.getBoundingClientRect();
    const scrollable = Math.max(1, rect.height - window.innerHeight * 0.35);
    const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.65 - rect.top) / scrollable));
    const distance = length * progress;

    path.style.strokeDashoffset = String(length - distance);
    const point = path.getPointAtLength(distance);
    marker.setAttribute("cx", point.x);
    marker.setAttribute("cy", point.y);
    marker.style.opacity = progress > 0 && progress < 1 ? "1" : "0";
  }

  function requestUpdate() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(updateJourney);
  }

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  window.addEventListener("load", requestUpdate, { once: true });
  updateJourney();
})();