/* =============================================
   NGUYỄN PHÚC NAM — Portfolio Website
   Script: All animations & interactivity
   ============================================= */

(function() {
    'use strict';

    // ─────────────────────────────────────────────
    // 0. PRELOADER — HIDE AFTER PAGE LOAD
    // ─────────────────────────────────────────────
    function hidePreloader() {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            preloader.classList.add('hidden');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 800);
        }
    }

    // Hide preloader immediately if page already loaded
    if (document.readyState === 'complete') {
        hidePreloader();
    } else {
        window.addEventListener('load', hidePreloader);
    }

    // ─────────────────────────────────────────────
    // 1. FALLING TEXT PARTICLES (Canvas)
    // ─────────────────────────────────────────────
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let particles = [];
    const particleCount = 50;

    const words = [
        'Lịch sử', 'Địa lý', 'Sư phạm', 'Hà Nội',
        'Giáo dục', 'Văn hóa', 'Tri thức', 'Học tập',
        'Lớp học', 'Bản đồ', 'Quá khứ', 'Khám phá',
        'Truyền thống', 'Đất nước', 'Con người', 'Di sản'
    ];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = -30 - Math.random() * 100;
            this.word = words[Math.floor(Math.random() * words.length)];
            this.size = 10 + Math.random() * 8;
            this.speedY = 0.2 + Math.random() * 0.35;
            this.speedX = (Math.random() - 0.5) * 0.12;
            this.alpha = 0.5 + Math.random() * 0.3;
            this.rotation = (Math.random() - 0.5) * 0.02;
            this.currentRotation = 0;
            this.opacity = 0;
            this.fadeIn = true;
        }
        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            this.currentRotation += this.rotation;
            if (this.fadeIn) {
                this.opacity += 0.005;
                if (this.opacity >= this.alpha) {
                    this.opacity = this.alpha;
                    this.fadeIn = false;
                }
            }
            if (this.y > canvas.height + 50) {
                this.reset();
                this.y = -30;
            }
            if (this.x < -100) this.x = canvas.width + 50;
            if (this.x > canvas.width + 100) this.x = -50;
        }
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.currentRotation);
            ctx.globalAlpha = this.opacity * 0.18;
            ctx.font = `${this.size}px 'Cormorant Garamond', 'Georgia', serif`;
            ctx.fillStyle = '#38b6ff';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(this.word, 0, 0);
            ctx.restore();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        const p = new Particle();
        p.y = Math.random() * canvas.height;
        p.alpha = 0.3 + Math.random() * 0.3;
        p.opacity = p.alpha;
        p.fadeIn = false;
        particles.push(p);
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // ─────────────────────────────────────────────
    // 2. STARDUST CANVAS (floating glow dots)
    // ─────────────────────────────────────────────
    const stardustCanvas = document.getElementById('stardustCanvas');
    if (stardustCanvas) {
        const sCtx = stardustCanvas.getContext('2d');
        let stars = [];
        const starCount = 80;

        function resizeStarCanvas() {
            stardustCanvas.width = window.innerWidth;
            stardustCanvas.height = window.innerHeight;
        }
        resizeStarCanvas();
        window.addEventListener('resize', resizeStarCanvas);

        class Star {
            constructor() {
                this.reset();
            }
            reset() {
                this.x = Math.random() * stardustCanvas.width;
                this.y = Math.random() * stardustCanvas.height;
                this.size = 1 + Math.random() * 3;
                this.speedY = -0.1 - Math.random() * 0.2;
                this.speedX = (Math.random() - 0.5) * 0.05;
                this.alpha = 0.2 + Math.random() * 0.5;
                this.pulse = Math.random() * Math.PI * 2;
                this.pulseSpeed = 0.01 + Math.random() * 0.02;
            }
            update() {
                this.y += this.speedY;
                this.x += this.speedX;
                this.pulse += this.pulseSpeed;
                if (this.y < -10) {
                    this.y = stardustCanvas.height + 10;
                    this.x = Math.random() * stardustCanvas.width;
                }
                if (this.x < -10) this.x = stardustCanvas.width + 10;
                if (this.x > stardustCanvas.width + 10) this.x = -10;
            }
            draw() {
                const currentAlpha = this.alpha * (0.5 + 0.5 * Math.sin(this.pulse));
                sCtx.beginPath();
                sCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                sCtx.fillStyle = `rgba(56, 182, 255, ${currentAlpha})`;
                sCtx.fill();

                // glow
                sCtx.beginPath();
                sCtx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
                sCtx.fillStyle = `rgba(56, 182, 255, ${currentAlpha * 0.1})`;
                sCtx.fill();
            }
        }

        for (let i = 0; i < starCount; i++) {
            stars.push(new Star());
        }

        function animateStars() {
            sCtx.clearRect(0, 0, stardustCanvas.width, stardustCanvas.height);
            stars.forEach(s => { s.update(); s.draw(); });
            requestAnimationFrame(animateStars);
        }
        animateStars();
    }

    // ─────────────────────────────────────────────
    // 3. TYPING EFFECT
    // ─────────────────────────────────────────────
    const typedEl = document.getElementById('typedText');
    if (typedEl) {
        const phrases = [
            'Sinh viên Sư phạm',
            'Giáo viên tương lai',
            'Người yêu lịch sử Việt Nam',
            '"Dân ta phải biết sử ta, cho tường gốc tích nước nhà Việt Nam."'
        ];
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 80;

        function typeEffect() {
            const currentPhrase = phrases[phraseIndex];

            if (isDeleting) {
                typedEl.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 40;
            } else {
                typedEl.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 80;
            }

            if (!isDeleting && charIndex === currentPhrase.length) {
                typeSpeed = 2000; // pause at end
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typeSpeed = 400;
            }

            setTimeout(typeEffect, typeSpeed);
        }

        setTimeout(typeEffect, 1500);
    }

    // ─────────────────────────────────────────────
    // 4. COUNTER ANIMATION (hero stats)
    // ─────────────────────────────────────────────
    function animateCounters() {
        const counters = document.querySelectorAll('.stat-number');
        let allDone = true;

        counters.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-target'));
            const current = parseFloat(counter.textContent);
            
            if (isNaN(current) || current < target) {
                allDone = false;
                const isFloat = target % 1 !== 0;
                const startVal = isFloat ? 0 : 0;
                let currentVal = isNaN(current) ? startVal : current;
                const step = isFloat ? (target - currentVal) / 25 : Math.ceil((target - currentVal) / 25);
                let next = currentVal + step;
                if (next > target) next = target;
                counter.textContent = isFloat ? next.toFixed(1) : Math.round(next);
            } else {
                counter.textContent = target % 1 !== 0 ? target.toFixed(1) : target;
            }
        });

        if (!allDone) {
            requestAnimationFrame(() => setTimeout(animateCounters, 30));
        }
    }

    // ─────────────────────────────────────────────
    // 5. BOOK ANIMATION ON SCROLL
    // ─────────────────────────────────────────────
    const book = document.getElementById('book');
    const bookSec = document.getElementById('book-section');
    let bookHasOpened = false;

    function checkBookVisibility() {
        if (!book || !bookSec || bookHasOpened) return;
        const rect = bookSec.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        if (rect.top < windowHeight * 0.72) {
            bookHasOpened = true;
            book.classList.add('open');
        }
    }

    // ─────────────────────────────────────────────
    // 6. SKILL BARS ANIMATION
    // ─────────────────────────────────────────────
    function animateSkillBars() {
        const fills = document.querySelectorAll('.skill-fill');
        fills.forEach(fill => {
            const width = fill.getAttribute('data-width');
            if (width) {
                fill.style.width = width + '%';
            }
        });
    }

    let skillsAnimated = false;
    function checkSkillsVisibility() {
        if (skillsAnimated) return;
        const skillsSection = document.querySelector('.skills-section');
        if (!skillsSection) return;
        const rect = skillsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.8) {
            skillsAnimated = true;
            animateSkillBars();
        }
    }

    // ─────────────────────────────────────────────
    // 7. SIDE NAV ACTIVE DOT
    // ─────────────────────────────────────────────
    function updateActiveNav() {
        const dots = document.querySelectorAll('.nav-dot');
        const sections = ['hero', 'book-section', 'skills-section', 'projects-section', 'contact-section'];
        let currentSection = '';

        sections.forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                const rect = el.getBoundingClientRect();
                if (rect.top <= window.innerHeight * 0.3 && rect.bottom >= window.innerHeight * 0.3) {
                    currentSection = id;
                }
            }
        });

        dots.forEach(dot => {
            dot.classList.remove('active');
            if (dot.getAttribute('data-section') === currentSection) {
                dot.classList.add('active');
            }
        });
    }

    // ─────────────────────────────────────────────
    // 8. BACK TO TOP BUTTON
    // ─────────────────────────────────────────────
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 600) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ─────────────────────────────────────────────
    // 9. SCROLL INDICATOR CLICK
    // ─────────────────────────────────────────────
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator && bookSec) {
        scrollIndicator.addEventListener('click', () => {
            bookSec.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // ─────────────────────────────────────────────
    // 10. PARALLAX FOR BOOK PAGES
    // ─────────────────────────────────────────────
    function handleBookParallax() {
        if (!book || !bookHasOpened) return;
        const bookRect = bookSec.getBoundingClientRect();
        const bookVisible = bookRect.top < window.innerHeight && bookRect.bottom > 0;
        if (!bookVisible) return;

        const relativeScroll = Math.max(0, Math.min(1, (bookRect.top * -1 + window.innerHeight * 0.3) / bookSec.offsetHeight));
        const rotationExtra = (relativeScroll - 0.5) * 6;

        const pageLeft = document.getElementById('pageLeft');
        const pageRight = document.getElementById('pageRight');
        if (pageLeft) pageLeft.style.transform = `rotateY(${-30 + rotationExtra * 0.2}deg)`;
        if (pageRight) pageRight.style.transform = `rotateY(${30 - rotationExtra * 0.2}deg)`;
    }

    // ─────────────────────────────────────────────
    // 11. SCROLL EVENT LISTENER (combined)
    // ─────────────────────────────────────────────
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                checkBookVisibility();
                checkSkillsVisibility();
                updateActiveNav();
                handleBookParallax();
                ticking = false;
            });
            ticking = true;
        }
    });

    // ─────────────────────────────────────────────
    // 12. INIT ON LOAD
    // ─────────────────────────────────────────────
    function initOnLoad() {
        // Start counters after a delay
        setTimeout(animateCounters, 2000);

        // Check initial visibility
        checkBookVisibility();
        checkSkillsVisibility();
        updateActiveNav();

        // Initialize AOS if available
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 800,
                once: true,
                offset: 100,
                easing: 'ease-out-cubic'
            });
        }
    }

    if (document.readyState === 'complete') {
        initOnLoad();
    } else {
        window.addEventListener('load', initOnLoad);
    }

})();
