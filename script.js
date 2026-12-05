// ===================================
// TYPING ANIMATION
// ===================================

const roles = [
"AI & ML Enthusiast",
"Data Science Learner",
"Python Developer",
"Generative AI Explorer",
"Future AI Engineer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

const typingElement = document.getElementById("typing");

function typeEffect() {

const current = roles[roleIndex];

if (!deleting) {

typingElement.textContent = current.substring(0, charIndex + 1);
charIndex++;

if (charIndex === current.length) {
deleting = true;
setTimeout(typeEffect, 1200);
return;
}

} else {

typingElement.textContent = current.substring(0, charIndex - 1);
charIndex--;

if (charIndex === 0) {
deleting = false;
roleIndex = (roleIndex + 1) % roles.length;
}

}

setTimeout(typeEffect, deleting ? 45 : 90);
}

typeEffect();

// ===================================
// MOBILE NAVIGATION
// ===================================

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
navigation.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
link.addEventListener("click", () => {
navigation.classList.remove("open");
});
});

// ===================================
// SCROLL REVEAL
// ===================================

const observer = new IntersectionObserver(entries => {

entries.forEach(entry => {

if (entry.isIntersecting) {

entry.target.classList.add("visible");

observer.unobserve(entry.target);

}

});

}, {threshold:0.12});

document.querySelectorAll(".section, .skill-card, .project-card, .timeline-item")
.forEach(element => {
element.classList.add("reveal");
observer.observe(element);
});

// ===================================
// THREE.JS 3D PARTICLES
// ===================================

if (window.THREE) {

const canvas = document.getElementById("scene");

const renderer = new THREE.WebGLRenderer({
canvas:canvas,
alpha:true,
antialias:true
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);

camera.position.z = 12;

const group = new THREE.Group();

scene.add(group);

const geometry = new THREE.BufferGeometry();

const count = 900;

const positions = new Float32Array(count * 3);

for (let i = 0; i < count; i++) {

positions[i * 3] = (Math.random() - 0.5) * 17;

positions[i * 3 + 1] = (Math.random() - 0.5) * 13;

positions[i * 3 + 2] = (Math.random() - 0.5) * 9;

}

geometry.setAttribute(
"position",
new THREE.BufferAttribute(positions, 3)
);

const particles = new THREE.Points(
geometry,
new THREE.PointsMaterial({
color:0xaaa0ff,
size:0.035,
transparent:true,
opacity:0.8
})
);

group.add(particles);

// 3D WIREFRAME SHAPE

const shape = new THREE.Mesh(

new THREE.IcosahedronGeometry(3, 2),

new THREE.MeshBasicMaterial({
color:0x8b83ff,
wireframe:true,
transparent:true,
opacity:0.12
})

);

shape.position.set(1, 0, -1);

group.add(shape);

// RESPONSIVE CANVAS

function resizeScene() {

const width = canvas.clientWidth || window.innerWidth * 0.6;

const height = canvas.clientHeight || 700;

renderer.setSize(width, height, false);

camera.aspect = width / height;

camera.updateProjectionMatrix();

}

resizeScene();

window.addEventListener("resize", resizeScene);

// ANIMATION LOOP

function animate() {

requestAnimationFrame(animate);

particles.rotation.y += 0.0005;

shape.rotation.x += 0.001;

shape.rotation.y += 0.002;

renderer.render(scene, camera);

}

animate();

}
