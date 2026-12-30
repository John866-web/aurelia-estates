/* =========================================================
   AURELIA ESTATES
   ADVANCED SCROLL INTERACTION SYSTEM
   FILE: scroll.js
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =====================================================
       01. ELEMENTS
    ===================================================== */

    const header = document.querySelector(".site-header");

    const backToTop = document.querySelector(
        ".back-to-top"
    );

    const progressBar = document.querySelector(
        ".scroll-progress"
    );

    const sections = document.querySelectorAll(
        "section[id]"
    );

    const navigationLinks = document.querySelectorAll(
        ".nav-links a[href^='#']"
    );

    /* =====================================================
       02. SCROLL CONFIGURATION
    ===================================================== */

    const CONFIG = {
        headerOffset: 90,
        visibilityThreshold: 400
    };

    let ticking = false;

    /* =====================================================
       03. HEADER SCROLL EFFECT
    ===================================================== */

    function updateHeader() {

        if (!header) return;

        header.classList.toggle(
            "scrolled",
            window.scrollY > 50
        );

    }

    /* =====================================================
       04. BACK TO TOP VISIBILITY
    ===================================================== */

    function updateBackToTop() {

        if (!backToTop) return;

        const visible =
            window.scrollY > CONFIG.visibilityThreshold;

        backToTop.classList.toggle("visible", visible);

        backToTop.setAttribute(
            "aria-hidden",
            String(!visible)
        );

    }

    /* =====================================================
       05. SCROLL PROGRESS
    ===================================================== */

    function updateProgress() {

        if (!progressBar) return;

        const scrollHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        if (scrollHeight <= 0) {

            progressBar.style.width = "0%";
            return;

        }

        const percentage =
            (window.scrollY / scrollHeight) * 100;

        progressBar.style.width =
            `${Math.min(100, Math.max(0, percentage))}%`;

    }

    /* =====================================================
       06. ACTIVE NAVIGATION
    ===================================================== */

    function updateActiveNavigation() {

        if (!sections.length) return;

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop =
                section.getBoundingClientRect().top;

            if (sectionTop <= CONFIG.headerOffset + 40) {

                currentSection = section.id;

            }

        });

        navigationLinks.forEach(link => {

            const target = link.getAttribute("href");

            const isActive =
                target === `#${currentSection}`;

            link.classList.toggle("active", isActive);

            if (isActive) {

                link.setAttribute("aria-current", "location");

            } else {

                link.removeAttribute("aria-current");

            }

        });

    }

    /* =====================================================
       07. COMBINED SCROLL HANDLER
    ===================================================== */

    function handleScroll() {

        updateHeader();
        updateBackToTop();
        updateProgress();
        updateActiveNavigation();

        ticking = false;

    }

    window.addEventListener("scroll", () => {

        if (!ticking) {

            window.requestAnimationFrame(handleScroll);

            ticking = true;

        }

    }, { passive: true });

    /* =====================================================
       08. BACK TO TOP ACTION
    ===================================================== */

    if (backToTop) {

        backToTop.addEventListener("click", event => {

            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }

    /* =====================================================
       09. SMOOTH SECTION NAVIGATION
    ===================================================== */

    document.querySelectorAll(
        'a[href^="#"]:not([href="#"])'
    ).forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            const targetPosition =
                target.getBoundingClientRect().top +
                window.scrollY -
                CONFIG.headerOffset;

            window.scrollTo({
                top: targetPosition,
                behavior: "smooth"
            });

        });

    });

    /* =====================================================
       10. SCROLL TO SECTION API
    ===================================================== */

    function scrollToSection(selector) {

        const target = document.querySelector(selector);

        if (!target) return;

        const position =
            target.getBoundingClientRect().top +
            window.scrollY -
            CONFIG.headerOffset;

        window.scrollTo({
            top: position,
            behavior: "smooth"
        });

    }

    /* =====================================================
       11. INITIAL STATE
    ===================================================== */

    handleScroll();

    /* =====================================================
       12. PUBLIC SCROLL API
    ===================================================== */

    window.AureliaScroll = {

        top: () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        },

        to: scrollToSection,

        getPosition: () => window.scrollY,

        refresh: handleScroll

    };

});