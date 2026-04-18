/* ===========================
   KARINA SHIMADA MEMORIAL
   JavaScript — Interactions
   =========================== */

document.addEventListener('DOMContentLoaded', () => {

    // ===========================
    // PARTICLES BACKGROUND
    // ===========================
    const particlesContainer = document.getElementById('particles-container');

    function createParticle() {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        const size = Math.random() * 4 + 2;
        const colors = [
            'rgba(201, 168, 76, 0.4)',
            'rgba(184, 169, 201, 0.3)',
            'rgba(212, 160, 160, 0.3)',
            'rgba(255, 255, 255, 0.2)',
        ];
        const color = colors[Math.floor(Math.random() * colors.length)];

        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.background = color;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';

        particlesContainer.appendChild(particle);

        // Remove particle after animation ends to prevent DOM bloat
        const duration = parseFloat(particle.style.animationDuration) * 1000;
        const delay = parseFloat(particle.style.animationDelay) * 1000;
        setTimeout(() => {
            particle.remove();
            createParticle(); // Recreate for continuous effect
        }, duration + delay);
    }

    // Create initial particles
    for (let i = 0; i < 25; i++) {
        createParticle();
    }

    // ===========================
    // NAVIGATION
    // ===========================
    const nav = document.getElementById('main-nav');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navLinksAnchors = document.querySelectorAll('.nav-links a');

    // Scroll behavior for nav
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        if (scrollY > 80) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        lastScroll = scrollY;
    });

    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    // Close mobile menu on link click
    navLinksAnchors.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });

    // Close mobile menu on outside click
    document.addEventListener('click', (e) => {
        if (!nav.contains(e.target) && navLinks.classList.contains('open')) {
            navToggle.classList.remove('active');
            navLinks.classList.remove('open');
        }
    });

    // ===========================
    // SCROLL ANIMATIONS (Intersection Observer)
    // ===========================
    const animatedElements = document.querySelectorAll('[data-animate]');

    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Staggered delay for sibling elements
                const siblings = entry.target.parentElement.querySelectorAll('[data-animate]');
                let delay = 0;
                siblings.forEach((sibling, i) => {
                    if (sibling === entry.target) {
                        delay = i * 150;
                    }
                });

                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => observer.observe(el));

    // ===========================
    // BIBLE VERSES CAROUSEL
    // ===========================
    const verseCards = document.querySelectorAll('.verse-card');
    const dotsContainer = document.getElementById('verses-dots');
    const prevBtn = document.getElementById('verse-prev');
    const nextBtn = document.getElementById('verse-next');
    let currentVerse = 0;
    let verseAutoplayInterval;

    // Create dots
    verseCards.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('verse-dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToVerse(index));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.verse-dot');

    function goToVerse(index) {
        if (index === currentVerse) return;

        const direction = index > currentVerse ? 'left' : 'right';

        // Remove active from current
        verseCards[currentVerse].classList.remove('active');
        if (direction === 'left') {
            verseCards[currentVerse].classList.add('exit-left');
        }
        dots[currentVerse].classList.remove('active');

        // Clean up exit class after transition
        const prevIndex = currentVerse;
        setTimeout(() => {
            verseCards[prevIndex].classList.remove('exit-left');
        }, 600);

        currentVerse = index;

        // Activate new verse
        verseCards[currentVerse].classList.add('active');
        dots[currentVerse].classList.add('active');

        // Reset autoplay
        resetAutoplay();
    }

    function nextVerse() {
        const next = (currentVerse + 1) % verseCards.length;
        goToVerse(next);
    }

    function prevVerse() {
        const prev = (currentVerse - 1 + verseCards.length) % verseCards.length;
        goToVerse(prev);
    }

    nextBtn.addEventListener('click', nextVerse);
    prevBtn.addEventListener('click', prevVerse);

    // Autoplay verses
    function startAutoplay() {
        verseAutoplayInterval = setInterval(nextVerse, 7000);
    }

    function resetAutoplay() {
        clearInterval(verseAutoplayInterval);
        startAutoplay();
    }

    startAutoplay();

    // Pause autoplay on hover
    const carousel = document.getElementById('verses-carousel');
    carousel.addEventListener('mouseenter', () => clearInterval(verseAutoplayInterval));
    carousel.addEventListener('mouseleave', startAutoplay);

    // Touch / Swipe support for verses
    let touchStartX = 0;
    let touchEndX = 0;

    carousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    carousel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                nextVerse();
            } else {
                prevVerse();
            }
        }
    }

    // ===========================
    // SMOOTH SCROLL FOR NAV LINKS
    // ===========================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===========================
    // HERO PARALLAX EFFECT
    // ===========================
    const heroImg = document.getElementById('hero-img');
    
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const heroHeight = document.getElementById('hero').offsetHeight;
        
        if (scrollY < heroHeight) {
            const parallax = scrollY * 0.3;
            heroImg.style.transform = `scale(${1 + scrollY * 0.0001}) translateY(${parallax}px)`;
        }
    });

    // ===========================
    // KEYBOARD NAVIGATION
    // ===========================
    document.addEventListener('keydown', (e) => {
        // Only when verses section is in view
        const versesSection = document.getElementById('versiculos');
        const rect = versesSection.getBoundingClientRect();
        const isInView = rect.top < window.innerHeight && rect.bottom > 0;

        if (isInView) {
            if (e.key === 'ArrowLeft') {
                prevVerse();
            } else if (e.key === 'ArrowRight') {
                nextVerse();
            }
        }
    });

    // ===========================
    // PAGE VISIBILITY API
    // Stop animations when tab is not active
    // ===========================
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            clearInterval(verseAutoplayInterval);
        } else {
            startAutoplay();
        }
    });

    console.log('🕊️ Em memória de Karina Shimada (1973–2026)');
    console.log('💖 Mãe, tia e amiga — para sempre em nossos corações.');
});
