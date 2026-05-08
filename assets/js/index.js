
/* index.js — Laurent TOUGAN Portfolio */

document.addEventListener('DOMContentLoaded', () => {

    /* ===========================
       1. TYPED TEXT ANIMATION
    =========================== */
    const typedEl = document.getElementById('typedText');
    const words = ['Cybersecurity Engineer', 'Python Developer', 'Ethical Hacker', 'CTF Player'];
    let wordIndex = 0, charIndex = 0, isDeleting = false;

    function type() {
        const current = words[wordIndex];
        if (isDeleting) {
            typedEl.textContent = current.substring(0, charIndex--);
        } else {
            typedEl.textContent = current.substring(0, charIndex++);
        }

        let speed = isDeleting ? 60 : 100;

        if (!isDeleting && charIndex === current.length + 1) {
            speed = 1800;
            isDeleting = true;
        } else if (isDeleting && charIndex < 0) {
            isDeleting = false;
            charIndex = 0;
            wordIndex = (wordIndex + 1) % words.length;
            speed = 400;
        }
        setTimeout(type, speed);
    }
    type();


    /* ===========================
       2. HEADER SCROLL EFFECT
    =========================== */
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    });


    /* ===========================
       3. MOBILE MENU
    =========================== */
    const menuToggle = document.getElementById('menuToggle');
    const navbar = document.getElementById('navbar');

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('open');
        navbar.classList.toggle('open');
    });

    // Close menu on link click
    navbar.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('open');
            navbar.classList.remove('open');
        });
    });


    /* ===========================
       4. SCROLL REVEAL
    =========================== */
    const revealEls = document.querySelectorAll('.reveal-bottom, .reveal-right, .reveal-left, .reveal-zoom');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('revealed');
                observer.unobserve(e.target);
            }
        });
    }, { threshold: 0.15 });

    revealEls.forEach(el => observer.observe(el));

    // Trigger visible elements immediately on load
    setTimeout(() => {
        revealEls.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                el.classList.add('revealed');
            }
        });
    }, 100);


    /* ===========================
       5. PARTICLE BACKGROUND
    =========================== */
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let particles = [];
    const PARTICLE_COUNT = 60;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    class Particle {
        constructor() { this.reset(); }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.r = Math.random() * 2 + 0.5;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.alpha = Math.random() * 0.5 + 0.1;
        }
        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
                this.reset();
            }
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 238, 255, ${this.alpha})`;
            ctx.fill();
        }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

    function connectParticles() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(0, 238, 255, ${0.08 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        connectParticles();
        requestAnimationFrame(animate);
    }
    animate();

});
