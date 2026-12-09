
// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");
  menuToggle.textContent = navMenu.classList.contains("open") ? "✕" : "☰";
});

document.querySelectorAll("#navMenu a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.textContent = "☰";
  });
});

// Animated typing text
const roles = [
  "AI & Machine Learning Enthusiast",
  "Python Developer",
  "Data Science Enthusiast",
  "Web Developer",
  "Creative Problem Solver"
];

const typedRole = document.getElementById("typedRole");
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const currentRole = roles[roleIndex];

  if (!deleting) {
    typedRole.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentRole.length) {
      deleting = true;
      setTimeout(typeEffect, 1500);
      return;
    }
  } else {
    typedRole.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeEffect, deleting ? 35 : 75);
}

typeEffect();

// Reveal sections while scrolling
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

revealElements.forEach(element => revealObserver.observe(element));

// Animated starfield background
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

let stars = [];
let canvasWidth = 0;
let canvasHeight = 0;

function resizeCanvas() {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

  canvasWidth = window.innerWidth;
  canvasHeight = window.innerHeight;

  canvas.width = canvasWidth * pixelRatio;
  canvas.height = canvasHeight * pixelRatio;

  ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

  stars = Array.from({
    length: Math.min(150, Math.floor(canvasWidth / 7))
  }, () => ({
    x: Math.random() * canvasWidth,
    y: Math.random() * canvasHeight,
    radius: Math.random() * 1.4 + 0.3,
    speed: Math.random() * 0.25 + 0.05,
    opacity: Math.random() * 0.65 + 0.2,
    phase: Math.random() * Math.PI * 2
  }));
}

function animateStars(time = 0) {
  ctx.clearRect(0, 0, canvasWidth, canvasHeight);

  stars.forEach(star => {
    star.y -= star.speed;

    if (star.y < -5) {
      star.y = canvasHeight + 5;
      star.x = Math.random() * canvasWidth;
    }

    const twinkle = 0.65 + Math.sin(time * 0.001 + star.phase) * 0.35;

    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(174, 193, 255, ${star.opacity * twinkle})`;
    ctx.fill();
  });

  requestAnimationFrame(animateStars);
}

resizeCanvas();
animateStars();

window.addEventListener("resize", resizeCanvas);

// Subtle mouse glow
const cursorGlow = document.querySelector(".cursor-glow");

if (window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("mousemove", event => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  });
} else {
  cursorGlow.style.display = "none";
}

// Current year in footer
document.getElementById("year").textContent = new Date().getFullYear();
