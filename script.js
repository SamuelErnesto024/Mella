/**
 * SISTEMA DE INTERACTIVIDAD - PROYECTO MELLA
 * Gestión de estado, Juego y Animaciones
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. GESTIÓN DEL PRELOADER
    const preloader = document.getElementById('preloader');
    const loadFill = document.getElementById('load-fill');
    let loadPercent = 0;

    const interval = setInterval(() => {
        loadPercent += Math.floor(Math.random() * 15);
        if (loadPercent > 100) loadPercent = 100;
        loadFill.style.width = loadPercent + '%';

        if (loadPercent === 100) {
            clearInterval(interval);
            setTimeout(() => {
                preloader.style.opacity = '0';
                setTimeout(() => preloader.style.display = 'none', 500);
            }, 500);
        }
    }, 100);

    // 2. NAVEGACIÓN STICKY
    const nav = document.getElementById('main-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // 3. MINIJUEGO: EL TRABUCAZO
    const pointer = document.getElementById('game-pointer');
    const shootBtn = document.getElementById('shoot-btn');
    const feedback = document.getElementById('game-feedback');
    const scoreDisplay = document.getElementById('score');
    
    let position = 0;
    let speed = 3;
    let direction = 1;
    let score = 0;
    let isMoving = true;

    function animatePointer() {
        if (isMoving) {
            position += speed * direction;
            if (position >= 98 || position <= 0) {
                direction *= -1;
            }
            pointer.style.left = position + '%';
        }
        requestAnimationFrame(animatePointer);
    }

    shootBtn.addEventListener('click', () => {
        if (!isMoving) return;

        isMoving = false;
        // El área de victoria está centrada entre el 45% y 55%
        if (position >= 44 && position <= 56) {
            score += 1000;
            scoreDisplay.innerText = score;
            feedback.innerHTML = "<h2 style='color:green'>¡TIRO PERFECTO! LIBERTAD ABSOLUTA.</h2>";
            launchFireworks();
        } else {
            feedback.innerHTML = "<h2 style='color:red'>FALLASTE. LA PATRIA ESPERA...</h2>";
            score = Math.max(0, score - 200);
            scoreDisplay.innerText = score;
        }

        setTimeout(() => {
            isMoving = true;
            feedback.innerHTML = "";
            speed += 0.5; // Aumentar dificultad
        }, 1500);
    });

    animatePointer();

    // 4. SISTEMA DE FUEGOS ARTIFICIALES (CANVAS)
    const canvas = document.getElementById('fireworks-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;

    function launchFireworks() {
        const particles = [];
        for (let i = 0; i < 50; i++) {
            particles.push({
                x: canvas.width / 2,
                y: canvas.height / 2,
                vx: (Math.random() - 0.5) * 10,
                vy: (Math.random() - 0.5) * 10,
                color: `hsl(${Math.random() * 360}, 100%, 50%)`,
                life: 1.0
            });
        }

        function draw() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach((p, i) => {
                p.x += p.vx;
                p.y += p.vy;
                p.life -= 0.02;
                ctx.fillStyle = p.color;
                ctx.globalAlpha = p.life;
                ctx.beginPath();
                ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
                ctx.fill();
                if (p.life <= 0) particles.splice(i, 1);
            });
            if (particles.length > 0) requestAnimationFrame(draw);
        }
        draw();
    }

    // 5. REVELACIÓN DE ELEMENTOS AL HACER SCROLL
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    reveals.forEach(r => observer.observe(r));

    // 6. SCROLL TO SECTION FUNCTION
    window.scrollToId = (id) => {
        const target = document.getElementById(id);
        const offset = 80;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = target.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    };
});