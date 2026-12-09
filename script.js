
// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    menuToggle.classList.toggle("active");
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.classList.remove("active");
    });
  });
}

// ROTATING HERO TEXT
const changingRole = document.getElementById("changingRole");

const roles = [
  "Artificial Intelligence",
  "Machine Learning",
  "Data Science",
  "Generative AI",
  "Creative Development"
];

let roleIndex = 0;

if (changingRole) {
  setInterval(() => {
    changingRole.style.opacity = "0";

    setTimeout(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      changingRole.textContent = roles[roleIndex];
      changingRole.style.opacity = "1";
    }, 250);
  }, 2300);

  changingRole.style.transition = "opacity .25s ease";
}

// CURRENT YEAR
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// BACK TO TOP
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (backToTop) {
    backToTop.classList.toggle("show", window.scrollY > 450);
  }
});

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

// ACTIVE NAVIGATION LINK
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a[href^='#']");

const activeSectionObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(link => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );
        });
      }
    });
  },
  {
    rootMargin: "-35% 0px -55% 0px"
  }
);

sections.forEach(section => activeSectionObserver.observe(section));

// REVEAL SECTIONS ON SCROLL
const revealElements = document.querySelectorAll(
  ".section-heading, .about-main, .profile-card, .skill-panel, " +
  ".project-card, .certificate-card, .education-item, " +
  ".achievement-strip, .contact-panel"
);

revealElements.forEach(element => {
  element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12
  }
);

revealElements.forEach(element => revealObserver.observe(element));

// SUBTLE POINTER MOVEMENT ON HERO VISUAL
const heroVisual = document.querySelector(".hero-visual");

if (heroVisual && window.matchMedia("(pointer: fine)").matches) {
  heroVisual.addEventListener("mousemove", event => {
    const rect = heroVisual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    heroVisual.style.setProperty("--pointer-x", `${x * 12}px`);
    heroVisual.style.setProperty("--pointer-y", `${y * 12}px`);
  });

  heroVisual.addEventListener("mouseleave", () => {
    heroVisual.style.setProperty("--pointer-x", "0px");
    heroVisual.style.setProperty("--pointer-y", "0px");
  });
}
