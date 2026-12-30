/* =========================================================
   AURELIA ESTATES
   REUSABLE MODAL MANAGEMENT
   FILE: modal.js
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    const modalTriggers = document.querySelectorAll(
        "[data-modal-target], .modal-trigger"
    );

    const modalCloseButtons = document.querySelectorAll(
        ".modal-close, [data-modal-close]"
    );

    let activeModal = null;
    let previousFocusedElement = null;

    /* =====================================================
       OPEN MODAL
    ===================================================== */

    function openModal(modal) {

        if (!modal) return;

        previousFocusedElement = document.activeElement;

        if (activeModal && activeModal !== modal) {
            closeModal(activeModal);
        }

        activeModal = modal;

        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");

        document.body.classList.add("modal-open");

        const focusableElement = modal.querySelector(
            "button, input, select, textarea, a[href], [tabindex]:not([tabindex='-1'])"
        );

        if (focusableElement) {
            focusableElement.focus();
        }

        document.dispatchEvent(
            new CustomEvent("aurelia:modal-open", {
                detail: { modal }
            })
        );
    }

    /* =====================================================
       CLOSE MODAL
    ===================================================== */

    function closeModal(modal = activeModal) {

        if (!modal) return;

        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");

        if (activeModal === modal) {
            activeModal = null;
        }

        if (!document.querySelector(".modal.active")) {
            document.body.classList.remove("modal-open");
        }

        if (
            previousFocusedElement &&
            typeof previousFocusedElement.focus === "function"
        ) {
            previousFocusedElement.focus();
        }

        document.dispatchEvent(
            new CustomEvent("aurelia:modal-close", {
                detail: { modal }
            })
        );
    }

    /* =====================================================
       MODAL TRIGGERS
    ===================================================== */

    modalTriggers.forEach(trigger => {

        trigger.addEventListener("click", event => {

            event.preventDefault();

            const targetSelector =
                trigger.dataset.modalTarget ||
                trigger.getAttribute("href");

            if (!targetSelector || !targetSelector.startsWith("#")) {
                return;
            }

            const modal = document.querySelector(targetSelector);

            if (modal) {
                openModal(modal);
            }

        });

    });

    /* =====================================================
       CLOSE BUTTONS
    ===================================================== */

    modalCloseButtons.forEach(button => {

        button.addEventListener("click", () => {

            const modal = button.closest(".modal");

            if (modal) {
                closeModal(modal);
            }

        });

    });

    /* =====================================================
       BACKDROP CLICK
    ===================================================== */

    document.addEventListener("click", event => {

        const modal = event.target.closest(".modal");

        if (
            modal &&
            event.target === modal &&
            modal.classList.contains("active")
        ) {
            closeModal(modal);
        }

    });

    /* =====================================================
       ESCAPE KEY
    ===================================================== */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape" && activeModal) {
            closeModal(activeModal);
        }

    });

    /* =====================================================
       PUBLIC MODAL API
    ===================================================== */

    window.AureliaModal = {

        open: openModal,

        close: closeModal,

        getActive: () => activeModal

    };

});