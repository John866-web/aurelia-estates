/* =========================================================
   AURELIA ESTATES
   PREMIUM REAL ESTATE WEBSITE
   FILE: main.js
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =====================================================
       01. ELEMENT SELECTORS
    ===================================================== */

    const header = document.querySelector(".site-header");
    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".desktop-nav");
    const pageLoader = document.querySelector(".page-loader");
    const scrollProgress = document.querySelector(".scroll-progress");
    const themeToggle = document.querySelector(".theme-toggle");

    /* =====================================================
       02. PAGE LOADER
    ===================================================== */

    if (pageLoader) {

        window.addEventListener("load", () => {
            pageLoader.classList.add("loaded");
        });

        setTimeout(() => {
            pageLoader.classList.add("loaded");
        }, 2500);

    }

    /* =====================================================
       03. MOBILE NAVIGATION
    ===================================================== */

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navigation.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            document.body.classList.toggle("menu-open", isOpen);

        });

        navigation.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navigation.classList.remove("active");
                menuToggle.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                document.body.classList.remove("menu-open");

            });

        });

        document.addEventListener("click", event => {

            if (
                !navigation.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {

                navigation.classList.remove("active");
                menuToggle.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                document.body.classList.remove("menu-open");

            }

        });

    }

    /* =====================================================
       04. HEADER SCROLL EFFECT
    ===================================================== */

    const updateHeader = () => {

        if (!header) return;

        header.classList.toggle(
            "scrolled",
            window.scrollY > 50
        );

    };

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();

    /* =====================================================
       05. SCROLL PROGRESS BAR
    ===================================================== */

    const updateScrollProgress = () => {

        if (!scrollProgress) return;

        const scrollTop = window.scrollY;

        const documentHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = documentHeight > 0
            ? (scrollTop / documentHeight) * 100
            : 0;

        scrollProgress.style.width = `${progress}%`;

    };

    window.addEventListener("scroll", updateScrollProgress, {
        passive: true
    });

    updateScrollProgress();

    /* =====================================================
       06. SCROLL REVEAL ANIMATIONS
    ===================================================== */

    const revealElements = document.querySelectorAll(
        ".reveal, .reveal-left, .reveal-right, .reveal-scale"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("active");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("active");
        });

    }

    /* =====================================================
       07. ACTIVE NAVIGATION LINK
    ===================================================== */

    const sections = document.querySelectorAll(
        "section[id]"
    );

    const navLinks = document.querySelectorAll(
        ".desktop-nav a[href^='#']"
    );

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        const currentId = entry.target.id;

                        navLinks.forEach(link => {

                            const isActive =
                                link.getAttribute("href") === `#${currentId}`;

                            link.classList.toggle("active", isActive);

                        });

                    }

                });

            },
            {
                threshold: 0.35
            }
        );

        sections.forEach(section => {
            sectionObserver.observe(section);
        });

    }

    /* =====================================================
       08. DARK MODE
    ===================================================== */

    if (themeToggle) {

        const savedTheme = localStorage.getItem("aurelia-theme");

        if (savedTheme === "dark") {
            document.body.classList.add("dark-mode");
        }

        themeToggle.addEventListener("click", () => {

            const isDark = document.body.classList.toggle("dark-mode");

            localStorage.setItem(
                "aurelia-theme",
                isDark ? "dark" : "light"
            );

            themeToggle.setAttribute(
                "aria-label",
                isDark ? "Switch to light mode" : "Switch to dark mode"
            );

        });

    }

    /* =====================================================
       09. BACK TO TOP BUTTON
    ===================================================== */

    const backToTop = document.querySelector(".back-to-top");

    if (backToTop) {

        window.addEventListener("scroll", () => {

            backToTop.classList.toggle(
                "visible",
                window.scrollY > 500
            );

        }, {
            passive: true
        });

        backToTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }

    /* =====================================================
       10. SMOOTH SCROLL FOR ANCHOR LINKS
    ===================================================== */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

    /* =====================================================
       11. NUMBER COUNTER ANIMATION
    ===================================================== */

    const counters = document.querySelectorAll(
        "[data-count]"
    );

    const animateCounter = counter => {

        const target = Number(counter.dataset.count);

        if (!Number.isFinite(target)) return;

        const duration = 1800;
        const startTime = performance.now();

        const updateCounter = currentTime => {

            const elapsed = currentTime - startTime;

            const progress = Math.min(elapsed / duration, 1);

            const easedProgress =
                1 - Math.pow(1 - progress, 3);

            const currentValue = Math.floor(
                target * easedProgress
            );

            counter.textContent = currentValue.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }

        };

        requestAnimationFrame(updateCounter);

    };

    if ("IntersectionObserver" in window) {

        const counterObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        animateCounter(entry.target);

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.5
            }
        );

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });

    }

    /* =====================================================
       12. NEWSLETTER FORM
    ===================================================== */

    const newsletterForm = document.querySelector(
        ".newsletter-form"
    );

    if (newsletterForm) {

        newsletterForm.addEventListener("submit", event => {

            event.preventDefault();

            const emailInput = newsletterForm.querySelector(
                'input[type="email"]'
            );

            if (!emailInput || !emailInput.value.trim()) {
                showToast("Please enter your email address.", "error");
                return;
            }

            if (!emailInput.checkValidity()) {
                showToast("Please enter a valid email address.", "error");
                return;
            }

            showToast(
                "Thank you for subscribing!",
                "success"
            );

            newsletterForm.reset();

        });

    }

    /* =====================================================
       13. GLOBAL TOAST NOTIFICATION
    ===================================================== */

    function showToast(message, type = "success") {

        let toastContainer = document.querySelector(
            ".toast-container"
        );

        if (!toastContainer) {

            toastContainer = document.createElement("div");

            toastContainer.className = "toast-container";

            document.body.appendChild(toastContainer);

        }

        const toast = document.createElement("div");

        toast.className = `toast-message ${type}`;

        toast.textContent = message;

        toastContainer.appendChild(toast);

        setTimeout(() => {

            toast.classList.add("hide");

            setTimeout(() => {
                toast.remove();
            }, 400);

        }, 3000);

    }

    window.AureliaToast = showToast;

    /* =====================================================
       14. CURRENT YEAR IN FOOTER
    ===================================================== */

    const yearElement = document.querySelector(
        "#currentYear"
    );

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    /* =====================================================
       15. IMAGE LAZY LOADING
    ===================================================== */

    document.querySelectorAll("img").forEach(image => {

        if (!image.hasAttribute("loading")) {
            image.setAttribute("loading", "lazy");
        }

        image.addEventListener("error", () => {
            image.classList.add("image-error");
        });

    });

    /* =====================================================
       16. KEYBOARD ACCESSIBILITY
    ===================================================== */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            if (navigation) {
                navigation.classList.remove("active");
            }

            if (menuToggle) {
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            }

            document.body.classList.remove("menu-open");

        }

    });

    /* =====================================================
       17. INITIALIZATION COMPLETE
    ===================================================== */

    document.body.classList.add("website-ready");

    console.log(
        "%c AURELIA ESTATES ",
        "background:#17251f;color:#d8bd83;padding:10px 16px;font-size:14px;font-weight:bold;"
    );

    console.log(
        "Premium Real Estate Experience Initialized."
    );

});