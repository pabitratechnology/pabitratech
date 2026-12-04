/* ==========================================================================
   PABITRA TECHNOLOGY — PHASE 1: UI ENHANCEMENTS (JS/ui.js)
   Handles:
   1. Dark / Light Theme Toggle (persisted in localStorage)
   2. Short Branded Preloader (< 1.2s, skipped on repeat visits)
   3. Top Scroll-Progress Bar (#pt-top-progress-bar)
   4. Lenis Smooth Scroll (compatible with main.js anchor scrolling)
   ========================================================================== */

(function () {
    'use strict';

    const THEME_STORAGE_KEY = 'pt_theme';
    const VISITED_STORAGE_KEY = 'pt_visited';
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ── 1. Dark / Light Theme Toggle ─────────────────────────────────────────
    function applyTheme(theme) {
        const root = document.documentElement;
        if (theme === 'light') {
            root.setAttribute('data-theme', 'light');
        } else {
            root.removeAttribute('data-theme');
        }

        // Update all toggle buttons (desktop + mobile if present)
        document.querySelectorAll('.theme-toggle-btn').forEach(function (btn) {
            const isLight = theme === 'light';
            btn.setAttribute('aria-pressed', String(isLight));
            btn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
            btn.setAttribute('title', isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode');
            const icon = btn.querySelector('i');
            if (icon) {
                icon.className = isLight ? 'fas fa-moon' : 'fas fa-sun';
            }
        });
    }

    function initThemeToggle() {
        let savedTheme = 'dark';
        try {
            savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || 'dark';
        } catch (e) {
            savedTheme = 'dark';
        }
        applyTheme(savedTheme);

        document.querySelectorAll('.theme-toggle-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
                const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
                const next = current === 'light' ? 'dark' : 'light';
                applyTheme(next);
                try {
                    localStorage.setItem(THEME_STORAGE_KEY, next);
                } catch (e) {
                    // Ignore storage errors in private mode
                }
            });
        });
    }

    // ── 2. Short Branded Preloader (< 1.2s, skipped on repeat visits) ────────
    function initPreloader() {
        const preloader = document.getElementById('pt-preloader');
        if (!preloader) return;

        let alreadyVisited = false;
        try {
            alreadyVisited = sessionStorage.getItem(VISITED_STORAGE_KEY) === '1';
        } catch (e) {
            alreadyVisited = false;
        }

        const hidePreloader = function () {
            preloader.classList.add('is-hidden');
            setTimeout(function () {
                if (preloader.parentNode) preloader.parentNode.removeChild(preloader);
            }, 400);
        };

        if (alreadyVisited || prefersReducedMotion || window.innerWidth < 992) {
            preloader.style.display = 'none';
            if (preloader.parentNode) preloader.parentNode.removeChild(preloader);
            return;
        }

        try {
            sessionStorage.setItem(VISITED_STORAGE_KEY, '1');
        } catch (e) {
            // Ignore storage errors
        }

        // Hide quickly (300ms max) so it never delays LCP
        setTimeout(hidePreloader, 300);
    }

    // ── 3. Top Scroll-Progress Bar ───────────────────────────────────────────
    function initTopProgressBar() {
        const bar = document.getElementById('pt-top-progress-bar');
        if (!bar) return;

        const updateBar = function () {
            const doc = document.documentElement;
            const maxScroll = doc.scrollHeight - doc.clientHeight;
            const pct = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
            bar.style.width = pct.toFixed(2) + '%';
        };

        window.addEventListener('scroll', updateBar, { passive: true });
        window.addEventListener('resize', updateBar, { passive: true });
        updateBar();
    }

    // ── 4. Lenis Smooth Scroll (Integrates with main.js anchors) ─────────────
    function initLenis() {
        if (prefersReducedMotion || typeof window.Lenis === 'undefined') return;

        const lenis = new window.Lenis({
            duration: 1.05,
            easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
            smoothWheel: true,
            touchMultiplier: 1.5
        });

        // Expose globally so other scripts (or Phase 2 GSAP) can sync with it
        window.ptLenis = lenis;

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);

        // Route same-page anchor clicks through Lenis (capture phase so it works
        // cleanly alongside main.js without breaking Bootstrap accordion/tabs)
        document.addEventListener('click', function (e) {
            const anchor = e.target.closest('a[href^="#"]');
            if (!anchor) return;
            const href = anchor.getAttribute('href');
            if (!href || href === '#' || href.startsWith('#faqCollapse') || href.startsWith('#navbar')) return;

            const target = document.querySelector(href);
            if (!target) return;

            e.preventDefault();
            e.stopImmediatePropagation();
            const header = document.getElementById('siteHeader') || document.querySelector('.header-sticky');
            const offset = header ? -(header.offsetHeight + 16) : -86;
            lenis.scrollTo(target, { offset: offset });
        }, true);
    }

    // ── 5. "Websites We Have Designed and Built" Carousel ────────────────────
    function initWorkCarousel() {
        const grid = document.getElementById('ptWorkCarouselGrid');
        const prevBtn = document.getElementById('ptWorkPrev');
        const nextBtn = document.getElementById('ptWorkNext');
        const statusEl = document.getElementById('ptWorkStatus');
        if (!grid || !prevBtn || !nextBtn) return;

        const items = Array.from(grid.children);
        if (!items.length) return;

        let page = 0;
        function perPage() {
            if (window.innerWidth >= 992) return 3;
            if (window.innerWidth >= 768) return 2;
            return 1;
        }

        function render() {
            const count = perPage();
            const totalPages = Math.max(1, Math.ceil(items.length / count));
            if (page >= totalPages) page = 0;
            if (page < 0) page = totalPages - 1;

            const start = page * count;
            const end = start + count;
            items.forEach(function (el, idx) {
                el.style.display = (idx >= start && idx < end) ? '' : 'none';
            });
            if (statusEl) {
                statusEl.textContent = (page + 1) + ' / ' + totalPages;
            }
        }

        prevBtn.addEventListener('click', function () { page--; render(); });
        nextBtn.addEventListener('click', function () { page++; render(); });
        window.addEventListener('resize', render, { passive: true });
        render();
    }

    // ── 6. Button Click Ripple (Respects reduced motion) ─────────────────────
    function initButtonRipple() {
        if (prefersReducedMotion) return;
        document.addEventListener('click', function (e) {
            const btn = e.target.closest('.pt-btn, .btn-cta-accent');
            if (!btn) return;
            const rect = btn.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const ripple = document.createElement('span');
            ripple.className = 'pt-ripple';
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
            ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
            btn.appendChild(ripple);
            setTimeout(function () { if (ripple.parentNode) ripple.parentNode.removeChild(ripple); }, 600);
        });
    }

    // ── Initialize on DOMContentLoaded ───────────────────────────────────────
    document.addEventListener('DOMContentLoaded', function () {
        if (typeof window.AOS === 'undefined') {
            document.documentElement.classList.add('no-aos');
        }
        initPreloader();
        initThemeToggle();
        initTopProgressBar();
        initLenis();
        initWorkCarousel();
        initButtonRipple();
    });
})();
