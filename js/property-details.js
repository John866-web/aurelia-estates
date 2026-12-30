/* =========================================================
   AURELIA ESTATES
   PROPERTY DETAILS MANAGEMENT
   FILE: property-details.js
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =====================================================
       01. PROPERTY DATABASE ACCESS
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

    function findProperty(id) {

        return getProperties().find(property =>
            String(property.id) === String(id)
        );

    }

    /* =====================================================
       02. FORMAT PRICE
    ===================================================== */

    function formatPrice(price) {

        if (typeof price === "number") {

            return new Intl.NumberFormat("en-IN", {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0
            }).format(price);

        }

        return price || "Price on request";

    }

    /* =====================================================
       03. CREATE PROPERTY DETAILS
    ===================================================== */

    function createDetails(property) {

        if (!property) return null;

        const details = document.createElement("div");

        details.className = "property-detail-view";

        const title = property.title || property.name || "Property";

        const image = property.image || "";

        details.innerHTML = `
            <div class="property-detail-image">
                <img
                    src="${escapeAttribute(image)}"
                    alt="${escapeAttribute(title)}"
                    loading="lazy"
                >
            </div>

            <div class="property-detail-content">

                <span class="property-detail-type">
                    ${escapeHTML(property.type || "Property")}
                </span>

                <h2>${escapeHTML(title)}</h2>

                <p class="property-detail-location">
                    ${escapeHTML(property.location || "Location unavailable")}
                </p>

                <h3 class="property-detail-price">
                    ${escapeHTML(formatPrice(property.price))}
                </h3>

                <div class="property-detail-features">

                    <div>
                        <strong>${Number(property.beds) || 0}</strong>
                        <span>Bedrooms</span>
                    </div>

                    <div>
                        <strong>${Number(property.baths) || 0}</strong>
                        <span>Bathrooms</span>
                    </div>

                    <div>
                        <strong>${Number(property.area) || 0}</strong>
                        <span>Sq. Ft.</span>
                    </div>

                </div>

                <p class="property-detail-description">
                    ${escapeHTML(
                        property.description ||
                        "Contact our property consultants for complete details."
                    )}
                </p>

                <button
                    type="button"
                    class="btn btn-primary property-detail-enquire"
                    data-enquire-id="${escapeAttribute(property.id)}"
                >
                    Enquire About This Property
                </button>

            </div>
        `;

        return details;

    }

    /* =====================================================
       04. HTML SECURITY HELPERS
    ===================================================== */

    function escapeHTML(value) {

        return String(value ?? "").replace(
            /[&<>"']/g,
            character => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            })[character]
        );

    }

    function escapeAttribute(value) {

        return escapeHTML(value);

    }

    /* =====================================================
       05. OPEN PROPERTY DETAILS
    ===================================================== */

    function openDetails(id) {

        const property = findProperty(id);

        if (!property) return;

        let container = document.querySelector(
            "#propertyDetailsModal"
        );

        if (!container) {

            container = document.createElement("div");

            container.id = "propertyDetailsModal";
            container.className = "property-details-modal";

            container.setAttribute("aria-hidden", "true");

            container.innerHTML = `
                <div class="property-details-backdrop"></div>

                <div
                    class="property-details-dialog"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="propertyDetailsTitle"
                >

                    <button
                        type="button"
                        class="property-details-close"
                        aria-label="Close property details"
                    >
                        &times;
                    </button>

                    <div class="property-details-body"></div>

                </div>
            `;

            document.body.appendChild(container);

            container.querySelector(
                ".property-details-close"
            ).addEventListener("click", closeDetails);

            container.querySelector(
                ".property-details-backdrop"
            ).addEventListener("click", closeDetails);

        }

        const body = container.querySelector(
            ".property-details-body"
        );

        body.replaceChildren(createDetails(property));

        container.classList.add("active");
        container.setAttribute("aria-hidden", "false");

        document.body.classList.add("modal-open");

        const closeButton = container.querySelector(
            ".property-details-close"
        );

        closeButton.focus();

        document.dispatchEvent(
            new CustomEvent("aurelia:property-open", {
                detail: { property }
            })
        );

    }

    /* =====================================================
       06. CLOSE PROPERTY DETAILS
    ===================================================== */

    function closeDetails() {

        const container = document.querySelector(
            "#propertyDetailsModal"
        );

        if (!container) return;

        container.classList.remove("active");
        container.setAttribute("aria-hidden", "true");

        document.body.classList.remove("modal-open");

        document.dispatchEvent(
            new CustomEvent("aurelia:property-close")
        );

    }

    /* =====================================================
       07. ENQUIRY BUTTON
    ===================================================== */

    document.addEventListener("click", event => {

        const button = event.target.closest(
            "[data-enquire-id]"
        );

        if (!button) return;

        const property = findProperty(
            button.dataset.enquireId
        );

        if (!property) return;

        closeDetails();

        if (window.AureliaContact) {

            window.AureliaContact.prefill({
                subject: `Property Enquiry - ${property.title || property.name}`
            });

        }

    });

    /* =====================================================
       08. KEYBOARD SUPPORT
    ===================================================== */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeDetails();
        }

    });

    /* =====================================================
       09. PROPERTY CARD INTEGRATION
    ===================================================== */

    document.addEventListener("click", event => {

        const button = event.target.closest(
            "[data-property-details]"
        );

        if (!button) return;

        openDetails(button.dataset.propertyDetails);

    });

    /* =====================================================
       10. PUBLIC PROPERTY DETAILS API
    ===================================================== */

    window.AureliaPropertyDetails = {

        open: openDetails,

        close: closeDetails,

        find: findProperty,

        getAll: getProperties

    };

});