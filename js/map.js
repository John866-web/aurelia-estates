/* =========================================================
   AURELIA ESTATES
   PROPERTY LOCATION & MAP MANAGEMENT
   OPENSTREETMAP INTEGRATION
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =====================================================
       01. MAP CONFIGURATION
    ===================================================== */

    const mapContainer = document.querySelector(
        "#propertyMap, .property-map, [data-property-map]"
    );

    const properties = window.AureliaProperties;

    if (!mapContainer || !properties) return;

    let locations = [];


    /* =====================================================
       02. LOCATION DATA
    ===================================================== */

    function getLocations() {

        const allProperties = properties.getAll();

        if (!Array.isArray(allProperties)) return [];

        return allProperties
            .filter(property => property.location)
            .map(property => ({
                id: property.id,
                title: property.title || property.name || "Property",
                location: property.location,
                price: property.price || "",
                type: property.type || "Property",
                image: property.image || ""
            }));

    }


    /* =====================================================
       03. OPEN LOCATION
    ===================================================== */

    function openLocation(location) {

        if (!location) return;

        const url =
            "https://www.openstreetmap.org/search?query=" +
            encodeURIComponent(location);

        window.open(
            url,
            "_blank",
            "noopener,noreferrer"
        );

    }


    /* =====================================================
       04. DIRECTIONS
    ===================================================== */

    function getDirections(location) {

        if (!location) return;

        const url =
            "https://www.openstreetmap.org/directions?to=" +
            encodeURIComponent(location);

        window.open(
            url,
            "_blank",
            "noopener,noreferrer"
        );

    }


    /* =====================================================
       05. RENDER PROPERTY LOCATIONS
    ===================================================== */

    function render() {

        locations = getLocations();

        if (!locations.length) {

            mapContainer.innerHTML = `
                <div class="map-empty-state">
                    <span>No property locations available.</span>
                </div>
            `;

            return;

        }

        mapContainer.innerHTML = `
            <div class="property-map-wrapper">

                <div class="property-map-header">

                    <div>
                        <span class="map-eyebrow">
                            EXPLORE LOCATIONS
                        </span>

                        <h3>Find Your Perfect Location</h3>

                        <p>
                            Explore our exclusive properties
                            across different neighbourhoods.
                        </p>
                    </div>

                    <span class="map-count">
                        ${locations.length} Properties
                    </span>

                </div>

                <div class="property-location-list">

                    ${locations.map(property => `

                        <article
                            class="map-location-card"
                            data-map-property="${property.id}"
                        >

                            <div class="map-location-icon">
                                <i class="fas fa-map-marker-alt"></i>
                            </div>

                            <div class="map-location-info">

                                <h4>
                                    ${escapeHTML(property.title)}
                                </h4>

                                <p>
                                    ${escapeHTML(property.location)}
                                </p>

                                <span class="map-property-type">
                                    ${escapeHTML(property.type)}
                                </span>

                            </div>

                            <div class="map-location-actions">

                                <button
                                    type="button"
                                    class="map-view-btn"
                                    data-map-view="${property.id}"
                                    aria-label="View location"
                                >
                                    <i class="fas fa-map"></i>
                                    View Map
                                </button>

                                <button
                                    type="button"
                                    class="map-directions-btn"
                                    data-map-directions="${property.id}"
                                    aria-label="Get directions"
                                >
                                    <i class="fas fa-directions"></i>
                                </button>

                            </div>

                        </article>

                    `).join("")}

                </div>

            </div>
        `;

    }


    /* =====================================================
       06. HTML ESCAPE
    ===================================================== */

    function escapeHTML(value) {

        return String(value).replace(/[&<>"']/g, character => {

            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return entities[character];

        });

    }


    /* =====================================================
       07. MAP EVENT HANDLERS
    ===================================================== */

    mapContainer.addEventListener("click", event => {

        const viewButton = event.target.closest(
            "[data-map-view]"
        );

        const directionsButton = event.target.closest(
            "[data-map-directions]"
        );

        if (viewButton) {

            const property = locations.find(
                item => String(item.id) ===
                    viewButton.dataset.mapView
            );

            if (property) {
                openLocation(property.location);
            }

        }

        if (directionsButton) {

            const property = locations.find(
                item => String(item.id) ===
                    directionsButton.dataset.mapDirections
            );

            if (property) {
                getDirections(property.location);
            }

        }

    });


    /* =====================================================
       08. PUBLIC MAP API
    ===================================================== */

    window.AureliaMap = {

        render,

        getLocations() {
            return [...locations];
        },

        openLocation,

        getDirections,

        refresh() {
            render();
        }

    };


    /* =====================================================
       09. INITIALIZE MAP
    ===================================================== */

    render();

});