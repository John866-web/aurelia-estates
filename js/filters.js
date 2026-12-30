/* =========================================================
   AURELIA ESTATES
   ADVANCED PROPERTY FILTER SYSTEM
   FILE: filters.js
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =====================================================
       01. ELEMENTS
    ===================================================== */

    const propertyGrid = document.querySelector("#propertiesGrid")
        || document.querySelector(".properties-grid");

    const searchInput = document.querySelector("#propertySearch");
    const locationFilter = document.querySelector("#locationFilter");
    const typeFilter = document.querySelector("#propertyType");
    const priceRange = document.querySelector("#priceRange");
    const sortSelect = document.querySelector("#sortProperties");

    const resetButton = document.querySelector("#resetFilters");
    const resultCount = document.querySelector("#resultCount");

    if (!propertyGrid) return;

    /* =====================================================
       02. FILTER STATE
    ===================================================== */

    let activeFilters = {
        search: "",
        location: "",
        type: "",
        maxPrice: Infinity,
        sort: "default"
    };

    /* =====================================================
       03. GET PROPERTY DATA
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
       04. NORMALIZE TEXT
    ===================================================== */

    function normalize(value) {

        return String(value || "")
            .toLowerCase()
            .trim();

    }

    /* =====================================================
       05. PRICE CONVERSION
    ===================================================== */

    function getNumericPrice(property) {

        if (typeof property.price === "number") {
            return property.price;
        }

        if (typeof property.price !== "string") {
            return 0;
        }

        const value = property.price
            .replace(/[₹,\s]/g, "")
            .toLowerCase();

        const match = value.match(
            /^([\d.]+)(cr|crore|l|lakh)?/
        );

        if (!match) return 0;

        const amount = Number(match[1]);
        const unit = match[2];

        if (unit === "cr" || unit === "crore") {
            return amount * 10000000;
        }

        if (unit === "l" || unit === "lakh") {
            return amount * 100000;
        }

        return amount;

    }

    /* =====================================================
       06. PROPERTY SEARCH
    ===================================================== */

    function matchesSearch(property) {

        if (!activeFilters.search) return true;

        const searchableText = [
            property.title,
            property.name,
            property.location,
            property.type,
            property.description
        ].map(normalize).join(" ");

        return searchableText.includes(
            normalize(activeFilters.search)
        );

    }

    /* =====================================================
       07. LOCATION FILTER
    ===================================================== */

    function matchesLocation(property) {

        if (!activeFilters.location) return true;

        return normalize(property.location).includes(
            normalize(activeFilters.location)
        );

    }

    /* =====================================================
       08. PROPERTY TYPE FILTER
    ===================================================== */

    function matchesType(property) {

        if (!activeFilters.type) return true;

        return normalize(property.type) ===
            normalize(activeFilters.type);

    }

    /* =====================================================
       09. PRICE FILTER
    ===================================================== */

    function matchesPrice(property) {

        if (!Number.isFinite(activeFilters.maxPrice)) {
            return true;
        }

        return getNumericPrice(property) <=
            activeFilters.maxPrice;

    }

    /* =====================================================
       10. SORT PROPERTIES
    ===================================================== */

    function sortProperties(properties) {

        const sorted = [...properties];

        switch (activeFilters.sort) {

            case "price-low":
                sorted.sort(
                    (a, b) =>
                        getNumericPrice(a) -
                        getNumericPrice(b)
                );
                break;

            case "price-high":
                sorted.sort(
                    (a, b) =>
                        getNumericPrice(b) -
                        getNumericPrice(a)
                );
                break;

            case "name":
                sorted.sort(
                    (a, b) =>
                        normalize(a.title || a.name).localeCompare(
                            normalize(b.title || b.name)
                        )
                );
                break;

            case "newest":
                sorted.sort(
                    (a, b) =>
                        new Date(b.dateAdded || 0) -
                        new Date(a.dateAdded || 0)
                );
                break;

        }

        return sorted;

    }

    /* =====================================================
       11. APPLY FILTERS
    ===================================================== */

    function getFilteredProperties() {

        const properties = getProperties();

        const filtered = properties.filter(property => {

            return (
                matchesSearch(property) &&
                matchesLocation(property) &&
                matchesType(property) &&
                matchesPrice(property)
            );

        });

        return sortProperties(filtered);

    }

    /* =====================================================
       12. UPDATE RESULT COUNT
    ===================================================== */

    function updateResultCount(count) {

        if (!resultCount) return;

        resultCount.textContent =
            `${count} ${count === 1 ? "property" : "properties"} found`;

    }

    /* =====================================================
       13. EMPTY STATE
    ===================================================== */

    function showEmptyState() {

        propertyGrid.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">
                    <span>⌕</span>
                </div>

                <h3>No Properties Found</h3>

                <p>
                    We couldn't find properties matching
                    your search criteria.
                </p>

                <button
                    type="button"
                    class="btn btn-primary"
                    id="emptyResetFilters"
                >
                    Clear All Filters
                </button>
            </div>
        `;

        const emptyReset = document.querySelector(
            "#emptyResetFilters"
        );

        if (emptyReset) {
            emptyReset.addEventListener("click", resetFilters);
        }

    }

    /* =====================================================
       14. RENDER RESULTS
    ===================================================== */

    function renderResults() {

        const results = getFilteredProperties();

        updateResultCount(results.length);

        if (results.length === 0) {

            showEmptyState();
            return;

        }

        /*
         * The property renderer remains owned by
         * AureliaProperties to avoid duplicate card markup.
         */

        if (
            window.AureliaProperties &&
            typeof window.AureliaProperties.render === "function"
        ) {

            window.AureliaProperties.render(results);

        }

        propertyGrid.dispatchEvent(
            new CustomEvent("aurelia:filters-updated", {
                bubbles: true,
                detail: {
                    count: results.length,
                    filters: { ...activeFilters },
                    properties: results
                }
            })
        );

    }

    /* =====================================================
       15. READ FILTER VALUES
    ===================================================== */

    function readFilters() {

        activeFilters.search = searchInput
            ? searchInput.value.trim()
            : "";

        activeFilters.location = locationFilter
            ? locationFilter.value
            : "";

        activeFilters.type = typeFilter
            ? typeFilter.value
            : "";

        activeFilters.sort = sortSelect
            ? sortSelect.value
            : "default";

        if (priceRange) {

            const price = Number(priceRange.value);

            activeFilters.maxPrice =
                price > 0 ? price : Infinity;

        }

    }

    /* =====================================================
       16. FILTER EVENT HANDLERS
    ===================================================== */

    function applyFilters() {

        readFilters();
        renderResults();

    }

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            applyFilters
        );

    }

    [
        locationFilter,
        typeFilter,
        priceRange,
        sortSelect
    ].forEach(element => {

        if (element) {
            element.addEventListener("change", applyFilters);
        }

    });

    /* =====================================================
       17. RESET FILTERS
    ===================================================== */

    function resetFilters() {

        if (searchInput) searchInput.value = "";
        if (locationFilter) locationFilter.value = "";
        if (typeFilter) typeFilter.value = "";
        if (sortSelect) sortSelect.value = "default";

        if (priceRange) {
            priceRange.value = priceRange.defaultValue || "0";
        }

        activeFilters = {
            search: "",
            location: "",
            type: "",
            maxPrice: Infinity,
            sort: "default"
        };

        renderResults();

    }

    if (resetButton) {

        resetButton.addEventListener(
            "click",
            resetFilters
        );

    }

    /* =====================================================
       18. PUBLIC FILTER API
    ===================================================== */

    window.AureliaFilters = {

        apply: applyFilters,

        reset: resetFilters,

        getFilters: () => ({ ...activeFilters }),

        getResults: getFilteredProperties,

        setFilter: (name, value) => {

            if (
                !Object.prototype.hasOwnProperty.call(
                    activeFilters,
                    name
                )
            ) {
                return;
            }

            activeFilters[name] = value;
            renderResults();

        }

    };

});