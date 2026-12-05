(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const journey = document.querySelector(".journey");
  const path = document.querySelector("#journey-path-accent");
  const milestones = gsap.utils.toArray(".milestone");
  if (!journey || !path || !milestones.length || reduceMotion || !window.gsap || !window.ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);

  // Draw the existing S-curve in direct response to scroll position.
  const length = path.getTotalLength();
  path.style.strokeDasharray = length;
  path.style.strokeDashoffset = length;

  const marker = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  marker.setAttribute("r", "13");
  marker.setAttribute("class", "journey-traveller");
  marker.setAttribute("cx", "500");
  marker.setAttribute("cy", "0");
  document.querySelector("#journey-path").appendChild(marker);

  const progress = { value: 0 };
  gsap.to(progress, {
    value: 1,
    ease: "none",
    scrollTrigger: {
      trigger: journey,
      start: "top 72%",
      end: "bottom 42%",
      scrub: 0.8,
      invalidateOnRefresh: true
    },
    onUpdate: () => {
      const drawn = length * progress.value;
      path.style.strokeDashoffset = length - drawn;
      const point = path.getPointAtLength(drawn);
      marker.setAttribute("cx", point.x);
      marker.setAttribute("cy", point.y);
    }
  });

  // Milestones enter in alternating directions, keeping the story readable.
  milestones.forEach((item, index) => {
    const fromX = item.classList.contains("left") ? -42 : 42;
    const story = item.querySelector(".story");
    const visual = item.querySelector(".visual");
    const tags = item.querySelectorAll(".tags span");

    gsap.fromTo(item, {
      autoAlpha: 0.35
    }, {
      autoAlpha: 1,
      duration: 0.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: item,
        start: "top 82%",
        end: "top 48%",
        scrub: 0.55
      }
    });

    gsap.fromTo(story, {
      x: fromX,
      y: 24
    }, {
      x: 0,
      y: 0,
      ease: "power2.out",
      scrollTrigger: {
        trigger: item,
        start: "top 82%",
        end: "top 48%",
        scrub: 0.65
      }
    });

    gsap.fromTo(visual, {
      x: -fromX,
      y: 34,
      scale: 0.94
    }, {
      x: 0,
      y: 0,
      scale: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: item,
        start: "top 84%",
        end: "top 48%",
        scrub: 0.7
      }
    });

    // Small staggered tag reveal gives each chapter a clear arrival.
    if (tags.length) {
      gsap.fromTo(tags, {
        y: 10,
        autoAlpha: 0.35
      }, {
        y: 0,
        autoAlpha: 1,
        stagger: 0.035,
        ease: "power1.out",
        scrollTrigger: {
          trigger: item,
          start: "top 70%",
          end: "top 43%",
          scrub: 0.5
        }
      });
    }
  });

  // Refresh after web fonts settle so scroll positions remain accurate.
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
  window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
})();
