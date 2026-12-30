/* =========================================================
   AURELIA ESTATES
   USER DASHBOARD MANAGEMENT
   PROPERTY ACTIVITY & PERSONAL OVERVIEW
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =====================================================
       01. DASHBOARD ELEMENTS
    ===================================================== */

    const dashboard = document.querySelector(
        "#userDashboard, .user-dashboard"
    );

    if (!dashboard) return;

    const welcomeMessage = dashboard.querySelector(
        "#dashboardWelcome"
    );

    const savedPropertiesCount = dashboard.querySelector(
        "#dashboardSavedCount"
    );

    const viewedPropertiesCount = dashboard.querySelector(
        "#dashboardViewedCount"
    );

    const bookingCount = dashboard.querySelector(
        "#dashboardBookingCount"
    );

    const savedPropertiesContainer =
        dashboard.querySelector(
            "#dashboardSavedProperties"
        );

    const recentActivityContainer =
        dashboard.querySelector(
            "#dashboardRecentActivity"
        );

    const bookingContainer =
        dashboard.querySelector(
            "#dashboardBookings"
        );


    /* =====================================================
       02. DASHBOARD STORAGE
    ===================================================== */

    const STORAGE_KEYS = {
        viewed: "aurelia-dashboard-viewed",
        activity: "aurelia-dashboard-activity"
    };

    let viewedProperties = readStorage(
        STORAGE_KEYS.viewed,
        []
    );

    let activities = readStorage(
        STORAGE_KEYS.activity,
        []
    );


    /* =====================================================
       03. STORAGE HELPER
    ===================================================== */

    function readStorage(key, fallback) {

        try {

            const value = localStorage.getItem(key);

            return value
                ? JSON.parse(value)
                : fallback;

        } catch (error) {

            console.warn(
                "Dashboard storage error:",
                error
            );

            return fallback;

        }

    }


    function saveStorage(key, value) {

        try {

            localStorage.setItem(
                key,
                JSON.stringify(value)
            );

        } catch (error) {

            console.warn(
                "Unable to save dashboard data:",
                error
            );

        }

    }


    /* =====================================================
       04. HTML ESCAPE
    ===================================================== */

    function escapeHTML(value) {

        return String(value ?? "").replace(
            /[&<>"']/g,
            character => {

                const entities = {
                    "&": "&amp;",
                    "<": "&lt;",
                    ">": "&gt;",
                    '"': "&quot;",
                    "'": "&#039;"
                };

                return entities[character];

            }
        );

    }


    /* =====================================================
       05. GET USER INFORMATION
    ===================================================== */

    function getCurrentUser() {

        if (window.AureliaAuth) {

            return window.AureliaAuth.getUser();

        }

        return null;

    }


    /* =====================================================
       06. WELCOME MESSAGE
    ===================================================== */

    function renderWelcome() {

        if (!welcomeMessage) return;

        const user = getCurrentUser();

        const name = user?.name || "Welcome";

        welcomeMessage.textContent =
            `Welcome back, ${name}!`;

    }


    /* =====================================================
       07. GET PROPERTIES
    ===================================================== */

    function getAllProperties() {

        if (
            window.AureliaProperties &&
            typeof window.AureliaProperties.getAll ===
                "function"
        ) {

            return window.AureliaProperties.getAll();

        }

        return [];

    }


    /* =====================================================
       08. GET SAVED PROPERTIES
    ===================================================== */

    function getSavedProperties() {

        if (
            window.AureliaWishlist &&
            typeof window.AureliaWishlist.getItems ===
                "function"
        ) {

            return window.AureliaWishlist.getItems();

        }

        return readStorage(
            "aurelia-estates-wishlist",
            []
        );

    }


    /* =====================================================
       09. UPDATE DASHBOARD STATISTICS
    ===================================================== */

    function updateStatistics() {

        const saved = getSavedProperties();

        const bookings =
            window.AureliaBooking
                ? window.AureliaBooking.getBookings()
                : [];

        if (savedPropertiesCount) {

            savedPropertiesCount.textContent =
                saved.length;

        }

        if (viewedPropertiesCount) {

            viewedPropertiesCount.textContent =
                viewedProperties.length;

        }

        if (bookingCount) {

            bookingCount.textContent =
                bookings.length;

        }

    }


    /* =====================================================
       10. RENDER SAVED PROPERTIES
    ===================================================== */

    function renderSavedProperties() {

        if (!savedPropertiesContainer) return;

        const saved = getSavedProperties();

        const allProperties = getAllProperties();

        if (!saved.length) {

            savedPropertiesContainer.innerHTML = `
                <div class="dashboard-empty">

                    <i class="far fa-heart"></i>

                    <h4>No Saved Properties Yet</h4>

                    <p>
                        Save your favourite properties
                        to find them here.
                    </p>

                    <button
                        type="button"
                        class="dashboard-explore-btn"
                        data-dashboard-explore
                    >
                        Explore Properties
                    </button>

                </div>
            `;

            return;

        }

        savedPropertiesContainer.innerHTML =
            saved.map(item => {

                const property = allProperties.find(
                    property =>
                        String(property.id) ===
                        String(item.id || item)
                ) || item;

                const title =
                    property.title ||
                    property.name ||
                    "Property";

                return `

                    <article class="dashboard-property-card">

                        <div class="dashboard-property-image">

                            ${
                                property.image
                                    ? `
                                        <img
                                            src="${escapeHTML(property.image)}"
                                            alt="${escapeHTML(title)}"
                                            loading="lazy"
                                        >
                                    `
                                    : `
                                        <div class="dashboard-image-placeholder">
                                            <i class="fas fa-home"></i>
                                        </div>
                                    `
                            }

                        </div>

                        <div class="dashboard-property-info">

                            <h4>
                                ${escapeHTML(title)}
                            </h4>

                            <p>
                                <i class="fas fa-map-marker-alt"></i>
                                ${escapeHTML(property.location || "")}
                            </p>

                            <strong>
                                ${escapeHTML(property.price || "")}
                            </strong>

                            <button
                                type="button"
                                data-dashboard-view="${escapeHTML(property.id)}"
                            >
                                View Property
                            </button>

                        </div>

                    </article>

                `;

            }).join("");

    }


    /* =====================================================
       11. TRACK PROPERTY VIEWS
    ===================================================== */

    function trackPropertyView(propertyId) {

        const property = getAllProperties().find(
            item =>
                String(item.id) === String(propertyId)
        );

        if (!property) return;

        const existingIndex =
            viewedProperties.findIndex(
                item =>
                    String(item.id) ===
                    String(propertyId)
            );

        if (existingIndex !== -1) {

            viewedProperties.splice(
                existingIndex,
                1
            );

        }

        viewedProperties.unshift({

            id: property.id,

            title:
                property.title ||
                property.name ||
                "Property",

            viewedAt: new Date().toISOString()

        });

        viewedProperties =
            viewedProperties.slice(0, 20);

        saveStorage(
            STORAGE_KEYS.viewed,
            viewedProperties
        );

        addActivity(
            "view",
            `Viewed ${property.title || property.name}`
        );

        updateStatistics();

    }


    /* =====================================================
       12. ACTIVITY MANAGEMENT
    ===================================================== */

    function addActivity(type, description) {

        activities.unshift({

            id: Date.now(),

            type,

            description,

            date: new Date().toISOString()

        });

        activities = activities.slice(0, 30);

        saveStorage(
            STORAGE_KEYS.activity,
            activities
        );

        renderActivities();

    }


    /* =====================================================
       13. ACTIVITY ICONS
    ===================================================== */

    function getActivityIcon(type) {

        const icons = {

            view: "fa-eye",

            save: "fa-heart",

            booking: "fa-calendar-check",

            remove: "fa-heart-broken"

        };

        return icons[type] || "fa-bell";

    }


    /* =====================================================
       14. FORMAT ACTIVITY DATE
    ===================================================== */

    function formatDate(dateString) {

        const date = new Date(dateString);

        if (Number.isNaN(date.getTime())) {
            return "Recently";
        }

        return date.toLocaleDateString(
            undefined,
            {
                day: "numeric",
                month: "short",
                year: "numeric"
            }
        );

    }


    /* =====================================================
       15. RENDER RECENT ACTIVITIES
    ===================================================== */

    function renderActivities() {

        if (!recentActivityContainer) return;

        if (!activities.length) {

            recentActivityContainer.innerHTML = `
                <div class="dashboard-empty">
                    <i class="far fa-clock"></i>
                    <p>No recent activity available.</p>
                </div>
            `;

            return;

        }

        recentActivityContainer.innerHTML =
            activities.map(activity => `

                <div class="dashboard-activity-item">

                    <div class="dashboard-activity-icon">

                        <i class="fas ${getActivityIcon(
                            activity.type
                        )}"></i>

                    </div>

                    <div class="dashboard-activity-info">

                        <p>
                            ${escapeHTML(activity.description)}
                        </p>

                        <span>
                            ${formatDate(activity.date)}
                        </span>

                    </div>

                </div>

            `).join("");

    }


    /* =====================================================
       16. RENDER BOOKING INFORMATION
    ===================================================== */

    function renderBookings() {

        if (!bookingContainer) return;

        const bookings =
            window.AureliaBooking
                ? window.AureliaBooking.getBookings()
                : [];

        if (!bookings.length) {

            bookingContainer.innerHTML = `
                <div class="dashboard-empty">

                    <i class="far fa-calendar"></i>

                    <h4>No Appointment Requests</h4>

                    <p>
                        Your property viewing requests
                        will appear here.
                    </p>

                </div>
            `;

            return;

        }

        bookingContainer.innerHTML =
            bookings.map(booking => `

                <article class="dashboard-booking-card">

                    <div>

                        <span class="dashboard-booking-id">
                            ${escapeHTML(booking.id)}
                        </span>

                        <h4>
                            ${escapeHTML(booking.property)}
                        </h4>

                        <p>
                            <i class="far fa-calendar"></i>
                            ${escapeHTML(booking.date)}
                        </p>

                        <p>
                            <i class="far fa-clock"></i>
                            ${escapeHTML(booking.time)}
                        </p>

                    </div>

                    <span class="dashboard-booking-status">
                        ${escapeHTML(booking.status)}
                    </span>

                </article>

            `).join("");

    }


    /* =====================================================
       17. DASHBOARD BUTTON EVENTS
    ===================================================== */

    dashboard.addEventListener("click", event => {

        const exploreButton = event.target.closest(
            "[data-dashboard-explore]"
        );

        const viewButton = event.target.closest(
            "[data-dashboard-view]"
        );

        if (exploreButton) {

            const propertiesSection =
                document.querySelector(
                    "#properties, .properties-section"
                );

            if (propertiesSection) {

                propertiesSection.scrollIntoView({
                    behavior: "smooth"
                });

            }

        }

        if (viewButton) {

            const propertyId =
                viewButton.dataset.dashboardView;

            if (window.AureliaProperties) {

                trackPropertyView(propertyId);

                const property = getAllProperties().find(
                    item =>
                        String(item.id) ===
                        String(propertyId)
                );

                if (property) {

                    document.dispatchEvent(
                        new CustomEvent(
                            "aurelia:dashboard-view-property",
                            {
                                detail: property
                            }
                        )
                    );

                }

            }

        }

    });


    /* =====================================================
       18. LISTEN FOR BOOKING EVENTS
    ===================================================== */

    document.addEventListener(
        "aurelia:booking-created",
        event => {

            const booking = event.detail;

            if (!booking) return;

            addActivity(
                "booking",
                `Requested viewing for ${booking.property}`
            );

            updateStatistics();

            renderBookings();

        }
    );


    /* =====================================================
       19. LISTEN FOR AUTHENTICATION EVENTS
    ===================================================== */

    document.addEventListener(
        "aurelia:auth-state-change",
        () => {

            renderWelcome();

            updateStatistics();

        }
    );


    /* =====================================================
       20. LISTEN FOR WISHLIST CHANGES
    ===================================================== */

    document.addEventListener(
        "aurelia:wishlist-updated",
        () => {

            updateStatistics();

            renderSavedProperties();

        }
    );


    /* =====================================================
       21. REFRESH DASHBOARD
    ===================================================== */

    function refresh() {

        renderWelcome();

        updateStatistics();

        renderSavedProperties();

        renderActivities();

        renderBookings();

    }


    /* =====================================================
       22. PUBLIC DASHBOARD API
    ===================================================== */

    window.AureliaDashboard = {

        refresh,

        trackPropertyView,

        addActivity,

        getViewedProperties() {
            return [...viewedProperties];
        },

        getActivities() {
            return [...activities];
        }

    };


    /* =====================================================
       23. INITIALIZE DASHBOARD
    ===================================================== */

    refresh();

});