
import * as THREE from "three";

// --------------------------------
// 1. REALISTIC 3D HERO ENVIRONMENT
// --------------------------------

const container = document.getElementById("three-scene");

if (container) {
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    38,
    container.clientWidth / container.clientHeight,
    0.1,
    100
  );

  camera.position.set(0, 0, 9);

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;

  container.appendChild(renderer.domElement);

  // Main sculpture group
  const sculpture = new THREE.Group();
  scene.add(sculpture);

  // Metallic central torus knot
  const knotGeometry = new THREE.TorusKnotGeometry(
    1.25, 0.32, 220, 28, 2, 3
  );

  const metalMaterial = new THREE.MeshStandardMaterial({
    color: 0x9eafbb,
    metalness: 0.92,
    roughness: 0.19,
    emissive: 0x102538,
    emissiveIntensity: 0.22
  });

  const mainObject = new THREE.Mesh(knotGeometry, metalMaterial);
  mainObject.rotation.set(0.4, 0.2, 0);
  sculpture.add(mainObject);

  // Secondary metallic orbital structures
  const ringMaterial = new THREE.MeshStandardMaterial({
    color: 0x7fa9c3,
    metalness: 0.95,
    roughness: 0.24,
    emissive: 0x173b54,
    emissiveIntensity: 0.3
  });

  const ringOne = new THREE.Mesh(
    new THREE.TorusGeometry(2.05, 0.018, 12, 180),
    ringMaterial
  );

  ringOne.rotation.set(1.1, 0.35, 0.4);
  sculpture.add(ringOne);

  const ringTwo = new THREE.Mesh(
    new THREE.TorusGeometry(2.45, 0.012, 10, 180),
    ringMaterial
  );

  ringTwo.rotation.set(0.2, 1.0, 0.7);
  sculpture.add(ringTwo);

  const ringThree = new THREE.Mesh(
    new THREE.TorusGeometry(1.75, 0.009, 8, 160),
    new THREE.MeshStandardMaterial({
      color: 0xd1e1ec,
      metalness: 0.95,
      roughness: 0.2
    })
  );

  ringThree.rotation.set(1.5, 0.2, 1.1);
  sculpture.add(ringThree);

  // Lighting for metallic reflections
  scene.add(new THREE.AmbientLight(0x8799b0, 1.5));

  const keyLight = new THREE.PointLight(0xd7edff, 180, 20);
  keyLight.position.set(3, 4, 5);
  scene.add(keyLight);

  const blueLight = new THREE.PointLight(0x348bc9, 140, 18);
  blueLight.position.set(-4, -1, 3);
  scene.add(blueLight);

  const backLight = new THREE.PointLight(0x9d9bd9, 110, 18);
  backLight.position.set(0, 3, -4);
  scene.add(backLight);

  // Small metallic orbiting elements
  const satelliteGeometry = new THREE.SphereGeometry(0.055, 24, 24);
  const satelliteMaterial = new THREE.MeshStandardMaterial({
    color: 0xd8e8f0,
    metalness: 1,
    roughness: 0.15,
    emissive: 0x375c79,
    emissiveIntensity: 0.6
  });

  const satellites = [];

  for (let i = 0; i < 8; i++) {
    const satellite = new THREE.Mesh(
      satelliteGeometry,
      satelliteMaterial
    );

    sculpture.add(satellite);
    satellites.push({
      mesh: satellite,
      angle: (i / 8) * Math.PI * 2,
      radius: 2.5 + Math.random() * 0.45,
      speed: 0.12 + Math.random() * 0.1,
      height: (Math.random() - 0.5) * 1.6
    });
  }

  // Fine floating particles
  const particleCount = 700;
  const particlePositions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount; i++) {
    particlePositions[i * 3] = (Math.random() - 0.5) * 12;
    particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 9;
    particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 2;
  }

  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(particlePositions, 3)
  );

  const particleMaterial = new THREE.PointsMaterial({
    color: 0xaac7dc,
    size: 0.018,
    transparent: true,
    opacity: 0.55,
    sizeAttenuation: true
  });

  const particles = new THREE.Points(
    particleGeometry,
    particleMaterial
  );

  scene.add(particles);

  // Mouse-controlled motion
  let mouseX = 0;
  let mouseY = 0;
  let targetX = 0;
  let targetY = 0;

  container.addEventListener("pointermove", event => {
    const rect = container.getBoundingClientRect();

    targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.7;
    targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.5;
  });

  container.addEventListener("pointerleave", () => {
    targetX = 0;
    targetY = 0;
  });

  // Animation loop
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const elapsed = clock.getElapsedTime();

    mouseX += (targetX - mouseX) * 0.035;
    mouseY += (targetY - mouseY) * 0.035;

    mainObject.rotation.x = 0.4 + mouseY + Math.sin(elapsed * 0.25) * 0.08;
    mainObject.rotation.y += 0.0025 + mouseX * 0.002;

    ringOne.rotation.z += 0.0015;
    ringTwo.rotation.x += 0.001;
    ringThree.rotation.y -= 0.0012;

    sculpture.rotation.y = mouseX * 0.25;
    sculpture.rotation.x = mouseY * 0.18;
    sculpture.position.y = Math.sin(elapsed * 0.65) * 0.09;

    satellites.forEach(item => {
      item.angle += item.speed * 0.003;

      item.mesh.position.set(
        Math.cos(item.angle) * item.radius,
        Math.sin(item.angle * 1.4) * 0.55 + item.height,
        Math.sin(item.angle) * item.radius
      );
    });

    particles.rotation.y = elapsed * 0.008;
    particles.rotation.x = Math.sin(elapsed * 0.1) * 0.025;

    renderer.render(scene, camera);
  }

  animate();

  // Responsive canvas
  const resizeObserver = new ResizeObserver(() => {
    const width = container.clientWidth;
    const height = container.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  });

  resizeObserver.observe(container);
}

// --------------------------------
// 2. MOBILE NAVIGATION
// --------------------------------

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle?.addEventListener("click", () => {
  navigation.classList.toggle("open");

  menuToggle.innerHTML = navigation.classList.contains("open")
    ? 'CLOSE <span>−</span>'
    : 'MENU <span>+</span>';
});

document.querySelectorAll("#navigation a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuToggle.innerHTML = 'MENU <span>+</span>';
  });
});

// --------------------------------
// 3. SCROLL REVEAL ANIMATIONS
// --------------------------------

const revealTargets = document.querySelectorAll(
  ".section-index, .section-title, .about-content, .about-strip, " +
  ".expertise-card, .project-row, .education-item, " +
  ".current-learning, .contact-main"
);

revealTargets.forEach(element => {
  element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries, observerInstance) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observerInstance.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

revealTargets.forEach(element => observer.observe(element));

// --------------------------------
// 4. PROJECT HOVER DEPTH EFFECT
// --------------------------------

document.querySelectorAll(".project-visual").forEach(card => {
  card.addEventListener("pointermove", event => {
    if (event.pointerType === "touch") return;

    const rect = card.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    card.style.transform =
      `perspective(700px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
  });

  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});

// --------------------------------
// 5. FOOTER YEAR
// --------------------------------

document.getElementById("year").textContent =
  new Date().getFullYear();

// --------------------------------
// 6. REDUCE MOTION SUPPORT
// --------------------------------

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".reveal").forEach(element => {
    element.classList.add("visible");
  });
}
