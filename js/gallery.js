/* =========================================================
   AURELIA ESTATES
   PREMIUM PROPERTY IMAGE GALLERY
   FILE: gallery.js
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =====================================================
       01. ELEMENTS
    ===================================================== */

    const galleries = document.querySelectorAll(
        "[data-property-gallery], .property-gallery"
    );

    if (!galleries.length) return;

    /* =====================================================
       02. GALLERY STATE
    ===================================================== */

    let activeGallery = null;
    let activeIndex = 0;

    /* =====================================================
       03. CREATE LIGHTBOX
    ===================================================== */

    let lightbox = document.querySelector("#galleryLightbox");

    if (!lightbox) {

        lightbox = document.createElement("div");

        lightbox.id = "galleryLightbox";
        lightbox.className = "gallery-lightbox";

        lightbox.setAttribute("aria-hidden", "true");

        lightbox.innerHTML = `
            <div class="gallery-lightbox-backdrop"></div>

            <div
                class="gallery-lightbox-content"
                role="dialog"
                aria-modal="true"
                aria-label="Property image gallery"
            >

                <button
                    type="button"
                    class="gallery-close"
                    aria-label="Close gallery"
                >
                    &times;
                </button>

                <button
                    type="button"
                    class="gallery-prev"
                    aria-label="Previous image"
                >
                    &#10094;
                </button>

                <div class="gallery-image-wrapper">
                    <img
                        class="gallery-main-image"
                        src=""
                        alt=""
                    >
                </div>

                <button
                    type="button"
                    class="gallery-next"
                    aria-label="Next image"
                >
                    &#10095;
                </button>

                <div class="gallery-image-counter"></div>

                <div class="gallery-thumbnails"></div>

            </div>
        `;

        document.body.appendChild(lightbox);

    }

    const mainImage = lightbox.querySelector(
        ".gallery-main-image"
    );

    const closeButton = lightbox.querySelector(
        ".gallery-close"
    );

    const previousButton = lightbox.querySelector(
        ".gallery-prev"
    );

    const nextButton = lightbox.querySelector(
        ".gallery-next"
    );

    const backdrop = lightbox.querySelector(
        ".gallery-lightbox-backdrop"
    );

    const counter = lightbox.querySelector(
        ".gallery-image-counter"
    );

    const thumbnails = lightbox.querySelector(
        ".gallery-thumbnails"
    );

    /* =====================================================
       04. GET GALLERY IMAGES
    ===================================================== */

    function getImages(gallery) {

        return Array.from(
            gallery.querySelectorAll("img")
        ).map(image => ({
            src: image.currentSrc || image.src,
            alt: image.alt || "Property image",
            thumbnail: image.dataset.thumbnail || image.src
        })).filter(image => image.src);

    }

    /* =====================================================
       05. UPDATE MAIN IMAGE
    ===================================================== */

    function updateImage() {

        if (!activeGallery) return;

        const images = getImages(activeGallery);

        if (!images.length) return;

        activeIndex =
            (activeIndex + images.length) % images.length;

        const image = images[activeIndex];

        mainImage.src = image.src;
        mainImage.alt = image.alt;

        counter.textContent =
            `${activeIndex + 1} / ${images.length}`;

        updateThumbnails(images);

        previousButton.disabled = images.length <= 1;
        nextButton.disabled = images.length <= 1;

    }

    /* =====================================================
       06. UPDATE THUMBNAILS
    ===================================================== */

    function updateThumbnails(images) {

        thumbnails.innerHTML = "";

        images.forEach((image, index) => {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "gallery-thumbnail";

            button.classList.toggle(
                "active",
                index === activeIndex
            );

            button.setAttribute(
                "aria-label",
                `View image ${index + 1}`
            );

            const thumbnail = document.createElement("img");

            thumbnail.src = image.thumbnail;
            thumbnail.alt = image.alt;
            thumbnail.loading = "lazy";

            button.appendChild(thumbnail);

            button.addEventListener("click", () => {

                activeIndex = index;
                updateImage();

            });

            thumbnails.appendChild(button);

        });

    }

    /* =====================================================
       07. OPEN GALLERY
    ===================================================== */

    function openGallery(gallery, index = 0) {

        const images = getImages(gallery);

        if (!images.length) return;

        activeGallery = gallery;
        activeIndex = index;

        lightbox.classList.add("active");

        lightbox.setAttribute(
            "aria-hidden",
            "false"
        );

        document.body.classList.add("modal-open");

        updateImage();

        closeButton.focus();

    }

    /* =====================================================
       08. CLOSE GALLERY
    ===================================================== */

    function closeGallery() {

        if (!lightbox.classList.contains("active")) return;

        lightbox.classList.remove("active");

        lightbox.setAttribute(
            "aria-hidden",
            "true"
        );

        document.body.classList.remove("modal-open");

        activeGallery = null;

        mainImage.removeAttribute("src");

    }

    /* =====================================================
       09. NAVIGATION
    ===================================================== */

    function nextImage() {

        if (!activeGallery) return;

        activeIndex++;
        updateImage();

    }

    function previousImage() {

        if (!activeGallery) return;

        activeIndex--;
        updateImage();

    }

    /* =====================================================
       10. GALLERY IMAGE CLICK
    ===================================================== */

    galleries.forEach(gallery => {

        gallery.querySelectorAll("img").forEach(
            (image, index) => {

                image.style.cursor = "zoom-in";

                image.addEventListener("click", () => {

                    openGallery(gallery, index);

                });

            }
        );

    });

    /* =====================================================
       11. BUTTON EVENTS
    ===================================================== */

    closeButton.addEventListener(
        "click",
        closeGallery
    );

    backdrop.addEventListener(
        "click",
        closeGallery
    );

    nextButton.addEventListener(
        "click",
        nextImage
    );

    previousButton.addEventListener(
        "click",
        previousImage
    );

    /* =====================================================
       12. KEYBOARD NAVIGATION
    ===================================================== */

    document.addEventListener("keydown", event => {

        if (!lightbox.classList.contains("active")) {
            return;
        }

        if (event.key === "Escape") {
            closeGallery();
        }

        if (event.key === "ArrowRight") {
            nextImage();
        }

        if (event.key === "ArrowLeft") {
            previousImage();
        }

    });

    /* =====================================================
       13. TOUCH SWIPE SUPPORT
    ===================================================== */

    let touchStartX = 0;

    lightbox.addEventListener("touchstart", event => {

        touchStartX = event.changedTouches[0].screenX;

    }, { passive: true });

    lightbox.addEventListener("touchend", event => {

        const touchEndX =
            event.changedTouches[0].screenX;

        const difference = touchStartX - touchEndX;

        if (Math.abs(difference) < 50) return;

        if (difference > 0) {
            nextImage();
        } else {
            previousImage();
        }

    }, { passive: true });

    /* =====================================================
       14. PUBLIC GALLERY API
    ===================================================== */

    window.AureliaGallery = {

        open: openGallery,

        close: closeGallery,

        next: nextImage,

        previous: previousImage,

        getCurrentIndex: () => activeIndex

    };

});