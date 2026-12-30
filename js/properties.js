/* =========================================================
   AURELIA ESTATES
   PREMIUM PROPERTY MANAGEMENT
   PROPERTY LISTING, SEARCH & FILTERING
   FILE: properties.js
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";


    /* =====================================================
       01. PROPERTY DATABASE
    ===================================================== */

    const properties = [

        {
            id: 1,
            title: "The Grand Residence",
            location: "ECR, Chennai",
            price: 28500000,
            priceLabel: "₹2.85 Cr",
            type: "Villa",
            category: "residential",
            bedrooms: 4,
            bathrooms: 4,
            area: 3200,
            status: "For Sale",
            featured: true,
            image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
            description: "A stunning luxury residence featuring contemporary architecture, spacious interiors and premium amenities."
        },

        {
            id: 2,
            title: "Azure Sky Apartments",
            location: "OMR, Chennai",
            price: 12500000,
            priceLabel: "₹1.25 Cr",
            type: "Apartment",
            category: "residential",
            bedrooms: 3,
            bathrooms: 3,
            area: 1850,
            status: "For Sale",
            featured: true,
            image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
            description: "Modern apartment living with elegant interiors, excellent connectivity and thoughtfully designed spaces."
        },

        {
            id: 3,
            title: "The Palm Estate",
            location: "Neelankarai, Chennai",
            price: 42000000,
            priceLabel: "₹4.20 Cr",
            type: "Villa",
            category: "residential",
            bedrooms: 5,
            bathrooms: 5,
            area: 4500,
            status: "For Sale",
            featured: true,
            image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=85",
            description: "An exclusive estate combining sophisticated design, generous living spaces and a peaceful setting."
        },

        {
            id: 4,
            title: "Urban Heights",
            location: "Anna Nagar, Chennai",
            price: 9800000,
            priceLabel: "₹98 L",
            type: "Apartment",
            category: "residential",
            bedrooms: 2,
            bathrooms: 2,
            area: 1450,
            status: "For Sale",
            featured: false,
            image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
            description: "A beautifully planned apartment with comfortable interiors and convenient access to city facilities."
        },

        {
            id: 5,
            title: "Emerald Business Plaza",
            location: "Guindy, Chennai",
            price: 35000000,
            priceLabel: "₹3.50 Cr",
            type: "Commercial",
            category: "commercial",
            bedrooms: 0,
            bathrooms: 3,
            area: 5000,
            status: "For Sale",
            featured: false,
            image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
            description: "A premium commercial space designed for modern businesses and professional environments."
        },

        {
            id: 6,
            title: "Serenity Garden Villa",
            location: "Porur, Chennai",
            price: 18500000,
            priceLabel: "₹1.85 Cr",
            type: "Villa",
            category: "residential",
            bedrooms: 4,
            bathrooms: 3,
            area: 2800,
            status: "For Sale",
            featured: false,
            image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
            description: "A peaceful family home featuring stylish architecture, comfortable rooms and attractive outdoor spaces."
        },

        {
            id: 7,
            title: "The Executive Suites",
            location: "T Nagar, Chennai",
            price: 65000,
            priceLabel: "₹65,000 / month",
            type: "Apartment",
            category: "rental",
            bedrooms: 2,
            bathrooms: 2,
            area: 1200,
            status: "For Rent",
            featured: false,
            image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=85",
            description: "A furnished executive apartment offering convenient city living and modern interiors."
        },

        {
            id: 8,
            title: "Horizon Luxury Home",
            location: "Adyar, Chennai",
            price: 31500000,
            priceLabel: "₹3.15 Cr",
            type: "Villa",
            category: "residential",
            bedrooms: 4,
            bathrooms: 4,
            area: 3600,
            status: "For Sale",
            featured: true,
            image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1000&q=85",
            description: "A refined property with premium finishes, spacious rooms and an elegant contemporary appearance."
        }

    ];


    /* =====================================================
       02. DOM ELEMENTS
    ===================================================== */

    const propertyGrid = document.querySelector("#propertiesGrid")
        || document.querySelector(".properties-grid");

    const searchInput = document.querySelector("#propertySearch");

    const locationFilter = document.querySelector("#locationFilter");

    const typeFilter = document.querySelector("#propertyType");

    const priceFilter = document.querySelector("#priceRange");

    const searchForm = document.querySelector("#propertySearchForm")
        || document.querySelector(".property-search-form");

    const resultCount = document.querySelector("#resultCount");

    const sortSelect = document.querySelector("#sortProperties");

    const resetButton = document.querySelector("#resetFilters");


    /* =====================================================
       03. PROPERTY CARD TEMPLATE
    ===================================================== */

    function createPropertyCard(property) {

        const bedrooms = property.bedrooms > 0
            ? `${property.bedrooms} Beds`
            : "Commercial";

        const bathrooms = property.bathrooms > 0
            ? `${property.bathrooms} Baths`
            : "N/A";

        return `

            <article class="property-card" data-property-id="${property.id}">

                <div class="property-image">

                    <img
                        src="${property.image}"
                        alt="${property.title}"
                        loading="lazy"
                    >

                    <span class="property-badge">
                        ${property.featured ? "Featured" : property.status}
                    </span>

                    <button
                        class="wishlist-button"
                        type="button"
                        data-wishlist-id="${property.id}"
                        aria-label="Add ${property.title} to wishlist"
                    >
                        <i class="fa-regular fa-heart"></i>
                    </button>

                </div>

                <div class="property-card-content">

                    <div class="property-location">
                        <i class="fa-solid fa-location-dot"></i>
                        ${property.location}
                    </div>

                    <h3 class="property-card-title">
                        ${property.title}
                    </h3>

                    <p class="property-description">
                        ${property.description}
                    </p>

                    <div class="property-features">

                        <span>
                            <i class="fa-solid fa-bed"></i>
                            ${bedrooms}
                        </span>

                        <span>
                            <i class="fa-solid fa-bath"></i>
                            ${bathrooms}
                        </span>

                        <span>
                            <i class="fa-solid fa-ruler-combined"></i>
                            ${property.area} Sq.Ft
                        </span>

                    </div>

                    <div class="property-card-footer">

                        <div class="property-price">
                            ${property.priceLabel}
                        </div>

                        <button
                            class="btn btn-outline property-details-btn"
                            type="button"
                            data-property-id="${property.id}"
                        >
                            View Details
                        </button>

                    </div>

                </div>

            </article>

        `;

    }


    /* =====================================================
       04. RENDER PROPERTIES
    ===================================================== */

    function renderProperties(list) {

        if (!propertyGrid) return;

        if (list.length === 0) {

            propertyGrid.innerHTML = `

                <div class="empty-state">

                    <i class="fa-solid fa-house-circle-xmark"></i>

                    <h3>No Properties Found</h3>

                    <p>
                        We couldn't find properties matching your search.
                        Try changing your filters.
                    </p>

                    <button
                        class="btn btn-primary"
                        type="button"
                        id="emptyResetButton"
                    >
                        Clear Filters
                    </button>

                </div>

            `;

            const emptyResetButton = document.querySelector(
                "#emptyResetButton"
            );

            if (emptyResetButton) {
                emptyResetButton.addEventListener("click", resetFilters);
            }

        } else {

            propertyGrid.innerHTML = list
                .map(createPropertyCard)
                .join("");

        }

        if (resultCount) {

            resultCount.textContent =
                `${list.length} Properties Found`;

        }

        document.dispatchEvent(
            new CustomEvent("propertiesRendered", {
                detail: {
                    properties: list
                }
            })
        );

    }


    /* =====================================================
       05. PROPERTY FILTERING
    ===================================================== */

    function filterProperties() {

        let filtered = [...properties];

        const searchValue = searchInput
            ? searchInput.value.trim().toLowerCase()
            : "";

        const selectedLocation = locationFilter
            ? locationFilter.value.toLowerCase()
            : "";

        const selectedType = typeFilter
            ? typeFilter.value.toLowerCase()
            : "";

        const selectedPrice = priceFilter
            ? priceFilter.value
            : "";


        if (searchValue) {

            filtered = filtered.filter(property => {

                return (
                    property.title.toLowerCase().includes(searchValue) ||
                    property.location.toLowerCase().includes(searchValue) ||
                    property.type.toLowerCase().includes(searchValue)
                );

            });

        }


        if (selectedLocation) {

            filtered = filtered.filter(property =>
                property.location.toLowerCase().includes(selectedLocation)
            );

        }


        if (selectedType) {

            filtered = filtered.filter(property =>
                property.type.toLowerCase() === selectedType ||
                property.category.toLowerCase() === selectedType
            );

        }


        if (selectedPrice) {

            const ranges = {
                under1cr: [0, 10000000],
                "1to2cr": [10000000, 20000000],
                "2to5cr": [20000000, 50000000],
                above5cr: [50000000, Infinity]
            };

            const range = ranges[selectedPrice];

            if (range) {

                filtered = filtered.filter(property =>
                    property.price >= range[0] &&
                    property.price < range[1]
                );

            }

        }


        if (sortSelect && sortSelect.value) {

            switch (sortSelect.value) {

                case "price-low":
                    filtered.sort((a, b) => a.price - b.price);
                    break;

                case "price-high":
                    filtered.sort((a, b) => b.price - a.price);
                    break;

                case "area-high":
                    filtered.sort((a, b) => b.area - a.area);
                    break;

                case "newest":
                    filtered.sort((a, b) => b.id - a.id);
                    break;

            }

        }


        renderProperties(filtered);

    }


    /* =====================================================
       06. SEARCH EVENTS
    ===================================================== */

    if (searchInput) {

        searchInput.addEventListener("input", filterProperties);

    }


    if (locationFilter) {

        locationFilter.addEventListener("change", filterProperties);

    }


    if (typeFilter) {

        typeFilter.addEventListener("change", filterProperties);

    }


    if (priceFilter) {

        priceFilter.addEventListener("change", filterProperties);

    }


    if (sortSelect) {

        sortSelect.addEventListener("change", filterProperties);

    }


    if (searchForm) {

        searchForm.addEventListener("submit", event => {

            event.preventDefault();

            filterProperties();

            if (propertyGrid) {
                propertyGrid.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    }


    /* =====================================================
       07. RESET FILTERS
    ===================================================== */

    function resetFilters() {

        if (searchInput) searchInput.value = "";

        if (locationFilter) locationFilter.value = "";

        if (typeFilter) typeFilter.value = "";

        if (priceFilter) priceFilter.value = "";

        if (sortSelect) sortSelect.value = "";

        renderProperties(properties);

    }


    if (resetButton) {

        resetButton.addEventListener("click", resetFilters);

    }


    /* =====================================================
       08. WISHLIST MANAGEMENT
    ===================================================== */

    const wishlist = new Set();

    function updateWishlistButton(button, isSaved) {

        button.classList.toggle("active", isSaved);

        button.innerHTML = isSaved
            ? '<i class="fa-solid fa-heart"></i>'
            : '<i class="fa-regular fa-heart"></i>';

        button.setAttribute(
            "aria-pressed",
            String(isSaved)
        );

    }


    function toggleWishlist(propertyId, button) {

        const id = Number(propertyId);

        if (!properties.some(property => property.id === id)) {
            return;
        }

        if (wishlist.has(id)) {

            wishlist.delete(id);

            if (button) {
                updateWishlistButton(button, false);
            }

            showPropertyToast("Removed from wishlist.");

        } else {

            wishlist.add(id);

            if (button) {
                updateWishlistButton(button, true);
            }

            showPropertyToast("Added to wishlist.");

        }

        updateWishlistPanel();

    }


    /* =====================================================
       09. WISHLIST PANEL
    ===================================================== */

    function updateWishlistPanel() {

        const wishlistItems = document.querySelector(".wishlist-items");

        const wishlistCount = document.querySelector(".wishlist-count");

        if (wishlistCount) {
            wishlistCount.textContent = wishlist.size;
        }

        if (!wishlistItems) return;

        const savedProperties = properties.filter(property =>
            wishlist.has(property.id)
        );

        if (savedProperties.length === 0) {

            wishlistItems.innerHTML = `
                <p class="wishlist-empty">
                    Your wishlist is currently empty.
                </p>
            `;

            return;

        }

        wishlistItems.innerHTML = savedProperties.map(property => `

            <div class="wishlist-item">

                <img
                    src="${property.image}"
                    alt="${property.title}"
                    loading="lazy"
                >

                <div class="wishlist-item-info">

                    <h4>${property.title}</h4>

                    <p>${property.priceLabel}</p>

                    <button
                        type="button"
                        class="wishlist-remove"
                        data-remove-wishlist="${property.id}"
                    >
                        Remove
                    </button>

                </div>

            </div>

        `).join("");

    }


    /* =====================================================
       10. PROPERTY DETAILS MODAL
    ===================================================== */

    function openPropertyDetails(propertyId) {

        const property = properties.find(
            item => item.id === Number(propertyId)
        );

        if (!property) return;

        const modal = document.querySelector(".quick-view-overlay");

        const modalContent = document.querySelector(
            ".quick-view-content"
        );

        if (!modal || !modalContent) {

            showPropertyToast(
                "Property details are currently unavailable.",
                "error"
            );

            return;

        }

        modalContent.innerHTML = `

            <div class="quick-view-image">

                <img
                    src="${property.image}"
                    alt="${property.title}"
                >

            </div>

            <div class="quick-view-details">

                <span class="property-location">
                    ${property.location}
                </span>

                <h2>${property.title}</h2>

                <h3 class="property-price">
                    ${property.priceLabel}
                </h3>

                <p>${property.description}</p>

                <div class="property-features">

                    <span>${property.bedrooms} Bedrooms</span>

                    <span>${property.bathrooms} Bathrooms</span>

                    <span>${property.area} Sq.Ft</span>

                </div>

                <p>
                    Property Type: ${property.type}
                </p>

                <p>
                    Status: ${property.status}
                </p>

                <button
                    type="button"
                    class="btn btn-primary modal-contact-btn"
                    data-contact-property="${property.id}"
                >
                    Enquire Now
                </button>

            </div>

        `;

        modal.classList.add("active");

        document.body.classList.add("modal-open");

        const closeButton = modal.querySelector(
            ".quick-view-close"
        );

        if (closeButton) {
            closeButton.focus();
        }

    }


    function closePropertyDetails() {

        const modal = document.querySelector(".quick-view-overlay");

        if (!modal) return;

        modal.classList.remove("active");

        document.body.classList.remove("modal-open");

    }


    /* =====================================================
       11. PROPERTY EVENT DELEGATION
    ===================================================== */

    document.addEventListener("click", event => {

        const wishlistButton = event.target.closest(
            "[data-wishlist-id]"
        );

        if (wishlistButton) {

            event.preventDefault();

            toggleWishlist(
                wishlistButton.dataset.wishlistId,
                wishlistButton
            );

            return;

        }


        const detailsButton = event.target.closest(
            ".property-details-btn"
        );

        if (detailsButton) {

            openPropertyDetails(
                detailsButton.dataset.propertyId
            );

            return;

        }


        const removeButton = event.target.closest(
            "[data-remove-wishlist]"
        );

        if (removeButton) {

            const id = Number(
                removeButton.dataset.removeWishlist
            );

            wishlist.delete(id);

            updateWishlistPanel();

            const propertyButton = document.querySelector(
                `[data-wishlist-id="${id}"]`
            );

            if (propertyButton) {
                updateWishlistButton(propertyButton, false);
            }

            showPropertyToast("Removed from wishlist.");

            return;

        }


        const closeButton = event.target.closest(
            ".quick-view-close"
        );

        if (closeButton) {

            closePropertyDetails();

            return;

        }


        const modal = document.querySelector(
            ".quick-view-overlay"
        );

        if (modal && event.target === modal) {
            closePropertyDetails();
        }

    });


    /* =====================================================
       12. MODAL ESCAPE KEY
    ===================================================== */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closePropertyDetails();
        }

    });


    /* =====================================================
       13. PROPERTY ENQUIRY
    ===================================================== */

    document.addEventListener("click", event => {

        const contactButton = event.target.closest(
            "[data-contact-property]"
        );

        if (!contactButton) return;

        const propertyId = Number(
            contactButton.dataset.contactProperty
        );

        const property = properties.find(
            item => item.id === propertyId
        );

        if (!property) return;

        closePropertyDetails();

        const contactSection = document.querySelector(
            "#contact"
        );

        const messageField = document.querySelector(
            "#contactMessage"
        );

        if (messageField) {

            messageField.value =
                `I am interested in ${property.title} located in ${property.location}. Please share more details.`;

        }

        if (contactSection) {

            contactSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });


    /* =====================================================
       14. PROPERTY TOAST
    ===================================================== */

    function showPropertyToast(message, type = "success") {

        if (typeof window.AureliaToast === "function") {

            window.AureliaToast(message, type);

            return;

        }

        console.log(message);

    }


    /* =====================================================
       15. PUBLIC PROPERTY API
    ===================================================== */

    window.AureliaProperties = {

        getAll() {
            return [...properties];
        },

        getById(id) {
            return properties.find(
                property => property.id === Number(id)
            ) || null;
        },

        getWishlist() {
            return properties.filter(
                property => wishlist.has(property.id)
            );
        },

        search(query) {

            const value = String(query).toLowerCase();

            return properties.filter(property =>
                property.title.toLowerCase().includes(value) ||
                property.location.toLowerCase().includes(value)
            );

        },

        filter: filterProperties,

        reset: resetFilters,

        openDetails: openPropertyDetails

    };


    /* =====================================================
       16. INITIAL RENDER
    ===================================================== */

    renderProperties(properties);

    updateWishlistPanel();


    console.log(
        "Aurelia Estates: Property Management Initialized."
    );

});