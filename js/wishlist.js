/* =========================================================
   AURELIA ESTATES
   PREMIUM WISHLIST MANAGEMENT
   PROPERTY SAVING & COLLECTION SYSTEM
   FILE: wishlist.js
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =====================================================
       01. DOM ELEMENTS
    ===================================================== */

    const wishlistPanel = document.querySelector(".wishlist-panel");

    const wishlistItems = document.querySelector(".wishlist-items");

    const wishlistCount = document.querySelector(".wishlist-count");

    const wishlistToggle = document.querySelector(".wishlist-toggle");

    const wishlistClose = document.querySelector(".wishlist-close");

    const wishlistBackdrop = document.querySelector(".wishlist-backdrop");

    /* =====================================================
       02. WISHLIST STORAGE
    ===================================================== */

    const STORAGE_KEY = "aurelia-estates-wishlist";

    let wishlist = new Set();

    function loadWishlist() {

        try {

            const saved = JSON.parse(
                localStorage.getItem(STORAGE_KEY) || "[]"
            );

            if (Array.isArray(saved)) {

                wishlist = new Set(
                    saved.map(Number).filter(Number.isFinite)
                );

            }

        } catch (error) {

            console.warn("Unable to load wishlist.", error);

            wishlist = new Set();

        }

    }

    function saveWishlist() {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify([...wishlist])
            );

        } catch (error) {

            console.warn("Unable to save wishlist.", error);

        }

    }

    /* =====================================================
       03. PROPERTY DATABASE
    ===================================================== */

    function getProperties() {

        if (
            window.AureliaProperties &&
            typeof window.AureliaProperties.getAll === "function"
        ) {

            return window.AureliaProperties.getAll();

        }

        return [];

    }

    function getPropertyById(id) {

        return getProperties().find(
            property => property.id === Number(id)
        );

    }

    /* =====================================================
       04. TOAST NOTIFICATION
    ===================================================== */

    function notify(message, type = "success") {

        if (typeof window.AureliaToast === "function") {

            window.AureliaToast(message, type);

        } else {

            console.log(message);

        }

    }

    /* =====================================================
       05. UPDATE WISHLIST COUNTER
    ===================================================== */

    function updateCounter() {

        const count = wishlist.size;

        document.querySelectorAll(".wishlist-count").forEach(
            element => {
                element.textContent = count;
            }
        );

        document.querySelectorAll("[data-wishlist-count]").forEach(
            element => {
                element.textContent = count;
            }
        );

    }

    /* =====================================================
       06. UPDATE HEART BUTTONS
    ===================================================== */

    function updateHeartButtons() {

        document.querySelectorAll("[data-wishlist-id]").forEach(
            button => {

                const id = Number(
                    button.dataset.wishlistId
                );

                const isSaved = wishlist.has(id);

                button.classList.toggle("active", isSaved);

                button.setAttribute(
                    "aria-pressed",
                    String(isSaved)
                );

                button.setAttribute(
                    "aria-label",
                    isSaved
                        ? "Remove from wishlist"
                        : "Add to wishlist"
                );

                button.innerHTML = isSaved
                    ? '<i class="fa-solid fa-heart"></i>'
                    : '<i class="fa-regular fa-heart"></i>';

            }
        );

    }

    /* =====================================================
       07. ADD PROPERTY TO WISHLIST
    ===================================================== */

    function addToWishlist(id) {

        const property = getPropertyById(id);

        if (!property) {

            notify("Property not found.", "error");

            return;

        }

        if (wishlist.has(Number(id))) {

            notify("Property is already in your wishlist.");

            return;

        }

        wishlist.add(Number(id));

        saveWishlist();

        updateInterface();

        notify("Property added to your wishlist.");

    }

    /* =====================================================
       08. REMOVE PROPERTY FROM WISHLIST
    ===================================================== */

    function removeFromWishlist(id) {

        const propertyId = Number(id);

        if (!wishlist.has(propertyId)) return;

        wishlist.delete(propertyId);

        saveWishlist();

        updateInterface();

        notify("Property removed from wishlist.");

    }

    /* =====================================================
       09. TOGGLE WISHLIST
    ===================================================== */

    function toggleWishlist(id) {

        const propertyId = Number(id);

        if (wishlist.has(propertyId)) {

            removeFromWishlist(propertyId);

        } else {

            addToWishlist(propertyId);

        }

    }

    /* =====================================================
       10. RENDER WISHLIST
    ===================================================== */

    function renderWishlist() {

        if (!wishlistItems) return;

        const savedProperties = getProperties().filter(
            property => wishlist.has(property.id)
        );

        if (savedProperties.length === 0) {

            wishlistItems.innerHTML = `

                <div class="wishlist-empty">

                    <div class="wishlist-empty-icon">
                        <i class="fa-regular fa-heart"></i>
                    </div>

                    <h3>Your Wishlist is Empty</h3>

                    <p>
                        Save your favourite properties here
                        and explore them whenever you want.
                    </p>

                    <button
                        type="button"
                        class="btn btn-primary wishlist-explore"
                    >
                        Explore Properties
                    </button>

                </div>

            `;

            return;

        }

        wishlistItems.innerHTML = savedProperties.map(property => `

            <article class="wishlist-item">

                <div class="wishlist-item-image">

                    <img
                        src="${property.image}"
                        alt="${property.title}"
                        loading="lazy"
                    >

                </div>

                <div class="wishlist-item-info">

                    <h4>${property.title}</h4>

                    <p class="wishlist-location">
                        <i class="fa-solid fa-location-dot"></i>
                        ${property.location}
                    </p>

                    <strong>${property.priceLabel}</strong>

                    <div class="wishlist-item-actions">

                        <button
                            type="button"
                            class="wishlist-view"
                            data-wishlist-view="${property.id}"
                        >
                            View
                        </button>

                        <button
                            type="button"
                            class="wishlist-remove"
                            data-wishlist-remove="${property.id}"
                            aria-label="Remove ${property.title}"
                        >
                            <i class="fa-solid fa-trash"></i>
                        </button>

                    </div>

                </div>

            </article>

        `).join("");

    }

    /* =====================================================
       11. UPDATE COMPLETE INTERFACE
    ===================================================== */

    function updateInterface() {

        updateCounter();

        updateHeartButtons();

        renderWishlist();

        document.dispatchEvent(
            new CustomEvent("wishlistUpdated", {
                detail: {
                    count: wishlist.size,
                    propertyIds: [...wishlist]
                }
            })
        );

    }

    /* =====================================================
       12. OPEN WISHLIST PANEL
    ===================================================== */

    function openWishlist() {

        if (!wishlistPanel) return;

        wishlistPanel.classList.add("active");

        if (wishlistBackdrop) {
            wishlistBackdrop.classList.add("active");
        }

        document.body.classList.add("wishlist-open");

        wishlistPanel.setAttribute("aria-hidden", "false");

        renderWishlist();

    }

    /* =====================================================
       13. CLOSE WISHLIST PANEL
    ===================================================== */

    function closeWishlist() {

        if (!wishlistPanel) return;

        wishlistPanel.classList.remove("active");

        if (wishlistBackdrop) {
            wishlistBackdrop.classList.remove("active");
        }

        document.body.classList.remove("wishlist-open");

        wishlistPanel.setAttribute("aria-hidden", "true");

    }

    /* =====================================================
       14. EVENT LISTENERS
    ===================================================== */

    document.addEventListener("click", event => {

        const heartButton = event.target.closest(
            "[data-wishlist-id]"
        );

        if (heartButton) {

            event.preventDefault();

            toggleWishlist(
                heartButton.dataset.wishlistId
            );

            return;

        }

        const removeButton = event.target.closest(
            "[data-wishlist-remove]"
        );

        if (removeButton) {

            removeFromWishlist(
                removeButton.dataset.wishlistRemove
            );

            return;

        }

        const viewButton = event.target.closest(
            "[data-wishlist-view]"
        );

        if (viewButton) {

            const id = Number(
                viewButton.dataset.wishlistView
            );

            closeWishlist();

            if (
                window.AureliaProperties &&
                typeof window.AureliaProperties.openDetails === "function"
            ) {

                window.AureliaProperties.openDetails(id);

            }

            return;

        }

        const exploreButton = event.target.closest(
            ".wishlist-explore"
        );

        if (exploreButton) {

            closeWishlist();

            const propertiesSection = document.querySelector(
                "#properties"
            );

            if (propertiesSection) {

                propertiesSection.scrollIntoView({
                    behavior: "smooth"
                });

            }

            return;

        }

    });

    /* =====================================================
       15. WISHLIST TOGGLE BUTTON
    ===================================================== */

    if (wishlistToggle) {

        wishlistToggle.addEventListener("click", openWishlist);

    }

    /* =====================================================
       16. WISHLIST CLOSE BUTTON
    ===================================================== */

    if (wishlistClose) {

        wishlistClose.addEventListener("click", closeWishlist);

    }

    /* =====================================================
       17. WISHLIST BACKDROP
    ===================================================== */

    if (wishlistBackdrop) {

        wishlistBackdrop.addEventListener("click", closeWishlist);

    }

    /* =====================================================
       18. KEYBOARD ACCESSIBILITY
    ===================================================== */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeWishlist();

        }

    });

    /* =====================================================
       19. PUBLIC WISHLIST API
    ===================================================== */

    window.AureliaWishlist = {

        add: addToWishlist,

        remove: removeFromWishlist,

        toggle: toggleWishlist,

        open: openWishlist,

        close: closeWishlist,

        getAll() {

            return getProperties().filter(
                property => wishlist.has(property.id)
            );

        },

        getCount() {

            return wishlist.size;

        },

        clear() {

            wishlist.clear();

            saveWishlist();

            updateInterface();

            notify("Wishlist cleared.");

        }

    };

    /* =====================================================
       20. INITIALIZE WISHLIST
    ===================================================== */

    loadWishlist();

    updateInterface();

    console.log(
        "Aurelia Estates: Wishlist System Initialized."
    );

});