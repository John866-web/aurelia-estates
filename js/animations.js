/* =========================================================
   AURELIA ESTATES
   ADVANCED INTERACTION & ANIMATION ENGINE
   FILE: animations.js
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =====================================================
       01. SCROLL REVEAL ANIMATIONS
    ===================================================== */

    const revealElements = document.querySelectorAll(
        ".reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-scale"
    );

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    /* =====================================================
       02. STAGGERED ANIMATIONS
    ===================================================== */

    document.querySelectorAll(
        "[data-stagger]"
    ).forEach(container => {

        const children = Array.from(container.children);

        children.forEach((child, index) => {

            child.style.transitionDelay = `${index * 100}ms`;

            child.classList.add("stagger-item");

            revealObserver.observe(child);

        });

    });

    /* =====================================================
       03. PARALLAX EFFECT
    ===================================================== */

    const parallaxElements = document.querySelectorAll(
        "[data-parallax]"
    );

    let parallaxFrame = null;

    function updateParallax() {

        const scrollPosition = window.scrollY;

        parallaxElements.forEach(element => {

            const speed = Number(
                element.dataset.parallax
            ) || 0.2;

            const movement = scrollPosition * speed;

            element.style.transform =
                `translate3d(0, ${movement}px, 0)`;

        });

        parallaxFrame = null;

    }

    window.addEventListener("scroll", () => {

        if (!parallaxFrame) {

            parallaxFrame = requestAnimationFrame(
                updateParallax
            );

        }

    }, { passive: true });

    /* =====================================================
       04. MAGNETIC BUTTON EFFECT
    ===================================================== */

    const magneticButtons = document.querySelectorAll(
        ".magnetic-button"
    );

    magneticButtons.forEach(button => {

        button.addEventListener("mousemove", event => {

            if (window.matchMedia("(pointer: coarse)").matches) {
                return;
            }

            const rect = button.getBoundingClientRect();

            const x = event.clientX - rect.left - rect.width / 2;
            const y = event.clientY - rect.top - rect.height / 2;

            button.style.transform =
                `translate(${x * 0.12}px, ${y * 0.12}px)`;

        });

        button.addEventListener("mouseleave", () => {

            button.style.transform = "";

        });

    });

    /* =====================================================
       05. PROPERTY CARD TILT EFFECT
    ===================================================== */

    document.querySelectorAll(
        ".property-card[data-tilt]"
    ).forEach(card => {

        card.addEventListener("mousemove", event => {

            if (window.matchMedia("(pointer: coarse)").matches) {
                return;
            }

            const rect = card.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width;
            const y = (event.clientY - rect.top) / rect.height;

            const rotateX = (0.5 - y) * 5;
            const rotateY = (x - 0.5) * 5;

            card.style.transform =
                `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "";

        });

    });

    /* =====================================================
       06. IMAGE REVEAL EFFECT
    ===================================================== */

    const imageContainers = document.querySelectorAll(
        ".image-reveal"
    );

    const imageObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("image-loaded");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.2
        }
    );

    imageContainers.forEach(container => {
        imageObserver.observe(container);
    });

    /* =====================================================
       07. NUMBER COUNT-UP ANIMATION
    ===================================================== */

    const animatedNumbers = document.querySelectorAll(
        "[data-animate-number]"
    );

    function animateNumber(element) {

        const target = Number(
            element.dataset.animateNumber
        );

        if (!Number.isFinite(target)) return;

        const duration = 1800;
        const startTime = performance.now();

        function update(currentTime) {

            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            const easedProgress =
                1 - Math.pow(1 - progress, 3);

            const currentValue = Math.floor(
                target * easedProgress
            );

            element.textContent = currentValue.toLocaleString(
                "en-IN"
            );

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = target.toLocaleString("en-IN");
            }

        }

        requestAnimationFrame(update);

    }

    const numberObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    animateNumber(entry.target);

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.5
        }
    );

    animatedNumbers.forEach(element => {
        numberObserver.observe(element);
    });

    /* =====================================================
       08. TEXT SPLIT REVEAL
    ===================================================== */

    document.querySelectorAll(
        "[data-text-reveal]"
    ).forEach(element => {

        const words = element.textContent.trim().split(/\s+/);

        element.textContent = "";

        words.forEach((word, index) => {

            const span = document.createElement("span");

            span.textContent = word;
            span.className = "text-reveal-word";

            span.style.transitionDelay =
                `${index * 80}ms`;

            element.appendChild(span);

            if (index < words.length - 1) {
                element.appendChild(
                    document.createTextNode(" ")
                );
            }

        });

        revealObserver.observe(element);

        element.addEventListener(
            "transitionend",
            () => {
                element.classList.add("text-reveal-complete");
            },
            { once: true }
        );

    });

    /* =====================================================
       09. CURSOR FOLLOWER
    ===================================================== */

    const cursor = document.querySelector(
        ".custom-cursor"
    );

    if (
        cursor &&
        window.matchMedia("(pointer: fine)").matches
    ) {

        document.addEventListener("mousemove", event => {

            cursor.style.left = `${event.clientX}px`;
            cursor.style.top = `${event.clientY}px`;

        });

        document.querySelectorAll(
            "a, button, .property-card"
        ).forEach(element => {

            element.addEventListener("mouseenter", () => {
                cursor.classList.add("cursor-hover");
            });

            element.addEventListener("mouseleave", () => {
                cursor.classList.remove("cursor-hover");
            });

        });

    }

    /* =====================================================
       10. SMOOTH SCROLL PROGRESS
    ===================================================== */

    const progressElement = document.querySelector(
        ".scroll-progress"
    );

    function updateScrollProgress() {

        if (!progressElement) return;

        const scrollableHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        if (scrollableHeight <= 0) {

            progressElement.style.width = "0%";
            return;

        }

        const progress =
            (window.scrollY / scrollableHeight) * 100;

        progressElement.style.width =
            `${Math.min(progress, 100)}%`;

    }

    window.addEventListener(
        "scroll",
        updateScrollProgress,
        { passive: true }
    );

    updateScrollProgress();

    /* =====================================================
       11. HOVER IMAGE ZOOM
    ===================================================== */

    document.querySelectorAll(
        ".hover-zoom"
    ).forEach(container => {

        const image = container.querySelector("img");

        if (!image) return;

        container.addEventListener("mouseenter", () => {

            image.style.transform = "scale(1.07)";

        });

        container.addEventListener("mouseleave", () => {

            image.style.transform = "";

        });

    });

    /* =====================================================
       12. REDUCED MOTION SUPPORT
    ===================================================== */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    function applyMotionPreference() {

        if (reducedMotion.matches) {

            document.documentElement.classList.add(
                "reduced-motion"
            );

            document.querySelectorAll(
                ".reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-scale"
            ).forEach(element => {

                element.classList.add("is-visible");

            });

        } else {

            document.documentElement.classList.remove(
                "reduced-motion"
            );

        }

    }

    applyMotionPreference();

    reducedMotion.addEventListener(
        "change",
        applyMotionPreference
    );

    /* =====================================================
       13. PUBLIC ANIMATION API
    ===================================================== */

    window.AureliaAnimations = {

        refresh: () => {

            document.querySelectorAll(
                ".reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-scale"
            ).forEach(element => {

                if (!element.classList.contains("is-visible")) {
                    revealObserver.observe(element);
                }

            });

        },

        updateProgress: updateScrollProgress

    };

});