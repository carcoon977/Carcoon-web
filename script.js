// Init AOS animations
AOS.init({ duration: 1000, once: true });

// Back to Top Button
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) backToTop.style.display = "block";
  else backToTop.style.display = "none";
});
backToTop.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: 'smooth' })
);

// Particle Background
particlesJS("particles-js", {
  particles: {
    number: { value: 80 },
    color: { value: ["#ffcc00", "#00ccff", "#ff6600"] },
    shape: { type: "circle" },
    opacity: { value: 0.8, random: true },
    size: { value: 5, random: true },
    line_linked: {
      enable: true,
      distance: 150,
      color: "#ffffff",
      opacity: 0.3,
      width: 1
    },
    move: { enable: true, speed: 2, out_mode: "out" }
  },
  interactivity: {
    events: {
      onhover: { enable: true, mode: "grab" },
      onclick: { enable: true, mode: "push" }
    },
    modes: {
      grab: { distance: 200, line_linked: { opacity: 0.5 } },
      push: { particles_nb: 4 }
    }
  }
});
