/* =========================================================
   AURELIA ESTATES
   USER AUTHENTICATION INTERFACE
   LOGIN & REGISTRATION MANAGEMENT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =====================================================
       01. ELEMENT SELECTORS
    ===================================================== */

    const authModal = document.querySelector(
        "#authModal, .auth-modal"
    );

    const loginForm = document.querySelector(
        "#loginForm"
    );

    const registerForm = document.querySelector(
        "#registerForm"
    );

    const authTriggers = document.querySelectorAll(
        "[data-auth-open], .auth-trigger"
    );

    const authCloseButtons = document.querySelectorAll(
        "[data-auth-close], .auth-close"
    );

    const authTabs = document.querySelectorAll(
        "[data-auth-tab]"
    );

    const passwordToggles = document.querySelectorAll(
        "[data-password-toggle]"
    );

    /* =====================================================
       02. AUTHENTICATION STATE
    ===================================================== */

    const STORAGE_KEY = "aurelia-estates-user";

    let currentUser = null;

    try {

        const savedUser = localStorage.getItem(
            STORAGE_KEY
        );

        currentUser = savedUser
            ? JSON.parse(savedUser)
            : null;

    } catch (error) {

        console.warn(
            "Unable to load authentication state.",
            error
        );

    }

    /* =====================================================
       03. OPEN AUTH MODAL
    ===================================================== */

    function openAuth(mode = "login") {

        if (!authModal) return;

        authModal.classList.add("active");

        authModal.setAttribute(
            "aria-hidden",
            "false"
        );

        document.body.classList.add(
            "auth-modal-open"
        );

        switchTab(mode);

    }

    /* =====================================================
       04. CLOSE AUTH MODAL
    ===================================================== */

    function closeAuth() {

        if (!authModal) return;

        authModal.classList.remove("active");

        authModal.setAttribute(
            "aria-hidden",
            "true"
        );

        document.body.classList.remove(
            "auth-modal-open"
        );

    }

    /* =====================================================
       05. AUTHENTICATION TABS
    ===================================================== */

    function switchTab(mode) {

        authTabs.forEach(tab => {

            const active =
                tab.dataset.authTab === mode;

            tab.classList.toggle(
                "active",
                active
            );

            tab.setAttribute(
                "aria-selected",
                String(active)
            );

        });

        if (loginForm) {

            loginForm.hidden = mode !== "login";

        }

        if (registerForm) {

            registerForm.hidden = mode !== "register";

        }

    }

    authTabs.forEach(tab => {

        tab.addEventListener("click", () => {

            switchTab(
                tab.dataset.authTab
            );

        });

    });

    /* =====================================================
       06. OPEN BUTTON EVENTS
    ===================================================== */

    authTriggers.forEach(button => {

        button.addEventListener("click", () => {

            openAuth(
                button.dataset.authOpen || "login"
            );

        });

    });

    /* =====================================================
       07. CLOSE BUTTON EVENTS
    ===================================================== */

    authCloseButtons.forEach(button => {

        button.addEventListener(
            "click",
            closeAuth
        );

    });

    if (authModal) {

        authModal.addEventListener(
            "click",
            event => {

                if (event.target === authModal) {
                    closeAuth();
                }

            }
        );

    }

    /* =====================================================
       08. PASSWORD VISIBILITY
    ===================================================== */

    passwordToggles.forEach(button => {

        button.addEventListener("click", () => {

            const targetId =
                button.dataset.passwordToggle;

            const passwordField =
                document.getElementById(targetId);

            if (!passwordField) return;

            const isPassword =
                passwordField.type === "password";

            passwordField.type = isPassword
                ? "text"
                : "password";

            button.setAttribute(
                "aria-label",
                isPassword
                    ? "Hide password"
                    : "Show password"
            );

            const icon = button.querySelector("i");

            if (icon) {

                icon.classList.toggle(
                    "fa-eye",
                    !isPassword
                );

                icon.classList.toggle(
                    "fa-eye-slash",
                    isPassword
                );

            }

        });

    });

    /* =====================================================
       09. VALIDATION HELPERS
    ===================================================== */

    function validateEmail(email) {

        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
            email
        );

    }

    function showError(field, message) {

        if (!field) return;

        field.classList.add("input-error");

        field.setAttribute(
            "aria-invalid",
            "true"
        );

        let error = field.parentElement.querySelector(
            ".auth-error-message"
        );

        if (!error) {

            error = document.createElement("span");

            error.className = "auth-error-message";

            field.parentElement.appendChild(error);

        }

        error.textContent = message;

    }

    function clearError(field) {

        if (!field) return;

        field.classList.remove("input-error");

        field.removeAttribute("aria-invalid");

        const error = field.parentElement.querySelector(
            ".auth-error-message"
        );

        if (error) {
            error.remove();
        }

    }

    /* =====================================================
       10. LOGIN FORM
    ===================================================== */

    if (loginForm) {

        loginForm.addEventListener(
            "submit",
            event => {

                event.preventDefault();

                const email = loginForm.querySelector(
                    '[name="email"]'
                );

                const password = loginForm.querySelector(
                    '[name="password"]'
                );

                let valid = true;

                if (
                    !email ||
                    !validateEmail(email.value.trim())
                ) {

                    showError(
                        email,
                        "Enter a valid email address."
                    );

                    valid = false;

                } else {

                    clearError(email);

                }

                if (
                    !password ||
                    !password.value.trim()
                ) {

                    showError(
                        password,
                        "Please enter your password."
                    );

                    valid = false;

                } else {

                    clearError(password);

                }

                if (!valid) return;

                showMessage(
                    "This demo does not connect to an authentication server.",
                    "info"
                );

            }
        );

    }

    /* =====================================================
       11. REGISTRATION FORM
    ===================================================== */

    if (registerForm) {

        registerForm.addEventListener(
            "submit",
            event => {

                event.preventDefault();

                const name = registerForm.querySelector(
                    '[name="name"]'
                );

                const email = registerForm.querySelector(
                    '[name="email"]'
                );

                const password = registerForm.querySelector(
                    '[name="password"]'
                );

                const confirmPassword =
                    registerForm.querySelector(
                        '[name="confirmPassword"]'
                    );

                let valid = true;

                if (
                    !name ||
                    name.value.trim().length < 2
                ) {

                    showError(
                        name,
                        "Enter your full name."
                    );

                    valid = false;

                } else {

                    clearError(name);

                }

                if (
                    !email ||
                    !validateEmail(email.value.trim())
                ) {

                    showError(
                        email,
                        "Enter a valid email address."
                    );

                    valid = false;

                } else {

                    clearError(email);

                }

                if (
                    !password ||
                    password.value.length < 8
                ) {

                    showError(
                        password,
                        "Password must contain at least 8 characters."
                    );

                    valid = false;

                } else {

                    clearError(password);

                }

                if (
                    !confirmPassword ||
                    !password ||
                    confirmPassword.value !== password.value
                ) {

                    showError(
                        confirmPassword,
                        "Passwords do not match."
                    );

                    valid = false;

                } else {

                    clearError(confirmPassword);

                }

                if (!valid) return;

                showMessage(
                    "Registration requires a secure backend authentication service.",
                    "info"
                );

            }
        );

    }

    /* =====================================================
       12. PASSWORD FIELD ERROR RESET
    ===================================================== */

    document.querySelectorAll(
        "#authModal input"
    ).forEach(field => {

        field.addEventListener(
            "input",
            () => clearError(field)
        );

    });

    /* =====================================================
       13. NOTIFICATION MESSAGE
    ===================================================== */

    function showMessage(message, type = "info") {

        if (window.AureliaToast) {

            window.AureliaToast.show(
                message,
                type
            );

            return;

        }

        const notification =
            document.createElement("div");

        notification.className =
            `auth-notification ${type}`;

        notification.textContent = message;

        document.body.appendChild(notification);

        setTimeout(() => {

            notification.remove();

        }, 4000);

    }

    /* =====================================================
       14. UPDATE USER INTERFACE
    ===================================================== */

    function updateUserInterface() {

        document.dispatchEvent(
            new CustomEvent(
                "aurelia:auth-state-change",
                {
                    detail: {
                        authenticated: Boolean(currentUser),
                        user: currentUser
                    }
                }
            )
        );

    }

    /* =====================================================
       15. LOGOUT
    ===================================================== */

    function logout() {

        currentUser = null;

        localStorage.removeItem(
            STORAGE_KEY
        );

        updateUserInterface();

        showMessage(
            "You have been logged out.",
            "success"
        );

    }

    /* =====================================================
       16. KEYBOARD ACCESSIBILITY
    ===================================================== */

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape" &&
                authModal &&
                authModal.classList.contains("active")
            ) {

                closeAuth();

            }

        }
    );

    /* =====================================================
       17. PUBLIC AUTHENTICATION API
    ===================================================== */

    window.AureliaAuth = {

        open: openAuth,

        close: closeAuth,

        switchTab,

        logout,

        getUser() {
            return currentUser;
        },

        isAuthenticated() {
            return Boolean(currentUser);
        }

    };

    /* =====================================================
       18. INITIALIZE
    ===================================================== */

    updateUserInterface();

});