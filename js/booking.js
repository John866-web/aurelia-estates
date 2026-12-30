/* =========================================================
   AURELIA ESTATES
   PROPERTY BOOKING MANAGEMENT
   PROPERTY VIEWING APPOINTMENT SYSTEM
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =====================================================
       01. BOOKING CONFIGURATION
    ===================================================== */

    const bookingForm = document.querySelector(
        "#bookingForm, .booking-form"
    );

    const bookingModal = document.querySelector(
        "#bookingModal, .booking-modal"
    );

    const bookingTriggers = document.querySelectorAll(
        "[data-book-property], .booking-trigger"
    );

    const propertyInput = document.querySelector(
        "#bookingProperty"
    );

    const dateInput = document.querySelector(
        "#bookingDate"
    );

    const timeInput = document.querySelector(
        "#bookingTime"
    );

    const nameInput = document.querySelector(
        "#bookingName"
    );

    const emailInput = document.querySelector(
        "#bookingEmail"
    );

    const phoneInput = document.querySelector(
        "#bookingPhone"
    );

    const messageInput = document.querySelector(
        "#bookingMessage"
    );


    /* =====================================================
       02. BOOKING DATA
    ===================================================== */

    let selectedProperty = null;

    const bookings = [];

    const availableTimeSlots = [
        "09:00 AM",
        "10:00 AM",
        "11:00 AM",
        "12:00 PM",
        "02:00 PM",
        "03:00 PM",
        "04:00 PM",
        "05:00 PM"
    ];


    /* =====================================================
       03. SET MINIMUM BOOKING DATE
    ===================================================== */

    if (dateInput) {

        const today = new Date();

        const year = today.getFullYear();

        const month = String(
            today.getMonth() + 1
        ).padStart(2, "0");

        const day = String(
            today.getDate()
        ).padStart(2, "0");

        dateInput.min = `${year}-${month}-${day}`;

    }


    /* =====================================================
       04. OPEN BOOKING MODAL
    ===================================================== */

    function openBooking(propertyId = null) {

        if (!bookingModal) return;

        selectedProperty = null;

        if (
            propertyId !== null &&
            window.AureliaProperties
        ) {

            const allProperties =
                window.AureliaProperties.getAll();

            selectedProperty = allProperties.find(
                property =>
                    String(property.id) === String(propertyId)
            );

        }

        if (propertyInput) {

            propertyInput.value = selectedProperty
                ? selectedProperty.title ||
                  selectedProperty.name ||
                  ""
                : "";

        }

        bookingModal.classList.add("active");

        bookingModal.setAttribute(
            "aria-hidden",
            "false"
        );

        document.body.classList.add(
            "booking-modal-open"
        );

        const firstInput = bookingModal.querySelector(
            "input, select, textarea"
        );

        if (firstInput) {
            firstInput.focus();
        }

    }


    /* =====================================================
       05. CLOSE BOOKING MODAL
    ===================================================== */

    function closeBooking() {

        if (!bookingModal) return;

        bookingModal.classList.remove("active");

        bookingModal.setAttribute(
            "aria-hidden",
            "true"
        );

        document.body.classList.remove(
            "booking-modal-open"
        );

    }


    /* =====================================================
       06. BOOKING TRIGGER EVENTS
    ===================================================== */

    bookingTriggers.forEach(button => {

        button.addEventListener("click", () => {

            const propertyId =
                button.dataset.bookProperty ||
                button.dataset.propertyId ||
                null;

            openBooking(propertyId);

        });

    });


    /* =====================================================
       07. CLOSE BUTTON EVENTS
    ===================================================== */

    if (bookingModal) {

        bookingModal.addEventListener("click", event => {

            if (
                event.target.matches(
                    "[data-booking-close], .booking-close"
                ) ||
                event.target === bookingModal
            ) {

                closeBooking();

            }

        });

    }


    /* =====================================================
       08. KEYBOARD CONTROLS
    ===================================================== */

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            bookingModal &&
            bookingModal.classList.contains("active")
        ) {

            closeBooking();

        }

    });


    /* =====================================================
       09. VALIDATE BOOKING FORM
    ===================================================== */

    function validateForm() {

        let isValid = true;

        const requiredFields = [
            nameInput,
            emailInput,
            phoneInput,
            dateInput,
            timeInput
        ];

        requiredFields.forEach(field => {

            if (!field) return;

            const value = field.value.trim();

            if (!value) {

                showFieldError(
                    field,
                    "This field is required."
                );

                isValid = false;

            } else {

                clearFieldError(field);

            }

        });


        /* EMAIL VALIDATION */

        if (
            emailInput &&
            emailInput.value.trim()
        ) {

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (
                !emailPattern.test(
                    emailInput.value.trim()
                )
            ) {

                showFieldError(
                    emailInput,
                    "Please enter a valid email address."
                );

                isValid = false;

            }

        }


        /* PHONE VALIDATION */

        if (
            phoneInput &&
            phoneInput.value.trim()
        ) {

            const phonePattern =
                /^[0-9+\-\s()]{7,20}$/;

            if (
                !phonePattern.test(
                    phoneInput.value.trim()
                )
            ) {

                showFieldError(
                    phoneInput,
                    "Please enter a valid phone number."
                );

                isValid = false;

            }

        }


        /* DATE VALIDATION */

        if (
            dateInput &&
            dateInput.value
        ) {

            const selectedDate = new Date(
                `${dateInput.value}T00:00:00`
            );

            const today = new Date();

            today.setHours(0, 0, 0, 0);

            if (selectedDate < today) {

                showFieldError(
                    dateInput,
                    "Please select a future date."
                );

                isValid = false;

            }

        }

        return isValid;

    }


    /* =====================================================
       10. FIELD ERROR HANDLING
    ===================================================== */

    function showFieldError(field, message) {

        field.classList.add("input-error");

        field.setAttribute(
            "aria-invalid",
            "true"
        );

        let error = field.parentElement.querySelector(
            ".booking-field-error"
        );

        if (!error) {

            error = document.createElement("span");

            error.className = "booking-field-error";

            field.parentElement.appendChild(error);

        }

        error.textContent = message;

    }


    function clearFieldError(field) {

        field.classList.remove("input-error");

        field.removeAttribute("aria-invalid");

        const error = field.parentElement.querySelector(
            ".booking-field-error"
        );

        if (error) {
            error.remove();
        }

    }


    /* =====================================================
       11. CLEAR ERRORS WHILE TYPING
    ===================================================== */

    [
        nameInput,
        emailInput,
        phoneInput,
        dateInput,
        timeInput
    ].forEach(field => {

        if (!field) return;

        field.addEventListener("input", () => {
            clearFieldError(field);
        });

        field.addEventListener("change", () => {
            clearFieldError(field);
        });

    });


    /* =====================================================
       12. CREATE BOOKING RECORD
    ===================================================== */

    function createBooking() {

        const booking = {

            id:
                "AUR-" +
                Date.now().toString(36).toUpperCase(),

            property:
                propertyInput
                    ? propertyInput.value.trim()
                    : "",

            customerName:
                nameInput.value.trim(),

            email:
                emailInput.value.trim(),

            phone:
                phoneInput.value.trim(),

            date:
                dateInput.value,

            time:
                timeInput.value,

            message:
                messageInput
                    ? messageInput.value.trim()
                    : "",

            status: "Pending",

            createdAt: new Date().toISOString()

        };

        bookings.push(booking);

        return booking;

    }


    /* =====================================================
       13. SHOW BOOKING SUCCESS
    ===================================================== */

    function showSuccess(booking) {

        if (bookingForm) {

            bookingForm.innerHTML = `

                <div class="booking-success">

                    <div class="booking-success-icon">
                        <i class="fas fa-check-circle"></i>
                    </div>

                    <h3>Appointment Request Received!</h3>

                    <p>
                        Thank you, ${escapeHTML(
                            booking.customerName
                        )}.
                    </p>

                    <div class="booking-confirmation-details">

                        <div>
                            <span>Reference ID</span>
                            <strong>
                                ${escapeHTML(booking.id)}
                            </strong>
                        </div>

                        <div>
                            <span>Property</span>
                            <strong>
                                ${escapeHTML(
                                    booking.property ||
                                    "Property Viewing"
                                )}
                            </strong>
                        </div>

                        <div>
                            <span>Visit Date</span>
                            <strong>
                                ${escapeHTML(booking.date)}
                            </strong>
                        </div>

                        <div>
                            <span>Preferred Time</span>
                            <strong>
                                ${escapeHTML(booking.time)}
                            </strong>
                        </div>

                    </div>

                    <p class="booking-note">
                        This is a demo appointment request.
                        No appointment has been confirmed.
                    </p>

                    <button
                        type="button"
                        class="booking-done-btn"
                        data-booking-done
                    >
                        Done
                    </button>

                </div>

            `;

        }

        if (window.AureliaToast) {

            window.AureliaToast.show(
                "Appointment request created successfully!",
                "success"
            );

        }

    }


    /* =====================================================
       14. FORM SUBMISSION
    ===================================================== */

    if (bookingForm) {

        bookingForm.addEventListener(
            "submit",
            event => {

                event.preventDefault();

                if (!validateForm()) return;

                const booking = createBooking();

                showSuccess(booking);

                document.dispatchEvent(
                    new CustomEvent(
                        "aurelia:booking-created",
                        {
                            detail: booking
                        }
                    )
                );

            }
        );

    }


    /* =====================================================
       15. DONE BUTTON
    ===================================================== */

    if (bookingModal) {

        bookingModal.addEventListener(
            "click",
            event => {

                if (
                    event.target.closest(
                        "[data-booking-done]"
                    )
                ) {

                    closeBooking();

                    if (bookingForm) {
                        bookingForm.reset();
                    }

                }

            }
        );

    }


    /* =====================================================
       16. HTML ESCAPE
    ===================================================== */

    function escapeHTML(value) {

        return String(value).replace(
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
       17. PUBLIC BOOKING API
    ===================================================== */

    window.AureliaBooking = {

        open: openBooking,

        close: closeBooking,

        getBookings() {
            return [...bookings];
        },

        getAvailableTimeSlots() {
            return [...availableTimeSlots];
        },

        getSelectedProperty() {
            return selectedProperty;
        }

    };

});