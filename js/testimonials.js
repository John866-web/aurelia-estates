/* =========================================================
   AURELIA ESTATES
   TESTIMONIAL SLIDER
   THREE REVIEW NAVIGATION
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    const slider = document.querySelector("#testimonialSlider");
    const previousButton = document.querySelector("#testimonialPrev");
    const nextButton = document.querySelector("#testimonialNext");
    const counter = document.querySelector("#testimonialCounter");

    if (!slider) return;

    /* =====================================================
       01. TESTIMONIAL DATA
    ===================================================== */

    const testimonials = [

        {
            name: "Rahul Kumar",
            role: "Property Buyer",
            initials: "RK",
            rating: 5,
            review: "The entire experience was seamless. Their attention to detail and understanding of our requirements made finding our dream home an absolute pleasure."
        },

        {
            name: "Emily Johnson",
            role: "Luxury Home Owner",
            initials: "EJ",
            rating: 5,
            review: "A truly professional experience from beginning to end. The team understood exactly what we were looking for and helped us discover a beautiful property."
        },

        {
            name: "Michael Anderson",
            role: "Property Investor",
            initials: "MA",
            rating: 5,
            review: "Excellent service, transparent communication and impressive property options. Every step was handled professionally. I would definitely recommend Aurelia Estates."
        }

    ];


    /* =====================================================
       02. SLIDER ELEMENT
    ===================================================== */

    let currentIndex = 0;

    let autoSlide = null;

    let isAnimating = false;


    /* =====================================================
       03. HTML ESCAPE
    ===================================================== */

    function escapeHTML(value) {

        return String(value).replace(/[&<>"']/g, char => {

            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return entities[char];

        });

    }


    /* =====================================================
       04. RENDER TESTIMONIAL
    ===================================================== */

    function renderTestimonial(index) {

        const testimonial = testimonials[index];

        if (!testimonial) return;

        let card = slider.querySelector(".testimonial-card");

        if (!card) {

            card = document.createElement("div");

            card.className = "testimonial-card";

            slider.appendChild(card);

        }

        card.classList.add("fade-out");

        setTimeout(() => {

            card.innerHTML = `

                <div class="testimonial-rating">

                    ${Array.from(
                        { length: testimonial.rating },
                        () => '<i class="fas fa-star"></i>'
                    ).join("")}

                </div>

                <blockquote class="testimonial-review">

                    "${escapeHTML(testimonial.review)}"

                </blockquote>

                <div class="testimonial-author">

                    <div class="testimonial-avatar">

                        ${escapeHTML(testimonial.initials)}

                    </div>

                    <div class="testimonial-author-info">

                        <h4>
                            ${escapeHTML(testimonial.name)}
                        </h4>

                        <span>
                            ${escapeHTML(testimonial.role)}
                        </span>

                    </div>

                </div>

            `;

            card.classList.remove("fade-out");

            card.classList.add("fade-in");

            updateCounter();

            isAnimating = false;

        }, 180);

    }


    /* =====================================================
       05. UPDATE COUNTER
    ===================================================== */

    function updateCounter() {

        if (!counter) return;

        const current = String(
            currentIndex + 1
        ).padStart(2, "0");

        const total = String(
            testimonials.length
        ).padStart(2, "0");

        counter.textContent = `${current} / ${total}`;

    }


    /* =====================================================
       06. SHOW NEXT
    ===================================================== */

    function showNext() {

        if (isAnimating) return;

        isAnimating = true;

        currentIndex =
            (currentIndex + 1) % testimonials.length;

        renderTestimonial(currentIndex);

    }


    /* =====================================================
       07. SHOW PREVIOUS
    ===================================================== */

    function showPrevious() {

        if (isAnimating) return;

        isAnimating = true;

        currentIndex =
            (currentIndex - 1 + testimonials.length) %
            testimonials.length;

        renderTestimonial(currentIndex);

    }


    /* =====================================================
       08. ARROW EVENTS
    ===================================================== */

    if (nextButton) {

        nextButton.addEventListener(
            "click",
            () => {

                showNext();

                restartAutoSlide();

            }
        );

    }

    if (previousButton) {

        previousButton.addEventListener(
            "click",
            () => {

                showPrevious();

                restartAutoSlide();

            }
        );

    }


    /* =====================================================
       09. AUTO SLIDE
    ===================================================== */

    function startAutoSlide() {

        stopAutoSlide();

        autoSlide = setInterval(() => {

            showNext();

        }, 6000);

    }


    function stopAutoSlide() {

        if (autoSlide) {

            clearInterval(autoSlide);

            autoSlide = null;

        }

    }


    function restartAutoSlide() {

        startAutoSlide();

    }


    /* =====================================================
       10. PAUSE ON HOVER
    ===================================================== */

    slider.addEventListener("mouseenter", stopAutoSlide);

    slider.addEventListener("mouseleave", startAutoSlide);


    /* =====================================================
       11. INITIALIZE
    ===================================================== */

    renderTestimonial(currentIndex);

    startAutoSlide();


    /* =====================================================
       12. PUBLIC API
    ===================================================== */

    window.AureliaTestimonials = {

        next: showNext,

        previous: showPrevious,

        goTo(index) {

            if (
                index < 0 ||
                index >= testimonials.length ||
                isAnimating
            ) return;

            currentIndex = index;

            renderTestimonial(currentIndex);

            restartAutoSlide();

        },

        getCurrentIndex() {
            return currentIndex;
        },

        getAll() {
            return [...testimonials];
        }

    };

});