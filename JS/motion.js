/* ==========================================================================
   PABITRA TECHNOLOGY — PHASE 2: MOTION, GSAP & MICRO-INTERACTIONS (JS/motion.js)
   Handles:
   1. GSAP + ScrollTrigger (text reveals, staggered cards, process timeline)
   2. 3D Card Tilt + Glare (desktop fine-pointer only)
   3. Magnetic Buttons (desktop fine-pointer only)
   4. Custom Cursor (desktop fine-pointer only)
   Respects prefers-reduced-motion.
   ========================================================================== */

(function () {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (prefersReducedMotion) return;

    // ── 1. GSAP + ScrollTrigger Animations (Desktop only to protect mobile TBT) ──
    const GSAP_CDN = 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js';
    const ST_CDN = 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js';

    function loadScript(src) {
        return new Promise(function (resolve, reject) {
            const s = document.createElement('script');
            s.src = src;
            s.async = true;
            s.onload = resolve;
            s.onerror = reject;
            document.head.appendChild(s);
        });
    }

    function initGsapAnimations() {
        if (window.innerWidth < 992) return;
        const boot = function () {
            if (typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') return;

            const gsap = window.gsap;
            const ScrollTrigger = window.ScrollTrigger;
            gsap.registerPlugin(ScrollTrigger);

            // Sync ScrollTrigger with Lenis if initialized
            if (window.ptLenis && typeof window.ptLenis.on === 'function') {
                window.ptLenis.on('scroll', ScrollTrigger.update);
            }

            // Section heading reveals (transform-only so content is never stuck at opacity: 0)
            gsap.utils.toArray('.section-header h2, .section-header .lead').forEach(function (el) {
                gsap.from(el, {
                    y: 20,
                    duration: 0.65,
                    ease: 'power3.out',
                    clearProps: 'transform',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 92%',
                        once: true
                    }
                });
            });

            // Staggered card entrances per grid row
            const cardSelectors = '.service-card-v2, .why-card, .portfolio-card, .blog-card, .stat-item';
            gsap.utils.toArray('section').forEach(function (sec) {
                const cards = sec.querySelectorAll(cardSelectors);
                if (!cards.length) return;
                gsap.from(cards, {
                    y: 22,
                    duration: 0.55,
                    stagger: 0.06,
                    ease: 'power2.out',
                    clearProps: 'transform',
                    scrollTrigger: {
                        trigger: sec,
                        start: 'top 90%',
                        once: true
                    }
                });
            });

            // Process section timeline reveal (#process)
            const processSection = document.getElementById('process');
            if (processSection) {
                const steps = processSection.querySelectorAll('.process-step, .card, .col-md-3, .col-lg-3');
                if (steps.length) {
                    gsap.from(steps, {
                        y: 22,
                        duration: 0.55,
                        stagger: 0.1,
                        ease: 'power2.out',
                        clearProps: 'transform',
                        scrollTrigger: {
                            trigger: processSection,
                            start: 'top 88%',
                            once: true
                        }
                    });
                }
            }

            window.addEventListener('load', function () {
                ScrollTrigger.refresh();
            }, { once: true });
        };

        if (window.gsap && window.ScrollTrigger) {
            boot();
        } else {
            loadScript(GSAP_CDN).then(function () { return loadScript(ST_CDN); }).then(boot).catch(function () {});
        }
    }

    // ── 2. 3D Tilt + Glare on Service & Portfolio Cards ──────────────────────
    function initCardTilt() {
        if (!isFinePointer) return;

        const cards = document.querySelectorAll('.service-card-v2, .portfolio-card, .why-card');
        cards.forEach(function (card) {
            card.classList.add('pt-tilt-card');

            let glare = card.querySelector('.pt-tilt-glare');
            if (!glare) {
                glare = document.createElement('div');
                glare.className = 'pt-tilt-glare';
                glare.setAttribute('aria-hidden', 'true');
                card.appendChild(glare);
            }

            card.addEventListener('mousemove', function (e) {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const cx = rect.width / 2;
                const cy = rect.height / 2;
                const rotateX = ((y - cy) / cy) * -5.5;
                const rotateY = ((x - cx) / cx) * 5.5;

                card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
                glare.style.opacity = '1';
                glare.style.background = `radial-gradient(circle at ${(x / rect.width) * 100}% ${(y / rect.height) * 100}%, rgba(0, 196, 255, 0.22), transparent 60%)`;
            });

            card.addEventListener('mouseleave', function () {
                card.style.transform = '';
                glare.style.opacity = '0';
            });
        });
    }

    // ── 3. Magnetic Buttons ──────────────────────────────────────────────────
    function initMagneticButtons() {
        if (!isFinePointer) return;

        const buttons = document.querySelectorAll('.btn-cta-accent, .btn-get-quote, .btn-contact, .hero-buttons .btn');
        buttons.forEach(function (btn) {
            btn.addEventListener('mousemove', function (e) {
                const rect = btn.getBoundingClientRect();
                const dx = (e.clientX - rect.left - rect.width / 2) * 0.18;
                const dy = (e.clientY - rect.top - rect.height / 2) * 0.18;
                btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
            });
            btn.addEventListener('mouseleave', function () {
                btn.style.transform = '';
            });
        });
    }

    // ── 4. Custom Cursor (Desktop Fine-Pointer Only) ─────────────────────────
    function initCustomCursor() {
        if (!isFinePointer || window.innerWidth < 992) return;

        const cursor = document.createElement('div');
        cursor.id = 'pt-cursor';
        cursor.setAttribute('aria-hidden', 'true');
        document.body.appendChild(cursor);

        let cx = -100;
        let cy = -100;
        let tx = -100;
        let ty = -100;
        let active = false;

        document.addEventListener('mousemove', function (e) {
            tx = e.clientX;
            ty = e.clientY;
            if (!active) {
                active = true;
                cursor.classList.add('is-visible');
            }
        }, { passive: true });

        document.addEventListener('mouseleave', function () {
            active = false;
            cursor.classList.remove('is-visible');
        });

        document.addEventListener('mouseover', function (e) {
            if (e.target.closest('a, button, input, select, textarea, .service-card-v2, .portfolio-card')) {
                cursor.classList.add('is-hover');
            }
        });
        document.addEventListener('mouseout', function (e) {
            if (e.target.closest('a, button, input, select, textarea, .service-card-v2, .portfolio-card')) {
                cursor.classList.remove('is-hover');
            }
        });

        function loop() {
            cx += (tx - cx) * 0.22;
            cy += (ty - cy) * 0.22;
            cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
            requestAnimationFrame(loop);
        }
        requestAnimationFrame(loop);
    }

    // ── Initialize on DOMContentLoaded ───────────────────────────────────────
    document.addEventListener('DOMContentLoaded', function () {
        initGsapAnimations();
        initCardTilt();
        initMagneticButtons();
        initCustomCursor();
    });
})();
