/* =========================================================
   AURELIA ESTATES
   PREMIUM CONTACT & ENQUIRY MANAGEMENT
   FILE: contact.js
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    const contactForm = document.querySelector("#contactForm");
    const newsletterForm = document.querySelector("#newsletterForm");

    /* =====================================================
       ELEMENT SELECTOR
    ===================================================== */

    function getField(form, name) {

        return form.querySelector(`[name="${name}"]`);

    }

    /* =====================================================
       VALIDATION HELPERS
    ===================================================== */

    function showError(field, message) {

        if (!field) return;

        field.classList.add("input-error");
        field.setAttribute("aria-invalid", "true");

        const wrapper = field.closest(".form-group") || field.parentElement;

        let error = wrapper.querySelector(".field-error");

        if (!error) {

            error = document.createElement("small");
            error.className = "field-error";
            error.setAttribute("role", "alert");

            wrapper.appendChild(error);

        }

        error.textContent = message;

    }

    function clearError(field) {

        if (!field) return;

        field.classList.remove("input-error");
        field.removeAttribute("aria-invalid");

        const wrapper = field.closest(".form-group") || field.parentElement;

        const error = wrapper.querySelector(".field-error");

        if (error) {
            error.remove();
        }

    }

    function validateField(field) {

        if (!field) return true;

        clearError(field);

        const value = field.value.trim();

        if (field.required && !value) {

            showError(field, "This field is required.");
            return false;

        }

        if (
            field.type === "email" &&
            value &&
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        ) {

            showError(field, "Please enter a valid email address.");
            return false;

        }

        if (
            field.type === "tel" &&
            value &&
            !/^[+]?[0-9\s()-]{7,18}$/.test(value)
        ) {

            showError(field, "Please enter a valid phone number.");
            return false;

        }

        if (
            field.tagName === "TEXTAREA" &&
            value.length > 0 &&
            value.length < 10
        ) {

            showError(field, "Please enter at least 10 characters.");
            return false;

        }

        return true;

    }

    /* =====================================================
       LIVE VALIDATION
    ===================================================== */

    if (contactForm) {

        contactForm.querySelectorAll(
            "input, textarea, select"
        ).forEach(field => {

            field.addEventListener("blur", () => {
                validateField(field);
            });

            field.addEventListener("input", () => {

                if (field.classList.contains("input-error")) {
                    validateField(field);
                }

            });

        });

    }

    /* =====================================================
       CONTACT FORM SUBMISSION
    ===================================================== */

    if (contactForm) {

        contactForm.addEventListener("submit", event => {

            event.preventDefault();

            const fields = Array.from(
                contactForm.querySelectorAll(
                    "input, textarea, select"
                )
            );

            let isValid = true;

            fields.forEach(field => {

                if (!validateField(field)) {
                    isValid = false;
                }

            });

            if (!isValid) {

                const firstInvalid = contactForm.querySelector(
                    ".input-error"
                );

                if (firstInvalid) {
                    firstInvalid.focus();
                }

                return;

            }

            const submitButton = contactForm.querySelector(
                '[type="submit"]'
            );

            const originalText = submitButton
                ? submitButton.textContent
                : "";

            const formData = new FormData(contactForm);

            const enquiryData = Object.fromEntries(
                formData.entries()
            );

            if (submitButton) {

                submitButton.disabled = true;
                submitButton.textContent = "Sending...";

            }

            /*
             * Frontend demo only.
             * Connect a backend or form service to deliver enquiries.
             */

            contactForm.dispatchEvent(
                new CustomEvent("aurelia:contact-submit", {
                    bubbles: true,
                    detail: enquiryData
                })
            );

            if (window.AureliaToast) {

                window.AureliaToast.show(
                    "Your enquiry has been prepared successfully.",
                    "success"
                );

            }

            contactForm.reset();

            fields.forEach(clearError);

            if (submitButton) {

                submitButton.disabled = false;
                submitButton.textContent = originalText;

            }

        });

    }

    /* =====================================================
       NEWSLETTER VALIDATION
    ===================================================== */

    if (newsletterForm) {

        newsletterForm.addEventListener("submit", event => {

            event.preventDefault();

            const emailField = newsletterForm.querySelector(
                'input[type="email"]'
            );

            if (!emailField || !validateField(emailField)) {

                if (emailField) {
                    emailField.focus();
                }

                return;

            }

            const email = emailField.value.trim();

            newsletterForm.dispatchEvent(
                new CustomEvent("aurelia:newsletter-submit", {
                    bubbles: true,
                    detail: { email }
                })
            );

            if (window.AureliaToast) {

                window.AureliaToast.show(
                    "Thank you for subscribing!",
                    "success"
                );

            }

            newsletterForm.reset();

        });

    }

    /* =====================================================
       PHONE NUMBER FORMATTING
    ===================================================== */

    document.querySelectorAll(
        'input[type="tel"]'
    ).forEach(input => {

        input.addEventListener("input", () => {

            input.value = input.value.replace(
                /[^0-9+\s()-]/g,
                ""
            );

        });

    });

    /* =====================================================
       ENQUIRY PREFILL SUPPORT
    ===================================================== */

    window.AureliaContact = {

        prefill: data => {

            if (!contactForm || !data) return;

            Object.entries(data).forEach(([name, value]) => {

                const field = getField(contactForm, name);

                if (field) {
                    field.value = value;
                }

            });

            contactForm.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        },

        validate: form => {

            if (!form) return false;

            return Array.from(
                form.querySelectorAll(
                    "input, textarea, select"
                )
            ).every(validateField);

        }

    };

});