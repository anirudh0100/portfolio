// ParticleJS initialization
particlesJS.load('particles-js', 'particles.json', function() {
  console.log('particles.js loaded');
});

// Section scroll background change
window.addEventListener("scroll", () => {
  const projects = document.querySelector("#projects");
  const body = document.body;
  const rect = projects.getBoundingClientRect();

  if (rect.top <= window.innerHeight * 0.5 && rect.bottom >= window.innerHeight * 0.5) {
    body.classList.add("in-projects");
  } else {
    body.classList.remove("in-projects");
  }
});
