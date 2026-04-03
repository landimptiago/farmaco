/* ============================================
   CLÍNICA DE BOLSO — Main JavaScript
   ============================================ */

(function () {
    'use strict';

    // ---------- MOBILE MENU ----------
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    let overlay = null;

    function createOverlay() {
        overlay = document.createElement('div');
        overlay.className = 'nav-overlay';
        document.body.appendChild(overlay);
        overlay.addEventListener('click', closeMenu);
    }

    function openMenu() {
        navMenu.classList.add('active');
        navToggle.classList.add('active');
        navToggle.setAttribute('aria-expanded', 'true');
        if (!overlay) createOverlay();
        requestAnimationFrame(function () {
            overlay.classList.add('active');
        });
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        if (overlay) overlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (navToggle) {
        navToggle.addEventListener('click', function () {
            var isOpen = navMenu.classList.contains('active');
            isOpen ? closeMenu() : openMenu();
        });
    }

    // Close menu on link click
    document.querySelectorAll('.navbar__link').forEach(function (link) {
        link.addEventListener('click', closeMenu);
    });

    // ---------- NAVBAR SCROLL EFFECT ----------
    var navbar = document.getElementById('navbar');
    var lastScroll = 0;

    window.addEventListener('scroll', function () {
        var currentScroll = window.pageYOffset;
        if (currentScroll > 50) {
            navbar.classList.add('navbar--scrolled');
        } else {
            navbar.classList.remove('navbar--scrolled');
        }
        lastScroll = currentScroll;
    }, { passive: true });

    // ---------- SMOOTH SCROLL ----------
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var targetId = this.getAttribute('href');
            if (targetId === '#') return;
            var target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ---------- SCROLL ANIMATIONS ----------
    var animateElements = document.querySelectorAll(
        '.conteudo-card, .produto-card, .beneficio, .sobre__feature, .hero__card'
    );

    animateElements.forEach(function (el) {
        el.classList.add('animate-on-scroll');
    });

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    animateElements.forEach(function (el) {
        observer.observe(el);
    });

    // ---------- ACTIVE NAV LINK ON SCROLL ----------
    var sections = document.querySelectorAll('section[id]');

    var sectionObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                var id = entry.target.getAttribute('id');
                document.querySelectorAll('.navbar__link').forEach(function (link) {
                    link.classList.remove('navbar__link--active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('navbar__link--active');
                    }
                });
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '-80px 0px 0px 0px'
    });

    sections.forEach(function (section) {
        sectionObserver.observe(section);
    });

})();
