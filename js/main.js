/* =====================================================
   ARTHUR & MAX — Résidence Jeunes Actifs
   JavaScript principal — Vanilla, zéro dépendance
   ===================================================== */

'use strict';

/* ─────────────────────────────────────────────────────
   1. NAVBAR — scroll + opacité
───────────────────────────────────────────────────── */
(function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    let ticking = false;
    function onScroll() {
        if (!ticking) {
            requestAnimationFrame(() => {
                navbar.classList.toggle('scrolled', window.scrollY > 16);
                ticking = false;
            });
            ticking = true;
        }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
})();

/* ─────────────────────────────────────────────────────
   2. BURGER MENU — mobile
───────────────────────────────────────────────────── */
(function initBurger() {
    const burger   = document.getElementById('burger');
    const navLinks = document.getElementById('nav-links');
    if (!burger || !navLinks) return;

    function openMenu(open) {
        burger.classList.toggle('open', open);
        navLinks.classList.toggle('open', open);
        burger.setAttribute('aria-expanded', String(open));
        document.body.style.overflow = open ? 'hidden' : '';
    }

    burger.addEventListener('click', () => openMenu(!burger.classList.contains('open')));

    // Fermer au clic sur un lien
    navLinks.querySelectorAll('.nav-link').forEach(link =>
        link.addEventListener('click', () => openMenu(false))
    );

    // Fermer avec Escape
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && burger.classList.contains('open')) openMenu(false);
    });
})();

/* ─────────────────────────────────────────────────────
   3. SCROLL REVEAL
───────────────────────────────────────────────────── */
(function initReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            // Stagger entre enfants directs d'un même parent
            const siblings = Array.from(entry.target.parentElement.children)
                .filter(el => el.classList.contains('reveal') && !el.classList.contains('visible'));
            const idx = siblings.indexOf(entry.target);
            const delay = Math.max(0, Math.min(idx * 90, 450));

            entry.target.style.transitionDelay = `${delay}ms`;
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        });
    }, {
        threshold: 0.08,
        rootMargin: '0px 0px -32px 0px'
    });

    elements.forEach(el => observer.observe(el));
})();

/* ─────────────────────────────────────────────────────
   4. COMPTEURS ANIMÉS
───────────────────────────────────────────────────── */
(function initCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    if (!counters.length) return;

    function animateCount(el, target, duration) {
        const start     = performance.now();
        const isYear    = target > 999;
        const startVal  = isYear ? 2020 : 0;

        function tick(now) {
            const elapsed  = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(startVal + eased * (target - startVal));

            el.textContent = current.toLocaleString('fr-FR');

            if (progress < 1) requestAnimationFrame(tick);
            else el.textContent = target.toLocaleString('fr-FR');
        }
        requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const target = parseInt(entry.target.dataset.target, 10);
            if (isNaN(target)) return;
            animateCount(entry.target, target, 1600);
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.5 });

    counters.forEach(el => observer.observe(el));
})();

/* ─────────────────────────────────────────────────────
   5. FILTRE LOGEMENTS
───────────────────────────────────────────────────── */
(function initFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cards      = document.querySelectorAll('.logement-card');
    if (!filterBtns.length) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;

            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            cards.forEach(card => {
                const show = filter === 'all' || card.dataset.type === filter;
                card.classList.toggle('hidden', !show);
            });
        });
    });
})();

/* ─────────────────────────────────────────────────────
   6. SLIDER TÉMOIGNAGES
───────────────────────────────────────────────────── */
(function initSlider() {
    const track    = document.getElementById('slider-track');
    const prevBtn  = document.getElementById('prev-btn');
    const nextBtn  = document.getElementById('next-btn');
    const dotsEl   = document.getElementById('slider-dots');
    if (!track || !prevBtn || !nextBtn || !dotsEl) return;

    const slides = track.querySelectorAll('.temoignage-card');
    const dots   = dotsEl.querySelectorAll('.dot');
    const count  = slides.length;
    let current  = 0;
    let autoTimer;

    function goTo(index) {
        current = ((index % count) + count) % count;
        track.style.transform = `translateX(-${current * 100}%)`;

        dots.forEach((d, i) => {
            d.classList.toggle('active', i === current);
            d.setAttribute('aria-selected', String(i === current));
        });
    }

    function startAuto() {
        stopAuto();
        autoTimer = setInterval(() => goTo(current + 1), 5800);
    }
    function stopAuto() { clearInterval(autoTimer); }

    prevBtn.addEventListener('click', () => { goTo(current - 1); startAuto(); });
    nextBtn.addEventListener('click', () => { goTo(current + 1); startAuto(); });
    dots.forEach(dot => dot.addEventListener('click', () => {
        goTo(parseInt(dot.dataset.index, 10));
        startAuto();
    }));

    // Touch / swipe
    let touchStartX = 0;
    track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 48) { goTo(current + (diff > 0 ? 1 : -1)); startAuto(); }
    }, { passive: true });

    // Pause au survol
    const wrapper = track.closest('.slider-wrapper');
    if (wrapper) {
        wrapper.addEventListener('mouseenter', stopAuto);
        wrapper.addEventListener('mouseleave', startAuto);
    }

    startAuto();
})();

/* ─────────────────────────────────────────────────────
   7. LIEN NAV ACTIF AU SCROLL
───────────────────────────────────────────────────── */
(function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const links    = document.querySelectorAll('.nav-link:not(.nav-cta)');
    if (!sections.length || !links.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            links.forEach(link => {
                link.classList.toggle(
                    'active-link',
                    link.getAttribute('href') === `#${entry.target.id}`
                );
            });
        });
    }, { threshold: 0.35 });

    sections.forEach(s => observer.observe(s));
})();

/* ─────────────────────────────────────────────────────
   8. FORMULAIRE CONTACT — feedback visuel
───────────────────────────────────────────────────── */
(function initForm() {
    const form      = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    if (!form || !submitBtn) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Validation minimale
        const requiredFields = form.querySelectorAll('[required]');
        let valid = true;
        requiredFields.forEach(field => {
            field.classList.remove('field-error');
            if (!field.value.trim()) {
                field.classList.add('field-error');
                valid = false;
            }
        });
        if (!valid) return;

        // Feedback visuel succès
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Message envoyé ✓';
        submitBtn.style.background    = 'var(--sage)';
        submitBtn.style.borderColor   = 'var(--sage)';
        submitBtn.style.pointerEvents = 'none';

        setTimeout(() => {
            submitBtn.textContent       = originalText;
            submitBtn.style.background  = '';
            submitBtn.style.borderColor = '';
            submitBtn.style.pointerEvents = '';
            form.reset();
        }, 3500);
    });

    // Nettoyage erreur à la saisie
    form.querySelectorAll('[required]').forEach(field => {
        field.addEventListener('input', () => field.classList.remove('field-error'));
    });
})();

/* ─────────────────────────────────────────────────────
   CSS inline pour field-error (évite une dépendance CSS)
───────────────────────────────────────────────────── */
(function injectErrorStyle() {
    const style = document.createElement('style');
    style.textContent = `.field-error { border-color: #c0392b !important; box-shadow: 0 0 0 3px rgba(192,57,43,.14) !important; }`;
    document.head.appendChild(style);
})();
