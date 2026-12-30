/* =========================================================
   AURELIA ESTATES
   ADVANCED PROPERTY SEARCH ENGINE
   LIVE SEARCH, FILTERS & SORTING
   FILE: search.js
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =====================================================
       01. ELEMENT SELECTORS
    ===================================================== */

    const searchInput = document.querySelector("#propertySearch");

    const locationFilter = document.querySelector("#locationFilter");

    const typeFilter = document.querySelector("#propertyType");

    const priceFilter = document.querySelector("#priceRange");

    const searchForm = document.querySelector("#propertySearchForm")
        || document.querySelector(".property-search-form");

    const sortSelect = document.querySelector("#sortProperties");

    const resetButton = document.querySelector("#resetFilters");

    const resultCount = document.querySelector("#resultCount");

    const propertyGrid = document.querySelector("#propertiesGrid")
        || document.querySelector(".properties-grid");

    /* =====================================================
       02. SEARCH CONFIGURATION
    ===================================================== */

    const searchConfig = {
        debounceDelay: 250,
        minimumQueryLength: 0,
        defaultSort: "featured"
    };

    /* =====================================================
       03. SEARCH STATE
    ===================================================== */

    let searchState = {
        query: "",
        location: "",
        type: "",
        price: "",
        sort: searchConfig.defaultSort
    };

    let searchTimer = null;

    /* =====================================================
       04. GET PROPERTY DATABASE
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

    /* =====================================================
       05. PRICE RANGE CONFIGURATION
    ===================================================== */

    const priceRanges = {

        under1cr: {
            min: 0,
            max: 10000000
        },

        "1to2cr": {
            min: 10000000,
            max: 20000000
        },

        "2to5cr": {
            min: 20000000,
            max: 50000000
        },

        above5cr: {
            min: 50000000,
            max: Infinity
        }

    };

    /* =====================================================
       06. SEARCH NORMALIZATION
    ===================================================== */

    function normalizeText(value) {

        return String(value || "")
            .toLowerCase()
            .trim()
            .replace(/\s+/g, " ");

    }

    /* =====================================================
       07. SEARCH MATCHING
    ===================================================== */

    function matchesSearch(property, query) {

        if (!query) return true;

        const searchableContent = [

            property.title,
            property.location,
            property.type,
            property.category,
            property.description,
            property.status

        ].map(normalizeText).join(" ");

        return searchableContent.includes(query);

    }

    /* =====================================================
       08. LOCATION FILTER
    ===================================================== */

    function matchesLocation(property, location) {

        if (!location) return true;

        return normalizeText(property.location)
            .includes(location);

    }

    /* =====================================================
       09. PROPERTY TYPE FILTER
    ===================================================== */

    function matchesType(property, type) {

        if (!type) return true;

        return (
            normalizeText(property.type) === type ||
            normalizeText(property.category) === type
        );

    }

    /* =====================================================
       10. PRICE FILTER
    ===================================================== */

    function matchesPrice(property, selectedPrice) {

        if (!selectedPrice) return true;

        const range = priceRanges[selectedPrice];

        if (!range) return true;

        return (
            property.price >= range.min &&
            property.price < range.max
        );

    }

    /* =====================================================
       11. PROPERTY SORTING
    ===================================================== */

    function sortProperties(list, sortType) {

        const sorted = [...list];

        switch (sortType) {

            case "price-low":

                sorted.sort((a, b) => a.price - b.price);

                break;

            case "price-high":

                sorted.sort((a, b) => b.price - a.price);

                break;

            case "area-high":

                sorted.sort((a, b) => b.area - a.area);

                break;

            case "area-low":

                sorted.sort((a, b) => a.area - b.area);

                break;

            case "bedrooms":

                sorted.sort((a, b) => b.bedrooms - a.bedrooms);

                break;

            case "newest":

                sorted.sort((a, b) => b.id - a.id);

                break;

            case "featured":

                sorted.sort((a, b) =>
                    Number(b.featured) - Number(a.featured)
                );

                break;

            default:

                break;

        }

        return sorted;

    }

    /* =====================================================
       12. APPLY ALL SEARCH FILTERS
    ===================================================== */

    function applySearch() {

        const allProperties = getProperties();

        const filteredProperties = allProperties.filter(property => {

            return (

                matchesSearch(property, searchState.query) &&

                matchesLocation(property, searchState.location) &&

                matchesType(property, searchState.type) &&

                matchesPrice(property, searchState.price)

            );

        });

        const sortedProperties = sortProperties(
            filteredProperties,
            searchState.sort
        );

        updateSearchResults(sortedProperties);

        return sortedProperties;

    }

    /* =====================================================
       13. UPDATE SEARCH RESULTS
    ===================================================== */

    function updateSearchResults(results) {

        if (propertyGrid) {

            if (window.AureliaProperties) {

                const cards = results.map(property => {

                    return `

                        <article class="property-card">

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
                                    aria-label="Add to wishlist"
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
    <i class="fa-solid ${property.bedrooms > 0 ? "fa-bed" : "fa-building"}"></i>
    ${property.bedrooms > 0 ? property.bedrooms + " Beds" : "Commercial"}
</span>

                                    <span>
                                        <i class="fa-solid fa-bath"></i>
                                        ${property.bathrooms} Baths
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

                });

                if (results.length > 0) {

                    propertyGrid.innerHTML = cards.join("");

                } else {

                    propertyGrid.innerHTML = `

                        <div class="empty-state">

                            <i class="fa-solid fa-magnifying-glass"></i>

                            <h3>No Matching Properties</h3>

                            <p>
                                Try another location, property type or price range.
                            </p>

                            <button
                                class="btn btn-primary"
                                type="button"
                                id="searchResetButton"
                            >
                                Clear Search
                            </button>

                        </div>

                    `;

                    const emptyReset = document.querySelector(
                        "#searchResetButton"
                    );

                    if (emptyReset) {
                        emptyReset.addEventListener(
                            "click",
                            resetSearch
                        );
                    }

                }

            }

        }

        if (resultCount) {

            resultCount.textContent =
                `${results.length} Properties Found`;

        }

        document.dispatchEvent(
            new CustomEvent("aureliaSearchUpdated", {
                detail: {
                    count: results.length,
                    results: results
                }
            })
        );

    }

    /* =====================================================
       14. LIVE SEARCH WITH DEBOUNCE
    ===================================================== */

    function handleLiveSearch() {

        clearTimeout(searchTimer);

        searchTimer = setTimeout(() => {

            searchState.query = normalizeText(
                searchInput ? searchInput.value : ""
            );

            applySearch();

        }, searchConfig.debounceDelay);

    }

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            handleLiveSearch
        );

    }

    /* =====================================================
       15. LOCATION CHANGE
    ===================================================== */

    if (locationFilter) {

        locationFilter.addEventListener("change", () => {

            searchState.location = normalizeText(
                locationFilter.value
            );

            applySearch();

        });

    }

    /* =====================================================
       16. PROPERTY TYPE CHANGE
    ===================================================== */

    if (typeFilter) {

        typeFilter.addEventListener("change", () => {

            searchState.type = normalizeText(
                typeFilter.value
            );

            applySearch();

        });

    }

    /* =====================================================
       17. PRICE RANGE CHANGE
    ===================================================== */

    if (priceFilter) {

        priceFilter.addEventListener("change", () => {

            searchState.price = priceFilter.value;

            applySearch();

        });

    }

    /* =====================================================
       18. SORTING CHANGE
    ===================================================== */

    if (sortSelect) {

        sortSelect.addEventListener("change", () => {

            searchState.sort = sortSelect.value;

            applySearch();

        });

    }

    /* =====================================================
       19. SEARCH FORM SUBMISSION
    ===================================================== */

    if (searchForm) {

        searchForm.addEventListener("submit", event => {

            event.preventDefault();

            clearTimeout(searchTimer);

            searchState.query = normalizeText(
                searchInput ? searchInput.value : ""
            );

            applySearch();

            if (propertyGrid) {

                propertyGrid.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    }

    /* =====================================================
       20. RESET SEARCH
    ===================================================== */

    function resetSearch() {

        clearTimeout(searchTimer);

        searchState = {
            query: "",
            location: "",
            type: "",
            price: "",
            sort: searchConfig.defaultSort
        };

        if (searchInput) searchInput.value = "";

        if (locationFilter) locationFilter.value = "";

        if (typeFilter) typeFilter.value = "";

        if (priceFilter) priceFilter.value = "";

        if (sortSelect) {
            sortSelect.value = searchConfig.defaultSort;
        }

        applySearch();

    }

    if (resetButton) {

        resetButton.addEventListener("click", resetSearch);

    }

    /* =====================================================
       21. SEARCH KEYBOARD SHORTCUT
    ===================================================== */

    document.addEventListener("keydown", event => {

        const activeElement = document.activeElement;

        const isTyping =
            activeElement &&
            (
                activeElement.tagName === "INPUT" ||
                activeElement.tagName === "TEXTAREA" ||
                activeElement.tagName === "SELECT" ||
                activeElement.isContentEditable
            );

        if (
            event.key === "/" &&
            !isTyping &&
            searchInput
        ) {

            event.preventDefault();

            searchInput.focus();

        }

        if (
            event.key === "Escape" &&
            activeElement === searchInput
        ) {

            searchInput.blur();

        }

    });

    /* =====================================================
       22. PUBLIC SEARCH API
    ===================================================== */

    window.AureliaSearch = {

        search(query) {

            searchState.query = normalizeText(query);

            if (searchInput) {
                searchInput.value = query;
            }

            return applySearch();

        },

        filter: applySearch,

        reset: resetSearch,

        getState() {
            return { ...searchState };
        },

        getResults() {
            return applySearch();
        }

    };

    /* =====================================================
       23. INITIAL SEARCH
    ===================================================== */

    applySearch();

    console.log(
        "Aurelia Estates: Advanced Search Initialized."
    );

});