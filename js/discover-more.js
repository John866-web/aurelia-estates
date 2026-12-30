/* =========================================================
   AURELIA ESTATES
   DISCOVER MORE PROPERTY MANAGEMENT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    const propertyGrid = document.querySelector(
        "#propertiesGrid"
    );

    const discoverButton = document.querySelector(
        "#loadMoreProperties"
    );

    if (!propertyGrid || !discoverButton) return;

    const INITIAL_VISIBLE = 6;

    let expanded = false;


    /* =====================================================
       01. GET PROPERTY CARDS
    ===================================================== */

    function getCards() {

        return Array.from(
            propertyGrid.querySelectorAll(".property-card")
        );

    }


    /* =====================================================
       02. UPDATE PROPERTY VISIBILITY
    ===================================================== */

    function updateProperties() {

        const cards = getCards();

        cards.forEach((card, index) => {

            if (!expanded && index >= INITIAL_VISIBLE) {

                card.style.display = "none";

            } else {

                card.style.display = "";

            }

        });

        updateButton(cards.length);

    }


    /* =====================================================
       03. UPDATE BUTTON
    ===================================================== */

    function updateButton(total) {

        if (total <= INITIAL_VISIBLE) {

            discoverButton.style.display = "none";

            return;

        }

        discoverButton.style.display = "";

        discoverButton.disabled = expanded;

        discoverButton.innerHTML = expanded
            ? 'All Properties Viewed <i class="fa-solid fa-check"></i>'
            : 'Discover More <i class="fa-solid fa-arrow-right"></i>';

    }


    /* =====================================================
       04. DISCOVER MORE CLICK
    ===================================================== */

    discoverButton.addEventListener("click", () => {

        if (expanded) return;

        expanded = true;

        updateProperties();

        const cards = getCards();

        const firstNewCard = cards[INITIAL_VISIBLE];

        if (firstNewCard) {

            firstNewCard.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }

    });


    /* =====================================================
       05. WATCH DYNAMIC PROPERTY RENDERING
    ===================================================== */

    const observer = new MutationObserver(() => {

        updateProperties();

    });

    observer.observe(propertyGrid, {
        childList: true
    });


    /* =====================================================
       06. INITIALIZE
    ===================================================== */

    updateProperties();

});