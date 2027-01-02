/* ==========================================================================
   PABITRA TECHNOLOGY — UI COMPONENTS LOGIC
   Manages top bar sticky states, active link highlighting, country dropdowns,
   mobile mega-menu clicks, scroll indicators, and Free Website Audit modal.
   ========================================================================== */

(function () {
    'use strict';

    // ── 1. Sticky Header & Scroll Effects ────────────────────────────────────
    function initHeaderScroll() {
        const header = document.getElementById('siteHeader');
        if (!header) return;

        const onScroll = () => {
            header.classList.toggle('scrolled', window.scrollY > 60);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll(); // Run immediately
    }

    // ── 2. Active Navigation Highlight ───────────────────────────────────────
    function initActiveLinks() {
        const currentFile = window.location.pathname.split('/').pop() || 'index.html';

        document.querySelectorAll('.nav-link-custom').forEach(link => {
            const href = (link.getAttribute('href') || '').split('/').pop();
            if (href === currentFile) {
                link.classList.add('active');
                // If it's inside a mega menu, mark the parent Services link active too
                const parentDropdown = link.closest('.mega-dropdown');
                if (parentDropdown) {
                    parentDropdown.querySelector('.nav-link-custom')?.classList.add('active');
                }
            }
        });
    }

    // ── 3. Country Dropdown Handler ──────────────────────────────────────────
    function initCountrySelector() {
        const countryBtn = document.getElementById('countryBtn');
        const countryDropdown = document.getElementById('countryDropdown');
        const mobileCountryBtn = document.getElementById('mobileCountryBtn');
        const mobileCountryDropdown = document.getElementById('mobileCountryDropdown');

        if (countryBtn && countryDropdown) {
            countryBtn.addEventListener('click', function (e) {
                e.stopPropagation();
                countryDropdown.classList.toggle('open');
                if (mobileCountryDropdown) mobileCountryDropdown.classList.remove('open');
            });
        }

        if (mobileCountryBtn && mobileCountryDropdown) {
            mobileCountryBtn.addEventListener('click', function (e) {
                e.stopPropagation();
                mobileCountryDropdown.classList.toggle('open');
                if (countryDropdown) countryDropdown.classList.remove('open');
            });
        }

        // Handle country option selection across ALL country selector instances (desktop & mobile)
        const opts = document.querySelectorAll('.country-dropdown .country-opt, .mobile-country-dropdown .country-opt');
        opts.forEach(function (opt) {
            opt.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();

                const flag = this.dataset.flag;
                const code = this.dataset.code;
                const newPhone = this.dataset.fullphone || "+91 8926256472";
                const cleanPhone = newPhone.replace(/[\s()\-]/g, '');

                // 1. Update Desktop Selector Button if visible/active
                if (countryBtn) {
                    const flagEl = countryBtn.querySelector('.flag-icon');
                    const codeEl = countryBtn.querySelector('.country-code');
                    if (flagEl) flagEl.textContent = flag;
                    if (codeEl) codeEl.textContent = code;
                }

                // 2. Update Mobile Selector Button if visible/active
                if (mobileCountryBtn) {
                    const flagEl = mobileCountryBtn.querySelector('.flag-icon');
                    const textEl = mobileCountryBtn.querySelector('.country-name-selected');
                    if (flagEl) flagEl.textContent = flag;
                    if (textEl) textEl.textContent = this.textContent.trim();
                }

                // 3. Update all dynamic phone links & texts site-wide
                document.querySelectorAll('.dynamic-phone-link').forEach(link => {
                    link.setAttribute('href', 'tel:' + cleanPhone);
                });
                document.querySelectorAll('.dynamic-phone-text').forEach(textEl => {
                    textEl.textContent = newPhone;
                });

                // 4. Sync dropdown active selection classes across BOTH selectors
                document.querySelectorAll('.country-dropdown .country-opt, .mobile-country-dropdown .country-opt').forEach(o => {
                    if (o.dataset.code === code) {
                        o.classList.add('active');
                    } else {
                        o.classList.remove('active');
                    }
                });

                // 5. Close both dropdown overlays
                if (countryDropdown) countryDropdown.classList.remove('open');
                if (mobileCountryDropdown) mobileCountryDropdown.classList.remove('open');
            });
        });

        // Close dropdowns when clicking outside
        document.addEventListener('click', function () {
            if (countryDropdown) countryDropdown.classList.remove('open');
            if (mobileCountryDropdown) mobileCountryDropdown.classList.remove('open');
        });
    }

    // ── 4. Mobile Menu & Accordion Toggles ────────────────────────────────────
    function initMobileDropdowns() {
        const toggler = document.getElementById('hamburgerBtn');
        if (toggler) {
            const collapseEl = document.getElementById('navbarMain');
            if (collapseEl) {
                collapseEl.addEventListener('show.bs.collapse', () => toggler.setAttribute('aria-expanded', 'true'));
                collapseEl.addEventListener('hide.bs.collapse', () => toggler.setAttribute('aria-expanded', 'false'));
            }
        }

        // Tap to toggle simple dropdowns & mega menu on mobile (< 1200px)
        document.querySelectorAll('.simple-dropdown > .nav-link-custom, .mega-dropdown > .nav-link-custom').forEach(function (link) {
            link.addEventListener('click', function (e) {
                const parent = this.closest('.nav-item');
                if (!parent) return;

                if (window.innerWidth < 1200) {
                    e.preventDefault();
                    const isOpen = parent.classList.contains('open');
                    document.querySelectorAll('.nav-item.open').forEach(i => i.classList.remove('open'));
                    if (!isOpen) parent.classList.add('open');
                }
            });
        });

        // Desktop hover-intent for smooth dropdown & mega-menu interaction (>= 1200px)
        const desktopDropdowns = document.querySelectorAll('#mainNavbar .simple-dropdown, #mainNavbar .mega-dropdown');
        desktopDropdowns.forEach(function (item) {
            let closeTimer = null;
            item.addEventListener('mouseenter', function () {
                if (window.innerWidth < 1200) return;
                clearTimeout(closeTimer);
                desktopDropdowns.forEach(other => {
                    if (other !== item) other.classList.remove('open');
                });
                item.classList.add('open');
            });
            item.addEventListener('mouseleave', function () {
                if (window.innerWidth < 1200) return;
                closeTimer = setTimeout(function () {
                    item.classList.remove('open');
                }, 180);
            });
        });

        document.addEventListener('click', function (e) {
            if (!e.target.closest('#mainNavbar .simple-dropdown, #mainNavbar .mega-dropdown')) {
                document.querySelectorAll('#mainNavbar .nav-item.open').forEach(i => i.classList.remove('open'));
            }
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                document.querySelectorAll('#mainNavbar .nav-item.open').forEach(i => i.classList.remove('open'));
            }
        });
    }

    // ── 5. Free Website Audit Modal Form ─────────────────────────────────────
    function initAuditModal() {
        const overlay = document.getElementById('auditModalOverlay');
        const closeBtn = document.getElementById('auditModalClose');
        const auditForm = document.getElementById('auditForm');

        function openAudit() {
            if (overlay) overlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Stop background scroll
        }

        function closeAudit() {
            if (overlay) overlay.classList.remove('active');
            document.body.style.overflow = ''; // Restore background scroll
        }

        // Wire up all click targets that open the modal
        const triggers = ['openAuditModal', 'openAuditModalMobile', 'megaAuditBtn', 'navAuditBtn', 'openAuditModalHero'];
        triggers.forEach(id => {
            const el = document.getElementById(id);
            if (el) el.addEventListener('click', openAudit);
        });

        if (closeBtn) closeBtn.addEventListener('click', closeAudit);
        if (overlay) {
            overlay.addEventListener('click', function (e) {
                if (e.target === overlay) closeAudit();
            });
        }

        // Close on Escape key
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') closeAudit();
        });

        // Formspree / Web3Forms submission handler with improved UX + accessibility
        if (auditForm) {
            // ensure a messages container exists for consistent feedback
            let messagesEl = auditForm.querySelector('.audit-messages');
            if (!messagesEl) {
                messagesEl = document.createElement('div');
                messagesEl.className = 'audit-messages mt-3';
                const disclaimer = auditForm.querySelector('.audit-disclaimer');
                if (disclaimer) {
                    auditForm.insertBefore(messagesEl, disclaimer);
                } else {
                    auditForm.appendChild(messagesEl);
                }
            }

            auditForm.addEventListener('submit', async function (e) {
                e.preventDefault();

                if (!this.checkValidity()) {
                    this.classList.add('was-validated');
                    messagesEl.innerHTML = `<div class="alert alert-warning small p-2" role="alert">Please complete all required fields before submitting.</div>`;
                    messagesEl.setAttribute('aria-live', 'polite');
                    try { messagesEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (err) { }
                    return;
                }

                const payload = Object.fromEntries(new FormData(this).entries());
                payload.formType = 'Free Website Audit';
                payload.pageUrl = window.location.href;

                const btn = this.querySelector('.audit-submit-btn');
                const origHtml = btn ? btn.innerHTML : 'Sending...';

                if (btn) {
                    btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2" aria-hidden="true"></i>Sending Request...';
                    btn.disabled = true;
                    btn.setAttribute('aria-disabled', 'true');
                }

                messagesEl.innerHTML = '';
                messagesEl.removeAttribute('role');

                const result = await window.PTSubmitForm(payload);
                window.PTRenderFormSummary(messagesEl, payload, result, { isModal: true });
                messagesEl.setAttribute('aria-live', 'polite');
                try { messagesEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (err) { }

                if (result.ok) {
                    this.reset();
                    this.classList.remove('was-validated');
                    this.querySelectorAll('.audit-form-group, .audit-submit-btn, .audit-disclaimer').forEach(el => {
                        el.style.display = 'none';
                    });
                    const resetHandler = () => {
                        this.querySelectorAll('.audit-form-group, .audit-submit-btn, .audit-disclaimer').forEach(el => {
                            el.style.display = '';
                        });
                        messagesEl.innerHTML = '';
                    };
                    const againBtn = messagesEl.querySelector('.pt-again-btn');
                    if (againBtn) againBtn.addEventListener('click', resetHandler);
                    const doneBtn = messagesEl.querySelector('.pt-done-btn');
                    if (doneBtn) doneBtn.addEventListener('click', () => { closeAudit(); setTimeout(resetHandler, 300); });
                }
                if (btn) {
                    btn.innerHTML = origHtml;
                    btn.disabled = false;
                    btn.removeAttribute('aria-disabled');
                }
            });
        }
    }

    // ── Shared Form Submission + Clear Summary Card (Local Node + GitHub Pages) ──
    function escHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function formatPlainSummary(payload) {
        const lines = [`*${payload.formType || 'Website Inquiry'}* — Pabitra Technology`];
        Object.entries(payload).forEach(([k, v]) => {
            if (k === 'formType' || !v || !String(v).trim()) return;
            const label = k.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
            lines.push(`${label}: ${String(v).trim()}`);
        });
        return lines.join('\n');
    }

    window.PTSubmitForm = async function (payload) {
        const isLocalhost = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
        const backendBase = window.PT_BACKEND_URL || (isLocalhost ? 'http://localhost:4100' : 'https://api.pabitratechnology.com');
        const endpoints = [];
        if (window.PT_MAIL_ENDPOINT) {
            endpoints.push({ url: window.PT_MAIL_ENDPOINT, type: 'node' });
        }
        endpoints.push({ url: `${backendBase}/api/leads`, type: 'backend' });
        if (isLocalhost && location.port === '8080') {
            endpoints.push({ url: '/api/send-mail', type: 'node' });
        }
        // Fallback: zero-backend FormSubmit AJAX -> analyticspabitratech@gmail.com
        endpoints.push({ url: 'https://formsubmit.co/ajax/analyticspabitratech@gmail.com', type: 'formsubmit' });

        for (const ep of endpoints) {
            try {
                const bodyObj = ep.type === 'formsubmit'
                    ? {
                        ...payload,
                        _subject: `[Pabitra Tech] ${payload.formType || 'Website Inquiry'}${payload.name ? ' — ' + payload.name : ''}`,
                        _template: 'table',
                        _captcha: 'false'
                    }
                    : { ...payload, source: payload.formType || payload.source || 'Website Form' };

                let fetchOpts;
                if (ep.type === 'formsubmit') {
                    // Use FormData without Content-Type: application/json to avoid CORS OPTIONS preflight
                    const fd = new FormData();
                    Object.entries(bodyObj).forEach(([k, v]) => {
                        if (v !== undefined && v !== null) fd.append(k, String(v));
                    });
                    fetchOpts = {
                        method: 'POST',
                        headers: { 'Accept': 'application/json' },
                        body: fd
                    };
                } else {
                    fetchOpts = {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                        body: JSON.stringify(bodyObj)
                    };
                }

                const res = await fetch(ep.url, fetchOpts);
                const data = await res.json().catch(() => ({}));
                if (res.ok && (data.ok || data.success === 'true' || data.success === true)) {
                    return { ok: true, via: ep.type, data };
                }
            } catch (err) {
                console.warn('Endpoint failed, trying next:', ep.url, err);
            }
        }
        return { ok: false, via: 'offline' };
    };

    window.PTRenderFormSummary = function (container, payload, result, opts) {
        if (!container) return;
        const isModal = !!(opts && opts.isModal);
        const ignored = new Set(['formType', 'access_key', '_gotcha', 'subject', 'from_name', 'pageUrl']);
        const itemsHtml = Object.entries(payload)
            .filter(([k, v]) => !ignored.has(k) && v !== undefined && String(v).trim() !== '')
            .map(([k, v]) => {
                const label = k.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
                return `<div class="d-flex justify-content-between align-items-baseline gap-3 py-1 border-bottom" style="border-color:rgba(255,255,255,0.08)!important;"><span class="small" style="color:#8fb3d9;white-space:nowrap;">${escHtml(label)}</span><span class="small text-end text-light" style="overflow-wrap:anywhere;">${escHtml(v)}</span></div>`;
            })
            .join('');

        const plain = formatPlainSummary(payload);
        const waUrl = `https://wa.me/918926256472?text=${encodeURIComponent(plain)}`;
        const mailtoUrl = `mailto:analyticspabitratech@gmail.com?subject=${encodeURIComponent('[Pabitra Tech] ' + (payload.formType || 'Inquiry'))}&body=${encodeURIComponent(plain)}`;

        const headerHtml = result.ok
            ? `<div class="text-center mb-3"><div class="d-inline-flex align-items-center justify-content-center rounded-circle mb-2" style="width:46px;height:46px;background:rgba(37,211,102,0.16);color:#25d366;font-size:1.3rem;"><i class="fas fa-check"></i></div><h5 class="h6 fw-bold text-light mb-1">Request Sent Successfully!</h5><p class="small mb-0" style="color:#9ec5fe;">We will get back to you within 24 hours.</p></div>`
            : `<div class="text-center mb-3"><div class="d-inline-flex align-items-center justify-content-center rounded-circle mb-2" style="width:46px;height:46px;background:rgba(255,193,7,0.16);color:#ffc107;font-size:1.3rem;"><i class="fas fa-paper-plane"></i></div><h5 class="h6 fw-bold text-light mb-1">Ready to Send</h5><p class="small mb-0" style="color:#9ec5fe;">Tap below to send your details instantly via WhatsApp or Email.</p></div>`;

        container.innerHTML = `
            <div class="p-3 rounded-3 border" style="background:rgba(12,30,56,0.95);border-color:rgba(0,196,255,0.28)!important;color:#E6F0FF;">
                ${headerHtml}
                <div class="mb-3 px-2 py-1 rounded-2" style="background:rgba(255,255,255,0.03);">${itemsHtml}</div>
                <div class="d-flex flex-wrap justify-content-center gap-2">
                    <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-success btn-sm">
                        <i class="fab fa-whatsapp me-1"></i>WhatsApp (+91 8926256472)
                    </a>
                    ${!result.ok ? `<a href="${mailtoUrl}" class="btn btn-info btn-sm"><i class="fas fa-envelope me-1"></i>Email Us</a>` : ''}
                    ${isModal ? '<button type="button" class="btn btn-outline-light btn-sm pt-again-btn">Send Another</button><button type="button" class="btn btn-outline-info btn-sm pt-done-btn">Close</button>' : ''}
                </div>
            </div>`;
    };

    // ── 6. Back to Top Button ────────────────────────────────────────────────
    function initBackToTop() {
        const bttBtn = document.getElementById('backToTop');
        if (!bttBtn) return;

        const onScroll = () => {
            bttBtn.classList.toggle('visible', window.scrollY > 400);
        };
        window.addEventListener('scroll', onScroll, { passive: true });

        bttBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        onScroll(); // Run immediately
    }

    // ── 7. Newsletter Form Handler ───────────────────────────────────────────
    function initNewsletterForm() {
        const form = document.getElementById('newsletterForm');
        if (!form) return;

        let statusEl = form.querySelector('.newsletter-status');
        if (!statusEl) {
            statusEl = document.createElement('div');
            statusEl.className = 'newsletter-status small mt-2';
            form.appendChild(statusEl);
        }

        form.addEventListener('submit', async function (e) {
            e.preventDefault();
            const emailInput = form.querySelector('input[type="email"]');
            const btn = form.querySelector('.newsletter-btn');
            if (!emailInput || !emailInput.checkValidity()) {
                statusEl.innerHTML = '<span class="text-warning">Please enter a valid email address.</span>';
                return;
            }
            const origHtml = btn ? btn.innerHTML : 'Subscribe';
            if (btn) {
                btn.disabled = true;
                btn.innerHTML = 'Subscribing...';
            }
            statusEl.innerHTML = '';
            const payload = {
                formType: 'Newsletter Subscription',
                email: emailInput.value.trim(),
                pageUrl: window.location.href
            };
            const result = await window.PTSubmitForm(payload);
            if (result.ok) {
                statusEl.innerHTML = `<span class="text-success"><i class="fas fa-check-circle me-1"></i>Subscribed (${escHtml(payload.email)})!</span>`;
                form.reset();
            } else {
                statusEl.innerHTML = `<span class="text-warning">Could not send automatically. <a href="mailto:analyticspabitratech@gmail.com?subject=Newsletter%20Signup&body=${encodeURIComponent(payload.email)}" class="text-info">Email us directly</a>.</span>`;
            }
            if (btn) {
                btn.disabled = false;
                btn.innerHTML = origHtml;
            }
        });
    }

    // ── 8. Inline Service & Industry Inquiry Forms ──────────────────────────
    function initInlineInquiryForms() {
        const forms = document.querySelectorAll('.pt-inline-inquiry-form');
        if (!forms.length) return;

        forms.forEach(form => {
            const messagesEl = form.querySelector('.pt-inline-messages');
            const submitBtn = form.querySelector('.pt-inline-submit-btn');

            form.addEventListener('submit', async function (e) {
                e.preventDefault();
                if (!form.checkValidity()) {
                    form.classList.add('was-validated');
                    if (messagesEl) {
                        messagesEl.innerHTML = '<div class="alert alert-warning small p-2" role="alert">Please fill in your name, email, and phone number before submitting.</div>';
                    }
                    return;
                }

                const origHtml = submitBtn ? submitBtn.innerHTML : 'Send Request';
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2" aria-hidden="true"></i>Sending Request...';
                }
                if (messagesEl) messagesEl.innerHTML = '';

                const payload = Object.fromEntries(new FormData(form).entries());
                payload.formType = payload.service ? `Inquiry: ${payload.service}` : 'Service / Industry Inquiry';
                payload.pageUrl = window.location.href;

                try {
                    const result = await window.PTSubmitForm(payload);
                    if (messagesEl) {
                        window.PTRenderFormSummary(messagesEl, payload, result);
                        messagesEl.setAttribute('aria-live', 'polite');
                        try { messagesEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (err) { }
                    }
                    if (result.ok) {
                        form.reset();
                        form.classList.remove('was-validated');
                    }
                } finally {
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = origHtml;
                    }
                }
            });
        });
    }

    // ── 8b. Floating Welcome Chat Widget ────────────────────────────────────
    function initQuickChatWidget() {
        const toggleBtn = document.getElementById('ptChatToggle');
        const closeBtn = document.getElementById('ptChatClose');
        const panel = document.getElementById('ptChatPanel');
        const form = document.getElementById('ptChatForm');
        const statusEl = document.getElementById('ptChatStatus');
        const submitBtn = document.getElementById('ptChatSubmit');
        if (!toggleBtn || !panel) return;

        function setOpen(open) {
            panel.classList.toggle('is-open', open);
            panel.setAttribute('aria-hidden', open ? 'false' : 'true');
            toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
            toggleBtn.innerHTML = open
                ? '<i class="fas fa-times" aria-hidden="true"></i>'
                : '<i class="fas fa-comments" aria-hidden="true"></i>';
        }

        toggleBtn.addEventListener('click', () => setOpen(!panel.classList.contains('is-open')));
        if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && panel.classList.contains('is-open')) setOpen(false);
        });

        if (form) {
            form.addEventListener('submit', async function (e) {
                e.preventDefault();
                if (!form.checkValidity()) {
                    form.classList.add('was-validated');
                    if (statusEl) statusEl.innerHTML = '<div class="text-danger small">Please enter your email, phone, and consent.</div>';
                    return;
                }
                const origHtml = submitBtn ? submitBtn.innerHTML : 'Start Chat';
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.innerHTML = 'Sending...';
                }
                if (statusEl) statusEl.innerHTML = '';

                const payload = Object.fromEntries(new FormData(form).entries());
                payload.formType = 'Quick Chat Welcome Widget';
                payload.pageUrl = window.location.href;

                try {
                    const result = await window.PTSubmitForm(payload);
                    const waText = encodeURIComponent(`Hi Pabitra Technology, I'm ${payload.name || 'a visitor'} (${payload.phone}). Email: ${payload.email}`);
                    if (result.ok) {
                        form.reset();
                        form.classList.remove('was-validated');
                        if (statusEl) statusEl.innerHTML = `<div class="alert alert-success small p-2 mb-0">Thanks! We'll reach out shortly. <a href="https://wa.me/918926256472?text=${waText}" target="_blank" rel="noopener noreferrer" class="fw-bold">Continue on WhatsApp</a></div>`;
                    } else if (statusEl) {
                        statusEl.innerHTML = `<div class="alert alert-warning small p-2 mb-0"><a href="https://wa.me/918926256472?text=${waText}" target="_blank" rel="noopener noreferrer" class="fw-bold text-dark">Tap to chat directly on WhatsApp &rarr;</a></div>`;
                    }
                } finally {
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = origHtml;
                    }
                }
            });
        }
    }

    // ── 9. Festive Special Offer Popup Modal ────────────────────────────────
    function initFestiveModal() {
        const overlay = document.getElementById('ptFestiveOverlay');
        if (!overlay) return;

        const closeBtn = document.getElementById('ptFestiveClose');
        const dismissBtn = document.getElementById('ptFestiveDismissBtn');
        const claimBtn = document.getElementById('ptFestiveClaimBtn');
        const giftBtn = document.getElementById('ptGiftBtn');

        function closeFestive(e) {
            if (e) {
                e.preventDefault();
                e.stopPropagation();
            }
            overlay.classList.remove('active');
            overlay.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            try { sessionStorage.setItem('pt_festive_dismissed', '1'); } catch (err) { }
        }

        function animateAnnivCounter() {
            const numEl = overlay.querySelector('.pt-anniv-num');
            if (!numEl) return;
            const target = parseInt(numEl.getAttribute('data-target') || '2', 10);
            let current = 0;
            numEl.textContent = '0+';
            const step = setInterval(function () {
                current++;
                numEl.textContent = current + '+';
                if (current >= target) clearInterval(step);
            }, 220);
        }

        function openFestive() {
            overlay.classList.add('active');
            overlay.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            animateAnnivCounter();
        }

        if (giftBtn) {
            giftBtn.addEventListener('click', function () {
                const rect = giftBtn.getBoundingClientRect();
                if (typeof window.PTCelebrateBurst === 'function') {
                    window.PTCelebrateBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
                }
                openFestive();
            });
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', closeFestive);
            closeBtn.addEventListener('touchend', closeFestive, { passive: false });
        }
        if (dismissBtn) {
            dismissBtn.addEventListener('click', closeFestive);
            dismissBtn.addEventListener('touchend', closeFestive, { passive: false });
        }
        overlay.addEventListener('click', function (e) {
            if (e.target === overlay || e.target.closest('#ptFestiveClose, #ptFestiveDismissBtn')) {
                closeFestive(e);
            }
        });
        overlay.addEventListener('touchend', function (e) {
            if (e.target === overlay || e.target.closest('#ptFestiveClose, #ptFestiveDismissBtn')) {
                closeFestive(e);
            }
        }, { passive: false });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && overlay.classList.contains('active')) closeFestive();
        });

        if (claimBtn) {
            claimBtn.addEventListener('click', function () {
                closeFestive();
                const auditOverlay = document.getElementById('auditModalOverlay');
                const auditForm = document.getElementById('auditForm');
                if (auditForm) {
                    let offerInput = auditForm.querySelector('input[name="offer"]');
                    if (!offerInput) {
                        offerInput = document.createElement('input');
                        offerInput.type = 'hidden';
                        offerInput.name = 'offer';
                        auditForm.appendChild(offerInput);
                    }
                    offerInput.value = 'Festive Special 30% OFF';
                }
                if (auditOverlay) {
                    auditOverlay.classList.add('active');
                    document.body.style.overflow = 'hidden';
                } else {
                    window.location.href = '/contact/?offer=festive30';
                }
            });
        }

        let alreadyDismissed = false;
        try { alreadyDismissed = sessionStorage.getItem('pt_festive_dismissed') === '1'; } catch (e) { }
        if (!alreadyDismissed) {
            setTimeout(() => {
                const auditOpen = document.getElementById('auditModalOverlay')?.classList.contains('active');
                if (!auditOpen) openFestive();
            }, 2200);
        }
    }

    // ── 10. Real Full-Screen Snowfall & New Year Gift Confetti ──────────────
    function initNewYearEffects() {
        const canvas = document.getElementById('ptSnowCanvas');
        if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let w = window.innerWidth;
        let h = window.innerHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        function resize() {
            w = window.innerWidth;
            h = window.innerHeight;
            canvas.width = Math.floor(w * dpr);
            canvas.height = Math.floor(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        resize();
        window.addEventListener('resize', resize, { passive: true });

        const flakeCount = w < 768 ? 26 : 52;
        const flakes = [];
        for (let i = 0; i < flakeCount; i++) {
            const depth = Math.random();
            flakes.push({
                x: Math.random() * w,
                y: Math.random() * h,
                r: 1.2 + depth * 2.8,
                vy: 0.45 + depth * 1.15,
                vx: (Math.random() - 0.5) * 0.45,
                sway: Math.random() * Math.PI * 2,
                swaySpeed: 0.008 + Math.random() * 0.015,
                alpha: 0.28 + depth * 0.55,
                crystal: depth > 0.72
            });
        }

        const confetti = [];
        const sparkles = [];
        const fallingGifts = [];
        const palette = ['#00C4FF', '#f5cb69', '#ff4da6', '#22c55e', '#ffffff', '#ef4444'];
        const giftColors = [
            { box: '#e11d48', ribbon: '#fde047' },
            { box: '#0284c7', ribbon: '#ffffff' },
            { box: '#16a34a', ribbon: '#fde68a' },
            { box: '#9333ea', ribbon: '#fde047' }
        ];
        window.PTCelebrateBurst = function (originX, originY) {
            const ox = typeof originX === 'number' ? originX : w * 0.5;
            const oy = typeof originY === 'number' ? originY : h * 0.5;
            for (let i = 0; i < 42; i++) {
                const angle = Math.random() * Math.PI * 2;
                const speed = 2.5 + Math.random() * 6.5;
                confetti.push({
                    x: ox,
                    y: oy,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed - 2.2,
                    size: 3 + Math.random() * 4,
                    color: palette[i % palette.length],
                    life: 1,
                    decay: 0.014 + Math.random() * 0.012
                });
            }
        };

        const sleighEl = document.querySelector('.pt-santa-sky-runner');
        const giftLayer = document.getElementById('ptGiftDropLayer');
        const giftOffers = [
            { badge: '30% OFF', title: 'New Year Web & SEO Bundle', desc: 'Get 30% OFF custom websites, WordPress, or local SEO packages.', code: 'NY2027-WEB30' },
            { badge: 'FREE AUDIT', title: 'Free Website & Speed Audit', desc: 'Complete Core Web Vitals, SEO & security audit delivered in 24h.', code: 'NY2027-AUDIT' },
            { badge: '25% OFF', title: 'Travel & Hotel CRM Suite', desc: '25% OFF setup for tour operators, itinerary builder & WhatsApp API.', code: 'NY2027-CRM25' },
            { badge: '20% OFF', title: 'Mobile App & AI Chatbot', desc: '20% OFF Flutter/Android apps or 24/7 WhatsApp AI lead agents.', code: 'NY2027-APP20' }
        ];
        let offerIdx = 0;

        function showOpenedGiftOffer(offer, cx, cy) {
            if (!giftLayer) return;
            if (typeof window.PTCelebrateBurst === 'function') {
                window.PTCelebrateBurst(cx, cy);
            }
            const existing = giftLayer.querySelector('.pt-gift-offer-card');
            if (existing) existing.remove();

            const card = document.createElement('div');
            card.className = 'pt-gift-offer-card';
            card.innerHTML =
                '<div class="d-flex align-items-center justify-content-between gap-2 mb-2">' +
                    '<span class="badge rounded-pill" style="background:linear-gradient(135deg,#e11d48,#f59e0b);color:#fff;font-weight:800;">🎁 ' + offer.badge + '</span>' +
                    '<button type="button" class="pt-gift-offer-close btn-close btn-close-white" style="padding:8px;touch-action:manipulation;" aria-label="Close offer"></button>' +
                '</div>' +
                '<h4 class="h6 fw-bold text-white mb-1">' + offer.title + '</h4>' +
                '<p class="small text-muted-light mb-2">' + offer.desc + '</p>' +
                '<div class="d-flex align-items-center justify-content-between gap-2 pt-2 border-top border-secondary border-opacity-25">' +
                    '<code class="small text-warning fw-bold">' + offer.code + '</code>' +
                    '<a href="/contact/?offer=' + encodeURIComponent(offer.code) + '" class="btn btn-cta-accent btn-sm px-3">Claim Offer →</a>' +
                '</div>';
            const offerClose = card.querySelector('.pt-gift-offer-close');
            const removeOffer = function (e) {
                if (e) e.preventDefault();
                card.remove();
            };
            offerClose.addEventListener('click', removeOffer);
            offerClose.addEventListener('touchend', removeOffer, { passive: false });
            giftLayer.appendChild(card);
        }

        function spawnClickableGift(x, y) {
            if (!giftLayer || giftLayer.querySelectorAll('.pt-dropped-gift').length >= 3) return;
            const offer = giftOffers[offerIdx % giftOffers.length];
            offerIdx++;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'pt-dropped-gift';
            btn.setAttribute('aria-label', 'Open Santa Gift: ' + offer.title);
            btn.innerHTML = '<span class="pt-dropped-gift-box"><i class="fas fa-gift"></i></span><span class="pt-dropped-gift-hint">' + offer.badge + ' · Tap!</span>';
            let gx = x;
            let gy = y;
            let sway = Math.random() * Math.PI * 2;
            btn.style.transform = 'translate3d(' + gx + 'px,' + gy + 'px,0)';
            btn.addEventListener('click', function () {
                const r = btn.getBoundingClientRect();
                btn.remove();
                showOpenedGiftOffer(offer, r.left + r.width / 2, r.top + r.height / 2);
            });
            giftLayer.appendChild(btn);

            function fallStep() {
                if (!btn.isConnected) return;
                sway += 0.04;
                gy += 1.05;
                gx += Math.sin(sway) * 0.65;
                btn.style.transform = 'translate3d(' + gx + 'px,' + gy + 'px,0)';
                if (gy > h - 60) {
                    btn.remove();
                    return;
                }
                requestAnimationFrame(fallStep);
            }
            requestAnimationFrame(fallStep);
        }

        let prevSleighX = null;
        let lastGiftDrop = 0;

        let rafId = null;
        function tick(now) {
            if (document.hidden) {
                rafId = requestAnimationFrame(tick);
                return;
            }
            ctx.clearRect(0, 0, w, h);

            // Track Santa sleigh to emit trailing stardust sparkles & clickable gift drops
            if (sleighEl) {
                const sr = sleighEl.getBoundingClientRect();
                if (sr.width > 0 && sr.right > 0 && sr.left < w) {
                    const movingRight = prevSleighX !== null && sr.left > prevSleighX;
                    prevSleighX = sr.left;
                    const trailX = movingRight ? sr.left + 28 : sr.right - 28;
                    const trailY = sr.top + sr.height * 0.55;

                    // Trailing sparkles after Santa
                    for (let s = 0; s < 2; s++) {
                        sparkles.push({
                            x: trailX + (Math.random() - 0.5) * 20,
                            y: trailY + (Math.random() - 0.5) * 18,
                            vx: (movingRight ? -1 : 1) * (0.55 + Math.random() * 1.35),
                            vy: (Math.random() - 0.5) * 0.9,
                            r: 1.6 + Math.random() * 2.6,
                            color: Math.random() > 0.35 ? '#fde047' : '#7dd3fc',
                            life: 1,
                            decay: 0.02 + Math.random() * 0.016
                        });
                    }

                    // Drop clickable wrapped gift boxes with offers from Santa's sleigh
                    if (now - lastGiftDrop > (w < 768 ? 5500 : 4200)) {
                        lastGiftDrop = now;
                        spawnClickableGift(sr.left + sr.width * 0.45, sr.top + sr.height * 0.72);
                    }
                } else {
                    prevSleighX = null;
                }
            }

            for (let i = 0; i < flakes.length; i++) {
                const f = flakes[i];
                f.sway += f.swaySpeed;
                f.y += f.vy;
                f.x += f.vx + Math.sin(f.sway) * 0.42;

                if (f.y > h + 10) {
                    f.y = -10;
                    f.x = Math.random() * w;
                }
                if (f.x > w + 10) f.x = -10;
                else if (f.x < -10) f.x = w + 10;

                ctx.save();
                ctx.globalAlpha = f.alpha;
                ctx.fillStyle = '#e6f4ff';
                ctx.beginPath();
                ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
                ctx.fill();

                if (f.crystal) {
                    ctx.strokeStyle = 'rgba(224, 242, 254, 0.75)';
                    ctx.lineWidth = 0.8;
                    const arm = f.r * 1.6;
                    ctx.beginPath();
                    ctx.moveTo(f.x - arm, f.y);
                    ctx.lineTo(f.x + arm, f.y);
                    ctx.moveTo(f.x, f.y - arm);
                    ctx.lineTo(f.x, f.y + arm);
                    ctx.stroke();
                }
                ctx.restore();
            }

            // Render Santa trailing sparkles
            for (let i = sparkles.length - 1; i >= 0; i--) {
                const sp = sparkles[i];
                sp.x += sp.vx;
                sp.y += sp.vy;
                sp.life -= sp.decay;
                if (sp.life <= 0) {
                    sparkles.splice(i, 1);
                    continue;
                }
                ctx.save();
                ctx.globalAlpha = Math.max(0, sp.life);
                ctx.fillStyle = sp.color;
                ctx.beginPath();
                ctx.arc(sp.x, sp.y, sp.r * sp.life, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }

            // Render falling gift boxes dropped by Santa
            for (let i = fallingGifts.length - 1; i >= 0; i--) {
                const g = fallingGifts[i];
                g.sway += 0.035;
                g.y += g.vy;
                g.x += Math.sin(g.sway) * 0.7;
                g.rot += g.vrot;
                if (g.y > h - 80) g.alpha -= 0.025;
                if (g.y > h + 30 || g.alpha <= 0) {
                    fallingGifts.splice(i, 1);
                    continue;
                }
                const hs = g.size / 2;
                ctx.save();
                ctx.globalAlpha = Math.max(0, g.alpha);
                ctx.translate(g.x, g.y);
                ctx.rotate(g.rot);
                ctx.fillStyle = g.box;
                ctx.fillRect(-hs, -hs, g.size, g.size);
                ctx.fillStyle = g.ribbon;
                ctx.fillRect(-2, -hs, 4, g.size);
                ctx.fillRect(-hs, -2, g.size, 4);
                ctx.restore();
            }

            for (let i = confetti.length - 1; i >= 0; i--) {
                const c = confetti[i];
                c.vy += 0.14;
                c.x += c.vx;
                c.y += c.vy;
                c.life -= c.decay;
                if (c.life <= 0) {
                    confetti.splice(i, 1);
                    continue;
                }
                ctx.save();
                ctx.globalAlpha = Math.max(0, c.life);
                ctx.fillStyle = c.color;
                ctx.fillRect(c.x, c.y, c.size, c.size * 0.65);
                ctx.restore();
            }

            rafId = requestAnimationFrame(tick);
        }
        rafId = requestAnimationFrame(tick);
    }

    // ── 9. Inner Pages Hero Upgrade (Non-Home .lp-hero Orbit + Metrics) ─────
    function initInnerHeroDesign() {
        // Explicitly skip the Home page hero
        if (document.querySelector('.hero-section')) return;
        const lpHero = document.querySelector('.lp-hero');
        if (!lpHero) return;

        const container = lpHero.querySelector('.container');
        if (container && !lpHero.querySelector('.pt-hero-metrics-strip')) {
            const strip = document.createElement('div');
            strip.className = 'pt-hero-metrics-strip';
            strip.innerHTML =
                '<div class="pt-hero-metric-item"><strong>100+</strong><span>Production deployments across web, CRM, SEO &amp; mobile</span></div>' +
                '<div class="pt-hero-metric-item"><strong>99.9%</strong><span>Cloud uptime SLA with Cloudflare WAF &amp; automated backups</span></div>' +
                '<div class="pt-hero-metric-item"><strong>2.5x</strong><span>Average organic traffic &amp; conversion lift for clients</span></div>';
            container.appendChild(strip);
        }

        const visualCol = lpHero.querySelector('.lp-hero-visual');
        if (visualCol && !lpHero.querySelector('.pt-hero-orbit-card')) {
            const stages = [
                { key: 'Assess', icon: 'fa-search', desc: 'Technical SEO, UX funnel &amp; architecture audit before writing code.' },
                { key: 'Build', icon: 'fa-code', desc: 'Clean modular engineering with 90+ Core Web Vitals and API sync.' },
                { key: 'Deploy', icon: 'fa-rocket', desc: 'Zero-downtime cloud launch with SSL, CDN &amp; schema validation.' },
                { key: 'Operate', icon: 'fa-cogs', desc: 'Automated monitoring, CRM/WhatsApp workflows &amp; security patching.' },
                { key: 'Optimize', icon: 'fa-chart-line', desc: 'AI-driven conversion testing and continuous organic growth scaling.' }
            ];
            const card = document.createElement('div');
            card.className = 'pt-hero-orbit-card mt-3';
            card.innerHTML =
                '<div class="pt-orbit-ring">' +
                    stages.map((s, idx) =>
                        '<button type="button" class="pt-orbit-node' + (idx === 4 ? ' active' : '') + '" data-stage="' + idx + '">' +
                            '<i class="fas ' + s.icon + '" aria-hidden="true"></i><span>' + s.key + '</span>' +
                        '</button>'
                    ).join('') +
                    '<div class="pt-orbit-core">' +
                        '<strong id="ptOrbitLabel">OPTIMIZE · AI + DATA AT THE CORE</strong>' +
                        '<p id="ptOrbitDesc">' + stages[4].desc + '</p>' +
                    '</div>' +
                '</div>';
            visualCol.parentNode.appendChild(card);

            const btns = card.querySelectorAll('.pt-orbit-node');
            const lbl = card.querySelector('#ptOrbitLabel');
            const dsc = card.querySelector('#ptOrbitDesc');
            let cur = 4;
            function setStage(idx) {
                cur = idx;
                btns.forEach((b, i) => b.classList.toggle('active', i === idx));
                lbl.textContent = stages[idx].key.toUpperCase() + ' · AI + DATA AT THE CORE';
                dsc.innerHTML = stages[idx].desc;
            }
            btns.forEach((b, i) => b.addEventListener('click', () => setStage(i)));
            setInterval(() => setStage((cur + 1) % stages.length), 3600);
        }
    }

    // Initialize all components once the HTML is ready in DOM
    function initAll() {
        initHeaderScroll();
        initActiveLinks();
        initCountrySelector();
        initMobileDropdowns();
        initAuditModal();
        initBackToTop();
        initNewsletterForm();
        initInlineInquiryForms();
        initQuickChatWidget();
        initInnerHeroDesign();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAll);
    } else {
        initAll();
    }

})();
