
// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});

// Reveal elements when scrolling
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
  revealObserver.observe(element);
});

// Rotating professional interests
const roles = [
  "Artificial Intelligence",
  "Machine Learning",
  "Data Science",
  "Generative AI",
  "Web Development"
];

const changingRole = document.getElementById("changingRole");
let roleIndex = 0;

if (changingRole) {
  setInterval(() => {
    changingRole.style.opacity = "0";

    setTimeout(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      changingRole.textContent = roles[roleIndex];
      changingRole.style.opacity = "1";
    }, 250);
  }, 2400);

  changingRole.style.transition = "opacity .25s ease";
}

// Current year
document.getElementById("year").textContent = new Date().getFullYear();

// Subtle 3D movement on the hero object
const heroArt = document.querySelector(".hero-art");
const core = document.querySelector(".core");

if (heroArt && core && window.matchMedia("(pointer: fine)").matches) {
  heroArt.addEventListener("mousemove", event => {
    const bounds = heroArt.getBoundingClientRect();

    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    core.style.transform =
      `translate(${x * 13}px, ${y * 13}px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
  });

  heroArt.addEventListener("mouseleave", () => {
    core.style.transform = "";
  });
}
