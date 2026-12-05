/* ==================================
   MOBILE NAVIGATION
================================== */

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {

    menuToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('active');

        menuToggle.setAttribute('aria-expanded', isOpen);

        menuToggle.textContent = isOpen ? '✕' : '☰';
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.textContent = '☰';
        });
    });
}


/* ==================================
   TYPING ANIMATION
================================== */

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

        typingElement.textContent =
            currentRole.substring(0, charIndex);

        let speed = deleting ? 45 : 90;

        if (!deleting && charIndex === currentRole.length) {
            deleting = true;
            speed = 1300;
        }

        else if (deleting && charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            speed = 400;
        }

        setTimeout(typeEffect, speed);
    }

    typeEffect();
}


/* ==================================
   SCROLL REVEAL
================================== */

const revealElements = document.querySelectorAll(
    '.hero-content, .hero-visual, .section, .project-card, .skill-card, .timeline-item, .contact-box'
);

revealElements.forEach(element => {
    element.classList.add('reveal');
});

if ('IntersectionObserver' in window) {

    const revealObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add('active');

                revealObserver.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.08
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add('active');
    });

}


/* ==================================
   NAVBAR SCROLL EFFECT
================================== */

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {

    if (navbar) {

        navbar.style.boxShadow =
            window.scrollY > 40
                ? '0 8px 35px rgba(0,0,0,0.35)'
                : 'none';

    }

}, { passive: true });


/* ==================================
   3D CARD TILT
================================== */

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

        const rotateX = (centerY - y) / 22;
        const rotateY = (x - centerX) / 22;

        card.style.transform =
            `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;

    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });

});


/* ==================================
   AI SPHERE MOVEMENT
================================== */

const sphere = document.querySelector('.ai-sphere');

if (sphere && window.innerWidth > 650) {

    document.addEventListener('mousemove', event => {

        const x =
            (event.clientX / window.innerWidth - 0.5) * 12;

        const y =
            (event.clientY / window.innerHeight - 0.5) * 12;

        sphere.style.marginLeft = `${x}px`;
        sphere.style.marginTop = `${y}px`;

    });

}


/* ==================================
   THREE.JS PARTICLE BACKGROUND
================================== */

function createParticleBackground() {

    const canvas = document.querySelector('#scene');

    if (!canvas || typeof THREE === 'undefined') {
        console.warn('Three.js is unavailable.');
        return;
    }

    let scene;
    let camera;
    let renderer;
    let particles;
    let animationFrame;

    try {

        scene = new THREE.Scene();

        camera = new THREE.PerspectiveCamera(
            65,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );

        camera.position.z = 55;

        renderer = new THREE.WebGLRenderer({
            canvas: canvas,
            alpha: true,
            antialias: true
        });

        renderer.setPixelRatio(
            Math.min(window.devicePixelRatio || 1, 1.5)
        );

        renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );

        const particleCount =
            window.innerWidth < 650 ? 450 : 900;

        const geometry = new THREE.BufferGeometry();

        const positions = new Float32Array(
            particleCount * 3
        );

        const originalPositions = new Float32Array(
            particleCount * 3
        );

        for (let i = 0; i < particleCount; i++) {

            const i3 = i * 3;

            positions[i3] = (Math.random() - 0.5) * 120;
            positions[i3 + 1] = (Math.random() - 0.5) * 90;
            positions[i3 + 2] = (Math.random() - 0.5) * 100;

            originalPositions[i3] = positions[i3];
            originalPositions[i3 + 1] = positions[i3 + 1];
            originalPositions[i3 + 2] = positions[i3 + 2];

        }

        geometry.setAttribute(
            'position',
            new THREE.BufferAttribute(positions, 3)
        );

        const material = new THREE.PointsMaterial({
            color: 0xb69aff,
            size: 0.16,
            transparent: true,
            opacity: 0.75,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });

        particles = new THREE.Points(
            geometry,
            material
        );

        scene.add(particles);

        const mouse = {
            x: 0,
            y: 0
        };

        window.addEventListener('mousemove', event => {

            mouse.x =
                (event.clientX / window.innerWidth - 0.5) * 2;

            mouse.y =
                (event.clientY / window.innerHeight - 0.5) * 2;

        }, { passive: true });


        function animate() {

            animationFrame = requestAnimationFrame(animate);

            const time = performance.now() * 0.0003;

            particles.rotation.y = time * 0.18;
            particles.rotation.x = Math.sin(time) * 0.08;

            particles.position.x = mouse.x * -1.2;
            particles.position.y = mouse.y * 1.2;

            const positions =
                particles.geometry.attributes.position.array;

            for (let i = 0; i < particleCount; i++) {

                const i3 = i * 3;

                positions[i3 + 1] =
                    originalPositions[i3 + 1] +
                    Math.sin(time * 2 + i * 0.12) * 0.45;

            }

            particles.geometry.attributes.position.needsUpdate = true;

            renderer.render(scene, camera);

        }

        animate();


        window.addEventListener('resize', () => {

            camera.aspect =
                window.innerWidth / window.innerHeight;

            camera.updateProjectionMatrix();

            renderer.setSize(
                window.innerWidth,
                window.innerHeight
            );

            renderer.setPixelRatio(
                Math.min(window.devicePixelRatio || 1, 1.5)
            );

        });


    } catch (error) {

        console.error(
            '3D background could not be initialized:',
            error
        );

    }

}

createParticleBackground();


/* ==================================
   CURRENT YEAR
================================== */

const yearElement = document.querySelector('#year');

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* ==================================
   CONSOLE MESSAGE
================================== */

console.log(
    '%cWelcome to Asmitha Sai Portfolio!',
    'color:#b69aff;font-size:16px;font-weight:bold;'
);
