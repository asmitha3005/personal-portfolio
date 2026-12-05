/* MOBILE NAVIGATION */

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
menuToggle.addEventListener('click', () => {
navLinks.classList.toggle('active');
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

}

/* TYPING ANIMATION */

const typingElement = document.querySelector('#typing');

if (typingElement) {
const roles = [
'AI & ML Engineer',
'Data Science Enthusiast',
'Python Developer',
'Generative AI Explorer',
'Problem Solver'
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const currentRole = roles[roleIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent = currentRole.substring(0, charIndex);

    let speed = deleting ? 45 : 90;

    if (!deleting && charIndex === currentRole.length) {
        deleting = true;
        speed = 1300;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

}

/* SCROLL REVEAL ANIMATION */

const revealElements = document.querySelectorAll(
'.section, .project-card, .skill-card, .timeline-item, .contact-box'
);

revealElements.forEach(element => {
element.classList.add('reveal');
});

const revealObserver = new IntersectionObserver(entries => {
entries.forEach(entry => {
if (entry.isIntersecting) {
entry.target.classList.add('active');
revealObserver.unobserve(entry.target);
}
});
}, {
threshold: 0.12
});

revealElements.forEach(element => {
revealObserver.observe(element);
});

/* NAVBAR SCROLL EFFECT */

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
if (navbar) {
navbar.style.boxShadow =
window.scrollY > 40
? '0 8px 35px rgba(0,0,0,0.35)'
: 'none';
}
});

/* 3D TILT EFFECT */

const tiltCards = document.querySelectorAll(
'.project-card, .skill-card'
);

tiltCards.forEach(card => {
card.addEventListener('mousemove', event => {
if (window.innerWidth <= 650) return;

    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (centerY - y) / 18;
    const rotateY = (x - centerX) / 18;

    card.style.transform =
        `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
});

card.addEventListener('mouseleave', () => {
    card.style.transform = '';
});

});

/* HERO SPHERE MOUSE MOVEMENT */

const sphere = document.querySelector('.ai-sphere');

if (sphere && window.innerWidth > 650) {
document.addEventListener('mousemove', event => {
const x = (event.clientX / window.innerWidth - 0.5) * 12;
const y = (event.clientY / window.innerHeight - 0.5) * 12;

    sphere.style.marginLeft = `${x}px`;
    sphere.style.marginTop = `${y}px`;
});

}

/* CURRENT YEAR */

const yearElement = document.querySelector('#year');

if (yearElement) {
yearElement.textContent = new Date().getFullYear();
}

/* CONSOLE MESSAGE */

console.log(
'%cWelcome to Asmitha Sai Portfolio!',
'color:#b69aff;font-size:16px;font-weight:bold;'
);
